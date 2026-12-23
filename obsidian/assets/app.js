(() => {
  'use strict';
  const $ = (s, r=document) => r.querySelector(s);
  const medium = matchMedia('(max-width: 780px)');
  const sidebar = $('.sidebar'), btn=$('.menu-btn'), overlay=$('.mobile-overlay');
  function toggleMenu(open) {
    sidebar.classList.toggle('open',open); overlay.classList.toggle('active',open);
    btn.setAttribute('aria-expanded',String(open));
  }
  btn?.addEventListener('click',()=>toggleMenu(!sidebar.classList.contains('open')));
  overlay?.addEventListener('click',()=>toggleMenu(false));
  sidebar?.addEventListener('click',e=>{if(medium.matches&&e.target.closest('a'))toggleMenu(false)});
  medium.addEventListener('change',()=>toggleMenu(false));
  const theme=$('.theme-btn');
  function themeLabel() {
    const dark=document.documentElement.dataset.theme==='dark';
    theme.textContent=dark?'☀':'☾'; theme.setAttribute('aria-label', dark?'切换为浅色主题':'切换为深色主题');
  }
  themeLabel(); theme.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('zig-doc-theme',next)}catch{} themeLabel()});
  document.querySelectorAll('.doc-content table').forEach(table=>{const box=document.createElement('div');box.className='table-wrap';table.before(box);box.append(table)});
  document.querySelectorAll('.doc-content img').forEach(img=>{img.loading='lazy';img.decoding='async'});
  document.querySelectorAll('.doc-content pre').forEach(pre=>{
    const button=document.createElement('button');button.type='button';button.className='copy-btn';button.textContent='复制';
    button.addEventListener('click',async()=>{const text=pre.querySelector('code')?.textContent||'';try{await navigator.clipboard.writeText(text);button.textContent='已复制';}catch{button.textContent='请手动复制';}window.setTimeout(()=>{button.textContent='复制'},1500)});
    pre.append(button);
  });
  const dialog=$('#search-dialog'), input=$('#search-q'), results=$('.search-results');
  let lastFocus=null;
  function openSearch() { if(dialog.open)return;lastFocus=document.activeElement;dialog.showModal();input.value='';renderSearch();input.focus(); }
  $('.search-btn')?.addEventListener('click',openSearch);$('.close-search')?.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>lastFocus?.focus());
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}if(e.key==='Escape'&&!dialog.open)toggleMenu(false)});
  input.addEventListener('input',renderSearch);
  input.addEventListener('keydown',e=>{if(e.key==='Enter'){const first=results.querySelector('a');if(first)first.click();}});
  function renderSearch(){
    const term=input.value.toLowerCase().trim();const parts=term.split(/\s+/).filter(Boolean);
    const all=window.ZIG_DOC_INDEX||[];const ranked=term?all.map(x=>{const head=(x.title+' '+x.group).toLowerCase(), body=x.text.toLowerCase();return{...x,score:parts.every(p=>head.includes(p)||body.includes(p))?parts.reduce((sum,p)=>sum+(head.includes(p)?8:1),0):0}}).filter(x=>x.score).sort((a,b)=>b.score-a.score).slice(0,17):all.filter(x=>!x.url.includes('#')).slice(0,8);
    results.replaceChildren();
    if(!ranked.length){const p=document.createElement('p');p.className='no-results';p.textContent='没有匹配结果，试试更短的关键词。';results.append(p);return;}
    for(const x of ranked){const a=document.createElement('a');a.className='search-result';a.href=x.url;const b=document.createElement('b');b.textContent=x.title;const s=document.createElement('small');s.textContent=x.group+' · '+x.text.replace(/\s+/g,' ').slice(0,70);a.append(b,s);results.append(a);}
  }
  if('IntersectionObserver' in window){
    const headings=[...document.querySelectorAll('.doc-content h2[id]')], links=[...document.querySelectorAll('.toc a[href^="#section-"]')];
    const ob=new IntersectionObserver(entries=>{for(const ent of entries)if(ent.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.hash==='#'+ent.target.id))}},{rootMargin:'-12% 0px -70% 0px'});
    headings.forEach(h=>ob.observe(h));
  }
})();
