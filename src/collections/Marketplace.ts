import type { Access, CollectionConfig, Field, FieldAccess } from 'payload'
import { APIError } from 'payload'
import { choices, mobileNumber, roles, statuses, steps, types } from '@/lib/market-model'

const admin: Access = ({req}) => req.user?.collection === 'admins'
const member: Access = ({req}) => req.user?.collection === 'users' && !req.user.suspended
const owned: Access = ({req}) => req.user?.collection === 'admins' ? true : req.user?.collection === 'users' && !req.user.suspended ? {owner:{equals:req.user.id}} : false
const staffOnlyField: FieldAccess = ({req})=>req.user?.collection==='admins'
const staffField = {create:staffOnlyField,update:staffOnlyField}
const privateListingField: FieldAccess = ({req,doc})=>req.user?.collection==='admins'||(req.user?.collection==='users'&&!!doc?.owner&&String(typeof doc.owner==='object'?doc.owner.id:doc.owner)===String(req.user.id))
const ownProfile: Access = ({req}) => req.user?.collection === 'admins' ? true : req.user?.collection === 'users' && !req.user.suspended ? {id:{equals:req.user.id}} : false
const publicListing = {status:{equals:'Published'}}

export const Users: CollectionConfig = {
  slug:'users',
  auth:{loginWithUsername:{allowEmailLogin:true,requireEmail:true},maxLoginAttempts:6,lockTime:600000},
  admin:{group:'Marketplace',useAsTitle:'name',defaultColumns:['name','email','userType','verified','suspended']},
  access:{admin:()=>false,create:({req})=>!req.user || req.user.collection==='admins',read:ownProfile,update:ownProfile,delete:admin},
  hooks:{beforeValidate:[({data,operation})=>{
    if(data?.username!=null){ data.username=mobileNumber(String(data.username)); if(!/^[6-9]\d{9}$/.test(data.username))throw new APIError('Enter a valid Indian mobile number.',400) }
    if(operation==='create'&&String(data?.password??'').length<8)throw new APIError('Password must have at least 8 characters.',400)
    return data
  }],beforeLogin:[({user})=>{if(user.suspended)throw new APIError('This account is unavailable.',403);return user}]},
  fields:[
    {name:'name',type:'text',required:true,maxLength:100},
    {name:'userType',type:'select',options:roles,required:true},
    {name:'verified',type:'checkbox',defaultValue:false,access:staffField},
    {name:'suspended',type:'checkbox',defaultValue:false,saveToJWT:false,access:staffField},
    {name:'saved',type:'relationship',relationTo:'listings',hasMany:true,maxDepth:0},
  ],
}

export const ListingMedia: CollectionConfig = {
  slug:'listing-media',
  admin:{group:'Marketplace'},
  access:{
    create:member,update:admin,delete:admin,
    read:async ({req,id})=>{
      if(req.user?.collection==='admins')return true
      const cookie = req.headers.get('cookie')?.match(/(?:^|;\s*)app-session=([\w.-]+)/)?.[1]
      const viewer = req.user??(cookie?(await req.payload.auth({headers:new Headers({Authorization:`JWT ${cookie}`})})).user:null)
      const own = viewer?.collection==='users' && !viewer.suspended ? {owner:{equals:viewer.id}} : null
      if(id&&own){
        const mine=await req.payload.find({collection:'listing-media',overrideAccess:true,depth:0,select:{id:true},limit:1,where:{and:[own,{id:{equals:id}}]}})
        if(mine.totalDocs)return own
      }
      const published = await req.payload.find({collection:'listings',overrideAccess:false,where:publicListing,depth:0,pagination:false,select:{photos:true,video:true,floorPlan:true}})
      const ids=published.docs.flatMap(doc=>[...(doc.photos??[]),doc.video,doc.floorPlan]).filter(value=>value!=null).map(value=>typeof value==='object'?value.id:value)
      const visible={id:{in:ids}}
      return own?{or:[own,visible]}:visible
    },
  },
  hooks:{beforeChange:[({data,req,operation})=>{if(operation==='create'&&req.user?.collection==='users')data.owner=req.user.id;return data}]},
  upload:{mimeTypes:['image/jpeg','image/png','image/webp','video/mp4','application/pdf'],modifyResponseHeaders:({headers})=>{headers.set('Cache-Control','private, no-store');return headers}},
  fields:[{name:'owner',type:'relationship',relationTo:'users',access:staffField},{name:'alt',type:'text'}],
}

