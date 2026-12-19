'use client'
import Image from 'next/image'
import { Marketplace, PublicListings, SellerBanner } from './Marketplace'
import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const paths = {
  pin:'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
  phone:'M22 16.9v3a2 2 0 0 1-2.2 2 18 18 0 0 1-7.8-2.8 18 18 0 0 1-5.5-5.5 18 18 0 0 1-2.8-7.8A2 2 0 0 1 5.7 3h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.5 2.1l-1.3 1.3a14 14 0 0 0 5.5 5.5l1.3-1.3a2 2 0 0 1 2.1-.5l2.1.4a2 2 0 0 1 1.6 1.9Z',
  arrow:'M4 12h15m-6-6 6 6-6 6', left:'M20 12H5m6-6-6 6 6 6', down:'m6 9 6 6 6-6',
  search:'M16 16l5 5M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  home:'m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm6 11v-7h6v7',
  office:'M3 21h18M6 21V4h12v17M9 8h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1',
  swap:'M3 7h17l-4-4m4 4-4 4m5 6H4l4-4m-4 4 4 4',
  key:'M15 15a6 6 0 1 0-6-6L3 15v5h5v-3h3l2-2Z M16 8h.01',
  land:'m3 9 9-5 9 5-9 5Zm0 4 9 5 9-5M3 17l9 5 9-5',
  tools:'m14 7 3 3 4-4a6 6 0 0 1-7 8l-7 7a2 2 0 0 1-3-3l7-7a6 6 0 0 1 8-7Z',
  shield:'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-4-10 3 3 5-6',
  check:'m5 12 4 4L19 6', heart:'M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 21l8.8-8.8a5.4 5.4 0 0 0 0-7.6Z',
  chat:'M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-4-.9L3 21l1.9-5.5a9 9 0 0 1-.9-4A8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8Z',
  bed:'M3 18v3m18-3v3M3 18v-8m18 8v-4a2 2 0 0 0-2-2H3m0 6h18M6 12V8h5v4',
  area:'M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5M8 16l8-8',
  menu:'M3 6h18M3 12h18M3 18h18', close:'m6 6 12 12M18 6 6 18',
  wallet:'M20 8V5H5a2 2 0 0 0 0 4h16v11H5a2 2 0 0 1-2-2V7m18 6h-6v4h6m-4-2h.01',
  instagram:'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm9 9a4 4 0 1 0-8 0 4 4 0 0 0 8 0Zm2-6h.01',
  facebook:'M15 22v-9h3l.5-4H15V7c0-1 .5-2 2-2h2V2h-3c-4 0-5 2-5 5v2H8v4h3v9',
}
type IconName = keyof typeof paths
function Icon({name, size=20, className=''}:{name:IconName,size?:number,className?:string}){
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}><path d={paths[name]}/></svg>
}

