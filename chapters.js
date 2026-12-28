const colors=[
 ['Marine','بحري','#19466b','#c6d0db'],['Sage','مريمي','#859764','#d8ddbe'],['Oxblood','نبيتي','#731b2d','#e5c3bf'],['Saffron','زعفران','#ce8724','#ecd3ad'],['Lilac','ليلكي','#9278af','#e1d7e5'],['Tobacco','تبغي','#895137','#ddc9d0'],['Chalk','عاجي','#ede2c9','#d6cabc']]
const scenes=[
 ['Choose the hide','اختيار الجلد','The grain and flexibility guide the choice of leather for the body and flap.','ملمس الجلد ومرونته بيفرقوا في اختيار القطعة المناسبة للجسم والغطاء.'],
 ['Cut the pattern','قص الباترون','Paper shapes guide the blade around the curved flap and the slim strap.','الباترون الورقي بيحدد انحناءة الغطاء وعرض الحزام قبل القص.'],
 ['Mark and punch','تحديد الغرز','A straight line of tiny holes sets the spacing for the thread.','بتحدّد الحرفية أماكن الثقوب عشان المسافة بين الغرز تبقى متساوية.'],
 ['Stitch by hand','الخياطة بإيديها','She pulls the thread snug, following the curve one stitch at a time.','بتشدّ الخيط بإيديها مع كل غرزة وبتمشي على منحنى الجلد.'],
 ['Fit the hardware','تركيب الإكسسوارات','The buckle meets the strap and the rings take the weight of the handle.','بتثبّت الإبزيم على الحزام وتركّب حلقات المقبض.'],
 ['Check the finish','المراجعة الأخيرة','A final look at the edges, the closure and the way the bag sits.','آخر خطوة هي مراجعة الحواف وتجربة القفل والتأكد من ثبات الشنطة.']]
