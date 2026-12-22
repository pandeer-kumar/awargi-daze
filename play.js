// Small synthesizer for the examples. Each .play block holds JSON: {bpm, meter, v:[{n, ch, cs, ci, bass, beat, mel, mi, mel2, m2i, words, bpm}]}
{
const SR=32000,NN={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const Q={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],maj7:[0,4,7,11],m7:[0,3,7,10],m7b5:[0,3,6,10],sus2:[0,2,7],sus4:[0,5,7],dim:[0,3,6],add9:[0,4,7,14],'5':[0,7],'6':[0,4,7,9]};
const midi=s=>{const m=s.match(/^([A-G])([#b]?)(\d)$/);return 12*(+m[3]+1)+NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)};
const chord=s=>{const m=s.match(/^([A-G])([#b]?)([a-z0-9]*)(?:\/([A-G][#b]?))?$/);const r=(NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?11:0))%12;
  const b=m[4]?(NN[m[4][0]]+(m[4][1]==='#'?1:m[4][1]==='b'?11:0))%12:r;return{r,b,q:Q[m[3]]||Q[''],t:s}};
// 16 steps per 4 beats. k kick, s snare, h hat, o open hat, c clap, g low hand drum, n ringing hand drum, t dry hand drum
const B={
rock:{k:'x.......x.x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.'},ballad:{k:'x.........x.....',s:'........x.......',h:'x...x...x...x...'},
four:{k:'x...x...x...x...',c:'....x.......x...',o:'..x...x...x...x.'},hiphop:{k:'x..x......x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.'},
half:{k:'x.....x.........',s:'........x.......',h:'x.x.x.x.x.x.x.x.'},click:{h:'x...x...x...x...'},shaker:{h:'x.x.x.x.x.x.x.x.'},
waltz:{k:'x...........',s:'....x...x...',h:'x...x...x...'},dadra:{g:'x...x.......x...........',n:'x...x...x...x.......x...',t:'................x.......'},
keherwa:{g:'x.x.........x...',n:'x...x...x...x.x.',t:'......x...x.....'},dholak:{g:'x.....x.x.......',n:'x..x....x..x..x.',t:'..x..x....x.x..x'},
bhangra:{g:'x.....x...x.....',n:'x..xx..x..x.x..x',t:'......x.......x.'},teental:{g:'x...x...x...x...x...x...x...x...x...................x...x...x...',n:'x...x...x...x...x...x...x...x...x...........x...x...x...x...x...',t:'....................................x...x.......................'},
rupak:{g:'............x.......x.......',n:'x...x...x.......x.......x...',t:'............x.......x.......'},
dholakrock:{k:'x.......x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',g:'x.....x.x.......',n:'x..x....x..x..x.'}};
function render(sp,v){
  const bpm=v.bpm||sp.bpm||90,M=v.meter||sp.meter||4,bt=60/bpm,bars=[];
  for(const b of(v.ch||'').trim().split(/\s+/).filter(Boolean)){const c=b.split(',');c.forEach((x,i)=>bars.push({...chord(x),at:0,len:M/c.length}))}
  let p=0;bars.forEach(b=>{b.at=p;p+=b.len});
  const mel=s=>{let t=0;return(s||'').trim().split(/\s+/).filter(Boolean).map(x=>{const[n,l]=x.split(':'),o={n:n==='-'?null:midi(n),at:t,len:+(l||1),t:n};t+=o.len;return o})};
  const m1=mel(v.mel),m2=mel(v.mel2),end=a=>a.length?a.at(-1).at+a.at(-1).len:0;
  let L=Math.max(p,Math.ceil(Math.max(end(m1),end(m2))/M-1e-6)*M);if(!L)L=M*(v.bars||2);
  const base=bars.slice();while(p<L-1e-6&&base.length){const k=p;base.forEach(b=>{if(k+b.at<L)bars.push({...b,at:k+b.at})});p+=base.at(-1).at+base.at(-1).len}
  const N=Math.round(L*bt*SR),l=new Float32Array(N),r=new Float32Array(N),snd=new Float32Array(N);let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/1073741823.5-1;
  const add=(i,y,pan,w)=>{i%=N;l[i]+=y*(1-pan);r[i]+=y*(1+pan);snd[i]+=y*w};
  const hz=m=>440*2**((m-69)/12);
  const I={
   guitar(t,m,d,a,pan=-.25){const n=Math.round(SR/hz(m)),b=new Float32Array(n);let q=0;for(let i=0;i<n;i++){q=.5*q+.5*rnd();b[i]=q}const s=Math.round(t*SR),e=Math.min(d+.35,3)*SR;for(let i=0,j=0;i<e;i++){const k=(j+1)%n,y=b[j];b[j]=.4985*(b[j]+b[k]);j=k;add(s+i,y*a*1.7*Math.min(1,(e-i)/3000),pan,.25)}},
   piano(t,m,d,a,pan=.1){const f=hz(m),s=Math.round(t*SR),e=Math.min(d+.4,4)*SR,w=6.28318*f/SR;for(let i=0;i<e;i++){const x=i/SR;add(s+i,a*Math.min(1,i/60)*Math.min(1,(e-i)/5000)*(Math.sin(w*i)*Math.exp(-x*1.5)+.5*Math.sin(2.001*w*i)*Math.exp(-x*2.4)+.24*Math.sin(3.004*w*i)*Math.exp(-x*3.6)+.1*Math.sin(5.01*w*i)*Math.exp(-x*6)),pan,.3)}},
   sus(t,m,d,a,pan,h,at,vib,rel,br=0){const f=hz(m),s=Math.round(t*SR),e=(d+rel)*SR;let ph=0;for(let i=0;i<e;i++){const x=i/SR;ph+=6.28318*f/SR*(1+vib*Math.min(1,x/.35)*Math.sin(33*x));let y=0;for(let k=0;k<h.length;k++)y+=h[k]*Math.sin(ph*(k+1));add(s+i,a*(y+br*rnd())*Math.min(1,x/at)*Math.min(1,(e-i)/(rel*SR)),pan,.55)}},
   violin(t,m,d,a){I.sus(t,m,d,a*.55,.12,[1,.62,.48,.3,.24,.14,.1],.07,.0055,.1)},flute(t,m,d,a){I.sus(t,m,d,a*.8,.15,[1,.22,.06],.05,.005,.09,.03)},
   voice(t,m,d,a){I.sus(t,m,d,a*.6,0,[1,.7,.5,.16,.12,.05],.05,.006,.09,.015)},whistle(t,m,d,a){I.sus(t,m+12,d,a*.6,.2,[1,.03],.04,.008,.08,.015)},
   pad(t,m,d,a){I.sus(t,m,d,a*.42,-.1,[1,.5,.33,.2,.12],.35,.002,.4)},harmonium(t,m,d,a){I.sus(t,m,d,a*.4,-.15,[1,.8,.55,.45,.25,.2],.06,.001,.08)},synth(t,m,d,a){I.sus(t,m,d,a*.4,.1,[1,.5,.33,.25,.2,.17,.14],.01,.002,.06)},
   lead(t,m,d,a){I.sus(t,m,d,a*.42,.2,[1,.8,.7,.55,.4,.35,.25,.2],.015,.005,.08)},
   bass(t,m,d,a){const f=hz(m),s=Math.round(t*SR),e=(d+.05)*SR,w=6.28318*f/SR;for(let i=0;i<e;i++){const x=i/SR;add(s+i,a*Math.min(1,i/150)*Math.min(1,(e-i)/1500)*Math.exp(-x*1.1)*(Math.sin(w*i)+.45*Math.sin(2*w*i)+.18*Math.sin(3*w*i)),0,.03)}}};
  const D={k(t){dr(t,.22,x=>.85*Math.sin(6.283*(46*x+4*(1-Math.exp(-x*28))))*Math.exp(-x*17),0,.02)},s(t){dr(t,.2,x=>(.3*rnd()+.22*Math.sin(1170*x))*Math.exp(-x*20),.05,.2)},h(t){let q=0;dr(t,.05,x=>{const z=rnd(),y=z-q;q=z;return .07*y*Math.exp(-x*80)},.3,.03)},o(t){let q=0;dr(t,.2,x=>{const z=rnd(),y=z-q;q=z;return .07*y*Math.exp(-x*16)},.3,.05)},c(t){dr(t,.16,x=>.3*rnd()*(x<.03?Math.exp(-(x%.01)*300):Math.exp(-(x-.03)*28)),-.1,.25)},
   g(t){dr(t,.4,x=>.6*Math.sin(6.283*(78*x+3.2*x*x*8*Math.exp(-x*5)))*Math.exp(-x*8),-.12,.12)},n(t){dr(t,.28,x=>(.26*Math.sin(2*Math.PI*350*x)+.13*Math.sin(2*Math.PI*702*x)+.05*Math.sin(2*Math.PI*1050*x))*Math.exp(-x*15),.18,.2)},t(t){dr(t,.06,x=>(.16*rnd()+.14*Math.sin(3300*x))*Math.exp(-x*65),.18,.08)}};
  const dr=(t,d,f,pan,w)=>{const s=Math.round(t*SR),n=d*SR;for(let i=0;i<n;i++)add(s+i,f(i/SR),pan,w)};
  const vox=(c,lo)=>{const a=c.q.map(i=>{let m=c.r+i%12+48;while(m<lo)m+=12;while(m>=lo+12)m-=12;return m});if(c.q.includes(14))a.push(a[0]);return[...new Set(a)].sort((x,y)=>x-y)};
  const cs=v.cs||'strum',ci=v.ci||(cs==='pad'?'pad':'guitar'),play=(c,b,d,a,ro=.014)=>{const n=vox(c,ci==='guitar'?50:53);(ci==='guitar'?[c.b+(c.b<4?48:36),...n]:n).forEach((m,j)=>I[ci]((c.at+b)*bt+j*ro,m,d*bt,a))};
  for(const c of bars){
    if(cs==='pad'||cs==='block')play(c,0,c.len*.98,cs==='pad'?.12:.13,0);
    if(cs==='strum')for(const[b,a]of M===3?[[0,.2],[1,.11],[2,.11]]:M===6?[[0,.2],[2,.1],[3,.16],[5,.1]]:[[0,.2],[1.5,.1],[2,.16],[3,.1],[3.5,.08]])if(b<c.len)play(c,b,1.4,a);
    if(cs==='stab')for(let b=.5;b<c.len;b+=1)play(c,b,.3,.15,0);
    if(cs==='power')for(let b=0;b<c.len;b+=.5)[0,7,12].forEach(i=>I.lead((c.at+b)*bt,c.r+40-(c.r>7?12:0)+i-4+4,.42*bt,b%2?.12:.15));
    if(cs==='arp'){const n=vox(c,ci==='guitar'?52:57);n.push(n[0]+12);const o=M===3||M===6?[0,1,2,3,2,1]:[0,1,2,3,2,1,2,1];for(let b=0,j=0;b<c.len;b+=.5,j++)I[ci]((c.at+b)*bt,n[o[j%o.length]%n.length],1.3*bt,.17)}
    const b0=28+((c.b-4+12)%12),fifth=b0+7>43?b0-5:b0+7;
    if(v.bass==='root')for(let b=0;b<c.len;b+=M===3?3:2)I.bass((c.at+b)*bt,b0,Math.min(1.8,c.len)*bt,.36);
    if(v.bass==='eighth')for(let b=0;b<c.len;b+=.5)I.bass((c.at+b)*bt,b0,.44*bt,b%1?.27:.34);
    if(v.bass==='octave')for(let b=0;b<c.len;b+=.5)I.bass((c.at+b)*bt,b0+(b%1?12:0),.4*bt,.3);
    if(v.bass==='fifth')for(let b=0;b<c.len;b+=1.5)I.bass((c.at+b)*bt,b?fifth:b0,(b?1:1.4)*bt,.34);
    if(v.bass==='walk'){const nx=bars[(bars.indexOf(c)+1)%bars.length],n0=28+((nx.b-4+12)%12);const w=[b0,b0+c.q[1],fifth>b0?fifth:b0+7,n0-1];for(let b=0;b<c.len;b++)I.bass((c.at+b)*bt,w[c.len===4?b:b?3:0],.92*bt,.33)}
  }
  const bp=B[v.beat]||v.drum;if(bp)for(const[k,s]of Object.entries(bp))for(let i=0;i<L*4;i++)if(s[i%s.length]==='x')D[k]((i/4+((sp.swing||v.swing)&&i%4===2?.16:0))*bt);
  const lead=(a,i,g)=>a.forEach(n=>n.n!==null&&I[i](n.at*bt,n.n,n.len*bt*.94,g));lead(m1,v.mi||'violin',v.mg||.3);lead(m2,v.m2i||'flute',v.m2g||.2);
  // short room: four combs, wrapped so loops stay seamless
  const wet=new Float32Array(N);for(const[d,g,sd]of[[1187,.76,1],[1361,.74,-1],[1523,.72,1],[1699,.7,-1]]){const b=new Float32Array(d);let j=0;for(let q=0;q<2;q++)for(let i=0;i<N;i++){const y=b[j];b[j]=snd[i]+y*g;j=(j+1)%d;if(q){wet[i]+=y*.16;l[i]+=y*.05*sd;r[i]-=y*.05*sd}}}
  let pk=0;for(let i=0;i<N;i++){l[i]+=wet[i];r[i]+=wet[i];pk=Math.max(pk,Math.abs(l[i]),Math.abs(r[i]))}for(let i=0;i<N;i++){l[i]*=.82/pk;r[i]*=.82/pk}
  return{l,r,N,L,M,bars,m1,m2,bp,sec:N/SR,bpm};
}
function wav(o){const n=o.N*Math.max(1,Math.ceil(30/o.sec)),b=new ArrayBuffer(44+n*4),d=new DataView(b),w=(p,s)=>{for(let i=0;i<s.length;i++)d.setUint8(p+i,s.charCodeAt(i))};
  w(0,'RIFF');d.setUint32(4,36+n*4,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,2,true);d.setUint32(24,SR,true);d.setUint32(28,SR*4,true);d.setUint16(32,4,true);d.setUint16(34,16,true);w(36,'data');d.setUint32(40,n*4,true);
  for(let i=0;i<n;i++){d.setInt16(44+i*4,o.l[i%o.N]*32767,true);d.setInt16(46+i*4,o.r[i%o.N]*32767,true)}return new Blob([b],{type:'audio/wav'})}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function draw(o,v){ // chords on top, melody blocks in the middle, drum hits below
  const ns=[...o.m1,...o.m2].filter(n=>n.n!==null),W=760,x=b=>8+b/o.L*(W-16),has=o.bars.length?24:4;let h=has,s='';
  if(ns.length){const lo=Math.min(...ns.map(n=>n.n)),hi=Math.max(...ns.map(n=>n.n)),rh=Math.max(8,Math.min(14,110/(hi-lo+1))),y=m=>has+(hi-m)*rh+2;h=has+(hi-lo+1)*rh+(v.words?26:8);
    const ws=(v.words||'').split(' ');let wi=0;
    for(const[a,c]of[[o.m2,'n2'],[o.m1,'n1']])for(const n of a)if(n.n!==null){s+=`<rect class="${c}" x="${x(n.at)+1}" y="${y(n.n)}" width="${Math.max(3,x(n.at+n.len)-x(n.at)-2)}" height="${rh-1}" rx="3"/>`;
      if(c==='n1'&&v.words)s+=`<text x="${x(n.at)+2}" y="${h-6}" font-size="13">${esc(ws[wi++]||'')}</text>`}
  }
  if(o.bp){const ks=Object.entries(o.bp).filter(([,p])=>/x/.test(p));ks.forEach(([k,p],r)=>{for(let i=0;i<o.L*4;i++)if(p[i%p.length]==='x')s+=`<circle class="d" cx="${x(i/4)+4}" cy="${h+7+r*11}" r="${'kg'.includes(k)?4:2.6}"/>`});h+=ks.length*11+6}
  let g='';for(let b=0;b<=o.L;b+=o.M)g+=`<path class="bl" d="M${x(b)} ${has-4}V${h}"/>`;
  o.bars.forEach(b=>g+=`<text class="c" x="${x(b.at)+4}" y="16" font-size="15">${esc(b.t)}</text>`);
  return`<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc((o.bars.map(b=>b.t).join(', ')||'Pattern')+(ns.length?'. Notes: '+o.m1.filter(n=>n.n!==null).map(n=>n.t).join(' '):''))}">${g}${s}<path class="ph" d="M0 0V${h}" hidden/></svg>`}
let ac,cur=null;
const stop=()=>{if(!cur)return;try{cur.src.stop()}catch{}cancelAnimationFrame(cur.raf);cur.b.setAttribute('aria-pressed','false');cur.el.querySelector('.ph')?.setAttribute('hidden','');cur=null};
document.querySelectorAll('.play').forEach(el=>{const sp=JSON.parse(el.querySelector('script').textContent),box=el.querySelector('.pv'),row=el.querySelector('.pr');let at=0;const cache=[],get=i=>cache[i]??=render(sp,sp.v[i]);
  row.innerHTML=sp.v.map((v,i)=>`<button data-i="${i}" aria-pressed="false">${esc(v.n)}</button>`).join('')+'<button class="sv">Save WAV</button>';
  const show=i=>{at=i;box.innerHTML=draw(get(i),sp.v[i])};
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();if(!box.firstChild)show(0)}},{rootMargin:'300px'}).observe(el);
  row.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.className==='sv'){const a=document.createElement('a');a.href=URL.createObjectURL(wav(get(at)));a.download=(document.title.split(' | ')[0]+'-'+sp.v[at].n+'-'+get(at).bpm+'bpm').toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.wav';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000);return}
    const was=cur?.b===b;stop();if(was)return;const i=+b.dataset.i;show(i);const o=get(i);
    ac??=new AudioContext();ac.resume();const bf=ac.createBuffer(2,o.N,SR);bf.copyToChannel(o.l,0);bf.copyToChannel(o.r,1);const src=ac.createBufferSource();src.buffer=bf;src.loop=true;src.connect(ac.destination);src.start();b.setAttribute('aria-pressed','true');
    const t0=ac.currentTime,ph=el.querySelector('.ph');cur={src,b,el};ph.removeAttribute('hidden');const tick=()=>{ph.setAttribute('transform',`translate(${8+(ac.currentTime-t0)/o.sec%1*744} 0)`);if(cur?.src===src)cur.raf=requestAnimationFrame(tick)};tick()}});
window.__play={render,all:()=>[...document.querySelectorAll('.play')].flatMap(el=>{const s=JSON.parse(el.querySelector('script').textContent);return s.v.map(v=>{const o=render(s,v);let e=0,bad=0;for(let i=0;i<o.N;i+=7){e+=o.l[i]**2;if(!isFinite(o.l[i]))bad++}return{n:v.n,sec:+o.sec.toFixed(1),rms:+Math.sqrt(e/(o.N/7)).toFixed(3),bad,mel:o.m1.at(-1)?+(o.m1.at(-1).at+o.m1.at(-1).len).toFixed(2):0,ch:o.bars.length?o.L:0}})})};
}
