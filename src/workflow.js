/* ============ 서울시 표준분석모델 업무 흐름: 분석 신청 · 자치구 현황 · 분석 이력 ============ */
/* 로봇 유형 프리셋. 실제 제원이 공개되지 않은 로봇은 '시연 가정값'으로 표기한다. */
const ROBOTS=[
  {k:'snow',n:'제설로봇',tag:'시연 가정값 · 실제 제원 아님',w:1.2,s:5,d:2,
   note:'서울시설공단이 추진 중인 제설로봇 개발사업에서 출발한 시나리오용 가정값입니다. 해당 로봇의 실제 제원(공개되지 않음)이 아니며, 청계천은 확정된 실증 경로가 아닙니다. 이 데모와 해당 사업 사이에 협력 관계는 없습니다.'},
  {k:'patrol',n:'순찰로봇',tag:'시연 가정값 · 실제 제원 아님',w:1.0,s:6,d:2,
   note:'강남구 로봇(AI) 테스트베드에서 실증 중인 실외 순찰로봇을 참고한 시나리오용 가정값입니다. 해당 로봇의 실제 제원이 아니며, 이 데모와 강남구·실증기업 사이에 협력 관계는 없습니다.'},
  {k:'cert',n:'인증 시험항목 참고값',tag:'참고값 · 인증 판정 아님',w:1.0,s:8.7,d:3,
   note:'산업통상자원부 실외이동로봇 운행안전인증 시험항목 중 동적 안정성(경사로 5° 이상 주행, 단차 30mm 이상 통과)을 경로 판정 기준으로 빌려 쓴 참고값입니다. 인증 시험은 로봇의 성능을 보는 것이며, 이 분석은 운행안전인증 적합 여부를 판정하지 않습니다. 통행 폭 1.0m는 근거 없는 가정값입니다.'},
  {k:'custom',n:'직접 입력',tag:'사용자 입력',w:null,s:null,d:null,note:'도입 예정 로봇의 제원을 직접 입력합니다.'}];
const PURPOSES=[
  {k:'fix',n:'보도·가로시설물 정비 검토',bg:'보도·가로시설물 정비를 계획할 때, 로봇 운행을 가로막는 제약 구간과 정비 검토 대상을 함께 확인하기 위함'},
  {k:'pilot',n:'로봇 운행 구간 주변 정비 검토',bg:'로봇이 다니거나 다닐 예정인 공간 주변에서 정비 전후 운행환경 변화를 검토하기 위함'},
  {k:'expand',n:'자치구별 운행환경 비교',bg:'같은 운행조건으로 서울시·자치구 단위 운행환경을 비교하기 위함'}];
const REQ_ORGS=()=>['서울특별시 보행환경개선과','서울특별시 (기타 부서)','서울시설공단'].concat(GU.map(g=>g[0]));
const REQ_AREAS=()=>[['corr:cgc','청계천 산책로 일대 (제설로봇 시나리오)','제설로봇 실증 현장으로 언론에 거론된 곳 · 확정된 실증 경로가 아니며 실증 구간이 공개되지 않아 하천 전 구간을 시연 범위로 씀 · 실제 정비 대상지 여부 확인 안 됨'],['fav:yd735','영동대로 735 일대 (순찰로봇 시나리오)','강남구가 공개한 순찰로봇 실증 위치(영동대로 735) 주변 약 700m 사각 범위 · 실제 실증 경로와 정비 대상지 일치 여부 확인 안 됨'],['fav:dosan','도산공원 주변 (순찰로봇 시나리오)','강남구가 공개한 공원 순찰로봇 실증 장소 주변 약 700m 사각 범위 · 공원은 공원 관리기관, 주변 보도는 도로관리청 소관으로 관리 주체가 다를 수 있음'],['scope:all','서울특별시 전체','25개 자치구']].concat(GU.map(g=>['gu:'+g[0],g[0],'자치구 행정구역']));
S.reqs=[];try{S.reqs=JSON.parse(localStorage.getItem('pm-reqs')||'[]')}catch(e){}
try{const rp=JSON.parse(localStorage.getItem('pm-reports')||'[]');if(Array.isArray(rp)&&rp.length&&!S.reports.length)S.reports=rp}catch(e){}
function saveReports(){try{localStorage.setItem('pm-reports',JSON.stringify(S.reports.slice(0,30)))}catch(e){}}
S.reqDraft=S.reqDraft||{org:'서울특별시 보행환경개선과',purpose:'fix',area:'corr:cgc',robot:'snow',w:1.2,s:5,d:2,minLen:800,by:''};
function saveReqs(){try{localStorage.setItem('pm-reqs',JSON.stringify(S.reqs.slice(0,50)))}catch(e){}}
const purposeOf=k=>PURPOSES.find(p=>p.k===k)||PURPOSES[0];
const robotOf=k=>ROBOTS.find(r=>r.k===k)||ROBOTS[0];