const times=[['07:40','Sunlight reaches the rolls of leather. A shade of olive catches her eye.','ضوء الصبح وصل للجلد الملفوف. درجة زيتي لفتت نظرها.'],['09:15','The paper pattern finds its place on the hide.','الباترون الورق بياخد مكانه على الجلد.'],['11:30','The first line of holes follows the curve of the flap.','أول صف من الثقوب ماشي مع انحناءة الغطاء.'],['14:20','A pale thread traces the dark leather, stitch by stitch.','خيط فاتح بيرسم حدود الجلد الغامق غرزة غرزة.'],['17:05','The clasp clicks shut. One last look before the bag leaves the bench.','صوت القفل وهو بيتقفل. نظرة أخيرة قبل ما الشنطة تسيب طاولة الشغل.']]
const pad2=n=>String(n).padStart(2,'0')
const clamp=n=>Math.max(0,Math.min(1,n))
const motion=(el,frames,ms=660)=>{if(!reduced.matches)el.animate(frames,{duration:ms,easing:'cubic-bezier(.2,.75,.22,1)'})}
const ask=msg=>wa+'?text='+encodeURIComponent(msg)
const still=i=>'<div aria-hidden="true" class="still image'+i+'"></div>'
const model=new Image()
model.src='assets/model.webp'
let pixels,dayIndex=-1,typing,wallClock,observer,railLength=0
function paint(canvas,index){
 if(!model.naturalWidth||!model.complete)return
 const n=1080
 canvas.width=canvas.height=n
 const ctx=canvas.getContext('2d')
 if(!pixels){ctx.drawImage(model,0,0,n,n);pixels=ctx.getImageData(0,0,n,n)}
 if(!index){ctx.putImageData(pixels,0,0);return}
 const out=new ImageData(new Uint8ClampedArray(pixels.data),n,n),data=out.data
 const rgb=colors[index][2].slice(1).match(/../g).map(s=>parseInt(s,16))
 for(let j=0;j<data.length;j+=4){
  if(!data[j+3])continue
  const r=data[j],g=data[j+1],b=data[j+2],a=clamp((b-r)/19)
  if(!a)continue
  const light=(g*.68+r*.18+b*.14)/56,amount=Math.pow(light,index===6?.39:.76)
  for(let c=0;c<3;c++){
   const v=rgb[c],target=amount<1?v*amount:v+(255-v)*(1-Math.exp(-(amount-1)*.59))
   data[j+c]+=a*(target-data[j+c])
  }
 }
 ctx.putImageData(out,0,0)
}
function choose(i,x=50,y=50,animate=true){
 shade=i
 const stage=$('#dye'),swatch=colors[i],bag=$('#bag'),next=document.createElement('canvas')
 paint(next,i)
 const old=bag.lastElementChild
 bag.replaceChildren(...(old?[old]:[]),next)
 if(old&&animate&&!reduced.matches){
 const fx=next.animate([{clipPath:'circle(0% at '+x+'% '+y+'%)'},{clipPath:'circle(150% at '+x+'% '+y+'%)'}],{duration:870,easing:'cubic-bezier(.25,.72,.25,1)'})
 fx.onfinish=()=>old.remove()
 }else old?.remove()
 stage.style.setProperty('--bath',swatch[3])
 stage.style.setProperty('--ink2',i===6?'#876c5c':swatch[2])
 const title=$('.shadeTitle')
 title.textContent=t(...swatch);title.style.setProperty('--length',title.textContent.length)
 if(animate)motion(title,[{opacity:0,translate:'0 30%'},{opacity:1,translate:'0 0'}])
 $('.bath').innerHTML=t('Bath ','درجة ')+'<bdi dir="ltr">'+pad2(i+1)+' / 07</bdi><br>'+t(...swatch)
 $('.next').textContent=t('Next · ','التالي · ')+t(...colors[(i+1)%7])
 $$('.colors button').forEach((v,j)=>v.setAttribute('aria-pressed',i===j))
 $('.request').href=ask('أهلًا، هل ممكن تنفيذ الشنطة دي بدرجة '+swatch[1]+'؟ '+source(bags[4]))
}
model.onload=()=>{if(document.querySelector('#bag canvas'))paint(document.querySelector('#bag canvas:last-child'),shade)}
function buildChapters(){
 $('#dye').innerHTML='<div class="intro"><small>'+t('Chapter II · The dye room','الفصل الثاني · غرفة الألوان')+'</small><h2>'+t('Tap the bag.<br>Choose a colour.','اضغطي على الشنطة<br>واختاري لونها')+'</h2><p>'+t('Colour preview of the Marine satchel. Ask the workshop about availability.','محاكاة لألوان الشنطة البحري. اسألي الورشة عن الألوان المتاحة.')+'</p></div><small class="bath" aria-live="polite"></small><div class="shadeTitle" aria-hidden="true"></div><button id="bag" aria-label="'+t('Change leather colour','غيّري لون الجلد')+'"></button><div class="dyeBar"><div class="colors">'+colors.map(([e,a,c],i)=>'<button aria-label="'+t(e,a)+'" style="--c:'+c+'"></button>').join('')+'<button class="next"></button></div><a class="request action" target="_blank" rel="noopener">'+t('Ask about this colour ↗','اسألي عن اللون ↖')+'</a></div>'
 $$('.colors button').forEach((el,i)=>el.onclick=()=>choose(i===7?(shade+1)%7:i))
 $('#bag').onclick=e=>choose((shade+1)%7,...(e.detail?point(e):[50,50]))
 choose(shade,50,50,false)
 $('#grain').innerHTML='<div class="hide"></div><div class="light"></div><div class="dot"></div><small class="material">A.M Hand Made<br>'+t('Material study · 01<br>Pebbled leather','دراسة الخامة · ٠١<br>جلد محبّب')+'</small><div class="copy"><small>'+t('The grain','ملمس الجلد')+'</small><h2>'+t('Where light<br>meets leather.','لما النور<br>يلمس الجلد')+'</h2><p>'+t('Move your light across the hide. Notice how each ridge casts its own fine shadow.','حرّكي الضوء على الجلد وشوفي إزاي الظل بيتغيّر عند كل ثنية.')+'</p></div>'
 const grain=$('#grain')
 grain.onpointermove=grain.onpointerdown=e=>{const [x,y]=point(e);grain.style.setProperty('--x',x+'%');grain.style.setProperty('--y',y+'%')}
 grain.onpointerleave=()=>{grain.style.removeProperty('--x');grain.style.removeProperty('--y')}
 drawRail()
 drawDay()
}

