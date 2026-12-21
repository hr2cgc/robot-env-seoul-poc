/* ============ 테스트베드서울 · 실외이동로봇 실증지 사전검토 모듈 (데모) ============
   - 업무 상황(실증과제·기업·로봇 제원·경로)은 모두 가상이다. 실제 실증 신청·운영 사실이 아니다.
   - 공개데이터 분석(기본)과 시연 모드(가상 실측값)를 분리한다. 가상값은 판정 근거로 쓰지 않는다. */
const TB_POLY={"banpo":[[37.50488,126.97896],[37.50534,126.97867],[37.50537,126.97867],[37.50539,126.97868],[37.50549,126.97893],[37.50551,126.97894],[37.50553,126.97895],[37.50574,126.97894],[37.50589,126.97898],[37.50599,126.97902],[37.50609,126.97911],[37.50616,126.97921],[37.50625,126.9794],[37.50625,126.97944],[37.50627,126.97972],[37.50628,126.97983],[37.50628,126.97986],[37.50632,126.98136],[37.50631,126.98167],[37.50626,126.98214],[37.50623,126.98256],[37.50629,126.983],[37.50639,126.98347],[37.50656,126.98385],[37.50674,126.98425],[37.50679,126.9845],[37.5068,126.98454],[37.50686,126.98486],[37.50686,126.98491],[37.50688,126.985],[37.50689,126.98517],[37.50688,126.98544],[37.50686,126.98571],[37.50655,126.9878],[37.50655,126.98809],[37.50659,126.98841],[37.50693,126.98985],[37.50732,126.99104],[37.50739,126.9912],[37.50752,126.99136],[37.50776,126.99158],[37.50812,126.99183],[37.50845,126.99223],[37.50938,126.99337],[37.5094,126.9934],[37.5096,126.99364],[37.50962,126.99367],[37.51036,126.99455],[37.51041,126.99462],[37.51043,126.99464],[37.51044,126.99465],[37.5106,126.99486],[37.51061,126.99487],[37.51062,126.99489],[37.51107,126.99552],[37.51109,126.99556],[37.51112,126.99559],[37.51117,126.99566],[37.51156,126.99616],[37.51202,126.99668],[37.51218,126.9969],[37.51221,126.99695],[37.51224,126.99698],[37.51243,126.99732],[37.51262,126.99781],[37.51272,126.99807],[37.51284,126.99851],[37.51309,126.9996],[37.51321,127],[37.51329,127.00032],[37.51343,127.00074],[37.51357,127.00104],[37.51379,127.00134],[37.51498,127.00278],[37.51513,127.003],[37.5152,127.00318],[37.51524,127.0034],[37.51525,127.00363],[37.51527,127.00379],[37.51532,127.00394],[37.5155,127.00418],[37.51485,127.0057],[37.51313,127.00345],[37.51281,127.00296],[37.51196,127.00164],[37.511,126.9996],[37.51071,126.99897],[37.51054,126.99861],[37.51053,126.99859],[37.51052,126.99856],[37.5093,126.99593],[37.50815,126.99379],[37.50725,126.99192],[37.50672,126.99064],[37.50647,126.98929],[37.5063,126.98827],[37.50617,126.98783],[37.50583,126.9871],[37.50569,126.98668],[37.50522,126.9841],[37.50509,126.98258],[37.50508,126.98106],[37.50508,126.98006],[37.50477,126.97976],[37.50437,126.97971],[37.504,126.97981],[37.50335,126.97992],[37.50275,126.98019],[37.50321,126.97986],[37.50408,126.97941],[37.50488,126.97896]],"ydpark":[[37.52194,126.91735],[37.52331,126.91642],[37.52333,126.91642],[37.52335,126.91642],[37.52341,126.9165],[37.52657,126.9216],[37.52701,126.92231],[37.52997,126.92705],[37.52999,126.92711],[37.52999,126.92714],[37.52999,126.92718],[37.52995,126.92725],[37.52927,126.92868],[37.52918,126.92881],[37.52912,126.92886],[37.52907,126.92886],[37.52897,126.92873],[37.52849,126.92799],[37.52822,126.92756],[37.52803,126.92725],[37.52761,126.92658],[37.52709,126.92567],[37.52698,126.92554],[37.5245,126.9216],[37.52341,126.91982],[37.52192,126.91744],[37.52191,126.91741],[37.52192,126.91738],[37.52194,126.91735]]};
const TB_PMS=[["100","경제ㆍ상업시설","G밸리 창업복지센터","금천구 가산디지털1로 120(가산동)"],["99","경제ㆍ상업시설","서울주얼리지원센터","서울 종로구 서순라길89-8, 서순라길 83"],["98","경제ㆍ상업시설","G밸리의료기기개발지원센터","구로구 G밸리 1단지 JnK디지털타워 1층 105~107호"],["97","경제ㆍ상업시설","서울 AI 허브","서초구 우면동 141"],["96","경제ㆍ상업시설","서울바이오허브","서울시 동대문구 회기로 117-3"],["95","경제ㆍ상업시설","서울XR센터 1층 로비","서울 마포구 매봉산로 37"],["94","경제ㆍ상업시설","서울게임콘텐츠센터","서울특별시 마포구 매봉산로 31 에스플렉스센터 시너지움 8~10층"],["93","경제ㆍ상업시설","서울도시제조허브","서울 성동구 아차산로17길 9"],["92","경제ㆍ상업시설","DDP패션몰","서울시 중구 마장로 22"],["91","경제ㆍ상업시설","지하도상가","서울시 중구, 종로구, 강남구 등 일대"],["90","경제ㆍ상업시설","열수송관","서남권역(강서구, 양천구, 구로구)동북권역(도봉구, 노원구, 중랑구, 의정부 장암동 일대 )"],["89","경제ㆍ상업시설","노원 플랜트","서울 노원구 덕릉로70길 99"],["88","경제ㆍ상업시설","목동 플랜트","서울 양천구 목동서로20"],["87","업무ㆍ주거시설","서울특별시청","서울특별시 중구 세종대로 110"],["86","업무ㆍ주거시설","서울창업허브창동(창동아우르네)","서울시 도봉구 마들로 13길 84"],["85","업무ㆍ주거시설","태양광 실증대상지: 목동 본사 사옥","서울 양천구 목동서로20"],["84","업무ㆍ주거시설","SBA 미디어콘텐츠센터","서울시 마포구 매봉산로 31"],["83","업무ㆍ주거시설","서울경제진흥원 본사","서울특별시 마포구 월드컵북로400"],["82","업무ㆍ주거시설","DMC첨단산업센터","서울특별시 마포구 성암로330"],["81","업무ㆍ주거시설","DMC산학협력연구센터","서울특별시 마포구 매봉산로 37"],["80","업무ㆍ주거시설","글로벌 마케팅센터","서울특별시 강서구 공항대로61길 29"],["79","업무ㆍ주거시설","서울창업허브(공덕)","서울시 마포구 백범로31길 21, 본관"],["78","업무ㆍ주거시설","서울창업허브M+","서울시 강서구 마곡중앙8로14"],["77","업무ㆍ주거시설","서울글로벌센터","서울시 종로구 종로 38"],["76","교육ㆍ환경시설","청년취업사관학교 양천","양천구 목동서로 339 3층"],["75","교육ㆍ환경시설","청년취업사관학교 서초","서포구 신반포로 지하 188 고속터미널역 내 지하1층"],["74","교육ㆍ환경시설","청년취업사관학교 강서","강서구 공항대로 61길 29 A동 1층"],["73","교육ㆍ환경시설","상상비즈아카데미","서울시 중구 퇴계로20길 42"],["72","교육ㆍ환경시설","학생회관","서울특별시 동대문구 서울시립대로 163"],["71","교육ㆍ환경시설","중앙도서관","서울특별시 동대문구 서울시립대로 163"],["70","교육ㆍ환경시설","국제학사","서울특별시 동대문구 서울시립대로 163"],["69","교육ㆍ환경시설","생활관","서울특별시 동대문구 서울시립대로 163"],["68","교육ㆍ환경시설","100주년 기념관 국제회의장","서울특별시 동대문구 서울시립대로 163"],["67","교육ㆍ환경시설","캠퍼스 교정(실외)","서울특별시 동대문구 서울시립대로 163"],["66","문화ㆍ관광ㆍ체육시설","용산구문화체육센터","서울시 용산구 백범로 350 용산구문화체육센터"],["65","문화ㆍ관광ㆍ체육시설","V-커머스 스튜디오","서울시 중구 마장로 22 DDP패션몰 4층"],["64","문화ㆍ관광ㆍ체육시설","충무로영상센터","서울 중구 퇴계로 214 충무로역사 지하 1층"],["63","문화ㆍ관광ㆍ체육시설","서울패션창작스튜디오","서울시 중구 마장로 22 DDP패션몰 5층"],["62","문화ㆍ관광ㆍ체육시설","서울문화재단 대학로센터 서울예술인지원센터","서울시 종로구 동숭길 122, 2층"],["61","문화ㆍ관광ㆍ체육시설","노들섬 복합문화공간","서울시 용산구 양녕로 445, 446 일대"],["60","문화ㆍ관광ㆍ체육시설","서울 광장","서울시 중구 세종대로 110"],["59","문화ㆍ관광ㆍ체육시설","광화문광장","서울특별시 종로구 세종대로 172"],["58","문화ㆍ관광ㆍ체육시설","SETEC 전시장 및 컨벤션센터","서울시 강남구 남부순환로 3104"],["57","문화ㆍ관광ㆍ체육시설","B the B","서울시 중구 을지로 281 동대문디자인플라자 DDP마켓 지하 2층"],["56","문화ㆍ관광ㆍ체육시설","서울영화센터","서울시 중구 마른내로 38"],["55","문화ㆍ관광ㆍ체육시설","청계천","서울시 중구 ~ 성동구"],["54","문화ㆍ관광ㆍ체육시설","서울어린이대공원","서울시 광진구 능동로 216"],["53","문화ㆍ관광ㆍ체육시설","고척스카이돔","서울시 구로구 경인로 430"],["52","문화ㆍ관광ㆍ체육시설","장충체육관","서울시 중구 장충동 동호로 241"],["51","문화ㆍ관광ㆍ체육시설","서울월드컵경기장","서울시 마포구 월드컵로 240"],["50","문화ㆍ관광ㆍ체육시설","서울도서관 로비","서울 중구 세종대로 110, 서울도서관"],["49","문화ㆍ관광ㆍ체육시설","신월야구공원","서울특별시 양천구 남부순환로64길 26"],["48","문화ㆍ관광ㆍ체육시설","목동빙상장","서울특별시 양천구 안양천로 939"],["47","문화ㆍ관광ㆍ체육시설","목동야구장","서울특별시 양천구 안양천로 939"],["46","문화ㆍ관광ㆍ체육시설","목동주경기장","서울특별시 양천구 안양천로 939"],["45","문화ㆍ관광ㆍ체육시설","잠실야구장","송파구 올림픽로 25(잠실동 10)"],["44","문화ㆍ관광ㆍ체육시설","효창운동장","서울시 용산구 효창원로177-15"],["43","문화ㆍ관광ㆍ체육시설","구의야구공원","서울특별시 광진구 워커힐로 57-30"],["42","문화ㆍ관광ㆍ체육시설","보라매공원","서울특별시 동작구 여의대방로 20길33"],["41","문화ㆍ관광ㆍ체육시설","서서울호수공원","서울특별시 양천구 신월동 149-20"],["40","문화ㆍ관광ㆍ체육시설","선유도공원","서울특별시 영등포구 선유로 343"],["39","문화ㆍ관광ㆍ체육시설","여의도공원","서울특별시 영등포구 여의공원로68(여의도동 20)"],["38","문화ㆍ관광ㆍ체육시설","경의선숲길공원","서울특별시 마포구 연남동(가좌역~용산문화체육센터)"],["37","문화ㆍ관광ㆍ체육시설","월드컵공원","서울특별시 마포구 월드컵로243-60"],["36","문화ㆍ관광ㆍ체육시설","경춘선숲길","서울특별시 노원구 하계동 107-2"],["35","문화ㆍ관광ㆍ체육시설","서울창포원","서울특별시 도봉구 마들로916"],["34","문화ㆍ관광ㆍ체육시설","중랑캠핑숲","서울특별시 중랑구 송림길 160"],["33","문화ㆍ관광ㆍ체육시설","북서울꿈의숲","서울특별시 강북구 월계로 173"],["32","문화ㆍ관광ㆍ체육시설","세종로공원","종로구 세종대로 189"],["31","문화ㆍ관광ㆍ체육시설","서울로 7017","서울시 중구 퇴계로 33, 2층 서울로관리사무소"],["30","문화ㆍ관광ㆍ체육시설","용산가족공원","용산구 서빙고로 185"],["29","문화ㆍ관광ㆍ체육시설","남산공원(백범광장)","중구 회현동1가 100-115"],["28","문화ㆍ관광ㆍ체육시설","동물원","경기도 과천시 막계동 665 일원"],["27","문화ㆍ관광ㆍ체육시설","치유의 숲","경기도 과천시 막계동 7-1"],["26","문화ㆍ관광ㆍ체육시설","서울대공원 식물원","경기도 과천시 막계동 산62-5 일대"],["25","문화ㆍ관광ㆍ체육시설","양화한강공원","서울시 영등포구 노들로 221"],["24","문화ㆍ관광ㆍ체육시설","강서한강공원","서울 강서구 양천로27길 279-23"],["23","문화ㆍ관광ㆍ체육시설","난지한강공원","서울 마포구 한강난지로 162"],["22","문화ㆍ관광ㆍ체육시설","여의도한강공원","서울 영등포구 여의동로 330"],["21","문화ㆍ관광ㆍ체육시설","망원한강공원","서울 마포구 마포나루길 467"],["20","문화ㆍ관광ㆍ체육시설","반포한강공원","서울 서초구 신반포로11길 40"],["19","문화ㆍ관광ㆍ체육시설","이촌한강공원","서울 용산구 이촌로72길 62"],["18","문화ㆍ관광ㆍ체육시설","잠원한강공원","서울 서초구 잠원로 221-124"],["17","문화ㆍ관광ㆍ체육시설","뚝섬한강공원","서울 광진구 자양동 704-1"],["16","문화ㆍ관광ㆍ체육시설","잠실한강공원","서울시 송파구 한가람로 65"],["15","문화ㆍ관광ㆍ체육시설","광나루한강공원","서울시 강동구 선사로 83-106"],["14","문화ㆍ관광ㆍ체육시설","그라운드플래닛","과천시 대공원광장로 80 그라운드플래닛"],["13","문화ㆍ관광ㆍ체육시설","서울랜드","경기도 과천시 광명로 181"],["12","도로ㆍ교통ㆍ주차시설","서소문청사 수소충전소","서울 중구 덕수궁길 15"],["11","도로ㆍ교통ㆍ주차시설","양재 수소충전소","서울 서초구 바우뫼로 12길 65"],["10","도로ㆍ교통ㆍ주차시설","자동차전용도로","서울시 12개 노선"],["9","도로ㆍ교통ㆍ주차시설","공공자전거(따릉이) 대여소","서울시 전역"],["8","도로ㆍ교통ㆍ주차시설","장애인콜택시 차고지","서울시 전역"],["7","도로ㆍ교통ㆍ주차시설","공영차고지","서울시 전역"],["6","도로ㆍ교통ㆍ주차시설","공영주차장","서울시 전역"],["5","도로ㆍ교통ㆍ주차시설","지하철 1~8호선 전동차","1~8호선 서울교통공사가 운영하는 전동차"],["4","도로ㆍ교통ㆍ주차시설","지하철 1~8호선 역사","역별 주소에 따름"],["3","보건ㆍ복지ㆍ의료시설","서울추모공원","서울시 서초구 양재대로 12길 74"],["2","보건ㆍ복지ㆍ의료시설","서울시립승화원","경기도 고양시 덕양구 통일로 504"],["1","보건ㆍ복지ㆍ의료시설","서울의료원 본관","서울시 중랑구 신내로156 서울의료원"]];
const TB_SRC={
  pms:['SBA 종합관리시스템 「실증기관장소」 목록(100건)','https://pms.rnbd.kr/jsp/main/index.do?w2xPath=/ui/common/empirical_place.xml','2026.12.21 조회'],
  notice:['SBA 「2026년 테스트베드 서울(장소제공형)」 공고(2026.4.10, 2026.10.30 수정)','https://seoul.rnbd.kr/client/c030100/c030100_04.jsp?cPage=1&seqNo=280',''],
  seoul2:['서울시 「테스트베드서울 2.0 가동」(2026.3.26)','https://news.seoul.go.kr/economy/archives/571787',''],
  stis:['서울테크노파크 STIS 「’26.07 vol.4 글로벌 테스트베드 동향과 서울형 실증생태계 발전방안」 본문 77쪽','https://stis.or.kr/pubs/20','PDF 84쪽'],
  osm:['OpenStreetMap 기여자(ODbL)','https://www.openstreetmap.org/copyright','']
};
const TB_PL={
  banpo:{n:'반포한강공원',pms:'20',gu:'서초구',hangang:true,basis:'OpenStreetMap 공원 경계(way 418249072) 안의 보행 구간',osm:'https://www.openstreetmap.org/way/418249072'},
  ydpark:{n:'여의도공원',pms:'39',gu:'영등포구',hangang:false,basis:'OpenStreetMap 공원 경계(way 682334253) 안의 보행 구간',osm:'https://www.openstreetmap.org/way/682334253'},
  cgc:{n:'청계천',pms:'55',gu:'종로구·중구·성동구 일부',hangang:false,basis:'청계천 하천 중심선에서 25m 이내 보행 구간(OpenStreetMap 기준, 분석용 근사 범위)',osm:''}
};
const TB_ORDER=['banpo','ydpark','cgc'];
const TB_STEPS=[['task','실증 신청 등록','#/task'],['place','후보지 비교','#/compare'],['route','실증 예정 경로 설정','#/route'],['analyze','운행환경 분석','#/route'],['checks','현장 확인 대상 도출','#/field'],['vs','실측값 등록','#/field?tab=vs'],['improve','환경 개선 검토','#/improve'],['review','사전검토서 생성','#/review']];
const TB_STAGES=['접수','사전진단 · 실증기관 의견조회','실증 안전성 평가','실증 승인(서울시)','협약 · 실증'];
const TB_TASKDEF={id:'가상-TB-001',title:'공원 보행로 야간 순찰로봇 실증',corp:'가상기업 A',type:'장소제공형 · 성능확인형',robot:'실외 순찰로봇',w:1.0,s:6,d:2,kg:85,kmh:4,cert:'미확인',period:'3개월',hours:'20:00~24:00',purpose:'공원 보행로를 정해진 경로로 순회하며 이상상황을 관리자에게 알리는 기능의 현장 성능 확인',stage:1};
let TB={task:{...TB_TASKDEF},place:'banpo',wp:{},vs:{},mock:[],done:{},timer:null};
try{const o=JSON.parse(localStorage.getItem('tb-state')||'null');if(o&&o.task)TB={...TB,...o,task:{...TB_TASKDEF,...o.task}}}catch(e){}
function tbSave(){try{localStorage.setItem('tb-state',JSON.stringify(TB))}catch(e){}}
const tbReady=()=>DS&&DS.key==='seoul:all';
const tbPl=(k=TB.place)=>TB_PL[k];
function tbScopeOf(k){return k==='cgc'?{corr:'cgc',n:TB_PL.cgc.n}:{poly:TB_POLY[k],n:TB_PL[k].n}}
function tbCrit(){const t=TB.task;if(S.w!==t.w||S.s!==t.s||S.d!==t.d){S.w=t.w;S.s=t.s;S.d=t.d;S.preset=(PRESETS.patrol.w===t.w&&PRESETS.patrol.s===t.s&&PRESETS.patrol.d===t.d)?'patrol':'custom'}}
function tbSetScope(k){S.scope=tbScopeOf(k);S.areaKey='tb:'+k;applySpace();S.site=null}
/* 테스트베드 화면에 들어올 때마다: 실증과제 운행조건 + 선택 후보지 범위로 맞춤 */
function tbEnsure(){if(!tbReady())return false;tbCrit();if(S.areaKey!=='tb:'+TB.place){tbSetScope(TB.place);BASE=compute({w:1.2,s:5,d:2.0},[]);if(!S.sel||!BYID[S.sel])S.sel=null}return true}
function tbWith(k,fn){const keep=S.scope,ka=S.areaKey;tbSetScope(k);try{return fn()}finally{S.scope=keep;S.areaKey=ka;applySpace()}}
function tbWithMode(m,fn){const k=S.dataMode;S.dataMode=m;applyMode(DS);try{return fn()}finally{S.dataMode=k;applyMode(DS)}}
const tbMode=()=>S.dataMode==='demo'?'demo':'real';
const tbModeTag=()=>tbMode()==='demo'?'<span class="tag unk">시연 모드 · 가상 실측값 포함</span>':'<span class="tag tbpub">공개데이터 분석</span>';

