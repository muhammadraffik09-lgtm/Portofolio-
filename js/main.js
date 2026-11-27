function art(p){
  if(p.img) return `url("${p.img}")`;
  const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='280' height='200'><rect width='280' height='200' fill='#0b0b0a'/>`+
  `<g stroke='${p.color}' stroke-width='3'>${[0,1,2,3,4,5,6].map(i=>`<line x1='${20+i*38}' y1='170' x2='${20+i*38}' y2='${150-((i*53)%110)}'/>`).join('')}</g>`+
  `<text x='14' y='26' font-family='monospace' font-size='14' fill='#E8E8E6'>${p.title}</text></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
const $=s=>document.querySelector(s);
const list=$('#list'),fl=$('#float'),drawer=$('#drawer'),scrim=$('#scrim');

list.innerHTML=projects.map(p=>`
  <button class="row" data-id="${p.id}" data-cat="${p.cat}">
    <span class="hidden md:block mono text-sm mut">${p.year}</span>
    <span class="ttl font-semibold tracking-tight text-2xl md:text-4xl transition-colors">${p.title}</span>
    <span class="hidden md:block mono text-sm mut">${p.cat}</span>
    <span class="mono text-sm text-right">buka ↗</span>
  </button>`).join('');

$('#filters').addEventListener('click',e=>{
  const b=e.target.closest('.chip');if(!b)return;
  document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===b));
  list.querySelectorAll('.row').forEach(r=>{
    const s=b.dataset.f==='all'||r.dataset.cat===b.dataset.f;
    r.classList.toggle('hide',!s);r.classList.remove('in');if(s){void r.offsetWidth;r.classList.add('in');}
  });
});

/* Preview mengambang mengikuti kursor */
let mx=0,my=0,fx=0,fy=0,raf=null;
function loop(){fx+=(mx-fx)*.16;fy+=(my-fy)*.16;fl.style.left=(fx+24)+'px';fl.style.top=(fy-100)+'px';
  raf=fl.classList.contains('on')?requestAnimationFrame(loop):null;}
list.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
list.addEventListener('mouseover',e=>{const r=e.target.closest('.row');if(!r)return;
  fl.style.backgroundImage=art(projects.find(x=>x.id==r.dataset.id));fx=mx;fy=my;fl.classList.add('on');if(!raf)loop();});
list.addEventListener('mouseleave',()=>fl.classList.remove('on'));

/* Drawer */
let lastFocus=null;
function openDrawer(p){
  lastFocus=document.activeElement;
  drawer.innerHTML=`<div class="p-6 md:p-8">
    <div class="flex justify-between items-start"><p class="mono text-sm mut">${p.cat} · ${p.year}</p><button id="close" class="chip">tutup ✕</button></div>
    <h3 class="font-bold tracking-tighter text-4xl md:text-5xl leading-none mt-6">${p.title}</h3>
    <div class="mt-6 h-44 border" style="border-color:var(--line);background-image:${art(p)};background-size:cover;background-position:center"></div>
    <div class="mt-8 space-y-5 text-[15px] leading-relaxed">
      <div class="rule pt-4"><p class="mono text-sm acc mb-1">masalah</p><p>${p.problem}</p></div>
      <div class="rule pt-4"><p class="mono text-sm acc mb-1">solusi</p><p>${p.solution}</p></div>
      <div class="rule pt-4"><p class="mono text-sm acc mb-1">peran</p><p>${p.role}</p></div>
      <div class="rule pt-4"><p class="mono text-sm acc mb-2">tech stack</p><div class="flex flex-wrap gap-2">${p.stack.map(s=>`<span class="chip">${s}</span>`).join('')}</div></div>
    </div>
    <div class="mt-8 flex flex-wrap gap-4">
      <a class="btn solid" href="${p.live}" target="_blank" rel="noopener">Lihat Live Project ↗</a>
      <a class="btn" href="${p.code}" target="_blank" rel="noopener">Studi Kasus / Repository ↗</a>
    </div></div>`;
  drawer.classList.add('open');scrim.classList.add('open');document.body.style.overflow='hidden';
  $('#close').addEventListener('click',closeDrawer);$('#close').focus();fl.classList.remove('on');
}
function closeDrawer(){drawer.classList.remove('open');scrim.classList.remove('open');document.body.style.overflow='';if(lastFocus)lastFocus.focus();}
list.addEventListener('click',e=>{const r=e.target.closest('.row');if(r)openDrawer(projects.find(x=>x.id==r.dataset.id));});
scrim.addEventListener('click',closeDrawer);
addEventListener('keydown',e=>{if(e.key==='Escape')closeDrawer();});

/* Terminal interaktif */
const out=$('#out'),cmd=$('#cmd'),term=$('#term');
const themes={orange:'#FF5722',red:'#E63946',blue:'#4C9AFF',green:'#3DDC84',amber:'#FFB000'};
const hist=[];let hi=0;
const cmds={
  help:()=>"perintah: about, skills, projects, theme [orange|red|blue|green|amber], contact, clear",
  about:()=>"Raka Pratama. Software Engineer, 5 tahun membangun produk web dan layanan backend di Jakarta.",
  skills:()=>"TypeScript · React · Go · Rust · PostgreSQL · Docker · Kubernetes · AWS · Terraform",
  projects:()=>projects.map(p=>`- ${p.title} (${p.year})`).join('\n'),
  contact:()=>"email: "+$('#copy').dataset.email,
  theme:a=>{const c=themes[a];if(!c)return"gunakan: theme "+Object.keys(themes).join(' | ');
    document.documentElement.style.setProperty('--acc',c);return"aksen diubah ke "+a;},
  clear:()=>{out.innerHTML='';return null;}
};
function print(t,cls=''){if(t==null)return;const d=document.createElement('div');d.className=cls;d.style.whiteSpace='pre-wrap';d.textContent=t;out.appendChild(d);term.scrollTop=term.scrollHeight;}
print('Selamat datang. Ketik "help" untuk melihat perintah.','mut');
cmd.addEventListener('keydown',e=>{
  if(e.key==='Enter'){const v=cmd.value.trim();if(!v)return;hist.push(v);hi=hist.length;
    print('raka@dev:~$ '+v,'mut');const[n,...a]=v.split(/\s+/);const f=cmds[n.toLowerCase()];
    print(f?f(a[0]):`perintah tidak ditemukan: ${n}. Ketik "help".`);cmd.value='';}
  else if(e.key==='ArrowUp'&&hi>0){cmd.value=hist[--hi];e.preventDefault();}
  else if(e.key==='ArrowDown'){cmd.value=hist[++hi]||'';}
});

/* Salin email + toast */
let tt;
$('#copy').addEventListener('click',async e=>{
  const m=e.currentTarget.dataset.email,t=$('#toast');
  try{await navigator.clipboard.writeText(m);}catch{const i=document.createElement('input');i.value=m;document.body.appendChild(i);i.select();document.execCommand('copy');i.remove();}
  t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2000);
});