function drawRail(){
 $('#workshop').innerHTML='<div class="sticky maker"><div class="railText"><small>'+t('Chapter III · The workshop','الفصل الثالث · الورشة')+'</small><h2>'+t('From hide<br>to handle,<br>in six steps.','من الجلد<br>للشنطة في<br>ست خطوات')+'</h2><div class="trackNo" dir="ltr"><strong>01</strong> / 06</div><div class="meter"><i></i></div><small class="stepName"></small><div class="arrows"><button aria-label="'+t('Previous step','الخطوة السابقة')+'">←</button><button aria-label="'+t('Next step','الخطوة التالية')+'">→</button></div></div><div class="railMask"><div class="film">'+scenes.map(([a,b,c,d],i)=>'<article><div class="framePic">'+still(i)+'<strong>'+pad2(i+1)+'</strong></div><h3>'+t(a,b)+'</h3><p>'+t(c,d)+'</p></article>').join('')+'</div></div></div>'
 $$('.arrows button').forEach((el,i)=>el.onclick=()=>goToScene('#workshop',(step+(i?1:-1))/5))
 $('#numbers').innerHTML='<small>'+t('By the numbers','المجموعة في أرقام')+'</small><div>'+[[8,'bags in this collection','شنط في المجموعة'],[3,'shapes to carry','أشكال مختلفة'],[6,'steps at the bench','مراحل في الورشة'],[1,'woman behind the work','صانعة وراء كل قطعة']].map(([n,e,a])=>'<article><b data-total="'+n+'">'+pad2(n)+'</b><p>'+t(e,a)+'</p></article>').join('')+'</div>'
}
function goToScene(id,p){
 const zone=$(id),distance=zone.offsetHeight-zone.firstElementChild.offsetHeight
 if(reduced.matches){if(id==='#day')dayPick(Math.round(clamp(p)*4));else $('.railMask').scrollTo({left:(ar?-1:1)*railLength*clamp(p)});return}
 window.scrollTo({top:scrollY+zone.getBoundingClientRect().top-$('header').offsetHeight+clamp(p)*distance,behavior:'smooth'})
}
function drawDay(){
 clearInterval(typing);dayIndex=-1
 $('#day').innerHTML='<div class="sticky dayFrame">'+[0,1,2,3,5].map(still).join('')+'<div class="veil"></div><small>'+t('A day in the workshop','يوم في الورشة')+'</small><small class="dayNum" dir="ltr"></small><div class="clock" dir="ltr"></div><div class="line"></div><div class="dashes">'+times.map(([tm],i)=>'<button aria-label="'+tm+'"></button>').join('')+'</div></div>'
 $$('.dashes button').forEach((b,i)=>b.onclick=()=>goToScene('#day',i/4))
 dayPick(0)
}
function dayPick(i){
 if(i===dayIndex)return
 dayIndex=i;clearInterval(typing)
 const [tm,e,a]=times[i],words=t(e,a)
 $$('#day .still').forEach((v,j)=>v.classList.toggle('visible',i===j))
 $$('.dashes button').forEach((v,j)=>v.setAttribute('aria-pressed',i===j))
 $('.dayNum').textContent=pad2(i+1)+' / 05'
 $('.clock').innerHTML=[...tm].map((c,k)=>'<span style="--i:'+k+'">'+c+'</span>').join('')
 const line=$('.line');line.textContent=''
 if(reduced.matches)line.textContent=words
 else {let n=0;typing=setInterval(()=>{line.textContent=words.slice(0,++n);if(n>=words.length)clearInterval(typing)},22)}
}
function finishChapters(){
 const cities=t('Alexandria · Montaza · A.M Hand Made · ','الإسكندرية · المنتزه · إيه إم هاند ميد · ')
 $('#stores').innerHTML='<div class="marquee" aria-hidden="true"><div>'+('<span>'+cities.repeat(4)+'</span>').repeat(2)+'</div></div><section class="pad"><div><small>'+t('Where to find us','مكاننا')+'</small><h2>'+t('Alexandria,<br>Egypt.','الإسكندرية، مصر')+'</h2></div><div><small>'+t('Local time · Montaza','التوقيت المحلي · المنتزه')+'</small><div class="local" dir="ltr"></div><a class="more" rel="noopener" target="_blank" href="'+ask('أهلًا، ممكن أعرف طرق استلام الشنط ومواعيد التواصل؟')+'">'+t('Ask about pickup ↗','اسألي عن الاستلام ↖')+'</a></div></section>'
 clearInterval(wallClock)
 const fmt=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Africa/Cairo'})
 const tick=()=>$('.local').textContent=fmt.format(new Date())
 tick();wallClock=setInterval(tick,1000)
 const entries=[
 ['worn','Shape & scale','الشكل والحجم','In her hands','في إيدها','Look at the short handles of the Espresso. Their curves echo the dome below, leaving just enough of the embossed leather in view.','بصّي على مقبضي الشنطة البني. انحناءتهم بتكمّل قوس الشنطة وبتسيب مساحة لنقشة الجلد تبان.',5],
 ['detail','Technique','الحرفة','The woven edge','طرف مجدول','Follow one braid down from the handles to the sides. The pattern changes at the medallion, where the lacing turns into a series of arcs.','تتبعي الضفيرة من المقبض لحد الجنب. عند المدالية بتتغيّر النقشة، وبتتحوّل الخيوط لصفوف من الأقواس.',3],
 ['print','Colour','الألوان','A second flap','غطاء مختلف','Compare the olive satchels. One repeats its pattern on the handle and strap. The other carries those honey tones across the entire flap.','قارني الشنطتين الزيتي. واحدة نقشتها موجودة على المقبض والحزام، والتانية بتفرد الدرجات العسلي على الغطاء كله.',7]]
 $('#journal').innerHTML='<small>'+t('Journal','حكايات')+'</small><h2>'+t('Notes from the workshop.','حكايات من الورشة')+'</h2><div class="articles">'+entries.map(([img,e,a,en,arTitle,p,q,id])=>'<article><div class="pic">'+photo(img,t(en,arTitle))+'</div><small>'+t(e,a)+'</small><details><summary>'+t(en,arTitle)+'</summary><p>'+t(p,q)+'</p><button class="more" data-item="'+id+'">'+t('View bag','شوفي الشنطة')+'</button></details></article>').join('')+'</div>'
 $('#care>div:first-child').insertAdjacentHTML('beforeend','<a class="more" target="_blank" rel="noopener" href="'+ask('أهلًا، عندي سؤال عن العناية بالجلد وإمكانية التصليح.')+'">'+t('Care & repair enquiries ↗','اسألي عن العناية والتصليح ↖')+'</a>')
}
function finishFooter(){
 $('#contact').insertAdjacentHTML('beforebegin','<aside class="letters"><strong>'+t('New pieces from the atelier','جديد الورشة')+'</strong><a class="more" target="_blank" rel="noopener" href="'+page+'">'+t('Follow on Facebook ↗','تابعي فيسبوك ↖')+'</a></aside>')
 $$('.letters').slice(0,-1).forEach(el=>el.remove())
 $('#contact').insertAdjacentHTML('afterbegin','<div class="signature" dir="ltr" aria-label="A.M Hand Made">'+[...'A.M HAND MADE'].map((v,i)=>'<span aria-hidden="true" style="--i:'+i+'">'+(v===' '?'&nbsp;':v)+'</span>').join('')+'</div>')
 observer?.disconnect()
 observer=new IntersectionObserver(entries=>entries.forEach(({target:v,isIntersecting:on})=>{
 if(!on)return
 v.classList.add('seen');observer.unobserve(v)
 if(v.id==='numbers'&&!reduced.matches)$$('[data-total]').forEach(e=>{
 const n=Number(e.dataset.total),start=performance.now()
 function count(now){const r=clamp((now-start)/1300);e.textContent=pad2(Math.round(n*(1-(1-r)**3)));if(r<1)requestAnimationFrame(count)}
 requestAnimationFrame(count)
 })
 }),{threshold:.08})
 $$('.notes,.intro,.copy,.railText,#numbers,.shelfTitle,.articles article,#care>div,#stores section>div,.signature,.letters,.card').forEach(watch)
 $('.railMask').onscroll=()=>{if(reduced.matches)railAt(Math.abs($('.railMask').scrollLeft)/Math.max(1,railLength))}
 sizeRail()
}
function watch(v){v.classList.add('reveal');observer.observe(v)}
function revealCards(){if(observer)$$('.card').forEach(watch)}
function sizeRail(){
 const film=$('.film')
 railLength=film.scrollWidth-$('.railMask').clientWidth
}
function railAt(r){
 const j=Math.round(5*r)
 if(j!==step||!$('.stepName').textContent){
 step=j;$('.trackNo strong').textContent=pad2(j+1);$('.stepName').textContent=t(...scenes[j])
 motion($('.trackNo strong'),[{translate:'0 25%',opacity:0},{translate:'0',opacity:1}],340)
 $$('.arrows button').forEach((el,i)=>el.disabled=i?j===5:j===0)
 }
 $('.meter i').style.width=(1+5*r)*100/6+'%'
}
function moveChapters(){
 const top=$('header').offsetHeight
 const progress=id=>{const zone=$(id),len=zone.offsetHeight-zone.firstElementChild.offsetHeight;return len?clamp((top-zone.getBoundingClientRect().top)/len):0}
 const r=progress('#workshop')
 if(!reduced.matches){
 $('.film').style.transform='translate3d('+(ar?1:-1)*railLength*r+'px,0,0)'
 railAt(r)
 dayPick(Math.round(progress('#day')*4))
 const d=$('#dye').getBoundingClientRect(),k=Math.max(-1,Math.min(1,(d.top-top)/d.height))
 $('#bag').style.transform='translateY('+k*10+'%) rotate('+k*7+'deg) scale('+(1-Math.abs(k)*.16)+')'
 const g=$('#grain').getBoundingClientRect(),pos=clamp((innerHeight-g.top)/(innerHeight+g.height))
 $('#grain').style.setProperty('--sun',(15+pos*65)+'%')
 $('.hide').style.transform='scale(1.13) translateY('+(pos-.5)*10+'%)'
 }else railAt(Math.abs($('.railMask').scrollLeft)/Math.max(1,railLength))
}
window.addEventListener('resize',sizeRail)

