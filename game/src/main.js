import { createFishery } from './game-state.js';
import { updateCastAndBite, beginCast, releaseCast, strikeHook } from './cast-and-bite.js';
import { updateReelFight } from './reel-fight.js';
import { renderWater } from './render-water.js';
import { renderAngler } from './render-angler.js';
import { renderHud } from './render-hud.js';
import { installInput } from './input-controls.js';
import { prepareShot } from './shot-states.js';
import { buyGear, sellCatch, finishDay, nextDay, dayValue } from './log-and-shop.js';

const canvas=document.getElementById('fishery'),ctx=canvas.getContext('2d');
const params=new URLSearchParams(location.search);
const state=createFishery(Number(params.get('seed')||7919));
function step(dt) {
  if(state.paused||state.overlay)return;
  state.elapsed+=dt;state.phaseTime+=dt;state.cardTime=Math.max(0,state.cardTime-dt);state.messageTime-=dt;state.shake=Math.max(0,state.shake-dt*7);
  updateCastAndBite(state,dt);updateReelFight(state,dt);
  state.particles.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=160*dt;p.life-=dt;});state.particles=state.particles.filter(p=>p.life>0);
}
function draw() {
  ctx.save();if(state.shake&&!state.frozen)ctx.translate(Math.sin(state.elapsed*97)*state.shake,Math.cos(state.elapsed*79)*state.shake*.5);
  renderWater(ctx,state);renderAngler(ctx,state);ctx.restore();renderHud(ctx,state);
}
const input=installInput(canvas,state);
if(['cover','fight','log','dusk'].includes(params.get('shot')))prepareShot(state,params.get('shot'));
window.__fishing={
  state, getState:()=>state, step:seconds=>{for(let left=seconds;left>0;left-=1/60)step(Math.min(1/60,left));draw();}, render:draw,
  beginCast:()=>beginCast(state), releaseCast:power=>releaseCast(state,power), hook:()=>strikeHook(state),
  reel:held=>{state.reel=held;}, buy:key=>buyGear(state,key), sell:()=>sellCatch(state), finishDay:()=>finishDay(state),
  nextDay:()=>nextDay(state), value:()=>dayValue(state), input
};
let last=performance.now();
function frame(now){const dt=Math.min(.04,(now-last)/1000);last=now;if(!state.frozen)step(dt);draw();requestAnimationFrame(frame);}
draw();requestAnimationFrame(frame);
