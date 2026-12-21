/* ============ data / benchmark / reports / states / settings ============ */
const DATA=[
 {id:'width',name:'보도 폭 · 포장 · 관리기관',kind:'공개',feeds:'폭 · 포장',src:'서울특별시 보도통계자료',org:'서울특별시',future:'확보 검토 대상 · 공공데이터포털 15100606 · 원본 제공: 서울 열린데이터광장 OA-22240 · XLSX 5,246행 · 공공누리 1유형 · 2025.06.16 등록',upd:'연 1회(12월 기준) 갱신',
  use:'노선·구간별 보도 폭(m), 연장(m), 블록 종류, 관리기관을 보도 구간 판정의 기본값으로 씁니다.',
  limits:['노선·구간 단위 설계 값이라 좌표(지오메트리)가 없어 도보 네트워크와 매칭 작업이 필요합니다.','폭은 설계 폭에 가깝고, 가로수·시설물을 뺀 유효 폭은 아닙니다.','구간 경계가 분석 구간과 1:1로 맞지 않을 수 있습니다.'],
  how:['보도통계 시트의 노선번호·구간(위치)을 도보 링크와 연결','연장 가중으로 분석 구간의 폭을 산정','유효 폭이 의심되는 구간은 현장조사 대상으로 표시'],
  acq:null,key:'w'},
 {id:'network',name:'보행 네트워크 (노드·링크)',kind:'공개',feeds:'연결성 · 구간 분할',src:'서울시 자치구별 도보 네트워크 공간정보',org:'서울특별시',future:'서울 열린데이터광장 OA-21208 · 공공누리 1유형 · 2020년 기준 구축',upd:'목록상 매일 갱신 표기 · 원자료 기준 연도 확인 필요',
  use:'보도를 노드·링크로 나눠 구간을 만들고, 충족 구간이 서로 이어지는지(연결망)를 계산합니다.',
  limits:['2020년 기준으로 구축된 자료라 이후 신설·변경 구간이 반영되지 않았을 수 있습니다.','링크가 보도 폭·단차 정보를 담고 있지 않습니다.'],
  how:['링크를 분석 구간(교차로~교차로)으로 병합','횡단보도 링크는 별도 속성으로 구분','충족 구간끼리 교차로로 이어진 묶음을 계산'],acq:null,key:null},
 {id:'cross',name:'교차로 · 횡단보도 위치',kind:'공개',feeds:'교차로 · 횡단 구간',src:'서울시 교차로 및 횡단보도 시설·위치정보 외',org:'서울특별시 · 서울시 T-GIS',future:'열린데이터광장 OA-23081(2026.09.07) · 자치구 횡단보도 정보 OA-22906(2026.04.22)',upd:'목록 기준 2026년 갱신',
  use:'구간의 끝점(교차로)과 횡단보도 위치를 확정하고, 횡단 구간을 연결성 계산에 포함할지 정합니다.',
  limits:['횡단보도 턱낮춤·단차 정보는 포함되지 않을 수 있어 별도 확인이 필요합니다.'],
  how:['교차로 좌표로 구간 끝점 보정','횡단보도를 연결 링크로 추가'],acq:null,key:null},
 {id:'slope',name:'경사',kind:'공개 가공',feeds:'경사',src:'국토지리정보원 수치표고모델(DEM)',org:'국토지리정보원',future:'공공데이터포털 15059920 · 국토정보플랫폼 로그인 필요',upd:'자료 제작 시점 기준',
  use:'구간 양 끝점의 고도 차로 평균 경사를 추정합니다. 웹 보행 지도 AccessMap도 DEM으로 경사를 추정합니다.',
  limits:['DEM 해상도 때문에 짧은 구간·국부 경사(진입 경사로)는 과소 추정될 수 있습니다.','추정값이므로 기준 근접 구간은 실측 보정이 필요합니다.'],
  how:['구간 중심선을 따라 고도 샘플링','종단경사(%) 산정','기준에 근접한 구간은 현장 실측 대상으로 표시'],acq:['DEM 자동 추정(공개 데이터)','경사가 큰 구간만 현장 실측','이동편의시설 전수조사 결과 연계'],key:'s'},
 {id:'step',name:'단차',kind:'확보 가정',feeds:'단차',src:'공개 자료 없음 — 전수조사·현장조사로 확보',org:'서울시 · 자치구',future:'서울시 보도 교통약자 이동편의시설 전수조사(보도 평탄성·지장물 항목 포함) · 결과 공개 범위는 확인 필요',upd:'조사 주기 5년 정례화 방침(보도자료)',
  use:'경계석·맨홀·턱낮춤 접합부의 높이차 중 최댓값을 구간의 단차로 씁니다.',
  limits:['공개된 구간 단위 단차 데이터가 확인되지 않았습니다.','조사 시점과 동절기 노면 상태가 달라질 수 있습니다.'],
  how:['전수조사 결과 중 평탄성 항목을 구간에 매칭','없는 구간은 현장조사 앱으로 입력','입력 즉시 판정 갱신'],acq:['서울시·자치구에 전수조사 결과 자료 요청','현장조사 입력(이 서비스의 현장조사 화면)','스트리트뷰 판독 기반 조사(Project Sidewalk 방식)','보행·차량 탑재 영상 AI 판독'],key:'d'},
 {id:'obstacle',name:'장애물 (고정·임시 적치물)',kind:'확보 가정',feeds:'장애물',src:'공개 자료 없음 — 현장조사·판독으로 확보',org:'자치구 · 서울시설공단',future:'참고: 서울시 제설함·제설전진기지 위치정보(OA-22648, OA-22649)는 시설물 후보 참고용',upd:'동절기 전·중 현장 점검 필요',
  use:'볼라드·가로시설·적치물 등 로봇 통행을 막는 대상의 유무를 기록합니다.',
  limits:['임시 적치물은 시기마다 달라 한 번의 조사로 확정할 수 없습니다.','제설함 위치정보는 시도 간선도로 차도 위주라 보도 장애물을 대표하지 못합니다.'],
  how:['현장조사에서 장애물 유형·위치 기록','시설물 위치정보와 겹치는 구간을 점검 후보로 표시','동절기 적치물은 점검 주기를 두고 갱신'],acq:['현장조사 입력','스트리트뷰·차량 영상 판독','자치구 도로점용·적치물 단속 자료 요청'],key:'o'},
 {id:'robot',name:'운행조건 (기본값)',kind:'예시',feeds:'기준값(폭·경사·단차)',src:'실제 분석 시 도입 로봇의 제조사 제원·실증조건',org:'서비스 운영자',future:'참고: 지능형 로봇법 개정(시행 2023.11.17) 운행안전인증 시험항목 — 경사로 주행 5°, 단차 통과 30mm',upd:'사용자가 조정',
  use:'분석 조건 패널에서 폭·경사·단차를 직접 입력합니다. 도입할 로봇의 제원을 넣으면 그 조건으로 다시 판정합니다.',
  limits:['안전을 인증하는 값이 아닙니다.','기본값은 실외이동로봇 운행안전인증 시험항목(경사 5°≈8.7%, 단차 30mm)보다 엄격하게 잡은 가정값입니다.'],
  how:['분석 조건 패널에서 숫자로 입력','기본값 복원으로 시연 조건으로 되돌림'],acq:['로봇 제조·운영사에서 사양 제공','공단·자치구 실증 과제의 사양서 연계'],key:null}
];
const KINDC={};
function coverage(key){if(!key)return null;return SEGS.filter(s=>effVals(s)[key]==null).length}
function srcCount(k){const m={field:0,obs:0,est:0,demo:0,none:0};SEGS.forEach(s=>{const x=effVals(s).src[k];m[x==='plan'?'demo':(x||'none')]++});return m}
function nowUse(d){
  if(!d.key){if(d.id==='network'){const kc={};DS.segs.forEach(s=>{const k=s.kind||'sidewalk';kc[k]=(kc[k]||0)+1});const kl=Object.entries(kc).map(([k,n])=>`${KIND[k]} ${n}`).join(' · ');return (DS.kind==='demo'?'가상 격자 (시연용)':DS.src==='seoul'?`업로드 파일 링크`:`OpenStreetMap 보행 선형 (도로 부속 보도는 차도 중심선 근사)`)+`<br><span class="sub">${kl} · 분석 대상: ${Object.entries(S.spaceTypes).filter(([k,v])=>v).map(([k])=>KIND[k]).join('·')}</span>`}
    if(false)return DS.kind==='demo'?'가상 격자 (시연용)':DS.src==='seoul'?`업로드 파일 링크 ${SEGS.length.toLocaleString()}개`:`OpenStreetMap 보행 선형 ${SEGS.length.toLocaleString()}개 (도로 부속 보도는 차도 중심선 근사)`;
    if(d.id==='cross')return DS.kind==='demo'?'가상 격자 교차점':DS.src==='seoul'?'업로드 링크의 끝점 좌표가 같은 곳':'OSM 노드 ID가 같은 곳 (횡단시설 통행 가능 여부는 미확인)';
    if(d.id==='robot')return `시연용 기본값 (폭 ${DEFC.w.toFixed(1)}m · 경사 ${DEFC.s.toFixed(1)}% · 단차 ${DEFC.d.toFixed(1)}cm) · 현재 ${condText()}`;return '—'}
  const m=srcCount(d.key),n=SEGS.length,parts=[];[['field','현장 실측'],['obs','확보'],['est','추정'],['demo','샘플'],['none','미확인']].forEach(([k,l])=>{if(m[k])parts.push(`${pv(k==='none'?null:k)} <span class="mono">${fmtN(m[k])}</span>`)});return parts.join(' ')}
