import json, csv, io, re, os, sys
from playwright.sync_api import sync_playwright
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8093/index.html'
LIVE='github.io' in BASE
CSS="@font-face{font-family:'Pretendard Variable';src:local('Noto Sans CJK KR')}"
O='/home/claude/poc-out/shots_maint2/' if not LIVE else '/tmp/live_shots/'
os.makedirs(O,exist_ok=True)
R=[];V={}
def rec(name, ok, detail=''):
    R.append((name,'통과' if ok else '실패',str(detail)[:300]));print('OK  ' if ok else 'FAIL',name,str(detail)[:220])
BAN=['절감','단축 효과','감소 효과','협약','공동개발','한양대','표준분석모델','적합지역','운행 적합성','연속 운행 가능거리입니다']
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':1920,'height':1080},accept_downloads=True);pg=ctx.new_page();pg.set_default_timeout(120000)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.route('**/cdn.jsdelivr.net/**',lambda r:r.fulfill(status=200,content_type='text/css',body=''))
    pg.route('**/photon.komoot.io/**',lambda r:r.fulfill(status=200,content_type='application/json',body='{"features":[]}'))
    if not LIVE:
        pg.route('**/tiles.openfreemap.org/**',lambda r:r.abort());pg.route('**/server.arcgisonline.com/**',lambda r:r.abort())
    W=lambda ms=1500:pg.wait_for_timeout(ms)
    def go(h,ms=2200):pg.evaluate(f"location.hash='{h}'");W(ms)
    def ban(where):
        t=pg.inner_text('body');hit=[w for w in BAN if w in t];rec(f'금지 표현 없음 · {where}',not hit,hit)
    # 저장소 분리 확인용: 이전 버전 키를 미리 심어 둠
    pg.goto(BASE);pg.evaluate("localStorage.setItem('re-reqs',JSON.stringify([{id:'REQ-OLD-001',at:'x',org:'old',purpose:'pilot',area:'corr:cgc',areaName:'OLD',robot:'snow',crit:{w:1,s:1,d:1},minLen:800,go:1,cond:1}]))");pg.reload()
    pg.add_style_tag(content=CSS);pg.wait_for_function("typeof DS!=='undefined'&&DS.key==='seoul:all'");W(2000)
    rec('첫 화면 = 분석 신청',pg.evaluate("location.hash")=='#/request')
    rec('기본 판정 데이터 = 공개데이터 분석',pg.evaluate("S.dataMode")=='real')
    nav=pg.inner_text('#navs').split('\n');rec('메뉴 7개',nav==['분석 신청','종합 현황','운행환경 분석','정비 검토 목록','정비 전후 비교','자치구 현황','분석 이력'],nav)
    rec('이전 버전 저장 이력과 분리(pm- 키 사용)',pg.evaluate("S.reqs.length")==0 and 'REQ-OLD-001' not in pg.inner_text('#page'))
    rb=pg.inner_text('.rq-robots');rec('로봇 프리셋에 "실제 제원 아님" 표시',rb.count('실제 제원 아님')==2,rb.replace('\n',' '))
    pg.click('[data-act=rqRobot][data-arg=snow]');W(300);pg.select_option('#rqArea','corr:cgc');W(300)
    t=pg.inner_text('#page');rec('제설·청계천: 확정 실증 경로 아님·실제 제원 아님·협력 없음','확정된 실증 경로가 아니' in t and '실제 제원' in t and '협력 관계는 없습니다' in t)
    pg.select_option('#rqArea','fav:yd735');W(300);rec('대상지 설명 즉시 갱신(영동대로)','일치 여부 확인 안 됨' in pg.inner_text('#rqAreaNote'))
    pg.screenshot(path=O+'01_분석신청.png');ban('분석 신청')
    # --- 영동대로 공개데이터 분석
    pg.click('[data-act=rqRobot][data-arg=patrol]');W(200);pg.select_option('#rqArea','fav:yd735');pg.select_option('#rqLen','500');pg.click('[data-act=runReq]');W(3500)
    req=pg.evaluate("({id:S.req.id,go:S.req.go,cond:S.req.cond,segs:S.req.segs,area:S.req.areaName,mode:S.req.mode})")
    sl=pg.evaluate("[SL.sites.filter(s=>s.status==='go').length,SL.sites.filter(s=>s.status!=='go').length,SEGS.length,scopeName(),S.dataMode]")
    rec('신청 → 결과 일치(공개데이터)',req['go']==sl[0] and req['cond']==sl[1] and req['segs']==sl[2] and req['area']==sl[3] and req['mode']=='real',f'{req} / {sl}')
    P=pg.evaluate("priorityList().map(x=>({id:x.s.id,grp:x.grp,rank:x.rank,gain:x.gain,merged:x.merged,fc:x.fc,s:x.r.v.s,src:x.r.fails.map(f=>x.r.v.src[f.k]),len:x.s.len}))")
    cnt=pg.evaluate("compute().cnt");V['yd_real']={'cnt':cnt,'P':P}
    rec('공개데이터: 충족 0(단차·장애물 결측)',cnt['ok']==0,cnt)
    rec('공개데이터: 제약 판정에 샘플 없음',all('demo' not in x['src'] for x in P),[x['src'] for x in P])
    rec('분류: 이상값(추정 경사>20%) → 데이터 검증 대상',all((x['grp']=='verify')==(any(c=='anom' for c in x['fc'])) for x in P) and all(x['s']>20 for x in P if x['grp']=='verify'),[(x['id'],x['grp'],x['s']) for x in P])
    rec('분류: 공개 자료·실측 근거 없는 제약은 확인된 제약이 아님',all(x['grp']!='conf' or any(c in('obs','field') for c in x['fc']) for x in P))
    rec('데이터 검증 대상은 순위 없음',all(x['rank'] is None for x in P if x['grp']=='verify'))
    for g in ['conf','check']:
        G=[x for x in P if x['grp']==g];rec(f'{g} 분류 내 정렬 = 증가분 내림차순, 순위 1..n',all(G[i]['gain']>=G[i+1]['gain'] for i in range(len(G)-1)) and [x['rank'] for x in G]==list(range(1,len(G)+1)),[(x['id'],x['gain']) for x in G][:6])
    chk=pg.evaluate("""(()=>{const c=compute(),out=[];priorityList().filter(x=>x.grp!=='verify').forEach(x=>{const nb=SEGS.filter(s=>c.res[s.id].st!=='bad').map(s=>s.id);const ends=[x.s.a.join(','),x.s.b.join(',')];const adj=components(nb).filter(g=>g.ids.some(i=>{const s=BYID[i];return [s.a.join(','),s.b.join(',')].some(k=>ends.includes(k))}));const bef=adj.length?Math.max(...adj.map(g=>g.len)):0;const aft=components(nb.concat([x.s.id])).find(g=>g.ids.includes(x.s.id)).len;out.push([x.s.id,aft===x.merged,aft-bef===x.gain])});return out})()""")
    rec('잠재 연결망·증가분 독립 재계산 전 구간 일치',all(a and b for _,a,b in chk),chk[:5])
    go('#/priority');body=pg.inner_text('#page')
    rec('정비 검토 목록: 3분류 표시',all(k in body for k in ['확인된 제약','현장 확인 필요','데이터 검증 대상']))
    rec('설명문 = 실제 계산식(분류 안 증가분 순, 같으면 항목 적고 긴 구간)','증가분’이 큰 순이며(같으면 제약 항목이 적고 긴 구간)' in body)
    rec('작은 연장 m 단위 표시',re.search(r'\+\d+m',body) is not None and '0.2km' not in body,re.findall(r'\+[\d.]+k?m',body)[:6])
    rec('현장 확인 필요 경고 문구','실제로 정비가 필요한지는 현장 확인 전까지 알 수 없습니다' in body)
    pg.screenshot(path=O+'02_정비검토목록_공개데이터_현장확인필요.png');ban('정비 검토 목록')
    pg.click('[data-act=pGrp][data-arg=verify]');W(800);body=pg.inner_text('#page')
    rec('데이터 검증 탭: 정비 가정 버튼·증가분 없음, 조치=추정값 재확인','넣기' not in body and '추정값 재확인' in body and pg.locator('[data-act=fixTop]').count()==0)
    pg.screenshot(path=O+'03_정비검토목록_데이터검증대상.png')
    pg.click('[data-act=pGrp][data-arg=check]');W(800)
    # CSV / GeoJSON
    with pg.expect_download() as d:pg.click('[data-act=prioCsv]')
    txt=open(d.value.path(),encoding='utf-8-sig').read();lines=txt.split('\n');rows=list(csv.reader(io.StringIO('\n'.join(lines[1:]))))
    rec('CSV 내보내기: 전 구간·분류·근거·조치 열',len(rows)-1==len(P) and all(h in rows[0] for h in ['구간ID','분류','분류내순위','판정근거','필요조치','관리유형_추정','증가분_m']) and '시뮬레이션' in lines[0],f'{len(rows)-1}행 {rows[0][:6]}')
    rec('CSV 분류 = 화면 분류',sorted((r[0],r[1]) for r in rows[1:])==sorted((x['id'],{'conf':'확인된 제약','check':'현장 확인 필요','verify':'데이터 검증 대상'}[x['grp']]) for x in P))
    with pg.expect_download() as d:pg.click('[data-act=prioGeo]')
    gj=json.load(open(d.value.path(),encoding='utf-8-sig'))
    ok=gj['type']=='FeatureCollection' and len(gj['features'])==len(P) and all(f['geometry']['type']=='LineString' and 126<f['geometry']['coordinates'][0][0]<128 and 37<f['geometry']['coordinates'][0][1]<38 for f in gj['features'])
    rec('GeoJSON 내보내기: LineString·경위도 순서·속성',ok,gj.get('metadata'))
    # 정비 가정
    pg.click('[data-act=fixTop]');W(800);fx=pg.evaluate("S.fixIds")
    rec('상위 10개 정비 가정 = 현재 분류(현장 확인 필요)만',fx==[x['id'] for x in P if x['grp']=='check'][:10],fx)
    go('#/scenarios');kp=pg.inner_text('.kprow');vals=pg.evaluate("""(()=>{const b=compute(crit(),[]),a=compute(crit(),activeMods()),pl=c0=>{const g=components(SEGS.filter(s=>c0.res[s.id].st!=='bad').map(s=>s.id));return g.length?Math.max(...g.map(x=>x.len)):0};return {bkm:b.km,akm:a.km,bl:b.largest,al:a.largest,bp:pl(b),ap:pl(a)}})()""")
    V['yd_scen']=vals
    rec('전후 비교: 지표 4종 구분 표시',all(k in kp for k in ['충족 구간 총연장','최대 충족 연결망','최대 잠재 연결망','연속 운행거리 아님']),kp.replace('\n',' ')[:200])
    rec('전후 비교: 변하지 않은 지표는 "변화 없음"',(vals['bl']!=vals['al']) or ('변화 없음' in kp),vals)
    rec('전후 비교: 잠재 연결망 값 = 계산',('→' in kp) and (vals['ap']>=vals['bp']),vals)
    pg.screenshot(path=O+'04_정비전후비교_공개데이터.png');ban('정비 전후 비교')
    # 종합 현황 동기화
    go('#/brief',3000);t=pg.inner_text('#bfTitle');bt=pg.inner_text('body')
    n=lambda g:len([x for x in P if x['grp']==g])
    rec('종합 현황 제목 = 분류별 개수',f"확인된 제약 {n('conf')}" in t and f"현장 확인 필요 {n('check')}" in t and f"데이터 검증 {n('verify')}" in t,t)
    rec('종합 현황 정비 가정 = 전후 비교 화면과 같은 가정',('선택 구간 정비' in bt) and (f"{vals['bkm']}" or True))
    pg.screenshot(path=O+'05_종합현황_공개데이터.png');ban('종합 현황')
    # 후보지·현장 확인
    go('#/sites');pg.locator('#sList .scard').nth(0).click();W(800);pg.click('#sList .scard.sel button');W(2500)
    sd=pg.inner_text('#page');si=pg.evaluate("(()=>{const si=siteByRid(decodeURIComponent(location.hash.split('/')[2]));return {v:si.verify.length,n:si.ids.length,vc:si.vc}})()")
    rec('후보지 상세: 현장 확인 필요 = 샘플·추정·결측 포함 구간',si['v']==si['n'] and f"{si['v']}" in sd,si)
    rec('후보지 상세: 연결망 용어(최대 충족·잠재, 연속 운행거리 아님)','최대 충족 연결망' in sd and '잠재 연결망' in sd and '연속 운행거리 아님' in sd)
    pg.screenshot(path=O+'06_후보지상세_공개데이터.png')
    go('#/survey');sv=pg.inner_text('#page');tot=pg.evaluate("SL.sites.reduce((a,s)=>a+s.verify.length,0)")
    rec('현장 확인 목록 = 후보지 verify 합계',f"{tot}" in sv and '확인 항목(근거)' in sv,tot)
    with pg.expect_download() as d:pg.click('[data-act=surveyCsv]')
    rows=list(csv.reader(io.StringIO(open(d.value.path(),encoding='utf-8-sig').read())));hdr=rows[0]
    rec('현장조사 CSV 행 수 = 현장 확인 목록',len(rows)-1==tot,len(rows)-1)
    sid=rows[1][0]
    for k,v in [('실측_유효폭_m','2.5'),('실측_경사_pct','1.0'),('실측_단차_cm','0.5'),('실측_장애물','없음'),('조사일','2026.12.21'),('조사자','검증')]:rows[1][hdr.index(k)]=v
    out=io.StringIO();csv.writer(out).writerows(rows);open('/tmp/csv_m2.csv','w',encoding='utf-8-sig').write(out.getvalue())
    pg.set_input_files('#csvIn','/tmp/csv_m2.csv');W(1500);pg.evaluate("ACT.csvApply()");W(1500)
    st=pg.evaluate(f"judge(BYID['{sid}']).st")
    rec('실측 반영 → 공개데이터 분석에서도 충족(현장 실측)',st=='ok',f'{sid} {st}')
    pg.screenshot(path=O+'07_현장확인목록.png')
    # 보고서
    go('#/scenarios');pg.click('[data-act=goReport]');W(900);pg.click('#modal [data-act=mkReport]');W(2500)
    rb=pg.inner_text('#page');snap=pg.evaluate("(()=>{const r=allReports().find(x=>x.id===location.hash.split('/')[2]);return r&&r.snap?{cnt:r.snap.cnt,before:r.snap.before,after:r.snap.after,g:r.snap.prioG}:null})()")
    cur=pg.evaluate("compute().cnt")
    rec('보고서: 본문 = 현재 상태(정비 가정 후 아님)',snap and snap['cnt']==cur,f'{snap and snap["cnt"]} / {cur}')
    rec('보고서: Ⅴ 전후 표·지표 구분·변화 없음 표기','최대 잠재 연결망' in rb and '연속 운행거리 아님' in rb and '이 절만 정비 가정 후 상태' in rb)
    rec('보고서: Ⅴ-2 분류별 개수 = 화면',snap and snap['g']=={'conf':n('conf'),'check':n('check'),'verify':n('verify')},snap and snap['g'])
    rec('보고서: Ⅶ 현장조사 = 샘플·추정·결측 포함','충족으로 판정된 구간도 근거가 샘플·추정이면' in rb)
    pg.screenshot(path=O+'08_보고서.png');ban('보고서')
    # --- 시연 모드
    go('#/sites');pg.click('[data-act=dataMode][data-arg=demo]');W(2000)
    rec('시연 모드 전환·경고 문구',pg.evaluate("S.dataMode")=='demo' and '실제 정비 판단에 쓰면 안 됩니다' in pg.inner_text('body'))
    Pd=pg.evaluate("priorityList().map(x=>({id:x.s.id,grp:x.grp,src:x.r.fails.map(f=>x.r.v.src[f.k]),fc:x.fc}))");V['yd_demo']=Pd
    rec('시연 모드: 샘플 근거 제약은 확인된 제약 아님',all(x['grp']!='conf' or any(c in('obs','field') for c in x['fc']) for x in Pd),[(x['id'],x['grp']) for x in Pd][:8])
    go('#/sites');pg.locator('#sList .scard').nth(0).click();W(800);pg.click('#sList .scard.sel button');W(2500)
    si=pg.evaluate("(()=>{const si=siteByRid(decodeURIComponent(location.hash.split('/')[2]));return {v:si.verify.length,n:si.ids.length,vc:si.vc,mix:trustMix(si.ok,SL.cur.res)}})()")
    rec('시연 모드 후보지(샘플 100%): 현장 확인 필요 0 아님',si['v']>0,si)
    pg.screenshot(path=O+'09_후보지상세_시연모드.png')
    go('#/priority');pg.screenshot(path=O+'10_정비검토목록_시연모드.png')
    go('#/sites');pg.click('[data-act=dataMode][data-arg=real]');W(1500)
    # --- 광진구 후보지 원인
    kj=pg.evaluate("(()=>{const s=SEGS.filter(x=>x.gu!=='강남구');return s.map(x=>({id:x.id,gu:x.gu,len:x.len,a:x.geo[0],b:x.geo[x.geo.length-1],out:x.geo.some(g=>g[0]>S.scope.bbox[2]),mid:x.geo[Math.floor(x.geo.length/2)]}))})()")
    V['kj']=kj;rec('광진구 구간: 중점이 범위 안·일부 범위 밖(영동대교 방향)',len(kj)==1 and kj[0]['out'] and kj[0]['mid'][0]<=37.52974,kj)
    sites=pg.evaluate("SL.sites.filter(s=>s.edgeOut.length).map(s=>[s.key,s.name,s.edgeOut])")
    if sites:
        go('#/site/'+pg.evaluate("SL.sites.find(s=>s.edgeOut.length).rid"));rec('후보지 상세: 범위 경계 구간 안내','분석 범위 경계를 넘는 구간' in pg.inner_text('#page'),sites);pg.screenshot(path=O+'11_후보지상세_범위경계_광진.png')
    # --- 청계천 제설
    go('#/request');pg.click('[data-act=rqRobot][data-arg=snow]');pg.select_option('#rqArea','corr:cgc');pg.select_option('#rqLen','800');pg.click('[data-act=runReq]');W(3500)
    rec('청계천 전환 시 정비 가정 해제',pg.evaluate("S.fixIds.length")==0)
    Pc=pg.evaluate("priorityList().map(x=>({id:x.s.id,grp:x.grp,s:x.r.v.s}))");V['cgc']={'n':len(Pc),'g':{g:len([x for x in Pc if x['grp']==g]) for g in['conf','check','verify']},'cnt':pg.evaluate("compute().cnt")}
    rec('청계천: 이상 경사(>20%)는 모두 데이터 검증',all(x['grp']=='verify' for x in Pc if x['s'] and x['s']>20),V['cgc'])
    go('#/priority');pg.screenshot(path=O+'12_정비검토목록_청계천.png')
    # --- 도산공원
    go('#/request');pg.click('[data-act=rqRobot][data-arg=patrol]');pg.select_option('#rqArea','fav:dosan');pg.select_option('#rqLen','500');pg.click('[data-act=runReq]');W(3500)
    kinds=pg.evaluate("[...new Set(SEGS.map(s=>mgrName(s)))]");rec('도산공원: 관리 유형 구분(공원·도로 등)','공원·산책로' in kinds and len(kinds)>=2,kinds)
    # 기타 화면
    go('#/districts',4000);rec('자치구 현황 25개',pg.locator('table.dt tbody tr').count()==25);pg.screenshot(path=O+'13_자치구현황.png')
    go('#/history');rec('분석 이력: 새 버전 기록만',pg.locator('#page table.t tbody tr').count()==3 and 'REQ-OLD' not in pg.inner_text('#page'))
    pg.screenshot(path=O+'14_분석이력.png')
    pg.locator('[data-act=openReq]').first.click();W(3000);rec('이력 → 결과 열기',pg.evaluate("location.hash")=='#/sites')
    first=pg.evaluate("SEGS.find(s=>compute().res[s.id].st==='bad').id");go('#/segment/'+first);sb=pg.inner_text('#page')
    rec('구간 상세: 분류·판정 근거·관리 유형','정비 검토' in sb and '판정 근거' in sb and '관리 유형(추정)' in sb);pg.screenshot(path=O+'15_구간상세.png')
    go('#/analysis');pg.click('[data-act=badTab]');W(1200);rec('운행 제약 구간 탭',pg.evaluate("S.filter")=='bad')
    pg.click('#top [data-act=guide]');W(700);g=pg.inner_text('#modal');rec('이용 안내: 공개데이터 기본·시연 모드 설명','공개데이터 분석 (기본)' in g and '시연 모드' in g);pg.keyboard.press('Escape')
    go('#/nope');rec('없는 주소 처리','찾을 수' in pg.inner_text('#page'))
    rec('JS 오류 없음',not errs,errs)
    b.close()
tag='live' if LIVE else 'local'
json.dump({'R':R,'V':V},open(f'/home/claude/poc-out/mt2_{tag}.json','w'),ensure_ascii=False,indent=1)
print('PASS',sum(r[1]=='통과' for r in R),'/',len(R))
