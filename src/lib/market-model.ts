export const roles = ['Individual Owner','Real Estate Agent','Builder / Developer']
export const purposes = ['Sell','Rent / Lease','PG / Co-living']
export const categories = ['Residential','Commercial','Land / Plot']
export const types: Record<string,string[]> = {
  Residential:['Flat / Apartment','Independent House / Villa','Builder Floor','Residential Plot','Studio Apartment','Farmhouse'],
  Commercial:['Office Space','Shop / Showroom','Commercial Land','Warehouse','Industrial Building'],
  'Land / Plot':['Residential Plot','Commercial Land','Agricultural Land'],
}
export const statuses = ['Draft','Pending Approval','Published','Rejected','Sold','Rented','Expired']
export type Entry = [name:string,label:string,kind?:string,required?:boolean]
export const steps: [string, Entry[]][] = [
  ['Purpose',[['purpose','I want to','choice',true]]],
  ['Category',[['category','Property category','choice',true]]],
  ['Property Type',[['propertyType','Property type','choice',true]]],
  ['Location',[['state','State','text',true],['city','City','text',true],['locality','Locality','text',true],['society','Apartment / Society Name'],['address','Full Address'],['pin','PIN Code','pin'],['latitude','Map latitude','coordinate'],['longitude','Map longitude','coordinate']]],
  ['Property Details',[['bhk','BHK','number'],['bathrooms','Bathrooms','number'],['balconies','Balconies','number'],['area','Carpet Area (sq ft)','number',true],['builtUp','Built-up Area (sq ft)','number'],['furnishing','Furnishing Status','choice'],['floor','Floor Number','number'],['floors','Total Floors','number'],['age','Property Age (years)','number'],['parking','Parking spaces','number'],['available','Available From','date']]],
  ['Pricing',[['price','Expected Price / Monthly Rent (₹)','number',true],['deposit','Security Deposit (₹)','number'],['maintenance','Maintenance Charges (₹)','number'],['negotiable','Price Negotiable','checkbox']]],
  ['Photos & Media',[]],
  ['Description',[['title','Property Title','text',true],['description','Detailed Description','textarea',true],['amenities','Amenities','amenities'],['landmarks','Nearby landmarks'],['highlights','Property highlights']]],
  ['Contact',[['contactName','Owner / Contact Name','text',true],['mobile','Mobile Number','tel',true],['whatsapp','WhatsApp Number','tel'],['contactEmail','Email Address','email'],['preference','Contact Preference','choice']]],
  ['Review & Submit',[]],
]
export const choices: Record<string,string[]> = {purpose:purposes,category:categories,furnishing:['Unfurnished','Semi-furnished','Fully furnished'],preference:['Phone','WhatsApp','Website enquiry']}
export const amenityOptions = ['Parking','Lift','Security','Power backup','Garden','Gym','Swimming pool','Clubhouse']
export type MediaItem = {id:string|number;url?:string|null;filename?:string|null;mimeType?:string|null}
export type Listing = {id:string|number;status:string;createdAt:string;postedBy?:string;featured?:boolean;photos?:MediaItem[];video?:MediaItem;floorPlan?:MediaItem} & Record<string,unknown>
export const money = (value:unknown) => `₹${Number(value || 0).toLocaleString('en-IN')}`
export const mobileNumber = (value:string) => value.trim().replace(/^\+91[\s-]*/, '').replace(/[\s-]/g,'')
