const $=s=>document.querySelector(s)
const jobs=[
 ['의사','생명과학 · 소통','어려운 내용을 쉽게 설명하는 일이 즐거운가요?','과학 교과서의 소화 과정을 그림 한 장으로 설명하기'],
 ['변호사','사회 · 국어','다른 사람의 입장에서 근거를 찾아볼까요?','학교 휴대폰 사용 규칙에 대해 찬반 근거 각각 2개 쓰기'],
 ['공인회계사','수학 · 경제','숫자로 계획을 세우고 차이를 찾는 일이 재미있나요?','가상의 학급 행사 예산 10만 원을 항목별로 배분하고 검산하기'],
 ['약사','화학 · 생명과학','작은 차이를 관찰하고 꼼꼼히 기록하는 편인가요?','과학 교과서에서 용해도에 영향을 미치는 조건 정리하기'],
 ['건축사','기하 · 미술','공간을 바꿔 사람들의 불편을 줄여 볼까요?','교실을 축소해 그리고 이동하기 편한 책상 배치 제안하기'],
 ['중등교사','교육 · 발표','친구가 이해하는 순간에 보람을 느끼나요?','좋아하는 단원으로 3분 수업을 준비하고 확인 문제 만들기']
]
const key='suaStudy1',dialog=$('dialog')
let state=JSON.parse(localStorage.getItem(key)||'null')||{tasks:[],notes:{}}
const clean=x=>String(x||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const day=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10)
function save(next){
 try{localStorage.setItem(key,JSON.stringify(next))}
 catch{alert('브라우저 저장 공간을 확인해 주세요. 저장하지 못했어요.');return false}
 state=next;render();return true
}
function popup(body){$('article').innerHTML=body;dialog.showModal()}
$('#close').onclick=()=>dialog.close()
$('#profile').onclick=()=>popup('<small>MY PROFILE</small><h2>수아 · 중학교 3학년</h2><p>고등학교에 가기 전, 좋아하는 과목과 나에게 맞는 공부 방법을 찾아봐요.</p><p>완료한 계획 '+state.tasks.filter(t=>t.done).length+'개　·　탐색 메모 '+Object.values(state.notes).filter(Boolean).length+'개</p><a class="btn" href="#plan" onclick="dialog.close()">내 학습 플래너 →</a>')
function heading(en,ko,more=''){return '<div class="heading"><div><small>'+en+'</small><h2>'+ko+'</h2></div>'+more+'</div>'}
const hero=()=>`<div class="hero"><div class="wrap">${scene}<div class="copy"><small>✦　SUA’S STUDY ROOM</small><h1>수아의 진로 연구실</h1><p>어떤 일을 할 때 가장 즐거울까?<br>관심 있는 전공을 찾고, 오늘의 공부를 계획해 봐요.</p><div class="actions"><a class="btn" href="#plan">학습 계획 세우기　→</a><a class="btn light" href="#career">전문직 둘러보기</a></div></div></div></div>`
const careers=()=>'<div class="grid">'+jobs.map(([name,subject,q],i)=>`<button class="job" onclick="explore(${i+3})"><small>0${i+1}　/　${subject}</small><h3>${name}　↗</h3><p>${q}</p></button>`).join('')+'</div>'
function explore(i){
 const regional=typeof i==="string",school=regional||i<3,[name,sub,title,desc,task,url]=regional?schools[localSchools.findIndex(a=>a[3]===i)]:school?privateSchools[i]:jobs[i-3]
 const action=school?task:desc
 popup(`<small>${sub}</small><h2>${name}</h2><h4>${title}</h4><p>${school?desc:'이번 주에 직접 해 볼 활동이에요.'}</p><aside>${action}</aside>
 ${school?'<a target="_blank" rel="noopener" href="'+url+'">대학 공식 홈페이지 ↗</a>':''}
 <label>내 탐색 메모<textarea maxlength="3000" placeholder="흥미로웠던 점, 더 알고 싶은 점">${clean(state.notes[i])}</textarea></label>
 <div class="actions"><button class="btn light" id="memo">메모 저장</button><button class="btn" id="send">메모 저장 + 계획 추가</button></div>`)
 const notes=()=>({...state.notes,[i]:$('textarea').value})
 $('#memo').onclick=()=>{if(save({...state,notes:notes()}))dialog.close()}
 $('#send').onclick=()=>{
 let tasks=state.tasks
 if(!tasks.some(t=>t.text===action&&!t.done))tasks=[...tasks,{text:action,date:day(),done:false}]
 if(save({tasks,notes:notes()})){dialog.close();location.hash='plan'}
 }
}
function planner(home){
 const list=state.tasks.map((t,i)=>({...t,i})).filter(t=>!home||t.date===day()).sort((a,b)=>a.date.localeCompare(b.date))
 const done=list.filter(t=>t.done).length
 return `<div class="panel"><div class="progress">완료 ${done} / ${list.length}<progress value="${done}" max="${list.length||1}"></progress></div>
 ${home?'':`<form><input type="date" aria-label="학습일" required value="${day()}"><input aria-label="할 일" maxlength="140" required placeholder="예) 수학 오답 3문제 다시 풀기"><button class="btn">＋ 추가</button></form>`}
 ${list.map(t=>`<div class="task"><label><input type="checkbox" ${t.done?'checked':''} onchange="toggleTask(${t.i})"><span>${clean(t.text)}</span></label><time>${t.date}</time>${home?'':'<button aria-label="삭제" onclick="removeTask('+t.i+')">×</button>'}</div>`).join('')||'<p>아직 계획이 없어요. 작은 목표 하나부터 시작해 보세요.</p>'}</div>`
}
const buddy=`<svg class="buddy" viewBox="0 0 160 170" aria-hidden="true">
 <g fill="#c8915f"><ellipse cx="36" cy="100" rx="10" ry="24" transform="rotate(-35 36 100)"/><ellipse cx="124" cy="100" rx="10" ry="24" transform="rotate(35 124 100)"/>
 <ellipse cx="80" cy="135" rx="40" ry="32"/><circle cx="45" cy="58" r="13"/><circle cx="115" cy="58" r="13"/></g>
 <ellipse cx="80" cy="140" rx="24" ry="20" fill="#f1dcc0"/><circle cx="80" cy="77" r="38" fill="#c8915f"/>
 <ellipse cx="80" cy="92" rx="16" ry="12" fill="#f1dcc0"/><ellipse cx="80" cy="87" rx="5" ry="3.5" fill="#3a2a20"/>
 <g fill="none" stroke="#3a2a20" stroke-width="3.5" stroke-linecap="round"><path d="M60 76q6-7 12 0M88 76q6-7 12 0"/><path d="M73 94q7 7 14 0" stroke-width="2.5"/></g>
 <circle cx="57" cy="88" r="5" fill="#f29b9b" opacity=".7"/><circle cx="103" cy="88" r="5" fill="#f29b9b" opacity=".7"/>
 <rect x="58" y="38" width="44" height="14" rx="3" fill="#173761"/><path d="M80 22 128 38 80 54 32 38Z" fill="#173761"/>
 <path d="M80 38 116 46V64" fill="none" stroke="#e3bd78" stroke-width="2.5"/><circle cx="116" cy="66" r="4" fill="#e3bd78"/>
 <g fill="#e3bd78"><path d="M18 62l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M142 58l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g></svg>`
