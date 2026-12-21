/* ============ 운행 적합성 분석: 공통 분석 조건 패널 + 결과 탭(후보지/구간) ============ */
const DEFC={w:1.2,s:5,d:2.0,minLen:800};
const condText=(c=crit())=>`폭 ${c.w.toFixed(1)}m 이상 · 경사 ${c.s.toFixed(1)}% 이하 · 단차 ${c.d.toFixed(1)}cm 이하 · 장애물 없음`;
const fmtN=n=>Number(n||0).toLocaleString();
/* 반올림 합이 정확히 100이 되도록(최대 잔여 방식) */
function pct3(a){const t=a.reduce((x,y)=>x+y,0);if(!t)return a.map(()=>0);const raw=a.map(v=>v/t*100),fl=raw.map(Math.floor);let r=100-fl.reduce((x,y)=>x+y,0);
  raw.map((v,i)=>[v-fl[i],i]).sort((x,y)=>y[0]-x[0]).slice(0,r).forEach(([,i])=>fl[i]++);return fl}
const CRIT_UI={w:['최소 통행 폭','m',0.5,3,0.1,1],s:['최대 허용 경사','%',0,15,0.5,1],d:['최대 허용 단차','cm',0,10,0.5,1],minLen:['최소 연결망 규모','km',0.1,10,0.1,1]};
const critVal=k=>k==='minLen'?S.minLen/1000:S[k];
function numRow(k){const [lab,u,a,b,st]=CRIT_UI[k];
  return `<div class="nrow"><label for="ci-${k}">${lab}</label><div class="stp"><button data-act="nudge" data-arg="${k}:-1" aria-label="${lab} 낮추기">−</button><input id="ci-${k}" type="number" data-crit="${k}" min="${a}" max="${b}" step="${st}" value="${critVal(k).toFixed(1)}"><span class="u">${u}</span><button data-act="nudge" data-arg="${k}:1" aria-label="${lab} 높이기">+</button></div></div>`}
function areaOptions(){const sc=S.scope;
  if(DS.key==='seoul:all')return `<option value="scope:all" ${!sc?'selected':''}>서울특별시 전체</option><option value="corr:cgc" ${sc&&sc.corr==='cgc'?'selected':''}>청계천 산책로 일대 (제설로봇 시나리오)</option><option value="fav:yd735" ${S.areaKey==='fav:yd735'?'selected':''}>영동대로 735 일대 (순찰로봇 시나리오)</option><option value="fav:dosan" ${S.areaKey==='fav:dosan'?'selected':''}>도산공원 주변 (순찰로봇 시나리오)</option>${sc&&sc.bbox&&!['fav:yd735','fav:dosan'].includes(S.areaKey)?`<option value="" selected>${esc(sc.n||'지도 범위')} (직접 지정)</option>`:''}${GU.map(([n])=>`<option value="gu:${n}" ${sc&&sc.gu===n?'selected':''}>${n}</option>`).join('')}`;
  const ak=S.areaKey,real=DS.kind==='real';
  return `${!real?'<option value="" selected>분석 지역 선택</option>':''}${ak.startsWith('view:')?'<option value="" selected>지도 범위 (직접 지정)</option>':''}${GU.map(([n])=>`<option value="gu:${n}" ${real&&ak==='gu:'+n?'selected':''}>${n}</option>`).join('')}`}
function reqChip(){return S.req?`<div class="cp-req"><span class="mono">${S.req.id}</span><span>${esc(S.req.org)} · ${esc(purposeOf(S.req.purpose).n)}</span><span>${esc(robotOf(S.req.robot).n)} (${esc(robotOf(S.req.robot).tag)})</span>${(S.req.crit.w!==S.w||S.req.crit.s!==S.s||S.req.crit.d!==S.d||S.req.minLen!==S.minLen||(S.req.mode||'demo')!==(S.dataMode==='real'?'real':'demo')||scopeName()!==S.req.areaName)?'<span class="cp-chg">신청 조건에서 바뀐 상태 · 신청 기록과 결과가 다를 수 있음</span>':''}</div>`:`<div class="cp-req"><span>신청 없이 직접 분석 중</span><a class="lnk" data-go="#/request">분석 신청</a></div>`}
function condPanel(){
  return `<aside class="panel" id="left">
   <div class="cp-h">분석 조건</div><div id="cpReq">${reqChip()}</div>
   <div class="cp-g"><div class="cp-l">분석 지역</div>
     <select class="field" data-sel="area" id="cpArea" aria-label="분석 지역">${areaOptions()}</select>
     <button class="btn sm cp-wide" data-act="viewArea" title="지금 지도에 보이는 사각형 범위만 분석합니다">지금 보이는 지도 범위만 분석</button>
     <div class="cp-n" id="cpScope"></div></div>
   <div class="cp-g"><div class="cp-l"><span>운행조건</span><button class="lnk" data-act="resetCrit">기본값 복원</button></div>
     ${numRow('w')}${numRow('s')}${numRow('d')}
     <div class="cp-n">장애물은 ‘없음’일 때만 통과합니다. 기본값(폭 1.2m·경사 5%·단차 2cm)은 시연용 가정값이며 제조사 제원이나 인증 기준이 아닙니다.</div></div>
   <div class="cp-g"><div class="cp-l">판정 데이터</div><div class="seg" role="radiogroup" aria-label="판정 데이터"><button class="${S.dataMode!=='real'?'on':''}" data-act="dataMode" data-arg="demo" role="radio" aria-checked="${S.dataMode!=='real'}">시연 모드 (가상 실측)</button><button class="${S.dataMode==='real'?'on':''}" data-act="dataMode" data-arg="real" role="radio" aria-checked="${S.dataMode==='real'}">공개데이터 분석 (기본)</button></div><div class="cp-n">${S.dataMode==='real'?'기본 분석입니다. 공개데이터만 씁니다. 단차·장애물 공개데이터가 없어 현장 실측 전에는 ‘충족’ 판정이 나오지 않고 ‘확인 불가(미확인)’로 남으며, 제약은 공개 폭 자료와 경사 추정값으로만 판정합니다.':'시연 모드입니다. 현장 확인 대상에 넣은 가상 실측값으로 결과가 어떻게 갱신되는지 보여 줍니다. 가상값은 실제 조사 결과가 아닙니다.'}</div></div>
   <div class="cp-g"><div class="cp-l">대상 공간</div><div id="cpSpace" class="cp-checks"></div><div class="cp-n">계단·육교·실내·지하는 항상 제외합니다.</div></div>
   <div class="cp-g" style="border-bottom:0">${numRow('minLen')}<div class="cp-n">충족 구간이 이 길이 이상 이어진 곳을 후보지로 봅니다.</div></div>
  </aside>`}
