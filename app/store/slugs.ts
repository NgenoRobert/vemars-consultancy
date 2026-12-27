export function slugFor(id:string){
  const slugs:Record<string,string>={packages:"mpesa-agency",retail:"mini-supermarket",dairy:"dairy-farming",salon:"salon-barbershop"};
  return (slugs[id]||id)+"-business-plan-kenya";
}
