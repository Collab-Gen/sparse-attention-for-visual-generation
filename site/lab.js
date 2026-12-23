function initLabs(){
  const pageTitle=document.title;
  const controls={
    patterns:["pattern","size","tile","level","footprint"],
    benchmarks:["source","metric","a","b"]
  };
  const engines={patterns:initPatterns(),benchmarks:initBenchmarks()};
  // Remember each lab in this page only. Shared URLs describe just the active tab.
  const lastView=new Map();
  for(const id of ["explore","patterns","benchmarks","saved"]){
    $(id).onclick=()=>{
      if($(id).getAttribute("aria-pressed")==="true") return;
      cancelScrollTop();
      syncListUrl();
      // Remember the library in this history entry, never in the shared lab URL.
      const library=Object.keys(engines).includes(state.get("tab"))
        ? history.state?.library || "" : state.toString();
      if(Object.keys(engines).includes(id)){
        state=new URLSearchParams(lastView.get(id) || {tab:id});
        writeHistory("pushState",state,{library});
      } else {
        state=new URLSearchParams(library);
        if(state.has("saved")!==(id==="saved")) state.delete("page");
        if(id==="saved") state.set("saved","1");
        else state.delete("saved");
        writeHistory("pushState",state);
      }
      render();
      window.scrollTo(0,0);
    };
  }
  function cleanUrl(){
    const tab=state.get("tab");
    if(!Object.keys(engines).includes(tab)) return;
    // Also clean links copied from older builds, including offline hash links.
    const allowed=new Set(["tab","paper",...controls[tab]]);
    const stale=[...state.keys()].filter(key=>!allowed.has(key));
    if(!stale.length) return;
    for(const key of stale) state.delete(key);
    writeHistory("replaceState",state,history.state);
  }
  return {cleanUrl,render(){
    const tab=state.get("tab");
    const active=Object.keys(engines).includes(tab);
    $("library").hidden=active;
    $("patternLab").hidden=tab!=="patterns";
    $("benchmarkLab").hidden=tab!=="benchmarks";
    for(const id of Object.keys(engines)) pressed($(id),tab===id);
    document.title=active?$(tab+"Title").textContent+" · Collab-Gen":pageTitle;
    if(active){
      pressed($("explore"),false);
      pressed($("saved"),false);
      engines[tab]();
      lastView.set(tab,state.toString());
    }
    return active;
  }};
}

function paperLink(button,id,prefix){
  const p=byId.get(id);
  button.textContent=prefix+p.method+" →";
  button.onclick=()=>showPaper(p);
}

const darkMask=window.matchMedia("(prefers-color-scheme: dark)");
const maskPalettes={
  light:{bg:"#fff",cells:["#eff1f3","#365e89","#262f38","#c57239"],tint:"#c9dcef",stroke:"#173859"},
  dark:{bg:"#1d1f1d",cells:["#26292d","#5a93cc","#c8d2dc","#e59257"],tint:"#263a4f",stroke:"#9ac5f0"}
};
function paintMask(canvas,mask,n,tile,overlay){
  const ctx=canvas.getContext("2d"),step=canvas.width/n;
  const mini=canvas.id!=="mask";
  const palette=darkMask.matches?maskPalettes.dark:maskPalettes.light;
  ctx.fillStyle=palette.bg;
  ctx.fillRect(0,0,canvas.width,canvas.height);
  for(let i=0;i<mask.cells.length;i++){
    const q=Math.floor(i/n),k=i%n,kind=mask.cells[i];
    const t=Math.floor(q/tile)*mask.tilesPerSide+Math.floor(k/tile);
    ctx.fillStyle=!kind&&overlay&&mask.touched.has(t)?palette.tint:palette.cells[kind];
    const gap=mini?0:2;
    ctx.fillRect(k*step,q*step,step-gap,step-gap);
  }
  if(overlay){
    ctx.strokeStyle=palette.stroke;
    ctx.lineWidth=3;
    const unit=step*tile;
    for(const t of mask.touched){
      ctx.strokeRect((t%mask.tilesPerSide)*unit,Math.floor(t/mask.tilesPerSide)*unit,unit,unit);
    }
  }
}

