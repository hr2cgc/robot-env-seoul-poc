const SOURCE_HTML='<!DOCTYPE html>\n'+document.documentElement.outerHTML;
/* ============ core ============ */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SEGS=[],BYID={};
let DS={kind:'demo',name:'서울 중구·종로구 일대(가상)',notes:D.notes,segs:D.segs,scen:D.scen};
function setSegs(a){SEGS.length=0;a.forEach(s=>SEGS.push(s));Object.keys(BYID).forEach(k=>delete BYID[k]);SEGS.forEach(s=>BYID[s.id]=s)}
setSegs(D.segs);
const ST={ok:'충족',bad:'제약',unk:'확인 불가'};
const PRESETS={
  snow:{name:'제설',w:1.2,s:5,d:2.0,why:'눈·결빙 노면과 적설 시 유효 폭 감소를 고려한 보수적 가정'},
  patrol:{name:'순찰',w:1.0,s:6,d:2.0,why:'소형 차체 기반, 상대적으로 좁은 보도·완만한 경사 대응 가정'},
  clean:{name:'청소',w:1.4,s:4,d:2.0,why:'브러시·수거함 하중을 고려한 넓은 폭, 낮은 경사 가정'}
};
const SCEN=[
  {key:'width',name:'보도 폭 +0.3m 확장',short:'보도 폭 확장',unit:'m',desc:'폭이 기준에 못 미치는 구간에서 지장물 이설·노상 시설 정리로 유효 폭을 0.3m 늘렸다고 가정합니다.',check:'확장 가능 여부는 도로 구조·점용 현황 등 현장 확인이 필요합니다.',item:'w'},
  {key:'step',name:'단차 정비',short:'단차 정비',desc:'단차가 기준을 넘거나 미확인인 구간을 정비해 단차를 ‘기준 − 0.5cm’ 계획값으로 둡니다. 이미 그보다 낮은 값은 그대로 둡니다.',check:'미확인 단차에 계획값을 넣은 결과는 실제 확인값이 아니며, 화면에 ‘계획값’으로 표시됩니다. 정비 전 현장 실측이 필요합니다.',item:'d'},
  {key:'slope',name:'경사 완화',short:'경사 완화',desc:'경사가 기준을 넘는 구간을 정비해 종단경사를 ‘기준 − 0.5%p’ 계획값으로 낮춘다고 가정합니다. 기존 값보다 나빠지지 않습니다.',check:'완화 공법·공사 가능 여부는 별도 검토가 필요합니다.',item:'s'},
  {key:'obstacle',name:'장애물 정리',short:'장애물 정리',desc:'장애물이 있는 구간의 볼라드·적치물 등을 정리해 장애물이 없는 상태로 가정합니다.',check:'동절기 임시 적치물은 시기별로 달라 현장 점검을 병행해야 합니다.',item:'o'}
];
const S={preset:'snow',w:1.2,s:5,d:2.0,filter:'all',sel:'B-07',sort:'id',
  scen:{width:false,step:false,slope:false,obstacle:false,pick:false},fixIds:[],mgrF:'all',scTab:'cmp',cmp:['A-01','B-07','C-12'],
  survey:{},memos:{},extraHist:{},reports:[],cart:[],theme:'dark',size:'base',simError:false,layers:{ok:true,bad:true,unk:true,flow:false},view:'map',base:'basic',pitch:0,spaceTypes:{sidewalk:true,plaza:true,park:true,trail:false},dataMode:'real',_loadTok:0,areaKey:'fav:cgc',vkey:'',saved:null,page:null};
try{const t=localStorage.getItem('tb-theme'),z=localStorage.getItem('tb-size');if(t)S.theme=t;if(z)S.size=z}catch(e){}
const crit=()=>({w:S.w,s:S.s,d:S.d});
const activeMods=(m=S.scen)=>Object.keys(m).filter(k=>m[k]&&(k!=='pick'||(S.fixIds&&S.fixIds.length)));
function setTargets(){}
function scenTargets(key,c=crit()){return SEGS.filter(s=>{const v=effVals(s,[],c);
  return key==='width'?(v.w!=null&&v.w<c.w-1e-9):key==='step'?(v.d==null||v.d>c.d+1e-9):key==='slope'?(v.s!=null&&v.s>c.s+1e-9):v.o==='있음'}).map(s=>s.id)}
