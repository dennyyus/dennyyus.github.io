{
const $=i=>document.getElementById(i),cards=$('cards'),prev=$('prev'),next=$('next');
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const sync=()=>{const max=cards.scrollWidth-cards.clientWidth;prev.disabled=cards.scrollLeft<=1;next.disabled=cards.scrollLeft>=max-1};
const go=d=>{const w=cards.children[1].offsetLeft-cards.children[0].offsetLeft;cards.scrollBy({left:d*w*Math.max(1,Math.floor(cards.clientWidth/w)),behavior:calm.matches?'auto':'smooth'})};
prev.onclick=()=>go(-1);next.onclick=()=>go(1);
cards.addEventListener('scroll',sync,{passive:true});addEventListener('resize',sync);sync();
const tick=()=>{$('clock').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'Asia/Jakarta',hour:'numeric',minute:'2-digit'}).toLowerCase()+' in Jakarta'};
tick();setInterval(tick,15000);
// Original characters. Each letter is one pixel, coloured from pal
const pal={"k": "#231a18", "e": "#231a18", "v": "#d9cfc6", "C": "#fff3e2", "n": "#6b3f2a", "P": "#e8836b", "p": "#c5604b", "i": "#f9b9a5", "m": "#8f3526", "D": "#f1d9bd", "Y": "#f7c948", "g": "#8a94a3", "T": "#3fa7a0", "t": "#2b7d78", "E": "#c8fff4", "O": "#f08a3c", "w": "#fff3e2", "c": "#ffffff", "L": "#5a9e57"};
const art={
kopi:[
'....................',
'.......v....v.......',
'......v......v......',
'.......v....v.......',
'....................',
'...CCCCCCCCCCCCCC...',
'...CnnnnnnnnnnnnC...',
'...CCCCCCCCCCCCCC...',
'...PPPPPPPPPPPPPPPPP',
'...PPPePPPPPPePPP..P',
'...PPPePPPPPPePPP..P',
'...PPiPPPmmPPPiPPPPP',
'...pPPPPPPPPPPPPp...',
'....pPPPPPPPPPPp....',
'.....pppppppppp.....',
'..DDDDDDDDDDDDDDDD..'],
patch:[
'.........YY.........',
'.........gg.........',
'....TTTTTTTTTTTT....',
'...TTTTTTTTTTTTTT...',
'...TkkkkkkkkkkkkT...',
'...TkkEkkkkkkEkkT...',
'...TkkEkkkkkkEkkT...',
'...TkkkkkkkkkkkkT...',
'...TTTTTTTTTTTTTT...',
'....tttttttttttt....',
'......gggggggg......',
'...OOOOOOOOOOOOOO...',
'.OOOOOOwwOOwwOOOOOO.',
'.gOOOOOwwOOwwOOOOOg.',
'.gOOOOOOOOOOOOOOOOg.',
'...OOOOOOOOOOOOOO...'],
melati:[
'......cccccccc......',
'...cc.cccccccc.cc...',
'..cccccccccccccccc..',
'..ccccYYYYYYYYcccc..',
'...ccYYYYYYYYYYcc...',
'.cccYYYYYYYYYYYYccc.',
'ccccYYeYYYYYYeYYcccc',
'ccccYYeYYYYYYeYYcccc',
'.cccYYYYYmmYYYYYccc.',
'..ccYYYYYYYYYYYYcc..',
'..cccYYYYYYYYYYccc..',
'...cccccccccccccc...',
'....cc..LLLL..cc....',
'..LLL...LLLL...LLL..',
'...LLLL.LLLL.LLLL...',
'.....LLLLLLLLLL.....']};
const names=Object.keys(art);
let mon='kopi';
const draw=shut=>{
const g=art[mon],w=g[0].length,c=$('mon'),x=c.getContext('2d'),at=(i,j)=>(g[j]||'')[i]||'.';
c.width=w+2;c.height=g.length+2;
const eye=v=>'eE'.includes(v);
for(let j=-1;j<=g.length;j++)for(let i=-1;i<=w;i++){
let v=at(i,j);
if(v==='.'){if([at(i-1,j),at(i+1,j),at(i,j-1),at(i,j+1)].every(n=>n==='.'))continue;v='k'}
else if(shut&&eye(v)&&eye(at(i,j+1)))v=at(i-1,j);
x.fillStyle=pal[v];x.fillRect(i+1,j+1,1,1)}
};
const show=m=>{mon=m;$('peek').setAttribute('aria-label',m[0].toUpperCase()+m.slice(1)+' popping out of the line');draw(0)};
// Swap while the character is hidden below the line
$('mon').addEventListener('animationiteration',()=>{show(names[(names.indexOf(mon)+1)%names.length])});
show(mon);
if(!calm.matches)setInterval(()=>{draw(1);setTimeout(draw,160,0)},2600);
}
