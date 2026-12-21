/* ============ segment detail / compare / scenarios ============ */
function shell(crumbs,title,sub,right,body){
  return `<div class="pg"><div class="pg-h"><div>${true?'':`<div class="crumb">${crumbs.map((c,i)=>c[1]?`<a data-go="${c[1]}">${c[0]}</a>`:`<span>${c[0]}</span>`).join('<span>›</span>')}</div>`}<h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div><div style="display:flex;gap:10px">${right||''}</div></div><div class="pg-b">${body}</div></div>`}
function fixLines(r,c){const L=[];r.fails.forEach(f=>{
  if(f.k==='w')L.push(`유효 폭을 ${c.w.toFixed(1)}m 이상으로 (현재 ${r.v.w.toFixed(1)}m, ${Math.abs(f.diff).toFixed(1)}m 부족)`);
  if(f.k==='s')L.push(`경사를 ${c.s.toFixed(1)}% 이하로 (현재 ${r.v.s.toFixed(1)}%, ${f.diff.toFixed(1)}%p 초과)`);
  if(f.k==='d')L.push(`단차를 ${c.d.toFixed(1)}cm 이하로 (현재 ${r.v.d.toFixed(1)}cm, ${f.diff.toFixed(1)}cm 초과)`);
  if(f.k==='o')L.push('통행을 막는 장애물 정리')});
  r.unks.forEach(k=>L.push(`${KN[k]} 현장 실측·확인`));return L}
const SRCDEF={w:['공개 데이터','보도통계자료의 설계 폭 · 지장물을 뺀 유효 폭은 현장 확인 필요','pub'],s:['공개 DEM 추정','국토지리정보원 DEM에서 구간 경사를 추정 · 실측으로 보정','asm'],d:['확보 가정','공개 데이터에 없음 · 현장조사 또는 이동편의시설 전수조사 연계','asm'],o:['확보 가정','공개 데이터에 없음 · 현장조사(동절기 임시 적치물 포함)','asm']};
const SRC=new Proxy({},{get:(_,k)=>SRCDEF[k]});
function srcOf(seg,k){const o=seg.src&&seg.src[k];
  if(seg.role==='seoul'&&k==='w')return ['확보 가정','도보 네트워크에는 폭이 없어 가정 값 사용 · 보도통계자료·현장 실측으로 교체','asm'];
  if(o==='osm')return k==='w'?['공개 데이터','OpenStreetMap 태그의 실제 값 · 유효 폭은 현장 확인 필요','pub']:['공개 데이터','OpenStreetMap 태그의 실제 값','pub'];
  if(o==='dem')return ['공개 고도 데이터 추정','Open-Meteo 고도 API(약 90m 격자 DEM)로 양 끝 고도차를 계산 · 짧은 구간은 오차가 큼','pub'];
  if(o==='asm')return k==='w'?['확보 가정','OSM에 폭 태그가 없어 가정 값 사용 · 보도통계자료·현장 실측으로 교체','asm']:k==='s'?['확보 가정','고도 자료를 받지 못해 가정 값 사용','asm']:SRCDEF[k];
  return SRCDEF[k]}
