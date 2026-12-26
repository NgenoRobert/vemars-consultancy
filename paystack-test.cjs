// Run after npm run build. All transaction requests are mocked.
const assert = require('node:assert/strict');
const {NextRequest} = require('next/server');
const {GET,POST} = require('./.next/server/app/api/store/test/route.js').routeModule.userland;
const origin='http://localhost:3000', url=origin+'/api/store/test';
let order, overrides={};
global.fetch=async (path,opts)=>{
  if(opts.body) order=JSON.parse(opts.body);
  return Response.json({status:true,data:opts.body?
    {authorization_url:'https://checkout.paystack.com/example',reference:order.reference}:
    {...order,status:'success',domain:'test',paid_at:new Date().toISOString(),...overrides}});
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
  const pdf=await verify();
  assert.equal(pdf.status,200);
  assert.deepEqual(Buffer.from(await pdf.arrayBuffer()),require('fs').readFileSync('test-assets/'+tier+'.'+ext));
  }
  console.log('Mock checkout checks passed');
})().catch(e=>{console.error(e);process.exitCode=1});