function celebrate(n,home){
 const confetti=Array.from({length:18},(_,k)=>`<i style="--x:${4+k*5.3}%;--c:${['#e3bd78','#265999','#f29b9b','#8cc9a7'][k%4]};--d:${(k%6)*.13}s"></i>`).join('')
 popup(`<div class="cheer"><div class="confetti">${confetti}</div>${buddy}<small>MISSION COMPLETE</small><h2>축하합니다! 🎉</h2>
 <p>${home?'오늘의 계획':'계획한 과제'} ${n}개를 모두 끝냈어요.<br>수아, 정말 멋져요! 오늘도 한 걸음 성장했어요.</p><button class="btn" onclick="dialog.close()">고마워요!</button></div>`)
}
function toggleTask(i){
 const checking=!state.tasks[i].done
 if(!save({...state,tasks:state.tasks.map((t,j)=>j===i?{...t,done:!t.done}:t)})||!checking)return
 const home=location.hash.slice(1)!=='plan',shown=state.tasks.filter(t=>!home||t.date===day())
 if(shown.length&&shown.every(t=>t.done))celebrate(shown.length,home)
}
function removeTask(i){if(confirm('이 계획을 삭제할까요?'))save({...state,tasks:state.tasks.filter((_,j)=>i!==j)})}
function render(){
 const page=location.hash.slice(1)||'home'
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('current',a.hash==='#'+page))
 const campus=heading('CAMPUS GUIDE','대학 탐색',page==='home'?'<a href="#campus">전체 보기　→</a>':'')+overview()
 const career=heading('CAREER LAB','전문직 탐색')+careers()
 $('main').innerHTML=(page==='home'?hero():'')+'<section class="wrap">'+(
 page==='plan'?heading('STUDY PLANNER','학습 플래너')+planner(false):
 page==='career'?career:
 page==='campus'?catalog():
 campus+heading('DAILY CHECK','오늘의 학습 계획','<a href="#plan">플래너 열기　→</a>')+planner(true)+career)+'</section>'
 if(page==='campus')filterSchools()
 if($('form'))$('form').onsubmit=e=>{
 e.preventDefault()
 const [date,input]=e.target.elements,text=input.value.trim()
 if(text&&save({...state,tasks:[...state.tasks,{date:date.value,text,done:false}]}))$('form input').value=date.value
 }
}
window.onhashchange=()=>{dialog.close();render();window.scrollTo(0,0)}
render()
