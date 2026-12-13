export function drawSpecies(ctx, species, x, y, size = 1, angle = 0, time = 0) {
  ctx.save(); ctx.translate(x,y); ctx.rotate(angle); ctx.scale(size,size);
  const long = ['long','comet','dart'].includes(species.shape);
  const ray = species.shape === 'ray';
  const length = long ? 70 : 58, height = ray ? 39 : long ? 18 : 29;
  ctx.shadowColor = '#061e2d66'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 6;
  ctx.fillStyle = species.colour;
  ctx.beginPath(); ctx.moveTo(-length+8,0); ctx.lineTo(-length-34,-height*.95); ctx.quadraticCurveTo(-length-24,0,-length-34,height*.9); ctx.closePath(); ctx.fill();
  const grad = ctx.createLinearGradient(0,-height,0,height);
  grad.addColorStop(0,species.colour); grad.addColorStop(.55,species.colour); grad.addColorStop(1,species.belly);
  ctx.fillStyle = grad; ctx.beginPath();
  if (ray) { ctx.moveTo(length,0); ctx.quadraticCurveTo(5,-12,-15,-height-15); ctx.quadraticCurveTo(-length-20,-10,-length,0); ctx.quadraticCurveTo(-length-20,10,-15,height+15); ctx.quadraticCurveTo(5,12,length,0); }
  else { ctx.ellipse(0,0,length,height,0,0,Math.PI*2); }
  ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.fillStyle = species.colour; ctx.beginPath(); ctx.moveTo(-29,-height+4);
  for(let i=0;i<6;i++) { const px=-27+i*11; ctx.lineTo(px,-height-(species.shape==='crown'?25:12)+(i%2)*7); }
  ctx.lineTo(32,-height+6); ctx.closePath(); ctx.fill();
  ctx.globalAlpha=.35; ctx.strokeStyle='#fff6cf'; ctx.lineWidth=2;
  for(let row=-1;row<=1;row++) for(let col=0;col<6;col++) {ctx.beginPath();ctx.arc(-34+col*12,row*10+(col%2)*4,5,-1,1);ctx.stroke();}
  ctx.globalAlpha=1; ctx.fillStyle=species.belly;
  ctx.beginPath(); ctx.moveTo(-5,4);ctx.quadraticCurveTo(-26,33,-31,18);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#25475888';ctx.lineWidth=2;ctx.beginPath();ctx.arc(length*.54,0,height*.7,1.9,4.3);ctx.stroke();
  ctx.fillStyle='#fff4d1';ctx.beginPath();ctx.arc(length*.7,-height*.26,7,0,7);ctx.fill();
  ctx.fillStyle='#132f3b';ctx.beginPath();ctx.arc(length*.73,-height*.26,3.8,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(length*.75-1,-height*.26-2,1.2,0,7);ctx.fill();
  ctx.strokeStyle='#203e47';ctx.beginPath();ctx.moveTo(length-2,5);ctx.lineTo(length-11,6);ctx.stroke();
  if(species.shape==='comet') {ctx.strokeStyle='#ffc670';ctx.lineWidth=3;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(-length-25,-10+i*10);ctx.quadraticCurveTo(-length-60,-20+i*22,-length-90,Math.sin(time+i)*13);ctx.stroke();}}
  if(species.shape==='jaw'){ctx.fillStyle=species.belly;ctx.fillRect(length-20,9,20,5);}
  ctx.restore();
}