/* ---- 그래프 · 경로 ---- */
function tbGraph(){const g={};SEGS.forEach(s=>{const a=s.a.join(','),b=s.b.join(',');(g[a]??=[]).push({id:s.id,to:b,len:s.len});(g[b]??=[]).push({id:s.id,to:a,len:s.len})});return g}
function tbDij(g,src){const dist={},prev={},done=new Set();src.forEach(n=>dist[n]=0);
  for(;;){let u=null,best=Infinity;for(const k in dist)if(!done.has(k)&&dist[k]<best){best=dist[k];u=k}if(u==null)break;done.add(u);
    (g[u]||[]).forEach(e=>{const d=best+e.len;if(d<(dist[e.to]??Infinity)){dist[e.to]=d;prev[e.to]={n:u,id:e.id}}})}
  return {dist,prev}}
function tbPath(g,A,B){if(A.id===B.id)return [A.id];const {dist,prev}=tbDij(g,[A.a.join(','),A.b.join(',')]);
  const tg=[B.a.join(','),B.b.join(',')].filter(n=>dist[n]!=null).sort((x,y)=>dist[x]-dist[y])[0];if(tg==null)return null;
  const mid=[];let n=tg;while(prev[n]){mid.unshift(prev[n].id);n=prev[n].n}
  const out=[A.id,...mid.filter(i=>i!==A.id&&i!==B.id),B.id];return out}