function pgRequest(){
  const d=S.reqDraft,rb=robotOf(d.robot),areas=REQ_AREAS(),cur=S.req;
  const sel=(id,opts,v)=>`<select class="field" id="${id}">${opts.map(([k,n])=>`<option value="${esc(k)}" ${k===v?'selected':''}>${esc(n)}</option>`).join('')}</select>`;
  const num=(id,v,u,st,lab)=>`<label class="rq-num"><span>${lab}</span><span class="rq-in"><input class="field" id="${id}" type="number" step="${st}" value="${v??''}" ${d.robot==='custom'?'':'readonly'}><em>${u}</em></span></label>`;
  return shell([['분석 신청']],'정비 검토 분석 신청',
   '대상지와 로봇 운행조건을 정하면 운행 제약 구간, 정비 검토 목록, 정비 전후 비교(시뮬레이션)를 산출합니다.',
   `<button class="btn" data-go="#/history">분석 이력</button>`,
   `<div class="rq">
    <div class="blk rq-form">
     <div class="rq-sec"><div class="rq-body"><div class="h2">신청 정보</div>
      <div class="rq-grid"><label><span>신청 기관</span>${sel('rqOrg',REQ_ORGS().map(o=>[o,o]),d.org)}</label>
       <label><span>분석 목적</span>${sel('rqPur',PURPOSES.map(p=>[p.k,p.n]),d.purpose)}</label></div></div></div>
     <div class="rq-sec"><div class="rq-body"><div class="h2">분석 대상지</div>
      <div class="rq-grid"><label class="span2"><span>대상 지역</span>${sel('rqArea',areas.map(a=>[a[0],a[1]]),d.area)}</label></div>
      <p class="rq-note" id="rqAreaNote">${esc((areas.find(a=>a[0]===d.area)||areas[0])[2])}${d.area==='corr:cgc'?' · 하천 중심선에서 25m 이내 보행 구간(OpenStreetMap)':''}</p></div></div>
     <div class="rq-sec"><div class="rq-body"><div class="h2">로봇 운행조건</div>
      <div class="rq-robots">${ROBOTS.map(r=>`<button class="rq-rb ${r.k===d.robot?'on':''}" data-act="rqRobot" data-arg="${r.k}"><b>${r.n}</b><span class="rq-tag">${r.tag}</span><small>${r.w!=null?`폭 ${r.w.toFixed(1)}m · 경사 ${r.s}% · 단차 ${r.d}cm`:'제원 직접 입력'}</small></button>`).join('')}</div>
      <div class="rq-grid3">${num('rqW',d.w,'m 이상','0.1','최소 통행 폭')}${num('rqS',d.s,'% 이하','0.1','최대 허용 경사')}${num('rqD',d.d,'cm 이하','0.1','최대 허용 단차')}</div>
      <p class="rq-note">${esc(rb.note)} 장애물은 '없음'일 때만 통과합니다.</p>
      <div class="rq-grid"><label><span>후보지 최소 연결망 규모</span>${sel('rqLen',[['300','0.3km'],['500','0.5km'],['800','0.8km'],['1000','1.0km'],['1500','1.5km']],String(d.minLen))}</label></div></div></div>
     <div class="rq-foot"><span class="rq-note">공개데이터 분석이 기본입니다(샘플값은 분석 화면의 ‘시연 모드’에서만 사용). 실제 운행 가능 여부·안전성·운행안전인증은 판정하지 않습니다.</span><button class="btn solid" data-act="runReq">분석 실행</button></div>
    </div>
    <div class="rq-side">
     <div class="blk rq-card"><div class="h2">최근 분석 <a class="lnk" data-go="#/history">전체 보기</a></div>
      ${S.reqs.length?`<div class="rq-recent">${S.reqs.slice(0,4).map(r=>`<button class="rq-ri" data-act="openReq" data-arg="${r.id}"><b>${esc(r.areaName)}</b><span>${esc(r.org)} · ${esc(purposeOf(r.purpose).n)}</span><small>${r.at} · 조건 충족 ${r.go}곳 · 추가 확인 ${r.cond}곳</small></button>`).join('')}</div>`:'<p class="rq-note" style="margin-top:10px">아직 실행한 분석이 없습니다.</p>'}</div>
     ${cur?`<div class="blk rq-card"><div class="h2">현재 결과</div><p class="rq-note" style="margin-top:8px">${esc(cur.areaName)} · ${esc(robotOf(cur.robot).n)}</p><div class="btns" style="margin-top:12px;display:flex;gap:8px"><button class="btn sm" data-go="#/priority">정비 검토 목록</button><button class="btn sm" data-go="#/scenarios">정비 전후 비교</button></div></div>`:''}
    </div></div>`)}