const listingFields: Field[] = steps.flatMap(([,entries])=>entries.map(([name,,kind]):Field=>{
  if(name==='amenities')return {name,type:'text',hasMany:true}
  if(name==='propertyType')return {name,type:'select',options:[...new Set(Object.values(types).flat())]}
  if(choices[name])return {name,type:'select',options:choices[name]}
  if(kind==='number'||kind==='coordinate')return {name,type:'number',...(kind==='number'?{min:0}:{min:name==='latitude'?-90:-180,max:name==='latitude'?90:180})}
  if(kind==='checkbox')return {name,type:'checkbox'}
  if(kind==='email')return {name,type:'email',access:{read:privateListingField}}
  if(kind==='date')return {name,type:'date'}
  if(kind==='textarea')return {name,type:'textarea',maxLength:6000}
  return {name,type:'text',maxLength:300,...(name==='address'?{access:{read:privateListingField}}:{})}
}))
export const Listings: CollectionConfig = {
  slug:'listings',
  admin:{group:'Marketplace',useAsTitle:'title',defaultColumns:['title','status','purpose','city','owner','featured','updatedAt']},
  access:{
    create:member,update:owned,delete:owned,
    read:({req})=>req.user?.collection==='admins'?true:req.user?.collection==='users'&&!req.user.suspended?{or:[publicListing,{owner:{equals:req.user.id}}]}:publicListing,
  },
  fields:[
    {name:'owner',type:'relationship',relationTo:'users',index:true,access:{...staffField,read:privateListingField}},
    {name:'status',type:'select',options:statuses,defaultValue:'Draft',index:true,required:true},
    {name:'postedBy',type:'select',options:roles,access:staffField},
    {name:'featured',type:'checkbox',access:staffField,defaultValue:false},
    {name:'moderationNote',type:'textarea',access:{...staffField,read:privateListingField}},
    ...listingFields,
    {name:'photos',type:'upload',relationTo:'listing-media',hasMany:true,maxRows:10,maxDepth:1},
    {name:'video',type:'upload',relationTo:'listing-media',maxDepth:1},
    {name:'floorPlan',type:'upload',relationTo:'listing-media',maxDepth:1},
  ],
  hooks:{beforeChange:[async ({req,data,originalDoc,operation})=>{
    const user=req.user
    if(user?.collection==='users'){
      if(operation==='create'){data.owner=user.id;data.postedBy=user.userType}
      const requested=data.status
      if(requested==='Sold'||requested==='Rented'){
        if(originalDoc?.status!=='Published')throw new APIError('Only an active listing can be closed.',400)
      } else {
        if(requested&&!['Draft','Pending Approval',originalDoc?.status].includes(requested))throw new APIError('Only staff can publish or moderate listings.',403)
        data.status=requested==='Draft'?'Draft':'Pending Approval'
      }
      for(const key of ['photos','video','floorPlan'] as const){
        for(const id of (key==='photos'? data[key]??[] : data[key]?[data[key]]:[])){
          const media=await req.payload.findByID({collection:'listing-media',id,user,overrideAccess:false,depth:0})
          if(media.owner!==user.id || (key==='photos'&&!media.mimeType?.startsWith('image/')) || (key==='video'&&media.mimeType!=='video/mp4') || (key==='floorPlan'&& media.mimeType!=='application/pdf'&&!media.mimeType?.startsWith('image/')))throw new APIError('Invalid property media attachment.',400)
        }
      }
    }
    if(['Pending Approval','Published'].includes(data.status??originalDoc?.status)){
      const merged={...originalDoc,...data}
      for(const [,entries] of steps)for(const [key,label,,required] of entries)if(required && !String(merged[key]??'').trim())throw new APIError(`${label} is required before submission.`,400)
      if(!types[merged.category]?.includes(merged.propertyType)||merged.price<=0||merged.area<=0||!/^[6-9]\d{9}$/.test(mobileNumber(merged.mobile)))throw new APIError('Check property type, price, area and mobile number.',400)
    }
    return data
  }]},
}

export const Enquiries: CollectionConfig = {
  slug:'property-enquiries',admin:{group:'Marketplace',useAsTitle:'name'},
  access:{create:()=>true,read:owned,update:admin,delete:admin},
  fields:[
    {name:'listing',type:'relationship',relationTo:'listings',required:true,maxDepth:0},
    {name:'owner',type:'relationship',relationTo:'users',access:staffField,maxDepth:0},
    {name:'name',type:'text',required:true,maxLength:100},
    {name:'email',type:'email',required:true},
    {name:'message',type:'textarea',required:true,maxLength:2000},
    {name:'kind',type:'select',options:['Enquiry','Report'],defaultValue:'Enquiry'},
  ],
  hooks:{beforeChange:[async ({data,operation,req})=>{
    if(operation==='create'){
      const found=await req.payload.find({collection:'listings',where:{and:[publicListing,{id:{equals:data.listing}}]},overrideAccess:false,depth:0,user:req.user})
      if(!found.docs[0]) throw new APIError('This listing is not available.',404)
      // Resolve the private ownership relationship internally after validating public visibility.
      const listing=await req.payload.findByID({collection:'listings',id:data.listing,overrideAccess:true,depth:0,select:{owner:true}})
      data.owner=data.kind==='Report'?null:listing.owner
    }
    return data
  }]},
}