const address = 'Parmeshwar Dayal Road, Barmasiya, Deoghar, Jharkhand – 814112'
const phone = 'tel:+919304979927'
const whatsapp = 'https://wa.me/919304979927?text=Hello%20Shiv%20Construction%2C%20I%27d%20like%20to%20make%20an%20enquiry.'
const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
const nav = [['Home','/'],['About Us','/about'],['Properties','/properties'],['Our Services','/services'],['Contact Us','/contact'],['Pricing','/pricing']]
const properties = [
  {id:'shiv-residency', title:'Shiv Residency', area:'1,280', location:'Barmasiya', type:'Apartment', beds:'3 BHK', price:48, image:'apartment', position:'50% 32%', description:'A thoughtfully laid out three-bedroom apartment in Barmasiya. Open living and dining areas connect to a private balcony, making everyday life feel a little more spacious.', amenities:['Private balcony','Lift access','Dedicated parking']},
  {id:'the-heritage-villa', title:'The Heritage Villa', area:'2,450', location:'Jasidih', type:'Villa', beds:'4 BHK', price:95, image:'villa', position:'50% 43%', description:'An independent four-bedroom villa in Jasidih, with generous living areas and a landscaped garden. Large windows bring natural light into the home throughout the day.', amenities:['Private garden','Covered parking','Family lounge']},
  {id:'city-centre-business-hub', title:'City Centre Business Hub', area:'1,650', location:'Tower Chowk', type:'Commercial', beds:'Open plan', price:72, image:'office', position:'50% 32%', description:'An open-plan commercial space near Tower Chowk. The flexible floor area can be configured for a professional office, studio or service-based business.', amenities:['Flexible layout','Lift access','Street frontage']},
]
type Property = typeof properties[number]
const services: [IconName,string,string][] = [
  ['home','Residential Property','Find the right apartment, villa or family home for the way you want to live.'],
  ['office','Commercial Property','Explore well-located office, retail and business spaces across Deoghar.'],
  ['swap','Buy & Sell Properties','Get practical guidance on pricing, negotiations and the steps to close.'],
  ['key','Property on Rent','Find a place to live or work, or get help finding a tenant for your property.'],
  ['land','Land & Plot','Compare plots by location, access and suitability for your plans.'],
  ['tools','Construction Services','Plan and build with a team that prioritises materials, workmanship and clear communication.'],
]
const reasons: [IconName,string,string][] = [
  ['shield','Trusted Property Consulting','Straightforward advice based on your priorities.'],
  ['check','Transparent Deals','Clear terms and open communication from the start.'],
  ['tools','Quality Construction','Attention to materials, details and finish.'],
  ['heart','Customer Satisfaction','Your needs guide every recommendation.'],
  ['pin','Local Market Knowledge','On-the-ground insight into Deoghar’s neighbourhoods.'],
  ['chat','Dedicated Support','A team you can reach as questions come up.'],
]

const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10'
const section = 'py-15 md:py-22'
const btn = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-5 text-sm font-semibold transition-colors'
const gold = `${btn} bg-gold text-[#172437] hover:bg-[#e8bf69]`
const outline = `${btn} border border-[#ccd5df] text-navy hover:bg-mist`
const field = 'min-h-12 w-full rounded-md border border-[#ccd5df] bg-white px-3.5 text-sm text-navy placeholder:text-muted'

