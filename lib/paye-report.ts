import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function payeReport(inputs: string[], results: Record<string,number>, logo: ArrayBuffer) {
  const doc = await PDFDocument.create();
  doc.setTitle("Kenya PAYE estimate | Vemars Consultancy");
  const page = doc.addPage([595,842]);
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const navy = rgb(0,0.23,0.38), teal = rgb(0,0.42,0.36), white = rgb(1,1,1);
  function text(value:string, x:number,y:number,size=11,strong=false,color=navy,right=false) {
    const font = strong ? bold : regular;
    page.drawText(value,{x:right ? x-font.widthOfTextAtSize(value,size) : x,y,size,font,color});
  }
  function row(label:string,value:number,y:number,strong=false) {
    const amount = value.toLocaleString("en-KE",{minimumFractionDigits:2,maximumFractionDigits:2});
    text(label,54,y,12,strong);
    text(amount,540,y,12,strong,navy,true);
  }
  page.drawRectangle({x:0,y:730,width:595,height:112,color:navy});
  page.drawImage(await doc.embedPng(logo),{x:40,y:760,width:196,height:52});
  text("MONTHLY PAYE ESTIMATE",548,794,13,true,white,true);
  text(new Date().toLocaleDateString("en-GB",{timeZone:"Africa/Nairobi",dateStyle:"long"}),548,770,11,false,white,true);
  const amount = (label:string) => results[label+" (KES)"];
  text("Kenya   /   Resident employee",54,693,16,true);
  text("All amounts in KES",540,693,10,false,teal,true);
  row("Gross monthly salary",Number(inputs[0]),652,true);
  row("Employee NSSF",amount("Employee NSSF"),622);
  row("SHIF",amount("SHIF"),592);
  row("Housing levy",amount("Housing levy"),562);
  row("Taxable income",amount("Taxable income"),532,true);
  text("INCOME TAX",54,489,11,true,teal);
  row("Tax before relief",amount("Tax before relief"),458);
  row("Personal relief used",amount("Personal relief used"),428);
  row("PAYE",amount("PAYE"),398,true);
  row("Other after-tax deductions",Number(inputs[1]),368);
  row("Total deductions",amount("Total deductions"),338,true);
  page.drawRectangle({x:40,y:255,width:515,height:56,color:rgb(.89,.96,.95)});
  row("Net monthly salary",amount("Net salary"),278,true);
  text("Calculation assumptions",54,210,12,true);
  text("February 2026 rules. All cash pay is assumed pensionable. Benefits and additional",54,187);
  text("reliefs are excluded. The estimate includes only employee contributions.",54,170);
  text("For planning only. Confirm final deductions with your payroll provider.",54,140,11,true);
  text("Vemars Consultancy    /    www.vemarsconsultancy.co.ke",54,55,10,true,teal);
  return doc.save();
}
