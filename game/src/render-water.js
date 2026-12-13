import { TIMES, SPOTS, timeIndex } from './spots-and-times.js';

function polygon(ctx, points, colour) {
  ctx.fillStyle=colour;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();
}
function harbourHouse(ctx, x, y, w, h, colour, roof) {
  ctx.fillStyle=colour;ctx.fillRect(x,y-h,w,h);
  polygon(ctx,[[x-7,y-h],[x+w*.5,y-h-27],[x+w+7,y-h]],roof);
  ctx.fillStyle='#f3bf78';for(let i=10;i<w-5;i+=20){ctx.fillRect(x+i,y-h+14,7,12);}
  ctx.fillStyle='#263f48';ctx.fillRect(x+w*.43,y-22,13,22);
}
export function renderWater(ctx, state) {
  const t=state.elapsed, light=TIMES[timeIndex(state)], dusk=timeIndex(state)===3;
  let gradient=ctx.createLinearGradient(0,75,0,305);gradient.addColorStop(0,light.sky[0]);gradient.addColorStop(1,light.sky[1]);ctx.fillStyle=gradient;ctx.fillRect(0,0,1280,330);
  ctx.fillStyle=dusk?'#f4a27822':'#ffe1af33';ctx.beginPath();ctx.arc(784,174,101,0,7);ctx.fill();
  ctx.fillStyle=light.sun;ctx.beginPath();ctx.arc(784,174,42,0,7);ctx.fill();
  // Soft, long clouds and the estuary's folded headlands.
  ctx.fillStyle='#ffeed42a';for(let i=0;i<7;i++){ctx.beginPath();ctx.ellipse(150+i*186,130+(i%3)*17,65,5,0,0,7);ctx.fill();}
  polygon(ctx,[[0,255],[100,201],[210,230],[360,180],[490,237],[610,211],[745,258],[930,208],[1100,242],[1280,190],[1280,350],[0,350]],dusk?'#565b70':'#759b9b');
  polygon(ctx,[[0,286],[180,237],[330,266],[470,226],[560,260],[730,248],[910,288],[1100,251],[1280,269],[1280,360],[0,360]],dusk?'#3a5364':'#477d81');
  // A small working port: silhouettes, copper roofs, rope masts and a lit beacon.
  for(let i=0;i<7;i++)harbourHouse(ctx,460+i*57,302+(i%2)*6,44,32+(i%3)*8,dusk?'#384c5b':'#426b70',i%2?'#b27a5e':'#b29b73');
  ctx.fillStyle='#e6d4af';ctx.fillRect(873,218,24,87);ctx.fillStyle='#b46f58';ctx.fillRect(873,245,24,14);ctx.fillRect(870,215,30,6);
  polygon(ctx,[[868,215],[885,198],[902,215]],'#344b59');ctx.fillStyle='#ffe7a0';ctx.fillRect(879,220,12,12);
  if(dusk){polygon(ctx,[[884,224],[570,178],[570,254]],'#ffe7a012');}
  ctx.strokeStyle='#2c515e';ctx.lineWidth=2;for(let i=0;i<4;i++){const x=600+i*58;ctx.beginPath();ctx.moveTo(x,302);ctx.lineTo(x,245-i%2*18);ctx.stroke();polygon(ctx,[[x+3,250],[x+3,290],[x+23,290]],'#d4c6a655');}
  // Birds are deterministic, animated by game time only.
  ctx.strokeStyle=dusk?'#ead3ba88':'#3d6375';ctx.lineWidth=2;
  for(let i=0;i<5;i++){const x=390+i*67+Math.sin(t*.1+i)*15,y=168+(i%3)*15;ctx.beginPath();ctx.moveTo(x-8,y+3);ctx.quadraticCurveTo(x-3,y-4,x,y);ctx.quadraticCurveTo(x+4,y-5,x+9,y+1);ctx.stroke();}
  gradient=ctx.createLinearGradient(0,300,0,720);gradient.addColorStop(0,light.water[0]);gradient.addColorStop(1,light.water[1]);ctx.fillStyle=gradient;ctx.fillRect(0,310,1280,410);
  // Reflected sun is made from broken glints, rather than a solid vertical stripe.
  for(let i=0;i<30;i++){const y=318+i*10,w=12+i*2.7;ctx.fillStyle=`rgba(255,209,143,${.22-i*.004})`;ctx.fillRect(784-w/2+Math.sin(i*1.7+t*.9)*21,y,w,2+i%3);}
  for(let i=0;i<155;i++){
    const y=318+(i*37)%395,x=(i*83.73+Math.sin(t*.6+i)*13)%1280;
    ctx.strokeStyle=i%4===0?'#d7e6c24d':'#a6d9c223';ctx.lineWidth=i%3===0?2:1;
    ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+10,y-3,x+24,y+4,x+38+(y-310)*.055,y);ctx.stroke();
  }
  for(let i=0;i<7;i++) {ctx.strokeStyle='#9bc9b51d';ctx.lineWidth=11;ctx.beginPath();ctx.ellipse(645+i*32,476+i*23,260+i*8,25, -.16, .1,2.6);ctx.stroke();}
  // Foreground geology and long reeds frame the open fishing water.
  polygon(ctx,[[0,442],[55,423],[137,465],[195,562],[254,720],[0,720]],'#213f44');
  polygon(ctx,[[0,483],[94,463],[143,507],[168,561],[71,547]],'#68796a');
  for(let i=0;i<43;i++){const x=20+(i*17)%238,y=535+(i*31)%150,h=35+(i*19)%90;ctx.strokeStyle=i%3?'#365f50':'#799775';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x-14,y-h*.6,x+Math.sin(i)*19,y-h);ctx.stroke();if(i%4===0){ctx.strokeStyle='#b39b69';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x+Math.sin(i)*19,y-h);ctx.lineTo(x+Math.sin(i)*19-2,y-h-13);ctx.stroke();}}
  for(let i=0;i<7;i++){const x=842+i*25,y=559+(i%3)*14;polygon(ctx,[[x-24,y],[x-11,y-23],[x+15,y-28],[x+34,y-7],[x+12,y+12]],i%2?'#44606a':'#6b7f7d');ctx.strokeStyle='#b4b9a744';ctx.beginPath();ctx.moveTo(x-11,y-23);ctx.lineTo(x+15,y-28);ctx.lineTo(x+25,y-10);ctx.stroke();}
  // Spot markers remain quiet while retaining meaningful destinations in the scene.
  SPOTS.forEach((spot,i)=>{ctx.save();ctx.globalAlpha=state.spot===i?.85:.35;ctx.strokeStyle='#e9d6a5';ctx.setLineDash([3,7]);ctx.beginPath();ctx.ellipse(spot.x,spot.y+15,55,13,0,0,7);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#f4e4bc';ctx.font='10px system-ui';ctx.textAlign='center';ctx.fillText(`${String(i+1).padStart(2,'0')}  ${spot.name.toUpperCase()}`,spot.x,spot.y+44);ctx.restore();});
}
