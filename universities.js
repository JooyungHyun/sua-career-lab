const localSchools=[
 ['강원대학교','강원','춘천·강릉·원주·삼척','kangwon','거점','산림과 환경','강릉원주대'],
 ['경북대학교','대구·경북','대구','knu','거점','전자공학'],
 ['경상국립대학교','부산·경남','진주','gnu','거점','수의학'],
 ['부산대학교','부산·경남','부산','pusan','거점','기계공학'],
 ['전남대학교','광주·전남','광주','jnu','거점','생명과학'],
 ['전북대학교','전북','전주','jbnu','거점','농생명과학'],
 ['제주대학교','제주','제주','jejunu','거점','해양생물'],
 ['충남대학교','대전·충청','대전','cnu','거점','약학'],
 ['충북대학교','대전·충청','청주','chungbuk','거점','소프트웨어'],
 ['국립공주대학교','대전·충청','공주','kongju','일반','중등교육'],
 ['국립한밭대학교','대전·충청','대전','hanbat','일반','건축설계'],
 ['국립한국교통대학교','대전·충청','충주','ut','일반','철도와 교통'],
 ['국립경국대학교','대구·경북','안동','gknu','일반','지역문화','안동대 경북도립대'],
 ['국립금오공과대학교','대구·경북','구미','kumoh','일반','신소재'],
 ['국립부경대학교','부산·경남','부산','pknu','일반','수산과학'],
 ['국립한국해양대학교','부산·경남','부산','kmou','일반','항해와 물류'],
 ['국립창원대학교','부산·경남','창원','changwon','일반','로봇공학'],
 ['국립군산대학교','전북','군산','kunsan','일반','해양환경'],
 ['국립목포대학교','광주·전남','무안','mokpo','일반','도시계획'],
 ['국립목포해양대학교','광주·전남','목포','mmu','일반','선박 운항'],
 ['국립순천대학교','광주·전남','순천','scnu','일반','생태와 조경'],
 ['춘천교육대학교','강원','춘천','cnue','교육','초등 과학 수업'],
 ['공주교육대학교','대전·충청','공주','gjue','교육','초등 국어 수업'],
 ['청주교육대학교','대전·충청','청주','cje','교육','초등 수학 수업'],
 ['한국교원대학교','대전·충청','청주','knue','교육','교사와 교육 연구'],
 ['대구교육대학교','대구·경북','대구','dnue','교육','초등 영어 수업'],
 ['부산교육대학교','부산·경남','부산','bnue','교육','초등 사회 수업','부산대 연제캠퍼스'],
 ['진주교육대학교','부산·경남','진주','cue','교육','초등 미술 수업'],
 ['광주교육대학교','광주·전남','광주','gnue','교육','초등 음악 수업'],
 ['전주교육대학교','전북','전주','jnue','교육','초등 체육 수업'],
 ['한국전통문화대학교','대전·충청','부여','knuh','특수목적','문화유산 보존'],
 ['한국농수산대학교','전북','전주','af','특수목적','스마트 농업']
]
const schools=localSchools.map(([name,region,city,domain,type,topic])=>[
 name,region+' · '+city+' · '+type+' 국립대',topic+' 탐색',
 (domain==='bnue'?'2027학년도 모집은 부산대학교 연제캠퍼스 안내도 확인하세요. ':'')+
 '학교 홈페이지에서 관심 분야와 연결되는 수업이나 활동을 찾아보세요. 어떤 직업에서 그 경험을 활용할 수 있을까요?',
 name+'에서 '+topic+' 관련 활동과 직업 하나씩 찾기','https://www.'+domain+'.ac.kr/'
])
const privateSchools=[null,
 ['연세대학교','YONSEI UNIVERSITY','전공 비교하기','흥미를 느끼는 두 전공을 골라 배우는 내용을 비교해 보세요. 두 전공에서 공통으로 필요한 능력은 무엇일까요?','연세대 관심 전공 두 곳의 공통점과 차이점 정리하기','https://www.yonsei.ac.kr/'],
 ['고려대학교','KOREA UNIVERSITY','진로와 연결하기','관심 있는 학과의 교과목을 살펴보세요. 한 과목을 골라 그 지식이 어떤 직업에서 쓰일지 상상해 보세요.','고려대 관심 과목과 연결되는 직업 2개 찾기','https://www.korea.ac.kr/']
]
const overview=()=>'<div class="grid"><a class="univ u0" href="#campus"><small>REGIONAL UNIVERSITIES</small><h3>지방 국립대 '+localSchools.length+'곳</h3><span>→</span>'+landmark(1)+'</a>'+[1,2].map(i=>'<button class="univ u'+i+'" onclick="explore('+i+')"><small>'+privateSchools[i][1]+'</small><h3>'+privateSchools[i][0]+'</h3><span>↗</span>'+landmark(i)+'</button>').join('')+'</div>'
const catalog=()=>heading('CAMPUS GUIDE','대학 탐색')+
 '<div class="filters"><input id="query" type="search" aria-label="대학명 또는 도시 검색" placeholder="대학명 또는 도시 검색" oninput="filterSchools()">'+
 [['region','전체 지역',...new Set(localSchools.map(a=>a[1])),'서울'],['kind','전체 유형','거점','일반','교육','특수목적','사립']].map(([id,label,...options])=>'<select id="'+id+'" aria-label="'+label+'" onchange="filterSchools()"><option value="">'+label+'</option>'+options.map(o=>'<option>'+o+'</option>').join('')+'</select>').join('')+
 '</div><p id="total"></p><div id="results" class="grid"></div><p>2026년 12월 기준 · 지역은 대표 캠퍼스 기준입니다. 탐색 주제는 학습 예시이며 실제 학과명과 모집 정보는 대학 홈페이지에서 확인하세요.</p>'
function filterSchools(){
 const simplify=s=>s.replace(/\s|학교/g,'').replaceAll('교육대','교대')
 const q=simplify($('#query').value),region=$('#region').value,type=$('#kind').value
 const rows=localSchools.concat([['연세대학교','서울','서대문구','yonsei','사립','전공 비교하기'],['고려대학교','서울','성북구','korea','사립','진로와 연결하기']])
 const hits=rows.filter(([name,r,c,,k,,alias])=>(!region||region===r)&&(!type||type===k)&&simplify([name,r,c,alias].join(' ')).includes(q))
 $('#total').textContent='전체 '+rows.length+'곳 중 '+hits.length+'곳'
 $('#results').innerHTML=hits.map(([name,r,c,d,k,topic])=>{
 const id=d==='yonsei'?1:d==='korea'?2:"'"+d+"'"
 return '<button class="job school" onclick="explore('+id+')"><small>'+r+' · '+c+'　|　'+k+'</small><h3>'+name+' ↗</h3><p>'+topic+(state.notes[d==='yonsei'?1:d==='korea'?2:d]?'　·　메모 있음':'')+'</p></button>'
 }).join('')||'<p>조건에 맞는 대학이 없어요. 검색어나 필터를 바꿔 보세요.</p>'
}