function initPatterns(){
  const canvas=$("mask"),range=$("level"),picker=$("patternSelect");
  const inspectHint="Hover, tap or use the arrow keys to inspect a pair.";
  let current,mask,n,tile,cell,pinned=false;
  let tap=null;
  function clearCell(){
    tap=null;
    cell=null;
    pinned=false;
    $("cellMarker").hidden=true;
    $("cellReadout").textContent=inspectHint;
  }
  function choose(p){
    if(p===current) return;
    update({pattern:p.id,level:""},false);
  }
  const thumbs=[];
  for(const p of patterns){
    const button=action(p.name,"pattern-option",()=>choose(p));
    const mini=el("canvas");
    mini.width=mini.height=96;
    mini.setAttribute("aria-hidden","true");
    paintMask(mini,buildMask(p.id,32,p.value,4),32,4,false);
    thumbs.push([mini,p]);
    button.prepend(mini);
    $("patternList").append(button);
    picker.add(new Option(p.name,p.id));
  }
  darkMask.addEventListener?.("change",()=>{
    for(const [mini,p] of thumbs) paintMask(mini,buildMask(p.id,32,p.value,4),32,4,false);
    if(current) draw();
  });
  picker.onchange=()=>choose(patterns[picker.selectedIndex]);
  $("prevPattern").onclick=()=>choose(patterns[(picker.selectedIndex+patterns.length-1)%patterns.length]);
  $("nextPattern").onclick=()=>choose(patterns[(picker.selectedIndex+1)%patterns.length]);
  $("tokens").onchange=e=>update({size:e.target.value},false);
  $("tile").onchange=e=>update({tile:e.target.value},false);
  $("footprint").onchange=e=>update({footprint:e.target.checked?"1":""},false);
  $("resetMask").onclick=()=>update({size:"",tile:"",footprint:"",level:""},false);
  range.oninput=draw;
  range.onchange=()=>update({level:range.value},false);

  function inspect(q,k){
    if(q<0||k<0||q>=n||k>=n) return;
    cell=[q,k];
    const kind=mask.cells[q*n+k];
    const label=current.id==="causal"&&k>q?"Future key": ["Skipped","Primary","Structural","Auxiliary"][kind];
    $("cellReadout").textContent="Q"+(q+1)+" × K"+(k+1)+" · "+label;
    const marker=$("cellMarker");
    marker.hidden=false;
    marker.style.cssText="width:"+100/n+"%;height:"+100/n+"%;left:"+100*k/n+"%;top:"+100*q/n+"%";
  }
  function coordsOf(e){
    const rect=canvas.getBoundingClientRect();
    return [Math.floor((e.clientY-rect.top)*n/rect.height),Math.floor((e.clientX-rect.left)*n/rect.width)];
  }
  function toggleCell(e){
    const [q,k]=coordsOf(e);
    if(q<0||k<0||q>=n||k>=n) return;
    if(pinned && cell && cell[0]===q && cell[1]===k){
      pinned=false;
      if(e.pointerType==="touch") clearCell();
    } else {
      pinned=true;
      inspect(q,k);
    }
  }
  // Wait for a tap to finish. Native scrolling and pinch gestures must not change the pin.
  const moved=e=>Math.hypot(e.clientX-tap.clientX,e.clientY-tap.clientY)>8;
  canvas.onpointerdown=e=>{
    if(e.pointerType==="touch") tap=e.isPrimary ? e : null;
    else toggleCell(e);
  };
  canvas.onpointermove=e=>{
    if(e.pointerType==="touch"){
      if(tap?.pointerId===e.pointerId && moved(e)) tap=null;
    } else if(!pinned) inspect(...coordsOf(e));
  };
  canvas.onpointerup=e=>{
    if(tap?.pointerId!==e.pointerId) return;
    if(!moved(e)) toggleCell(tap);
    tap=null;
  };
  canvas.onpointercancel=e=>{if(tap?.pointerId===e.pointerId) tap=null};
  canvas.onpointerleave=e=>{
    if(e.pointerType!=="touch" && !pinned) clearCell();
  };
  canvas.onkeydown=e=>{
    if(e.key==="Escape" && (pinned || cell)){
      e.preventDefault();
      clearCell();
      return;
    }
    const delta={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];
    if(!delta) return;
    e.preventDefault();
    pinned=true;
    const [q,k]=cell||[0,0];
    inspect(q+delta[0],k+delta[1]);
  };
  canvas.onfocus=()=>{
    if(!cell && !tap && canvas.matches(":focus-visible")){
      pinned=true;
      inspect(0,0);
    }
  };
  function draw(){
    const level=Number(range.value);
    mask=buildMask(current.id,n,level,tile);
    const {possible,kept,touched,tilesPerSide,emptyRows}=mask;
    const value=current.id==="threshold"?(level/10).toFixed(1):String(level);
    $("levelValue").textContent=value;
    range.setAttribute("aria-valuetext",value);
    paintMask(canvas,mask,n,tile,$("footprint").checked);
    $("sparsity").textContent=((1-kept/possible)*100).toFixed(1)+"%";
    $("kept").textContent=kept+" / "+possible;
    $("tiles").textContent=touched.size+" / "+tilesPerSide**2;
    const emptyNote=$("emptyRowNote");
    emptyNote.hidden=!emptyRows;
    emptyNote.textContent=emptyRows
      ? "No keys meet the threshold in "+emptyRows+" of "+n+" query rows. "+
        "This demo leaves them empty. A model can keep the highest-scoring key in each empty row before softmax."
      : "";
    const capacity=touched.size*tile*tile;
    $("tileNote").textContent="The touched tiles span "+capacity+" positions, including "+
      (capacity-kept)+" unselected positions."+
      (current.id==="causal"?" Tile totals cover the full square grid.":"")+
      ($("footprint").checked?(darkMask.matches?" Dark blue shading marks unused space in these tiles.":" Light blue marks unused space in these tiles."):"");
    canvas.setAttribute("aria-label",current.name+", "+n+" queries by "+n+" keys. Use arrow keys to inspect pairs.");
    if(cell) inspect(...cell);
  }
  return ()=>{
    const previousPattern=current,previousSize=n;
    current=patterns.find(p=>p.id===state.get("pattern"))||patterns[0];
    n=[16,32,64].includes(Number(state.get("size")))?Number(state.get("size")):32;
    tile=[2,4,8].includes(Number(state.get("tile")))?Number(state.get("tile")):4;
    $("tokens").value=n;
    $("tile").value=tile;
    $("footprint").checked=state.has("footprint");
    picker.value=current.id;
    patterns.forEach((p,i)=>pressed($("patternList").children[i],p===current));
    $("maskName").textContent=current.name;
    $("maskInfo").textContent=current.description;
    $("levelName").textContent=current.control;
    const rawLevel=state.get("level");
    const parsedLevel=rawLevel!==null && /^\d+$/.test(rawLevel.trim()) ? Number(rawLevel) : NaN;
    const limit=maxLevel(current,n);
    range.min=current.min;
    range.max=limit;
    range.value=Number.isInteger(parsedLevel) ? Math.min(limit,Math.max(current.min,parsedLevel)) : current.value;
    if(state.has("level") && state.get("level")!==range.value){
      // Keep shared links in sync with the slider after a grid size change or invalid level.
      const url=params();
      if(Number.isInteger(parsedLevel)){
        state.set("level",range.value);
        url.set("level",range.value);
      } else {
        state.delete("level");
        url.delete("level");
      }
      writeHistory("replaceState",url,history.state);
    }
    paperLink($("patternPaper"),current.source,"Related paper · ");
    if(current!==previousPattern || n!==previousSize) clearCell();
    draw();
  };
}