/* ---- benchmark ---- */
/* ---- reports (작성 시점 결과를 스냅샷으로 보존) ---- */
function mkSnap(o){const keepMin=S.minLen;S.minLen=o.minLen;
  const c=o.crit,cur=compute(c,[]),a1=o.mods.length?compute(c,o.mods):null,l=siteList(c,[]),la=a1?siteList(c,o.mods):null;const potL=c0=>{const g=components(SEGS.filter(s=>c0.res[s.id].st!=='bad').map(s=>s.id));return g.length?Math.max(...g.map(x=>x.len)):0};const goN=x=>x.sites.filter(s=>s.status==='go').length;const PLc=priorityList(c);S.minLen=keepMin;
  const src={};['w','s','d','o'].forEach(k=>src[k]=srcCount(k));
  const tm=trustMix(cur.okIds,cur.res);let pub=null;try{pub=DS.kind==='real'?pubStats(c,o.minLen):null}catch(e){}
  return {slopeOut:SEGS.filter(s=>{const v=effVals(s);return v.src.s==='est'&&v.s>20}).length,pub,dataMode:S.dataMode==='real'?'real':'demo',at:o.date,ds:scopeName(),dsKind:DS.kind,mode:modeLabel(),crit:{...c},critName:o.critName,mods:o.mods.slice(),minLen:o.minLen,n:SEGS.length,
    cnt:{...cur.cnt},km:cur.km,comps:cur.comps,largest:cur.largest,tm,plan:a1?SEGS.filter(s=>a1.res[s.id].plan&&a1.res[s.id].st==='ok').length:0,
    before:a1?{cnt:{...cur.cnt},km:cur.km,comps:cur.comps,largest:cur.largest,pot:potL(cur),go:goN(l)}:null,after:a1?{cnt:{...a1.cnt},km:a1.km,comps:a1.comps,largest:a1.largest,pot:potL(a1),go:goN(la)}:null,v:2,
    sites:l.sites.map(s=>({key:s.key,name:s.name,status:s.status,conf:s.conf,max:s.maxLen,need:s.need.slice(),unkN:s.unk.length,edge:s.edgeBad.length,mix:trustMix(s.ok,cur.res),focus:o.focus===s.rid})),
    prio:['conf','check','verify'].flatMap(g=>PLc.filter(x=>x.grp===g).slice(0,g==='verify'?10:15)).map(x=>({grp:x.grp,rank:x.rank,id:x.s.id,name:x.s.name||'',mgr:mgrName(x.s),reason:reason(x.r,c),fix:actionOf(x),merged:x.merged,gain:x.gain,len:x.s.len,src:evid(x)})),prioN:PLc.length,vN:l.sites.reduce((a,x)=>a+x.verify.length,0),vc:(()=>{const m={};l.sites.forEach(x=>x.verify.forEach(v=>v.it.forEach(([k,c])=>m[c]=(m[c]||0)+1)));return m})(),prioG:{conf:PLc.filter(x=>x.grp==='conf').length,check:PLc.filter(x=>x.grp==='check').length,verify:PLc.filter(x=>x.grp==='verify').length},
    mgrKm:Object.keys(MGR).map(k=>[MGR[k][0],PLc.filter(x=>mgrKey(x.s)===k).reduce((t,x)=>t+x.s.len,0)]),fixIds:o.mods.includes('pick')?(S.fixIds||[]).slice():[],
    rows:SEGS.map(s=>cur.res[s.id]).filter(x=>x.st!=='ok').sort((a,b)=>(a.st==='bad'?0:1)-(b.st==='bad'?0:1)||a.id.localeCompare(b.id)).slice(0,80).map(x=>({id:x.id,st:x.st,reason:reason(x,c),len:x.seg.len})),
    focusSite:(()=>{const fs=l.sites.find(x=>x.rid===o.focus);if(!fs)return null;
      return {key:fs.key,name:fs.name,status:fs.status,conf:fs.conf,max:fs.maxLen,n:fs.ids.length,okN:fs.ok.length,unkN:fs.unk.length,mix:trustMix(fs.ok,cur.res),
        survey:fs.survey.slice(0,40).map(v=>({id:v.id,miss:(v.miss||[]).map(k=>KN[k]).join('·'),len:BYID[v.id].len,gain:v.gain,need:fs.need.includes(v.id)})),
        edge:fs.edgeBad.slice().sort((a,b)=>b.len-a.len).slice(0,20).map(sg=>({id:sg.id,reason:reason(cur.res[sg.id],c),len:sg.len})),edgeN:fs.edgeBad.length}})(),
    scopeNote:(S.scope&&S.scope.corr&&CORR[S.scope.corr])?CORR[S.scope.corr].why:'',
    nonOk:cur.cnt.bad+cur.cnt.unk,src,space:Object.entries(S.spaceTypes).filter(([k,v])=>v).map(([k])=>KIND[k]).join('·'),excl:EXCL.length}}
