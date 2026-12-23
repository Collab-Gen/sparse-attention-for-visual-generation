"use strict";

const $ = id => document.getElementById(id);
const {papers, sections, benchmarks} = JSON.parse($("data").textContent);
const byId = new Map(papers.map(p => [p.id, p]));
const labels = {
  "application-image": "Image", "application-video": "Video",
  "application-long-video": "Long video", "application-streaming": "Streaming",
  "application-video-editing": "Video editing", "application-world-models": "World models",
  "application-3d-4d": "3D & 4D", "application-audio-visual": "Audio-visual",
  "mechanism-structural": "Structural", "mechanism-calibrated": "Calibrated",
  "mechanism-pooling": "Pooling", "mechanism-clustering": "Clustering & projection",
  "mechanism-sampling": "Sampling", "mechanism-learned": "Learned scoring",
  "related-systems": "Systems", "related-training-free": "Training-free",
  "related-trainable": "Trainable"
};
const topics = {
  "All papers": [], "Video": ["application-video","application-long-video","application-streaming","application-video-editing"],
  "Image": ["application-image"], "3D & 4D": ["application-3d-4d"], "World models": ["application-world-models"],
  "Audio-visual": ["application-audio-visual"], "Systems": ["related-systems"], "General & refs": null
};
const mainTopicKeys = new Set(Object.values(topics).filter(Boolean).flat());
const dimensions = {
  source:"Source", evidence:"Evidence", granularity:"Unit", selection:"Selection",
  auxiliary:"Reuse or correction", organization:"Organization", execution:"Execution", dataflow:"Dataflow"
};
const unique = (list, compare) => [...new Set(list.filter(Boolean))].sort(compare);
const venueOrder = new Intl.Collator("en", {sensitivity:"base"});
const titleCase = s => s.charAt(0).toUpperCase() + s.slice(1);
const pairs = values => values.map(v => [v, titleCase(v)]);
const sectionLabel = key => "§V-" + key + " · " + sections[key];
const fallbackTag = p => p.code?.scope==="benchmark" ? "Benchmark" : "Reference";
const facets = {
  year: ["First public year", pairs(unique(papers.map(p => p.first_public.slice(0,4))).reverse())],
  venue: ["Venue", unique(papers.map(p => p.venue), venueOrder.compare).map(v => [v,v])],
  topic: ["Reading guide topic", [
    ...unique(papers.flatMap(p => p.sections)).map(k => [k,labels[k] || k]),
    ...(papers.some(p => !p.sections.length) ? [["_reference", "Benchmarks & references"]] : [])
  ]],
  section: ["Survey section", Object.keys(sections).map(k => [k,sectionLabel(k)])],
  support: ["Support", pairs(unique(papers.map(p => p.support)))],
  training: ["Training", pairs(unique(papers.map(p => p.training)))],
  evidence: ["Evidence", pairs(unique(papers.flatMap(p => p.framework?.evidence || [])))]
};
const lookup = new Map(papers.map(p => [p.id, [
  p.method, p.title, p.id, p.summary, p.venue, p.year, p.first_public, p.publication_note,
  p.support, p.training, p.featured?.name, p.featured?.note, p.featured ? "featured" : "", p.code?.label,
  ...p.sections.map(k=>labels[k]||k), ...(p.survey_sections||[]).map(sectionLabel),
  ...Object.values(p.framework || {}).flat(),
  !p.sections.length && (!p.support || p.support==="unspecified") ? fallbackTag(p) : ""
].join(" ").toLowerCase()]));

// Match pasted links separately so URL fragments do not affect keyword searches.
const linkKey = url => url.toLowerCase().split("#",1)[0].replace(/\/$/,"");
const paperLinks = new Map(papers.map(p=>[
  p.id, [p.url,p.code?.url,p.project].filter(Boolean).map(linkKey)
]));