SCEN.forEach(x=>Object.defineProperty(x,'targets',{get(){return scenTargets(x.key)},configurable:true}));
D.segs.forEach(s=>{s.src={};['w','s','d','o'].forEach(k=>s.src[k]=s[k]==null?null:'demo')});
const TRK={field:4,vfield:4,obs:3,est:2,plan:1,demo:0};
const SRCL={field:'현장 실측',vfield:'가상 실측',obs:'확보',est:'추정',plan:'계획값',demo:'샘플'};
function effVals(seg,mods=[],c=crit()){
  const sv=S.survey[seg.id]||{},vs=(S.dataMode==='demo'&&typeof TB!=='undefined'&&TB.vs[seg.id])||{},src={},v={p:seg.p},E=1e-9;
  ['w','s','d','o'].forEach(k=>{if(sv[k]!==undefined&&sv[k]!==null){v[k]=sv[k];src[k]='field'}else if(vs[k]!=null){v[k]=vs[k];src[k]='vfield'}else{v[k]=seg[k]??null;src[k]=v[k]==null?null:((seg.src&&seg.src[k])||'demo')}});
  if(mods.includes('width')&&v.w!=null&&v.w<c.w-E){v.w=Math.round((v.w+0.3)*10)/10;src.w='plan'}
  if(mods.includes('step')){const t=Math.max(0,Math.round((c.d-0.5)*10)/10);if(v.d==null){v.d=t;src.d='plan'}else if(v.d>c.d+E){v.d=Math.min(v.d,t);src.d='plan'}}
  if(mods.includes('slope')&&v.s!=null&&v.s>c.s+E){v.s=Math.min(v.s,Math.max(0,Math.round((c.s-0.5)*10)/10));src.s='plan'}
  if(mods.includes('obstacle')&&v.o==='있음'){v.o='없음';src.o='plan'}
  if(mods.includes('pick')&&S.fixIds&&S.fixIds.includes(seg.id)){if(v.w!=null&&v.w<c.w-E){v.w=c.w;src.w='plan'}if(v.s!=null&&v.s>c.s+E){v.s=c.s;src.s='plan'}if(v.d!=null&&v.d>c.d+E){v.d=c.d;src.d='plan'}if(v.o==='있음'){v.o='없음';src.o='plan'}}
  v.src=src;return v;
}
function judge(seg,c=crit(),mods=[]){
  const v=effVals(seg,mods,c),fails=[],unks=[],E=1e-9;
  if(v.w==null)unks.push('w');else if(v.w<c.w-E)fails.push({k:'w',diff:Math.round((v.w-c.w)*10)/10});
  if(v.s==null)unks.push('s');else if(v.s>c.s+E)fails.push({k:'s',diff:Math.round((v.s-c.s)*10)/10});
  if(v.d==null)unks.push('d');else if(v.d>c.d+E)fails.push({k:'d',diff:Math.round((v.d-c.d)*10)/10});
  if(v.o==null)unks.push('o');else if(v.o!=='없음')fails.push({k:'o'});
  const st=fails.length?'bad':unks.length?'unk':'ok';
  const near=(v.w!=null&&Math.abs(v.w-c.w)<=0.1+E)||(v.s!=null&&Math.abs(v.s-c.s)<=0.3+E&&st==='bad');
  let trust=null;['w','s','d','o'].forEach(k=>{const x=v.src[k];if(x&&(trust==null||TRK[x]<TRK[trust]))trust=x});
  return {id:seg.id,seg,st,fails,unks,near,v,trust,plan:Object.values(v.src).includes('plan')};
}
const KN={w:'폭',s:'경사',d:'단차',o:'장애물'};
function josa(w,pair){const ch=String(w).trim().slice(-1),code=ch.charCodeAt(0);let jong;
  if(code>=0xAC00&&code<=0xD7A3)jong=(code-0xAC00)%28!==0;else jong=/[013678lmnLMN]$/.test(ch);
  const [a,b]=pair.split('/');return w+(jong?a:b)}
