const oval=(x,y,r,c,h=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}"/>`
const group=(x,y,s,a,d=0)=>`<g transform="translate(${x} ${y}) rotate(${d}) scale(${s})">${a}</g>`
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const milk='#fff9e7',dark='#583b2c',pink='#ffac99'
const bloom=(c=milk)=>repeat(5,i=>group(0,0,1,oval(0,-8,6,c,7),72*i))+oval(0,0,5,'#ffb632')
const cloud=oval(0,0,72,'white',17)+oval(-22,-12,29,'white')+oval(17,-20,34,'white')
const tree=oval(0,0,60,'#90c361',11)+path('M-22 0Q-10 -24 -18 -97H18Q11 -23 23 0Q0 9 -22 0','#98623e')+oval(-6,-27,4,'#bd865a',17)+oval(0,-99,89,'#41935e',63)+oval(-40,-116,55,'#61af61')+oval(39,-123,55,'#61af61')+oval(0,-158,65,'#79be62')+oval(-16,-181,40,'#91ce67',31)+[-52,10,56].map((x,i)=>group(x,-110-i%2*41,1,oval(0,0,14,'#ee7150')+oval(-5,-5,4,'#ffa57c')+oval(6,-15,8,'#337f4c',4))).join('')
function friend(type){
 const bunny=type===0,c=bunny?milk:type===1?'#dba06a':'#ffda64'
 return (type===2?'':[-1,1].map(k=>group(k*29,-41,1,oval(0,0,20,c,bunny?49:21)+oval(0,0,10,pink,bunny?35:12),k*13)).join(''))+
 oval(0,58,45,c,49)+oval(0,70,39,'#ed8962',33)+oval(0,0,63,c,55)+
 [-1,1].map(k=>oval(k*25,0,5,dark,7)+oval(k*25-1,-2,1.6,'white')+oval(k*40,14,11,pink,6)+oval(k*30,99,19,c,11)+oval(k*32,65,15,c,14)).join('')+
 (type===2?oval(0,12,14,'#f18d35',7):oval(0,7,5,dark,3)+'<path d="M-10 13Q-6 21 0 12Q6 21 10 13" fill="none" stroke="#583b2c" stroke-width="3" stroke-linecap="round"/>')+
 group(0,60,1,path('M0 17L-17 1C-29 -14 -9 -23 0 -10C9 -23 29 -14 17 1Z','#ffdd77'))+
 (bunny?group(-39,-42,1,bloom('#ff906e')):'')
}
const field=repeat(32,i=>group(i*47,326+(i*31)%62,.55+i%4*.12,i%3?bloom(i%2?milk:'#ffab80'):path('M0 0L-11 -14L0 -8L5 -21L6 -6L17 -11L9 0','#78b956')))
const hills=oval(260,390,550,'#94cd87',140)+oval(1200,385,540,'#83c681',145)+oval(720,425,1200,'#b9df78',138)
document.querySelector('#forest').innerHTML='<svg viewBox="0 0 1440 390" preserveAspectRatio="none">'+
group(370,117,.78,cloud)+group(1030,91,.62,cloud)+group(1330,153,1,cloud)+hills+
repeat(10,i=>group(170+i*34,303,1,path('M0 0V-40L12 -52L24 -40V0',milk)))+path('M170 273H505V284H170',milk)+
group(59,316,1.35,tree)+group(238,319,.96,tree)+group(1380,315,1.28,tree)+group(1240,309,.85,tree)+
repeat(12,i=>oval(i<6?i*33:1430-(i-6)*36,320,42,i%2?'#70bc64':'#59ac64',34+i%3*10))+
path('M555 390Q740 340 673 287Q823 328 900 390','#fae1a0')+field+
oval(1100,337,129,'#92c65e',15)+group(1135,208,1.18,friend(0),6)+group(1001,277,.55,friend(2),-9)+
group(326,302,1.35,oval(0,8,14,milk,22)+path('M-33 0C-34 -46 34 -46 33 0Q0 12 -33 0','#f77959')+oval(-13,-15,7,milk)+oval(12,-10,5,milk))+'</svg>'
function illustration(i){
 const bg=['#b6e4df','#ffdcc7','#b7dfee'][i]
 return '<svg viewBox="0 0 320 206"><rect width="320" height="206" fill="'+bg+'"/>'+
 (i===0?group(90,51,.54,cloud)+group(289,167,.79,tree)+oval(140,211,290,'#b6d978',91)+group(165,117,.84,friend(0))+repeat(9,j=>group(j*41,165+j*19%43,.72,bloom())):
 i===1?repeat(9,j=>group(j*40,10+25*Math.sin(j*.39),1,path('M-17 0H17L0 26', ['#ed887a','#fff7cd','#78c6b0'][j%3])))+group(160,112,.99,friend(1))+path('M0 169H320V210H0',milk)+path('M104 161H216V196H104','#ff9d9b')+oval(160,161,56,'white',13)+repeat(5,j=>oval(120+j*20,155,8,'#ec5c51')):
 group(224,44,.61,cloud)+group(156,100,1.07,friend(2))+repeat(12,j=>oval(j*31,185+j%2*8,41,'#75c4da'))+repeat(9,j=>oval(32+j*33,50+j*49%155,6+j,'#ffffff90')))+'</svg>'
}