const SEEDR=[];
function seedSnaps(){}
const allReports=()=>S.reports;
const mk=(s)=>s.mix?(s.mix.demo>0?`샘플 포함 ${Math.round(s.mix.demo/Math.max(1,s.mix.real+s.mix.est+s.mix.demo)*100)}%`:'확보·추정 값'):'';
function reportTitle(){const si=typeof siteByRid==='function'&&S.site?siteByRid(S.site):null,m=S._repMods||[];
  return `${scopeName()} 보행공간 로봇 운행환경 정비 검토${m.length?' · 정비 가정':''}${si&&!m.length?' (후보지 '+si.key+' 중심)':''}`}
function newReportModal(){const am=S._repMods||[];
  modal(`<h3>보고서 만들기</h3><p class="sub">지금의 분석 지역·운행조건${am.length?'·개선 가정':''}으로 보고서를 만듭니다. 만든 뒤 PDF로 저장(인쇄)할 수 있습니다.</p><div class="f"><label>제목</label><input class="field" id="rTitle" value="${esc(reportTitle())}"></div>
  <div class="f"><label>함께 기록되는 내용</label><div class="fact" style="line-height:1.8;font-size:14px">${esc(scopeName())} · ${modeLabel()[0]}<br>운행조건 ${condText()}<br>최소 연결망 규모 ${(S.minLen/1000).toFixed(1)}km · 개선 가정 ${am.length?am.map(k=>modName(k,1)).join(' · '):'없음(현재 상태)'}</div></div>
  <div class="btns"><button class="btn" data-act="closeModal">취소</button><button class="btn solid" data-act="mkReport">만들기</button></div>`);
}
function focusSec(f,mono){
  const mix=f.mix||{},tot=(mix.real||0)+(mix.est||0)+(mix.demo||0)||1;
  return `<h2>Ⅱ. 중점 검토 후보지 · ${f.key} ${esc(f.name)} <small>${SST[f.status]}</small></h2>
   <div class="grid4"><div><small>최대 충족 연결망</small><b>${km2(f.conf)}km</b></div><div><small>잠재 연결망 예상</small><b>${km2(f.max)}km</b></div><div><small>구간 수(충족/미확인)</small><b>${f.n} (${f.okN}/${f.unkN})</b></div><div><small>가장자리 제약 구간</small><b>${f.edgeN}개</b></div></div>
   <p style="margin-top:10px;line-height:1.7;color:#51627A">충족 판정 근거(연장 기준): 확보·현장 ${Math.round((mix.real||0)/tot*100)}% · 추정 ${Math.round((mix.est||0)/tot*100)}% · 샘플 ${Math.round((mix.demo||0)/tot*100)}%</p>
   <h3 style="margin-top:14px;font-size:15px">현장조사 필요 구간 (${f.survey.length}개${f.survey.length>=40?' 이상':''})</h3><table><thead><tr><th>구간</th><th>비어 있는 값</th><th style="text-align:right">연장</th><th style="text-align:right">충족 확인 시 증가</th><th>우선</th></tr></thead><tbody>${f.survey.map(v=>`<tr><td style="${mono}"><b>${v.id}</b></td><td>${esc(v.miss||'—')}</td><td style="text-align:right;${mono}">${v.len}m</td><td style="text-align:right;${mono}">${v.gain?'+'+km2(v.gain)+'km':'—'}</td><td>${v.need?'우선 조사':''}</td></tr>`).join('')||'<tr><td colspan="5" style="color:#51627A">없음</td></tr>'}</tbody></table>
   <h3 style="margin-top:14px;font-size:15px">환경개선 검토 대상 — 후보지 가장자리 제약 구간 (긴 순 ${f.edge.length}개)</h3><table><thead><tr><th>구간</th><th>제약 사유</th><th style="text-align:right">연장</th></tr></thead><tbody>${f.edge.map(e=>`<tr><td style="${mono}"><b>${e.id}</b></td><td>${esc(e.reason)}</td><td style="text-align:right;${mono}">${e.len}m</td></tr>`).join('')||'<tr><td colspan="3" style="color:#51627A">없음</td></tr>'}</tbody></table>`}
