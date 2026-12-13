import { beginCast, releaseCast, strikeHook, updateCastAndBite } from './cast-and-bite.js';
import { recordCatch } from './log-and-shop.js';
import { SPECIES } from './species-table.js';
import { SPOTS } from './spots-and-times.js';

export function prepareShot(state, name) {
  state.shot=name;state.muted=true;state.best=0;
  // All entries pass through real casting, hook and landing operations.
  const ids=[0,1,2,3,6,5];
  ids.forEach((id,i)=>{
    state.phase='ready';state.spot=i%4;beginCast(state);releaseCast(state,SPOTS[state.spot].reach);
    state.phaseTime=.71;updateCastAndBite(state,.71);state.phaseTime=state.biteDelay+.1;updateCastAndBite(state,.1);
    state.phaseTime=.9;updateCastAndBite(state,.9);strikeHook(state);
    const species=SPECIES[id],weight=+(species.min+(species.max-species.min)*(.3+i*.08)).toFixed(2);
    state.fish={species,weight,value:Math.round(weight*species.price),spot:SPOTS[state.spot].name,sold:false};recordCatch(state);
  });
  state.casts=name==='dusk'?9:name==='log'?7:5;
  state.phase='ready';state.spot=name==='dusk'?3:name==='fight'?0:1;
  beginCast(state);releaseCast(state,SPOTS[state.spot].reach);
  state.phaseTime=.71;updateCastAndBite(state,.71);state.phaseTime=state.biteDelay+.1;updateCastAndBite(state,.1);state.phaseTime=.9;updateCastAndBite(state,.9);strikeHook(state);
  const species=SPECIES[name==='dusk'?7:name==='fight'?1:4];
  state.fish={species,weight:name==='dusk'?5.62:name==='fight'?1.34:4.28,value:name==='dusk'?348:154,spot:SPOTS[state.spot].name,sold:false};
  state.aim={x:name==='fight'?620:SPOTS[state.spot].x,y:name==='fight'?460:SPOTS[state.spot].y};
  if(name==='dusk')state.aim={x:807,y:458};
  state.fightTime=name==='fight'?1.8:.45;state.running=name!=='fight';state.tension=name==='fight'?.77:.57;state.progress=name==='fight'?.76:.42;
  state.elapsed=name==='dusk'?44:17;state.cardTime=0;state.particles=[];state.gear.line=1;state.coins=156;
  state.overlay=name==='log'?'log':null;
  if(name==='log'){state.aim={x:555,y:428};state.gear.rod=1;state.unlocked[2]=true;}
  state.frozen=true;
}
