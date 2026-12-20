const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const g=(x,y,s,a)=>`<g transform="translate(${x} ${y}) scale(${s})">${a}</g>`
const r=(x,y,w,h,c,rad=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${rad}"/>`
const p=(d,c)=>`<path d="${d}" fill="${c}"/>`
const circle=(x,y,a,c)=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${c}"/>`
const cream='#fff1d4',slate='#334f6a',stone='#d8b588',roof='#43687a'
function arch(x,y,s){return g(x,y,s,r(0,0,18,48,cream,9)+r(0,28,18,20,cream)+r(3,4,12,40,slate,6)+r(3,24,12,20,slate)+r(8,5,2,39,stone)+r(3,17,12,2,stone)+r(-2,45,22,3,'#b69168'))}
const wing=r(0,0,220,150,stone)+p('M-6 0L22 -45H198L226 0',roof)+r(-5,0,230,6,cream)+r(0,68,220,5,cream)+rep(7,i=>arch(11+30*i,14,1)+arch(11+30*i,80,1)+g(13+30*i,-24,.7,p('M-3 0L10 -14L23 0',slate)+r(0,0,20,19,cream)+r(4,2,12,17,slate)))
const tower=r(0,0,104,264,stone)+r(82,0,22,260,'#bd956e')+rep(5,i=>r(i*22,-14,16,20,stone))+r(-4,7,112,6,cream)+r(-4,81,112,6,cream)+rep(3,i=>arch(16+i*27,95,1))+arch(24,159,3)+[0,94].map(x=>r(x,-22,10,285,cream)+p('M'+(x-2)+' -22l7 -30l7 30Z',roof)).join('')+circle(52,46,28,slate)+circle(52,46,23,cream)+'<path d="M52 29V46L66 51" stroke="#334f6a" stroke-width="3" fill="none"/>'
const college=g(0,110,1,wing)+g(305,110,1,wing)+g(210,0,1,tower)+g(-15,66,.76,tower)+g(460,66,.76,tower)
const tree=(x,y,s,c,l)=>g(x,y,s,r(-4,-100,8,110,slate)+rep(28,i=>circle(Math.sin(i*2.4)*(20+i),-95+Math.cos(i*2.4)*(32+i),27-i%5,c))+rep(26,i=>circle(Math.sin(i*2.4)*(23+i)-6,-110+Math.cos(i*2.4)*(32+i),20-i%6,l)) + p('M-3 0L-2 -126L3 -69L32 -98L3 -58L5 0',slate))
const book=(x,y,w,c,label)=>g(x,y,1,r(0,0,w,38,c,6)+r(9,4,w-12,30,'#fff2ce',3)+rep(4,i=>r(14,11+5*i,w-22,1,'#dbbf94'))+r(0,0,w*.55,38,c,5)+r(12,0,3,38,'#dfbb72')+r(w*.55-16,0,3,38,'#dfbb72')+`<text x="${w*.27}" y="24" text-anchor="middle" fill="#fff3cf" font-family="Georgia" font-size="13" letter-spacing="2">${label}</text>`)
const cloud=p('M0 0Q8 -19 37 -16C47 -59 112 -56 124 -22Q164 -31 176 -7L221 0Z','#ffffffbb')
const scene=`<svg class="land" aria-hidden="true" viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
${g(60,104,1,cloud)+g(560,65,1.24,cloud)+g(670,136,.7,cloud)}
<path d="M190 55q10 -4 17 6q3 -12 16 -13M141 77q8 -2 13 5q4 -9 13 -10M563 110q8 -3 14 5q3 -9 11 -10" fill="none" stroke="#4f718a" stroke-width="2"/>
${p('M0 340L145 205L192 243L280 168L440 290L650 130L800 218V440H0','#a2c5c5')+g(141,101,.93,college)+tree(160,366,.91,'#39776a','#78a36c')+tree(235,363,.6,'#a27b40','#e9b750')+tree(628,358,1.07,'#335e5a','#519072')+tree(712,354,1.49,'#275560','#397669')+tree(803,360,2.26,'#184457','#2c635e')+tree(53,392,1.23,'#28615e','#5a946d')}
${rep(29,i=>circle(i*31,369+19*Math.sin(i*2),40,i%2?'#24595a':'#367366'))+r(0,382,800,58,'#bd8458')+r(0,383,800,9,'#efbc82')+book(102,355,276,'#203e62','SCIENCE')+book(126,316,239,'#934443','HISTORY')+book(110,277,248,'#367268','ENGLISH')}
<g transform="translate(607 272)"><circle cx="101" cy="54" r="28" fill="none" stroke="#fff4dc" stroke-width="13"/>
${r(0,0,103,113,'#fff4dc',17)+r(0,0,103,35,'#fff4dc')+r(0,1,103,6,'#d1aa75')+p('M34 34H69V62Q66 73 51 80Q35 72 34 62Z','#203e62')}
<text x="51" y="66" font-family="Georgia" font-size="28" fill="white" text-anchor="middle">S</text></g>
<path d="M246 421L329 358H590L684 421Z" fill="#192f4c"/>
<path d="M259 414L328 353Q412 338 467 367Q517 339 591 353L671 414Q543 399 467 423Q400 399 259 414" fill="#fff8e8"/>
${rep(6,i=>p('M'+(338-10*i)+' '+(361+8*i)+'q74 -7 '+(111+10*i)+' 9v2q-53 -15 -'+(111+10*i)+' -9M483 '+(370+8*i)+'q50 -14 '+(99+10*i)+' -9v2q-65 -5 -'+(99+10*i)+' 9','#dfccac'))}
<path d="M467 367V423" stroke="#bf9669" stroke-width="3"/>
<g transform="translate(510 403) rotate(-17)">${r(0,0,138,10,'#173455',5)+r(95,0,5,10,'#e4b25a')+p('M0 0L-19 5L0 10Z','#d5a451')}</g></svg>`
function landmark(i){
 const shape=[p('M24 189L142 71L95 27H128L160 56L193 26H224L176 72L246 142V25H269V190H246L159 102L71 190Z','#234b79'),g(0,36,.58,college),g(6,65,.55,wing)+g(165,65,.55,wing)+g(104,4,.91,tower)][i]
 return '<svg aria-hidden="true" viewBox="0 0 310 190">'+shape+'</svg>'
}
