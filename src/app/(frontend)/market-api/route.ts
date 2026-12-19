import { appAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'
import { amenityOptions, mobileNumber, roles, steps } from '@/lib/market-model'
import type { Listing } from '@/payload-types'

const response=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}})
const text=(v:unknown,max=300)=>typeof v==='string'?v.trim().slice(0,max):''
const id=(v:unknown):Listing['id']|undefined=>typeof v==='string'&&v.length>0&&v.length<=100?v:undefined
const profile=(user:{id:string|number;name:string;email:string;username?:string|null;userType:string;saved?:unknown})=>({id:user.id,name:user.name,email:user.email,mobile:user.username,userType:user.userType,saved:user.saved})
export async function GET(request:Request){
  try{
    const url=new URL(request.url)
    const scope=url.searchParams.get('scope')
    const payload=await getPayloadClient()
    if(scope==='public'){
      const queryId=url.searchParams.get('id')
      const docs=await payload.find({collection:'listings',overrideAccess:false,depth:1,pagination:false,sort:'-createdAt',where:{and:[{status:{equals:'Published'}},...(queryId?[{id:{equals:queryId}}]:[])]}})
      return response({listings:docs.docs})
    }
    const user=await appAuth.user()
    if(!user)return response({user:null})
    if(scope!=='account')return response({user:profile(user)})
    const [listings,enquiries]=await Promise.all([
      payload.find({collection:'listings',user,overrideAccess:false,where:{owner:{equals:user.id}},depth:1,limit:100,sort:'-updatedAt'}),
      payload.find({collection:'property-enquiries',user,overrideAccess:false,depth:0,limit:100,sort:'-createdAt'}),
    ])
    return response({user:profile(user),listings:listings.docs,enquiries:enquiries.docs})
  }catch{return response({error:'Could not load marketplace data. Try again.'},500)}
}
export async function POST(request:Request){
  // Require a browser same-origin submission, including multipart uploads.
  if(!['same-origin','none'].includes(request.headers.get('sec-fetch-site')??''))return response({error:'Invalid submission origin.'},403)
  try{
    const payload=await getPayloadClient()
    if(request.headers.get('content-type')?.startsWith('multipart/form-data')){
      const user=await appAuth.user()
      if(!user)return response({error:'Sign in before uploading.'},401)
      if(Number(request.headers.get('content-length'))>21_000_000)return response({error:'Files must be under 20 MB.'},400)
      const file=(await request.formData()).get('file')
      if(!(file instanceof File)||!file.size||file.size>20_000_000||!['image/jpeg','image/png','image/webp','video/mp4','application/pdf'].includes(file.type))return response({error:'Choose a JPG, PNG, WebP, MP4 or PDF under 20 MB.'},400)
      const media=await payload.create({collection:'listing-media',user,overrideAccess:false,data:{alt:text(file.name,150)},file:{name:file.name,mimetype:file.type,size:file.size,data:Buffer.from(await file.arrayBuffer())}})
      return response({media})
    }
    const body=await request.json()
    const email=text(body.email,254).toLowerCase()
    if(body.action==='signup'){
      const name=text(body.name,100), username=mobileNumber(text(body.mobile,30)), password=text(body.password,128)
      if(!name||!roles.includes(body.userType)||!email.includes('@')||password.length<8||!(/^[6-9]\d{9}$/.test(username)))return response({error:'Check your name, mobile number, email, password and account type.'},400)
      await payload.create({collection:'users',overrideAccess:false,data:{name,username,email,password,userType:body.userType}})
      return response({user:profile(await appAuth.login(email,password))})
    }
    if(body.action==='login'){
      const identity=text(body.identity,254).toLowerCase()
      try{return response({user:profile(await appAuth.login(identity.includes('@')?identity:mobileNumber(identity),text(body.password,128)))})}
      catch{return response({error:'Could not sign in with those credentials.'},401)}
    }
    if(body.action==='logout'){await appAuth.logout();return response({ok:true})}
    if(body.action==='enquiry'||body.action==='report'){
      const listing=id(body.id)
      if(listing==null||!text(body.name,100)||!email.includes('@')||!text(body.message,2000))return response({error:'Provide your name, email and message.'},400)
      await payload.create({collection:'property-enquiries',overrideAccess:false,data:{listing,name:text(body.name,100),email,message:text(body.message,2000),kind:body.action==='report'?'Report':'Enquiry'}})
      return response({ok:true})
    }
    const user=await appAuth.user()
    if(!user)return response({error:'Please sign in to continue.'},401)
    if(body.action==='profile'){
      const name=text(body.name,100)
      if(!name||!roles.includes(body.userType))return response({error:'Enter your name and account type.'},400)
      return response({user:profile(await payload.update({collection:'users',id:user.id,user,overrideAccess:false,data:{name,userType:body.userType}}))})
    }
    const listingId=id(body.id)
    if(body.action==='favorite'&&listingId!=null){
      const visible=await payload.find({collection:'listings',overrideAccess:false,where:{and:[{id:{equals:listingId}},{status:{equals:'Published'}}]},limit:1,depth:0})
      if(!visible.totalDocs)return response({error:'This listing is not available.'},404)
      const previous=(user.saved??[]).map(item=>typeof item==='object'?item.id:item)
      const saved=previous.some(i=>String(i)===String(listingId))?previous.filter(i=>String(i)!==String(listingId)):[...previous,listingId]
      return response({user:profile(await payload.update({collection:'users',id:user.id,user,overrideAccess:false,data:{saved}}))})
    }
    if(body.action==='delete'&&listingId!=null){
      await payload.delete({collection:'listings',id:listingId,user,overrideAccess:false});return response({ok:true})
    }
    if(body.action==='status'&&listingId!=null&&['Sold','Rented','Pending Approval'].includes(body.status)){
      const listing=await payload.update({collection:'listings',id:listingId,user,overrideAccess:false,data:{status:body.status}})
      return response({listing})
    }
    if(body.action==='save'){
      const data:Record<string,unknown>={status:body.submit?'Pending Approval':'Draft'}
      for(const [,entries] of steps)for(const [key,,kind] of entries){
        const value=body.values?.[key]
        if(kind==='number'||kind==='coordinate')data[key]=value!=='' && value!=null && Number.isFinite(Number(value))?Number(value):null
        else if(kind==='checkbox')data[key]=value===true
        else if(kind==='amenities')data[key]=Array.isArray(value)?amenityOptions.filter(a=>value.includes(a)):[]
        else if(kind==='date')data[key]=typeof value==='string'&&/^\d{4}-\d\d-\d\d$/.test(value)?value:null
        else data[key]=text(value,kind==='textarea'?6000:300)||null
      }
      data.photos=Array.isArray(body.values?.photos)?body.values.photos.slice(0,10).map(id).filter((x:unknown)=>x!=null):[]
      data.video=id(body.values?.video)??null
      data.floorPlan=id(body.values?.floorPlan)??null
      const clean=data as Partial<Listing>
      const listing=listingId!=null?await payload.update({collection:'listings',id:listingId,user,overrideAccess:false,data:clean}):await payload.create({collection:'listings',user,overrideAccess:false,data:clean as Omit<Listing,'id'|'createdAt'|'updatedAt'>})
      return response({listing})
    }
    return response({error:'Unknown marketplace action.'},400)
  }catch(error){
    const e=error as {status?:number;message?:string;data?:{errors?:{message:string}[]}}
    if(e.status&&e.status<500)return response({error:e.data?.errors?.[0]?.message??e.message??'Check the submitted information.'},e.status)
    return response({error:'The marketplace could not complete your request. Please try again.'},500)
  }
}
