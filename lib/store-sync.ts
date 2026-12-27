type NewOrder = {
  ref:string; name:string; email:string; phone:string; notes:string;
  plan:string; tier:string; amount:number;
};

export function storage() {
  const url=process.env.SUPABASE_URL?.trim().replace(/\/$/,"");
  const key=process.env.SUPABASE_SECRET_KEY?.trim();
  if (!url || !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) || !key) return null;
  return {endpoint:url+"/rest/v1/vemars_orders",key};
}

export async function saveRequest(order:NewOrder) {
  const config=storage();
  if(!config) return false;
  const res=await fetch(config.endpoint+"?on_conflict=ref",{
    method:"POST",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(5000),
    headers:{apikey:config.key,"Content-Type":"application/json",Prefer:"resolution=ignore-duplicates,return=minimal"},
    body:JSON.stringify(order)
  });
  return res.ok;
}
