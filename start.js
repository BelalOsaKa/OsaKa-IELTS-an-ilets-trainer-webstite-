// Routing and optional extras (cloud save, voices, microphone, feedback).
{
const OWNER={desk:'practice',talk:'practice',read:'practice',listen:'practice',drill:'practice'};
$('#nav').innerHTML=NAV.map(([h,t,c])=>`<a href="#${h}"${c?` class="${c}"`:''}>${t}</a>`).join('');
{let p='',w='';for(let i=0,x=0;x<1600;i++){const b=26+(i*37%4)*9,h=40+(i*53%9)*13,c=i%3?'#38d6ff':'#ff5266';p+=`<path d="M${x} 180V${180-h}h${b}V180" fill="#0d1836" stroke="${c}" stroke-opacity=".6" stroke-width="1.500"/>`;for(let y=192-h,r=0;y<174;y+=13,r++)for(let q=0;q<3;q++)if((i*2+r*3+q*5)%4>1)w+=`<rect x="${x+6+q*(b-12)/3}" y="${y}" width="5" height="5" fill="${c}" fill-opacity=".45"/>`;x+=b+3}
$('.foot').insertAdjacentHTML('beforebegin',`<svg class="city" viewBox="0 0 1600 180" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${p}${w}</svg>`)}
let last=null;
window.route=()=>{
  cleanups.splice(0).forEach(f=>{try{f()}catch{}});
  if(last!==null&&last!==location.hash.slice(1))$('#toast').className='';
  const h=location.hash.slice(1)||'home',m=h.match(/^(read|listen|drill)-(.+)$/),name=m?m[1]:h,v=$('#view');
  const fn=View[name]||View.home;fn(v,m?.[2]);
  const nav=OWNER[name]||name;$$('#nav a').forEach(a=>{const on=a.hash==='#'+nav;if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');if(on&&last!==h){const n=$('#nav');n.scrollLeft=a.offsetLeft-n.offsetLeft-n.clientWidth/2+a.clientWidth/2}});
  if(last!==null&&last!==h){scrollTo(0,0);v.focus({preventScroll:true})}last=h};
addEventListener('hashchange',route);
const boot=d=>{if(d&&d.m)S=merge(S,d);route()};
const hot=window.claude?.hot;
hot?.snapshot?.(()=>S);
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
if(window.claude?.use){
  connectCloud().catch(()=>{});
  claude.use('tts').then(t=>{tts=t}).catch(()=>{});
  claude.use('dictation').then(d=>{mic=d}).catch(()=>{});
  claude.use('sample').then(s=>{ai=s;if(ai&&/^#desk$/.test(location.hash)&&!busy&&!document.activeElement?.matches('textarea'))route()}).catch(()=>{});
}
}