function Photo({name, alt, className='', position='center'}:{name:string,alt:string,className?:string,position?:string}){
  const [failed,setFailed]=useState(false)
  return failed ? <div role="img" aria-label={`${alt} — image unavailable`} className={`grid place-items-center bg-navy px-5 text-white ${className}`}><span className="flex items-center gap-2 text-sm"><Icon name="office"/>Image unavailable</span></div>
    : <Image width={name==='hero'?1536:name==='about'?1280:512} height={name==='hero'?864:name==='about'?960:734} sizes={name==='hero'?'100vw':name==='about'?'(max-width: 768px) 100vw, 50vw':'(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'} priority={name==='hero'} src={`/images/${name}.webp`} alt={alt} onError={()=>setFailed(true)} className={`object-cover ${className}`} style={{objectPosition:position}}/>
}
function Logo(){
  return <a href="#/" className="inline-flex min-h-12 items-center gap-2.5" aria-label="Shiv Construction home"><svg aria-hidden="true" width="38" height="39" viewBox="0 0 40 42" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="text-gold"><path d="M3 37h34M7 37V19l9-5v23m0-23V9l10-5v33m0-22 7 4v18M11 23v3m0 4v3m10-20v4m0 4v4m0 4v4m9-11v4m0 4v3"/></svg><span className="font-heading leading-tight"><span className="block text-[24px] font-bold tracking-[.15em]">SHIV</span><span className="block text-xs font-semibold tracking-[.14em]">CONSTRUCTION</span></span></a>
}
function Eyebrow({children,light=false}:{children:ReactNode,light?:boolean}){
  return <p className={`mb-3.5 flex items-center gap-2.5 text-sm font-semibold tracking-[.13em] uppercase ${light?'text-[#f2cf83]':'text-[#795713]'}`}><span className="h-px w-6 bg-gold"/>{children}</p>
}
function Header({route}:{route:string}){
  const [open,setOpen]=useState(false)
  const active=(to:string)=>to==='/'?route==='/':route.startsWith(to)
  return <header className="sticky top-0 z-30 shadow-[0_2px_10px_#142b4a12]">
    <div className="bg-navy text-white"><div className={`${wrap} flex min-h-10 flex-wrap items-center justify-between gap-x-4 text-sm`}><span className="py-2"><strong className="text-[#f2cf83]">Dinesh Kumar</strong> <span className="text-[#edf1f6]">· Managing Director / Owner</span></span><a href={phone} className="hidden min-h-11 items-center gap-2 hover:text-gold sm:flex"><Icon name="phone" size={15} className="text-gold"/>+91 93049 79927</a></div></div>
    <div className="bg-white"><div className={`${wrap} flex min-h-[72px] items-center justify-between gap-4 lg:min-h-[78px]`}>
      <Logo/>
      <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:flex">{nav.map(([label,to])=><a key={to} href={`#${to}`} aria-current={active(to)?'page':undefined} className={`relative grid min-h-[78px] place-items-center text-sm font-semibold hover:text-[#795713] ${active(to)?"after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-gold":'text-muted'}`}>{label}</a>)}</nav>
      <div className="flex items-center gap-2"><a href="#/account" className={`${outline} hidden sm:inline-flex`}>My Account</a><a href="#/post" className={`${gold} px-2.5 text-center sm:px-4`}>POST PROPERTY FREE</a><button type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open?'Close navigation':'Open navigation'} onClick={()=>setOpen(!open)} className="grid size-11 place-items-center rounded-md border border-line xl:hidden"><Icon name={open?'close':'menu'}/></button></div>
    </div>
    {open&&<nav id="mobile-navigation" aria-label="Mobile navigation" onKeyDown={e=>{if(e.key==='Escape'){setOpen(false);document.querySelector<HTMLButtonElement>('[aria-controls="mobile-navigation"]')?.focus()}}} className={`${wrap} grid gap-1 border-t border-line py-3 xl:hidden`}>{nav.map(([label,to])=><a key={to} href={`#${to}`} onClick={()=>setOpen(false)} aria-current={active(to)?'page':undefined} className={`flex min-h-11 items-center rounded-md px-3 text-sm font-semibold ${active(to)?'bg-mist':''}`}>{label}</a>)}<a href="#/account" onClick={()=>setOpen(false)} className={outline}>My Account / Sign In</a></nav>}</div>
  </header>
}