let TB_RC={k:null,v:null};
function tbRoute(){const wp=(TB.wp[TB.place]||[]).filter(i=>BYID[i]);const key=TB.place+'|'+wp.join(',')+'|'+SEGS.length;if(TB_RC.k===key)return TB_RC.v;
  let v=null;if(wp.length>=2){const g=tbGraph();let ids=[],broken=false;for(let i=0;i<wp.length-1;i++){const p=tbPath(g,BYID[wp[i]],BYID[wp[i+1]]);if(!p){broken=true;break}p.forEach((id,j)=>{if(!(ids.length&&ids[ids.length-1]===id))ids.push(id)})}
    v=broken?{broken:true,ids:[],wp}:{ids,wp,len:ids.reduce((t,i)=>t+BYID[i].len,0)}}
  TB_RC={k:key,v};return v}
function tbAutoRoute(){/* 예시 경로: 후보지 보행망에서 가장 큰 연결 덩어리의 서쪽 끝 → 경로 거리 약 1.8km 지점. 실제 확정 경로가 아닌 가상 시연 경로 */
  const cs=components(SEGS.map(s=>s.id)).sort((a,b)=>b.len-a.len);if(!cs.length)return;const ids=new Set(cs[0].ids);
  const segs=SEGS.filter(s=>ids.has(s.id)),start=segs.reduce((a,b)=>Math.min(a.a[1],a.b[1])<=Math.min(b.a[1],b.b[1])?a:b);
  const g=tbGraph(),{dist,prev}=tbDij(g,[start.a.join(','),start.b.join(',')]);let best=null,bd=Infinity;
  for(const n in dist){const d=Math.abs(dist[n]-1800);if(prev[n]&&d<bd){bd=d;best=n}}
  if(!best)return;TB.wp[TB.place]=[start.id,prev[best].id];TB.done.route=1;tbSave()}
function tbRouteStat(ids,res){const st={ok:0,bad:0,unk:0},n={ok:0,bad:0,unk:0},it={};['w','s','d','o'].forEach(k=>it[k]={conf:0,check:0});let run=0,best=0;
  ids.forEach(i=>{const r=res[i],l=BYID[i].len;st[r.st]+=l;n[r.st]++;['w','s','d','o'].forEach(k=>{const c=itemCls(r,k);it[k][CONF_C.includes(c)||c==='plan'?'conf':'check']+=l});
    if(r.st==='ok'){run+=l;best=Math.max(best,run)}else run=0});
  const len=ids.reduce((t,i)=>t+BYID[i].len,0);
  const verdict=n.bad?'bad':n.unk?'unk':'ok';
  return {st,n,it,len,best,verdict,bad:ids.filter(i=>res[i].st==='bad'),unk:ids.filter(i=>res[i].st==='unk')}}
const TB_VERD={bad:['운행 제약 구간 있음','경로에 기준 미달 구간이 있습니다. 근거(공개 자료·추정·가상 실측)를 확인하세요.'],unk:['운행조건 충족 여부 확인 불가','공개데이터에 없는 항목(단차·장애물 등)이 있어 충족 여부를 판단할 수 없습니다. 현장 확인이 필요합니다.'],ok:['경로 전 구간 조건 충족(데이터 기준)','현장 확인 전에는 실제 운행 가능성을 확정하지 않습니다.']};
function tbChecks(ids,res){return ids.map(i=>({id:i,r:res[i],it:checkItems(res[i])})).filter(x=>x.it.length||x.r.st==='bad')}

/* ---- 후보지별 지표(공개데이터 · 현재 판정 데이터) ---- */
const TB_SC={};
function tbPlaceStat(k){const key=k+'|'+S.dataMode+'|'+JSON.stringify(crit())+'|'+JSON.stringify(S.survey)+(S.dataMode==='demo'?JSON.stringify(TB.vs):'');if(TB_SC[k]&&TB_SC[k].key===key)return TB_SC[k].v;
  const v=tbWith(k,()=>{const c=crit(),cur=compute(c,[]),P=priorityList(c);const len=SEGS.reduce((t,s)=>t+s.len,0),L={ok:0,bad:0,unk:0},it={};['w','s','d','o'].forEach(x=>it[x]={conf:0,est:0,miss:0});
    SEGS.forEach(s=>{const r=cur.res[s.id];L[r.st]+=s.len;['w','s','d','o'].forEach(x=>{const cl=itemCls(r,x);it[x][CONF_C.includes(cl)?'conf':cl==='est'||cl==='anom'?'est':'miss']+=s.len})});
    const nb=components(SEGS.filter(s=>cur.res[s.id].st!=='bad').map(s=>s.id));const pot=nb.length?Math.max(...nb.map(x=>x.len)):0;
    const G={conf:0,check:0,verify:0};P.forEach(x=>G[x.grp]++);
    return {n:SEGS.length,len,cnt:{...cur.cnt},L,it,pot,largest:cur.largest,G}});
  TB_SC[k]={key,v};return v}
const pc=(a,b)=>b?Math.round(a/b*100):0;

/* ---- 공통 UI ---- */
function tbSteps(cur){const r=tbRoute();const st={task:!!TB.done.task,place:!!TB.done.place,route:!!(r&&r.ids&&r.ids.length),analyze:!!TB.done.analyze,checks:!!TB.done.checks,vs:Object.keys(TB.vs).length>0,improve:!!TB.done.improve,review:!!TB.done.review};
  return `<div class="tbsteps">${TB_STEPS.map(([k,n,go],i)=>`<a class="tbst ${st[k]?'done':''} ${cur===k?'on':''}" data-go="${go}"><i>${st[k]?'✓':i+1}</i><span>${n}</span></a>`).join('')}</div>`}
function tbHead(step,title,sub,right,body){tbEnsure();return shell([[title]],title,sub,right,`<div class="tbcol">${tbSteps(step)}${body}</div>`)}
const tbSrc=k=>{const s=TB_SRC[k];return `<a class="tbsrc" href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}${s[2]?' · '+esc(s[2]):''}</a>`};
function tbWait(title){return shell([[title]],title,'','',`<div class="blk" style="padding:28px 32px;flex:1"><div class="note">${S.staticFailed?'서울 보행 데이터를 불러오지 못했습니다. 새로고침해 주세요.':'<span class="spin sm"></span> 서울 보행 데이터(OpenStreetMap 기반)를 불러오는 중입니다. 잠시 후 자동으로 표시됩니다.'}</div></div>`)}
const tbV=(v,u,dec=1)=>v==null?'<span class="tbmiss">확인 불가</span>':`${(+v).toFixed(dec)}${u}`;
const tbL=m=>fmtL(m);
function tbModeSw(){return `<div class="seg" role="radiogroup" aria-label="판정 데이터"><button class="${tbMode()==='real'?'on':''}" data-act="dataMode" data-arg="real" role="radio" aria-checked="${tbMode()==='real'}">공개데이터 분석</button><button class="${tbMode()==='demo'?'on':''}" data-act="dataMode" data-arg="demo" role="radio" aria-checked="${tbMode()==='demo'}">시연 모드 (가상 실측)</button></div>`}

/* ============ 1. 실증과제 ============ */
function pgTask(){const t=TB.task;TB.done.task=1;tbSave();
  const f=(k,lab,unit,step)=>`<label class="tbf"><span>${lab}</span><div class="tbin"><input class="field" type="number" step="${step}" value="${t[k]}" data-tb="task.${k}">${unit?`<em>${unit}</em>`:''}</div></label>`;
  const tx=(k,lab)=>`<label class="tbf"><span>${lab}</span><input class="field" value="${esc(t[k])}" data-tb="task.${k}"></label>`;
  return tbHead('task','실증과제','테스트베드서울 장소제공형 실증 신청 1건을 등록하고 사전검토 단계를 따라갑니다. <b>과제·기업·로봇 제원은 모두 가상</b>이며, 실제 신청·운영 사실이 아닙니다.',
   `<button class="btn" data-go="#/mock">모의 검증 기록</button><button class="btn solid" data-go="#/compare">후보지 비교로</button>`,
   `<div class="tbgrid2">
    <div class="blk tbcard"><div class="tbch"><h3>실증 신청 (가상)</h3><span class="tag unk">가상 과제</span></div>
      <div class="tbform">${tx('title','과제명')}${tx('corp','신청 기업')}${tx('robot','로봇 종류')}<label class="tbf"><span>지원 유형</span><input class="field" value="${esc(t.type)}" disabled></label>${tx('purpose','실증 목적')}${tx('period','실증 기간')}${tx('hours','운행 시간대')}</div>
      <div class="tbch" style="margin-top:22px"><h3>로봇 운행조건 (신청서 기재값 가정)</h3></div>
      <div class="tbform c3">${f('w','필요 유효 폭','m',0.1)}${f('s','최대 종단경사','%',0.5)}${f('d','넘을 수 있는 단차','cm',0.5)}${f('kg','총중량','kg',1)}${f('kmh','최고 속도','km/h',0.5)}<label class="tbf"><span>운행안전인증</span><select class="field" data-tb="task.cert">${['미확인','보유','미보유'].map(x=>`<option ${t.cert===x?'selected':''}>${x}</option>`).join('')}</select></label></div>
      <p class="note" style="margin-top:12px">폭·경사·단차는 보행 구간 판정 기준으로, 총중량·속도·인증은 장소별 운영 조건 확인에 씁니다. 값은 시연용 가정이며 실제 제품 제원이 아닙니다.</p>
      <div style="display:flex;gap:10px;margin-top:14px"><button class="btn ghost" data-act="tbReset">가상 과제 초기화</button></div></div>
    <div style="display:flex;flex-direction:column;gap:16px;min-width:0">
     <div class="blk tbcard"><div class="tbch"><h3>처리 단계</h3><span class="sub">공고문 선정 절차 기준 · 현재 단계는 가상</span></div>
      <ol class="tbflow">${TB_STAGES.map((s,i)=>`<li class="${i<t.stage?'done':i===t.stage?'on':''}"><i>${i+1}</i><div><b>${s}</b>${i===1?'<small>이 모듈이 돕는 단계: 실증지 사전진단 근거 · 실증기관 의견조회 자료 · 안전성 평가 참고자료</small>':i===2?'<small>안전성 평가단 검토 · 안전책임 상호확약</small>':''}</div></li>`).join('')}</ol>
      <p class="note" style="margin-top:10px">실증기관은 안전 위협·인프라 훼손 등의 사유로 수용하지 않을 수 있고, 불수용 시 선정에서 제외됩니다(공고문). ${tbSrc('notice')}</p></div>
     <div class="blk tbcard"><div class="tbch"><h3>이 모듈이 내는 자료</h3></div>
      <ul class="tblist"><li><b>후보지 비교</b> — 실증장소 목록의 공원·하천 3곳을 같은 운행조건으로 비교</li><li><b>실증 예정 경로 분석</b> — 지정한 경로의 폭·경사·단차·장애물 확인 상태와 제약 구간</li><li><b>현장 확인 대상</b> — 공개데이터로 확인할 수 없는 구간·항목 목록(CSV)</li><li><b>환경 개선 검토</b> — 제약 구간 정비를 가정한 경로 지표 변화(시뮬레이션)</li><li><b>사전검토서</b> — 위 결과와 한계를 묶은 검토 자료</li></ul></div>
    </div></div>`)}

