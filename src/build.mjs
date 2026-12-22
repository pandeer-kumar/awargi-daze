// Builds the site: node src/build.mjs. Pages live in src/pages/*.md; order and menu come from src/menu.json.
import fs from 'node:fs';
const M=JSON.parse(fs.readFileSync('src/menu.json')),flat=M.flatMap(g=>g.p.map(p=>({f:p[0],t:p[1],g:g.g})));
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const inl=t=>esc(t).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,a,b)=>`<a href="${b}">${a}</a>`);
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');let uid=0;
const copy=(lab,txt)=>{const i='x'+ ++uid;return`<div class="cp"><div class="ch"><b>${lab}</b><button data-copy="${i}">Copy</button></div><pre id="${i}">${esc(txt)}</pre></div>`};
const table=r=>{const c=l=>l.replace(/^\||\|$/g,'').split('|').map(x=>inl(x.trim())),h=c(r[0]);return`<div class="tw"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.slice(2).map(l=>`<tr>${c(l).map((x,i)=>`<td data-l="${h[i].replace(/<[^>]+>/g,'').replace(/"/g,'')}">${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`};
export function md(src,file){const L=src.split('\n'),o=[];let i=0;
  while(i<L.length){const l=L[i];let m;
    if(m=l.match(/^```(\w*) ?(.*)$/)){const b=[];while(!/^```/.test(L[++i]))b.push(L[i]);i++;const t=b.join('\n');
      if(m[1]==='play'){let j;try{j=JSON.parse(t)}catch(e){throw Error(file+': bad play block: '+e.message+'\n'+t.slice(0,200))}o.push(`<figure class="play">${m[2]?`<figcaption>${inl(m[2])}</figcaption>`:''}<div class="pr"></div><div class="pv"></div><script type="application/json">${JSON.stringify(j).replace(/</g,'\\u003c')}</script></figure>`)}
      else if(m[1]==='set')o.push(`<div class="set"><b>${m[2]||'Settings'}</b><dl>${b.filter(Boolean).map(x=>{const k=x.indexOf(':');return`<div><dt>${inl(x.slice(0,k))}</dt><dd>${inl(x.slice(k+1).trim())}</dd></div>`}).join('')}</dl></div>`);
      else if(m[1]==='note')o.push(`<aside class="nt">${md(t,file)}</aside>`);
      else o.push(copy(m[2]||{caption:'Music Caption',tags:'Lyrics box'}[m[1]]||'Text',t));continue}
    if(m=l.match(/^(#{2,3}) (.*)$/)){const n=m[1].length;o.push(`<h${n} id="${slug(m[2])}">${inl(m[2])}</h${n}>`);i++;continue}
    if(/^\|/.test(l)){const r=[];while(/^\|/.test(L[i]||''))r.push(L[i++]);o.push(table(r));continue}
    if(m=l.match(/^(\d+\.|-) /)){const ol=/\d/.test(m[1]),r=[];while(/^(\d+\.|-) /.test(L[i]||''))r.push(L[i++].replace(/^(\d+\.|-) /,''));o.push(`<${ol?'ol':'ul'}>${r.map(x=>`<li>${inl(x)}</li>`).join('')}</${ol?'ol':'ul'}>`);continue}
    if(!l.trim()){i++;continue}
    const p=[];while(L[i]?.trim()&&!/^(```|#{2,3} |\||(\d+\.|-) )/.test(L[i]))p.push(L[i++]);o.push(`<p>${inl(p.join(' '))}</p>`)}
  return o.join('\n')}
const side=f=>`<a class="skip" href="#main">Skip to content</a><aside class="side"><details class="mn" open><summary>Menu</summary><a class="home" href="index.html">ACE-Step studio guide</a><label class="vh" for="sq">Search the guide</label><input id="sq" type="search" placeholder="Search the guide" autocomplete="off"><div id="sr" hidden></div><nav aria-label="Guide">${M.map(g=>`<b>${g.g}</b><ul>${g.p.map(p=>`<li><a href="${p[0]}.html"${p[0]===f?' aria-current="page"':''}>${p[1]}</a></li>`).join('')}</ul>`).join('')}</nav></details></aside>`;
const foot=`<footer class="ft"><p>Unofficial guide, not made by the ACE-Step team. Official site: <a href="https://ace-step.github.io/">ace-step.github.io</a>. Facts about the app come from its <a href="https://github.com/ace-step/ACE-Step-1.5">1.5 source and guides</a> (14 December 2026). Song recipes and starting values are suggestions; no ACE-Step audio was generated to test them. The sound examples are made in your browser by a simple synthesizer.</p><p>Screens © 2026 ACEStep, <a href="assets/LICENSE-ACE-Step-1.5.txt">MIT licence</a>. <a href="assets/LICENSE-fonts.txt">Font licences</a>.</p></footer>`;
const pn=f=>{const i=flat.findIndex(x=>x.f===f),a=flat[i-1],b=flat[i+1];return`<nav class="pn" aria-label="Next and previous">${a?`<a href="${a.f}.html"><small>Previous</small>${a.t}</a>`:'<span></span>'}${b?`<a class="nx" href="${b.f}.html"><small>Next</small>${b.t}</a>`:''}</nav>`};
const head=(t,d)=>`<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t} | ACE-Step studio guide</title><meta name="description" content="${d.replace(/"/g,'&quot;')}"><link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="nav.css"><link rel="stylesheet" href="site.css">`;
const idx=[];
for(const{f,t,g}of flat){
  if(f==='controls'||f==='desk'){let h=fs.readFileSync(`src/${f}.html`,'utf8');
    h=h.replace('</head>','<link rel="stylesheet" href="nav.css"></head>').replace('<body>',`<body class="tool ${f}">${side(f)}<div class="page" id="main">`).replace('</body>',`<div class="tp">${pn(f)}</div>${foot}</div><script src="site.js"></script></body>`);
    fs.writeFileSync(f+'.html',h);idx.push([f,t,'',f==='controls'?'every setting parameter slider what it does':'composing desk melody chords song builder wav']);continue}
  const raw=fs.readFileSync(`src/pages/${f}.md`,'utf8'),[h1,lead,...rest]=raw.split('\n'),body=md(rest.join('\n'),f),hs=[...body.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)];
  const title=h1.replace(/^# /,'');
  fs.writeFileSync(f+'.html',`<!DOCTYPE html>\n<html lang="en"><head>${head(title,lead)}</head><body>${side(f)}<div class="page"><header class="top"><div class="wrap"><p class="gr">${g}</p><h1>${inl(title)}</h1><p class="lead">${inl(lead)}</p></div></header><main class="wrap" id="main">${hs.length>3?`<nav class="toc" aria-label="On this page"><b>On this page</b><ul>${hs.map(h=>`<li><a href="#${h[1]}">${h[2]}</a></li>`).join('')}</ul></nav>`:''}${body}${pn(f)}</main>${foot}</div><script src="play.js"></script><script src="site.js"></script></body></html>\n`);
  body.split(/<h2 id="/).forEach((s,i)=>{const m=i&&s.match(/^([^"]+)">(.*?)<\/h2>/);idx.push([f+(m?'#'+m[1]:''),t,m?m[2].replace(/<[^>]+>/g,''):'',s.replace(/<script.*?<\/script>/gs,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(m?m[0].length:0,1500)])});
}
fs.writeFileSync('search.json',JSON.stringify(idx));console.log(flat.length,'pages');
