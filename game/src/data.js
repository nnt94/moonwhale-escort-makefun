// Moonwhale Escort — campaign data. Everything procedural and seeded:
// 48 herds x 36 legs = 1,728 migration legs, 9 sky-seas, 96 sky-reefs,
// 12 whale kinds, 20 refits, 60 feats. No network, no assets.
'use strict';
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;}}
const SKY_SEAS=[
 {name:'Pale Milk Sea',sky:['#7fb6d9','#cfe8f2','#fdf3d8'],sea:'#eaf6fb',accent:'#2e7fa8',wind:6},
 {name:'Violet Deep',sky:['#2b2a5e','#5b4a8a','#c98bb9'],sea:'#8d7fc0',accent:'#ffd166',wind:11},
 {name:'Coral Shallows',sky:['#3aa6a0','#9fe0d4','#fff2cf'],sea:'#d8f7ee',accent:'#ff7a59',wind:8},
 {name:'Moonlit Trench',sky:['#0d1b3e','#27406e','#7fa8c9'],sea:'#33507e',accent:'#bfe9ff',wind:9},
 {name:'Amber Gyre',sky:['#8a5a2b','#d99a4e','#ffe9b8'],sea:'#f7dfae',accent:'#7a3b1e',wind:14},
 {name:'Jellyfish Bloom',sky:['#123a5e','#2e7fa8','#a8e6e0'],sea:'#c9f2ec',accent:'#ff9ecb',wind:7},
 {name:'Stormwall Reach',sky:['#33404f','#5d7186','#b9c9d4'],sea:'#93a9ba',accent:'#ffe066',wind:19},
 {name:'Rosewater Calm',sky:['#7a4a7e','#c97b9a','#ffe3d3'],sea:'#f9dcd2',accent:'#8a2f5e',wind:5},
 {name:'First-Light Home Reef',sky:['#f2a65a','#ffd98a','#fff7dd'],sea:'#fff0c9',accent:'#b3541e',wind:6}];
const WHALE_KINDS=['Moonwhale','Pale Leviathan','Coralback','Starbelly','Duskfin','Glassjaw','Lantern Whale','Reefmother','Cloudsinger','Tidehorn','Velvet Fluke','Old Songkeeper'];
const REEF_A=['Amber','Bell','Brine','Coral','Drift','Echo','Fathom','Glass','Harbour','Ivory','Jelly','Kelpsong','Lantern','Moon','Nacre','Opal','Pearl','Quiet','Reef','Salt','Shell','Tide','Umbral','Velvet','Whale','Zephyr'];
const REEF_B=['Atoll','Bight','Cradle','Gate','Haven','Lagoon','Nursery','Perch','Rest','Shoal','Spire','Wake'];
const REEFS=[];{const r=mulberry32(9612);const seen=new Set();
 while(REEFS.length<96){const n=REEF_A[(r()*REEF_A.length)|0]+' '+REEF_B[(r()*REEF_B.length)|0];
  if(!seen.has(n)){seen.add(n);REEFS.push(n);}}}
const HERD_NAMES=['First Song','Slow River','Lantern Train','Grandmother','Twin Calves','Old Scar','Quiet Water','Bright Belly','Long Shadow','Milk Road','Star Map','Homeward'];
const REFITS=[
 {id:'props',name:'Twin Props',desc:'+thrust in the ribbon',tiers:[40,90,160,260]},
 {id:'wings',name:'Shepherd Wings',desc:'+bank authority',tiers:[35,80,150,240]},
 {id:'lamps',name:'Plankton Lamps',desc:'+calm radius',tiers:[30,75,140,230]},
 {id:'hull',name:'Reef Hull',desc:'+drone armour',tiers:[45,100,180,300]},
 {id:'songs',name:'Song Reeds',desc:'calf recovers faster',tiers:[35,85,155,250]}];
const FEATS=[];{const verbs=['Ribbon Rider','Calf Keeper','Ring Threader','Drone Dodger','Plankton Harvester','Reef Lander','Storm Crosser','Song Listener','Wake Surfer','Herd Guide'];
 for(let i=0;i<60;i++)FEATS.push(verbs[i%10]+' '+( ['I','II','III','IV','V','VI'][(i/10)|0]));}
// One leg of one herd, fully derived from its indices.
function legSpec(herd,leg){
 const r=mulberry32(1000003*(herd+1)+9176*(leg+1));
 const sea=SKY_SEAS[Math.min(8,((herd*36+leg)/192)|0)];
 return {herd,leg,sea,whale:WHALE_KINDS[herd%12],reef:REEFS[(herd*36+leg)%96],
  herdName:HERD_NAMES[herd%12]+' Herd '+(herd+1),
  rings:3+((r()*3)|0),drones:Math.min(7,1+((herd/8)|0)+((r()*3)|0)),
  wind:Math.round(sea.wind*(0.6+r()*0.9)),jelly:(r()*14)|0,
  length:2600+((r()*1400)|0),calfName:['Pip','Lumen','Brine','Sable','Nixie','Opal','Fable','Miso'][(r()*8)|0],
  storm:r()<0.22};
}
const CAMPAIGN={herds:48,legsPerHerd:36,totalLegs:1728,reefs:96,whaleKinds:12,refits:20,feats:60,skySeas:9};