// Normalize for matching only. Keep the original text in the input and shared URL.
function searchToken(token) {
  const arxiv=token.match(/^(?:(?:https?:\/\/)?(?:www\.|export\.)?arxiv\.org\/(?:abs|pdf|html)\/|arxiv:)?(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?\/?(?:[?#].*)?$/);
  if(arxiv) return "arxiv:"+arxiv[1];
  if(/^https?:\/\//.test(token)) return linkKey(token);
  // Match a whole group (V-A) or a subsection (V-A1) using the displayed label.
  return token.replace(/^§?v-([a-z]\d*)$/, "§v-$1");
}
const pageSize = 30;
const storageKey = "collab-gen.sparse-attention.saved";
let memoryOnly=false;
function readSavedIds(){
  try {
    const ids=JSON.parse(localStorage.getItem(storageKey) || "[]");
    if(Array.isArray(ids)) return new Set(ids.filter(id=>typeof id==="string" && id));
  } catch { /* Storage can be blocked or contain an invalid record. */ }
  return null;
}
// Other catalog versions may know papers absent here. Only filter the displayed set.
const catalogSaved = ids => new Set([...ids].filter(id=>byId.has(id)));
let savedIds=readSavedIds() ?? new Set();
let saved=catalogSaved(savedIds);

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}
function icon(name, small=false) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", small ? "icon small" : "icon");
  svg.setAttribute("aria-hidden","true");
  const use = document.createElementNS(svg.namespaceURI, "use");
  use.setAttribute("href", "#" + name);
  svg.append(use);
  return svg;
}
function action(label, cls, fn, glyph) {
  const button = el("button",cls);
  button.type = "button";
  button.onclick = fn;
  if (glyph) {
    button.append(icon(glyph));
    button.title = label;
    button.setAttribute("aria-label",label);
  } else button.textContent = label;
  return button;
}
function external(url, label, glyph, full=false) {
  const a = el("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  a.title = label;
  a.setAttribute("aria-label",label);
  a.append(icon(glyph));
  if (full) a.append(label);
  return a;
}

// Decorative sparse grid that stays on the right at rest and disperses full-width & downward on scroll (>700px).
const wavePalettes = {
  light: ["#8e8980", "#f48444", "#eb4b15"],
  dark: ["#9b978f", "#f59256", "#f05e2c"]
};
const darkWave = window.matchMedia("(prefers-color-scheme: dark)");
const waveBuckets = [[], [], []];
{
  let seed = 2026, dSeed = 4096;
  const noise = () => (seed = Math.imul(1664525,seed) + 1013904223 >>> 0) / 4294967296;
  const drift = () => (dSeed = Math.imul(1664525,dSeed) + 1013904223 >>> 0) / 4294967296;
  for (let i=0;i<79;i++) {
    const v=i/78;
    for(let j=0;j<110;j++) {
      const u=j/109, t=u*1.09-.045;
      const x=12+584*t+62*(v-.5)+29*Math.sin(2*Math.PI*(t+v*.36));
      const y=153+105*(v-.5)+68*Math.sin(2*Math.PI*(t-0.19+v*.28))
             +18*Math.sin(4*Math.PI*(t-v*.15));
      const edge = Math.min(1,x/145,(635-x)/77,(y-5)/30,(295-y)/28);
      const density = Math.max(0,edge) * (.38+.62*Math.sin(Math.PI*v));
      if(noise()>density+.08) continue;
      const scatter = Math.pow(noise(),9)*60*(1.2-density);
      const size=1+noise()*2.8+v*1.2;
      const bucket = noise() < .14 ? 0 : (noise()<.34 ? 1 : 2);
      const alpha = Math.max(0,Math.min(1,edge*(.24+v*.58+noise()*.32)));
      const px = x+(noise()-.5)*scatter, py = y+(noise()-.5)*scatter;
      // Fan across the full viewport width without clamping to the edges so particles exit naturally.
      const targetX = (px/640)*.88 + .06 + (drift()-.5)*.68;
      const drop = (Math.pow(drift(), 1.15) * .96 - .08) * (.55 + .45*(py/300) + .2*(1-density));
      waveBuckets[bucket].push(px,py,size,alpha,targetX,drop);
    }
  }
}
const opaqueWave = window.matchMedia("(min-width: 701px)");
const mediumWave = window.matchMedia("(max-width: 850px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let waveW = 0, waveH = 0, waveScale = 1, waveLast = -1, waveFrame = 0;
function waveProgress() {
  if (!opaqueWave.matches || reducedMotion.matches) return 0;
  const hero = document.querySelector(".hero");
  const range = Math.max(320, (hero?.offsetHeight || 260) * 1.65);
  return Math.max(0, Math.min(1, window.scrollY / range));
}
function drawWave(force=false) {
  waveFrame = 0;
  const canvas = $("wave");
  const w = canvas.clientWidth, h = canvas.clientHeight, scale = Math.min(devicePixelRatio || 1, 2);
  if (!w || !h) return;
  const resized = w !== waveW || h !== waveH || scale !== waveScale;
  const progress = waveProgress();
  if (!force && !resized && Math.abs(progress - waveLast) < .002) return;
  if (resized) {
    waveW = w; waveH = h; waveScale = scale;
    canvas.width = w * scale;
    canvas.height = h * scale;
  }
  waveLast = progress;
  const hero = canvas.parentElement;
  const heroW = hero?.clientWidth || w;
  const heroH = hero?.clientHeight || h;
  const restW = !opaqueWave.matches ? w
    : mediumWave.matches ? Math.min(heroW * .46, Math.max(180, heroW - 405))
    : heroW * .49;
  const restH = !opaqueWave.matches ? h : heroH * .96;
  const heroLeft = (w - heroW) / 2;
  const restX = !opaqueWave.matches ? 0 : (w + heroW * 1.06) / 2 - restW;
  const extraH = Math.max(0, h - restH);
  const sx = restW / 640, sy = restH / 300;
  const c = canvas.getContext("2d");
  c.setTransform(scale,0,0,scale,0,0);
  c.clearRect(0,0,w,h);
  const spread = progress * (1.35 - .35 * progress);
  const fade = 1 - .66 * progress;
  const shrink = 1 - .14 * progress;
  const edgeFadeH = Math.max(40, h * .18);
  const waveColors = darkWave.matches ? wavePalettes.dark : wavePalettes.light;
  for (let b=0; b<3; b++) {
    const pts = waveBuckets[b];
    c.fillStyle = waveColors[b];
    for (let i=0; i<pts.length; i+=6) {
      const rx = restX + pts[i] * sx;
      const ry = pts[i+1] * sy;
      const curX = spread ? rx + (pts[i+4] * w - rx) * spread : rx;
      const curY = spread ? ry + pts[i+5] * extraH * spread : ry;
      if (curX < -8 || curX > w + 8 || curY < -8 || curY > h) continue;
      const inTitle = spread && curX > heroLeft && curX < restX;
      const leftSoft = inTitle ? .58 + .42 * ((curX - heroLeft) / Math.max(1, restX - heroLeft)) : 1;
      const belowSoft = spread && curY > restH ? .72 : 1;
      const bottomFade = spread && curY > h - edgeFadeH ? Math.max(0, (h - curY) / edgeFadeH) : 1;
      const a = pts[i+3] * fade * leftSoft * belowSoft * bottomFade;
      if (a <= .01) continue;
      c.globalAlpha = a;
      c.fillRect(curX, curY, pts[i+2] * sx * shrink, pts[i+2] * sy * shrink);
    }
  }
}
function queueWave() {
  if (!waveFrame) waveFrame = requestAnimationFrame(() => drawWave());
}
new ResizeObserver(() => drawWave(true)).observe($("wave"));
window.addEventListener("scroll", queueWave, {passive:true});
window.addEventListener("pageshow", () => drawWave(true));
opaqueWave.addEventListener?.("change", () => drawWave(true));
mediumWave.addEventListener?.("change", () => drawWave(true));
reducedMotion.addEventListener?.("change", () => drawWave(true));
darkWave.addEventListener?.("change", () => drawWave(true));

// Hash routing also lets a downloaded copy filter papers without a server.
const offline = location.protocol === "file:";
const params = () => new URLSearchParams(offline ? location.hash.slice(1) : location.search);
function route(values) {
  const url = new URL(location.href);
  url.hash = offline ? values.toString() : "";
  if (!offline) url.search = values.toString();
  return url;
}
let state = params();
let searchTimer;
function cancelSearchSync() {
  clearTimeout(searchTimer);
  searchTimer=undefined;
}
function writeHistory(method,values,entry=null) {
  try {
    // Lab controls and paper dialogs share the same return destination.
    if(values.has("tab") && history.state?.library){
      entry={library:history.state.library,...entry};
    }
    history[method](entry,"",route(values));
    return true;
  } catch(error) {
    // WebKit can rate-limit both operations. Keep the in-memory UI usable.
    if(error.name!=="SecurityError") throw error;
    return false;
  }
}
function syncListUrl() {
  cancelSearchSync();
  if(params().toString()===state.toString()) return true;
  return writeHistory("replaceState",state);
}

const pressed = (node, active) => node.setAttribute("aria-pressed",String(active));
function update(patch, reset=true) {
  for (const [key,value] of Object.entries(patch)) {
    if(value) state.set(key,value);
    else state.delete(key);
  }
  if(reset) state.delete("page");
  if("q" in patch){
    cancelSearchSync();
    searchTimer=setTimeout(syncListUrl,300);
  } else syncListUrl();
  render();
}
function clearFilters() {
  const mode=state.get("saved"), view=state.get("view");
  state=new URLSearchParams();
  update({saved:mode,view});
}
function setPanel(open) {
  $("panel").hidden=!open;
  $("filters").setAttribute("aria-expanded",String(open));
}

const coreTotal = papers.filter(p => p.framework).length;
function addFacet(container, key) {
  const [name,options]=facets[key];
  const label=el("label","",name), select=el("select");
  select.id="f-"+key;
  select.add(new Option("All",""));
  for(const [value,text] of options) select.add(new Option(text,value));
  select.onchange=()=>update({[key]:select.value});
  label.append(select,icon("chevron"));
  container.append(label);
}
const catalogGroup=el("div","panel-group panel-catalog");
for (const key of ["year","venue","topic"]) addFacet(catalogGroup,key);
const profileHeading=el("div","panel-heading","Core profile filters");
profileHeading.append(el("span","","Applies to "+coreTotal+" profiled papers"));
const profileGroup=el("div","panel-group panel-profile");
for (const key of ["section","support","training","evidence"]) addFacet(profileGroup,key);
$("panel").append(catalogGroup,profileHeading,profileGroup);
for (const topic of Object.keys(topics)) {
  const key=topic==="All papers" ? "" : topic;
  const btn=action(topic,"",()=>update({category:key}));
  btn.dataset.topic=key;
  $("topics").append(btn);
}
$("paperTotal").textContent=papers.length;
$("coreTotal").textContent=coreTotal;
$("codeTotal").textContent=papers.filter(p=>p.code).length;
$("searchbox").oninput=e=>update({q:e.target.value});
$("codeOnly").onchange=e=>update({code:e.target.checked?"1":""});
$("coreOnly").onchange=e=>update({core:e.target.checked?"1":""});
$("filters").onclick=()=>setPanel($("panel").hidden);
$("sort").onchange=e=>update({sort:e.target.value});
$("clear").onclick=clearFilters;
$("copySaved").onclick=()=>{
  const list=filtered();
  if(!list.length) return;
  copyText(list.map(formatMarkdown).join("\n"),
    "Copied "+list.length+(list.length===1?" saved paper":" saved papers"));
};
$("exportSaved").onclick=()=>{
  const list=filtered();
  if(!list.length) return;
  const body="# Saved Papers — Sparse Attention for Visual Generation\n\n"+list.map(formatMarkdown).join("\n")+"\n";
  const blob=new Blob([body],{type:"text/markdown;charset=utf-8"});
  const url=URL.createObjectURL(blob);
  const a=el("a");
  a.href=url;
  a.download="sparse-attention-saved.md";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  notify("Exported "+list.length+(list.length===1?" saved paper":" saved papers"));
};
$("clearSaved").onclick=()=>{
  if(!saved.size) return;
  if(!window.confirm("Remove all "+saved.size+" saved "+(saved.size===1?"paper":"papers")+" from this browser?")) return;
  // Only remove the papers covered by the confirmation.
  const confirmed=[...saved];
  changeSaved(items=>confirmed.forEach(id=>items.delete(id)),true);
};
$("cards").onclick=()=>update({view:""},false);
$("rows").onclick=()=>update({view:"list"},false);
const labs=initLabs();
$("home").onclick=e=>{
  e.preventDefault();
  cancelScrollTop();
  const fromLab=$("library").hidden;
  if(state.toString()){
    syncListUrl();
    state=new URLSearchParams();
    writeHistory(fromLab ? "pushState" : "replaceState", state);
    render();
  }
  setPanel(false);
  window.scrollTo(0,0);
};
const toTop=$("toTop");
function updateToTop(){
  const hidden=window.scrollY<240;
  if(toTop.hidden!==hidden) toTop.hidden=hidden;
}
window.addEventListener("scroll",updateToTop,{passive:true});
window.addEventListener("pageshow",updateToTop);
let scrollTopFrame=0;
function cancelScrollTop(){
  if(!scrollTopFrame) return;
  cancelAnimationFrame(scrollTopFrame);
  scrollTopFrame=0;
}
for(const ev of ["wheel","touchstart","mousedown"]) window.addEventListener(ev,cancelScrollTop,{passive:true});
window.addEventListener("keydown",e=>{
  if(["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(e.key)) cancelScrollTop();
});
toTop.onclick=()=>{
  cancelScrollTop();
  const start=window.scrollY;
  if(reducedMotion.matches || start<=0){
    window.scrollTo(0,0);
    $("home").focus({preventScroll:true});
    return;
  }
  const duration=Math.min(340,Math.max(180,start*0.14));
  const begin=performance.now();
  function step(now){
    const t=Math.min(1,(now-begin)/duration);
    const eased=1-Math.pow(1-t,3);
    window.scrollTo(0,Math.round(start*(1-eased)));
    if(t<1) scrollTopFrame=requestAnimationFrame(step);
    else {
      scrollTopFrame=0;
      $("home").focus({preventScroll:true});
    }
  }
  scrollTopFrame=requestAnimationFrame(step);
};
function goToPage(page) {
  cancelScrollTop();
  // Finish a pending search before creating a Back destination.
  syncListUrl();
  if(page===1) state.delete("page");
  else state.set("page",page);
  writeHistory("pushState",state);
  render();
  $("tools").scrollIntoView({block:"start"});
  $("results").querySelector(".open")?.focus({preventScroll:true});
}
$("pageSelect").onchange=e=>goToPage(Number(e.target.value));
document.addEventListener("keydown",e=>{
  if(e.key==="/"&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!$("detail").open&&!e.target.matches("input,select,textarea")){
    e.preventDefault();
    if($("library").hidden) $("explore").click();
    $("searchbox").focus();
  }
});

let toastTimer;
function notify(message){
  const box=$("toast");
  ($("detail").open ? $("detail") : document.body).append(box);
  box.textContent=message;
  box.hidden=false;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>box.hidden=true,2200);
}
async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    notify(message);
  } catch { window.prompt("Copy this text", text); }
}
function formatMarkdown(p) {
  const parts=["- **"+p.method+"** ("+p.venue+", "+p.year+") — ["+p.title+"]("+p.url+")"];
  if(p.code) parts.push("[Code]("+p.code.url+")");
  else if(p.project) parts.push("[Project]("+p.project+")");
  return parts.join(" · ");
}
function refreshBookmark(btn){
  const id=btn.dataset.id, active=saved.has(id);
  pressed(btn,active);
  btn.title=(active?"Remove from saved · ":"Save · ")+byId.get(id).method;
  btn.setAttribute("aria-label",btn.title);
}
// Saved results are rebuilt on local edits and storage events from other tabs.
function savedFocus(){
  const active=document.activeElement, card=active?.closest("#results .card");
  if(!state.has("saved") || !card) return;
  const id=card.dataset.id, page=state.get("page");
  const index=[...$("results").children].indexOf(card);
  const control=[...card.querySelectorAll("button,a")].indexOf(active);
  return ()=>{
    if(!state.has("saved") || $("detail").open) return;
    const cards=[...$("results").querySelectorAll(".card")];
    // Prefer the same paper, then the next slot, then the last paper on the previous page.
    const next=cards.find(c=>c.dataset.id===id) ||
      (page===state.get("page") && cards[index]) || cards[cards.length-1];
    const target=next?.querySelectorAll("button,a")[control] || next?.querySelector(".open") ||
      $("results").querySelector(".reset");
    if(!target) return;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:"nearest"});
  };
}
function refreshSaved(){
  $("savedCount").textContent=saved.size;
  if(state.has("saved")){
    const restoreFocus=savedFocus();
    render();
    restoreFocus?.();
  }
  document.querySelectorAll(".bookmark[data-id]").forEach(refreshBookmark);
}
async function changeSaved(change,clearing=false){
  function commit(){
    // Read inside the lock so a second writer sees the first writer's changes.
    if(!memoryOnly) savedIds=readSavedIds() ?? savedIds;
    change(savedIds);
    saved=catalogSaved(savedIds);
    try {
      if(savedIds.size) localStorage.setItem(storageKey,JSON.stringify([...savedIds]));
      else localStorage.removeItem(storageKey);
      memoryOnly=false;
      if(clearing) notify("Saved papers cleared");
    } catch {
      memoryOnly=true;
      notify("Browser storage unavailable. Changes last for this visit.");
    }
    refreshSaved();
  }
  // Older browsers and sandboxed local previews may not provide Web Locks.
  try {
    if(navigator.locks) return await navigator.locks.request(storageKey,commit);
  } catch(error){
    if(error.name!=="SecurityError") throw error;
  }
  commit();
}
function syncSaved(){
  if(memoryOnly) return;
  // Read the latest snapshot even if multiple events queued in a background tab.
  const ids=readSavedIds();
  if(!ids) return;
  savedIds=ids;
  const latest=catalogSaved(ids);
  if(latest.size===saved.size && [...latest].every(id=>saved.has(id))) return;
  saved=latest;
  refreshSaved();
}
window.addEventListener("storage",event=>{
  if(event.key===storageKey || event.key===null) syncSaved();
});
window.addEventListener("pageshow",event=>{if(event.persisted) syncSaved()});
function saveButton(p){
  const btn=action("","bookmark",()=>{
    // Preserve the intended action if another tab changes this paper first.
    const remove=saved.has(p.id);
    changeSaved(items=>remove?items.delete(p.id):items.add(p.id));
  },"bookmark");
  btn.dataset.id=p.id;
  refreshBookmark(btn);
  return btn;
}
function searchTerms() {
  const raw=(state.get("q")||"").trim();
  if(!raw) return [];
  return [...new Set(raw.split(/\s+/).map(t=>{
    const lower=t.toLowerCase();
    const arxiv=lower.match(/^(?:(?:https?:\/\/)?(?:www\.|export\.)?arxiv\.org\/(?:abs|pdf|html)\/|arxiv:)?(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?\/?(?:[?#].*)?$/);
    if(arxiv) return arxiv[1];
    if(/^https?:\/\//.test(lower)) return linkKey(lower);
    const sec=lower.match(/^§?v-([a-z]\d*)$/);
    if(sec) return "§v-"+sec[1];
    return t;
  }).filter(t=>t.length>=2))].sort((a,b)=>b.length-a.length);
}
function excerptText(text, terms, maxLen=140) {
  const value=String(text ?? "");
  if(value.length<=maxLen) return value;
  const lower=value.toLowerCase();
  let firstIdx=-1, matchEnd=0;
  for(const t of terms){
    const idx=lower.indexOf(t.toLowerCase());
    if(idx!==-1 && (firstIdx===-1 || idx<firstIdx)){
      firstIdx=idx;
      matchEnd=idx+t.length;
    }
  }
  if(firstIdx===-1) return value.slice(0,maxLen).trimEnd()+"…";
  let start=Math.max(0,firstIdx-45);
  let end=Math.min(value.length,Math.max(start+maxLen,matchEnd));
  if(end===value.length) start=Math.max(0,end-maxLen);
  if(start>0){
    const sp=value.indexOf(" ",start);
    if(sp!==-1 && sp<firstIdx) start=sp+1;
  }
  if(end<value.length){
    const sp=value.lastIndexOf(" ",end);
    if(sp>matchEnd) end=sp;
  }
  return (start>0?"…":"")+value.slice(start,end)+(end<value.length?"…":"");
}
function highlight(text, terms) {
  const value=String(text ?? "");
  if(!terms?.length || !value) return document.createTextNode(value);
  const pattern=new RegExp(terms.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|"),"gi");
  const frag=document.createDocumentFragment();
  let last=0;
  for(const match of value.matchAll(pattern)){
    if(match.index>last) frag.append(value.slice(last,match.index));
    frag.append(el("mark","hit",match[0]));
    last=match.index+match[0].length;
  }
  if(last<value.length) frag.append(value.slice(last));
  return frag;
}
function meta(p, terms=[]) {
  const line=el("div","meta");
  const venue=el("span"), year=el("span");
  venue.append(highlight(p.venue,terms));
  year.append(highlight(String(p.year),terms));
  line.append(venue,el("span","dot"),year);
  if(p.featured){
    const badge=el("span","featured-badge");
    badge.append(highlight("Featured",terms));
    line.append(el("span","dot"),badge);
  }
  return line;
}
function tagNames(p,all=false) {
  const names = p.sections.map(k=>labels[k]||k);
  if(!all){
    const primary = p.sections.find(s=>topics[state.get("category")]?.includes(s))
      || p.sections.find(s=>s.startsWith("application-")) || p.sections[0];
    names.length=0;
    if(primary) names.push(labels[primary]||primary);
  }
  if(p.support && p.support!=="unspecified") names.push(titleCase(p.support));
  if(all && p.training) names.push(titleCase(p.training));
  if(!names.length) names.push(fallbackTag(p));
  return names;
}
function tags(p,all=false,terms=[]) {
  const group=el("div","tags");
  for (const text of tagNames(p,all)) {
    const pill=el("span","tag");
    pill.append(highlight(text,terms));
    group.append(pill);
  }
  return group;
}
function matchHint(p, missing, terms, shownTags) {
  if(!missing.length) return null;
  const shownSet=new Set(shownTags);
  const missingLower=missing.map(t=>t.toLowerCase());
  const candidates=[
    ["ID",p.id,false],
    ["First public",p.first_public,false],
    p.training?["Training",titleCase(p.training),false]:null
  ];
  const extraTopics=p.sections.map(k=>labels[k]||k)
    .filter(lbl=>!shownSet.has(lbl) && missingLower.some(t=>lbl.toLowerCase().includes(t)));
  if(extraTopics.length) candidates.push(["Topic",extraTopics.join(", "),false]);
  const secLabels=(p.survey_sections||[]).map(sectionLabel)
    .filter(lbl=>missingLower.some(t=>lbl.toLowerCase().includes(t)));
  if(secLabels.length) candidates.push(["Section",secLabels.join(" · "),false]);
  if(p.framework){
    for(const [key,dimLabel] of Object.entries(dimensions)){
      const vals=p.framework[key];
      if(!vals?.length) continue;
      const hitVals=vals.filter(v=>missingLower.some(t=>v.toLowerCase().includes(t)));
      if(hitVals.length) candidates.push([dimLabel,hitVals.join(", "),false]);
      else if(missingLower.some(t=>vals.join(", ").toLowerCase().includes(t))){
        candidates.push([dimLabel,vals.join(", "),false]);
      }
    }
  }
  if(p.featured?.name && p.featured.name.toLowerCase()!==p.method.toLowerCase()){
    candidates.push(["Featured",p.featured.name,false]);
  }
  if(p.code?.label) candidates.push(["Code",p.code.label,false]);
  for(const u of [p.url,p.code?.url,p.project].filter(Boolean)){
    candidates.push(["Link",u,false]);
  }
  if(p.summary) candidates.push(["Summary",p.summary,true]);
  if(p.featured?.note) candidates.push(["Note",p.featured.note,true]);
  if(p.publication_note) candidates.push(["Publication",p.publication_note,true]);
  let remaining=[...missing];
  const picked=[];
  for(const item of candidates){
    if(!item || !remaining.length || picked.length>=2) continue;
    const [label,text,isProse]=item;
    const lower=String(text).toLowerCase();
    const matched=remaining.filter(t=>lower.includes(t.toLowerCase()));
    if(!matched.length) continue;
    picked.push([label,isProse?excerptText(text,matched):text]);
    remaining=remaining.filter(t=>!lower.includes(t.toLowerCase()));
  }
  if(!picked.length) return null;
  const note=el("p","match-hint");
  picked.forEach(([label,snippet],idx)=>{
    if(idx>0) note.append(" · ");
    note.append(el("span","match-hint-label",label+": "),highlight(snippet,terms));
  });
  return note;
}
function card(p, terms=[]){
  const result=el("article","card"),head=el("div","card-head"),identity=el("div","identity");
  const h=el("h2"), open=action("","open",()=>showPaper(p));
  open.append(highlight(p.method,terms));
  h.append(open);
  result.dataset.id=p.id;
  identity.append(h,meta(p,terms));
  head.append(identity,saveButton(p));
  const foot=el("div","card-foot"),links=el("div","links");
  links.append(external(p.url,"Read "+p.method,"file"));
  if(p.code) links.append(external(p.code.url,p.method+" · "+p.code.label,"github"));
  else if(p.project) links.append(external(p.project,p.method+" project","arrow"));
  const shownTags=tagNames(p,false);
  foot.append(tags(p,false,terms),links);
  const body=el("div","card-body");
  const title=el("p","title");
  title.append(highlight(p.title,terms));
  body.append(title);
  if(terms.length){
    const visible=[p.method,p.venue,p.year,p.featured?"Featured":"",p.title,...shownTags].join(" ").toLowerCase();
    const missing=terms.filter(t=>!visible.includes(t.toLowerCase()));
    const hint=matchHint(p,missing,terms,shownTags);
    if(hint) body.append(hint);
  }
  result.append(head,body,foot);
  return result;
}

function filtered() {
  const query=(state.get("q")||"").trim().toLowerCase().split(/\s+/).map(searchToken);
  const category=state.get("category");
  const keys=topics[category];
  const sort=state.get("sort");
  const records=papers.filter(p=>{
    if(state.has("saved")&&!saved.has(p.id)) return false;
    if(state.has("code")&&!p.code || state.has("core")&&!p.framework) return false;
    if(keys===null && p.sections.some(k=>mainTopicKeys.has(k))) return false;
    if(keys?.length && !p.sections.some(k=>keys.includes(k))) return false;
    if(state.has("year")&&!p.first_public.startsWith(state.get("year"))) return false;
    if(state.has("topic")){
      const t=state.get("topic");
      if(t==="_reference" ? p.sections.length : !p.sections.includes(t)) return false;
    }
    if(state.has("section")&&!p.survey_sections?.includes(state.get("section"))) return false;
    if(state.has("evidence")&&!p.framework?.evidence.includes(state.get("evidence"))) return false;
    for(const key of ["venue","support","training"]) if(state.has(key)&&p[key]!==state.get(key)) return false;
    return query.every(q=>lookup.get(p.id).includes(q) || paperLinks.get(p.id).includes(q));
  });
  const term=query.join(" ");
  const exact=p=>p.method.toLowerCase()===term || p.id===term || p.id.split(":")[1]===term;
  return records.sort((a,b)=>{
    if(!sort && term && exact(a)!==exact(b)) return exact(a)?-1:1;
    if(sort==="az") return a.method.localeCompare(b.method,"en");
    const featured=sort?0:Number(!!b.featured)-Number(!!a.featured);
    const date=a.first_public.localeCompare(b.first_public)||a.id.localeCompare(b.id);
    return featured||(sort==="old"?date:-date);
  });
}
function renderPagination(total) {
  const pages=Math.max(1,Math.ceil(total/pageSize));
  const requested=Number(state.get("page"));
  const page=Number.isSafeInteger(requested) ? Math.min(pages,Math.max(1,requested)) : 1;
  const value=page===1 ? null : String(page);
  if(state.get("page")!==value){
    // Keep any open paper in the URL when the last saved page disappears.
    const urlParams=params();
    for(const values of [state,urlParams]){
      if(value) values.set("page",value);
      else values.delete("page");
    }
    writeHistory("replaceState",urlParams,history.state);
  }
  const start=(page-1)*pageSize;
  const end=Math.min(start+pageSize,total);
  $("progress").textContent=total ? "Showing "+(start+1)+(start+1<end?"–"+end:"")+" of "+total : "";
  $("pagination").hidden=pages===1;
  if(pages===1) return start;

  $("previousPage").disabled=page===1;
  $("nextPage").disabled=page===pages;
  $("previousPage").onclick=()=>goToPage(page-1);
  $("nextPage").onclick=()=>goToPage(page+1);
  const numbers=$("pageNumbers"), select=$("pageSelect");
  numbers.replaceChildren();
  select.replaceChildren();
  for(let i=1;i<=pages;i++){
    const button=action(String(i),"",()=>goToPage(i));
    button.setAttribute("aria-label","Page "+i);
    if(i===page){
      button.setAttribute("aria-current","page");
      button.disabled=true;
    }
    numbers.append(button);
    select.add(new Option(i+" of "+pages,i));
  }
  select.value=String(page);
  return start;
}

function render() {
  const onlySaved=state.has("saved"),list=state.get("view")==="list";
  $("savedCount").textContent=saved.size;
  pressed($("saved"),onlySaved);
  if(labs.render()){
    $("results").dataset.state=state.toString();
    return;
  }
  pressed($("explore"),!onlySaved);
  pressed($("cards"),!list);
  pressed($("rows"),list);
  $("sort").value=state.get("sort")||"";
  const query=state.get("q")||"";
  if($("searchbox").value!==query) $("searchbox").value=query;
  $("codeOnly").checked=state.has("code");
  $("coreOnly").checked=state.has("core");
  for(const btn of $("topics").children) pressed(btn,btn.dataset.topic===(state.get("category")||""));
  for(const key of Object.keys(facets)) $("f-"+key).value=state.get(key)||"";
  const count=Object.keys(facets).filter(k=>state.has(k)).length;
  $("filterCount").hidden=!count;
  $("filterCount").textContent=count;
  const matches=filtered();
  const start=renderPagination(matches.length);
  $("results").dataset.state=state.toString();
  const active=count||query||state.has("category")||state.has("code")||state.has("core");
  const total=onlySaved?saved.size:matches.length;
  const countText=matches.length===total ? String(total) : matches.length+" of "+total;
  $("status").textContent=countText+(onlySaved?" saved":"")+(total===1?" paper":" papers");
  $("status").parentElement.hidden=!active&&!onlySaved;
  $("savedActions").hidden=!onlySaved||!saved.size;
  $("copySaved").hidden=$("exportSaved").hidden=!matches.length;
  $("clear").hidden=!active;
  $("results").classList.toggle("list",list);
  const terms=searchTerms();
  $("results").replaceChildren(...matches.slice(start,start+pageSize).map(p=>card(p,terms)));
  if(!matches.length){
    const empty=el("div","empty");
    const firstSave=onlySaved&&!saved.size;
    empty.append(el("h2","",firstSave?"No saved papers yet":"No matching papers"),
      el("p","",firstSave?"Use the bookmark icon to keep papers in this browser.":"Try a broader search or remove a filter."),
      action(firstSave?"Explore papers":"Reset filters","reset", firstSave?()=>update({saved:""}):clearFilters));
    $("results").append(empty);
  }
}

function showPaper(p) {
  const next = new URLSearchParams(state);
  next.set("paper",p.id);
  if(syncListUrl()) writeHistory("pushState",next,{fromExplorer:true});
  detailView(p);
}
function closeDetail(){
  if(history.state?.fromExplorer && params().has("paper")) history.back();
  else {
    syncListUrl();
    $("detail").close();
  }
}
function detailView(p){
  const dialog=$("detail"), content=$("content"), terms=searchTerms();
  const head=el("div","detail-head"), identity=el("div","identity");
  const method=el("div","method");
  method.append(highlight(p.method,terms));
  identity.append(method,meta(p,terms));
  head.append(identity,saveButton(p),action("Close","close",closeDetail,"close"));
  const title=el("h2");
  title.id="paperTitle";
  title.append(highlight(p.title,terms));
  const actions=el("div","actions");
  const paper=external(p.url,"Read paper","file",true);
  paper.className="primary";
  actions.append(paper);
  if(p.code) actions.append(external(p.code.url,"Official code","github",true));
  else if(p.project) actions.append(external(p.project,"Project page","arrow",true));
  const copy=action("Copy link","",()=>{
    const share = offline ? p.url : route(new URLSearchParams({paper:p.id})).href;
    copyText(share,"Paper link copied");
  });
  copy.prepend(icon("link"));
  actions.append(copy);
  const copyMd=action("Copy Markdown","",()=>copyText(formatMarkdown(p),"Markdown reference copied"));
  copyMd.prepend(icon("copy"));
  actions.append(copyMd);
  if(p.id.startsWith("arxiv:")){
    const bib=external("https://arxiv.org/bibtex/"+p.id.slice(6),"BibTeX","book",true);
    bib.title="Official arXiv BibTeX";
    actions.append(bib);
  }
  const nodes=[head,title];
  if(p.featured?.note){
    const note=el("p","featured-note");
    note.append(el("span","featured-label","Featured"),highlight(p.featured.note,terms));
    nodes.push(note);
  }
  const summary=el("p");
  summary.append(highlight(p.summary,terms));
  nodes.push(summary,tags(p,true,terms),actions);
  content.replaceChildren(...nodes);
  dialog.setAttribute("aria-labelledby",title.id);
  const pubMeta=el("p","meta"), pubText=el("span");
  pubText.append(highlight("First public "+p.first_public+" · "+p.id,terms));
  pubMeta.append(pubText);
  content.append(pubMeta);
  if(p.publication_note){
    const pubNote=el("p");
    pubNote.append(highlight(p.publication_note,terms));
    content.append(pubNote);
  }
  if(p.framework){
    const profile=el("section"), dl=el("dl");
    for(const [key,label] of Object.entries(dimensions)) {
      const dd=el("dd");
      dd.append(highlight(p.framework[key].join(", ")||"—",terms));
      dl.append(el("dt","",label),dd);
    }
    profile.append(el("h3","","4+1+3 method profile"),dl,el("h3","","Explore the same survey section"));
    for(const key of p.survey_sections){
      const btn=action("","",()=>{
        dialog.close();
        state=new URLSearchParams();
        update({section:key});
        setPanel(true);
        $("tools").scrollIntoView();
      });
      btn.append(highlight(sectionLabel(key),terms));
      profile.append(btn);
    }
    content.append(profile);
  }
  if(!dialog.open){
    const restoreFocus=savedFocus();
    if(restoreFocus) dialog.addEventListener("close",()=>{
      // Some browsers still report focus inside the closing dialog.
      if(document.activeElement===document.body || dialog.contains(document.activeElement)) restoreFocus();
    },{once:true});
    dialog.showModal();
  }
  dialog.scrollTop=0;
}
$("detail").oncancel=e=>{e.preventDefault();closeDetail()};
$("detail").onclick=e=>{if(e.target===$("detail"))closeDetail()};
function restore(){
  cancelScrollTop();
  cancelSearchSync();
  state=params();
  labs.cleanUrl();
  const id=state.get("paper");
  for(const [key,[,options]] of Object.entries(facets)){
    if(!options.some(([value])=>value===state.get(key))) state.delete(key);
  }
  if(!Object.keys(topics).includes(state.get("category"))) state.delete("category");
  if(!["az","old","new"].includes(state.get("sort"))) state.delete("sort");
  state.delete("paper");
  if(!byId.has(id)) $("detail").close();
  if(state.toString()!==$("results").dataset.state) render();
  if(byId.has(id)) detailView(byId.get(id));
}
document.querySelector(".skip").onclick=e=>{
  e.preventDefault();
  if($("library").hidden) $("explore").click();
  $("searchbox").focus();
};
window.addEventListener("popstate",restore);
window.addEventListener("pagehide",()=>{
  if(searchTimer!==undefined) syncListUrl();
});
restore();
// Expand filters on initial deep links only. History navigation preserves the user's choice.
if(Object.keys(facets).some(k=>state.has(k))) setPanel(true);