function reason(r,c=crit()){
  if(r.st==='ok')return r.near?`기준 근접 · 폭 ${r.v.w.toFixed(1)}m`:`충족 · 폭 ${r.v.w.toFixed(1)}m`;
  if(r.st==='bad'){const a=r.fails.map(f=>f.k==='w'?`폭 −${Math.abs(f.diff).toFixed(1)}m`:f.k==='s'?`경사 +${f.diff.toFixed(1)}%p 초과`:f.k==='d'?`단차 +${f.diff.toFixed(1)}cm 초과`:'장애물 있음');
    return a.join(' · ')+(r.near?' · 기준 근접':'')}
  return r.unks.length>=4?'전부 확인 불가':r.unks.map(k=>KN[k]).join('·')+' 확인 불가';
}
const MEMO=new Map();function memoKey(tag,c,mods){return tag+'|'+JSON.stringify(c)+'|'+JSON.stringify(mods)+'|'+JSON.stringify(S.survey)+'|'+SEGS.length+'|'+(SEGS[0]&&SEGS[0].id)+'|'+(SEGS[SEGS.length-1]&&SEGS[SEGS.length-1].id)+'|'+S.dataMode+(S.dataMode==='demo'&&typeof TB!=='undefined'?JSON.stringify(TB.vs):'')+'|'+S.minLen+'|'+(mods.includes('pick')?(S.fixIds||[]).join(','):'')}
function memo(tag,c,mods,fn){const k=memoKey(tag,c,mods);if(MEMO.has(k))return MEMO.get(k);const v=fn();MEMO.set(k,v);if(MEMO.size>12)MEMO.delete(MEMO.keys().next().value);return v}
function compute(c=crit(),mods=[]){return memo('c',c,mods,()=>compute0(c,mods))}
function compute0(c,mods){
  const res={};SEGS.forEach(s=>res[s.id]=judge(s,c,mods));
  const cnt={ok:0,bad:0,unk:0},rs={w:0,s:0,d:0,o:0};let km=0;const okIds=[];
  SEGS.forEach(s=>{const r=res[s.id];cnt[r.st]++;if(r.st==='ok'){km+=s.len;okIds.push(s.id)}
    if(r.st==='bad')r.fails.forEach(f=>rs[f.k]++)});
  const cs=components(okIds);
  return {res,cnt,rs,km,comps:cs.length,largest:cs.length?Math.max(...cs.map(x=>x.len)):0,cs,okIds};
}
function components(ids){
  const par={};const f=x=>{while((par[x]??=x)!==x){par[x]=par[par[x]];x=par[x]}return x};
  ids.forEach(i=>{const s=BYID[i],a=f(s.a.join(',')),b=f(s.b.join(','));if(a!==b)par[a]=b});
  const g={};ids.forEach(i=>{const k=f(BYID[i].a.join(','));(g[k]??={len:0,ids:[]});g[k].len+=BYID[i].len;g[k].ids.push(i)});
  return Object.values(g);
}
const kmf=m=>(m/1000).toFixed(1);
function neighbors(seg){
  const ends=[seg.a.join(','),seg.b.join(',')];
  return SEGS.filter(o=>o.id!==seg.id&&(ends.includes(o.a.join(','))||ends.includes(o.b.join(','))));
}

/* ---- ui helpers ---- */
const tag=(st,lg)=>`<span class="tag ${st} ${lg?'lg':''}" title="${typeof HELP!=='undefined'?HELP[st]:''}">${ST[st]}</span>`;
const gl=st=>`<span class="gl ${st==='ok'?'':st}"></span>`;
const nearTag=r=>r&&r.near?'<span class="near">기준 근접</span>':'';
let toastT;function toast(msg){if(document.body.classList.contains('brief'))return;const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),3200)}
function modal(html,after){const m=$('#modal');m.innerHTML=`<div class="dlg">${html}</div>`;m.classList.add('on');if(after)after();m.onclick=e=>{if(e.target===m)closeModal()}}
function closeModal(){$('#modal').classList.remove('on');$('#modal').innerHTML=''}
function applyTheme(){if(typeof applyBase==='function')setTimeout(()=>{try{applyBase(curBase()==='gray')}catch(e){}},0);document.body.dataset.theme=S.theme;document.documentElement.dataset.theme=S.theme;document.documentElement.dataset.size=S.size;
  try{localStorage.setItem('tb-theme',S.theme);localStorage.setItem('tb-size',S.size)}catch(e){}}
