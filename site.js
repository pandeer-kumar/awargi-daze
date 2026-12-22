{
const $=s=>document.querySelector(s),d=$('.mn');if(matchMedia('(max-width:940px)').matches)d.open=false;
const c=$('.side a[aria-current]');if(c&&d.open)$('.side').scrollTop=c.offsetTop-innerHeight/2;
if(!document.body.classList.contains('tool'))document.addEventListener('click',async e=>{const k=e.target.dataset?.copy;if(!k)return;const n=document.getElementById(k);try{await navigator.clipboard.writeText(n.textContent);e.target.textContent='Copied'}catch{getSelection().selectAllChildren(n);e.target.textContent='Press Ctrl+C'}setTimeout(()=>e.target.textContent='Copy',1600)});
let I;const q=$('#sq'),r=$('#sr'),nav=$('.side nav');
q.oninput=async()=>{const w=q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);if(!w.length){r.hidden=true;nav.hidden=false;return}
  try{I??=await(await fetch('search.json')).json()}catch{return}
  const f=I.map(x=>{const t=(x[1]+' '+x[2]).toLowerCase(),b=x[3].toLowerCase();return{x,s:w.every(k=>t.includes(k)||b.includes(k))?w.reduce((a,k)=>a+(t.includes(k)?5:1),0):0}}).filter(o=>o.s).sort((a,b)=>b.s-a.s).slice(0,14);
  r.replaceChildren(...f.map(({x})=>{const a=document.createElement('a'),[p,h]=x[0].split('#');a.href=p+'.html'+(h?'#'+h:'');a.textContent=x[2]||x[1];if(x[2]){const s=document.createElement('small');s.textContent=x[1];a.append(s)}return a}));if(!f.length)r.textContent='Nothing found. Try one simpler word.';r.hidden=false;nav.hidden=true}
}