function pgSegment(id,tab){
  const s=BYID[id];if(!s)return notFound('구간 '+id);
  tab=tab||'basis';const cur=compute(crit(),[]),r=cur.res[id],c=crit();
  const aft=activeMods().length?compute(crit(),activeMods()):null;const ra=aft?aft.res[id]:null;
  const v=r.v,mt=(k,lab,val,u,thr,cmp)=>{
    const f=r.fails.find(x=>x.k===k),un=r.unks.includes(k),st=f?'bad':un?'unk':'ok',src=r.v.src[k];
    return `<tr><td><b>${lab}</b>${k==='s'&&src==='est'?'<div class="sub">평균 경사 추정</div>':''}</td><td class="mono" style="font-size:16px">${k==='o'?(val==null?'—':val):val==null?'—':(+val).toFixed(1)+u}</td><td class="mono" style="color:var(--muted)">${thr}</td><td>${tag(st)}</td><td style="color:var(--muted)">${pv(src)}<br><span style="font-size:14px">${srcDesc(s,k,src)}</span></td></tr>`};
  const lines=fixLines(r,c);
  const hist=[[today,`분석 데이터: ${DS.name} (${modeLabel()[0]})`]].concat(S.extraHist[id]||[]);
  const nb=neighbors(s);
  const tabs=`<div class="tabs">${[['basis','판정 근거'],['survey','현장조사']].map(([k,n])=>`<a class="${tab===k?'on':''}" data-go="#/segment/${id}?tab=${k}">${n}</a>`).join('')}</div>`;
  let body='';
  if(tab==='basis')body=`<div style="padding:22px 26px"><div style="display:flex;align-items:center;gap:14px"><b style="font-size:17px">적용한 운행조건</b><span class="sub">${condText(c)}</span></div>
   <table class="t" style="margin-top:12px"><thead><tr><th>항목</th><th>값</th><th>기준</th><th>판정</th><th>데이터 근거</th></tr></thead><tbody>
   ${mt('w','보도 폭',v.w,'m','≥ '+c.w.toFixed(1)+'m')}${mt('s','경사',v.s,'%','≤ '+c.s.toFixed(1)+'%')}${mt('d','단차',v.d,'cm','≤ '+c.d.toFixed(1)+'cm')}${mt('o','장애물',v.o,'','없음')}</tbody></table>
   <div class="hr"></div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:28px"><div><div class="h2" style="font-size:15px">판정 규칙</div><p class="note" style="margin-top:8px;font-size:14px">네 항목 중 하나라도 기준을 넘으면 <b>제약</b>, 넘는 항목은 없지만 값이 비어 있으면 <b>미확인</b>, 모두 확인되고 통과하면 <b>충족</b>입니다. 값이 없는 항목은 통과로 보지 않습니다.${r.near?'<br><br>기준과의 차이가 0.1m 이내라 <b>기준 근접</b>으로 표시합니다. 측정 오차로 판정이 바뀔 수 있는 구간입니다.':''}</p></div>
   <div><div class="h2" style="font-size:15px">${r.st==='ok'?'현재 상태':'충족하려면'}</div>${lines.length?`<ul style="margin:10px 0 0 18px;line-height:1.9;font-size:14px">${lines.map(l=>`<li>${l}</li>`).join('')}</ul>`:'<p class="note" style="margin-top:8px;font-size:14px">입력한 운행조건을 모두 충족합니다.</p>'}</div></div></div>`;
  if(tab==='survey'){const sv=S.survey[id];body=`<div style="padding:22px 26px"><div style="display:flex;justify-content:space-between;align-items:center"><div><div class="h2" style="font-size:16px">현장조사 기록</div><p class="note" style="margin-top:4px;font-size:14px">입력한 값은 판정에 즉시 반영됩니다. 이 데모에서는 이 브라우저 안에서만 유지됩니다.</p></div><button class="btn solid" data-act="survey" data-arg="${id}">현장조사 입력</button></div>
   ${sv?`<table class="t" style="margin-top:16px"><thead><tr><th>조사일</th><th>폭</th><th>경사</th><th>단차</th><th>장애물</th><th>메모</th></tr></thead><tbody><tr><td class="mono">${sv.date}</td><td class="mono">${sv.w!=null?sv.w.toFixed(1)+'m':'—'}</td><td class="mono">${sv.s!=null?sv.s.toFixed(1)+'%':'—'}</td><td class="mono">${sv.d!=null?sv.d.toFixed(1)+'cm':'—'}</td><td>${sv.o??'—'}</td><td style="color:var(--muted)">${esc(sv.note||'')}</td></tr></tbody></table>`:`<div class="ph" style="margin-top:16px;padding:34px;flex-direction:column;gap:6px"><b style="color:var(--text);font-size:16px">등록된 현장조사 기록이 없습니다</b><span>${r.unks.length?`${r.unks.map(k=>KN[k]).join('·')} 값이 없어 판정을 보류하고 있습니다.`:'기존 데이터로 판정했으며 현장 확인은 아직 하지 않았습니다.'}</span></div>`}
   <div class="fact" style="margin-top:20px"><small><span>구간 기록</span></small><span style="font-size:14px">${esc(noteOf(s))}</span></div>
   <div class="h2" style="font-size:15px;margin-top:24px">조사 체크리스트</div>
   <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:10px">${[['유효 폭','지장물을 뺀 가장 좁은 지점의 폭을 측정합니다.'],['단차','경계석·맨홀·턱낮춤 접합부 중 가장 큰 높이차를 기록합니다.'],['장애물','볼라드·적치물 등 통행을 막는 대상과 위치를 기록합니다.']].map(([a,b])=>`<div class="fact"><small><span style="color:var(--text);font-weight:700">${a}</span></small><span class="note" style="font-size:14px">${b}</span></div>`).join('')}</div>
   <div class="h2" style="font-size:15px;margin-top:24px">현장 사진</div><div class="ph" style="height:120px;margin-top:10px">현장 사진 미등록 · 조사 후 첨부</div></div>`}
  if(tab==='memo'){const ms=S.memos[id]||[];body=`<div style="padding:22px 26px;display:grid;grid-template-columns:1fr 1fr;gap:30px"><div><div class="h2" style="font-size:16px">메모</div>
   <div style="display:flex;gap:8px;margin-top:12px"><input class="field" id="memoIn" placeholder="이 구간에 대한 메모를 남기세요"><button class="btn solid" data-act="memo" data-arg="${id}">추가</button></div>
   <div style="margin-top:14px;display:grid;gap:8px">${ms.length?ms.map(m=>`<div class="fact"><small><span>${m[0]}</span><span>작성자 · 담당자(가상)</span></small><span style="font-size:14px">${esc(m[1])}</span></div>`).join(''):'<div class="ph" style="padding:26px">작성된 메모가 없습니다</div>'}</div></div>
   <div><div class="h2" style="font-size:16px">이력</div><div style="margin-top:12px;display:grid;gap:0">${hist.map(h=>`<div style="display:grid;grid-template-columns:100px 1fr;gap:12px;padding:12px 0;border-bottom:1px solid var(--line2);font-size:14px"><span class="mono" style="color:var(--muted)">${h[0]}</span><span>${esc(h[1])}</span></div>`).join('')}</div></div></div>`}
  const items=SEGS.map(x=>({seg:x,st:cur.res[x.id].st,op:x.id===id?1:.28}));
  const mapR=isoBox(760,430,items,{sel:id,selSt:r.st,pad:20,padT:20,padB:20});
  const right=`<div style="width:790px;display:flex;flex-direction:column;gap:20px;min-height:0">
   <div class="blk" style="padding:14px 15px 12px"><div style="display:flex;justify-content:space-between;padding:4px 8px 8px"><b>위치${DS.kind==='demo'?' (가상)':''}</b><span class="sub">${DS.kind==='demo'?zoneOf(s)+' · 격자 '+s.a.join(',')+'→'+s.b.join(','):(s.role==='seoul'?'링크 '+s.osm:'OSM way '+s.osm)+' · '+s.geo[0].map(x=>x.toFixed(5)).join(', ')}</span></div>${mapR}</div>
   <div class="blk" style="padding:20px 24px;flex:1;min-height:0;overflow:auto" class="scroll">
    <div class="h2" style="font-size:15px">이어진 구간</div>
    <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px">${nb.map(n=>`<button class="chip" data-go="#/segment/${n.id}">${gl(cur.res[n.id].st)}<b>${n.id}</b></button>`).join('')||'<span class="sub">이어진 분석 구간이 없습니다</span>'}</div>
    <div class="sub" style="margin-top:8px">교차로에서 맞닿은 분석 구간 ${nb.length}개 · 충족 ${nb.filter(n=>cur.res[n.id].st==='ok').length}개</div>
    <div class="hr"></div>
    ${(()=>{if(r.st!=='bad')return '';const P=priorityList().find(x=>x.s.id===id);if(!P)return '';const nG=priorityList().filter(x=>x.grp===P.grp).length;return `<div class="h2" style="font-size:15px">정비 검토 <span class="sub">(시뮬레이션 · 확정 아님)</span></div><p class="note" style="margin-top:8px;font-size:14px">분류: <b>${PGRP[P.grp][0]}</b> — ${PGRP[P.grp][1]}.<br>판정 근거: ${evid(P)}.${P.grp==='verify'?'':` 분류 안 순위 <b>${P.rank}/${nG}</b> · 정비를 가정하면 잠재 연결망(충족+미확인) ${fmtL(P.merged)}, 증가분 ${P.gain>0?fmtL(P.gain):'없음'}.`}<br>필요 조치: ${actionOf(P)}.</p><div style="margin-top:8px">${P.grp==='verify'?'':`<button class="btn sm" data-act="togFix" data-arg="${id}">${(S.fixIds||[]).includes(id)?'정비 가정에서 빼기':'정비 가정에 넣기'}</button> `}<a class="lnk" data-go="#/priority">정비 검토 목록 보기</a></div><div class="hr"></div>`})()}
    <div class="h2" style="font-size:15px">개선을 가정하면 <span class="sub">(정비 전후 비교 조건 · 현재 상태 아님)</span></div>
    ${ra?`<div style="display:flex;align-items:center;gap:12px;margin-top:12px">${tag(r.st,1)}<span style="font-size:20px">→</span>${tag(ra.st,1)}<span class="sub">${activeMods().map(k=>modName(k,1)).join(' · ')}</span></div>${r.st===ra.st?`<p class="note" style="margin-top:8px;font-size:14px">선택한 개선 조건으로는 이 구간의 판정이 달라지지 않습니다.</p>`:''}`:'<p class="note" style="margin-top:8px;font-size:14px">선택한 개선 조건이 없습니다. <a data-go="#/scenarios" style="text-decoration:underline;cursor:pointer">정비 전후 비교</a>에서 고를 수 있습니다.</p>'}
   </div></div>`;
  return shell([['운행환경 분석','#/sites'],['구간','#/analysis'],['구간 '+id]],`구간 ${id} <span style="vertical-align:middle;margin-left:10px">${tag(r.st,1)}</span>`,`${esc(zoneOf(s))}${DS.kind==='demo'?'(가상)':''} · ${KIND[s.kind||'sidewalk']} · 연장 ${fmtN(s.len)}m · 관리 유형(추정) ${mgrName(s)} — ${mgrNote(s)}`,
   `<button class="btn" data-go="#/analysis">구간 목록으로</button><button class="btn solid" data-act="survey" data-arg="${id}">현장조사 값 입력</button>`,
   `<div class="blk" style="flex:1;min-width:0;display:flex;flex-direction:column"><div>${tabs}</div><div class="scroll" style="flex:1">${body}</div></div>${right}`);
}
function notFound(what){return `<div class="pg"><div class="blk" style="margin:120px auto;width:640px;padding:44px;text-align:center"><h2 style="font-size:24px">${esc(josa(what,'을/를'))} 찾을 수 없습니다</h2><p class="note" style="margin-top:10px;font-size:15px">주소를 다시 확인하거나 운행환경 분석에서 선택해 주세요.</p><button class="btn solid" style="margin-top:22px" data-go="#/sites">운행환경 분석으로</button></div></div>`}

