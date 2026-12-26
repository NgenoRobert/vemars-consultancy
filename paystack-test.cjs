// Run after npm run build. All transaction requests are mocked.
const assert = require('node:assert/strict');
const {NextRequest} = require('next/server');
const {GET,POST} = require('./.next/server/app/api/store/test/route.js').routeModule.userland;
const origin='http://localhost:3000', url=origin+'/api/store/test';
const sales=require('./.next/server/app/api/store/sales/route.js').routeModule.userland.POST;
let order, overrides={},mail,fail=false;
Object.assign(process.env,{TEST_DOWNLOAD_SECRET:'x'.repeat(40),TEST_SALES_PASSWORD:'y'.repeat(40),TEST_RECEIPT_EMAIL:'sample@example.com',RESEND_API_KEY:'fixture',RESEND_FROM_EMAIL:'demo@example.com'});
global.fetch=async (path,opts)=>{
  if(path.startsWith('https://api.resend.com/')){
    if(fail) throw Error();
    mail=JSON.parse(opts.body);
    return Response.json({id:'fixture'});
  }
  if(path.includes('perPage=')) return Response.json({status:true,data:['test','live'].map(domain=>({...order,domain,status:'success'}))});
  if(opts.body) order=JSON.parse(opts.body);
  return Response.json({status:true,data:opts.body?
    {authorization_url:'https://checkout.paystack.com/example',reference:order.reference}:
    {...order,customer:{email:'sample@example.com'},status:'success',domain:'test',paid_at:new Date().toISOString(),...overrides}});
};
(async()=>{
  process.env.PAYSTACK_TEST_ORIGIN=origin;
  process.env.PAYSTACK_TEST_SECRET_KEY='sk_test_fixture';
  process.env.VERCEL_ENV='production';
  assert.equal((await GET(new NextRequest(url))).status,404);
  process.env.VERCEL_ENV='development';
  for(const [tier,price,ext] of [['basic',50000,'pdf'],['standard',150000,'zip'],['premium',250000,'zip']]){
  overrides={};
  const response=await POST(new NextRequest(url,{method:'POST',headers:{origin},body:new URLSearchParams({tier,email:'sample@example.com'})}));
  assert.equal(response.headers.get('location'),'https://checkout.paystack.com/example');
  assert.equal(order.amount,price);
  const headers={cookie:response.headers.get('set-cookie').split(';')[0]};
  const verify=(ref=order.reference)=>GET(new NextRequest(url+'?reference='+ref,{headers}));
  assert.equal((await verify('unrelated')).status,303);
  for(overrides of [{paid_at:'2020-01-01'},{status:'pending'},{amount:1},{currency:'USD'},{reference:'other'},{domain:'live'}])
    assert.equal((await verify()).status,303);
  overrides={};
  mail=null;
  const pdf=await verify();
  assert.deepEqual(mail.to,['sample@example.com']);
  const link=mail.text.split('\n').find(line=>line.startsWith('http'));
  mail=null;
  const recovery=()=>GET(new NextRequest(link));
  assert.equal((await recovery()).status,200);
  assert.equal(mail,null);
  assert.equal((await GET(new NextRequest(link+'0'))).status,303);
  overrides={paid_at:new Date(Date.now()-25*3600000).toISOString()};
  assert.equal((await recovery()).status,303);
  overrides={customer:{email:'unapproved@example.com'}};
  assert.equal((await verify()).status,200);
  assert.equal(mail,null);
  overrides={};fail=true;
  assert.equal((await verify()).status,200);
  fail=false;
  const dashboard=token=>sales(new NextRequest(origin+'/api/store/sales',{method:'POST',headers:{origin,Authorization:'Bearer '+token}}));
  assert.equal((await dashboard('bad')).status,403);
  const report=await (await dashboard(process.env.TEST_SALES_PASSWORD)).json();
  assert.equal(report.orders.length,1);
  assert.equal(JSON.stringify(report).includes('example.com'),false);
  assert.equal(pdf.status,200);
  assert.deepEqual(Buffer.from(await pdf.arrayBuffer()),require('fs').readFileSync('test-assets/'+tier+'.'+ext));
  }
  console.log('Mock checkout checks passed');
})().catch(e=>{console.error(e);process.exitCode=1});