/* ============ 2. 실증장소 ============ */
function pgPlaces(){const q=(S._tbQ||'').trim(),cat=S._tbCat||'all';const cats=[...new Set(TB_PMS.map(p=>p[1]))];
  const pil=Object.fromEntries(TB_ORDER.map(k=>[TB_PL[k].pms,k]));
  let L=TB_PMS.filter(p=>(cat==='all'||p[1]===cat)&&(!q||(p[2]+p[3]).includes(q)));
  const sel=S._tbPms||TB_PL[TB.place].pms,sp=TB_PMS.find(p=>p[0]===sel)||TB_PMS[0],sk=pil[sp[0]];
  const st=sk&&tbReady()?tbPlaceStat(sk):null;
  const A=[['공간 규모·운행 가능 구역',st?`보행 구간 ${fmtN(st.n)}개 · ${tbL(st.len)} (분석 범위 기준)`:null],['보도 폭 자료',st?`공개 자료 ${pc(st.it.w.conf,st.len)}% (연장 기준) · 나머지 결측`:null],['경사 자료',st?`고도 기반 추정 ${pc(st.it.s.est,st.len)}% · 실측 0%`:null],['단차·장애물 자료',st?'공개 자료 없음 — 현장 확인 필요':null],['충전 공간',null],['통신 환경',null],['전력 공급',null],['사고 대응 절차',null],['로봇 운행 조건',sk==='banpo'?'한강공원: 운행안전인증, 총중량 100kg 이하, 시속 5km 이하, 지정 운행구역·시간 준수(정책보고서 인용)':null],['사용 가능 기간·시간대',null]];
  return tbHead('place','실증장소',`SBA 종합관리시스템에 공개된 실증기관장소 ${TB_PMS.length}건입니다. 실증자원 DB가 장소별로 담아야 할 <b>로봇 실증 속성</b>을 함께 보여 줍니다. 공원·하천 3곳만 이 데모에서 보행망 분석 값을 산출했고, 나머지 속성은 공개자료가 없어 <b>확인 불가</b>로 둡니다.`,
   `<button class="btn solid" data-go="#/compare">후보지 비교</button>`,
   `<div class="tbgrid2 wide">
    <div class="blk tbcard" style="display:flex;flex-direction:column;min-height:0"><div class="tbch"><h3>실증장소 목록</h3><span class="sub">${tbSrc('pms')}</span></div>
     <div class="tbtools"><input class="field" placeholder="장소명·주소 검색" value="${esc(q)}" data-tb="q"><select class="field" data-tb="cat"><option value="all">전체 분류</option>${cats.map(c=>`<option ${cat===c?'selected':''}>${c}</option>`).join('')}</select><span class="sub">${fmtN(L.length)}건</span></div>
     <div class="tbscroll"><table class="t tbt"><thead><tr><th>번호</th><th>분류</th><th>실증장소</th><th>주소</th><th>이 데모</th></tr></thead><tbody>${L.map(p=>`<tr class="click ${p[0]===sp[0]?'sel':''}" data-act="tbPms" data-arg="${p[0]}"><td class="mono">${p[0]}</td><td>${esc(p[1].replace('ㆍ','·'))}</td><td><b>${esc(p[2])}</b></td><td class="sub">${esc(p[3])}</td><td>${pil[p[0]]?'<span class="tag tbpub">시범 분석</span>':''}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="blk tbcard"><div class="tbch"><h3>${esc(sp[2])}</h3><span class="sub">No.${sp[0]} · ${esc(sp[1].replace('ㆍ','·'))}</span></div>
     <p class="sub" style="margin:-4px 0 14px">${esc(sp[3])}</p>
     <table class="t tbkv"><tbody>${A.map(([k,v])=>`<tr><th>${k}</th><td>${v?esc(v):'<span class="tbmiss">확인 불가 · 공개자료 없음</span>'}</td></tr>`).join('')}</tbody></table>
     <p class="note" style="margin-top:12px">정책보고서는 현재 장소 리스트가 목록 제공에 머물러 있고, 장소별 운행 가능 구역·충전 공간·통신 환경·사고 대응 절차가 표준화되어 있지 않다고 짚으며, 각 장소의 검증 가능 수준을 보여 주는 실증역량 DB로의 고도화가 필요하다고 제시합니다. ${tbSrc('stis')}</p>
     ${sk?`<div style="display:flex;gap:10px;margin-top:14px"><button class="btn solid" data-act="tbPick" data-arg="${sk}">이 장소를 후보지로 선택</button></div>`:'<p class="note" style="margin-top:14px">이 장소는 이번 시범 분석 대상이 아닙니다.</p>'}</div></div>`)}

/* ============ 3. 후보지 비교 ============ */
function pgCompare(){if(!tbEnsure())return tbWait('후보지 비교');TB.done.place=1;tbSave();const c=crit();const R=TB_ORDER.map(k=>[k,tbPlaceStat(k)]);
  const row=(lab,f,sub)=>`<tr><th>${lab}${sub?`<small>${sub}</small>`:''}</th>${R.map(([k,s])=>`<td class="${k===TB.place?'on':''}">${f(s,k)}</td>`).join('')}</tr>`;
  const bar=(s)=>{const t=s.len||1;return `<div class="tbbar"><i class="ok" style="width:${s.L.ok/t*100}%"></i><i class="bad" style="width:${s.L.bad/t*100}%"></i><i class="unk" style="width:${s.L.unk/t*100}%"></i></div>`};
  return tbHead('place','후보지 비교',`실증과제 운행조건(${condText(c)})으로 후보지 3곳의 보행망을 같은 방식으로 비교합니다. 판정 데이터: <b>${modeLabel()[0]}</b>. 종합 점수나 순위는 내지 않습니다 — 실증 가능 여부는 실증기관 의견조회·현장 확인으로 정해집니다.`,
   `${tbModeSw()}<button class="btn solid" data-go="#/route">경로 설정으로</button>`,
   `<div class="blk tbcard" style="flex:1;min-height:0;overflow:auto"><table class="t tbcmp"><thead><tr><th></th>${R.map(([k])=>`<th class="${k===TB.place?'on':''}"><div class="tbph"><b>${TB_PL[k].n}</b><span class="sub">실증장소 No.${TB_PL[k].pms} · ${TB_PL[k].gu}</span></div>${k===TB.place?'<span class="tag tbpub">선택한 후보지</span>':`<button class="btn sm" data-act="tbPick" data-arg="${k}">후보지로 선택</button>`}</th>`).join('')}</tr></thead><tbody>
     ${row('분석 범위',(s,k)=>`<span class="sub">${esc(TB_PL[k].basis)}</span>`)}
     ${row('보행 구간',s=>`<b class="num">${fmtN(s.n)}</b>개 · ${tbL(s.len)}`)}
     ${row('판정 구성',s=>`${bar(s)}<div class="tb3"><span><i class="gl"></i>충족 ${tbL(s.L.ok)}</span><span><i class="gl bad"></i>제약 ${tbL(s.L.bad)}</span><span><i class="gl unk"></i>확인 불가 ${tbL(s.L.unk)}</span></div>`,'연장 기준')}
     ${row('폭 근거',s=>`확인 ${pc(s.it.w.conf,s.len)}% · 결측 ${pc(s.it.w.miss,s.len)}%`,'공개 자료(또는 실측)')}
     ${row('경사 근거',s=>`확인 ${pc(s.it.s.conf,s.len)}% · 추정 ${pc(s.it.s.est,s.len)}% · 결측 ${pc(s.it.s.miss,s.len)}%`)}
     ${row('단차·장애물 근거',s=>`확인 ${pc(Math.min(s.it.d.conf,s.it.o.conf),s.len)}% · 결측 ${pc(Math.max(s.it.d.miss,s.it.o.miss),s.len)}%`)}
     ${row('최대 잠재 연결망',s=>`${tbL(s.pot)}`,'충족+확인 불가 구간이 이어진 최대 연장 · 실제 연속 운행거리 아님')}
     ${row('제약 구간 근거',s=>`확인된 제약 ${s.G.conf} · 현장 확인 필요 ${s.G.check} · 데이터 검증 ${s.G.verify}`)}
     ${row('장소 운영 조건',(s,k)=>TB_PL[k].hangang?'한강공원 실외이동로봇 조건 있음(인증·100kg·5km/h·지정 구역·시간)':'<span class="tbmiss">공개자료로 확인 불가</span>')}
    </tbody></table>
    <p class="note" style="padding:14px 18px 4px">확인된 제약이 0개라고 해서 정비가 필요 없다는 뜻은 아닙니다. 단차·장애물 공개자료가 없어 대부분 구간이 ‘확인 불가’로 남으며, 현장 확인 전에는 실제 로봇 운행 가능성을 확정하지 않습니다. 장소 정보 ${tbSrc('pms')} · 보행망 ${tbSrc('osm')}</p></div>`)}

/* ============ 4. 운행환경 분석 (실증 예정 경로) ============ */
function pgRoute(){
  return `<div id="mapbar"><div id="mapctl"></div></div><div id="attr"></div><div id="callout"></div><div id="tags"></div><div id="mapload"></div>
  <aside class="panel tbrp" id="right"><div id="tbRoute"></div></aside>
  <div id="maplegend" class="panel">${[['ok','충족'],['bad','제약'],['unk','확인 불가']].map(([k,n])=>{const v=S.layers[k]!==false;return `<div class="lyr" data-act="layer" data-arg="${k}" role="checkbox" aria-checked="${v}"><span class="cb ${v?'on':''}"></span><i class="gl ${k==='ok'?'':k}"></i><span>${n}</span></div>`}).join('')}<div class="lyr"><i class="gl tbrk"></i><span>실증 예정 경로(가상)</span></div></div>`}
function updRoute(){const el=$('#tbRoute');if(!el)return;
  if(!tbEnsure()){el.innerHTML='<div class="note" style="padding:20px"><span class="spin sm"></span> 서울 보행 데이터를 불러오는 중입니다.</div>';return}
  const pl=tbPl(),cur=compute(crit(),[]);if(!(TB.wp[TB.place]||[]).length&&S._tbNoAuto!==TB.place)tbAutoRoute();
  const r=tbRoute(),wp=TB.wp[TB.place]||[];let body='';
  if(r&&r.ids&&r.ids.length){TB.done.analyze=1;tbSave();const s=tbRouteStat(r.ids,cur.res),V=TB_VERD[s.verdict];
    const itRow=(k,lab)=>`<div class="tbit"><span>${lab}</span><i><u class="c" style="width:${s.it[k].conf/s.len*100}%"></u></i><b>${pc(s.it[k].conf,s.len)}%</b></div>`;
    body=`<div class="tbv ${s.verdict}"><b>${V[0]}</b><span>${V[1]}</span></div>
     <div class="tbk3"><div><small>경로 연장</small><b class="num">${tbL(s.len)}</b><em>${r.ids.length}개 구간</em></div><div><small>제약</small><b class="num" style="color:var(--bad)">${s.n.bad}</b><em>${tbL(s.st.bad)}</em></div><div><small>확인 불가</small><b class="num" style="color:var(--unk)">${s.n.unk}</b><em>${tbL(s.st.unk)}</em></div></div>
     <div class="tbsec"><div class="lbl">항목별 확인 비율 <span>연장 기준 · ${tbMode()==='demo'?'공개 자료+가상 실측':'공개 자료'}</span></div>${itRow('w','보도 폭')}${itRow('s','경사')}${itRow('d','단차')}${itRow('o','장애물')}<p class="note" style="margin-top:6px">경사 ‘추정’(고도 자료 기반)은 확인으로 세지 않습니다.</p></div>
     <div class="tbsec"><div class="lbl">최장 연속 충족 구간 <span>지도 분석값</span></div><b class="num" style="font-size:20px">${tbL(s.best)}</b><p class="note">경로 순서대로 충족 구간이 끊김 없이 이어진 최대 길이입니다. 실제 로봇의 연속 운행거리·주행 성공률과 다릅니다.</p></div>
     <div class="tbsec"><div class="lbl">경로 구간 <span>지도에서 구간을 누르면 확인</span></div><div class="tbsegs">${r.ids.map((i,j)=>{const x=cur.res[i];return `<div class="tbsg ${S.sel===i?'sel':''}" data-act="tbSel" data-arg="${i}">${gl(x.st)}<span class="mono">${j+1}</span><span class="id">${i}</span><span class="rs ${x.st==='ok'?'':x.st}">${esc(reason(x))}</span><span class="ln">${fmtN(x.seg.len)}m</span></div>`}).join('')}</div></div>`}
  else if(r&&r.broken)body=`<div class="tbv bad"><b>경로를 잇지 못했습니다</b><span>선택한 지점이 보행망에서 서로 연결되어 있지 않습니다. 지점을 다시 고르세요.</span></div>`;
  else body=`<div class="note" style="padding:6px 0">지도에서 구간을 2개 이상 눌러 출발·경유·도착 지점을 정하면, 보행망 최단 경로로 잇고 운행환경을 분석합니다.</div>`;
  el.innerHTML=`<div class="tbrh"><div><small>실증 예정 경로 · ${esc(pl.n)}</small><h2>가상 시연 경로</h2></div>${tbModeTag()}</div>
   <p class="note tbwarn">실제 확정된 로봇 운행 경로가 아닙니다. 시연을 위해 정한 경로입니다.</p>
   <div class="tbrt"><button class="btn sm ${S.rtEdit?'solid':''}" data-act="tbEdit">${S.rtEdit?'지점 선택 중 · 완료':'경로 지점 편집'}</button><button class="btn sm" data-act="tbAuto">예시 경로</button><button class="btn sm ghost" data-act="tbClearWp">지우기</button><span class="sub">지점 ${wp.length}개</span></div>
   ${S.rtEdit?'<p class="note" style="margin:-4px 0 10px">지도에서 구간을 누르면 지점이 추가되고, 다시 누르면 빠집니다. 순서대로 이어집니다.</p>':''}
   ${body}
   <div class="tbrt" style="margin-top:14px"><button class="btn sm" data-go="#/compare">후보지 비교</button><button class="btn sm solid" data-go="#/field">현장 확인 대상</button></div>
   <p class="note" style="margin-top:10px">운행조건 ${condText()} · 판정 데이터 ${modeLabel()[0]} · ${tbSrc('osm')}</p>`;
  S.layers.flow=false;drawMap(cur,[],cur);
}
function tbRouteFC(){const pg=route().p[0];if(pg!=='route'||!tbReady())return {type:'FeatureCollection',features:[]};const r=tbRoute();
  return {type:'FeatureCollection',features:r&&r.ids?r.ids.map(i=>({type:'Feature',properties:{},geometry:{type:'LineString',coordinates:BYID[i].geo.map(p=>[p[1],p[0]])}})):[]}}
function tbMarks(map,arr){if(route().p[0]!=='route'||!tbReady())return;(TB.wp[TB.place]||[]).filter(i=>BYID[i]).forEach((i,j,a)=>{const s=BYID[i],m=s.geo[Math.floor(s.geo.length/2)],e=document.createElement('div');e.className='tbwp';e.textContent=j===0?'출발':j===a.length-1?'도착':String(j);arr.push(new maplibregl.Marker({element:e,anchor:'bottom',offset:[0,-4]}).setLngLat([m[1],m[0]]).addTo(map))})}
function tbMapClick(id){if(route().p[0]!=='route')return false;if(S.rtEdit){const a=TB.wp[TB.place]||(TB.wp[TB.place]=[]),i=a.indexOf(id);if(i>=0)a.splice(i,1);else a.push(id);S._tbNoAuto=TB.place;TB.done.route=1;tbSave()}else S.sel=S.sel===id?null:id;updRoute();return true}

/* ============ 5. 현장 확인 (대상 도출 · 실측값 등록) ============ */
function tbVirtual(id){/* 시연용 가상 실측값: 구간ID로 정해지는 고정값(무작위 아님). 실제 조사값이 아니다 */
  let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))>>>0;const s=BYID[id],r=judge(s,crit(),[]),o={};
  if(!CONF_C.includes(itemCls(r,'w')))o.w=[2.4,1.8,3.0,1.6,0.9,2.2,1.4][h%7];
  const sc=itemCls(r,'s');if(!['field','obs'].includes(sc))o.s=sc==='est'&&r.v.s<=ANOM_S?Math.round(r.v.s*10)/10:[1.5,3.0,4.5,2.0,7.5][h%5];
  if(!CONF_C.includes(itemCls(r,'d')))o.d=[0.5,1.0,1.5,3.0,0.8,2.5,1.2][(h>>3)%7];
  if(!CONF_C.includes(itemCls(r,'o')))o.o=(h>>5)%9===0?'있음':'없음';
  return o}
function pgField(tab){if(!tbEnsure())return tbWait('현장 확인');const r=tbRoute();
  if(!r||!r.ids||!r.ids.length)return tbHead('checks','현장 확인','','',`<div class="blk tbcard"><p class="note">먼저 ‘운행환경 분석’에서 실증 예정 경로를 정해 주세요.</p><div style="margin-top:12px"><button class="btn solid" data-go="#/route">경로 설정</button></div></div>`);
  const pub=tbWithMode('real',()=>compute(crit(),[])),cur=compute(crit(),[]);const L=tbChecks(r.ids,pub.res);TB.done.checks=1;tbSave();
  const vsN=r.ids.filter(i=>TB.vs[i]).length,isV=tab==='vs';
  const tabs=`<div class="tbtabs"><a class="${!isV?'on':''}" data-go="#/field">현장 확인 대상 <b>${L.length}</b></a><a class="${isV?'on':''}" data-go="#/field?tab=vs">실측값 등록 <b>${vsN}</b></a></div>`;
  let body;
  if(!isV){body=`<div class="blk tbcard" style="flex:1;min-height:0;display:flex;flex-direction:column">${tabs}
    <p class="note" style="margin:4px 0 12px">공개데이터 분석 기준으로, 경로 ${r.ids.length}개 구간 중 <b>${L.length}개</b>가 하나 이상의 항목을 공개자료로 확인할 수 없거나 제약으로 판정되었습니다. 이 구간이 현장 확인 대상입니다. ‘충족’ 판정이 나와도 근거가 추정이면 대상에 넣습니다.</p>
    <div class="tbscroll"><table class="t tbt"><thead><tr><th>순서</th><th>구간</th><th>연장</th><th>공개데이터 판정</th><th>확인할 항목</th><th>관리 유형(추정)</th><th>참고값</th></tr></thead><tbody>${L.map(x=>{const v=x.r.v;return `<tr><td class="mono">${r.ids.indexOf(x.id)+1}</td><td class="mono">${x.id}</td><td>${fmtN(x.r.seg.len)}m</td><td>${tag(x.r.st)} <span class="sub">${esc(reason(x.r))}</span></td><td>${esc(itTxt(x.it))||'—'}</td><td class="sub">${esc(mgrName(x.r.seg))}</td><td class="sub">폭 ${tbV(v.w,'m')} · 경사 ${tbV(v.s,'%')} · 단차 ${tbV(v.d,'cm')} · 장애물 ${v.o??'<span class="tbmiss">확인 불가</span>'}</td></tr>`}).join('')}</tbody></table></div></div>`}
  else{const rows=L.map(x=>{const vs=TB.vs[x.id]||{},inp=(k,u,st)=>`<input class="field sm" ${tbMode()==='demo'?'':'disabled'} type="${k==='o'?'text':'number'}" step="${st||0.1}" value="${vs[k]??''}" placeholder="${x.it.some(([kk])=>kk===k)?'입력':'—'}" data-tb="vs.${x.id}.${k}">`;
      const after=cur.res[x.id];return `<tr><td class="mono">${r.ids.indexOf(x.id)+1}</td><td class="mono">${x.id}</td><td class="sub">${esc(itTxt(x.it))||'—'}</td><td>${inp('w')}</td><td>${inp('s',0,0.5)}</td><td>${inp('d',0,0.5)}</td><td><select class="field sm" ${tbMode()==='demo'?'':'disabled'} data-tb="vs.${x.id}.o"><option value="">—</option>${['없음','있음'].map(o=>`<option ${vs.o===o?'selected':''}>${o}</option>`).join('')}</select></td><td>${tag(x.r.st)}</td><td>${tbMode()==='demo'?tag(after.st):'<span class="sub">—</span>'}</td></tr>`}).join('');
    body=`<div class="blk tbcard" style="flex:1;min-height:0;display:flex;flex-direction:column">${tabs}
     <div class="tbrt" style="margin:4px 0 10px">${tbModeSw()}${tbMode()==='demo'?`<button class="btn sm" data-act="tbFillV">가상 실측값 채우기</button><button class="btn sm ghost" data-act="tbClearV">가상값 지우기</button>`:''}<span class="sub">가상 실측값 ${vsN}개 구간</span></div>
     <p class="note" style="margin-bottom:10px">${tbMode()==='demo'?'<b>시연 모드</b>: 여기 넣는 값은 <b>가상 실측(시연)</b>으로 표시되며 실제 현장조사 결과가 아닙니다. 현장조사 후 결과가 어떻게 바뀌는지 보여 주는 용도입니다.':'<b>공개데이터 분석</b>에서는 가상값을 넣을 수 없습니다. 실제 조사값은 아래 양식 CSV를 채워 기존 ‘조사 결과 올리기’로 반영합니다. 가상 실측을 시연하려면 시연 모드로 바꾸세요.'}</p>
     <div class="tbscroll"><table class="t tbt"><thead><tr><th>순서</th><th>구간</th><th>확인할 항목</th><th>유효 폭(m)</th><th>경사(%)</th><th>단차(cm)</th><th>장애물</th><th>공개데이터 판정</th><th>시연 판정</th></tr></thead><tbody>${rows}</tbody></table></div></div>`}
  return tbHead(isV?'vs':'checks','현장 확인',`${esc(tbPl().n)} 가상 시연 경로의 현장 확인 대상입니다. 판정 근거가 공개 자료가 아닌 항목(추정·결측·이상값)을 구간별로 모았습니다.`,
   `<button class="btn" data-act="tbCsv">현장 확인 양식 CSV</button><button class="btn" data-go="#/survey">조사 결과 올리기</button><button class="btn solid" data-go="#/improve">환경 개선 검토로</button>`,body)}
function tbCsv(){const r=tbRoute();if(!r||!r.ids)return;const pub=tbWithMode('real',()=>compute(crit(),[])),L=tbChecks(r.ids,pub.res),q=v=>`"${String(v??'').replace(/"/g,'""')}"`;
  const H=['구간ID','경로순서','연장_m','공개데이터판정','확인항목','관리유형_추정','참고_유효폭_m','참고_경사_pct','참고_단차_cm','참고_장애물','실측_유효폭_m','실측_경사_pct','실측_단차_cm','실측_장애물','조사일','조사자','메모'];
  const rows=L.map(x=>{const v=x.r.v;return [x.id,r.ids.indexOf(x.id)+1,x.r.seg.len,ST[x.r.st],q(itTxt(x.it)),q(mgrName(x.r.seg)),v.w??'',v.s??'',v.d??'',v.o??'','','','','','','',''].join(',')});
  dl(`현장확인양식_${tbPl().n}_가상시연경로_${today.replace(/\./g,'')}.csv`,[`# ${tbPl().n} 가상 시연 경로(실제 확정 경로 아님) / 운행조건 ${condText()} / 공개데이터 분석 기준 / 실측 칸만 채워 올리면 ‘현장 실측’으로 반영`,H.join(',')].concat(rows).join('\n'))}