function surveyModal(id){
  const s=BYID[id],sv=S.survey[id]||{},v=effVals(s);
  modal(`<h3>현장조사 입력 · ${id}</h3><p class="sub">실제로 측정한 값만 입력하세요. 입력한 값은 ‘현장 실측’으로 표시되고 판정에 바로 반영됩니다. 비워 두면 기존 참고값(공개·추정·샘플)을 그대로 둡니다.<br>시연 중 입력한 값은 이 브라우저에만 저장되며 실제 조사 결과가 아닙니다.</p>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:0 18px"><div class="f"><label>유효 폭 (m)</label><input class="field" id="sW" type="number" step="0.1" min="0" placeholder="${v.w!=null?v.w.toFixed(1):'미확인'}"></div>
  <div class="f"><label>경사 (%)</label><input class="field" id="sS" type="number" step="0.1" min="0" placeholder="${v.s!=null?v.s.toFixed(1):'미확인'}"></div>
  <div class="f"><label>최대 단차 (cm)</label><input class="field" id="sD" type="number" step="0.1" min="0" placeholder="${v.d!=null?v.d.toFixed(1):'미확인'}"></div>
  <div class="f"><label>장애물</label><select class="field" id="sO"><option value="">${v.o!=null?'변경 없음 ('+v.o+')':'선택 안 함 (미확인)'}</option><option>없음</option><option>있음</option></select></div></div>
  <div class="f"><label>메모</label><textarea class="field" id="sN" placeholder="조사 위치·특이사항"></textarea></div>
  <div class="btns"><button class="btn" data-act="closeModal">취소</button><button class="btn solid" data-act="surveySave" data-arg="${id}">저장하고 판정 갱신</button></div>`);
}
function surveySave(id){
  const s=BYID[id],before=judge(s).st,g=i=>$('#'+i).value.trim();
  const sv=Object.assign({},S.survey[id]||{}),n=x=>x===''?undefined:parseFloat(x);
  if(g('sW')!=='')sv.w=n(g('sW'));if(g('sS')!=='')sv.s=n(g('sS'));if(g('sD')!=='')sv.d=n(g('sD'));if(g('sO')!=='')sv.o=g('sO');
  if([sv.w,sv.s,sv.d].some(x=>x!==undefined&&(isNaN(x)||x<0))){toast('값은 0 이상의 숫자로 입력해 주세요');return}
  sv.note=g('sN')||sv.note;sv.date='2026.12.13';S.survey[id]=sv;
  const after=judge(s).st;closeModal();
  (S.extraHist[id]??=[]).push([sv.date,'현장조사 입력'+(before!==after?` · 판정 ${ST[before]} → ${ST[after]}`:' · 판정 변동 없음')]);
  toast(before!==after?`${id} 판정이 ${ST[before]} → ${ST[after]}으로 바뀌었습니다`:`${id} 현장조사를 저장했습니다 (판정 ${ST[after]} 유지)`);
  render();
}