const filters: {name:string,label:string,icon:IconName,placeholder:string,options:string[][]}[] = [
  {name:'type',label:'Property Type',icon:'home',placeholder:'Any property type',options:[['Apartment','Apartment'],['Villa','Villa'],['Commercial','Commercial']]},
  {name:'location',label:'Location',icon:'pin',placeholder:'All locations',options:[['Barmasiya','Barmasiya'],['Jasidih','Jasidih'],['Tower Chowk','Tower Chowk']]},
  {name:'budget',label:'Budget',icon:'wallet',placeholder:'Any budget',options:[['50','Up to ₹50 lakh'],['75','Up to ₹75 lakh'],['100','Up to ₹1 crore']]},
]
function Search({params=new URLSearchParams()}:{params?:URLSearchParams}){
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    const query=new URLSearchParams()
    new FormData(e.currentTarget).forEach((value,key)=>{if(value)query.set(key,String(value))})
    window.location.hash=`/properties${query.size?`?${query}`:''}`
  }
  return <form onSubmit={submit} aria-label="Search properties" className="grid gap-2 rounded-xl border border-line bg-white p-3.5 text-navy shadow-[0_12px_36px_#142b4a19] sm:grid-cols-[repeat(3,minmax(0,1fr))_auto] sm:items-center sm:gap-0 sm:p-4">
    {filters.map(({name,label,icon,placeholder,options})=><label key={name} className="flex min-w-0 items-center gap-3 border-b border-line px-2 py-1 sm:border-r sm:border-b-0 sm:px-3 lg:px-5">
      <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#faf4e6] text-[#795713]"><Icon name={icon} size={18}/></span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{label}</span><span className="relative block"><select name={name} defaultValue={params.get(name)??''} className="min-h-11 w-full cursor-pointer appearance-none bg-white pr-5 text-sm text-muted"><option value="">{placeholder}</option>{options.map(([value,text])=><option key={value} value={value}>{text}</option>)}</select><Icon name="down" size={15} className="pointer-events-none absolute top-3.5 right-0 text-muted"/></span></span>
    </label>)}
    <button className={`${gold} sm:ml-3 lg:px-7`} type="submit"><Icon name="search" size={18}/>Search</button>
  </form>
}
function Hero(){
  return <div className="relative">
    <section className="relative isolate flex min-h-[510px] items-center bg-[#101e30] text-white md:min-h-[570px]">
      <Photo name="hero" alt="Contemporary residence with warmly lit windows at dusk" className="absolute inset-0 -z-20 h-full w-full" position="center 54%"/>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#081629_0%,#0b1a2eda_27%,#10233a65_65%,#0d1e301c_100%)] max-sm:bg-[linear-gradient(90deg,#081629ef,#0b1a2eb5)]"/>
      <div className={`${wrap} pt-13 pb-22 md:pt-15 md:pb-26`}>
        <Eyebrow light>Real estate &amp; construction · Deoghar</Eyebrow>
        <h1 className="max-w-[680px] text-[clamp(2.15rem,5vw,4.15rem)] leading-[1.12] font-semibold tracking-[-.045em]">Find Your Dream Property With <span className="text-[#e4b95f]">Shiv Construction.</span></h1>
        <p className="mt-5 max-w-[520px] text-base leading-relaxed text-[#edf1f6] md:text-[18px]">Your Trusted Partner for Buying, Selling, Renting &amp; Construction.</p>
        <div className="mt-8 flex flex-wrap gap-3"><a className={gold} href="#/properties">Explore Properties <Icon name="arrow" size={17}/></a><a className={`${btn} border border-white/70 text-white hover:bg-white hover:text-navy`} href="#/contact">Contact Us</a></div>
      </div>
    </section>
    <div className={`${wrap} relative -mt-9 md:-mt-[47px]`}><Search/></div>
  </div>
}
function PropertyCard({item}:{item:Property}){
  const detail=`#/properties/${item.id}`
  return <article className="group overflow-hidden rounded-xl border border-line bg-white shadow-[0_3px_14px_#142b4a0b] transition-shadow hover:shadow-[0_10px_28px_#142b4a23]">
    <a href={detail} aria-label={`View ${item.title}`} className="relative block h-53 overflow-hidden"><Photo name={item.image} alt={`Illustration of ${item.title}`} className="h-full w-full transition-transform duration-500 group-hover:scale-105" position={item.position}/><span className="absolute top-3.5 left-3.5 rounded bg-white px-2.5 py-1.5 text-xs font-bold">{item.type}</span><span className="absolute top-3.5 right-3.5 rounded bg-navy px-2.5 py-1.5 text-xs font-semibold text-white">Demo listing</span></a>
    <div className="p-5"><p className="font-heading text-lg font-semibold">₹{item.price} lakh</p><h3 className="mt-1 text-xl font-semibold"><a className="inline-flex min-h-11 items-center hover:underline" href={detail}>{item.title}</a></h3><p className="flex items-center gap-1.5 text-sm text-muted"><Icon name="pin" size={16}/>{item.location}, Deoghar</p>
      <div className="my-4 flex flex-wrap gap-x-5 gap-y-2 border-y border-line py-3.5 text-sm text-muted"><span className="flex items-center gap-1.5"><Icon name={item.type==='Commercial'?'office':'bed'} size={17}/>{item.beds}</span><span className="flex items-center gap-1.5"><Icon name="area" size={16}/>{item.area} sq ft</span></div>
      <div className="grid grid-cols-[1.3fr_1fr] gap-2"><a className={`${btn} bg-navy px-2 text-white hover:bg-[#21446d]`} href={detail}>View Details <Icon name="arrow" size={15}/></a><a className={`${outline} px-2`} href={`#/contact?property=${item.id}`}>Contact</a></div>
    </div>
  </article>
}
function Featured(){
  return <section className={`${wrap} ${section}`}><div className="mb-8 flex flex-wrap items-end justify-between gap-5"><div><Eyebrow>Curated listings</Eyebrow><h2 className="text-3xl leading-tight font-semibold tracking-tight md:text-[40px]">Featured Properties</h2><p className="mt-2.5 text-sm leading-relaxed text-muted md:text-base">Explore a selection of sample homes and commercial spaces in Deoghar.</p></div><a className={outline} href="#/properties">View All Properties <Icon name="arrow" size={17}/></a></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{properties.map(item=><PropertyCard key={item.id} item={item}/>)}</div></section>
}
function About({full=false}:{full?:boolean}){
  return <section className={`bg-mist ${section}`}><div className={`${wrap} grid items-center gap-9 md:grid-cols-2 lg:gap-17`}>
    <div className="relative"><Photo name="about" alt="Modern apartment building with planted balconies" className="h-76 w-full rounded-xl md:h-[430px]"/><span className="absolute right-4 bottom-4 rounded-md bg-navy px-4 py-3 text-sm font-semibold text-white">Rooted in Deoghar</span></div>
    <div><Eyebrow>About Shiv Construction</Eyebrow><h2 className="text-3xl font-semibold tracking-tight md:text-[40px] md:leading-tight">Building Trust, One Property at a Time.</h2><p className="mt-4 leading-relaxed text-muted">Shiv Construction helps people across Deoghar buy, sell, rent and build. We pair local real estate experience with practical construction know-how, so you can weigh your options and understand what comes next.</p>{full&&<p className="mt-3 leading-relaxed text-muted">From choosing a neighbourhood to discussing your build, we take the time to understand your goals and talk through the details that matter.</p>}<ul className="my-6 grid gap-3 min-[480px]:grid-cols-2">{['Local experience','Transparent dealings','Quality workmanship','Customer-first service'].map(text=><li key={text} className="flex items-center gap-2 text-sm font-medium"><Icon name="check" size={18} className="text-[#795713]"/>{text}</li>)}</ul><a className={gold} href={full?'#/contact':'#/about'}>{full?'Meet Our Team':'More About Us'} <Icon name="arrow" size={17}/></a></div>
  </div></section>
}
function Cards({why=false, full=false}:{why?:boolean,full?:boolean}){
  return <section className={`${section} ${why?'bg-mist':''}`}><div className={wrap}><div className="mx-auto mb-9 max-w-2xl text-center"><div className="flex justify-center"><Eyebrow>{why?'The Shiv difference':'What we do'}</Eyebrow></div><h2 className="text-3xl leading-tight font-semibold tracking-tight md:text-[40px]">{why?'Why Choose Us?':'Our Services'}</h2><p className="mt-2.5 text-sm leading-relaxed text-muted md:text-base">{why?'Local knowledge and clear advice, from the first conversation to the final decision.':'Property and construction support for every step of your plans.'}</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{(why?reasons:services).map(([icon,title,text])=><article key={title} className="rounded-xl border border-line bg-white p-6 transition-shadow hover:shadow-lg"><span className="mb-4 grid size-11 place-items-center rounded-lg bg-[#faf4e6] text-[#795713]"><Icon name={icon} size={22}/></span><h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>{!why&&full&&<a href={`#/contact?service=${encodeURIComponent(title)}`} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline">Ask about this service <Icon name="arrow" size={16}/></a>}</article>)}</div>{!why&&!full&&<div className="mt-7 text-center"><a href="#/services" className={outline}>Explore All Services <Icon name="arrow" size={17}/></a></div>}</div></section>
}
function CTA(){
  return <section className="bg-navy text-white"><div className={`${wrap} flex flex-wrap items-center justify-between gap-6 py-12 md:py-16`}><div><Eyebrow light>Let’s get started</Eyebrow><h2 className="max-w-[770px] text-3xl leading-tight font-semibold tracking-tight md:text-[38px]">Looking to Buy, Sell or Build Your Dream Property?</h2><p className="mt-3 text-[#e2e9f2]">Let Shiv Construction help you find the perfect solution.</p></div><a className={gold} href="#/contact">Talk to Our Team <Icon name="arrow" size={17}/></a></div></section>
}
function Contact({params=new URLSearchParams()}:{params?:URLSearchParams}){
  const selected=properties.find(item=>item.id===params.get('property'))?.title??params.get('service')
  const [review,setReview]=useState('')
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    const data=new FormData(e.currentTarget)
    setReview(`Hello Shiv Construction, my name is ${data.get('name')}.\nPhone: ${data.get('phone')}\nEmail: ${data.get('email')}\n${data.get('message')}`)
  }
  return <section id="contact" className={`${wrap} ${section} grid scroll-mt-32 items-start gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-17`}>
    <div><Eyebrow>Contact us</Eyebrow><h2 className="text-3xl leading-tight font-semibold tracking-tight md:text-[40px]">Let’s talk about your plans.</h2><p className="mt-3 leading-relaxed text-muted">Have a property in mind or want to discuss a build? Get in touch with our Deoghar team.</p><div className="my-5 space-y-2"><a href={phone} className="flex min-h-11 items-center gap-3 font-semibold hover:underline"><Icon name="phone"/>+91 93049 79927</a><div className="flex gap-3 text-sm leading-relaxed text-muted"><Icon name="pin" className="text-navy"/><address className="not-italic">{address}</address></div></div>
    <a href={map} target="_blank" rel="noreferrer" className="relative isolate grid min-h-42 place-items-center overflow-hidden rounded-xl border border-line bg-mist px-3 text-center text-sm font-semibold hover:underline"><svg aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full" viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice"><path fill="none" stroke="#dbe4ed" strokeWidth="10" d="M-20 140 210 55 420 100M20-20l140 210M260-20l40 200M-10 40l235 35 175-72"/><path fill="none" stroke="#fff" strokeWidth="4" d="M-20 140 210 55 420 100M20-20l140 210M260-20l40 200M-10 40l235 35 175-72"/></svg><span className="flex flex-col items-center gap-2 rounded-md bg-white px-4 py-3 shadow-sm"><Icon name="pin" className="text-[#795713]"/>Open in Google Maps</span></a>
    <a href={whatsapp} target="_blank" rel="noreferrer" className={`${outline} mt-4`}><Icon name="chat" size={18}/>Chat on WhatsApp</a></div>
    <form onSubmit={submit} onChange={()=>setReview('')} className="grid gap-4 rounded-xl border border-line bg-mist p-5 sm:p-8"><h3 className="text-xl font-semibold">Make an enquiry</h3><p className="text-sm leading-relaxed text-muted">Prepare your message here, then send it through WhatsApp.</p><div className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-1.5 text-sm font-semibold">Name<input name="name" autoComplete="name" placeholder="Your name" className={field} required/></label>
      <label className="grid gap-1.5 text-sm font-semibold">Phone Number<input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" className={field} required/></label>
    </div><label className="grid gap-1.5 text-sm font-semibold">Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" className={field} required/></label><label className="grid gap-1.5 text-sm font-semibold">Message<textarea name="message" rows={4} className={`${field} py-3`} placeholder="Tell us what you’re looking for" defaultValue={selected?`I’d like to know more about ${selected}.`:''} required/></label><button type="submit" className={`${gold} justify-self-start`}>Prepare Enquiry <Icon name="arrow" size={17}/></button>{review&&<div role="status" className="rounded-md border border-line bg-white p-4 text-sm"><p>Your message is ready. Nothing has been sent yet.</p><a href={`https://wa.me/919304979927?text=${encodeURIComponent(review)}`} target="_blank" rel="noreferrer" className={`${outline} mt-3`}>Continue to WhatsApp <Icon name="arrow" size={17}/></a></div>}</form>
  </section>
}
function Footer(){
  return <footer className="bg-[#0c1e35] text-white"><div className={`${wrap} grid gap-8 py-11 sm:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_1fr_1fr]`}><div><Logo/><p className="mt-4 max-w-65 text-sm leading-relaxed text-[#d8e2ef]">Building Trust, Creating Futures. Your local partner for property and construction in Deoghar.</p><div className="mt-4 flex gap-2">{([['facebook','Facebook','https://www.facebook.com/search/top?q=Shiv%20Construction%20Deoghar'],['instagram','Instagram search','https://www.instagram.com/explore/search/keyword/?q=Shiv%20Construction%20Deoghar'],['chat','WhatsApp',whatsapp]] as [IconName,string,string][]).map(([icon,label,to])=><a key={label} href={to} aria-label={label==='Facebook'?'Search Facebook for Shiv Construction':label} target="_blank" rel="noreferrer" className="grid size-11 place-items-center rounded-md border border-[#50647b] hover:text-gold"><Icon name={icon} size={18}/></a>)}</div></div><div><h2 className="mb-2 font-semibold">Quick Links</h2>{nav.map(([label,to])=><a key={to} href={`#${to}`} className="flex min-h-11 items-center text-sm text-[#d8e2ef] hover:text-gold">{label}</a>)}</div><div><h2 className="mb-2 font-semibold">Services</h2>{services.map(([,label])=><a key={label} href={`#/contact?service=${encodeURIComponent(label)}`} className="flex min-h-11 items-center text-sm text-[#d8e2ef] hover:text-gold">{label}</a>)}</div><div><h2 className="mb-2 font-semibold">Contact Details</h2><a className="flex min-h-11 items-center gap-2 text-sm hover:text-gold" href={phone}><Icon name="phone" size={16}/>+91 93049 79927</a><address className="mt-2 flex gap-2 text-sm leading-relaxed text-[#d8e2ef] not-italic"><Icon name="pin" size={16}/>{address}</address></div></div><div className="border-t border-[#50647b]"><p className={`${wrap} py-5 text-sm text-[#d8e2ef]`}>© 2026 Shiv Construction. All Rights Reserved.</p></div></footer>
}
function Banner({tag,title,text}:{tag:string,title:string,text:string}){
  return <section className="bg-navy text-white"><div className={`${wrap} py-12 md:py-17`}><a className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm text-[#e2e9f2] hover:text-gold" href="#/"><Icon name="left" size={16}/>Home</a><Eyebrow light>{tag}</Eyebrow><h1 className="text-4xl leading-tight font-semibold tracking-tight md:text-[58px]">{title}</h1><p className="mt-3 max-w-2xl leading-relaxed text-[#e2e9f2]">{text}</p></div></section>
}
function Listings({params}:{params:URLSearchParams}){
  const items=properties.filter(item=>(!params.get('type')||params.get('type')===item.type)&&(!params.get('location')||params.get('location')===item.location)&&(!params.get('budget')||item.price<=Number(params.get('budget'))))
  return <><Banner tag="Property collection" title="Properties in Deoghar" text="Browse demo listings for homes and commercial spaces. Prices, images and details are illustrative."/><section className={`${wrap} py-9 md:py-14`}><Search key={params.toString()} params={params}/><div className="my-5 flex flex-wrap items-center justify-between gap-2"><p aria-live="polite" className="text-sm font-semibold">{items.length} {items.length===1?'property':'properties'} found</p>{params.size>0&&<a href="#/properties" className="inline-flex min-h-11 items-center text-sm font-semibold underline">Clear filters</a>}</div>{items.length?<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map(item=><PropertyCard key={item.id} item={item}/>)}</div>:<div className="rounded-xl bg-mist p-8"><h2 className="text-xl font-semibold">No properties match your search</h2><p className="mt-2 text-sm text-muted">Try widening your budget or choosing a different neighbourhood.</p><a href="#/properties" className={`${outline} mt-4`}>Show all properties</a></div>}</section></>
}
function Details({item}:{item:Property}){
  return <section className={`${wrap} py-8 md:py-13`}><a href="#/properties" className="mb-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"><Icon name="left" size={17}/>All Properties</a><div className="grid items-start gap-7 lg:grid-cols-[1.6fr_1fr]"><div><Photo key={item.id} name={item.image} alt={`Illustration of ${item.title}`} position={item.position} className="h-70 w-full rounded-xl md:h-[470px]"/><h2 className="mt-7 text-2xl font-semibold">About this property</h2><p className="mt-3 leading-relaxed text-muted">{item.description}</p><ul className="mt-4 flex flex-wrap gap-3">{item.amenities.map(a=><li key={a} className="rounded-md bg-mist px-3 py-2 text-sm">{a}</li>)}</ul></div><aside className="row-start-1 rounded-xl border border-line bg-mist p-6 lg:col-start-2"><p className="mb-3 inline-block rounded bg-navy px-3 py-1 text-xs font-semibold text-white">Demo listing</p><h1 className="text-3xl leading-tight font-semibold tracking-tight md:text-4xl">{item.title}</h1><p className="mt-3 flex items-center gap-2 text-sm text-muted"><Icon name="pin" size={17}/>{item.location}, Deoghar</p><p className="mt-5 font-heading text-2xl font-semibold">₹{item.price} lakh</p><div className="my-4 flex flex-wrap gap-3 border-y border-line py-4 text-sm text-muted"><span>{item.type}</span><span>{item.beds}</span><span>{item.area} sq ft</span></div><p className="mb-4 text-sm leading-relaxed text-muted">This is a sample listing. The price, images and property details do not represent a confirmed offer.</p><a className={gold} href={`#/contact?property=${item.id}`}>Enquire About This Property <Icon name="arrow" size={17}/></a></aside></div></section>
}
const readRoute=()=>window.location.hash.replace(/^#/,'')||'/'
export default function App(){
  const [route,setRoute]=useState('/')
  useEffect(()=>{const update=()=>setRoute(readRoute());update();window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[])
  const [page,query]=route.split('?')
  const params=new URLSearchParams(query)
  const item=properties.find(p=>page===`/properties/${p.id}`)
  useEffect(()=>{
    const title=item?.title??nav.find(([,path])=>path===page)?.[0]??'Marketplace'
    document.title=page==='/'?'Shiv Construction | Real Estate & Construction in Deoghar':`${title??'Page not found'} | Shiv Construction`
    window.scrollTo({top:0,behavior:'instant'})
    if(route===readRoute()&&document.activeElement!==document.body)document.getElementById('main')?.focus({preventScroll:true})
  },[route,page,item])
  return <><a href="#main" onClick={e=>{e.preventDefault();document.getElementById('main')?.focus()}} className="sr-only z-50 bg-white px-4 py-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a><Header key={page} route={page}/><main id="main" tabIndex={-1} className="outline-none">
    {page==='/'?<><Hero/><SellerBanner/><PublicListings featured/><Featured/><About/><Cards/><Cards why/><CTA/><Contact/></>:
      page==='/about'?<><Banner tag="About us" title="Building Trust, Creating Futures." text="Your local real estate and construction partner in Deoghar, Jharkhand."/><About full/><Cards why/><CTA/></>:
      page==='/services'?<><Banner tag="Our services" title="Property and construction services" text="From finding the right address to building from the ground up, we help you make informed decisions."/><Cards full/><CTA/></>:
      page==='/properties'?<><PublicListings key={route} initial={params}/><Listings params={params}/><CTA/></>:
      item?<Details item={item}/>: ['/post','/submitted','/login','/register','/forgot','/pricing'].includes(page)||page.startsWith('/account')||page.startsWith('/listing/')?<Marketplace key={route} page={page} params={params}/>:
      page==='/contact'?<><Banner tag="Get in touch" title="Contact Shiv Construction" text="Speak with our team about buying, selling, renting or building in Deoghar."/><Contact key={route} params={params}/></>:
      <><Banner tag="Page not found" title="That page isn’t here." text="Use the navigation to get back on track."/><div className={`${wrap} py-10`}><a href="#/properties" className={gold}>Explore Properties <Icon name="arrow" size={17}/></a></div></>}
  </main><Footer/></>
}
