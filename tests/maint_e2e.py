import json, csv, io, re
from playwright.sync_api import sync_playwright
CSS="@font-face{font-family:'Pretendard Variable';src:local('Noto Sans CJK KR')}"
O='/home/claude/poc-out/shots_maint/'
import os; os.makedirs(O,exist_ok=True)
R=[]
def rec(name, ok, detail=''):
    R.append((name, '통과' if ok else '실패', str(detail)[:300])); print('OK  ' if ok else 'FAIL', name, str(detail)[:200])
BAN=['절감','단축 효과','감소 효과','협약','공동개발','한양대','표준분석모델','적합지역','운행 적합성']
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={'width':1920,'height':1080},accept_downloads=True); pg=ctx.new_page(); pg.set_default_timeout(120000)
    errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.route('**/cdn.jsdelivr.net/**',lambda r:r.fulfill(status=200,content_type='text/css',body=''))
    pg.route('**/photon.komoot.io/**',lambda r:r.fulfill(status=200,content_type='application/json',body='{"features":[]}'))
    pg.route('**/tiles.openfreemap.org/**',lambda r:r.abort()); pg.route('**/server.arcgisonline.com/**',lambda r:r.abort())
    W=lambda ms=1500: pg.wait_for_timeout(ms)
    def go(h,ms=2500): pg.evaluate(f"location.hash='{h}'"); W(ms)
    def ban(where):
        t=pg.inner_text('body'); hit=[w for w in BAN if w in t]; rec(f'금지 표현 없음 · {where}', not hit, hit)
    pg.goto('http://localhost:8093/index.html'); pg.add_style_tag(content=CSS)
    pg.wait_for_function("typeof DS!=='undefined'&&DS.key==='seoul:all'"); W(2500)
    rec('첫 화면 = 분석 신청', pg.evaluate("location.hash")=='#/request')
    nav=pg.inner_text('#navs').split('\n'); rec('메뉴 7개(정비 우선순위·정비 전후 비교 포함)', nav==['분석 신청','종합 현황','운행환경 분석','정비 우선순위','정비 전후 비교','자치구 현황','분석 이력'], nav)
    rec('브랜드·제목 = 정비 지원 데모', '정비 지원' in pg.inner_text('#brand') and '기능 검증용' in pg.title(), pg.title())
    opts=pg.eval_on_selector_all('#rqArea option','e=>e.map(o=>o.value)'); rec('대상지: 청계천·영동대로·도산공원', all(k in opts for k in ['corr:cgc','fav:yd735','fav:dosan']), opts[:4])
    rec('신청 기관 기본값 = 보행환경개선과', pg.eval_on_selector('#rqOrg','e=>e.value')=='서울특별시 보행환경개선과')
    rec('분석 목적 기본값 = 보도·가로시설물 정비 검토', pg.eval_on_selector('#rqPur','e=>e.options[e.selectedIndex].text')=='보도·가로시설물 정비 검토')
    rb=pg.inner_text('.rq-robots'); rec('로봇 프리셋: 제설·순찰·인증참고·직접입력', all(x in rb for x in ['제설로봇','순찰로봇','인증 시험항목 참고값','직접 입력']), rb.replace('\n',' '))
    pg.click('[data-act=rqRobot][data-arg=snow]'); W(300); n1=pg.inner_text('#page'); rec('제설로봇 문구: 협력 관계 없음 명시', '협력 관계는 없습니다' in n1)
    pg.click('[data-act=rqRobot][data-arg=patrol]'); W(300); n2=pg.inner_text('#page'); rec('순찰로봇 문구: 실제 제원 아님·협력 관계 없음', '실제 제원이 아니며' in n2 and '협력 관계는 없습니다' in n2)
    pg.select_option('#rqArea','fav:yd735'); W(200); rec('영동대로 대상지 설명: 일치 여부 확인 안 됨', '일치 여부 확인 안 됨' in pg.inner_text('#rqAreaNote') if pg.locator('#rqAreaNote').count() else False, pg.inner_text('#rqAreaNote') if pg.locator('#rqAreaNote').count() else '')
    pg.screenshot(path=O+'01_분석신청.png'); ban('분석 신청')
    # --- 순찰 시나리오: 영동대로
    pg.select_option('#rqArea','fav:yd735'); pg.select_option('#rqLen','500'); pg.click('[data-act=runReq]'); W(4000)
    req=pg.evaluate("S.req&&{id:S.req.id,go:S.req.go,cond:S.req.cond,segs:S.req.segs,area:S.req.areaName}")
    sl=pg.evaluate("[SL.sites.filter(s=>s.status==='go').length,SL.sites.filter(s=>s.status!=='go').length,SEGS.length,scopeName(),S.w,S.s,S.d]")
    rec('신청 → 결과 일치(영동대로·순찰)', req and req['go']==sl[0] and req['cond']==sl[1] and req['segs']==sl[2] and req['area']==sl[3] and sl[4:]==[1.0,6.0,2.0], f"{req} / {sl}")
    rec('신청 조건 변경 경고 없음(정상 신청 직후)', pg.locator('.cp-chg').count()==0)
    pg.screenshot(path=O+'02_운행환경분석_후보지_영동대로.png')
    # 운행 제약 구간 탭
    pg.click('[data-act=badTab]'); W(2000)
    items=pg.evaluate("[...document.querySelectorAll('#list .item')].length"); nbad=pg.evaluate("compute().cnt.bad")
    rec('운행 제약 구간 탭 = 제약 구간 목록', pg.evaluate("location.hash")=='#/analysis' and pg.evaluate("S.filter")=='bad' and items==min(nbad,300), f'{items}/{nbad}')
    first=pg.evaluate("document.querySelector('#list .item')&&document.querySelector('#list .item').dataset.id")
    pg.click(f'#list .item[data-id="{first}"] .r'); W(800)
    rec('제약 구간 선택 시 관리 유형(추정) 표시', '관리 유형(추정)' in pg.inner_text('#list'))
    pg.screenshot(path=O+'03_운행제약구간_영동대로.png')
    # --- 정비 우선순위
    go('#/priority'); body=pg.inner_text('#page')
    PL=pg.evaluate("priorityList().map(x=>[x.s.id,x.rank,x.gain,x.merged,x.r.st])")
    rec('우선순위 = 제약 구간 전부', len(PL)==pg.evaluate("compute().cnt.bad") and all(x[4]=='bad' for x in PL), len(PL))
    rec('우선순위 정렬(증가분 내림차순)', all(PL[i][2]>=PL[i+1][2] for i in range(len(PL)-1)))
    # 독립 검증: 첫 항목 gain 재계산
    chk=pg.evaluate("""(()=>{const c=compute(),x=priorityList()[0];if(!x)return null;const nb=SEGS.filter(s=>c.res[s.id].st!=='bad').map(s=>s.id);const bef=Math.max(0,...components(nb).filter(g=>g.ids.some(i=>{const s=BYID[i];return [s.a.join(','),s.b.join(',')].some(k=>[x.s.a.join(','),x.s.b.join(',')].includes(k))})).map(g=>g.len));const aft=components(nb.concat([x.s.id])).find(g=>g.ids.includes(x.s.id)).len;return [aft,x.merged,aft-bef,x.gain]})()""")
    rec('우선순위 1위 연결 연장 독립 재계산 일치', chk and abs(chk[0]-chk[1])<1 and abs(chk[2]-chk[3])<1, chk)
    rec('우선순위 화면: 시뮬레이션·판정 데이터 표시', '시뮬레이션' in body and '판정 데이터: 샘플 포함(시연)' in body)
    rec('우선순위 화면: 비용·공사·정비 대상지 미반영 명시', '실제 정비 대상지 여부는 반영하지 않습니다' in body)
    rows=pg.locator('#page table.t tbody tr').count(); rec('우선순위 표 행 수', rows==min(len(PL),200), rows)
    hdr=pg.inner_text('#page table.t thead'); rec('표 열: 관리 유형·제약·필요 조치·판정 근거·연결·증가분', all(k in hdr for k in ['관리 유형(추정)','제약 내용','필요 조치','판정 근거','정비 시 연결','증가분']), hdr.replace('\n',' '))
    # 관리 유형 필터
    tot=0
    for k in ['road','walk','park','plaza']:
        pg.click(f'[data-act=mgrF][data-arg={k}]'); W(600); n=pg.locator('#page table.t tbody tr').count() if pg.locator('#page table.t').count() else 0
        exp=pg.evaluate(f"Math.min(200,priorityList().filter(x=>mgrKey(x.s)==='{k}').length)"); tot+=exp
        rec(f'관리 유형 필터 {k}', n==exp, f'{n}/{exp}')
    rec('관리 유형 4종 합 = 전체', tot==min(len(PL),200*4) and tot==len(PL), f'{tot}/{len(PL)}')
    pg.click('[data-act=mgrF][data-arg=all]'); W(600)
    pg.screenshot(path=O+'04_정비우선순위_영동대로.png'); ban('정비 우선순위')
    # 정비 가정 넣기/빼기
    sid=PL[0][0]; pg.click(f'[data-act=togFix][data-arg="{sid}"]'); W(800)
    rec('정비 가정 넣기', pg.evaluate("S.fixIds")==[sid] and pg.evaluate("activeMods()")==['pick'])
    pg.click(f'[data-act=togFix][data-arg="{sid}"]'); W(800)
    rec('정비 가정 빼기', pg.evaluate("S.fixIds")==[] and pg.evaluate("activeMods()")==[])
    pg.click('[data-act=fixTop]'); W(1000)
    top=pg.evaluate("S.fixIds"); rec('상위 10개 정비 가정', top==[x[0] for x in PL[:10]], len(top))
    # --- 정비 전후 비교
    go('#/scenarios'); body=pg.inner_text('#page')
    rec('전후 비교: 선택 구간 정비 스위치 켜짐', pg.evaluate("S.scen.pick")==True and '선택 10개 구간' in body.replace('\n',' ') or '선택 10' in body)
    v=pg.evaluate("""(()=>{const b=compute(crit(),[]),a=compute(crit(),activeMods());const ids=S.fixIds;return [b.km,a.km,ids.every(i=>a.res[i].st!=='bad'),SEGS.filter(s=>!ids.includes(s.id)).every(s=>a.res[s.id].st===b.res[s.id].st)]})()""")
    rec('정비 가정 구간만 판정 변화(나머지 그대로)', v[2] and v[3], v)
    kp=pg.inner_text('.kprow'); rec('전후 KPI 표시 = 계산값', f"{v[0]/1000:.1f}km" in kp and f"{v[1]/1000:.1f}km" in kp, kp.replace('\n',' '))
    rec('전후 비교: 시뮬레이션 표시·실제 계획 미반영 명시', '시뮬레이션 결과' in body and '실제 정비 계획' in body)
    rec('전후 지도 제목: 정비 전(현재 데이터)/정비 가정 후(시뮬레이션)', '정비 전 (현재 데이터)' in body and '정비 가정 후 (시뮬레이션)' in body)
    pg.screenshot(path=O+'05_정비전후비교_영동대로.png'); ban('정비 전후 비교')
    # 일반 정비 가정 스위치
    for k in ['width','step','slope','obstacle']:
        pg.click(f'[data-act=scenToggle][data-arg={k}]'); W(700)
    rec('정비 가정 5종 동시 켜기', sorted(pg.evaluate("activeMods()"))==sorted(['width','step','slope','obstacle','pick']))
    for k in ['width','step','slope','obstacle']:
        pg.click(f'[data-act=scenToggle][data-arg={k}]'); W(500)
    # --- 구간 상세(제약)
    go(f'#/segment/{PL[0][0]}'); body=pg.inner_text('#page')
    rec('구간 상세: 관리 유형·우선순위·필요 조치', '관리 유형(추정)' in body and '정비 우선순위' in body and '1위' in body and '필요 조치' in body, body[:200])
    pg.screenshot(path=O+'06_구간상세_제약.png')
    go(f'#/segment/{PL[0][0]}?tab=survey'); rec('구간 상세 현장조사 탭', '현장조사 기록' in pg.inner_text('#page'))
    # --- 보고서
    go('#/scenarios'); pg.click('[data-act=goReport]'); W(1000); pg.click('#modal [data-act=mkReport]'); W(3000)
    h=pg.evaluate("location.hash"); body=pg.inner_text('#page')
    rec('보고서 생성(전후 비교에서)', h.startswith('#/report/'), h)
    rec('보고서: Ⅴ 정비 전후 비교(시뮬레이션)', 'Ⅴ. 정비 전후 비교 (시뮬레이션)' in body)
    rec('보고서: Ⅴ-2 정비 우선순위 표', 'Ⅴ-2. 시설 정비 우선순위 (시뮬레이션)' in body and PL[0][0] in body)
    rec('보고서: 선택 정비 구간 명시', '우선순위 선택 정비 가정 구간' in body)
    rec('보고서: 조치 계획에 관리기관 확인·정비 대상지 대조', '실제 관리기관' in body and '정비 대상지와 겹치는지' in body)
    pg.screenshot(path=O+'07_보고서_영동대로.png'); ban('보고서')
    # --- 종합 현황
    go('#/brief',3500); t=pg.inner_text('#bfTitle'); body=pg.inner_text('body')
    rec('종합 현황 제목 = 제약 구간 수·후보지 수', f"운행 제약 구간 {len(PL)}개" in t and f"{req['go']}곳" in t, t)
    rec('종합 현황: 정비 우선순위 상위·시뮬레이션 표시', '정비 우선순위 상위' in body and '시뮬레이션' in body)
    pg.screenshot(path=O+'08_종합현황_영동대로.png'); ban('종합 현황')
    # --- 공개데이터만 모드
    go('#/sites'); pg.click('[data-act=dataMode][data-arg=real]'); W(2500)
    r=pg.evaluate("[S.dataMode,compute().cnt,priorityList().length,priorityList().every(x=>x.r.fails.every(f=>['obs','est','field'].includes(x.r.v.src[f.k])))]")
    rec('공개데이터만: 샘플값 없이 제약 판정', r[0]=='real' and r[3], r)
    go('#/priority'); body=pg.inner_text('#page'); rec('공개데이터만: 우선순위 판정 근거에 샘플 없음', '샘플 포함 0' in body.replace('\n',' '), re.findall(r'샘플 포함 \d+',body))
    pg.screenshot(path=O+'09_정비우선순위_공개데이터만.png')
    go('#/sites'); pg.click('[data-act=dataMode][data-arg=demo]'); W(2000)
    # --- 도산공원: 관리 주체 구분
    go('#/request'); pg.select_option('#rqArea','fav:dosan'); W(200)
    rec('도산공원 설명: 관리 주체가 다를 수 있음', '관리 주체가 다를 수 있음' in pg.inner_text('#rqAreaNote'))
    pg.click('[data-act=rqRobot][data-arg=patrol]'); pg.select_option('#rqArea','fav:dosan'); pg.select_option('#rqLen','500'); pg.click('[data-act=runReq]'); W(4000)
    go('#/priority'); kinds=pg.evaluate("[...new Set(priorityList().map(x=>mgrName(x.s)))]")
    rec('도산공원: 공원·도로 관리 유형이 함께 나타남', '공원·산책로' in kinds and len(kinds)>=2, kinds)
    pg.screenshot(path=O+'10_정비우선순위_도산공원.png')
    # --- 청계천 제설 시나리오
    go('#/request'); pg.click('[data-act=rqRobot][data-arg=snow]'); pg.select_option('#rqArea','corr:cgc'); pg.select_option('#rqLen','800'); pg.click('[data-act=runReq]'); W(4000)
    rec('청계천·제설 신청 결과', pg.evaluate("[scopeName(),S.w,S.s,S.d]")==['청계천 산책로 일대',1.2,5.0,2.0], pg.evaluate("[scopeName(),S.w,S.s,S.d]"))
    rec('청계천 전환 시 이전 정비 가정 해제', pg.evaluate("S.fixIds.length")==0 and 'pick' not in pg.evaluate("activeMods()"))
    go('#/priority'); pg.screenshot(path=O+'11_정비우선순위_청계천.png')
    pg.click('[data-act=fixTop]'); W(800); go('#/scenarios'); pg.screenshot(path=O+'12_정비전후비교_청계천.png')
    rec('청계천 전후 비교 계산', pg.evaluate("compute(crit(),activeMods()).km>=compute(crit(),[]).km"))
    # --- 자치구·이력·현장확인·후보지 상세·이용 안내
    go('#/districts',4000); rec('자치구 현황 25개 구', pg.locator('table.dt tbody tr').count()==25); pg.screenshot(path=O+'13_자치구현황.png')
    go('#/history'); hr=pg.locator('#page table.t tbody tr').count(); rec('분석 이력 3건 기록', hr>=3, hr); pg.screenshot(path=O+'14_분석이력.png')
    pg.locator('[data-act=openReq]').first.click(); W(3000); rec('이력 → 결과 열기', pg.evaluate("location.hash")=='#/sites')
    go('#/survey'); rec('현장 확인 목록', '현장 확인 목록' in pg.inner_text('#page'))
    go('#/sites'); 
    if pg.locator('#sList .scard').count():
        pg.locator('#sList .scard').nth(0).click(); W(1000); pg.click('#sList .scard.sel button'); W(2500); rec('후보지 상세', pg.evaluate("location.hash").startswith('#/site/'))
    pg.click('[data-act=guide]'); W(800); g=pg.inner_text('#modal')
    rec('이용 안내: 협력 관계 없음·시뮬레이션·관리 유형 추정 안내', '협력 관계는 없습니다' in g and '검증된 효과가 아님' in g and '관리 유형' in g)
    pg.screenshot(path=O+'15_이용안내.png'); pg.keyboard.press('Escape'); W(300)
    go('#/nope'); rec('없는 주소 처리', '찾을 수' in pg.inner_text('#page'))
    rec('페이지 오류(JS) 없음', not errs, errs)
    b.close()
json.dump(R,open('/home/claude/poc-out/mt_result.json','w'),ensure_ascii=False,indent=1)
print('PASS',sum(r[1]=='통과' for r in R),'/',len(R))