/* ---- compare ---- */
/* ---- scenarios ---- */
function scenCard(c){
  const on=S.scen[c.key],n=c.targets.length;
  return `<div class="blk" style="flex:1;padding:16px 18px;display:flex;flex-direction:column;gap:6px;${on?'':'opacity:.75'}"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:16px">${c.name}</b><span class="sw ${on?'on':''}" data-act="scenToggle" data-arg="${c.key}" role="switch" aria-checked="${on}" aria-label="${c.name}"></span></div><div class="sub" style="line-height:1.5;min-height:42px">${c.desc.split('다.')[0]}다.</div><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="sub">대상 <b style="color:var(--text);font-weight:600">${fmtN(n)}</b>개 구간</span></div></div>`}
function pgScenarios(){
  const ac=activeMods(),bef=compute(crit(),[]),aft=compute(crit(),ac);
  const gained=SEGS.filter(s=>bef.res[s.id].st!=='ok'&&aft.res[s.id].st==='ok');
  const lost=SEGS.filter(s=>bef.res[s.id].st==='ok'&&aft.res[s.id].st!=='ok');
  const remain=SEGS.filter(s=>aft.res[s.id].st==='bad');
  const lgB=new Set(),lgA=new Set();bef.cs.forEach(c=>c.len===bef.largest&&c.ids.forEach(i=>lgB.add(i)));aft.cs.forEach(c=>c.len===aft.largest&&c.ids.forEach(i=>lgA.add(i)));
  const mB=isoBox(600,430,SEGS.map(s=>({seg:s,st:bef.res[s.id].st,flow:lgB.has(s.id)})),{pad:14,padT:20,padB:16,canvas:true});
  const GS=new Set(gained);
  const mA=isoBox(600,430,SEGS.map(s=>({seg:s,st:aft.res[s.id].st,flow:lgA.has(s.id),w:GS.has(s)?1.4:1})),{pad:14,padT:20,padB:16,canvas:true});
  const kp=(lab,a,b,f,sub)=>{const d=b-a;return `<div><div class="sub">${lab}</div><div class="bigfig" style="font-size:26px;margin-top:2px">${f(a)}<span style="color:var(--dim);margin:0 8px;font-size:20px">→</span>${f(b)}<span style="font-size:14px;margin-left:10px;color:var(--${d>0?'ok':d<0?'bad':'muted'})">${d===0?'변화 없음':(d>0?'+':'−')+f(Math.abs(d))}</span></div>${sub?`<div class="sub" style="font-size:12px">${sub}</div>`:''}</div>`};
  const potL=c0=>{const ids=SEGS.filter(s=>c0.res[s.id].st!=='bad').map(s=>s.id);const g=components(ids);return g.length?Math.max(...g.map(x=>x.len)):0};

  return shell([['정비 전후 비교']],'정비 전후 로봇 운행환경 비교',`${esc(scopeName())} · ${condText()} · 판정 데이터: ${modeLabel()[0]}. 정비 가정에 따른 <b>시뮬레이션 결과</b>이며 실제 정비 계획·비용·공사 가능 여부는 반영하지 않습니다.`,
   `<button class="btn" data-go="#/priority">정비 검토 목록</button><button class="btn" data-go="#/sites">운행조건 바꾸기</button><button class="btn solid" data-act="goReport">이 결과로 보고서 만들기</button>`,
   `<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:16px">${simStrip()}<div style="display:flex;gap:16px">${SCEN.map(scenCard).join('')}${pickCard()}</div>
   <div class="blk kprow"><span class="tag unk" style="flex:none;align-self:flex-start" title="정비하지 않은 항목은 그대로 판정합니다. 미확인 값은 단차 정비의 계획값을 제외하면 계속 미확인입니다.">시뮬레이션</span>${ac.length?'':'<div class="note" style="flex:none;max-width:240px">위에서 정비 가정을 하나 이상 켜면 비교 결과가 나옵니다.</div>'}${(()=>{const a=siteList(crit(),[]),b=siteList(crit(),ac),g=x=>x.sites.filter(s=>s.status==='go').length;return kp('조건 충족 후보지',g(a),g(b),x=>fmtN(x)+'곳','최대 충족 연결망이 최소 규모 이상인 곳')})()}${kp('충족 구간 총연장',bef.km,aft.km,fmtL,'연결 여부와 무관한 충족 구간 길이 합계')}${kp('최대 충족 연결망',bef.largest,aft.largest,fmtL,'가장 큰 충족 묶음의 구간 연장 합 · 연속 운행거리 아님')}${kp('최대 잠재 연결망',potL(bef),potL(aft),fmtL,'충족+미확인 구간 묶음 · 미확인은 통과 여부 모름')}</div>
   <div style="display:flex;gap:16px;flex:1;min-height:0"><div class="blk mapblk"><div style="display:flex;justify-content:space-between;padding:4px 10px"><b>정비 전 (현재 데이터)</b><span class="sub">흰 점선 = 가장 큰 충족 연결망</span></div>${mB}</div><div class="blk mapblk"><div style="display:flex;justify-content:space-between;padding:4px 10px"><b>정비 가정 후 (시뮬레이션)</b><span class="sub">굵은 선 = 새로 충족 예상</span></div>${mA}</div>
   <div class="blk scroll" style="width:560px;flex:none;padding:6px 6px 14px;min-width:0"><div class="h2" style="padding:14px 18px 6px">새로 충족이 예상되는 구간 <span class="mono">${fmtN(gained.length)}</span></div>
   ${gained.length?`<table class="t"><thead><tr><th>구간</th><th>전→후</th><th>연장</th></tr></thead><tbody>${gained.slice().sort((a,b)=>b.len-a.len).slice(0,300).map(s=>`<tr class="click" data-go="#/segment/${s.id}"><td class="mono"><b>${s.id}</b></td><td style="white-space:nowrap">${ST[bef.res[s.id].st]} → <b style="color:var(--ok)">충족 예상</b>${aft.res[s.id].plan?' '+pv('plan'):''}</td><td class="mono">${fmtN(s.len)}m</td></tr>`).join('')}</tbody></table>${gained.length>300?`<div class="note" style="padding:8px 18px">긴 구간 순으로 300개만 표시합니다.</div>`:''}`:'<div class="ph" style="margin:10px 14px;padding:24px">선택한 정비 가정으로 새로 충족이 예상되는 구간이 없습니다</div>'}
   ${lost.length?`<div class="note" style="padding:6px 18px">기존 충족에서 벗어나는 구간 ${fmtN(lost.length)}개</div>`:''}
   ${(()=>{const pl=gained.filter(s=>aft.res[s.id].plan).length;return pl?`<div class="note" style="padding:6px 18px">이 중 <b>${pl}개</b>는 정비 가정에 따른 계획값으로 충족을 예상한 구간입니다(미확인 값에 넣은 계획값 포함). 실제 확인값이 아닙니다.</div>`:''})()}
   <div class="note" style="padding:12px 18px 0">정비 가정 후에도 남는 제약 구간 <b class="mono">${fmtN(remain.length)}</b>개</div></div></div></div>`);
}

