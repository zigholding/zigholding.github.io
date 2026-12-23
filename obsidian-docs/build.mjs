import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import MarkdownIt from 'markdown-it';
const here=path.dirname(fileURLToPath(import.meta.url));
const out=path.join(here,'..','obsidian');
const specs=[
['开始','getting-started','安装与快速入门','5 分钟完成安装，建立笔记链与第一次安全同步。'],
['Note Chain','chain','创建与管理笔记链','PrevNote / NextNote、创建、插入、移动、重塑及自动入链。'],
['Note Chain','explorer','文件列表与层级缩进','排序、目录锚点、显示文本、颜色及 Canvas。'],
['Note Chain','navigation','快捷导航与 LongForm','打开和定位笔记、前后跳转、快捷键与长文编排。'],
['Note Chain','ai','Web Viewer AI 对话','提示词模板、占位符、参考笔记与上下文。'],
['Note Chain','automation','Textarea、EasyAPI 与脚本','交互式笔记、脚本笔记、字数统计和可复用工具。'],
['Note Chain','mcp','MCP 与本地扩展','本机 HTTP 服务、MCP、Online Vault 和 OldBuddy。'],
['Note Sync','sync','跨库同步与插件复制','同步笔记、附件和插件，理解严格模式。'],
['Note Sync','publish','README、公众号与 Word 导出','多种发布格式、样式与多笔记合并。'],
['Note Sync','feishu','上传到飞书知识库','自建应用、位置设置、上传及再次覆盖。'],
['Note Sync','git-download','下载 Git 示例库文件','配置仓库、按目录选择和下载安全。'],
['实践与支持','workflows','四个完整工作流','长文、公开示例库、AI 写作与独立测试库。'],
['实践与支持','faq','常见问题与反馈','安装、排序、同步、权限、安全和故障反馈。']
];
const groups=[...new Set(specs.map(v=>v[0]))];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md=new MarkdownIt({html:false,linkify:true,typographer:false});
let headings=[];
md.renderer.rules.heading_open=(tokens,i,options,env,self)=>{
 const t=tokens[i], level=Number(t.tag.slice(1)); const label=tokens[i+1]?.content||'';
 if(level===2||level===3){ const id='section-'+(headings.length+1); t.attrSet('id',id); headings.push({id,label,level});}
 return self.renderToken(tokens,i,options);
};
const link=(s,l,url,active)=>'<a href="'+url+'"'+(active?' class="nav-active" aria-current="page"':'')+'><span>'+esc(l)+'</span>'+(active?'<span aria-hidden="true">›</span>':'')+'</a>';
function nav(current){return '<a class="nav-home'+(current==='index'?' nav-active':'')+'" href="./">首页概览</a>'+groups.map(g=>'<div class="nav-group"><p>'+esc(g)+'</p>'+specs.filter(v=>v[0]===g).map(v=>link(v[1],v[2],v[1]+'.html',v[1]===current)).join('')+'</div>').join('');}
const header=()=>'<header class="header" id="top"><div class="header-inner"><button class="icon-button menu-btn" type="button" aria-label="打开目录" aria-expanded="false">☰</button><a class="brand" href="./"><span class="logo">N<span>·</span>C</span><span><b>ZigHolding</b><small>OBSIDIAN DOCS</small></span></a><div class="header-actions"><button type="button" class="search-btn" aria-label="搜索文档"><span class="search-icon">⌕</span> <span>搜索指南</span><kbd>Ctrl K</kbd></button><a class="desktop-link" href="https://github.com/zigholding" target="_blank" rel="noopener">GitHub ↗</a><button class="icon-button theme-btn" aria-label="切换主题" type="button">☾</button></div></div></header>';
const search='<dialog id="search-dialog" aria-labelledby="search-label"><div class="search-modal-head"><label for="search-q" id="search-label">搜索文档</label><button class="icon-button close-search" aria-label="关闭搜索" type="button">×</button></div><input id="search-q" placeholder="试试：笔记链、公众号、严格模式…" type="search" autocomplete="off"><div class="search-results" aria-live="polite"></div><p class="search-foot">支持标题、章节和正文关键词 · Esc 关闭</p></dialog>';
const footer='<footer class="footer"><span>Note Chain / Note Sync · 中文使用指南</span><span><a href="https://github.com/zigholding">ZigHolding</a> · <a href="https://zigholding.github.io/">个人主页</a></span></footer>';
function shell(title,desc,current,body,extra=''){
 return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="'+esc(desc)+'"><title>'+esc(title)+' | ZigHolding Obsidian 文档</title><link rel="icon" href="assets/icon.svg" type="image/svg+xml"><script>try{document.documentElement.dataset.theme=localStorage.getItem("zig-doc-theme")||"light"}catch(e){}</script><link rel="stylesheet" href="assets/styles.css"><script defer src="assets/search-index.js"></script><script defer src="assets/app.js"></script></head><body><a class="skip" href="#main">跳到正文</a>'+header()+'<div class="layout '+extra+'"><aside class="sidebar" aria-label="文档目录"><div class="sidebar-top">使用手册 <span>2026</span></div><nav>'+nav(current)+'</nav><div class="sidebar-foot">按主题查阅 · 持续完善</div></aside><button class="mobile-overlay" aria-label="关闭目录" type="button"></button>'+body+'</div>'+search+footer+'</body></html>';
}
const index=[];
for(let i=0;i<specs.length;i++){
 const [group,slug,title,desc]=specs[i];
 const raw=fs.readFileSync(path.join(here,'content',slug+'.md'),'utf8');
 headings=[]; const html=md.render(raw);
 const sections=raw.split(/^##\s+/m).slice(1);
 const sub=headings.slice();
 index.push({title,group,url:slug+'.html',text:desc});
 // Search each heading with its paragraph context so deep links point to the exact section.
 let lines=raw.split('\n'), chunks=[], current=null;
 for(const line of lines){const match=/^(#{2,3})\s+(.+)$/.exec(line);if(match){if(current)chunks.push(current);current={label:match[2],text:''};}else if(current){current.text+=' '+line;}}if(current)chunks.push(current);
 for(let k=0;k<sub.length;k++) index.push({title:sub[k].label,group:title,url:slug+'.html#'+sub[k].id,text:(chunks[k]?.text||'').replace(/https?:\/\/\S+/g,'').slice(0,1100)});
 const toc='<aside class="toc" aria-label="本页目录"><div class="toc-title">本页内容</div>'+sub.filter(h=>h.level===2).map(h=>'<a href="#'+h.id+'">'+esc(h.label)+'</a>').join('')+'<a class="back-top" href="#top">↑ 返回顶部</a></aside>';
 const prev=i>0?specs[i-1]:null,next=i+1<specs.length?specs[i+1]:null;
 const pages='<nav class="pagination" aria-label="章节导航">'+(prev?'<a href="'+prev[1]+'.html"><small>← 上一篇</small><b>'+esc(prev[2])+'</b></a>':'<a href="./"><small>← 返回</small><b>首页概览</b></a>')+(next?'<a href="'+next[1]+'.html"><small>下一篇 →</small><b>'+esc(next[2])+'</b></a>':'')+'</nav>';
 const version=group==='Note Chain'?'Note Chain · v2.2.3':group==='Note Sync'?'Note Sync · v0.6.6':'Note Chain / Note Sync';
 const body='<main class="doc" id="main"><div class="breadcrumb"><a href="./">使用手册</a><span>›</span>'+esc(group)+'</div><article><div class="doc-tag">'+version+'</div><h1>'+esc(title)+'</h1><p class="lede">'+esc(desc)+'</p><div class="doc-content">'+html+'</div></article><div class="doc-meta">参考版本：Note Chain 2.2.3 / Note Sync 0.6.6 · 界面以当前安装版本为准</div>'+pages+'</main>'+toc;
 fs.writeFileSync(path.join(out,slug+'.html'),shell(title,desc,slug,body));
}
const cards=(g)=>specs.filter(v=>v[0]===g).map(v=>'<a class="topic-link" href="'+v[1]+'.html"><span><b>'+esc(v[2])+'</b><small>'+esc(v[3])+'</small></span><span class="arr">↗</span></a>').join('');
const home='<main id="main" class="home"><section class="hero"><div class="hero-copy"><p class="eyebrow"><span class="dot"></span> ZIGHOLDING / 中文文档中心</p><h1>思想如流水，<br><span>笔记如链条。</span></h1><p class="hero-desc">整理思考的顺序，连接写作、AI 与发布。从 Note Chain 的笔记链，到 Note Sync 的跨库同步和多渠道导出，一站式使用指南。</p><div class="hero-actions"><a class="primary" href="getting-started.html">开始使用 <span>→</span></a><a class="secondary" href="workflows.html">查看工作流</a></div><div class="versions"><span>Note Chain <b>2.2.3</b></span><span>Note Sync <b>0.6.6</b></span><span>中文 · 开源</span></div></div><div class="hero-art" aria-hidden="true"><div class="diagram"><div class="diagram-grid"></div><div class="diagram-label label-top">1 / 组织知识</div><div class="graph-line line1"></div><div class="graph-line line2"></div><div class="graph-line line3"></div><div class="node node-a"><span>01</span><b>灵感</b><i></i><i></i></div><div class="node node-b"><span>02</span><b>主线</b><i></i><i></i></div><div class="node node-c"><span>03</span><b>文稿</b><i></i><i></i></div><div class="diagram-label label-bottom">2 / 连接输出</div><div class="output-pill">公众号 <span>·</span> Word <span>·</span> 飞书</div></div></div></section><section class="feature-grid"><article class="plugin-card chain-card"><div class="card-top"><span class="card-icon chain-icon">◈</span><span class="tag">笔记链</span></div><h2>Note Chain</h2><p>自由地思考，有序地表达。用前后置关系组织主线，控制目录排序与层级，扩展 AI、脚本和阅读工作流。</p><div class="card-actions"><a href="chain.html">创建第一条笔记链 →</a><a href="https://community.obsidian.md/plugins/note-chain" target="_blank" rel="noopener">安装插件 ↗</a></div></article><article class="plugin-card sync-card"><div class="card-top"><span class="card-icon sync-icon">⇄</span><span class="tag">笔记同步</span></div><h2>Note Sync</h2><p>让内容在库与发布平台间流动。选择性同步笔记和插件，一键导出 Markdown、公众号和 Word，并上传飞书。</p><div class="card-actions"><a href="sync.html">开始跨库同步 →</a><a href="https://community.obsidian.md/plugins/note-sync" target="_blank" rel="noopener">安装插件 ↗</a></div></article></section><section class="section"><div class="section-title"><div><p class="eyebrow">GUIDES & TUTORIALS</p><h2>按需阅读</h2></div><span>13 篇 · 附操作步骤与示例</span></div><div class="guide-grid"><section><h3><span class="mini-dot"></span> Note Chain</h3>'+cards('Note Chain')+'</section><section><h3><span class="mini-dot green"></span> Note Sync</h3>'+cards('Note Sync')+cards('实践与支持')+'</section></div></section><section class="callout"><b>刚接触这两个插件？</b><p>从独立测试库开始，先认识链条，再练习跨库复制。遇到问题时查看 FAQ 或到 GitHub 提交反馈。</p><a href="getting-started.html">阅读快速入门 →</a></section></main>';
index.unshift({title:'首页 · 中文文档中心',group:'开始',url:'./',text:'Note Chain Note Sync 笔记链 笔记同步 安装 教程'});
fs.writeFileSync(path.join(out,'index.html'),shell('首页','Note Chain 和 Note Sync 中文使用说明，覆盖安装、笔记链、AI 与自动化、同步、发布及故障反馈。','index',home,'home-layout'));
fs.mkdirSync(path.join(out,'assets'),{recursive:true});
fs.writeFileSync(path.join(out,'assets','search-index.js'),'window.ZIG_DOC_INDEX='+JSON.stringify(index)+';\n');
console.log('Built',specs.length+1,'pages and',index.length,'search entries.');
