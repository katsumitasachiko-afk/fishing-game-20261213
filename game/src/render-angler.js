import { drawSpecies } from './render-fish.js';

export function fishPosition(state) {
  const active=state.phase==='fight'||state.phase==='landed';
  const leap=active?Math.max(0,Math.sin(state.fightTime*2.6)) : 0;
  return { x: state.aim.x+(active?Math.sin(state.fightTime*1.4)*32:0), y:state.aim.y-(active?65+leap*35:0) };
}
export function renderAngler(ctx,state) {
  const t=state.elapsed;
  // The pier has deep fascia, end grain and reflected support poles.
  ctx.fillStyle='#173e4c66';ctx.fillRect(233,568,18,135);ctx.fillRect(342,565,15,141);
  ctx.fillStyle='#493e39';ctx.beginPath();ctx.moveTo(0,537);ctx.lineTo(352,514);ctx.lineTo(405,552);ctx.lineTo(0,593);ctx.fill();
  ctx.fillStyle='#9c7954';ctx.beginPath();ctx.moveTo(0,517);ctx.lineTo(352,496);ctx.lineTo(405,532);ctx.lineTo(0,569);ctx.fill();
  ctx.strokeStyle='#554a3b';ctx.lineWidth=2;for(let i=0;i<13;i++){ctx.beginPath();ctx.moveTo(i*32,518-i*1.8);ctx.lineTo(i*32+35,566-i*3);ctx.stroke();}
  ctx.fillStyle='#423e39';ctx.fillRect(240,550,15,90);ctx.fillRect(351,540,14,92);ctx.fillStyle='#c19b6e';ctx.fillRect(236,519,21,9);ctx.fillRect(346,507,21,9);
  // Creel, brass lantern and coiled rope.
  ctx.fillStyle='#b4905c';ctx.fillRect(205,497,36,30);ctx.strokeStyle='#66563c';for(let i=0;i<5;i++)ctx.strokeRect(207+i*6,499,4,25);
  ctx.fillStyle='#e9b861';ctx.fillRect(139,491,17,23);ctx.fillStyle='#ffe7a5';ctx.fillRect(143,495,9,13);ctx.strokeStyle='#433b33';ctx.strokeRect(138,490,19,26);
  ctx.strokeStyle='#c9b180';ctx.lineWidth=3;for(let i=0;i<4;i++){ctx.beginPath();ctx.ellipse(292,526,19-i*3,6-i,0,0,7);ctx.stroke();}
  // Angler silhouette with cuff, scarf and rain hat, leaning into a heavy catch.
  const fight=state.phase==='fight', lean=fight?8:0;
  ctx.fillStyle='#172e36';ctx.beginPath();ctx.moveTo(281,475);ctx.lineTo(275,516);ctx.lineTo(292,516);ctx.lineTo(300,480);ctx.lineTo(310,512);ctx.lineTo(326,511);ctx.lineTo(315,469);ctx.fill();
  ctx.fillStyle='#e0b77b';ctx.beginPath();ctx.moveTo(285,417);ctx.quadraticCurveTo(264,433,276,481);ctx.lineTo(317,480);ctx.lineTo(319+lean,434);ctx.closePath();ctx.fill();
  ctx.fillStyle='#ccab76';ctx.beginPath();ctx.arc(299+lean*.4,405,14,0,7);ctx.fill();
  ctx.fillStyle='#1b3941';ctx.beginPath();ctx.ellipse(297,395,28,7,-.08,0,7);ctx.fill();ctx.fillRect(280,382,30,15);
  ctx.fillStyle='#d87558';ctx.beginPath();ctx.moveTo(281,416);ctx.lineTo(313,415);ctx.lineTo(304,427);ctx.lineTo(276,443);ctx.lineTo(279,427);ctx.fill();
  ctx.strokeStyle='#1c3840';ctx.lineCap='round';ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(311,434);ctx.lineTo(331+lean,452);ctx.lineTo(350,426);ctx.stroke();
  ctx.strokeStyle='#ddb482';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(343,435);ctx.lineTo(353,420);ctx.stroke();
  const rodTip={x:fight?463:442,y:fight?286:271};
  ctx.strokeStyle='#c5a36c';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(343,440);ctx.quadraticCurveTo(fight?390:373,268,rodTip.x,rodTip.y);ctx.stroke();
  ctx.strokeStyle='#173744';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(342,441);ctx.lineTo(355,408);ctx.stroke();ctx.fillStyle='#c4a569';ctx.beginPath();ctx.arc(350,434,7,0,7);ctx.fill();
  const pos=fishPosition(state);
  if(['casting','waiting','nibble','bite','fight','landed'].includes(state.phase)) {
    let end={...pos};
    if(state.phase==='casting'){const p=Math.min(1,state.phaseTime/.7);end={x:rodTip.x+(state.aim.x-rodTip.x)*p,y:rodTip.y+(state.aim.y-rodTip.y)*p-Math.sin(p*Math.PI)*135};}
    if(fight||state.phase==='landed'){
      const size=1.12+state.fish.weight*.065;
      const length=['long','comet','dart'].includes(state.fish.species.shape)?70:58;
      const angle=-.16+Math.sin(state.fightTime*2)*.14;
      end.x+=Math.cos(angle)*length*size;end.y+=Math.sin(angle)*length*size;
    }
    ctx.strokeStyle=state.tension>.78?'#ff866a':fight?'#ffe3a0':'#f9efd0';ctx.lineWidth=fight?2.2:1.5;
  ctx.shadowColor='#fff0b966';ctx.shadowBlur=5;ctx.beginPath();ctx.moveTo(rodTip.x,rodTip.y);ctx.quadraticCurveTo((rodTip.x+end.x)/2,rodTip.y+80*(1-state.tension),end.x,end.y);ctx.stroke();ctx.shadowBlur=0;
    if(fight){ctx.strokeStyle='#f1e7bf';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(end.x-2,end.y+3,4,0,Math.PI*1.5);ctx.stroke();}
    if(fight||state.phase==='landed'){
      ctx.fillStyle='#d9f4dc55';ctx.beginPath();ctx.ellipse(pos.x,state.aim.y+9,91,15,0,0,7);ctx.fill();
      ctx.strokeStyle='#d8ead399';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(pos.x,state.aim.y+8,75,12,0,0,7);ctx.stroke();
      drawSpecies(ctx,state.fish.species,pos.x,pos.y,1.12+state.fish.weight*.065,-.16+Math.sin(state.fightTime*2)*.14,t);
      ctx.strokeStyle='#e2f4ddaa';ctx.lineWidth=2;for(let i=0;i<7;i++){ctx.beginPath();ctx.moveTo(pos.x-65+i*20,state.aim.y);ctx.quadraticCurveTo(pos.x-75+i*20,state.aim.y-35-(i%3)*9,pos.x-70+i*20,state.aim.y-40-(i%3)*10);ctx.stroke();}
    } else {
      const dip=state.phase==='bite'?12:state.phase==='nibble'?Math.sin(t*18)*4:Math.sin(t*3)*2;
      ctx.fillStyle='#e7dfb3';ctx.beginPath();ctx.ellipse(end.x,end.y+dip,5,9,0,0,7);ctx.fill();ctx.fillStyle='#e57358';ctx.fillRect(end.x-4,end.y-7+dip,8,6);
      ctx.strokeStyle=state.phase==='bite'?'#ffe3a0':'#d6e8d27a';ctx.lineWidth=2;for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(end.x,end.y+10+dip,15+i*14,4+i*3,0,0,7);ctx.stroke();}
    }
  } else {
    ctx.strokeStyle='#f4e6bc88';ctx.setLineDash([3,8]);ctx.beginPath();ctx.moveTo(rodTip.x,rodTip.y);ctx.quadraticCurveTo(520,180,state.aim.x,state.aim.y);ctx.stroke();ctx.setLineDash([]);
  }
  ctx.lineCap='butt';
  state.particles.forEach(p=>{ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle='#e0f6e8';ctx.beginPath();ctx.arc(p.x,p.y,p.radius,0,7);ctx.fill();});ctx.globalAlpha=1;
}
