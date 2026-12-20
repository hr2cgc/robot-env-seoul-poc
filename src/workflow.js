/* ============ 서울시 표준분석모델 업무 흐름: 분석 신청 · 자치구 현황 · 분석 이력 ============ */
/* 로봇 유형 프리셋. 실제 제원이 공개되지 않은 로봇은 '시연 가정값'으로 표기한다. */
const ROBOTS=[
  {k:'snow',n:'제설로봇',tag:'시연 가정값',w:1.2,s:5,d:2,
   note:'서울시설공단·한양대 공동개발 중인 반자율주행 제설로봇을 염두에 둔 가정값입니다. 실제 제원은 공개되지 않았으며, 확보되면 교체합니다.'},
  {k:'cert',n:'실외이동로봇 인증 시험 기준',tag:'참고값',w:1.0,s:8.7,d:3,
   note:'실외이동로봇 운행안전인증 시험항목 중 경사 5°(약 8.7%) 등판, 단차 30mm 통과를 참고했습니다. 통행 폭은 인증 기준이 없어 1.0m로 가정했습니다.'},
  {k:'custom',n:'직접 입력',tag:'사용자 입력',w:null,s:null,d:null,note:'도입 예정 로봇의 제원을 직접 입력합니다.'}];
const PURPOSES=[
  {k:'pilot',n:'로봇 실증 대상지 검토',bg:'로봇 실증사업 추진에 앞서, 실증 후보 공간의 물리적 운행환경(폭·경사·단차·장애물)을 사전 검토하기 위함'},
  {k:'fix',n:'보행환경 개선 우선순위 검토',bg:'로봇 운행을 가로막는 보행공간 제약 구간을 찾아 시설 개선 우선순위를 검토하기 위함'},
  {k:'expand',n:'로봇 서비스 확대 지역 검토',bg:'로봇 서비스를 확대할 수 있는 지역을 서울시·자치구 단위로 비교 검토하기 위함'}];
const REQ_ORGS=()=>['서울특별시 (본청)','서울시설공단'].concat(GU.map(g=>g[0]));
const REQ_AREAS=()=>[['corr:cgc','청계천 산책로 일대','서울시설공단 AI 제설로봇 실증 검토 현장 중 하나'],['scope:all','서울특별시 전체','25개 자치구']].concat(GU.map(g=>['gu:'+g[0],g[0],'자치구 행정구역']));
S.reqs=[];try{S.reqs=JSON.parse(localStorage.getItem('re-reqs')||'[]')}catch(e){}
try{const rp=JSON.parse(localStorage.getItem('re-reports')||'[]');if(Array.isArray(rp)&&rp.length&&!S.reports.length)S.reports=rp}catch(e){}
function saveReports(){try{localStorage.setItem('re-reports',JSON.stringify(S.reports.slice(0,30)))}catch(e){}}
S.reqDraft=S.reqDraft||{org:'서울특별시 (본청)',purpose:'pilot',area:'corr:cgc',robot:'snow',w:1.2,s:5,d:2,minLen:800,by:''};
function saveReqs(){try{localStorage.setItem('re-reqs',JSON.stringify(S.reqs.slice(0,50)))}catch(e){}}
const purposeOf=k=>PURPOSES.find(p=>p.k===k)||PURPOSES[0];
const robotOf=k=>ROBOTS.find(r=>r.k===k)||ROBOTS[0];

