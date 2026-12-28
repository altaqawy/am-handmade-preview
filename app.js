const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)]
const html=document.documentElement
let autoPin=-1,showPin;let ar=false, step=0, shade=0, pin=0, filter=0
const t=(en,arabic)=>ar?arabic:en
const wa='https://wa.me/201207845030'
const icon='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"><path d="M3.8 17.1A10 10 0 1 1 7 20.5L2 22Z"/><path fill="currentColor" stroke="none" d="M8.6 6.5c-.8-.2-2.4 1.2-2 3.3.6 3.2 4.8 7.5 8.5 7.5 1.5 0 2.9-1.6 2.6-2.6l-3-1.5-1.5 1.6a9 9 0 0 1-4-4l1.3-1.4-1.1-2.8Z"/></svg>'
const page='https://www.facebook.com/profile.php?id=100063857390727&sk=photos'
const bags=[
['sand','1592163222922242','#b7a2c7',1, 'Sand','الرملي','Structured handbag','حقيبة يد كلاسيكية','A clean trapezoid shape with rounded twin handles and a slim belt that meets a gold-tone clasp.','خطوط هندسية ومقبضان مستديران، يجمع بينهما حزام رفيع بقفل ذهبي اللون.'],
['olive','1564000895738475','#a3b780',2,'Olive','الزيتي','Belted satchel','حقيبة بحزام','Light stitches trace the curved flap. A patterned handle and centre strap pick up the same warm tones.','غرز فاتحة بترسم حافة الغطاء المنحني، ونفس نقشة المقبض بتتكرر على الحزام.'],
['ankh','1429755332496366','#edb347',3,'Ankh','مفتاح الحياة','Tall tote','حقيبة كتف طويلة','A gold-tone ankh sits above a band of embossed leather. Long handles follow the tall shape of the bag.','مفتاح الحياة باللون الذهبي فوق شريط من الجلد البارز، مع يدين طويلتين تناسبان شكل الشنطة.'],
['braid','1069531098518793','#a24549',3,'Medallion','المدالية','Braided tote','حقيبة كتف مضفّرة','A round medallion anchors the curved bands of hand-tooled leather. Braided handles echo the leather lacing along the sides.','مدالية دائرية في منتصف صفوف مقوّسة من النقوش، والمقابض المضفّرة بتكمل شكل الجلد المجدول على الجوانب.','detail'],
['blue','1564000812405150','#789ab4',2,'Marine','الأزرق البحري','Belted satchel','حقيبة بحزام','Deep blue leather framed by tan stitches, a matching top handle and a rounded buckle.','جلد أزرق غامق بخياطة بلون العسل، مع مقبض بنفس لون الغرز وإبزيم مستدير.'],
['dome','1352987466839820','#e9d9bc',1,'Espresso','بني داكن','Dome handbag','حقيبة يد مقوّسة','A rounded silhouette with a raised pattern that catches the light. See the second view for a sense of scale.','تصميم مقوّس بنقشة بارزة بتظهر مع الضوء. شوفي الصورة التانية عشان تتخيلي حجمها في الإيد.','worn'],
['studio','1339567381515162','#442d22',2,'Midnight','الأسود','Belted satchel','حقيبة بحزام','Black leather with a contrasting tan handle and belt, pictured at the workbench.','جلد أسود مع مقبض وحزام بلون عسلي، على طاولة العمل.'],
['print','1564000955738469','#5f633e',2,'Mosaic','المنقوش','Patterned satchel','حقيبة بغطاء منقوش','A patterned flap and matching belt bring shades of honey and olive together.','غطاء وحزام بنفس النقشة بيجمعوا بين درجات العسلي والزيتي.']
]
const nameOf=b=>t(b[4],b[5]),kind=b=>t(b[6],b[7])
const photo=(key,alt='')=>'<img src="assets/'+key+(key==='stitch'?'.webp':'.jpg')+'" alt="'+alt+'">'
const source=b=>'https://www.facebook.com/photo.php?fbid='+b[1]
function link(b){
 const msg=b?'أهلًا، ممكن أعرف السعر والمقاس والتوافر للموديل ده؟ '+source(b):'أهلًا، عندي استفسار عن حقائب A.M Hand Made'
 return '<a href="'+wa+'?text='+encodeURIComponent(msg)+'" class="action" target="_blank" rel="noopener">'+icon+t('Ask on WhatsApp','استفسري على واتساب')+'</a>'
}
const areas=[['windows-showcase','Collection','المجموعة'],['workshop','Workshop','الورشة'],['journal','Journal','حكايات'],['care','Care','العناية']]
const windows=bags.slice(0,6).map((b,i)=>'<button class="window" data-item="'+i+'" style="--paint:'+b[2]+';--i:'+i+';--mag:'+([1,1.12,1.02,1.04,1.12,1.27][i])+';--pos:'+(['50% 50%','75% 90%','50% 30%','50% 95%','85% 40%','50% 90%'][i])+'"><span class="frame"><span class="pane">'+photo(b[0])+'</span></span><span class="shutter a"></span><span class="shutter b"></span><span class="lintel"></span><span class="sill"></span><span class="rail"></span><span class="tag"></span></button>').join('')
$('#windows').innerHTML=windows
function render(){
 html.lang=ar?'ar':'en';html.dir=ar?'rtl':'ltr'
 $('#menu').innerHTML=areas.map(([id,e,a])=>'<a href="#'+id+'">'+t(e,a)+'</a>').join('')
 $('#hamb').ariaLabel=t('Menu','القائمة')
 $('#lang').textContent=t('عربي','EN')
 $('.whatsapp').innerHTML=icon+'<span>'+t('WhatsApp ↗','واتساب ↖')+'</span>'
 $('.whatsapp').ariaLabel=t('WhatsApp','واتساب')
 drawHero()
 $('.facadeTitle').innerHTML=t('Six windows.<br>One atelier.','ست نوافذ<br>وورشة واحدة')
 $('.place span').textContent=t('Alexandria, Egypt','الإسكندرية، مصر')
 $('#hint').textContent=t('Explore all bags','شوفي كل الشنط')
 $('.aside').textContent=t('Handcrafted leather','حقائب جلدية يدوية')
 $$('.window').forEach((w,i)=>{w.ariaLabel=nameOf(bags[i])+' · '+kind(bags[i]);w.querySelector('.tag').textContent=nameOf(bags[i])})
 $('.exit').ariaLabel=t('Close','إغلاق')
 $('.shot').setAttribute('role','img');$('.shot').ariaLabel=kind(bags[1])+' '+nameOf(bags[1])
 $('.notes').innerHTML='<small>'+t('Up close / Olive','عن قرب / الزيتي')+'</small><h2>'+t('The olive satchel.','الحقيبة الزيتي')+'</h2><p>'+t('Select a point on the bag to look closer.','اختاري نقطة على الشنطة عشان تشوفي تفاصيلها.')+'</p><div class="info" aria-live="polite"></div>'+link(bags[1])
 const pins=[[67,36,'The handle','المقبض','The pattern wraps over the curve of the short handle and reappears on the centre strap.','النقشة بتلف على منحنى المقبض القصير وبتتكرر في حزام القفل.'],[45,65,'The buckle','الإبزيم','A rectangular buckle in an antique gold tone holds the patterned leather against the olive flap.','إبزيم مستطيل بلون الذهب المعتّق بيثبّت الحزام المنقوش فوق الغطاء الزيتي.'],[77,60,'The stitches','الخياطة','An ivory thread follows the curved edge, making each change in the outline visible.','الخيط العاجي ماشي مع انحناءة الطرف وبيحدّد شكل الغطاء غرزة بغرزة.'],[51,48,'The keeper','حلقة الحزام','A strip of patterned leather guides the strap straight down the flap.','قطعة جلد منقوشة بتوجّه الحزام في منتصف الغطاء.'],[67,75,'The body','جسم الشنطة','The plain olive panel sets off the pattern on the strap.','اللون الزيتي السادة بيظهر نقشة الحزام بوضوح.']]
 $('#pins').innerHTML=pins.map(([x,y,e,a],i)=>'<button style="left:'+x+'%;top:'+y+'%" class="pin" aria-label="'+t(e,a)+'">+</button>').join('')
 const selectPin=i=>{pin=i;const d=pins[i];$$('.pin').forEach((p,j)=>{p.classList.toggle('active',j===i);p.setAttribute('aria-pressed',i===j)});$('.info').innerHTML='<h3 data-count="'+pad2(i+1)+' / 05">'+t(d[2],d[3])+'</h3><p>'+t(d[4],d[5])+'</p>'}
 $$('.pin').forEach((p,i)=>p.onclick=()=>selectPin(i));selectPin(pin);showPin=selectPin;autoPin=-1
 drawCollection();buildChapters()
 const care=[
 ['How should I store my bag?','إزاي أحافظ على شكل الشنطة؟','Loosely fill it with plain tissue paper and keep it upright in a breathable dust bag, away from direct sunlight.','املئيها برفق بورق أبيض ناعم واحفظيها واقفة في كيس قماش بعيد عن الشمس المباشرة.'],
 ['What if the leather gets wet?','أعمل إيه لو الجلد اتبل؟','Blot away the moisture with a clean soft cloth. Let the bag dry naturally, away from direct heat.','نشّفي المياه بقماشة ناعمة من غير فرك، وسيبيها تنشف في الهوا بعيد عن الحرارة المباشرة.'],
 ['How do I clean a mark?','إزاي أنضّف بقعة؟','Start with a soft, dry cloth. Avoid alcohol and household cleaners. For a persistent mark, send a photo to the workshop before applying a product.','ابدئي بقماشة ناعمة وجافة وابعدي عن الكحول والمنظفات المنزلية. لو البقعة فضلت موجودة ابعتيلنا صورة قبل استخدام أي منتج.']]
 $('#care').innerHTML='<div><small>'+t('Aftercare','بعد الاستخدام')+'</small><h2>'+t('Leather care.','العناية بالجلد')+'</h2></div><div>'+care.map(([e,a,p,q])=>'<details><summary>'+t(e,a)+'</summary><p>'+t(p,q)+'</p></details>').join('')+'</div>'
 finishChapters();$('#contact').innerHTML='<small>'+t('A.M Hand Made / Montaza, Alexandria','إيه إم هاند ميد / المنتزه، الإسكندرية')+'</small><h2>'+t('Talk to the atelier.','تواصلي مع الورشة')+'</h2>'+link()+'<div class="links"><a dir="ltr" href="tel:+201207845030">+20 12 0784 5030</a><a href="'+page+'" target="_blank" rel="noopener">'+t('Facebook gallery','ألبوم فيسبوك')+'</a><a href="#home">'+t('Back to top','رجوع لأعلى الصفحة')+'</a></div>';finishFooter()
}
const point=e=>{const r=e.currentTarget.getBoundingClientRect();return [100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height]}
function drawCollection(){
 $('.shelfTitle').innerHTML='<div><small>'+t('Chapter IV · The rooms','الفصل الرابع · الموديلات')+'</small><h2>'+t('Eight bags, three shapes.','٨ شنط، ٣ أشكال')+'</h2></div><div class="filters">'+[t('All','الكل'),t('Handbags','شنط يد'),t('Satchels','بحزام'),t('Totes','شنط كتف')].map(a=>'<button>'+a+'</button>').join('')+'</div>'
 const pick=i=>{filter=i;$$('.filters button').forEach((v,j)=>v.setAttribute('aria-pressed',i===j));$('.cards').innerHTML=bags.map((b,j)=>i&&i!==b[3]?'':'<button class="card" data-item="'+j+'"><span class="pic">'+photo(b[0],kind(b))+'</span><strong>'+nameOf(b)+'</strong><small>'+kind(b)+'</small></button>').join('');revealCards()}
 $$('.filters button').forEach((f,i)=>f.onclick=()=>pick(i));pick(filter)
}
const dlg=$('#item')
function detail(i){
 const b=bags[i],imgs=[b[0],b[10]].filter(Boolean)
 $('.modalBody').innerHTML='<button class="modalPic" aria-label="'+t('Zoom photo','تكبير الصورة')+'"></button><div class="detail"><small>'+kind(b)+'</small><h2 id="itemName">'+nameOf(b)+'</h2><p>'+t(b[8],b[9])+'</p>'+(imgs.length>1?'<div class="thumbs">'+imgs.map((a,j)=>'<button aria-label="'+t('Photo ','صورة ')+(j+1)+'">'+photo(a)+'</button>').join('')+'</div>':'')+'<p>'+t('Ask for the current price, dimensions and availability.','اسألي عن السعر الحالي والمقاسات والتوافر.')+'</p>'+link(b)+'<a class="more" href="'+source(b)+'" target="_blank" rel="noopener">'+t('View on Facebook','شوفي الصورة على فيسبوك')+'</a></div>'
 const pic=$('.modalPic'),pick=j=>{pic.innerHTML=photo(imgs[j],nameOf(b));pic.classList.remove('zoom');$$('.thumbs button').forEach((el,k)=>el.setAttribute('aria-pressed',k===j))}
 pick(0);$$('.thumbs button').forEach((v,j)=>v.onclick=()=>pick(j))
 pic.onclick=e=>{pic.style.setProperty('--focus',e.detail?point(e).join('% ')+'%':'50% 50%');pic.classList.toggle('zoom')}
 dlg.setAttribute('aria-labelledby','itemName');dlg.showModal();dlg.scrollTop=0
}
dlg.onclick=e=>{if(e.target===dlg||e.target.closest('.exit'))dlg.close()}
function menu(show){$('#menu').classList.toggle('visible',show);$('#hamb').setAttribute('aria-expanded',show)}
$('#hamb').onclick=()=>menu(!$('#menu').classList.contains('visible'))
document.addEventListener('click',e=>{
 if(!e.target.closest('#hamb'))menu(false)
 const b=e.target.closest('[data-item]');if(b)detail(+b.dataset.item)
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
$('#lang').onclick=()=>{
 const prev=[...document.querySelectorAll('main>section,footer')].findLast(v=>v.getBoundingClientRect().top<innerHeight*.38)
 const pos=prev?.getBoundingClientRect().top
 ar=!ar;render()
 try{localStorage.setItem('am-lang',html.lang)}catch{}
 if(prev)window.scrollTo({top:scrollY+prev.getBoundingClientRect().top-pos,behavior:"instant"})
 measure()
}
$('.scroll').onclick=()=>$('#collection').scrollIntoView()
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const house=$('.house'),stage=$('.stage'),journey=$('.journey'),landing=$('.landing'),cap=$('.caption')
let cx,cy,distance,w,h,zoom,raf
function measure(){
 house.style.transform='none'
 const focus=$$('.window')[1].getBoundingClientRect(),view=stage.getBoundingClientRect()
 cx=focus.left+focus.width/2-view.left;cy=focus.top+focus.height*.55-view.top
 w=view.width;h=view.height;distance=journey.offsetHeight-h
 zoom=Math.max(w/focus.width,h/focus.height)*1.21;move()
}
function move(){
 raf=null
 const p=distance>0&&!reduced.matches?Math.max(0,Math.min(1,(-journey.getBoundingClientRect().top+$('header').offsetHeight)/distance)):0
 const s=p*p*(3-2*p),k=Math.pow(zoom,s)
 house.style.transform=p?'translate3d('+((w/2-cx)*s+cx*(1-k))+'px,'+((h/2-cy)*s+cy*(1-k))+'px,0) scale('+k+')':'none'
 cap.style.opacity=Math.max(0,1-p*7)
 landing.style.opacity=Math.max(0,Math.min(1,(p-.52)/.42))
 const card=$('.focus'),gallery=$('#collection');gallery.style.opacity=reduced.matches?1:Math.max(0,Math.min(1,(p-.56)/.39));gallery.style.pointerEvents=p<.65&&!reduced.matches?'none':'auto'
 house.inert=p>.64
 cap.inert=p>.18;moveChapters()
 const inspect=$('#inside'),span=inspect.offsetHeight-card.offsetHeight
 if(span>1){
 const current=Math.round(clamp(($('header').offsetHeight-inspect.getBoundingClientRect().top)/span)*4)
 if(current!==autoPin){autoPin=current;showPin(current)}
 }
}
window.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(move)},{passive:true})
window.addEventListener('resize',measure)
reduced.addEventListener('change',measure)
try{ar=localStorage.getItem('am-lang')==='ar'}catch{}
initHero();render();measure();document.fonts.ready.then(measure)