/* ============ 정비 지원: 시뮬레이션 표시 · 우선순위 ============ */
function simStrip(){const m=modeLabel();return `<div class="blk simstrip"><span class="tag unk">시뮬레이션</span><span><b>판정 데이터: ${m[0]}</b> — ${m[1]}</span>${S.dataMode!=='real'&&DS.kind==='real'?'<span class="sub">가상 실측값이 섞인 시연 결과입니다. ‘공개데이터 분석’으로 바꾸면 가상값 없이 다시 계산합니다.</span>':''}</div>`}
function pickCard(){const n=(S.fixIds||[]).length,on=S.scen.pick&&n;return `<div class="blk" style="flex:1;padding:16px 18px;display:flex;flex-direction:column;gap:6px;${on?'':'opacity:.75'}"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:16px">우선순위 선택 구간 정비</b><span class="sw ${on?'on':''}" data-act="scenToggle" data-arg="pick" role="switch" aria-checked="${!!on}" aria-label="우선순위 선택 구간 정비"></span></div><div class="sub" style="line-height:1.5;min-height:42px">정비 검토 목록에서 고른 구간만 기준을 맞추도록 정비했다고 가정합니다.</div><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="sub">선택 <b style="color:var(--text);font-weight:600">${fmtN(n)}</b>개 구간</span><a class="lnk" data-go="#/priority">고르기</a></div></div>`}
function prioGroup(){const all=priorityList(),g=S.pGrp;if(g&&all.some(x=>x.grp===g))return g;return all.some(x=>x.grp==='conf')?'conf':all.some(x=>x.grp==='check')?'check':'verify'}
function prioRows(){const g=prioGroup();return priorityList().filter(x=>x.grp===g&&(S.mgrF==='all'||mgrKey(x.s)===S.mgrF))}
const evid=x=>x.r.fails.map(f=>`${KN[f.k]} ${ICL[itemCls(x.r,f.k)]}`).join(' · ');
function actionOf(x){if(x.grp==='verify')return '데이터 검증: '+x.r.fails.filter(f=>itemCls(x.r,f.k)==='anom').map(f=>KN[f.k]+' 추정값 재확인(실측)').join(', ');
  const a=x.r.fails.map(f=>FIXN[f.k]);return x.grp==='check'?'현장 확인 후 판단 — '+a.join(', '):a.join(', ')}