function pgRequest(){
  const d=S.reqDraft,rb=robotOf(d.robot),areas=REQ_AREAS(),cur=S.req;
  const sel=(id,opts,v)=>`<select class="field" id="${id}">${opts.map(([k,n])=>`<option value="${esc(k)}" ${k===v?'selected':''}>${esc(n)}</option>`).join('')}</select>`;
  const num=(id,v,u,st,lab)=>`<label class="rq-num"><span>${lab}</span><span class="rq-in"><input class="field" id="${id}" type="number" step="${st}" value="${v??''}" ${d.robot==='custom'?'':'readonly'}><em>${u}</em></span></label>`;
  return shell([['분석 신청']],'로봇운행 적합지역 분석 신청',
   '분석 대상지와 로봇 운행조건을 정하면 공개 공간정보로 운행 적합 후보지·제약 구간·현장조사 대상을 바로 산출합니다. 결과는 분석 이력에 남고 검토 보고서로 내려받을 수 있습니다.',
   `<button class="btn" data-go="#/history">분석 이력</button>`,
   `<div class="rq">
    <div class="blk rq-form">
     <div class="rq-sec"><div class="rq-n">1</div><div class="rq-body"><div class="h2">신청 정보</div>
      <div class="rq-grid"><label><span>신청 기관</span>${sel('rqOrg',REQ_ORGS().map(o=>[o,o]),d.org)}</label>
       <label><span>분석 목적</span>${sel('rqPur',PURPOSES.map(p=>[p.k,p.n]),d.purpose)}</label></div></div></div>
     <div class="rq-sec"><div class="rq-n">2</div><div class="rq-body"><div class="h2">분석 대상지</div>
      <div class="rq-grid"><label class="span2"><span>대상 지역</span>${sel('rqArea',areas.map(a=>[a[0],a[1]]),d.area)}</label></div>
      <p class="rq-note" id="rqAreaNote">${esc((areas.find(a=>a[0]===d.area)||areas[0])[2])}${d.area==='corr:cgc'?' · 하천 중심선에서 25m 이내 보행 구간(OpenStreetMap)':''}</p></div></div>
     <div class="rq-sec"><div class="rq-n">3</div><div class="rq-body"><div class="h2">로봇 운행조건</div>
      <div class="rq-robots">${ROBOTS.map(r=>`<button class="rq-rb ${r.k===d.robot?'on':''}" data-act="rqRobot" data-arg="${r.k}"><b>${r.n}</b><span class="rq-tag">${r.tag}</span><small>${r.w!=null?`폭 ${r.w.toFixed(1)}m · 경사 ${r.s}% · 단차 ${r.d}cm`:'제원 직접 입력'}</small></button>`).join('')}</div>
      <div class="rq-grid3">${num('rqW',d.w,'m 이상','0.1','최소 통행 폭')}${num('rqS',d.s,'% 이하','0.1','최대 허용 경사')}${num('rqD',d.d,'cm 이하','0.1','최대 허용 단차')}</div>
      <p class="rq-note">${esc(rb.note)} 장애물은 '없음'일 때만 통과합니다.</p>
      <div class="rq-grid"><label><span>후보지 최소 연결망 규모</span>${sel('rqLen',[['500','0.5km'],['800','0.8km'],['1000','1.0km'],['1500','1.5km']],String(d.minLen))}</label></div></div></div>
     <div class="rq-foot"><span class="rq-note">공개 공간정보와 시연용 샘플값으로 계산합니다. 실제 운행 가능 여부·안전성은 판정하지 않습니다.</span><button class="btn solid" data-act="runReq">분석 실행</button></div>
    </div>
    <div class="rq-side">
     <div class="blk rq-card"><div class="h2">이 분석모델이 하는 일</div>
      <ol class="rq-steps"><li><b>운행 적합 후보지 산출</b><span>조건을 충족하는 보행 구간이 일정 규모 이상 이어진 곳</span></li><li><b>운행 제약 원인 확인</b><span>폭 부족·경사 초과·단차·장애물·미확인 구간과 값의 근거</span></li><li><b>현장조사 대상 선정·반영</b><span>판정을 바꿀 수 있는 미확인 구간부터 조사, 실측값 업로드</span></li><li><b>개선 효과 추정·보고서</b><span>시설 개선 가정 시 변화 추정, 검토보고서 출력</span></li></ol></div>
     <div class="blk rq-card"><div class="h2">최근 분석 <a class="lnk" data-go="#/history">전체 보기</a></div>
      ${S.reqs.length?`<div class="rq-recent">${S.reqs.slice(0,4).map(r=>`<button class="rq-ri" data-act="openReq" data-arg="${r.id}"><b>${esc(r.areaName)}</b><span>${esc(r.org)} · ${esc(purposeOf(r.purpose).n)}</span><small>${r.at} · 조건 충족 ${r.go}곳 · 추가 확인 ${r.cond}곳</small></button>`).join('')}</div>`:'<p class="rq-note" style="margin-top:10px">아직 실행한 분석이 없습니다.</p>'}</div>
     ${cur?`<div class="blk rq-card"><div class="h2">현재 결과</div><p class="rq-note" style="margin-top:8px">${esc(cur.areaName)} · ${esc(robotOf(cur.robot).n)}</p><div class="btns" style="margin-top:12px;display:flex;gap:8px"><button class="btn sm" data-go="#/sites">후보지 보기</button><button class="btn sm" data-go="#/brief">종합 현황</button></div></div>`:''}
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
    const r={id,at:today+' '+new Date().toTimeString().slice(0,5),org:d.org,purpose:d.purpose,area:d.area,areaName:an,robot:d.robot,crit:{w:S.w,s:S.s,d:S.d},minLen:S.minLen,go,cond,segs:SEGS.length,km:Math.round(SEGS.reduce((t,s)=>t+s.len,0)/100)/10,reports:[]};
    S.reqs.unshift(r);S.req=r;saveReqs();toast(`분석을 실행했습니다 · 조건 충족 후보지 ${go}곳`);render()},60)}
function openReq(id){const r=S.reqs.find(x=>x.id===id);if(!r)return;S.reqDraft={...S.reqDraft,org:r.org,purpose:r.purpose,area:r.area,robot:r.robot,w:r.crit.w,s:r.crit.s,d:r.crit.d,minLen:r.minLen};
  S.w=r.crit.w;S.s=r.crit.s;S.d=r.crit.d;S.minLen=r.minLen;S.req=r;S.site=null;ACT.area(r.area);if(route().p[0]!=='sites')location.hash='#/sites'}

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
   `같은 운행조건(${condText()})과 최소 연결망 ${(S.minLen/1000).toFixed(1)}km로 25개 자치구를 비교합니다. 행을 누르면 해당 자치구로 분석합니다. ‘보도 폭 공개값 확보율’은 OpenStreetMap에 폭 정보가 있는 구간 비율로, 낮을수록 실측·자료 확보가 더 필요합니다(단차·장애물은 모든 구가 샘플값).`,
   `<button class="btn" data-go="#/request">조건 바꿔 분석 신청</button>`,
   `<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:16px">
    <div class="blk" style="padding:18px 26px;display:grid;grid-template-columns:repeat(4,1fr);gap:20px">
     <div><div class="sub">조건 충족 후보지</div><div class="bigfig" style="font-size:30px;color:var(--ok)">${fmtN(T.go)}<span style="font-size:16px;color:var(--muted)">곳</span></div></div>
     <div><div class="sub">추가 확인 필요</div><div class="bigfig" style="font-size:30px;color:var(--unk)">${fmtN(T.cond)}<span style="font-size:16px;color:var(--muted)">곳</span></div></div>
     <div><div class="sub">충족 구간 총연장</div><div class="bigfig" style="font-size:30px">${kmf(T.ok)}<span style="font-size:16px;color:var(--muted)">km</span></div></div>
     <div><div class="sub">분석 보행공간</div><div class="bigfig" style="font-size:30px">${kmf(T.km)}<span style="font-size:16px;color:var(--muted)">km · 25개 구</span></div></div></div>
    <div class="blk scroll" style="flex:1;padding:6px 8px 14px"><table class="t dt"><thead><tr><th>자치구</th><th>충족 구간 연장</th><th style="text-align:right">조건 충족 후보지</th><th style="text-align:right">추가 확인 필요</th><th style="text-align:right">우선 조사 구간</th><th style="text-align:right">미확인 비율</th><th style="text-align:right">보도 폭 공개값 확보율</th><th style="text-align:right">분석 구간</th></tr></thead><tbody>
     ${L.map(x=>`<tr class="click" data-act="area" data-arg="gu:${x.n}"><td><b>${x.n}</b></td><td><div class="dbar"><i style="width:${(x.okKm/mx*100).toFixed(1)}%"></i><span>${kmf(x.okKm)}km</span></div></td><td class="mono" style="text-align:right;color:var(--ok)">${x.go}</td><td class="mono" style="text-align:right;color:var(--unk)">${x.cond}</td><td class="mono" style="text-align:right">${fmtN(x.needs)}</td><td class="mono" style="text-align:right">${pct(x.unk,x.segs)}%</td><td class="mono" style="text-align:right">${pct(x.wObs,x.segs)}%</td><td class="mono" style="text-align:right">${fmtN(x.segs)}</td></tr>`).join('')}</tbody></table></div></div>`)}

/* 분석 이력 */
function pgHistory(){
  const rows=S.reqs;
  return shell([['분석 이력']],'분석 이력','실행한 분석과 만든 보고서입니다. 시연에서는 이 브라우저에만 저장되며, 실제 구축 시 기관 계정별로 서버에 보관합니다.',
   `<button class="btn solid" data-go="#/request">새 분석 신청</button>`,
   `<div class="blk scroll" style="flex:1;padding:6px 8px 14px">${rows.length?`<table class="t"><thead><tr><th>신청 번호</th><th>실행 일시</th><th>신청 기관</th><th>분석 목적</th><th>대상 지역</th><th>로봇 운행조건</th><th style="text-align:right">결과</th><th>보고서</th><th></th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td class="mono"><b>${r.id}</b></td><td class="mono">${r.at}</td><td>${esc(r.org)}</td><td>${esc(purposeOf(r.purpose).n)}</td><td>${esc(r.areaName)}</td><td>${esc(robotOf(r.robot).n)}<div class="sub">폭 ${r.crit.w.toFixed(1)}m · 경사 ${r.crit.s.toFixed(1)}% · 단차 ${r.crit.d.toFixed(1)}cm · ${(r.minLen/1000).toFixed(1)}km</div></td><td style="text-align:right;white-space:nowrap"><span style="color:var(--ok)">충족 ${r.go}</span> · <span style="color:var(--unk)">확인 ${r.cond}</span></td><td>${(r.reports||[]).filter(id=>allReports().some(x=>x.id===id)).map(id=>`<a class="lnk" data-go="#/report/${id}">${id}</a>`).join('<br>')||'<span class="sub">—</span>'}</td><td><button class="btn sm" data-act="openReq" data-arg="${r.id}">결과 열기</button></td></tr>`).join('')}</tbody></table>`
    :`<div class="ph" style="margin:40px auto;max-width:520px;padding:40px;flex-direction:column;gap:12px"><b>아직 실행한 분석이 없습니다</b><button class="btn solid" data-go="#/request">분석 신청하기</button></div>`}</div>`)}