function fit(){/* 화면을 꽉 채움: 기준 폭 1920(최소 높이 900) 비율로 축소·확대하고 남는 높이/폭은 레이아웃이 늘어나 채운다 */const s=Math.min(innerWidth/1920,innerHeight/900);const f=$('#fit');f.style.width=(innerWidth/s)+'px';f.style.height=(innerHeight/s)+'px';f.style.transform=`scale(${s})`;f.style.left='0px';f.style.top='0px';if(typeof LM!=='undefined'&&LM)LM.resize()}
const fmtV=(v,u,dec=1)=>v==null?'<span style="color:var(--unk)">미확인</span>':`${(+v).toFixed(dec)}<small style="font-size:.7em;color:var(--muted);margin-left:2px">${u}</small>`;
const today=(d=>d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0'))(new Date());
let BASE=null;
const KIND={sidewalk:'보도',plaza:'보행자 도로·광장',park:'공원·산책로',trail:'등산로·비포장',steps:'계단·육교',indoor:'실내·지하'};
let EXCL=[];
function pip(p,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[0]>p[0])!==(b[0]>p[0])&&p[1]<(b[1]-a[1])*(p[0]-a[0])/(b[0]-a[0])+a[1])c=!c}return c}
const inScope=s=>{const sc=S.scope;if(!sc)return true;if(sc.poly)return pip(s.geo[Math.floor(s.geo.length/2)],sc.poly);if(sc.corr)return corrHit(s,sc.corr);if(sc.gu)return s.gu===sc.gu;if(sc.bbox){const m=s.geo[Math.floor(s.geo.length/2)],b=sc.bbox;return m[0]>=b[0]&&m[0]<=b[2]&&m[1]>=b[1]&&m[1]<=b[3]}return true};
const isTarget=s=>{const k=s.kind||'sidewalk';return k!=='steps'&&k!=='indoor'&&S.spaceTypes[k]!==false&&inScope(s)};
function applySpace(){const all=DS.segs;setSegs(all.filter(isTarget));EXCL=all.filter(s=>!isTarget(s)&&inScope(s));S.fixIds=(S.fixIds||[]).filter(i=>BYID[i]);if(!S.fixIds.length)S.scen.pick=false}
const scopeName=()=>DS.key!=='seoul:all'?DS.name:!S.scope?'서울특별시 전체':S.scope.gu?S.scope.gu:(S.scope.n||'지도 범위');
S.surveyBy={};try{S.surveyBy=JSON.parse(localStorage.getItem('tb-surveyBy')||'{}')}catch(e){}
const dsKey=ds=>ds?(ds.kind==='demo'?'demo':(ds.key||'x')):null;
function persistSurvey(){if(DS)S.surveyBy[dsKey(DS)]={survey:S.survey,memos:S.memos,hist:S.extraHist};try{localStorage.setItem('tb-surveyBy',JSON.stringify(S.surveyBy))}catch(e){}}
function applyMode(ds){if(ds.kind!=='real')return;ds.segs.forEach(s=>{s.src={};['w','s','d','o'].forEach(k=>{const r=s.rv?s.rv[k]:null;
  if(r!=null){s[k]=r;s.src[k]=s.rsrc[k]}else{s[k]=null;s.src[k]=null}})})}
function useDataset(ds){const nw=DS!==ds;if(DS&&nw){persistSurvey();S.scope=null}DS=ds;applyMode(ds);if(nw)S.minLen=ds.kind==='demo'?3000:800;S.site=null;applySpace();
  const sb=S.surveyBy[dsKey(ds)]||{};S.survey=sb.survey||{};S.extraHist=sb.hist||{};S.memos=sb.memos||{};BASE=compute({w:1.2,s:5,d:2.0},[]);S.cart=[];const b=SEGS.find(s=>BASE.res[s.id].st==='bad')||SEGS[0];S.sel=b?b.id:null}