function pgPriority(){
  const all=priorityList(),c=crit(),g=prioGroup(),L=prioRows();
  const km=a=>a.reduce((t,x)=>t+x.s.len,0),G={};Object.keys(PGRP).forEach(k=>G[k]=all.filter(x=>x.grp===k));
  const inG=G[g],by={};Object.keys(MGR).forEach(k=>by[k]=inG.filter(x=>mgrKey(x.s)===k));
  const fx=new Set(S.fixIds||[]);
  const top=new Set(L.slice(0,20).map(x=>x.s.id));
  const cur=compute(c,[]);
  const map=isoBox(560,400,SEGS.map(s=>({seg:s,st:cur.res[s.id].st,op:top.has(s.id)||fx.has(s.id)?1:.25,w:top.has(s.id)?1.6:1})),{pad:14,padT:18,padB:14,canvas:true});
  const kpi=(lab,v,sub)=>`<div><div class="sub">${lab}</div><div class="bigfig" style="font-size:28px;margin-top:2px">${v}</div>${sub?`<div class="sub">${sub}</div>`:''}</div>`;
  const canFix=g!=='verify';
  return shell([['정비 검토 목록']],'정비 검토 목록',`${esc(scopeName())} · ${condText()} · 판정 데이터: ${modeLabel()[0]}. 운행 제약으로 판정된 구간을 근거에 따라 <b>확인된 제약 · 현장 확인 필요 · 데이터 검증 대상</b>으로 나눕니다. 순위는 각 분류 안에서 ‘정비를 가정할 때 늘어나는 잠재 연결망(충족+미확인) 증가분’이 큰 순이며(같으면 제약 항목이 적고 긴 구간), <b>시뮬레이션</b>입니다. 비용·공사 가능 여부·실제 정비 대상지 여부는 반영하지 않습니다.`,
   `<button class="btn" data-act="prioCsv">목록 CSV</button><button class="btn" data-act="prioGeo">GeoJSON</button>${canFix?`<button class="btn" data-act="fixTop" data-arg="10">이 분류 상위 10개 정비 가정</button>`:''}<button class="btn" data-act="fixClear">선택 해제${fx.size?` (${fx.size})`:''}</button><button class="btn solid" data-go="#/scenarios">정비 전후 비교</button>`,
   `<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:16px">${simStrip()}
    <div class="blk kprow">${Object.keys(PGRP).map(k=>`<div class="pgrp ${g===k?'on':''}" data-act="pGrp" data-arg="${k}" role="button"><div class="sub">${PGRP[k][0]}</div><div class="bigfig" style="font-size:28px;margin-top:2px">${fmtN(G[k].length)}<span style="font-size:15px;color:var(--muted)">구간 · ${fmtL(km(G[k]))}</span></div><div class="sub">${PGRP[k][1]}</div></div>`).join('')}</div>
    <div style="display:flex;gap:16px;flex:1;min-height:0">
     <div class="blk scroll" style="flex:1;min-width:0;padding:6px 8px 14px">
      <div class="chips" style="padding:12px 12px 6px"><b style="align-self:center;margin-right:6px">${PGRP[g][0]}</b>${[['all','전체']].concat(Object.keys(MGR).map(k=>[k,MGR[k][0]])).map(([k,n])=>`<button class="chip ${S.mgrF===k?'on':''}" data-act="mgrF" data-arg="${k}">${n} ${k==='all'?fmtN(inG.length):fmtN(by[k].length)}</button>`).join('')}</div>
      ${g==='check'?'<p class="note" style="padding:0 14px 6px;color:var(--unk)">샘플·추정값만으로 제약이 나온 구간입니다. 실제로 정비가 필요한지는 현장 확인 전까지 알 수 없습니다.</p>':g==='verify'?'<p class="note" style="padding:0 14px 6px;color:var(--unk)">추정값이 비정상적이라(경사 추정 20% 초과 등) 정비 권고 대상에서 뺐습니다. 고도 자료 오차인지 실측으로 확인해야 합니다.</p>':''}
      ${L.length?`<table class="t"><thead><tr><th style="text-align:right">${g==='verify'?'':'순위'}</th><th>구간</th><th>관리 유형(추정)</th><th>제약 내용</th><th>판정 근거</th><th>${g==='verify'?'필요 조치':'필요 조치'}</th>${canFix?'<th style="text-align:right">정비 시 잠재 연결망</th><th style="text-align:right">증가분</th>':''}<th style="text-align:right">연장</th>${canFix?'<th>정비 가정</th>':''}</tr></thead><tbody>
      ${L.slice(0,200).map(x=>`<tr><td class="mono" style="text-align:right">${x.rank??''}</td><td class="mono"><a class="lnk" data-go="#/segment/${x.s.id}"><b>${x.s.id}</b></a>${x.s.name?`<div class="sub">${esc(x.s.name)}</div>`:''}</td><td>${mgrName(x.s)}</td><td>${esc(reason(x.r))}</td><td style="font-size:13px">${evid(x)}</td><td style="font-size:13px">${actionOf(x)}</td>${canFix?`<td class="mono" style="text-align:right">${fmtL(x.merged)}</td><td class="mono" style="text-align:right">${x.gain>0?'+'+fmtL(x.gain):'—'}</td>`:''}<td class="mono" style="text-align:right">${fmtN(x.s.len)}m</td>${canFix?`<td><button class="btn sm ${fx.has(x.s.id)?'solid':''}" data-act="togFix" data-arg="${x.s.id}">${fx.has(x.s.id)?'포함됨':'넣기'}</button></td>`:''}</tr>`).join('')}</tbody></table>${L.length>200?`<div class="note" style="padding:8px 14px">${fmtN(L.length)}개 중 상위 200개만 표시합니다. 전체는 CSV로 내려받을 수 있습니다.</div>`:''}`:'<div class="ph" style="margin:14px;padding:30px">이 분류에 해당하는 구간이 없습니다</div>'}
      <p class="fnote" style="padding:0 12px">‘정비 시 잠재 연결망’ = 이 구간을 정비했다고 가정할 때 이 구간과 이어지는 충족·미확인 구간 연장의 합. ‘증가분’ = 그중 기존에 가장 큰 인접 연결망보다 늘어나는 길이. 미확인 구간은 통과 여부를 모르므로 잠재값이며, 연결망 연장은 이어진 구간 길이의 합으로 실제 연속 운행 가능거리가 아닙니다. 관리 유형은 OpenStreetMap 공간 유형으로 추정한 값입니다.</p></div>
     <div class="blk mapblk" style="width:590px;flex:none"><div style="display:flex;justify-content:space-between;padding:4px 10px"><b>${PGRP[g][0]} 상위 20개 위치</b><span class="sub">굵은 선 = 상위 20개 · 진하게 = 정비 가정 포함</span></div>${map}</div>
    </div></div>`)}
