// Pure quiz logic (testable in Node)
function shuffle(a,r=Math.random){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function prep(q,r){const idx=shuffle(q.o.map((_,i)=>i),r);return{...q,o:idx.map(i=>q.o[i]),c:q.c.map(c=>idx.indexOf(c)).sort()}}
function buildExam(qb,topics,n,r=Math.random){// weighted by topic mid-weight
 const tot=topics.reduce((s,t)=>s+(t.lo+t.hi)/2,0);let picked=[];
 topics.forEach(t=>{const want=Math.round(n*((t.lo+t.hi)/2)/tot);picked=picked.concat(shuffle(qb.filter(q=>q.t===t.k),r).slice(0,want))});
 const rest=shuffle(qb.filter(q=>!picked.includes(q)),r);while(picked.length<n&&rest.length)picked.push(rest.pop());
 return shuffle(picked.slice(0,n),r).map(q=>prep(q,r))}
function isRight(q,ans){ans=(ans||[]).slice().sort();return ans.length===q.c.length&&ans.every((v,i)=>v===q.c[i])}
function score(qs,answers,pass=76){const per={};let ok=0;qs.forEach((q,i)=>{per[q.t]=per[q.t]||{ok:0,n:0};per[q.t].n++;if(isRight(q,answers[i])){ok++;per[q.t].ok++}});const pct=qs.length?Math.round(ok*100/qs.length):0;return{ok,n:qs.length,pct,pass:pct>=pass,per}}
function pickSim(hx,topics,n=7,r=Math.random){const w=t=>(t.lo+t.hi)/2;const order=topics.slice().sort((a,b)=>w(b)-w(a));const tot=topics.reduce((s,t)=>s+w(t),0);let out=[];
 order.forEach(t=>{const k=Math.max(t.hi>=20?1:0,Math.round(n*w(t)/tot));out=out.concat(shuffle(hx.filter(h=>h.t===t.k),r).slice(0,k))});
 out=out.slice(0,n);const rest=shuffle(hx.filter(h=>!out.includes(h)),r);while(out.length<n&&rest.length)out.push(rest.pop());return out}
function simScore(tasks,checked){let tot=0,ok=0;tasks.forEach(h=>{tot+=h.ver.length;ok+=h.ver.filter((_,i)=>checked[h.id+"_"+i]).length});const pct=tot?Math.round(ok*100/tot):0;return{ok,tot,pct,pass:pct>=76}}
if(typeof module!=="undefined")module.exports={shuffle,prep,buildExam,isRight,score,pickSim,simScore};