function rqRead(){const d=S.reqDraft,v=id=>$('#'+id)?$('#'+id).value:null;
  d.org=v('rqOrg')||d.org;d.purpose=v('rqPur')||d.purpose;d.area=v('rqArea')||d.area;d.minLen=+(v('rqLen')||d.minLen);
  if(d.robot==='custom'){['w','s','d'].forEach(k=>{const x=parseFloat(v('rq'+k.toUpperCase()));if(!isNaN(x))d[k]=x})}}
function rqRobot(k){rqRead();const d=S.reqDraft,r=robotOf(k);d.robot=k;if(r.w!=null){d.w=r.w;d.s=r.s;d.d=r.d}render()}
function runReq(){rqRead();const d=S.reqDraft;
  if([d.w,d.s,d.d].some(x=>x==null||isNaN(x)||x<0)){toast('운행조건을 모두 숫자로 입력해 주세요');return}
  S.w=Math.round(d.w*10)/10;S.s=Math.round(d.s*10)/10;S.d=Math.round(d.d*10)/10;S.minLen=d.minLen;S.site=null;S._noSite=false;
  const an=(REQ_AREAS().find(a=>a[0]===d.area)||[])[1]||d.area;
  ACT.area(d.area);
  setTimeout(()=>{refreshSL();const go=SL.sites.filter(s=>s.status==='go').length,cond=SL.sites.length-go;
    const n=S.reqs.length+1,id='REQ-'+today.replace(/\./g,'')+'-'+String(n).padStart(3,'0');
    const r={id,at:today+' '+new Date().toTimeString().slice(0,5),org:d.org,purpose:d.purpose,area:d.area,areaName:scopeName(),robot:d.robot,crit:{w:S.w,s:S.s,d:S.d},minLen:S.minLen,mode:S.dataMode==='real'?'real':'demo',go,cond,segs:SEGS.length,km:Math.round(SEGS.reduce((t,s)=>t+s.len,0)/100)/10,reports:[]};
    S.reqs.unshift(r);S.req=r;saveReqs();toast(`분석을 실행했습니다 · 조건 충족 후보지 ${go}곳`);render()},60)}
function openReq(id){const r=S.reqs.find(x=>x.id===id);if(!r)return;S.reqDraft={...S.reqDraft,org:r.org,purpose:r.purpose,area:r.area,robot:r.robot,w:r.crit.w,s:r.crit.s,d:r.crit.d,minLen:r.minLen};
  S.w=r.crit.w;S.s=r.crit.s;S.d=r.crit.d;S.minLen=r.minLen;S.req=r;setDataMode(r.mode==='real'?'real':'demo');S.site=null;ACT.area(r.area);if(route().p[0]!=='sites')location.hash='#/sites'}

/* 자치구 현황: 같은 운행조건으로 서울 전체를 계산해 25개 구를 비교 */
function districtStats(){
  const keep=S.scope,keepSel=S.site;S.scope=null;applySpace();const c=compute(),sl=siteList();
  const st={};GU.forEach(([n])=>st[n]={n,segs:0,km:0,ok:0,okKm:0,unk:0,bad:0,go:0,cond:0,demoKm:0,needs:0,wObs:0});
  SEGS.forEach(s=>{const x=st[s.gu];if(!x)return;const r=c.res[s.id];x.segs++;x.km+=s.len;x[r.st]++;if(s.src&&s.src.w==='obs')x.wObs++;if(r.st==='ok'){x.okKm+=s.len;if(r.trust!=='field'&&r.trust!=='obs'&&r.trust!=='est')x.demoKm+=s.len}});
  sl.sites.forEach(si=>{const g={};si.ids.forEach(i=>{const s=BYID[i];g[s.gu]=(g[s.gu]||0)+s.len});const top=Object.entries(g).sort((a,b)=>b[1]-a[1])[0];if(!top||!st[top[0]])return;st[top[0]][si.status==='go'?'go':'cond']++;st[top[0]].needs+=si.need.length});
  S.scope=keep;applySpace();S.site=keepSel;
  return Object.values(st)}
