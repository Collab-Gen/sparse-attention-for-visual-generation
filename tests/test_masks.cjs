// Run with node tests/test_masks.cjs, or via unittest discovery.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const code = fs.readFileSync("site/masks.js", "utf8");
const {patterns, buildMask, maxLevel} = vm.runInNewContext(code + "\n({patterns,buildMask,maxLevel})");
const catalog = new Set(require("../data/papers.json").map(p=>p.id));
assert.equal(patterns.length,14);
assert.equal(new Set(patterns.map(p=>p.id)).size,14);
for(const p of patterns){
  assert.ok(catalog.has(p.source),p.name);
  for(const n of [16,32,64]){
    const limit=maxLevel(p,n);
    assert.equal(limit,p.id==="hilbert" && n===16 ? 3 : p.max);
    for(let level=p.min;level<=p.max;level++){
      const baseline=buildMask(p.id,n,level,4);
      if(p.id==="hilbert" && level>p.min && level<=limit){
        assert.ok(baseline.kept>buildMask(p.id,n,level-1,4).kept);
      }
      assert.equal(baseline.cells.length,n*n);
      assert.equal(baseline.possible,p.id==="causal"?n*(n+1)/2:n*n);
      assert.ok(baseline.kept>0 && baseline.kept<=baseline.possible);
      for(const tile of [2,4,8]){
        const mask=buildMask(p.id,n,level,tile);
        assert.deepEqual(mask.cells,baseline.cells);
        const touched=new Set(), activeRows=new Set();
        let kept=0;
        for(let i=0;i<mask.cells.length;i++){
          if(!mask.cells[i]) continue;
          const q=Math.floor(i/n), k=i%n;
          assert.ok(mask.cells[i]<=3);
          if(p.id==="causal") assert.ok(k<=q);
          activeRows.add(q);
          touched.add([Math.floor(q/tile),Math.floor(k/tile)].join(","));
          kept++;
        }
        assert.equal(kept,mask.kept);
        assert.equal(mask.emptyRows,n-activeRows.size);
        if(p.id!=="threshold") assert.equal(mask.emptyRows,0);
        assert.equal(touched.size,mask.touched.size);
      }
    }
  }
}
assert.equal(buildMask("window",32,3,4).kept,212);
assert.equal(buildMask("causal",16,1,4).kept,31);
assert.equal(buildMask("block",32,4,4).touched.size,8);
assert.equal(buildMask("global",32,2,4).cells[31],2);
assert.equal(buildMask("random",32,2,4).cells.filter(v=>v===3).length,60);
assert.equal(buildMask("cluster",32,2,4).touched.size,16);
assert.equal(buildMask("topk",32,2,4).touched.size,24);
assert.ok(buildMask("threshold",32,2,4).kept>buildMask("threshold",32,8,4).kept);
const sparse=buildMask("threshold",32,9,4);
assert.equal(sparse.emptyRows,20);
assert.equal(sparse.kept,37);
assert.equal(buildMask("threshold",32,5,4).emptyRows,0);