const metrics=[
  {key:"sparsity_pct",name:"Sparsity",unit:"%"},
  {key:"model_flops_reduction",name:"Model FLOPs reduction",unit:"×"},
  {key:"end_to_end_speedup",name:"End-to-end speedup",unit:"×"},
  {key:"delta_vbench_pp",name:"ΔVBench",unit:" pp"}
];
function formatValue(row,m){
  return row[m.key].toFixed(m.unit===" pp"?1:2)+m.unit;
}
function downloadResults(){
  const keys=Object.keys(benchmarks[0]);
  const quote=v=>'"'+String(v).replace(/"/g,'""')+'"';
  const lines=[keys.join(","),...benchmarks.map(r=>keys.map(k=>quote(r[k])).join(","))];
  const link=el("a");
  link.href=URL.createObjectURL(new Blob([lines.join("\r\n")+"\r\n"],{type:"text/csv;charset=utf-8"}));
  link.download="hunyuanvideo.csv";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  notify("Downloaded hunyuanvideo.csv");
}
function initBenchmarks(){
  const sources=[...new Set(benchmarks.map(r=>r.source_id))];
  const axis=$("metric"),plot=$("plot"),table=$("measurements");
  let rows,metric,a,b;
  const name=r=>r.method+" · "+r.setting;
  for(const source of sources){
    const label=byId.get(source).method;
    const button=action(label+" study","",()=>{
      if(button.getAttribute("aria-pressed")==="true") return;
      update({source,a:"",b:""},false);
    });
    $("sources").append(button);
  }
  for(const m of metrics){
    const th=el("th","",m.name);
    th.scope="col";
    table.tHead.rows[0].append(th);
    if(m!==metrics[3]) axis.add(new Option(m.name,m.key));
  }
  axis.onchange=()=>update({metric:axis.value},false);
  $("csv").onclick=downloadResults;
  const selectors=["A","B"].map((letter,i)=>{
    const label=el("label","lab-select");
    const select=el("select");
    select.setAttribute("aria-label","Setting "+letter);
    label.append(el("b","",letter),select,icon("chevron"));
    $("compareOptions").append(label);
    select.onchange=()=>pick(select.selectedIndex,i);
    return select;
  });
  function pick(index,second=false){
    const firstIndex=rows.indexOf(a),secondIndex=rows.indexOf(b);
    let left=second?firstIndex:index,right=second?index:secondIndex;
    if(left===right) [left,right]=[secondIndex,firstIndex];
    const focus=document.activeElement;
    const restore=plot.contains(focus)||table.contains(focus);
    update({a:String(left),b:String(right)},false);
    if(restore) $(focus.id)?.focus({preventScroll:true});
  }
  function comparison(){
    selectors.forEach((s,i)=>{
      s.replaceChildren(...rows.map((r,j)=>new Option(name(r),j)));
      s.selectedIndex=rows.indexOf(i?b:a);
    });
    const grid=el("div","compare-grid");
    grid.append(el("span","","Metric"),el("b","","A"),el("b","","B"));
    for(const m of metrics){
      grid.append(el("span","",m.name),el("strong","",formatValue(a,m)),el("strong","",formatValue(b,m)));
    }
    const speed=a.end_to_end_speedup/b.end_to_end_speedup;
    const delta=a.delta_vbench_pp-b.delta_vbench_pp;
    const quality=delta===0?"unchanged":Math.abs(delta).toFixed(1)+" pp "+(delta>0?"higher":"lower");
    const summary=el("p","comparison-note","A runs "+speed.toFixed(2)+"× as fast as B. Its VBench score is "+quality+".");
    $("comparison").replaceChildren(grid,summary);
  }
  function drawChart(){
    const xKey=metric.key,yKey=metrics[3].key;
    const xs=rows.map(r=>r[xKey]),ys=rows.map(r=>r[yKey]);
    const dx=metric.unit==="%"?10:1;
    const xmin=Math.max(0,Math.floor(Math.min(...xs)/dx)*dx-(metric.unit==="%"?0:1));
    const xmax=Math.max(xmin+dx,Math.ceil(Math.max(...xs)/dx)*dx);
    const ymin=Math.min(-1,Math.floor(Math.min(...ys))),ymax=Math.max(0,Math.ceil(Math.max(...ys)));
    const x=v=>100*(v-xmin)/(xmax-xmin), y=v=>100*(ymax-v)/(ymax-ymin);
    plot.replaceChildren();
    $("plotX").textContent=metric.name+" ("+metric.unit+") →";
    $("plotNote").textContent="Select a point or its label to set A. "+
      (rows.some(r=>r.setting==="Larger window")?"L and S indicate larger and smaller windows. ":"")+
      "Less negative ΔVBench means less quality loss.";
    for(let tick=xmin;tick<=xmax;tick+=dx){
      const line=el("div","x-line");
      line.style.left=x(tick)+"%";
      line.append(el("span","",tick));
      plot.append(line);
    }
    for(let tick=ymin;tick<=ymax;tick++){
      const line=el("div","y-line");
      line.style.top=y(tick)+"%";
      line.append(el("span","",tick));
      plot.append(line);
    }
    rows.forEach((r,i)=>{
      const label=name(r)+", "+formatValue(r,metric)+", ΔVBench "+formatValue(r,metrics[3]);
      const point=action(label,"dot-point",()=>pick(i));
      point.replaceChildren();
      point.id="point-"+i;
      point.setAttribute("aria-label",label);
      point.title=label;
      point.dataset.series=r===a?"a":r===b?"b":"";
      pressed(point,r===a);
      point.style.left=x(r[xKey])+"%";
      point.style.top=y(r[yKey])+"%";
      const suffix=r.setting==="Larger window"?" · L":r.setting==="Smaller window"?" · S":"";
      const caption=el("span","point-label",r.method+suffix);
      caption.dataset.value=formatValue(r,metric);
      point.append(caption);
      plot.append(point);
    });
    placeLabels();
  }
  // Reserve room for the marks first, then try each side of a point for its label.
  function placeLabels(){
    if(!plot.clientWidth) return;
    const points=[...plot.querySelectorAll(".dot-point")];
    const boxes=[];
    // Give close points separate targets. The ticks stay at the measured values.
    for(const [i,p] of points.entries()){
      const x=p.offsetLeft,y=p.offsetTop;
      const neighborIndex=points.findIndex((other,j)=>j!==i && Math.abs(other.offsetTop-y)<36 && Math.abs(other.offsetLeft-x)<36);
      const neighbor=points[neighborIndex];
      const left=neighbor && (neighbor.offsetLeft>x || (neighbor.offsetLeft===x && neighborIndex>i));
      p.classList.toggle("paired",!!neighbor);
      p.classList.toggle("left",!!left);
      if(neighbor){
        // Two 62px captions with an 8px gutter. Shift both together near an edge.
        const middle=(x+neighbor.offsetLeft)/2;
        const center=Math.max(66,Math.min(plot.clientWidth-66,middle))+(left?-35:35);
        const dx=center-x, halfGap=Math.abs(middle-x);
        // Split the two 36px hit areas at the midpoint.
        p.style.setProperty("--anchor",(left?36-halfGap:halfGap)+"px");
        p.firstChild.style.removeProperty("left");
        p.firstChild.style.removeProperty("top");
        p.style.setProperty("--shift",dx+"px");
        p.style.setProperty("--angle",Math.atan2(dx*0.75,18)+"rad");
        p.style.setProperty("--clip",Math.max(0,7-halfGap)+"px");
        boxes.push([center-31,y+22,62,40]);
      }
      boxes.push([x-12,y-12,24,24]);
    }
    points.forEach(p=>{
      if(p.classList.contains("paired")) return;
      const label=p.firstChild,w=label.offsetWidth,h=label.offsetHeight;
      const offsets=[[15,-h/2],[-w-15,-h/2],[-w/2,15],[-w/2,-h-15],[8,15],[-w-8,15],[8,-h-15],[-w-8,-h-15]];
      for(const [dx,dy] of offsets){
        const l=p.offsetLeft+dx,t=p.offsetTop+dy;
        if(l < -2||l+w>plot.clientWidth+8||t < -3||t+h>plot.clientHeight+4) continue;
        if(boxes.some(([x,y,bw,bh])=>l<x+bw+2&&l+w+2>x&&t<y+bh+2&&t+h+2>y))continue;
        label.style.left="calc(50% + "+dx+"px)";
        label.style.top="calc(50% + "+dy+"px)";
        boxes.push([l,t,w,h]);
        return;
      }
      label.style.left="50%";
      label.style.top="100%";
    });
  }
  new ResizeObserver(placeLabels).observe(plot);
  function drawTable(){
    const body=table.tBodies[0];
    body.replaceChildren();
    rows.forEach((r,i)=>{
      const row=body.insertRow();
      row.dataset.series=r===a?"a":r===b?"b":"";
      const button=action(r.method,"",()=>pick(i));
      button.id="row-"+i;
      button.setAttribute("aria-label","Select "+name(r));
      pressed(button,r===a);
      const th=el("th");
      th.scope="row";
      th.append(button);
      row.append(th);
      row.insertCell().textContent=r.setting;
      for(const m of metrics){
        const value=row.insertCell();
        value.dataset.label=m.name;
        value.textContent=formatValue(r,m);
      }
    });
    $("measurementCount").textContent=rows.length+" settings · Select a method to set A";
  }
  return ()=>{
    const source=sources.includes(state.get("source"))?state.get("source"):sources[0];
    sources.forEach((id,i)=>pressed($("sources").children[i],id===source));
    rows=benchmarks.filter(r=>r.source_id===source);
    metric=metrics.slice(0,3).find(m=>m.key===state.get("metric"))||metrics[2];
    axis.value=metric.key;
    // Default to a pair from the same paper, ordered as in Table VII.
    const setting=(key,fallback)=>{
      const raw=state.get(key);
      return raw!==null && /^\d+$/.test(raw.trim()) && rows[Number(raw)] || rows[fallback];
    };
    a=setting("a",rows.length-1);
    b=setting("b",rows.length-2);
    if(a===b) b=rows.find(r=>r!==a);
    comparison();
    drawChart();
    drawTable();
    paperLink($("sourcePaper"),source,"Measurement source · ");
  };
}
