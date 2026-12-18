'use strict';
const ProfitEngine=(()=>{
 function totals(rows){const revenue=rows.reduce((s,r)=>s+r.revenue,0),cost=rows.reduce((s,r)=>s+r.cost,0);return {revenue,cost,profit:revenue-cost,margin:revenue===0?null:(revenue-cost)/revenue*100}}
 function scenario({revenue,cost,target,overhead,revenueChange,costChange}){if(![revenue,cost,target,overhead,revenueChange,costChange].every(Number.isFinite)||revenue<0||cost<0||overhead<0||target<0||target>=100||revenueChange< -100||costChange< -100)throw Error('Enter valid nonnegative costs, changes of at least -100%, and a target margin below 100%.');const projectedRevenue=revenue*(1+revenueChange/100),projectedCost=cost*(1+costChange/100)+overhead,profit=projectedRevenue-projectedCost,breakEven=projectedCost,targetRevenue=projectedCost/(1-target/100);return {projectedRevenue,projectedCost,profit,margin:projectedRevenue===0?null:profit/projectedRevenue*100,breakEven,targetRevenue,change:profit-(revenue-cost-overhead)}}
 return {totals,scenario};})();
if(typeof module!=='undefined')module.exports=ProfitEngine;
