/* All money inputs are USD. One order contains one listing/kit. */
(function(root){
const defaults={name:'Meu produto 3D',grams:100,purge:5,kg:22,hours:3,batch:4,kit:1,watts:120,kwh:.18,machine:700,residual:70,life:5000,maintenance:.08,fail:5,setup:8,finish:4,packMinutes:3,wage:20,hardware:.1,consumables:.08,license:0,design:0,designSales:100,packaging:.65,postage:4.5,shipping:4.5,monthly:30,orders:50,adsMonthly:0,extra:0,transaction:6.5,processing:3,processFixed:.25,listing:.2,listingCount:1,offsite:0,offsiteShare:100,offsiteCap:100,regulatory:0,conversion:0,feeTax:0,payout:0,payoutFixed:0,salesTax:0,risk:2,businessTax:0,incomeTax:0,margin:30,minProfit:0,discount:0,testPrice:12};
function calculate(v,price,offsiteOverride){
 const d={...defaults,...v}; const yieldRate=1-d.fail/100; const share=d.kit/d.batch;
 const parts={material:(d.grams+d.purge)*d.kg/1000*share/yieldRate,energy:d.hours*d.watts/1000*d.kwh*share/yieldRate,machine:d.hours*((Math.max(0,d.machine-d.residual)/d.life)+d.maintenance)*share/yieldRate,labor:(d.setup*share/yieldRate+d.finish*d.kit+d.packMinutes)*d.wage/60,extras:(d.hardware+d.consumables+d.license)*d.kit+d.design/d.designSales*d.kit,packaging:d.packaging,postage:d.postage,overhead:(d.monthly+d.adsMonthly)/d.orders,other:d.extra};
 const cost=Object.values(parts).reduce((a,b)=>a+b,0);
 const item=price*(1-d.discount/100),revenue=item+d.shipping;
 const tax=revenue*d.salesTax/100;
 const offsiteRate=offsiteOverride===undefined?d.offsite:offsiteOverride;
 const fees={transaction:revenue*d.transaction/100,processing:(revenue+tax)*d.processing/100+d.processFixed,listing:d.listing*d.listingCount,offsite:Math.min(revenue*offsiteRate/100,d.offsiteCap)*(offsiteOverride===undefined?d.offsiteShare/100:1),regulatory:revenue*d.regulatory/100,conversion:revenue*d.conversion/100};
 fees.feeTax=(fees.transaction+fees.processing+fees.listing+fees.offsite+fees.regulatory)*d.feeTax/100;
 const etsy=Object.values(fees).reduce((a,b)=>a+b,0);
 const payout=Math.max(0,revenue-etsy)*d.payout/100+d.payoutFixed;
 const reserve=revenue*d.risk/100,businessTax=revenue*d.businessTax/100;
 const beforeTax=revenue-cost-etsy-payout-reserve-businessTax;
 const incomeTax=Math.max(0,beforeTax)*d.incomeTax/100;
 const profit=beforeTax-incomeTax;
 return {parts,cost,fees,etsy,payout,reserve,businessTax,incomeTax,profit,beforeTax,revenue,tax,item,price,margin:revenue>0?profit/revenue*100:0,hours:d.hours*share/yieldRate};
}
function solve(v,margin=0,minProfit=0,override){
 const score=p=>{const r=calculate(v,p,override);return r.profit-Math.max(r.revenue*margin/100,minProfit)};
 if(score(0)>=0)return 0;
 let hi=1;while(score(hi)<0&&hi<1e8)hi*=2;
 if(score(hi)<0)return null;
 let lo=0;for(let i=0;i<100;i++){const mid=(lo+hi)/2;if(score(mid)>=0)hi=mid;else lo=mid;}
 return Math.ceil((hi-1e-9)*100)/100;
}
const api={defaults,calculate,solve};if(typeof module!=='undefined')module.exports=api;root.Pricing=api;
})(typeof globalThis!=='undefined'?globalThis:this);
