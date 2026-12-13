import { SPOTS, TIMES, LURES, timeIndex } from './spots-and-times.js';
import { SPECIES } from './species-table.js';
import { dayValue, unsoldValue, GOODS } from './log-and-shop.js';
import { drawSpecies } from './render-fish.js';

export function text(ctx, value, x, y, size=14, colour='#f6e7c9', weight=400, align='left') {
  ctx.fillStyle=colour;ctx.font=`${weight} ${size}px system-ui, sans-serif`;ctx.textAlign=align;ctx.fillText(value,x,y);
}
export function panel(ctx,x,y,w,h,colour='#102f39ed') {
  ctx.fillStyle=colour;ctx.beginPath();ctx.roundRect(x,y,w,h,10);ctx.fill();ctx.strokeStyle='#d8c28a36';ctx.lineWidth=1;ctx.stroke();
}
function button(ctx,s,id,label,x,y,w,h,active=false) {
  panel(ctx,x,y,w,h,active?'#c7a16a':'#284953');text(ctx,label,x+w/2,y+h/2+5,12,active?'#122e36':'#f6e7c9',600,'center');s.buttons.push({id,x,y,w,h});
}
function ledger(ctx,s) {
  panel(ctx,1000,104,256,484);
  text(ctx,'THE DAY’S LEDGER',1020,133,13,'#d6b777',700);
  text(ctx,String(s.catches.length).padStart(2,'0'),1020,181,42,'#fff0cf',700);
  text(ctx,'FISH LANDED',1090,159,11,'#b4ccc4',600);
  text(ctx,`${s.catches.reduce((a,f)=>a+f.weight,0).toFixed(2)} kg in the creel`,1090,179,11,'#b4ccc4');
  ctx.strokeStyle='#b6c5af30';ctx.beginPath();ctx.moveTo(1020,195);ctx.lineTo(1236,195);ctx.stroke();
  const recent=s.catches.slice(-5);
  if(!recent.length){text(ctx,'An empty basket,',1020,238,17);text(ctx,'a whole tide ahead.',1020,261,17);text(ctx,'Your first catch belongs here.',1020,299,12,'#aac4bf');}
  recent.forEach((f,i)=>{
    const y=222+i*49;drawSpecies(ctx,f.species,1041,y+3,.25);
    text(ctx,f.species.name,1071,y,12,'#f5e4c4',600);text(ctx,`${f.weight.toFixed(2)} kg`,1071,y+17,11,'#a5c8c1');text(ctx,`${f.value} c`,1235,y+8,13,'#e8c47f',600,'right');
  });
  text(ctx,'DAY’S WORTH',1020,493,11,'#b2c8be',600);text(ctx,`${dayValue(s)} c`,1235,523,33,'#ffd58e',700,'right');
  text(ctx,`${unsoldValue(s)} c unsold · wallet ${s.coins} c`,1020,547,11,'#adcbc4');
  button(ctx,s,'shop','B  TACKLE & SELL',1018,560,220,30);
}
function fightMeter(ctx,s) {
  panel(ctx,356,592,616,100);
  const fighting=s.phase==='fight';
  const status=fighting?(s.running?'RUNNING — LET GO':'RESTING — REEL NOW'):s.phase==='bite'?'STRIKE!':s.charging?'SET YOUR CAST':s.phase==='landed'?'SAFELY IN THE CREEL':'READ THE WATER';
  text(ctx,status,376,617,14,fighting&&s.running?'#ffad82':'#c6e3af',750);
  text(ctx,fighting?`${s.fish.species.name}  /  ${s.fish.weight.toFixed(2)} kg`:s.charging?`${Math.round(s.power*100)}% POWER`:s.message,950,617,12,'#efe0bf',500,'right');
  const value=s.charging?s.power:s.tension;
  ctx.fillStyle='#081e29';ctx.beginPath();ctx.roundRect(376,632,360,12,6);ctx.fill();
  ctx.fillStyle='#497c65';ctx.fillRect(376,632,360*.65,12);ctx.fillStyle='#b39053';ctx.fillRect(610,632,72,12);ctx.fillStyle='#b65b50';ctx.fillRect(682,632,54,12);
  ctx.fillStyle='#fff2cd';ctx.fillRect(376+Math.min(.99,value)*360,628,4,20);
  text(ctx,s.charging?'POWER · match the brass marker':'LINE TENSION',376,670,10,'#a4c2ba',600);
  text(ctx,`${Math.round(value*100)}%`,737,670,11,'#eee0c4',600,'right');
  if(s.charging){const target=SPOTS[s.spot].reach/(1+s.gear.rod*.2);ctx.fillStyle='#ffd389';ctx.beginPath();ctx.moveTo(376+target*360,626);ctx.lineTo(370+target*360,620);ctx.lineTo(382+target*360,620);ctx.fill();}
  text(ctx,fighting?`${Math.min(100,Math.round(s.progress*100))}% HOME`:'HOLD / RELEASE',852,646,17,'#ffe1a2',700,'center');
  text(ctx,fighting?'Hold mouse / Space to reel':'Mouse or Space',852,670,10,'#b5cfc4',400,'center');
  if(fighting){ctx.fillStyle='#224b53';ctx.fillRect(775,680,154,3);ctx.fillStyle='#d6dba1';ctx.fillRect(775,680,154*s.progress,3);}
}
function collection(ctx,s) {
  panel(ctx,710,104,546,484,'#102f39fa');
  text(ctx,'THE FISHERY BOOK',734,141,23,'#ffe2ad',700);
  text(ctx,`${Object.keys(s.book).length} / 8 species discovered · best specimens kept in ink`,734,166,12,'#acc9bf');
  SPECIES.forEach((f,i)=>{const col=i%2,row=Math.floor(i/2),x=735+col*253,y=204+row*69;drawSpecies(ctx,f,x+27,y+12,.36);const b=s.book[f.id];const worth=s.catches.filter(c=>c.species.id===f.id).reduce((sum,c)=>sum+c.value,0);text(ctx,f.name,x+72,y+3,13,b?'#ffe7bb':'#93aeb0',650);text(ctx,b?`${b.count} caught · best ${b.best.toFixed(2)} kg`:'Undiscovered',x+72,y+23,11,'#a9c8bc');text(ctx,`${f.rarity}${worth?` · ${worth} c today`:''}`,x+72,y+39,9,f.rarity==='LEGENDARY'?'#eea17d':'#c6b37e',600);});
  text(ctx,`Today: ${s.catches.length} fish · ${dayValue(s)} coins`,734,519,17,'#ffd69a',700);
  text(ctx,`Rod ${s.gear.rod+1} · Line ${s.gear.line+1} · ${LURES[s.lure]}`,734,546,12,'#b9d5c9');
  button(ctx,s,'shop','OPEN TACKLE SHOP',1010,541,220,30);
}
function shop(ctx,s) {
  panel(ctx,715,104,541,484,'#102f39fa');text(ctx,'BRASS & BAIT',738,142,25,'#ffe1a7',700);
  text(ctx,`Wallet ${s.coins} c   ·   Creel ${unsoldValue(s)} c`,738,170,14,'#bed5bc');
  button(ctx,s,'sell',`SELL CATCH  +${unsoldValue(s)} c`,739,188,490,37,true);
  GOODS.forEach((g,i)=>{const y=250+i*56;const level=s.gear[g.key]||0;const owned=g.key.startsWith('lure')&&s.unlocked[Number(g.key.slice(-1))];text(ctx,g.title,740,y,15,'#f0dfb7',650);text(ctx,g.detail,740,y+19,11,'#a5c7c0');button(ctx,s,`buy:${g.key}`,owned?'OWNED':`${g.price*((g.key==='rod'||g.key==='line')?level+1:1)} c`,1137,y-15,90,35);});
  text(ctx,`Rod reach +${s.gear.rod*20}% · Line +${s.gear.line} · Bait ${s.gear.bait}`,740,560,12,'#c9d6b4');
}
export function renderHud(ctx,s) {
  s.buttons=[];
  panel(ctx,20,18,1236,69,'#102c36f5');
  text(ctx,'BRINE & BRASS',42,51,27,'#ffe4ae',750);text(ctx,'THE LAST LIGHT FISHERY',43,71,10,'#a8c9c3',600);
  const light=TIMES[timeIndex(s)];text(ctx,`DAY ${String(s.day).padStart(2,'0')}   /   ${light.name}`,455,46,13,'#ead6ad',650);text(ctx,`${light.clock}   ·   ${s.casts%2?'FALLING':'RISING'} TIDE`,455,67,11,'#9dc5bf');
  text(ctx,`${Math.max(0,s.maxCasts-s.casts)} CASTS LEFT`,738,47,14,'#f4deb4',700);text(ctx,`Goal ${s.goal} c  ·  Best ${s.best} c`,738,67,11,'#a8c9c3');
  button(ctx,s,'log','L  BOOK',1003,34,100,32,s.overlay==='log');button(ctx,s,'pause','Ⅱ',1113,34,42,32);button(ctx,s,'help','H  ?',1165,34,70,32);
  panel(ctx,24,106,224,91);text(ctx,SPOTS[s.spot].name.toUpperCase(),42,133,16,'#ffe0a5',700);text(ctx,`${SPOTS[s.spot].depth}  ·  ${LURES[s.lure]}`,42,155,12,'#b7d1bf');text(ctx,SPOTS[s.spot].hint,42,177,10,'#a1c8c1');
  ledger(ctx,s);fightMeter(ctx,s);
  panel(ctx,24,604,310,88);text(ctx,'CHOOSE YOUR WATER',40,625,10,'#b5c8ad',600);
  SPOTS.forEach((spot,i)=>button(ctx,s,`spot:${i}`,`${i+1} ${spot.name}`,40+(i%2)*145,635+Math.floor(i/2)*23,138,20,s.spot===i));
  text(ctx,'← → grounds   ·   1–4 lures   ·   B shop   ·   L book   ·   P pause   ·   M sound   ·   H help',640,711,10,'#b4cbc1',500,'center');
  if(s.phase==='bite'){panel(ctx,s.aim.x-84,s.aim.y-78,168,44,'#eab66c');text(ctx,'STRIKE!  SPACE',s.aim.x,s.aim.y-50,17,'#21383a',800,'center');}
  if(s.phase==='nibble'){text(ctx,'… WAIT FOR THE DIP',s.aim.x,s.aim.y-36,13,'#fff0c2',650,'center');}
  if(s.phase==='fight'){const x=s.aim.x-5,y=s.aim.y-155;panel(ctx,x-101,y-22,202,42);text(ctx,s.running?'↗  FISH IS RUNNING':'↘  A MOMENT TO REEL',x,y+4,12,s.running?'#ffb08b':'#d2e9b0',700,'center');}
  if(timeIndex(s)===3&&s.phase==='fight'&&s.fightTime<1.2){panel(ctx,514,108,449,63,'#c59068ed');text(ctx,'DIP. STRIKE. THE LAST-LIGHT RUN.',533,133,16,'#18343d',800);text(ctx,`${s.fish.species.name} took the lure at ${SPOTS[s.spot].name.toLowerCase()}.`,533,155,12,'#293f43',600);}
  if(s.cardTime>0&&s.card){panel(ctx,390,108,388,84,'#e4c18df5');drawSpecies(ctx,s.card.species,433,148,.4);text(ctx,'LANDED  /  '+s.card.species.rarity,479,132,10,'#51605a',750);text(ctx,s.card.species.name,479,156,22,'#183941',750);text(ctx,`${s.card.weight.toFixed(2)} kg   ·   +${s.card.value} coins`,479,178,13,'#405349',650);}
  if(s.overlay==='log')collection(ctx,s);
  if(s.overlay==='shop')shop(ctx,s);
  if(['help','pause','summary'].includes(s.overlay)){
    ctx.fillStyle='#061d27a8';ctx.fillRect(0,88,1280,632);panel(ctx,322,145,636,430,'#12333dfc');
    if(s.overlay==='help'){
      text(ctx,'A tide worth reading.',360,194,31,'#ffe1a9',700);
      ['Choose a ground with ← → or click its marker.', 'Hold mouse / Space to charge. Release near the brass marker.', 'A nibble is a warning. Strike only when STRIKE lights up.', 'Hold to reel when RESTING. Release when RUNNING.', 'A red line will snap. Watch tension, not just the fish.', '1–4 select owned lures. L opens the book. B opens the shop.', 'Sell catches, improve tackle, and meet the daily coin goal.', 'P / Esc pause · M mute · R restart day · Enter next day'].forEach((v,i)=>text(ctx,v,360,234+i*29,14,'#d0dfce'));
      button(ctx,s,'close','BACK TO THE WATER',360,510,555,38,true);
    }else if(s.overlay==='pause'){
      text(ctx,'The harbour can wait.',360,206,33,'#ffe2b1',700);text(ctx,'Your line and the tide are paused.',360,249,17,'#bcd4c7');button(ctx,s,'close','RESUME',360,294,555,50,true);button(ctx,s,'restart','RESTART THIS DAY',360,362,555,45);button(ctx,s,'help','HOW TO FISH',360,423,555,45);
    }else{
      text(ctx,'THE LAMPS ARE LIT',360,189,13,'#d6b777',700);text(ctx,`Day ${s.day} · ${dayValue(s)>=s.goal?'A fine day’s work.':'Tomorrow has another tide.'}`,360,231,29,'#ffe2ab',700);
      text(ctx,`${s.catches.length} fish  /  ${s.catches.reduce((a,f)=>a+f.weight,0).toFixed(2)} kg  /  ${dayValue(s)} coins`,360,286,23,'#d8e1bf',650);
      const best=s.catches.reduce((a,f)=>!a||f.weight>a.weight?f:a,null);text(ctx,best?`Best fish: ${best.species.name}, ${best.weight.toFixed(2)} kg`:'Best fish: still out there.',360,328,17,'#b8d3c6');text(ctx,`Goal ${s.goal} c · Best day ${s.best} c · Wallet ${s.coins} c`,360,369,15,'#c5d5bb');
      button(ctx,s,'next',`NEXT DAWN · GOAL ${s.goal+90} c`,360,428,555,53,true);text(ctx,'Your gear and species book travel with you.',360,520,14,'#aac8c0');
    }
  }
}