/* ============ 6. 환경 개선 검토 ============ */
function pgImprove(){if(!tbEnsure())return tbWait('환경 개선 검토');const r=tbRoute();TB.done.improve=1;tbSave();
  if(!r||!r.ids||!r.ids.length)return tbHead('improve','환경 개선 검토','','',`<div class="blk tbcard"><p class="note">먼저 실증 예정 경로를 정해 주세요.</p><div style="margin-top:12px"><button class="btn solid" data-go="#/route">경로 설정</button></div></div>`);
  const c=crit(),mods=activeMods(),cur=compute(c,[]),aft=compute(c,mods),a=tbRouteStat(r.ids,cur.res),b=tbRouteStat(r.ids,aft.res);
  const P=priorityList(c),inR=new Set(r.ids),PR=P.filter(x=>inR.has(x.s.id)).sort((x,y)=>r.ids.indexOf(x.s.id)-r.ids.indexOf(y.s.id));const fx=new Set(S.fixIds||[]);
  const kv=(lab,x,y,f,good)=>{const d=y-x;return `<div><small>${lab}</small><div class="tbba"><span>${f(x)}</span><i>→</i><b>${f(y)}</b></div><em class="${!mods.length||!d?'':(good?d>0:d<0)?'up':'dn'}">${!mods.length?'정비 가정 없음':!d?'변화 없음':(d>0?'+':'')+f(d)}</em></div>`};
  return tbHead('improve','환경 개선 검토',`실증 예정 경로의 제약 구간을 근거별로 나누고, 정비를 가정할 때 경로 지표가 어떻게 바뀌는지 봅니다. 판정 데이터: <b>${modeLabel()[0]}</b>. 정비 효과는 <b>시뮬레이션</b>이며 비용·공사 가능 여부는 반영하지 않습니다.`,
   `${tbModeSw()}<button class="btn" data-go="#/priority">후보지 전체 정비 검토 목록</button><button class="btn solid" data-go="#/review">사전검토서로</button>`,
   `<div class="blk tbcard"><div class="tbch"><h3>정비 가정</h3><span class="sub">여러 개 선택 가능</span></div><div class="tbrt">${SCEN.map(x=>`<button class="btn sm ${S.scen[x.key]?'solid':''}" data-act="scenToggle" data-arg="${x.key}">${x.short}</button>`).join('')}<button class="btn sm ${S.scen.pick?'solid':''}" data-act="scenToggle" data-arg="pick">선택 구간 정비${fx.size?` (${fx.size})`:''}</button></div>
     <div class="tbk4">${kv('조건 충족 연장',a.st.ok,b.st.ok,tbL,true)}${kv('제약 구간',a.n.bad,b.n.bad,x=>fmtN(x)+'개',false)}${kv('확인 불가 구간',a.n.unk,b.n.unk,x=>fmtN(x)+'개',false)}${kv('최장 연속 충족',a.best,b.best,tbL,true)}</div>
     <p class="note" style="margin-top:8px">경로 판정: ${TB_VERD[a.verdict][0]} → <b>${TB_VERD[b.verdict][0]}</b>. 단차 정비 가정은 확인 불가 단차에 계획값을 넣으므로 ‘계획값’으로 표시되며 실측을 대신하지 않습니다.</p></div>
    <div class="blk tbcard" style="flex:1;min-height:0;display:flex;flex-direction:column"><div class="tbch"><h3>경로 제약 구간 ${PR.length}개</h3><span class="sub">${Object.keys(PGRP).map(k=>`${PGRP[k][0]} ${PR.filter(x=>x.grp===k).length}`).join(' · ')}</span></div>
     ${PR.length?`<div class="tbscroll"><table class="t tbt"><thead><tr><th>순서</th><th>구간</th><th>분류</th><th>제약 내용</th><th>판정 근거</th><th>필요 조치</th><th>관리 유형(추정)</th><th>정비 가정</th></tr></thead><tbody>${PR.map(x=>`<tr><td class="mono">${r.ids.indexOf(x.s.id)+1}</td><td class="mono">${x.s.id}</td><td><span class="tbg ${x.grp}">${PGRP[x.grp][0]}</span></td><td>${esc(reason(x.r))}</td><td class="sub">${esc(evid(x))}</td><td>${esc(actionOf(x))}</td><td class="sub">${esc(mgrName(x.s))}</td><td>${x.grp==='verify'?'<span class="sub">제외</span>':`<button class="btn sm ${fx.has(x.s.id)?'solid':''}" data-act="togFix" data-arg="${x.s.id}">${fx.has(x.s.id)?'포함됨':'포함'}</button>`}</td></tr>`).join('')}</tbody></table></div>`:`<p class="note">경로에 제약으로 판정된 구간이 없습니다. 다만 확인 불가 구간 ${a.n.unk}개가 남아 있어 정비 필요성이 없다고 보지 않습니다.</p>`}</div>`)}