function pgReport(id){
  const r=allReports().find(x=>x.id===id);if(!r)return notFound('보고서');
  const s=r.snap,c=s.crit,mono="font-variant-numeric:tabular-nums",tot=s.tm.real+s.tm.est+s.tm.demo||1;
  const g=s.sites.filter(x=>x.status==='go').length;
  const srcRow=k=>{const m=s.src[k];return `<tr><td>${KN[k]}</td>${['field','obs','est','demo','none'].map(x=>`<td style="text-align:right;${mono}">${m[x]||'—'}</td>`).join('')}</tr>`};
  const doc=`<div class="paper"><div style="display:flex;justify-content:space-between;color:#51627A;font-size:14px"><span>${r.id} · 보행공간 로봇 운행환경 정비 검토보고 · 기능 검증용 데모</span><span>${s.mode[0]} · ${s.mode[1]}</span></div>
   <h1 style="margin-top:22px">${esc(r.title)}</h1><div class="meta" style="margin-top:12px;flex-wrap:wrap"><span>작성일 ${r.date}</span><span>작성 ${r.by}</span><span>대상 ${esc(s.ds)} ${s.n.toLocaleString()}개 구간</span></div>
   ${s.tm.demo>0?`<div style="border:1.5px dashed #B45309;color:#7C3A00;border-radius:6px;padding:10px 14px;margin:6px 0 4px;line-height:1.6">데모 데이터 활용 보고서입니다. 충족 판정 중 <b>${Math.round(s.tm.demo/tot*100)}%(연장 기준)</b>는 보도 폭·단차·장애물 샘플 데이터(또는 정비 가정 계획값)에 기댄 결과로, 실제 서울시 조사 결과가 아닙니다. 실제 구축 시 샘플 데이터는 확보 데이터와 현장 실측으로 대체합니다.</div>`:''}
   <h2>Ⅰ. 검토 개요</h2><table><tbody>
    ${r.req?`<tr><th style="width:160px">검토 배경</th><td>${esc(purposeOf(r.req.purpose).bg)}</td></tr><tr><th>신청</th><td>${esc(r.req.org)} · ${esc(purposeOf(r.req.purpose).n)} · 신청 번호 ${r.req.id}</td></tr>`:''}
    <tr><th style="width:160px">분석 목적</th><td>보도·가로시설물 정비 검토를 위한 로봇 운행환경(폭·경사·단차·장애물) 사전 분석. 운행 제약 구간 확인, 정비 검토 목록(확인된 제약·현장 확인 필요·데이터 검증), 정비 전후 비교(시뮬레이션)를 제공하며 행정 의사결정의 참고자료입니다.</td></tr>
    <tr><th>분석 대상지역</th><td>${esc(s.ds)}${s.scopeNote?' — '+esc(s.scopeNote):''} · ${s.n.toLocaleString()}개 구간</td></tr>
    <tr><th>로봇 운행조건</th><td>${r.req?esc(robotOf(r.req.robot).n)+' ('+esc(robotOf(r.req.robot).tag)+') · ':''}${esc(s.critName)} · 최소 연결망 ${(s.minLen/1000).toFixed(1)}km <span style="color:#51627A">${r.req&&r.req.robot==='custom'?'(사용자 입력)':'(시연용 가정·참고 조건 — 특정 로봇의 확인된 제원 아님)'}</span></td></tr>
    <tr><th>주요 결과</th><td>조건 충족 후보지 ${g}곳 · 추가 확인 필요 ${s.sites.length-g}곳 · 충족 ${s.cnt.ok} / 제약 ${s.cnt.bad} / 미확인 ${s.cnt.unk}구간</td></tr></tbody></table>
   ${s.focusSite?focusSec(s.focusSite,mono):''}
   <h2>Ⅲ. 운행 연결 후보지 목록 <small>${s.sites.length>30?'상위 30곳 표시 · ':''}최소 연결망 규모 ${(s.minLen/1000).toFixed(1)}km · 정렬: 최대 충족 연결망 순(물리적 운행환경 기준)</small></h2>
   <p style="line-height:1.8;margin-bottom:12px">조건 충족 후보지 <b>${g}곳</b>, 추가 확인 필요 후보지 <b>${s.sites.length-g}곳</b>입니다. 추가 확인 필요 후보지는 ‘우선 조사’ 구간이 충족으로 확인되면 조건 충족 후보지가 될 수 있습니다. 후보지 이름은 위치를 바탕으로 자동 생성했습니다.</p>
   <table><thead><tr><th>후보지</th><th>위치(자동 명칭)</th><th>판정</th><th style="text-align:right">최대 충족 연결망</th><th style="text-align:right">잠재 연결망(충족+미확인)</th><th>우선 조사</th><th>값 근거</th></tr></thead><tbody>${s.sites.slice(0,30).map(x=>`<tr style="${x.focus?'background:#F3F6FA':''}"><td><b>${x.key}</b></td><td>${esc(x.name)}</td><td><span class="st ${SCOL[x.status]}">${SST[x.status]}</span></td><td style="text-align:right;${mono}">${km2(x.conf)}km</td><td style="text-align:right;${mono}">${km2(x.max)}km</td><td>${x.need.length?x.need.join(', '):'—'}</td><td>${mk(x)}</td></tr>`).join('')||'<tr><td colspan="7" style="color:#51627A">기준을 만족하는 후보지가 없습니다</td></tr>'}</tbody></table>
   <h2>Ⅳ. 구간 판정 요약 <small>${esc(s.critName)}</small></h2><div class="grid4"><div><small>충족</small><b>${s.cnt.ok}구간</b></div><div><small>제약</small><b>${s.cnt.bad}구간</b></div><div><small>미확인</small><b>${s.cnt.unk}구간</b></div><div><small>충족 구간 총연장</small><b>${kmf(s.km)}km</b></div></div>
   <p style="margin-top:12px;line-height:1.8">폭 ${c.w.toFixed(1)}m 이상, 경사 ${c.s.toFixed(1)}% 이하, 단차 ${c.d.toFixed(1)}cm 이하, 장애물 없음으로 판정했습니다. 충족 구간은 ${s.comps}개 연결망으로 나뉘며, 가장 큰 연결망의 총연장은 ${kmf(s.largest)}km입니다. 연결망 총연장은 이어진 구간 길이의 합이며, 한 번에 이어서 달릴 수 있는 거리가 아닙니다.</p>
   ${s.after?(()=>{const B=s.before,A=s.after,d=(a,b,f)=>`${f(a)} → ${f(b)}${a===b?' <small style="color:#51627A">(변화 없음)</small>':''}`;return `<h2>Ⅴ. 정비 전후 비교 (시뮬레이션) <small>${s.mods.map(m=>modName(m)).join(' · ')} (가정 적용)</small></h2><p style="line-height:1.7;margin-bottom:8px">Ⅰ~Ⅳ·Ⅵ~Ⅶ은 <b>현재 데이터 상태</b>이며, 이 절만 정비 가정 후 상태를 비교합니다.</p><table><thead><tr><th>지표</th><th>정비 전 (현재)</th><th>정비 가정 후</th><th>설명</th></tr></thead><tbody><tr><td>조건 충족 후보지</td><td colspan="2">${d(B.go,A.go,x=>x+'곳')}</td><td>최대 충족 연결망이 최소 규모 이상</td></tr><tr><td>충족 구간 총연장</td><td colspan="2">${d(B.km,A.km,fmtL)}</td><td>연결 여부와 무관한 합계</td></tr><tr><td>최대 충족 연결망</td><td colspan="2">${d(B.largest,A.largest,fmtL)}</td><td>이어진 충족 구간 연장 합 · 연속 운행거리 아님</td></tr><tr><td>최대 잠재 연결망</td><td colspan="2">${d(B.pot,A.pot,fmtL)}</td><td>충족+미확인 · 미확인은 통과 여부 모름</td></tr><tr><td>충족 구간 수</td><td colspan="2">${d(B.cnt.ok,A.cnt.ok,x=>x+'개')}</td><td></td></tr></tbody></table><p style="margin-top:10px;color:#51627A;line-height:1.7">같은 데이터·같은 운행조건으로 계산한 시뮬레이션입니다. 계획값이 들어간 충족 구간 ${s.plan}개는 실제 확인값이 아닙니다. 공사 가능 여부와 비용은 포함하지 않았습니다.${(s.fixIds||[]).length?` 선택 정비 가정 구간: ${s.fixIds.join(', ')}.`:''}</p>`})():`<h2>Ⅴ. 정비 전후 비교 (시뮬레이션)</h2><p style="color:#51627A">정비 가정 없이 현재 상태로 분석했습니다.</p>`}
   ${s.prio&&s.prioG?`<h2>Ⅴ-2. 정비 검토 목록 (시뮬레이션) <small>운행 제약 판정 ${s.prioN}개 구간 = 확인된 제약 ${s.prioG.conf} · 현장 확인 필요 ${s.prioG.check} · 데이터 검증 대상 ${s.prioG.verify}</small></h2><p style="line-height:1.8;margin-bottom:10px">확인된 제약은 공개 자료·현장 실측으로 기준 미달이 확인된 구간, 현장 확인 필요는 샘플·추정값으로만 제약이 나온 구간(실제 정비 필요 여부 미확인), 데이터 검증 대상은 비정상 추정값(경사 20% 초과 추정 등)이 있어 정비 권고에서 뺀 구간입니다. 순위는 분류 안에서 정비를 가정할 때 늘어나는 잠재 연결망(충족+미확인) 증가분 순이며, 연결망 연장은 실제 연속 운행거리가 아닙니다. 관리 유형은 추정값입니다. 관리 유형별 제약 연장: ${s.mgrKm.map(([n,v])=>n+' '+fmtL(v)).join(' · ')}.</p><table><thead><tr><th>분류</th><th>순위</th><th>구간</th><th>관리 유형(추정)</th><th>제약 내용</th><th>판정 근거</th><th>필요 조치</th><th style="text-align:right">증가분</th></tr></thead><tbody>${s.prio.map(x=>`<tr><td>${PGRP[x.grp][0]}</td><td style="${mono}">${x.rank??''}</td><td style="${mono}"><b>${x.id}</b>${x.name?' '+esc(x.name):''}</td><td>${x.mgr}</td><td>${esc(x.reason)}</td><td>${x.src}</td><td>${x.fix}</td><td style="text-align:right;${mono}">${x.grp==='verify'?'—':x.gain>0?'+'+fmtL(x.gain):'—'}</td></tr>`).join('')||'<tr><td colspan="8" style="color:#51627A">제약 구간이 없습니다</td></tr>'}</tbody></table><p style="font-size:13px;color:#51627A">분류별 상위(확인·현장 확인 15개, 데이터 검증 10개)만 싣습니다. 전체 목록은 화면에서 CSV·GeoJSON으로 내려받을 수 있습니다.</p>`:''}
   <h2>Ⅵ. 제약·미확인 구간 <small>${s.nonOk}개${s.nonOk>s.rows.length?' 중 '+s.rows.length+'개 표시':''}</small></h2><table><thead><tr><th>구간</th><th>판정</th><th>사유</th><th style="text-align:right">연장</th></tr></thead><tbody>${s.rows.map(x=>`<tr><td style="${mono}"><b>${x.id}</b></td><td><span class="st ${x.st}">${ST[x.st]}</span></td><td>${esc(x.reason)}</td><td style="text-align:right;${mono}">${x.len}m</td></tr>`).join('')||'<tr><td colspan="4" style="color:#51627A">해당 구간 없음</td></tr>'}</tbody></table>
   <h2>Ⅶ. 현장조사 대상 <small>후보지 안에서 샘플·추정·결측·이상값이 있는 구간</small></h2><p style="line-height:1.8">${s.vN!=null?`후보지 안 현장 확인 필요 구간 <b>${s.vN}개</b>(확인 항목: ${Object.entries(s.vc||{}).map(([c,n])=>ICL[c]+' '+n).join(' · ')||'없음'}) 중 미확인 구간 ${s.sites.reduce((t,x)=>t+(x.unkN||0),0)}개, ‘우선 조사’ ${s.sites.reduce((t,x)=>t+x.need.length,0)}개입니다. 충족으로 판정된 구간도 근거가 샘플·추정이면 현장 확인 대상에 넣었습니다.`:`후보지 안 미확인 구간 ${s.sites.reduce((t,x)=>t+(x.unkN||0),0)||'—'}개 중 ‘우선 조사’는 ${s.sites.reduce((t,x)=>t+x.need.length,0)}개입니다.`} 구간별 목록은 현장 확인 목록 화면에서 CSV로 내려받을 수 있습니다.</p>
   <h2>Ⅷ. 데이터 근거와 한계</h2><table><thead><tr><th>항목 (구간 수)</th><th style="text-align:right">현장 실측</th><th style="text-align:right">확보</th><th style="text-align:right">추정</th><th style="text-align:right">샘플</th><th style="text-align:right">미확인</th></tr></thead><tbody>${['w','s','d','o'].map(srcRow).join('')}</tbody></table>
   ${s.pub?`<p style="font-size:14px;margin-top:14px"><b>판정 데이터별 결과 비교</b> (이 보고서는 <b>${s.dataMode==='real'?'공개데이터 분석':'시연 모드(샘플 포함)'}</b> 기준)</p><table><thead><tr><th>판정 데이터</th><th style="text-align:right">충족</th><th style="text-align:right">제약</th><th style="text-align:right">미확인</th><th style="text-align:right">조건 충족 후보지</th><th style="text-align:right">추가 확인 필요</th></tr></thead><tbody><tr><td>${s.dataMode==='real'?'공개데이터만 (이 보고서)':'샘플 포함 (이 보고서, 시연용)'}</td><td style="text-align:right">${fmtN(s.cnt.ok)}</td><td style="text-align:right">${fmtN(s.cnt.bad)}</td><td style="text-align:right">${fmtN(s.cnt.unk)}</td><td style="text-align:right">${s.sites.filter(x=>x.status==='go').length}</td><td style="text-align:right">${s.sites.filter(x=>x.status!=='go').length}</td></tr><tr><td>공개데이터만 (샘플 제외)</td><td style="text-align:right">${fmtN(s.pub.cnt.ok)}</td><td style="text-align:right">${fmtN(s.pub.cnt.bad)}</td><td style="text-align:right">${fmtN(s.pub.cnt.unk)}</td><td style="text-align:right">${s.pub.go}</td><td style="text-align:right">${s.pub.cond}</td></tr></tbody></table><p style="font-size:13px;color:#51627A;margin-top:6px">단차·장애물은 공개데이터가 없어, 샘플값을 빼면 어떤 구간도 ‘충족’으로 판정되지 않습니다. 샘플 포함 결과의 충족·후보지는 실측 전까지 시연용입니다.</p>`:''}
   <ul style="font-size:14px;margin-top:12px"><li>구간 위치: ${s.dsKind==='demo'?'가상 격자(시연용)':'OpenStreetMap 보행 선형 또는 업로드 파일 — 도로 부속 보도는 차도 중심선으로 근사'}</li><li>대상 공간: ${s.space||'보도'} (계단·실내 및 제외한 유형 ${s.excl||0}개 구간은 분석에서 뺐습니다)</li><li>구간 연결은 공간정보상 노드 기준이며, 횡단시설 등 실제 통행 가능 여부는 현장 확인이 필요합니다.</li><li>경사 추정값은 Open-Meteo 고도자료(Copernicus DEM GLO-90, 약 90m 해상도)로 구간 양끝 고도차를 계산한 평균입니다. 짧은 구간이나 하천변·지하차도처럼 높이가 급히 바뀌는 곳은 오차가 크며, 추정 경사 20% 초과 ${fmtN(s.slopeOut||0)}개 구간은 이상값일 가능성이 높아 현장 확인이 필요합니다.</li><li>값이 없는 항목은 통과로 보지 않고 미확인으로 처리했습니다.</li><li>본 분석은 물리적 공간조건 기반 사전 적합성 검토이며, <b>최종 운행 여부는 안전성·법적 요건과 현장 실증으로 결정</b>합니다.</li><li>노면 결빙·적설, 보행 혼잡, 로봇 주행 성능, 운행안전인증, 법적 운행허가는 분석하지 않았습니다.</li></ul>
   <h2>Ⅸ. 조치 계획(후속 검토)</h2><ol style="line-height:1.9;font-size:14px;margin-left:18px"><li>도입 예정 로봇의 실제 제원(최소 통행 폭·등판 경사·극복 단차)을 확보해 운행조건을 다시 설정</li><li>우선 조사 구간의 폭·단차·장애물 현장 실측 후 결과 반영(CSV 업로드)</li><li>정비 검토 목록 상위 구간의 실제 관리기관(도로관리청·공원 관리기관 등) 확인과, 진행 중인 보도·가로시설물 정비 대상지와 겹치는지 확인</li><li>겹치는 구간은 정비 설계 시 로봇 통과 기준(폭·단차·경사·장애물) 반영 여부를 담당 부서와 협의</li><li>공공 보행 데이터(보도 폭·지장물 등) 확보 가능성 검토 및 샘플 데이터 대체</li><li>정비 전후 비교는 시뮬레이션이므로, 실제 정비 후 현장 측정으로 효과를 확인</li></ol></div>`;
  return shell([['운행환경 분석','#/sites'],['보고서']],esc(r.title),`${r.date} 작성 시점의 결과입니다. 이후 조건이나 조사값이 바뀌어도 이 보고서는 바뀌지 않습니다.`,`<button class="btn" data-go="#/sites">분석으로 돌아가기</button><button class="btn solid" data-act="print">PDF로 저장 (인쇄)</button>`,`<div class="scroll" style="flex:1;padding:0 0 24px">${doc}</div>`);
}
/* ---- states ---- */
/* ---- settings popover ---- */
function popHTML(){return `<h4>설정<button class="btn sm ghost" data-act="closePop">닫기</button></h4>
 <div class="g"><div>화면 모드</div><div class="seg">${[['dark','다크'],['light','라이트'],['contrast','고대비']].map(([k,n])=>`<button class="${S.theme===k?'on':''}" data-act="theme" data-arg="${k}">${n}</button>`).join('')}</div></div>
`}