function prioExport(kind){const L=priorityList(),c=crit(),meta={분석범위:scopeName(),운행조건:condText(c),판정데이터:modeLabel()[0],생성일:today};
  const row=x=>({구간ID:x.s.id,분류:PGRP[x.grp][0],분류내순위:x.rank??'',자치구_데이터:x.s.gu||'',도로명:x.s.name||'',관리유형_추정:mgrName(x.s),제약내용:reason(x.r),판정근거:evid(x),필요조치:actionOf(x),연장_m:x.s.len,정비시_잠재연결망_m:x.grp==='verify'?'':Math.round(x.merged),증가분_m:x.grp==='verify'?'':Math.round(x.gain),폭:x.r.v.w??'',경사:x.r.v.s??'',단차:x.r.v.d??'',장애물:x.r.v.o??''});
  const fn=`정비검토목록_${scopeName().replace(/[^가-힣A-Za-z0-9]+/g,'_')}_${today.replace(/\./g,'')}`;
  if(kind==='csv'){const R=L.map(row),H=Object.keys(R[0]||row({s:{id:'',len:0},r:{fails:[],v:{}},grp:'conf'}));const q=v=>`"${String(v??'').replace(/"/g,'""')}"`;
    const txt=[`# ${Object.entries(meta).map(([k,v])=>k+': '+v).join(' / ')} / 정비 효과·연결망은 시뮬레이션이며 연결망 연장은 실제 연속 운행거리가 아님`,H.join(',')].concat(R.map(o=>H.map(h=>q(o[h])).join(','))).join('\n');dl(fn+'.csv',txt);return}
  const gj={type:'FeatureCollection',name:'정비검토목록',metadata:{...meta,안내:'관리 유형은 추정값, 정비 효과는 시뮬레이션, 샘플·추정 근거 구간은 현장 확인 필요'},features:L.map(x=>({type:'Feature',properties:row(x),geometry:{type:'LineString',coordinates:x.s.geo.map(p=>[p[1],p[0]])}}))};
  dl(fn+'.geojson',JSON.stringify(gj),'application/geo+json;charset=utf-8')}