/* provenance helpers */
const pv=src=>`<span class="pv p-${src||'none'}">${src?SRCL[src]:'미확인'}</span>`;
function srcDesc(seg,k,src){
  if(src==='field')return '현장 실측 입력값';
  if(src==='vfield')return '시연 모드에서 넣은 가상 실측값 — 실제 현장조사 결과가 아님';
  if(src==='obs')return seg.role==='seoul'?'업로드 파일의 속성값':(k==='w'?'OpenStreetMap 폭 태그 — 지장물을 뺀 유효 폭은 현장 확인 필요':'OpenStreetMap 태그 값');
  if(src==='est')return '고도 API(약 90m 격자)로 계산한 구간 평균 경사 추정값 — 구간 안의 최대 종단경사는 실측 필요';
  if(src==='plan')return '개선 시나리오 계획값 — 실제 확인값 아님';
  if(src==='demo')return '데모용 샘플 데이터 — 실제 구축 시 확보 데이터·현장 실측으로 대체';
  return '미확인 — 현장조사 또는 자료 확보 필요';}
function noteOf(seg){const r=judge(seg),a=[];if(seg.kind&&seg.kind!=='sidewalk')a.push('공간 유형: '+KIND[seg.kind]);
  if(seg.road)a.push('도로에 딸린 보도로, 지도에는 차도 중심선 위치로 근사해 표시');
  if(DS.kind==='demo'&&D.notes&&D.notes[seg.id]&&D.notes[seg.id]!=='특이사항 없음')a.push('[가상 서사] '+D.notes[seg.id]);
  r.fails.forEach(f=>a.push(`${KN[f.k]} ${f.k==='w'?'기준 미달':f.k==='o'?'있음':'기준 초과'} — 원인은 현장 확인 필요${r.v.src[f.k]==='demo'?' (샘플 데이터 기준)':''}`));
  r.unks.forEach(k=>a.push(`${KN[k]} 미확인 — 현장조사 필요`));
  return a.length?a.join(' · '):'특이사항 없음'}
function trustMix(ids,res){const m={real:0,est:0,demo:0};ids.forEach(i=>{const t=res[i].trust,l=BYID[i].len;if(t==='field'||t==='obs')m.real+=l;else if(t==='est')m.est+=l;else m.demo+=l});return m}
function modeLabel(){if(DS.kind==='demo')return ['시연 모드','가상 개념도 · 모든 속성이 가상값'];
  if(S.dataMode==='real')return ['공개데이터 분석','공개데이터만 사용 · 공개데이터가 없는 항목은 결측(확인 불가)'];
  return ['시연 모드(가상 실측)','공개데이터 + 현장 확인 대상에 넣은 가상 실측값 · 실제 조사값이 아니므로 판단 근거로 쓰면 안 됨']}
function setDataMode(m){if(S.dataMode===m)return;S.dataMode=m;applyMode(DS);MEMO.clear();if(typeof BASE!=='undefined'&&DS.key==='seoul:all')try{BASE=compute({w:1.2,s:5,d:2.0},[])}catch(e){}}
function pubStats(c,minLen){const m=S.dataMode,k=S.minLen;S.minLen=minLen??S.minLen;S.dataMode='real';applyMode(DS);MEMO.clear();const r=compute(c,[]),l=siteList(c,[]);const o={cnt:{...r.cnt},km:r.km,go:l.sites.filter(x=>x.status==='go').length,cond:l.sites.filter(x=>x.status!=='go').length};S.dataMode=m;applyMode(DS);MEMO.clear();S.minLen=k;return o}

