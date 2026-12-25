type Tool = {
  name: string;
  fields: [string, number][];
  note: string;
  calculate: (values: number[]) => Record<string, number>;
};

export const calculators: Tool[] = [
  {
    name: "Loan repayment",
    fields: [["Loan (KES)", 500000], ["Annual rate (%)", 12], ["Months", 36]],
    note: "Fixed monthly payments on a reducing balance. Excludes fees and insurance.",
    calculate: ([p,r,n]) => {
      const m = r / 1200;
      const due = m ? p*m / -Math.expm1(-n*Math.log1p(m)) : p/n;
      return { "Monthly payment (KES)": due, "Total interest (KES)": due*n-p };
    }
  },
  {
    name: "Sample size",
    fields: [["Population", 10000], ["Margin of error (%)", 5], ["Expected proportion (%)", 50]],
    note: "95% confidence, simple random sampling without replacement. Use 50% if the proportion is unknown. Allow extra invitations for non-response.",
    calculate: ([n,e,p]) => {
      if (!e || e>=100 || !p || p>=100) throw Error("Use percentages strictly between 0 and 100.");
      const size = 1.96**2*p*(100-p)/e**2;
      return { "Completed responses": Math.ceil(n*size/(n-1+size)) };
    }
  },
  {
    name: "VAT",
    fields: [["Price excluding VAT (KES)", 10000], ["VAT rate (%)", 16]],
    note: "Enter the applicable rate for your supply. The example uses 16%.",
    calculate: ([p,r]) => ({ "VAT (KES)": p*r/100, "Total with VAT (KES)": p*(1+r/100) })
  },
  {
    name: "Break-even",
    fields: [["Monthly fixed costs (KES)", 60000], ["Unit price (KES)", 500], ["Variable cost per unit (KES)", 300]],
    note: "Assumes one product, constant prices and constant variable costs.",
    calculate: ([f,p,c]) => {
      if (p<=c) throw Error("Unit price must exceed variable cost to cover fixed costs.");
      return { "Units per month": Math.ceil(f/(p-c)) };
    }
  },
  {
    name: "Compound interest",
    fields: [["Deposit (KES)", 100000], ["Annual rate (%)", 10], ["Years", 5]],
    note: "Annual compounding, with no further deposits, withdrawals, fees or taxes.",
    calculate: ([p,r,n]) => ({ "Final balance (KES)": p*(1+r/100)**n })
  },
  {
    name: "Inflation",
    fields: [["Original amount (KES)", 10000], ["Annual inflation (%)", 5], ["Years", 3]],
    note: "Estimates the cost of the same basket at a constant annual inflation rate.",
    calculate: ([p,r,n]) => ({ "Equivalent cost (KES)": p*(1+r/100)**n })
  },
  {
    name: "Investment ROI",
    fields: [["Initial cost (KES)", 100000], ["Net proceeds (KES)", 125000]],
    note: "Total return over the whole investment period. Include all income and selling costs in net proceeds.",
    calculate: ([p,v]) => ({ "Return (%)": (v-p)*100/p, "Profit (KES)": v-p })
  },
  {
    name: "NPV and IRR",
    fields: [["Initial cost (KES)", 100000], ["Annual net inflow (KES)", 30000], ["Years", 5], ["Discount rate (%)", 10]],
    note: "Equal positive cash inflows at each year-end. No terminal value. IRR is the annual rate at which NPV equals zero.",
    calculate: ([p,c,n,r]) => {
      if (!c) throw Error("Enter a positive annual inflow to calculate IRR.");
      const npv = (i:number) => (i ? -Math.expm1(-n*Math.log1p(i))/i : n)*c-p;
      let lo=-1, hi=c/p;
      for(let k=0;k<120;k++){
        const mid=(lo+hi)/2;
        if(npv(mid)>0) lo=mid;
        else hi=mid;
      }
      return { "NPV (KES)": npv(r/100), "IRR (%)": hi*100 };
    }
  },
  {
    name: "PAYE and net salary",
    fields: [["Monthly gross pay (KES)", 80000], ["Tax-deductible payroll contributions (KES)", 0], ["Other deductions after tax (KES)", 0], ["Monthly tax relief (KES)", 2400]],
    note: "Illustration using Kenya monthly bands effective July 2023. Enter applicable deductions yourself, including eligible NSSF, SHIF and housing levy amounts. Zero defaults exclude contributions. Assumes cash pay only. Check current KRA rules before payroll use.",
    calculate: ([gross,d,other,relief]) => {
      if(d>gross) throw Error("Contributions exceed gross pay.");
      const pay=gross-d;
      const tax=[ [0,24000,.1], [24000,32333,.25], [32333,500000,.3], [500000,800000,.325], [800000,Infinity,.35] ]
        .reduce((sum,[min,max,rate])=>sum+Math.max(0,Math.min(pay,max)-min)*rate,0);
      const paye=Math.max(0,tax-relief);
      return { "PAYE (KES)": paye, "Net pay (KES)": pay-paye-other };
    }
  }
];

export function evaluate(tool: Tool, raw: string[]) {
  const values = raw.map(Number);
  tool.fields.forEach(([label],i)=>{
    if(!raw[i]?.trim() || !Number.isFinite(values[i]) || values[i]<0 || (i===0 && !values[i])) throw Error("Enter a valid amount for " + label);
    if(["Months","Years","Population"].includes(label) && (!Number.isSafeInteger(values[i]) || values[i]<1)) throw Error(label + " must be a positive whole number.");
  });
  const result = tool.calculate(values);
  if(!Object.values(result).every(Number.isFinite)) throw Error("Values are too large.");
  return result;
}
