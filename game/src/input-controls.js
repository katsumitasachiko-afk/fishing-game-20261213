import { beginCast, releaseCast, strikeHook } from './cast-and-bite.js';
import { SPOTS, nearestSpot, LURES } from './spots-and-times.js';
import { buyGear, sellCatch, nextDay } from './log-and-shop.js';
import { say } from './game-state.js';

export function installInput(canvas,state) {
  function selectSpot(i){if(!['ready','landed'].includes(state.phase))return;state.spot=(i+4)%4;state.aim={x:SPOTS[state.spot].x,y:SPOTS[state.spot].y};say(state,`${SPOTS[state.spot].name}. ${SPOTS[state.spot].hint}.`);}
  function overlay(name){state.reel=false;state.charging=false;state.overlay=state.overlay===name?null:name;state.paused=state.overlay==='pause';}
  function action(id){
    if(id.startsWith('spot:'))selectSpot(Number(id.split(':')[1]));
    else if(id.startsWith('buy:'))buyGear(state,id.split(':')[1]);
    else if(id==='sell')sellCatch(state);
    else if(id==='next')nextDay(state);
    else if(id==='restart'){nextDay(state,true);state.paused=false;}
    else if(id==='close'){state.overlay=null;state.paused=false;}
    else overlay(id);
  }
  function down(){if(state.overlay||state.paused)return;if(state.phase==='fight')state.reel=true;else if(['bite','waiting','nibble'].includes(state.phase))strikeHook(state);else beginCast(state);}
  function up(){state.reel=false;if(state.charging)releaseCast(state);}
  canvas.addEventListener('pointerdown',event=>{
    canvas.focus();const r=canvas.getBoundingClientRect(),x=(event.clientX-r.left)*1280/r.width,y=(event.clientY-r.top)*720/r.height;
    const hit=[...state.buttons].reverse().find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);
    if(hit){action(hit.id);return;}
    if(!state.overlay&&y>220&&y<590&&x>250&&x<990&&['ready','landed'].includes(state.phase))selectSpot(nearestSpot(x,y));
    down();canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove',event=>{if(state.charging||state.phase!=='ready'||state.overlay)return;const r=canvas.getBoundingClientRect(),x=(event.clientX-r.left)*1280/r.width,y=(event.clientY-r.top)*720/r.height;if(x>250&&x<990&&y>280&&y<590){const i=nearestSpot(x,y);state.spot=i;state.aim={x:SPOTS[i].x,y:SPOTS[i].y};}});
  window.addEventListener('pointerup',up);
  window.addEventListener('keydown',event=>{
    if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.code))event.preventDefault();if(event.repeat)return;
    if(event.code==='Space')down();
    else if(event.code==='ArrowLeft'||event.code==='ArrowUp')selectSpot(state.spot-1);
    else if(event.code==='ArrowRight'||event.code==='ArrowDown')selectSpot(state.spot+1);
    else if(/Digit[1-4]/.test(event.code)){const i=Number(event.code.slice(-1))-1;if(state.unlocked[i]){state.lure=i;say(state,`${LURES[i]} tied on.`);}else say(state,'Buy that lure at Brass & Bait.');}
    else if(event.code==='KeyL')overlay('log');else if(event.code==='KeyB')overlay('shop');
    else if(event.code==='KeyP'||event.code==='Escape'){if(state.overlay){state.overlay=null;state.paused=false;}else overlay('pause');}
    else if(event.code==='KeyH')overlay('help');else if(event.code==='KeyM'){state.muted=!state.muted;say(state,state.muted?'Sound muted.':'Harbour sounds on.');}
    else if(event.code==='KeyR'){nextDay(state,true);state.paused=false;}
    else if(event.code==='Enter'&&state.phase==='summary')nextDay(state);
  });
  window.addEventListener('keyup',event=>{if(event.code==='Space')up();});
  window.addEventListener('blur',()=>{state.reel=false;state.charging=false;if(!state.frozen&&state.phase!=='summary'){state.overlay='pause';state.paused=true;}});
  return { action, down, up, selectSpot };
}
