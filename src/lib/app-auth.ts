import 'server-only'
import { cookies } from 'next/headers'
import { getPayloadClient } from './payload'

export function createAppAuth(collection:'users'){
  return {
    async user(){
      const token=(await cookies()).get('app-session')?.value
      if(!token)return null
      const {user}=await (await getPayloadClient()).auth({headers:new Headers({Authorization:`JWT ${token}`})})
      return user?.collection===collection&&!user.suspended?user:null
    },
    async login(identity:string,password:string){
      const result=await (await getPayloadClient()).login({collection,data:identity.includes('@')?{email:identity,password}:{username:identity,password},overrideAccess:false})
      if(!result.token||!result.user)throw new Error('Sign-in failed.')
      ;(await cookies()).set('app-session',result.token,{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',path:'/',expires:result.exp?new Date(result.exp*1000):undefined})
      return result.user
    },
    async logout(){(await cookies()).delete('app-session')},
  }
}
export const appAuth=createAppAuth('users')
