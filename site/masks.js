"use strict";

// Figure 5 schematics. Values encode skipped, primary, structural and auxiliary pairs.
const patterns = [
  ["window", "Sliding window", "2004.05150", "Window radius", 1, 8, 3,
    "Each query keeps nearby keys on both sides. The neighborhood gets smaller at the sequence boundaries."],
  ["causal", "Causal local window", "1904.10509", "Lookback", 1, 12, 5,
    "A query sees itself and a fixed number of earlier keys. Future keys are excluded from the sparsity denominator."],
  ["block", "Block diagonal", "2103.14030", "Block width", 2, 12, 4,
    "Tokens inside one block share all their keys. Compare the tile count for aligned and misaligned block widths."],
  ["stride", "Strided", "2004.05150", "Stride", 2, 12, 8,
    "A narrow local band is joined by regularly spaced diagonals. A larger stride makes these distant links less frequent."],
  ["global", "Global + local", "2004.05150", "Global tokens", 1, 6, 2,
    "The first tokens connect to every query and key. Other tokens use a local window and these global connections."],
  ["random", "Local + random + global", "2007.14062", "Random links per row", 1, 6, 2,
    "Two global tokens and a local window provide a fixed backbone. Each row also samples distant keys using a fixed seed."],
  ["axial", "Axial", "2412.20404", "Tokens per frame", 2, 8, 4,
    "Read the sequence as frames. The mask combines within-frame attention with connections at matching positions across frames."],
  ["radial", "Radial", "2506.19852", "Spatial radius", 1, 7, 3,
    "Each frame has eight positions. The spatial radius halves with each frame of separation, leaving thin bands for distant frames."],
  ["cluster", "Clustered Top-k", "2608.26965", "Key clusters per query cluster", 1, 4, 2,
    "Queries and keys are grouped into four-token clusters. Each query cluster keeps the highest-scoring key clusters in a synthetic affinity matrix."],
  ["hilbert", "Hilbert-reorder + local", "2509.26538", "Spatial radius", 1, 4, 1,
    "Order a 2D grid along a Hilbert curve. Blue pairs are spatial neighbors. Orange pairs are additional neighbors along the curve."],
  ["slash", "Column + slash", "2407.02490", "Shared columns", 1, 6, 3,
    "All queries attend to the same selected columns. Diagonal stripes connect keys at regular offsets from each query."],
  ["topk", "Block Top-k", "2505.13389", "Extra blocks per row", 1, 3, 2,
    "Keep each diagonal block and the highest-scoring other blocks. This example uses four-token blocks and synthetic scores."],
  ["threshold", "Threshold", "2607.24027", "Score threshold", 1, 9, 5,
    "Keep pairs whose synthetic scores reach the cutoff. The number of surviving keys can differ from one query to the next."],
  ["hash", "Hash / bucket", "2001.04451", "Hash buckets", 2, 12, 8,
    "A fixed synthetic hash assigns each token to a bucket. Tokens in the same bucket can attend to each other."]
].map(([id,name,source,control,min,max,value,description])=>({
  id,name,source:"arxiv:"+source,control,min,max,value,description
}));

// Fixed pseudo-random scores keep comparisons reproducible as controls change.
function maskScore(q,k) {
  const x=Math.sin(12.9898*(q+1)+78.233*(k+1))*43758.5453;
  return x-Math.floor(x);
}

const hilbertSide = n => n===16 ? 4 : 8;
function maxLevel(pattern,n){
  // The longest grid dimension bounds the Chebyshev distance.
  return pattern.id==="hilbert" ? Math.min(pattern.max,hilbertSide(n)-1) : pattern.max;
}

function hilbertPoint(index,side){
  let x=0,y=0;
  for(let s=1;s<side;s*=2){
    const rx=(index>>1)&1, ry=(index^rx)&1;
    if(!ry){
      if(rx){x=s-1-x; y=s-1-y;}
      [x,y]=[y,x];
    }
    x+=s*rx; y+=s*ry;
    index>>=2;
  }
  return [x,y];
}

function buildMask(id,n,level,tile) {
  const cells=new Uint8Array(n*n);
  const side=hilbertSide(n);
  const coords=id==="hilbert" ? Array.from({length:side*side},(_,i)=>hilbertPoint(i,side))
    .filter(([,y])=>y<n/side) : [];
  const bucket=i=>Math.floor(maskScore(i,11)*level);
  const block=i=>Math.floor(i/4);
  const frame=i=>Math.floor(i/8);
  const tilesPerSide=n/tile, touched=new Set();
  let kept=0,emptyRows=0;
  for(let q=0;q<n;q++){
    const before=kept;
    const choose=(size,eligible,score)=>new Set(Array.from({length:size},(_,k)=>k)
      .filter(eligible).sort((a,b)=>score(b)-score(a)).slice(0,level));
    let selected;
    if(id==="random" && q>=2) selected=choose(n,k=>k>=2&&Math.abs(q-k)>2,k=>maskScore(q,k));
    if(id==="cluster") selected=choose(n/4,()=>true,k=>maskScore(block(q),k));
    if(id==="topk") selected=choose(n/4,k=>block(q)!==k,k=>maskScore(block(q),k));
    for(let k=0;k<n;k++){
      const d=Math.abs(q-k);
      let kind=0;
      switch(id){
        case "window": kind=+(d<=level); break;
        case "causal": kind=+(k<=q && d<=level); break;
        case "block": kind=+(Math.floor(q/level)===Math.floor(k/level)); break;
        case "stride": kind=+(d<=2 || d%level===0); break;
        case "global": kind=Math.min(q,k)<level ? 2 : +(d<=2); break;
        case "random": kind=Math.min(q,k)<2 ? 2 : d<=2 ? 1 : selected.has(k)?3:0; break;
        case "axial": kind=q%level===k%level ? 2 : +(Math.floor(q/level)===Math.floor(k/level)); break;
        case "radial": {
          const gap=Math.abs(frame(q)-frame(k));
          if(Math.abs(q%8-k%8)<=level/(2**gap)) kind=gap?3:1;
          break;
        }
        case "cluster": kind=+selected.has(block(k)); break;
        case "hilbert": {
          const [x,y]=coords[q], [u,v]=coords[k];
          kind=Math.max(Math.abs(x-u),Math.abs(y-v))<=level ? 1 : d<=level*2?3:0;
          break;
        }
        case "slash": kind=Math.floor((k+1)*level/n)>Math.floor(k*level/n) ? 2 : +(d%8===0); break;
        case "topk": kind=block(q)===block(k)?2:+selected.has(block(k)); break;
        case "threshold": kind=+(.5+.25*Math.cos((q-k)*.34)+.2*Math.sin(k*.42)+.05*Math.cos(q*.9)>=level/10); break;
        case "hash": kind=+(bucket(q)===bucket(k)); break;
        default: throw new Error("Unknown pattern: "+id);
      }
      if(kind){
        cells[q*n+k]=kind;
        kept++;
        touched.add(Math.floor(q/tile)*tilesPerSide+Math.floor(k/tile));
      }
    }
    if(kept===before) emptyRows++;
  }
  const possible=id==="causal"?n*(n+1)/2:n*n;
  return {cells,kept,possible,touched,tilesPerSide,emptyRows};
}
