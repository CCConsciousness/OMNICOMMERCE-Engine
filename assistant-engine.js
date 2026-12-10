'use strict';
function recommend(items, preferences) {
 const budget=preferences.budgetCents;
 const eligible=items.filter(x=>Number.isSafeInteger(x.price)&&x.price>=0);
 const ranked=eligible.map(x=>({...x,score:(x.tags||[]).includes(preferences.interest)?1:0})).sort((a,b)=>b.score-a.score||b.price-a.price);
 const within=ranked.filter(x=>x.price<=budget);
 return {matches:within.filter(x=>x.score>0||preferences.interest==='any'),alternatives:within.filter(x=>x.score===0&&preferences.interest!=='any'),overBudget:ranked.filter(x=>x.price>budget).sort((a,b)=>a.price-b.price)};
}