/* ---- 관리 유형(공간 유형 기준 추정) : 실제 관리기관은 확인 필요 ---- */
const MGR={road:['도로 부속 보도','도로관리청(서울시 또는 자치구) · 도로 등급·폭에 따라 다름, 확인 필요'],walk:['보행자 전용 통로','도로관리청 또는 시설 관리자 · 확인 필요'],park:['공원·산책로','공원 관리기관(서울시 또는 자치구) · 확인 필요'],plaza:['광장·보행자 도로','광장·시설 관리기관 · 확인 필요']};
function mgrKey(s){const k=s.kind||'sidewalk';if(k==='park'||k==='trail')return 'park';if(k==='plaza')return 'plaza';return s.road?'road':'walk'}
const mgrName=s=>MGR[mgrKey(s)][0],mgrNote=s=>MGR[mgrKey(s)][1];
/* ---- 값 근거 분류: 확인(실측·공개자료) / 확인 필요(추정·샘플·결측) / 데이터 검증(이상값) ---- */
const ANOM_S=20;
function itemCls(r,k){const x=r.v.src[k];if(x==null)return 'miss';if(x==='est'&&k==='s'&&r.v.s>ANOM_S)return 'anom';return x}
const ICL={field:'현장 실측',vfield:'가상 실측(시연)',obs:'공개 자료',est:'추정',demo:'샘플',miss:'결측',anom:'이상값',plan:'계획값'};
const CONF_C=['field','obs','vfield'];
function checkItems(r){return ['w','s','d','o'].map(k=>[k,itemCls(r,k)]).filter(([k,c])=>!CONF_C.includes(c)&&c!=='plan')}
const fmtL=m=>m<1000?fmtN(Math.round(m))+'m':(m/1000).toFixed(m<10000?2:1).replace(/0$/,'')+'km';
/* ---- 정비 검토 목록: 제약 구간을 근거에 따라 3분류, 정비 시 잠재 연결망(충족+미확인) 증가분으로 정렬 ---- */
const PGRP={conf:['확인된 제약','공개 자료·현장 실측(시연 모드에서는 가상 실측 포함)으로 기준 미달이 확인된 구간'],check:['현장 확인 필요','샘플·추정값으로만 제약 판정 — 실제 정비 필요 여부 미확인'],verify:['데이터 검증 대상','비정상 추정값(경사 20% 초과 추정 등)이 있어 정비 권고에서 제외']};
function priorityList(c=crit()){return memo('p',c,[],()=>{
  const cur=compute(c,[]),res=cur.res,nb=SEGS.filter(s=>res[s.id].st!=='bad').map(s=>s.id);
  const cs=components(nb),node={};cs.forEach((g,i)=>g.ids.forEach(id=>{const s=BYID[id];[s.a.join(','),s.b.join(',')].forEach(k=>{node[k]=i})}));
  const out=[];SEGS.forEach(s=>{const r=res[s.id];if(r.st!=='bad')return;const ad=new Set();[s.a.join(','),s.b.join(',')].forEach(k=>{if(node[k]!=null)ad.add(node[k])});
    const lens=[...ad].map(i=>cs[i].len),merged=s.len+lens.reduce((a,b)=>a+b,0),gain=merged-(lens.length?Math.max(...lens):0);
    const fc=r.fails.map(f=>itemCls(r,f.k));const grp=fc.includes('anom')?'verify':fc.some(x=>CONF_C.includes(x))?'conf':'check';
    const est=fc.includes('est'),demo=fc.includes('demo'),real=fc.every(x=>CONF_C.includes(x));
    out.push({s,r,merged,gain,links:ad.size,est,demo,real,grp,fc})});
  out.sort((a,b)=>b.gain-a.gain||a.r.fails.length-b.r.fails.length||b.s.len-a.s.len);
  const n={conf:0,check:0,verify:0};out.forEach(x=>{x.rank=x.grp==='verify'?null:++n[x.grp]});return out})}
const FIXN={w:'유효 폭 확보(가로시설물·지장물 이설 등)',s:'경사 완화',d:'단차 정비',o:'장애물·적치물 정리'};

function modName(k,short){if(k==='pick')return short?'선택 구간 정비':'우선순위 선택 구간 정비';const x=SCEN.find(y=>y.key===k);return x?(short?x.short:x.name):k}

const itTxt=it=>it.map(([k,c])=>`${KN[k]}(${ICL[c]})`).join(' · ');
