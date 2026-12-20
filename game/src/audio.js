// WebAudio synth: twin props, whale-song, ring chime, plankton ticks.
// Starts on first user gesture; silent (and harmless) before that.
'use strict';
const Audio8={ctx:null,master:null,prop:null,propGain:null,
 start(){if(this.ctx)return;try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  this.ctx=new C();this.master=this.ctx.createGain();this.master.gain.value=0.5;
  this.master.connect(this.ctx.destination);
  const o=this.ctx.createOscillator(),g=this.ctx.createGain(),f=this.ctx.createBiquadFilter();
  o.type='sawtooth';o.frequency.value=72;f.type='lowpass';f.frequency.value=420;g.gain.value=0.05;
  o.connect(f);f.connect(g);g.connect(this.master);o.start();this.prop=o;this.propGain=g;
  this.song();
 }catch(e){/* audio is decoration */}},
 setThrottle(t,inRibbon){if(!this.ctx)return;
  this.prop.frequency.value=64+t*58+(inRibbon?9:0);
  this.propGain.gain.value=0.035+t*0.045;},
 blip(freq,dur,type,vol){if(!this.ctx)return;const t=this.ctx.currentTime;
  const o=this.ctx.createOscillator(),g=this.ctx.createGain();
  o.type=type||'sine';o.frequency.value=freq;
  g.gain.setValueAtTime(vol||0.12,t);g.gain.exponentialRampToValueAtTime(0.001,t+(dur||0.25));
  o.connect(g);g.connect(this.master);o.start(t);o.stop(t+(dur||0.25)+0.05);},
 ring(){this.blip(880,0.5,'sine',0.16);setTimeout(()=>this.blip(1318,0.6,'sine',0.12),90);},
 mote(){this.blip(1560+Math.random()*500,0.12,'triangle',0.05);},
 thud(){this.blip(88,0.35,'square',0.14);},
 song(){if(!this.ctx)return;const notes=[196,247,294,392,294,247];
  notes.forEach((n,i)=>setTimeout(()=>{if(!this.ctx)return;const t=this.ctx.currentTime;
   const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type='sine';
   o.frequency.setValueAtTime(n,t);o.frequency.exponentialRampToValueAtTime(n*1.06,t+1.4);
   g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.07,t+0.4);
   g.gain.exponentialRampToValueAtTime(0.0001,t+1.6);
   o.connect(g);g.connect(this.master);o.start(t);o.stop(t+1.7);},i*1500));
  setTimeout(()=>this.song(),14000);}
};
