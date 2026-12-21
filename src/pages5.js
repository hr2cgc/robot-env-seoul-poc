/* ============ 후보지 상세 / 현장 확인 ============ */
function edgeGain(si,b){const cur=SL.cur,pot=SEGS.filter(s=>cur.res[s.id].st!=='bad').map(s=>s.id).concat([b.id]);const c=components(pot).find(x=>x.ids.includes(b.id));return c?c.len-si.maxLen:0}
function pgSiteDetail(rid){
  refreshSL();const si=siteByRid(rid);
  if(!si)return `<div class="pg"><div class="blk" style="margin:120px auto;width:680px;padding:44px;text-align:center"><h2 style="font-size:24px">현재 조건에서는 후보지가 아닙니다</h2><p class="note" style="margin-top:10px;font-size:15px;line-height:1.7">운행조건이나 최소 연결망 규모를 바꾸면 후보지 구성이 달라집니다. 후보지 목록에서 다시 선택해 주세요.</p><button class="btn solid" style="margin-top:22px" data-go="#/sites">후보지 목록</button></div></div>`;
  const cur=SL.cur,c=crit(),st=si.status,org=(S.setup&&S.setup.org)||'sisul';
  const lenOf=ids=>ids.reduce((a,i)=>a+BYID[i].len,0);
  const needSet=new Set(si.need);
  const surveyRows=si.verify.slice(0,300).map(v=>`<tr><td class="mono"><a class="lnk" data-go="#/segment/${v.id}"><b>${v.id}</b></a>${needSet.has(v.id)?'<div class="sub" style="color:var(--unk);white-space:nowrap">우선 조사</div>':''}</td><td>${tag(v.st)}</td><td style="font-size:13px">${itTxt(v.it)}</td><td class="mono">${BYID[v.id].len}m</td><td class="mono">${v.gain>0?'+'+fmtL(v.gain):'—'}</td><td style="text-align:right"><button class="btn sm" data-act="survey" data-arg="${v.id}">값 입력</button></td></tr>`).join('');
  const vlen=si.verify.reduce((a,v)=>a+BYID[v.id].len,0);
  const edges=si.edgeBad.map(b=>({b,g:edgeGain(si,b),br:si.bridges.includes(b),r:cur.res[b.id]})).sort((x,y)=>y.g-x.g);
  const edgeRows=edges.map(e=>`<tr class="click" data-go="#/segment/${e.b.id}"><td class="mono"><b>${e.b.id}</b>${e.br?'<div class="sub" style="white-space:nowrap">후보지 연결</div>':''}</td><td style="color:var(--bad)">${esc(reason(e.r))}</td><td class="mono">${e.g>0?'+'+km2(e.g)+'km':'—'}</td></tr>`).join('');
  const kc={};si.ids.forEach(i=>{const k=BYID[i].kind||'sidewalk';kc[k]=(kc[k]||0)+BYID[i].len});
  const kindLine=Object.entries(kc).map(([k,l])=>`${KIND[k]} ${km2(l)}km`).join(' · ');
  const IS=new Set(si.ids),EB=new Set(si.edgeBad);const items=SEGS.map(s=>({seg:s,st:cur.res[s.id].st,op:IS.has(s.id)?1:EB.has(s)?.8:.22,site:IS.has(s.id)?si.key:'',sst:st,ssel:true}));
  const under=(P,K)=>{let s='';si.ids.forEach(i=>{const sd=BYID[i],a=P(sd.a[0]*GX,sd.a[1]*GY,1.5),b=P(sd.b[0]*GX,sd.b[1]*GY,1.5);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--${SCOL[st]})" stroke-opacity=".28" stroke-width="${58*K/.7}" stroke-linecap="round"/>`});return s};
  const mp=isoBox(780,470,items,{pad:20,padT:20,padB:20,under,focus:true});
  const lead=st==='go'?(si.unk.length?`충족 구간만으로 ${fmtL(si.conf)} 규모의 연결망이 이어져 후보 조건(${(S.minLen/1000).toFixed(1)}km)을 넘습니다. 미확인 ${si.unk.length}개 구간(${lenOf(si.unk)}m)이 충족으로 확인되면 연결망이 최대 ${km2(si.maxLen)}km까지 늘어날 수 있습니다.`:`네 항목이 모두 값으로 충족돼 ${km2(si.conf)}km 규모의 연결망을 이룹니다.`)
    :`최대 충족 연결망이 ${fmtL(si.conf)}로 기준(${(S.minLen/1000).toFixed(1)}km)에 못 미칩니다. 우선 조사 <b>${si.need.length}개 구간</b>(${lenOf(si.need)}m)이 충족으로 확인되면 조건 충족 후보지가 될 수 있습니다.`;
  const bnote=si.edgeOut.length?`<div class="blk" style="padding:12px 22px;font-size:14px;color:var(--unk)">분석 범위 경계를 넘는 구간 ${si.edgeOut.length}개(${si.edgeOut.join(', ')})가 포함되어 있습니다. 구간 중점이 범위 안에 있어 포함됐으며, 일부는 범위 밖까지 이어집니다. 데이터상 소속: ${[...new Set(si.edgeOut.map(i=>BYID[i].gu))].join('·')}.</div>`:'';
  const lead2=(si.vc.demo||si.vc.est||si.vc.miss||si.vc.anom)?' 단, 판정에 샘플·추정·결측 항목이 있어 현장 확인 전까지 확정 결과가 아닙니다.':'';
  return shell([['운행환경 분석','#/sites'],['후보지 '+si.key]],`후보지 ${si.key} · ${esc(si.name)} <span style="vertical-align:middle;margin-left:10px"><span class="tag lg ${SCOL[st]}">${SST[st]}</span></span>`,lead+lead2,
   `<button class="btn" data-act="siteOnMap" data-arg="${si.rid}">지도에서 보기</button><button class="btn solid" data-act="siteReport" data-arg="${si.rid}">보고서 만들기</button>`,
   `<div class="scroll" style="flex:1;min-width:0;display:flex;flex-direction:column;gap:16px;padding-right:4px">${bnote}
    <div class="blk" style="padding:18px 26px;display:grid;grid-template-columns:repeat(4,1fr);gap:20px">
     <div><div class="sub">최대 충족 연결망</div><div class="bigfig" style="font-size:30px">${fmtL(si.conf)}</div><div class="sub" style="font-size:12px">구간 연장 합 · 연속 운행거리 아님</div></div>
     <div><div class="sub">잠재 연결망(충족+미확인)</div><div class="bigfig" style="font-size:30px">${fmtL(si.maxLen)}</div><div class="sub" style="font-size:12px">미확인이 모두 충족일 때의 최대치</div></div>
     <div><div class="sub">현장 확인 필요 <span title="샘플·추정·결측·이상값이 하나라도 있는 구간(충족 판정 구간 포함)">ⓘ</span></div><div class="bigfig" style="font-size:30px">${fmtN(si.verify.length)}<span style="font-size:16px;color:var(--muted)">/${fmtN(si.ids.length)}구간 · ${fmtL(vlen)}</span></div><div class="sub" style="font-size:12px">${Object.entries(si.vc).map(([c,n])=>ICL[c]+' '+n+'항목').join(' · ')||'확인 필요 항목 없음'}</div></div>
     <div><div class="sub">가장자리 제약 구간</div><div class="bigfig" style="font-size:30px">${si.edgeBad.length}<span style="font-size:16px;color:var(--muted)">구간</span></div></div>
     <div style="grid-column:1/-1">${rangeBar(si,Math.max(si.maxLen,S.minLen)*1.08)}<div class="sub" style="display:flex;gap:18px;margin-top:6px"><span><i class="rbk c"></i> 최대 충족 연결망</span><span><i class="rbk m"></i> 잠재 연결망(충족+미확인)</span><span><i class="rbk u"></i> 최소 연결망 규모 ${(S.minLen/1000).toFixed(1)}km</span></div></div></div>
    ${(()=>{const m=trustMix(si.ok,cur.res),tot=m.real+m.est+m.demo||1,pct=x=>Math.round(x/tot*100);return `<div class="blk" style="padding:18px 22px"><div class="h2">판정 근거 <span class="sub">운행조건 ${condText(c)}</span></div>
     <p class="note" style="margin-top:8px;font-size:14px;line-height:1.7"><b>공간 구성</b> ${kindLine}<br>네 항목이 모두 기준을 통과한 충족 구간이 교차로(공간정보상 노드)로 이어진 묶음입니다. 횡단시설 등 실제 통행 가능 여부는 현장 확인이 필요합니다.</p>
     <div class="tmix"><i class="r" style="width:${pct(m.real)}%"></i><i class="e" style="width:${pct(m.est)}%"></i><i class="d" style="width:${pct(m.demo)}%"></i></div>
     <div class="sub" style="display:flex;gap:18px;margin-top:6px;flex-wrap:wrap"><span>충족 구간 값 근거 — 확보·현장 실측만 ${pct(m.real)}%</span><span>추정 포함 ${pct(m.est)}%</span><span>샘플 데이터 포함 ${pct(m.demo)}%</span></div>
     ${m.demo>0?`<p class="note" style="margin-top:8px;color:var(--unk)">샘플 데이터에 기댄 충족이 있어, 이 후보지 판정은 실제 운행환경 확인 전 데모 결과입니다.</p>`:''}</div>`})()}
    <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:16px">
     <div class="blk" style="padding:8px 8px 14px"><div class="h2" style="padding:14px 16px 4px">현장 확인 목록 <span class="sub">우선 조사 → 미확인 → 샘플·추정에 기댄 충족 순</span></div>${si.verify.length?`<table class="t"><thead><tr><th>구간</th><th>판정</th><th>확인 항목(근거)</th><th>연장</th><th>충족 확인 시 증가</th><th></th></tr></thead><tbody>${surveyRows}</tbody></table>`:'<div class="ph" style="margin:10px 14px;padding:22px">모든 항목이 공개 자료·현장 실측으로 확인되었습니다</div>'}</div>
     <div class="blk" style="padding:8px 8px 14px"><div class="h2" style="padding:14px 16px 4px">고치면 넓어지는 구간 <span class="sub">후보지 가장자리</span></div>${edges.length?`<table class="t"><thead><tr><th>구간</th><th>제약 사유</th><th>개선 시 연결망 증가</th></tr></thead><tbody>${edgeRows}</tbody></table>`:'<div class="ph" style="margin:10px 14px;padding:22px">가장자리에 제약 구간이 없습니다</div>'}</div></div>
   </div>
   <div class="scroll" style="width:812px;display:flex;flex-direction:column;gap:16px;min-height:0;padding-right:4px"><div class="blk" style="padding:14px 15px"><div style="display:flex;justify-content:space-between;padding:4px 8px 8px"><b>후보지 범위</b><span class="sub">밝은 띠 = 후보지 · 흐린 선 = 그 외 구간</span></div>${mp}</div>
    <div class="blk" style="padding:20px 24px;flex:1"><div class="h2">미확인 값은 이렇게 다룹니다</div><ol style="margin:12px 0 0 20px;line-height:1.9;font-size:14px"><li>값이 없는 항목은 <b>통과로 보지 않습니다</b>. 최대 충족 연결망에서 뺍니다.</li><li>미확인 구간이 충족으로 확인될 경우의 <b>잠재 연결망(충족+미확인)</b>을 함께 보여 범위로 판단합니다.</li><li>판정이 바뀔 수 있는 구간을 <b>우선 조사</b>로 추천합니다(최적 순서를 보장하지는 않습니다).</li><li>현장 값이나 조사 CSV를 넣으면 <b>즉시 다시 판정</b>합니다.</li><li>임시 적치물처럼 시기마다 바뀌는 값은 <b>실증 직전 재점검</b> 대상으로 남깁니다.</li></ol></div></div>`);
}
function pgSurvey(){
  refreshSL();const rows=[];SL.sites.forEach(si=>si.verify.forEach(v=>rows.push({si,v,need:v.need})));
  rows.sort((a,b)=>(b.need-a.need)||((a.v.st==='unk')===(b.v.st==='unk')?0:a.v.st==='unk'?-1:1)||(b.v.gain-a.v.gain));
  const vc={};rows.forEach(r=>r.v.it.forEach(([k,c])=>vc[c]=(vc[c]||0)+1));
  const needN=rows.filter(r=>r.need).length,len=rows.reduce((a,r)=>a+BYID[r.v.id].len,0);
  const after=SL.sites.filter(s=>s.maxLen>=S.minLen).length,go=SL.sites.filter(s=>s.status==='go').length;
  const tb=rows.length?`<table class="t"><thead><tr><th>구간</th><th>후보지</th><th>판정</th><th>확인 항목(근거)</th><th>연장</th><th>충족 확인 시 증가</th><th>우선</th><th></th></tr></thead><tbody>${rows.slice(0,400).map(r=>`<tr><td class="mono"><a class="lnk" data-go="#/segment/${r.v.id}"><b>${r.v.id}</b></a></td><td><span class="tag ${SCOL[r.si.status]}">${r.si.key}</span> <span class="sub">${esc(r.si.name)}</span></td><td>${tag(r.v.st)}</td><td style="font-size:13px">${itTxt(r.v.it)}</td><td class="mono">${fmtN(BYID[r.v.id].len)}m</td><td class="mono">${r.v.gain>0?'+'+fmtL(r.v.gain):'—'}</td><td>${r.need?'<b style="color:var(--unk)">후보지 우선 조사</b>':r.v.st==='unk'?'<span class="sub">미확인 확인</span>':'<span class="sub">근거 확인</span>'}</td><td style="text-align:right"><button class="btn sm" data-act="survey" data-arg="${r.v.id}">값 입력</button></td></tr>`).join('')}</tbody></table>`
    :'<div class="ph" style="margin:20px;padding:40px">후보지 안에 확인이 필요한 구간이 없습니다</div>';
  const c=S.setup&&S.setup.csv;
  return shell([['운행환경 분석','#/sites'],['현장 확인']],'현장 확인 목록','후보지 안에서 샘플·추정·결측·이상값이 하나라도 있는 구간입니다(충족으로 판정된 구간도 근거가 샘플·추정이면 포함). 우선 조사 → 미확인 → 근거 확인 순입니다.',
   `<button class="btn" data-act="surveyCsv">조사 목록 내려받기 (CSV)</button><button class="btn solid" data-act="csvPick">조사 결과 올리기 (CSV)</button><input type="file" id="csvIn" accept=".csv,text/csv" style="display:none">`,
   `<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:16px"><div class="blk" style="padding:18px 26px;display:grid;grid-template-columns:repeat(4,1fr);gap:20px">
    <div><div class="sub">확인 필요 구간 (후보지 내)</div><div class="bigfig" style="font-size:30px">${fmtN(rows.length)}<span style="font-size:16px;color:var(--muted)">구간 · ${fmtL(len)}</span></div><div class="sub" style="font-size:12px">${Object.entries(vc).map(([c,n])=>ICL[c]+' '+fmtN(n)+'항목').join(' · ')}</div></div>
    <div><div class="sub">그중 후보지 우선 조사</div><div class="bigfig" style="font-size:30px;color:var(--unk)">${fmtN(needN)}<span style="font-size:16px;color:var(--muted)">구간</span></div></div>
    <div><div class="sub">현재 조건 충족 후보지</div><div class="bigfig" style="font-size:30px">${go}<span style="font-size:16px;color:var(--muted)">곳</span></div></div>
    <div><div class="sub">모두 충족으로 확인되면</div><div class="bigfig" style="font-size:30px">${after}<span style="font-size:16px;color:var(--muted)">곳까지</span></div></div></div>
    ${c?csvReport(c):''}<div class="blk scroll" style="flex:1;padding:6px 8px 14px">${tb}</div></div>
   <div class="blk scroll" style="width:520px;padding:22px 26px;flex:none"><div class="h2">확인할 수 없는 값의 처리 원칙</div>
    <ol style="margin:14px 0 0 20px;line-height:1.85;font-size:14px"><li><b>통과로 보지 않음</b> — 비어 있는 값은 미확인이며 최대 충족 연결망에 넣지 않습니다.</li><li><b>범위로 보여줌</b> — 최대 충족 연결망과 잠재 연결망(충족+미확인)을 함께 표시합니다.</li><li><b>최소 조사</b> — 후보지 판정이 바뀔 수 있는 구간부터 조사합니다.</li><li><b>실측만 반영</b> — 내려받은 CSV의 ‘참고_’ 열은 기존 공개·추정·샘플값이며 반영하지 않습니다. ‘실측_’ 열에 입력한 값만 현장 실측으로 등록하고 바로 다시 판정합니다.</li><li><b>변동 값 재점검</b> — 동절기 적치물처럼 시기마다 바뀌는 값은 실증 직전에 다시 확인합니다.</li></ol>
    <div class="hr"></div><div class="h2">값을 얻는 방법</div>
    <ul style="margin:12px 0 0 20px;line-height:1.8;font-size:14px;color:var(--muted)"><li>서울시 교통약자 이동편의시설 전수조사 결과 요청 (보도 평탄성·지장물)</li><li>담당자 현장 실측 — 이 목록을 CSV로 받아 채운 뒤 ‘조사 결과 올리기’</li><li>거리뷰·차량 영상 판독 (Project Sidewalk 방식)</li></ul></div>`);
}
function surveyCSV(){refreshSL();/* 참고값(기존 공개·샘플·추정값)과 현장 실측 입력칸을 분리. 실측 칸은 비워서 내려받으며, 올릴 때는 실측 칸만 반영 */
  const q=v=>`"${String(v??'').replace(/"/g,'""')}"`,SRCN={osm:'공개(OSM)',dem:'추정(고도)',asm:'샘플',demo:'샘플',field:'현장 실측(기존 입력)',plan:'계획값'};
  const L=['구간ID,후보지,우선,연장_m,참고_유효폭_m,참고_경사_pct,참고_단차_cm,참고_장애물,참고값_출처,실측_유효폭_m,실측_경사_pct,실측_단차_cm,실측_장애물,조사일,조사자,메모'];
  SL.sites.forEach(si=>si.verify.forEach(v=>{const s=BYID[v.id],e=effVals(s),srcTxt=itTxt(v.it);
    L.push([v.id,'후보지 '+si.key,v.need?'우선 조사':v.st==='unk'?'미확인 확인':'근거 확인',s.len,e.w??'',e.s??'',e.d??'',e.o??'',q('확인 항목: '+srcTxt),'','','','','','',''].join(','))}));return L.join('\n')}