function updCond(){if(!$('#cpSpace'))return;if($('#cpReq'))$('#cpReq').innerHTML=reqChip();
  ['w','s','d','minLen'].forEach(k=>{const e=$('#ci-'+k);if(e&&document.activeElement!==e)e.value=critVal(k).toFixed(1);
    const isDef=k==='minLen'?S.minLen===DEFC.minLen:S[k]===DEFC[k];e&&e.classList.toggle('chg',!isDef)});
  const sel=$('#cpArea');if(sel)sel.innerHTML=areaOptions();
  const tot=SEGS.reduce((a,s)=>a+s.len,0);
  $('#cpScope').innerHTML=DS.kind==='real'?`분석 대상 <b>${fmtN(SEGS.length)}</b>구간 · ${fmtN(+(tot/1000).toFixed(1))}km${EXCL.length?` <span>(제외 ${fmtN(EXCL.length)})</span>`:''}`:'시연용 가상 격자';
  const kc={};DS.segs.forEach(s=>{if(!inScope(s))return;const k=s.kind||'sidewalk';kc[k]=(kc[k]||0)+1});
  $('#cpSpace').innerHTML=['sidewalk','plaza','park','trail'].filter(k=>kc[k]||k==='sidewalk').map(k=>{const on=S.spaceTypes[k]!==false;return `<button class="ck ${on?'on':''}" data-act="spaceType" data-arg="${k}" role="checkbox" aria-checked="${on}"><span class="cb ${on?'on':''}"></span>${KIND[k]}<b>${fmtN(kc[k]||0)}</b></button>`}).join('');}
let _rc=null;
function recalc(){clearTimeout(_rc);_rc=setTimeout(()=>{const p=route().p[0];if(p==='sites')updSites();else if(p==='analysis')updAnalysis()},260)}
function setCrit(k,v){const [,,a,b]=CRIT_UI[k];if(isNaN(v))return;v=Math.min(b,Math.max(a,Math.round(v*10)/10));if(k==='minLen')S.minLen=Math.round(v*1000);else S[k]=v;updCond();recalc()}
function resTabs(on){return `<div class="vt" role="tablist"><a class="${on==='sites'?'on':''}" data-go="#/sites" role="tab">후보지</a><a class="${on==='analysis'&&S.filter!=='bad'?'on':''}" data-go="#/analysis" data-act="filter" data-arg="all" role="tab">구간</a><a class="${on==='analysis'&&S.filter==='bad'?'on':''}" data-act="badTab" role="tab">운행 제약 구간</a></div>`}
const rFoot=()=>`<div class="rfoot2"><button class="btn" data-go="#/survey">현장 확인 목록</button><button class="btn solid" data-act="newReport">보고서 만들기</button></div>`;
/* 후보지 이름 식별: 같은 이름이 겹치면 구청 기준 방향·거리로 구분(실제 좌표에서 계산) */
function siteWhere(si){const s0=BYID[si.ids[0]];const g=GU.find(x=>x[0]===s0.gu);if(!g)return '';
  const ms=si.ids.map(i=>midOf(BYID[i])),y=ms.reduce((a,p)=>a+p[0],0)/ms.length,x=ms.reduce((a,p)=>a+p[1],0)/ms.length;
  const dy=(y-g[1])*111,dx=(x-g[2])*88.2,d=Math.hypot(dx,dy);if(d<0.3)return '구청 인근';
  const ang=Math.atan2(dy,dx)*180/Math.PI,dir=['동','북동','북','북서','서','남서','남','남동'][Math.round(((ang+360)%360)/45)%8];return `구청 ${dir}쪽 ${d.toFixed(1)}km`}
