const $=s=>document.querySelector(s), box=$('#box'), inside=$('#inside'), month=$('#month')
const key='suaDiary1', today=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10)
let data=JSON.parse(localStorage.getItem(key)||'{"birth":"","items":[]}'),tab=0
const samples=['처음으로 꽃길을 걸은 날','수아의 첫 생일','물놀이가 좋아요'].map((title,i)=>({title,date:['2025-05-04','2025-04-03','2025-03-12'][i],note:['작은 손으로 하얀 꽃을 가리키며 웃었어요.','온 가족이 모여 생일 축하 노래를 불렀어요.','첨벙첨벙 두 발로 물장구를 쳤어요.'][i],sample:i,h:[76,75,74][i],w:[9.5,9.3,9][i]}))
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const size=a=>[a.h&&a.h+' cm',a.w&&a.w+' kg'].filter(Boolean).join(' · ')
const pic=a=>'<span class="pic">'+(a.photo?'<img alt="기록 사진" src="'+esc(a.photo)+'">':illustration(a.sample??0))+(a.sample!=null?'<span class="tag">예시</span>':'')+'</span>'
function render(){
 $('#age').textContent=data.birth?'수아가 태어난 지 '+(1+(Date.parse(today)-Date.parse(data.birth))/86400000)+'일':'우리 집 첫째 공주'
 document.querySelectorAll('.tabs button').forEach((el,i)=>{el.classList.toggle('active',i===tab);el.onclick=()=>{tab=i;month.value='';render()}})
 let list=(data.items.length?data.items:samples).filter(a=>!tab||(tab===1?a.photo||a.sample!=null:size(a))).sort((a,b)=>b.date.localeCompare(a.date))
 const prev=month.value,months=[...new Set(list.map(a=>a.date.slice(0,7)))]
 month.innerHTML='<option value="">전체 기간</option>'+months.map(m=>'<option>'+esc(m)+'</option>').join('')
 if(months.includes(prev))month.value=prev
 list=list.filter(a=>a.date.startsWith(month.value))
 $('h2').textContent=['🌼 소중한 순간들','📷 수아의 사진첩','🌱 키와 몸무게'][tab]
 $('#cards').innerHTML=list.map(a=>'<button class="card">'+(tab===2?'':pic(a))+'<time>'+(tab===2&&a.sample!=null?'예시 · ':'')+esc(a.date.replaceAll('-','. '))+'</time><b>'+esc(tab===2?size(a):a.title)+'</b><span class="excerpt">'+esc(tab===2?a.title:tab?'':a.note)+'</span></button>').join('')||'<p class="empty">아직 기록이 없어요. ＋ 기록하기로 시작해 보세요.</p>'
 document.querySelectorAll('.card').forEach((el,i)=>el.onclick=()=>detail(list[i]))
}
month.onchange=render
$('.close').onclick=()=>box.close()
function show(title,html){inside.innerHTML='<h2>'+esc(title)+'</h2>'+html;box.showModal();box.scrollTop=0}
function save(next){
 try{localStorage.setItem(key,JSON.stringify(next))}catch{alert('저장 공간이 부족하거나 저장이 차단됐어요. 백업한 뒤 공간을 확보해 주세요.');return}
 data=next;month.value='';box.close();render()
}
function detail(a){
 show(a.title,pic(a)+'<time>'+esc(a.date)+'</time><p>'+esc(a.note)+'</p><p>'+esc(size(a))+'</p>'+(a.sample!=null?'<button class="green" id="new">내 기록 쓰기</button>':'<button class="green" id="edit">수정</button> <button id="del">삭제</button>'))
 if(a.sample!=null){$('#new').onclick=()=>edit();return}
 $('#edit').onclick=()=>edit(a)
 $('#del').onclick=()=>{if(confirm('이 기록을 삭제할까요?'))save({...data,items:data.items.filter(x=>x!==a)})}
}
async function compress(file){
 const img=await createImageBitmap(file),c=document.createElement('canvas'),ratio=Math.min(1,900/Math.max(img.width,img.height))
 c.width=Math.max(1,img.width*ratio);c.height=Math.max(1,img.height*ratio)
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close()
 return c.toDataURL('image/jpeg',.78)
}
function edit(a={}){
 show(a.title?'기록 수정':'새 기록',`<form><label>날짜<input type="date" name="date" required max="${today}" value="${esc(a.date||today)}"></label>
 <label>제목<input name="title" required pattern=".*\\S.*" maxlength="60" placeholder="오늘의 특별한 순간" value="${esc(a.title)}"></label>
 <label>이야기<textarea name="note">${esc(a.note)}</textarea></label>
 <label>사진 한 장 (선택)<input type="file" accept="image/*" name="photo"></label>
 ${a.photo?'<label><input style="width:auto" type="checkbox" name="remove"> 기존 사진 지우기</label>':''}
 <div class="row"><label>키 (cm)<input name="h" type="number" min="0.1" step="any" value="${esc(a.h)}"></label><label>몸무게 (kg)<input name="w" type="number" min="0.01" step="any" value="${esc(a.w)}"></label></div>
 <button class="green">저장하기</button></form>`)
 $('form').onsubmit=async e=>{
 e.preventDefault()
 const f=e.target,item=Object.fromEntries(new FormData(f)),btn=f.querySelector('button')
 btn.disabled=true
 try{item.photo=item.photo.size?await compress(item.photo):item.remove?'':a.photo||''}
 catch{alert('사진을 읽을 수 없어요. JPG나 PNG로 시도해 주세요.');return}
 finally{btn.disabled=false}
 if(!box.open||!f.isConnected)return
 if(tab===1&&!item.photo||tab===2&&!size(item))tab=0
 save({...data,items:[item,...data.items.filter(x=>x!==a)]})
 }
}
$('#add').onclick=()=>edit()
$('#options').onclick=()=>{
 show('설정과 백업',`<form><label>수아 생일<input type="date" name="birth" max="${today}" value="${esc(data.birth)}"></label><button class="green">생일 저장</button></form><p>기록은 이 브라우저에만 저장돼요. 공간이 제한되어 있어요. 브라우저 데이터를 지우기 전에 꼭 백업해 주세요.</p><button id="backup">백업 파일 받기</button><label>백업에서 복원<input id="restore" type="file" accept=".json"></label>`)
 $('form').onsubmit=e=>{e.preventDefault();save({...data,birth:e.target.birth.value})}
 $('#backup').onclick=()=>{
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));link.download='sua-'+today+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
 }
 $('#restore').onchange=async e=>{
 try{
 const d=JSON.parse(await e.target.files[0].text())
 const valid=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&Number.isFinite(Date.parse(v))
 if((d.birth!==''&&!valid(d.birth))||!Array.isArray(d.items)||!d.items.every(a=>valid(a.date)&&typeof a.title==='string'&&typeof a.note==='string'&&typeof a.photo==='string'&&(!a.photo||a.photo.startsWith('data:image/jpeg;base64,'))&&typeof a.h==='string'&&typeof a.w==='string'&&a.sample==null))throw Error()
 if(confirm('현재 기록을 백업 파일의 '+d.items.length+'개 기록으로 교체할까요?'))save(d)
 }catch{alert('백업 파일을 확인해 주세요.')}
 }
}
render()