/* ============ 7. 사전검토서 ============ */
function tbSvg(ids,res,W=520,H=300){const all=SEGS;if(!all.length)return '';let a=90,b=-90,c=180,d=-180;all.forEach(s=>s.geo.forEach(p=>{a=Math.min(a,p[0]);b=Math.max(b,p[0]);c=Math.min(c,p[1]);d=Math.max(d,p[1])}));
  const kx=Math.cos(a*Math.PI/180),sx=(W-24)/((d-c)*kx||1),sy=(H-24)/((b-a)||1),k=Math.min(sx,sy),ox=(W-(d-c)*kx*k)/2,oy=(H-(b-a)*k)/2;
  const P=p=>`${(ox+(p[1]-c)*kx*k).toFixed(1)},${(oy+(b-p[0])*k).toFixed(1)}`,col={ok:'#0f9f6e',bad:'#d23c3c',unk:'#c98a12'},R=new Set(ids);
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px;background:#f4f6f9;border-radius:8px">${all.map(s=>`<polyline points="${s.geo.map(P).join(' ')}" fill="none" stroke="#b9c2ce" stroke-width="1.2"/>`).join('')}${ids.map(i=>`<polyline points="${BYID[i].geo.map(P).join(' ')}" fill="none" stroke="${col[res[i].st]}" stroke-width="4" stroke-linecap="round"/>`).join('')}</svg>`}
function tbDoc(){const t=TB.task,pl=tbPl(),c=crit(),r=tbRoute(),hasR=r&&r.ids&&r.ids.length;
  const pubR=tbWithMode('real',()=>compute(c,[])),pubS=hasR?tbRouteStat(r.ids,pubR.res):null;
  const anyV=hasR&&r.ids.some(i=>TB.vs[i]);const demR=anyV?tbWithMode('demo',()=>compute(c,[])):null,demS=anyV?tbRouteStat(r.ids,demR.res):null;
  const cmp=TB_ORDER.map(k=>[k,tbWithMode('real',()=>tbPlaceStat(k))]);const L=hasR?tbChecks(r.ids,pubR.res):[];
  const mods=activeMods(),scen=hasR&&mods.length?tbRouteStat(r.ids,compute(c,mods).res):null;
  const sec=(n,h,b)=>`<section><h2>${n}. ${h}</h2>${b}</section>`;
  const okH=t.kg<=100&&t.kmh<=5;
  return `<article class="tbdoc">
  <div class="tbdh"><div class="tbdmark">데모용 가상 업무 상황 · 실제 실증 신청·운영 사실 아님</div><h1>실외이동로봇 실증지 사전검토서</h1><p>${esc(t.title)} · ${esc(pl.n)} · 작성 ${today} · 판정 데이터: 공개데이터 분석${anyV?' (가상 실측 시연 결과는 6장에 분리 표기)':''}</p></div>
  ${sec(1,'실증과제 개요 (가상)',`<table><tbody><tr><th>과제</th><td>${esc(t.id)} ${esc(t.title)}</td><th>신청 기업</th><td>${esc(t.corp)}</td></tr><tr><th>지원 유형</th><td>${esc(t.type)}</td><th>로봇</th><td>${esc(t.robot)}</td></tr><tr><th>운행조건</th><td colspan="3">${condText(c)} · 총중량 ${t.kg}kg · 최고 속도 ${t.kmh}km/h · 운행안전인증 ${esc(t.cert)} (모두 가정값)</td></tr><tr><th>실증 목적</th><td colspan="3">${esc(t.purpose)} · 기간 ${esc(t.period)} · 운행 시간 ${esc(t.hours)}</td></tr><tr><th>검토 단계</th><td colspan="3">현재(가상): ${TB_STAGES[t.stage]} · 이 검토서는 사전진단·실증기관 의견조회·안전성 평가의 참고자료</td></tr></tbody></table>`)}
  ${sec(2,'후보지 비교 (공개데이터 분석)',`<table><thead><tr><th>후보지</th><th>보행 구간</th><th>충족 / 제약 / 확인 불가 (연장)</th><th>폭 확인</th><th>단차·장애물 확인</th><th>최대 잠재 연결망</th></tr></thead><tbody>${cmp.map(([k,s])=>`<tr${k===TB.place?' class="on"':''}><td>${TB_PL[k].n}${k===TB.place?' (선택)':''}</td><td>${fmtN(s.n)}개 · ${tbL(s.len)}</td><td>${tbL(s.L.ok)} / ${tbL(s.L.bad)} / ${tbL(s.L.unk)}</td><td>${pc(s.it.w.conf,s.len)}%</td><td>${pc(Math.min(s.it.d.conf,s.it.o.conf),s.len)}%</td><td>${tbL(s.pot)}</td></tr>`).join('')}</tbody></table><p class="nt">종합 점수·순위는 산출하지 않습니다. 잠재 연결망은 충족+확인 불가 구간이 이어진 지도 분석값으로, 실제 연속 운행거리가 아닙니다.</p>`)}
  ${sec(3,'실증 예정 경로 — 가상 시연 경로',hasR?`<div class="tbdg"><div>${tbSvg(r.ids,pubR.res)}</div><div><table><tbody><tr><th>경로 연장</th><td>${tbL(pubS.len)} (${r.ids.length}개 구간)</td></tr><tr><th>판정(공개데이터)</th><td><b>${TB_VERD[pubS.verdict][0]}</b></td></tr><tr><th>충족 / 제약 / 확인 불가</th><td>${tbL(pubS.st.ok)} / ${tbL(pubS.st.bad)} (${pubS.n.bad}개) / ${tbL(pubS.st.unk)} (${pubS.n.unk}개)</td></tr><tr><th>최장 연속 충족</th><td>${tbL(pubS.best)} (지도 분석값)</td></tr><tr><th>항목별 확인 비율</th><td>폭 ${pc(pubS.it.w.conf,pubS.len)}% · 경사 ${pc(pubS.it.s.conf,pubS.len)}% · 단차 ${pc(pubS.it.d.conf,pubS.len)}% · 장애물 ${pc(pubS.it.o.conf,pubS.len)}%</td></tr></tbody></table><p class="nt">실제 확정된 로봇 운행 경로가 아닌 가상 시연 경로입니다.</p></div></div>`:'<p>경로가 정해지지 않았습니다.</p>')}
  ${sec(4,'장소 운영 조건 확인',`<table><tbody>${pl.hangang?`<tr><th>한강공원 실외이동로봇 조건</th><td>운행안전인증 · 총중량 100kg 이하 · 시속 5km 이하 · 지정 운행구역·시간 준수 (정책보고서 인용, 원 규정 확인 필요)</td></tr><tr><th>신청 기재값 대조</th><td>총중량 ${t.kg}kg ${t.kg<=100?'— 이하':'— 초과'} · 최고 속도 ${t.kmh}km/h ${t.kmh<=5?'— 이하':'— 초과'} · 운행안전인증 ${esc(t.cert)}${t.cert!=='보유'?' — 확인 필요':''}${okH&&t.cert==='보유'?'':' → 실증기관 의견조회 시 확인 항목'}</td></tr>`:'<tr><th>장소별 로봇 운행 조건</th><td>공개자료로 확인 불가 — 실증기관 의견조회 시 확인</td></tr>'}<tr><th>충전 공간 · 통신 환경 · 사고 대응 절차</th><td>공개자료로 확인 불가 (정책보고서: 장소별로 표준화되어 있지 않음)</td></tr></tbody></table><p class="nt">근거: STIS 이슈페이퍼 ’26.07 vol.4 본문 77쪽 (https://stis.or.kr/pubs/20)</p>`)}
  ${sec(5,'현장 확인 대상',hasR?`<p>공개데이터로 확인할 수 없는 항목이 있거나 제약으로 판정된 경로 구간 <b>${L.length}개</b>입니다.</p><table><thead><tr><th>순서</th><th>구간</th><th>연장</th><th>판정</th><th>확인할 항목</th></tr></thead><tbody>${L.slice(0,30).map(x=>`<tr><td>${r.ids.indexOf(x.id)+1}</td><td>${x.id}</td><td>${fmtN(x.r.seg.len)}m</td><td>${x.r.st==='bad'?'제약 · '+esc(reason(x.r)):ST[x.r.st]}</td><td>${esc(itTxt(x.it))}</td></tr>`).join('')}</tbody></table>${L.length>30?`<p class="nt">외 ${L.length-30}개는 현장 확인 양식 CSV 참고</p>`:''}`:'')}
  ${sec(6,'실측 반영 결과 (시연)',anyV?`<p class="vmark">아래 ‘시연’ 열은 <b>가상 실측값</b>을 넣어 계산한 결과입니다. 실제 현장조사 결과가 아닙니다.</p><table><thead><tr><th></th><th>공개데이터 분석</th><th>시연(가상 실측 ${r.ids.filter(i=>TB.vs[i]).length}개 구간)</th></tr></thead><tbody><tr><th>경로 판정</th><td>${TB_VERD[pubS.verdict][0]}</td><td>${TB_VERD[demS.verdict][0]}</td></tr><tr><th>충족 연장</th><td>${tbL(pubS.st.ok)}</td><td>${tbL(demS.st.ok)}</td></tr><tr><th>제약 / 확인 불가 구간</th><td>${pubS.n.bad} / ${pubS.n.unk}</td><td>${demS.n.bad} / ${demS.n.unk}</td></tr><tr><th>최장 연속 충족</th><td>${tbL(pubS.best)}</td><td>${tbL(demS.best)}</td></tr></tbody></table>`:'<p>가상 실측값을 넣지 않았습니다. 실제 현장조사 후 값을 반영하면 이 장이 갱신됩니다.</p>')}
  ${sec(7,'환경 개선 검토 (시뮬레이션)',scen?`<p>정비 가정: ${mods.map(m=>modName(m)).join(', ')} (판정 데이터: ${modeLabel()[0]})</p><table><tbody><tr><th>조건 충족 연장</th><td>${tbL(tbRouteStat(r.ids,compute(c,[]).res).st.ok)} → ${tbL(scen.st.ok)}</td></tr><tr><th>제약 구간</th><td>${tbRouteStat(r.ids,compute(c,[]).res).n.bad} → ${scen.n.bad}</td></tr><tr><th>경로 판정</th><td>${TB_VERD[scen.verdict][0]}</td></tr></tbody></table><p class="nt">정비 효과는 시뮬레이션이며 비용·공사 가능 여부·관리기관 협의는 반영하지 않았습니다.</p>`:'<p>정비 가정을 선택하지 않았습니다.</p>')}
  ${sec(8,'한계 및 유의사항',`<ul><li>과제·기업·로봇 제원·경로는 시연용 가상 설정입니다.</li><li>보행망은 OpenStreetMap, 경사는 고도 자료 기반 추정값입니다. 단차·장애물 공개자료가 없어 대부분 구간이 ‘확인 불가’로 남습니다.</li><li>제약 구간 0개는 정비 필요성이 없다는 뜻이 아니며, 현장 확인 전에는 실제 로봇 운행 가능성을 확정하지 않습니다.</li><li>연결망·연속 충족 거리는 지도 분석값으로, 실제 로봇의 연속 운행거리나 주행 성공률이 아닙니다.</li><li>이 검토서는 실증기관 의견조회·안전성 평가를 대신하지 않으며, 참고자료로만 씁니다.</li></ul>`)}
  <footer>출처: SBA 종합관리시스템 실증기관장소(2026.12.21 조회) · SBA 테스트베드 서울(장소제공형) 공고 · 서울테크노파크 STIS ’26.07 vol.4 · © OpenStreetMap 기여자</footer></article>`}
function pgReview(){if(!tbEnsure())return tbWait('사전검토서');TB.done.review=1;tbSave();
  return tbHead('review','사전검토서','앞 단계 결과를 한 문서로 묶습니다. 공개데이터 분석 결과가 본문이고, 가상 실측 시연 결과는 별도 장으로 분리합니다.',
   `<button class="btn" data-go="#/mock">모의 검증 기록</button><button class="btn" data-act="tbDocDl">HTML 저장</button><button class="btn solid" data-act="tbPrint">인쇄 · PDF</button>`,
   `<div class="tbdocwrap" id="tbDocWrap">${tbDoc()}</div>`)}
const TB_DOCCSS=`body{font-family:Pretendard,'Noto Sans KR','Malgun Gothic',sans-serif;color:#111;margin:0;padding:32px;background:#fff}.tbdoc{max-width:960px;margin:0 auto;font-size:14px;line-height:1.6}.tbdh h1{font-size:24px;margin:8px 0 4px}.tbdh p{color:#555;margin:0}.tbdmark{display:inline-block;border:1px dashed #b45309;color:#b45309;font-weight:700;font-size:13px;padding:2px 10px;border-radius:4px}section{margin-top:22px;break-inside:avoid}h2{font-size:16px;border-bottom:1px solid #ccc;padding-bottom:6px;margin:0 0 10px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #d5dae1;padding:6px 8px;text-align:left;vertical-align:top}th{background:#f3f5f8;font-weight:600;white-space:nowrap}tr.on td{background:#eef4ff}.nt{color:#555;font-size:12px;margin:6px 0 0}.vmark{color:#b45309}.tbdg{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start}footer{margin-top:28px;color:#666;font-size:12px;border-top:1px solid #ddd;padding-top:10px}ul{margin:0;padding-left:20px}`;
function tbDocHTML(){return `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>실외이동로봇 실증지 사전검토서 (가상 시연)</title><style>${TB_DOCCSS}</style></head><body>${tbDoc()}</body></html>`}

/* ============ 모의 검증 기록 (내부 모의 검증) ============ */
const TB_JOBS=[['review','검토시간','후보지·경로의 운행환경을 검토해 판단 근거를 정리하는 시간'],['data','데이터 정리시간','보행망·폭·경사 자료와 현장 확인 대상 목록을 만드는 시간'],['report','보고서 작성시간','사전검토서(또는 같은 수준의 검토 문서)를 작성하는 시간']];
function pgMock(){const M=TB.mock,avg=(j,w)=>{const a=M.filter(x=>x.job===j&&x.way===w);return a.length?{n:a.length,v:a.reduce((t,x)=>t+x.min,0)/a.length}:null};
  const tm=TB.timer;
  return tbHead('task','모의 검증 기록','같은 실증 신청 1건(가상)을 <b>수작업</b>과 <b>이 데모 활용</b>으로 각각 처리하고, 걸린 시간을 사람이 직접 재서 기록합니다. 기록이 없으면 비교하지 않습니다. 실제 공공기관 업무에서 측정한 값이 아니므로 결과는 <b>내부 모의 검증</b>으로만 표기합니다.',
   `<button class="btn" data-act="tbMockCsv">기록 CSV</button><button class="btn" data-go="#/task">실증과제</button>`,
   `<div class="tbgrid2">
    <div class="blk tbcard"><div class="tbch"><h3>기록 추가</h3><span class="tag unk">내부 모의 검증</span></div>
     <div class="tbform c3"><label class="tbf"><span>작업</span><select class="field" id="mkJob">${TB_JOBS.map(j=>`<option value="${j[0]}">${j[1]}</option>`).join('')}</select></label><label class="tbf"><span>방식</span><select class="field" id="mkWay"><option value="manual">수작업</option><option value="demo">데모 활용</option></select></label><label class="tbf"><span>측정자</span><input class="field" id="mkWho" placeholder="이름 또는 역할"></label></div>
     <div class="tbform c3" style="margin-top:10px"><label class="tbf"><span>걸린 시간(분)</span><input class="field" id="mkMin" type="number" min="0" step="1" placeholder="직접 잰 값"></label><label class="tbf" style="grid-column:span 2"><span>메모</span><input class="field" id="mkMemo" placeholder="조건·특이사항"></label></div>
     <div class="tbrt" style="margin-top:12px"><button class="btn sm ${tm?'solid':''}" data-act="tbTimer">${tm?'측정 중 · 멈추고 분 채우기':'스톱워치 시작'}</button><button class="btn sm solid" data-act="tbMockAdd">기록 추가</button></div>
     <ul class="tblist" style="margin-top:16px">${TB_JOBS.map(j=>`<li><b>${j[1]}</b> — ${j[2]}</li>`).join('')}</ul>
     <p class="note" style="margin-top:10px">같은 과제·같은 후보지·같은 경로 조건으로 진행하고, 수작업은 공개 지도·자료를 직접 찾아 정리하는 방식으로 합니다.</p></div>
    <div style="display:flex;flex-direction:column;gap:16px;min-width:0">
     <div class="blk tbcard"><div class="tbch"><h3>비교 (평균, 분)</h3><span class="sub">기록 ${M.length}건</span></div>
      <table class="t tbt"><thead><tr><th>작업</th><th>수작업</th><th>데모 활용</th><th>차이</th></tr></thead><tbody>${TB_JOBS.map(j=>{const a=avg(j[0],'manual'),b=avg(j[0],'demo');return `<tr><td>${j[1]}</td><td>${a?a.v.toFixed(0)+`분 <span class="sub">(${a.n}건)</span>`:'<span class="tbmiss">기록 없음</span>'}</td><td>${b?b.v.toFixed(0)+`분 <span class="sub">(${b.n}건)</span>`:'<span class="tbmiss">기록 없음</span>'}</td><td>${a&&b?(b.v-a.v>0?'+':'')+(b.v-a.v).toFixed(0)+'분':'—'}</td></tr>`}).join('')}</tbody></table>
      <p class="note" style="margin-top:8px">양쪽 기록이 모두 있을 때만 차이를 계산합니다. 비율(%)은 표시하지 않습니다. 표본이 적으면 일반화하지 않습니다.</p></div>
     <div class="blk tbcard" style="flex:1;min-height:0;display:flex;flex-direction:column"><div class="tbch"><h3>기록</h3></div>${M.length?`<div class="tbscroll"><table class="t tbt"><thead><tr><th>일시</th><th>작업</th><th>방식</th><th>분</th><th>측정자</th><th>메모</th><th></th></tr></thead><tbody>${M.map((x,i)=>`<tr><td class="sub">${esc(x.at)}</td><td>${TB_JOBS.find(j=>j[0]===x.job)[1]}</td><td>${x.way==='manual'?'수작업':'데모 활용'}</td><td>${x.min}</td><td>${esc(x.who)}</td><td class="sub">${esc(x.memo)}</td><td><button class="btn sm ghost" data-act="tbMockDel" data-arg="${i}">삭제</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="note">아직 기록이 없습니다.</p>'}</div>
    </div></div>`)}

/* ============ actions ============ */
Object.assign(ACT,{
  tbReset:()=>{TB.task={...TB_TASKDEF};tbSave();render()},
  tbPms:id=>{S._tbPms=id;render()},
  tbPick:k=>{TB.place=k;TB.done.place=1;S.sel=null;S.fixIds=[];S.scen.pick=false;tbSave();if(tbReady()){tbSetScope(k);BASE=compute({w:1.2,s:5,d:2.0},[])}toast(TB_PL[k].n+'을(를) 후보지로 선택했습니다');render()},
  tbEdit:()=>{S.rtEdit=!S.rtEdit;updRoute()},
  tbAuto:()=>{S._tbNoAuto=null;tbAutoRoute();S.sel=null;updRoute();fitData()},
  tbClearWp:()=>{TB.wp[TB.place]=[];S._tbNoAuto=TB.place;S.rtEdit=true;tbSave();updRoute()},
  tbSel:id=>{S.sel=S.sel===id?null:id;updRoute();if(S.sel)flySeg(id)},
  tbCsv:()=>tbCsv(),
  tbFillV:()=>{const r=tbRoute();if(!r||!r.ids)return;const pub=tbWithMode('real',()=>compute(crit(),[]));let n=0;tbChecks(r.ids,pub.res).forEach(x=>{const o=tbVirtual(x.id);if(Object.keys(o).length){TB.vs[x.id]={...o,...(TB.vs[x.id]||{})};n++}});MEMO.clear();tbSave();toast(n+'개 구간에 가상 실측값을 넣었습니다 · 실제 조사값 아님');render()},
  tbClearV:()=>{TB.vs={};MEMO.clear();tbSave();render()},
  tbPrint:()=>{const w=window.open('','_blank');if(!w){toast('팝업이 막혀 있습니다. HTML 저장을 이용해 주세요');return}w.document.write(tbDocHTML());w.document.close();setTimeout(()=>w.print(),300)},
  tbDocDl:()=>dl(`사전검토서_${tbPl().n}_가상시연_${today.replace(/\./g,'')}.html`,tbDocHTML(),'text/html;charset=utf-8'),
  tbTimer:()=>{if(TB.timer){const m=Math.max(1,Math.round((Date.now()-TB.timer)/60000));TB.timer=null;tbSave();render();const e=$('#mkMin');if(e)e.value=m}else{TB.timer=Date.now();tbSave();render()}},
  tbMockAdd:()=>{const v=parseFloat($('#mkMin').value);if(!(v>0)){toast('걸린 시간(분)을 직접 잰 값으로 입력해 주세요');return}TB.mock.push({at:today+' '+new Date().toTimeString().slice(0,5),job:$('#mkJob').value,way:$('#mkWay').value,min:Math.round(v),who:$('#mkWho').value.trim(),memo:$('#mkMemo').value.trim()});tbSave();render()},
  tbMockDel:i=>{TB.mock.splice(+i,1);tbSave();render()},
  tbMockCsv:()=>{const q=v=>`"${String(v??'').replace(/"/g,'""')}"`;dl(`모의검증기록_${today.replace(/\./g,'')}.csv`,['# 내부 모의 검증 기록 · 실제 공공기관 업무 측정값 아님','일시,작업,방식,분,측정자,메모'].concat(TB.mock.map(x=>[x.at,TB_JOBS.find(j=>j[0]===x.job)[1],x.way==='manual'?'수작업':'데모 활용',x.min,q(x.who),q(x.memo)].join(','))).join('\n'))}
});
function tbChange(el){const k=el.dataset.tb;
  if(k==='q'){S._tbQ=el.value;render();const e=$('[data-tb="q"]');if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length)}return}
  if(k==='cat'){S._tbCat=el.value;render();return}
  if(k.startsWith('task.')){const f=k.slice(5),num=['w','s','d','kg','kmh'].includes(f);let v=num?parseFloat(el.value):el.value;if(num&&isNaN(v))return;TB.task[f]=v;tbSave();if(num){MEMO.clear();tbCrit()}return}
  if(k.startsWith('vs.')){const [,id,f]=k.split('.'),raw=el.value.trim();const o=TB.vs[id]||(TB.vs[id]={});if(raw==='')delete o[f];else if(f==='o')o[f]=raw==='있음'?'있음':'없음';else{const v=parseFloat(raw);if(isNaN(v))return;o[f]=v}if(!Object.keys(o).length)delete TB.vs[id];MEMO.clear();tbSave();render()}}