function pgDistricts(){
  if(DS.key!=='seoul:all')return shell([['자치구 현황']],'자치구 현황','서울 전체 데이터를 불러온 뒤 사용할 수 있습니다.','','');
  const L=districtStats().sort((a,b)=>b.okKm-a.okKm),mx=Math.max(...L.map(x=>x.okKm))||1,T=L.reduce((t,x)=>({go:t.go+x.go,cond:t.cond+x.cond,ok:t.ok+x.okKm,km:t.km+x.km}),{go:0,cond:0,ok:0,km:0});
  const pct=(a,b)=>b?Math.round(a/b*100):0;
  return shell([['자치구 현황']],'자치구별 로봇 운행환경 현황',
   `${condText()} · 최소 연결망 ${(S.minLen/1000).toFixed(1)}km · 판정 데이터: ${modeLabel()[0]}. 행을 누르면 그 자치구로 분석합니다.`,
   `<button class="btn" data-go="#/request">조건 바꿔 분석 신청</button>`,
   `<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:16px">
    <div class="blk scroll" style="flex:1;padding:6px 8px 14px"><table class="t dt"><thead><tr><th>자치구</th><th>충족 구간 연장</th><th style="text-align:right">조건 충족 후보지</th><th style="text-align:right">추가 확인 필요</th><th style="text-align:right">우선 조사 구간</th><th style="text-align:right">미확인 비율</th><th style="text-align:right">보도 폭 공개값 확보율</th><th style="text-align:right">분석 구간</th></tr></thead><tbody>
     ${L.map(x=>`<tr class="click" data-act="area" data-arg="gu:${x.n}"><td><b>${x.n}</b></td><td><div class="dbar"><i style="width:${(x.okKm/mx*100).toFixed(1)}%"></i><span>${kmf(x.okKm)}km</span></div></td><td class="mono" style="text-align:right">${x.go}</td><td class="mono" style="text-align:right">${x.cond}</td><td class="mono" style="text-align:right">${fmtN(x.needs)}</td><td class="mono" style="text-align:right">${pct(x.unk,x.segs)}%</td><td class="mono" style="text-align:right">${pct(x.wObs,x.segs)}%</td><td class="mono" style="text-align:right">${fmtN(x.segs)}</td></tr>`).join('')}</tbody><tfoot><tr><td><b>서울 전체</b></td><td><span class="mono">${kmf(T.ok)}km</span><span class="sub"> / ${kmf(T.km)}km</span></td><td class="mono" style="text-align:right">${fmtN(T.go)}</td><td class="mono" style="text-align:right">${fmtN(T.cond)}</td><td colspan="4"></td></tr></tfoot></table></div><p class="fnote">보도 폭 공개값 확보율: OpenStreetMap에 폭 정보가 있는 구간의 비율입니다. 단차·장애물은 모든 자치구가 샘플값입니다.</p></div>`)}

/* 분석 이력 */
function pgHistory(){
  const rows=S.reqs;
  return shell([['분석 이력']],'분석 이력','실행한 분석과 만든 보고서입니다. 시연에서는 이 브라우저에만 저장되며, 실제 구축 시 기관 계정별로 서버에 보관합니다.',
   `<button class="btn solid" data-go="#/request">새 분석 신청</button>`,
   `<div class="blk scroll" style="flex:1;padding:6px 8px 14px">${rows.length?`<table class="t"><thead><tr><th>신청 번호</th><th>실행 일시</th><th>신청 기관</th><th>분석 목적</th><th>대상 지역</th><th>로봇 운행조건</th><th style="text-align:right">결과</th><th>보고서</th><th></th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td class="mono"><b>${r.id}</b></td><td class="mono">${r.at}</td><td>${esc(r.org)}</td><td>${esc(purposeOf(r.purpose).n)}</td><td>${esc(r.areaName)}</td><td>${esc(robotOf(r.robot).n)}<div class="sub">폭 ${r.crit.w.toFixed(1)}m · 경사 ${r.crit.s.toFixed(1)}% · 단차 ${r.crit.d.toFixed(1)}cm · ${(r.minLen/1000).toFixed(1)}km · ${r.mode==='real'?'공개데이터 분석':'시연 모드(샘플)'}</div></td><td style="text-align:right;white-space:nowrap">충족 ${r.go} · 확인 ${r.cond}</td><td>${(r.reports||[]).filter(id=>allReports().some(x=>x.id===id)).map(id=>`<a class="lnk" data-go="#/report/${id}">${id}</a>`).join('<br>')||'<span class="sub">—</span>'}</td><td><button class="btn sm" data-act="openReq" data-arg="${r.id}">결과 열기</button></td></tr>`).join('')}</tbody></table>`
    :`<div class="ph" style="margin:40px auto;max-width:520px;padding:40px;flex-direction:column;gap:12px"><b>아직 실행한 분석이 없습니다</b><button class="btn solid" data-go="#/request">분석 신청하기</button></div>`}</div>`)}
