{
const $=i=>document.getElementById(i),cards=$('cards'),prev=$('prev'),next=$('next');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const sync=()=>{const max=cards.scrollWidth-cards.clientWidth;prev.disabled=cards.scrollLeft<=1;next.disabled=cards.scrollLeft>=max-1};
const go=d=>{const w=cards.children[1].offsetLeft-cards.children[0].offsetLeft;cards.scrollBy({left:d*w*Math.max(1,Math.floor(cards.clientWidth/w)),behavior:calm.matches?'auto':'smooth'})};
prev.onclick=()=>go(-1);next.onclick=()=>go(1);
cards.addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);sync();
const tick=()=>{$('clock').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'Asia/Jakarta',hour:'numeric',minute:'2-digit'}).toLowerCase()+' in Jakarta'};
tick();setInterval(tick,15000);
// Tala the builder, an original character. 13 body rows, then two pairs of leg rows
const hue={"k": "#231a18", "e": "#231a18", "T": "#2f8f83", "S": "#e9b48a", "O": "#f08a3c", "C": "#fff3e2", "Y": "#f7c948", "N": "#5a4a78", "n": "#6b3f2a", "g": "#8a94a3", "P": "#d9628a", "i": "#f7a8bd", "c": "#fff3e2", "B": "#9a6a45", "D": "#6f4930", "w": "#ffffff", "t": "#4a4458", "E": "#8ff0dc"};
const party={
tala:[
'.....TTTT.......',
'....TTTTTT......',
'...TTTTTTTT.....',
'...TTTSSSST.....',
'...TTSSeSeS.....',
'...TTSSeSeS.....',
'...TTSSSSSS.ggg.',
'....OOOOOO..ggg.',
'..OOOOOOOO...n..',
'.OO.CCCCCC...n..',
'....CCCCCCCSSn..',
'....CCYYCC...n..',
'....CCCCCC......',
'....NN..NN......',
'...nnn..nnn.....',
'.....NNNN.......',
'.....nnnnn......']};
hue.R="#c9503f";
// Built bottom up, a different one each trip: house, lighthouse, rocket
const builds=[
['....RRRR....','...RRRRRR...','..RRRRRRRR..','.RRRRRRRRRR.','RRRRRRRRRRRR','.CCCCCCCCCC.','.CEECCCCEEC.','.CEECCCCEEC.','.CCCCnnCCCC.','.CCCnnnnCCC.','.CCCnnnnCCC.','.CCCnnYnCCC.','.CCCnnnnCCC.'],
['....RRRR....','...RRRRRR...','...kYYYYk...','...kYYYYk...','..CCCCCCCC..','...RRRRRR...','...RRRRRR...','...CCCCCC...','...CCCCCC...','..RRRRRRRR..','..RRRRRRRR..','..CCCnnCCC..','..CCCnnCCC..'],
['.....RR.....','....RRRR....','...RRRRRR...','...CCCCCC...','...CCEECC...','...CCEECC...','...CCCCCC...','...CCCCCC...','..TCCCCCCT..','.TTCCCCCCTT.','.TTCCCCCCTT.','.TT.gggg.TT.','....OYYO....']];
const PX=4,GAP=21,stage=$('stage'),pen=stage.getContext('2d');
let x=0,dir=1,rest=0,step=0,hop=99,built=0,busy=false,which=0;
const width=()=>Math.floor(stage.clientWidth/PX);
const sprite=(g,ox,oy,legs,flip,mood,swing)=>{
const rows=[...g.slice(0,13),...g.slice(legs?15:13,legs?17:15)],at=(i,j)=>{if(swing&&i>10&&j<12){const v=(rows[j+3]||'')[i];return j+3>5&&j+3<12&&v||'.'}return (rows[j]||'')[i]||'.'};
for(let j=-4;j<=15;j++)for(let i=-1;i<=16;i++){
let v=at(i,j);
if(v==='.'){if([at(i-1,j),at(i+1,j),at(i,j-1),at(i,j+1)].every(n=>n==='.'))continue;v='k'}
else if(v==='e'){const top=at(i,j+1)==='e';if(mood==='blink'&&top||mood==='proud'&&!top)v='S'}
if(mood==='proud'&&i>5&&i<11){if(step%6<3){if(j===5)v='w';if(j===6)v=i===6||i===10?'n':'R'}else if(j===6)v='w'}
pen.fillStyle=hue[v];pen.fillRect(ox+(flip?15-i:i),oy+j,1,1)}
};
const roomy=()=>width()>=34;
const drawHouse=()=>{
const top=13-[0,4,8,13][built],at=(i,j)=>j<top?'.':(builds[which][j]||'')[i]||'.',ox=width()-13;
for(let j=-1;j<=13;j++)for(let i=-1;i<=12;i++){
let v=at(i,j);
if(v==='.'){if([at(i-1,j),at(i+1,j),at(i,j-1),at(i,j+1)].every(n=>n==='.'))continue;v='k'}
pen.fillStyle=hue[v];pen.fillRect(ox+i,10+j,1,1)}
if(busy&&step%6>2){pen.fillStyle=hue.Y;for(const [a,b] of [[1,-3],[4,-5],[7,-3]])pen.fillRect(ox+a,10+top+b,1,1)}
};
const paint=()=>{
const w=width();if(stage.width!==w||stage.height!==24){stage.width=w;stage.height=24}
pen.clearRect(0,0,w,24);
if(built||busy)drawHouse();
const up=hop>=0&&hop<6?[2,4,5,4,2,0][hop]:0,swing=busy&&step%6<3,done=built===3&&!busy&&rest>0;
if(done&&!calm.matches)for(let i=0;i<14;i++){pen.fillStyle=['#f7c948','#f08a3c','#d9628a','#3fa7a0'][i%4];pen.fillRect(x-3+(i*11)%38,(Math.floor(step/2)+i*5)%22,1,1)}
sprite(party.tala,x+1,8-up,!rest&&!up&&step%4<2,dir<0,done?'proud':step%26<1?'blink':'',swing);
};
const end=()=>Math.max(0,width()-GAP+3-(roomy()?15:0));
const move=()=>{
step++;hop++;
if(rest){
rest--;
if(busy&&rest%12===0&&++built===3){busy=false;hop=-3;rest=46}
if(!rest)dir=-dir}
else if(hop>10){
x+=dir;
if(x>=end()&&dir>0){x=end();if(roomy()){which=(which+1)%builds.length;built=0;busy=true;rest=47}else{rest=28;hop=-6}}
else if(x<=0&&dir<0){x=0;rest=28;hop=-6;built=0}}
paint()};
stage.onclick=()=>{hop=0;if(calm.matches)return;paint()};
x=end();rest=1e9;built=roomy()?3:0;paint();
if(!calm.matches){x=0;rest=0;built=0;which=builds.length-1;setInterval(()=>{move()},130)}
addEventListener('resize',()=>{x=Math.min(x,end());paint()});
}
