// Paths in the photos' native proportions keep the five original pieces intact.
// The Marine uses the same transparent illustration as the colour room.
const looks = [
 {id:4,file:'model.webp',size:[450,450],box:[36,10,378,429],macro:[292,184,98],tone:'none',
  copy:['A hand-stitched leather satchel.','شنطة جلد بخياطة يدوية.'],label:['Saddle stitching','الغرز اليدوية']},
 {id:0,size:[329,440],box:[58,57,254,283],macro:[165,159,69],tone:'hue-rotate(22deg) saturate(.68)',
  copy:['Twin handles and a slim leather belt.','مقبضان وحزام جلد رفيع.'],label:['Gold-tone clasp','القفل الذهبي'],
  mask:'M59 291L88 151Q89 149 95 149L143 146C144 21 243 33 234 154L280 163L285 179L282 184Q302 237 311 307Q312 319 304 320L82 339Q61 319 59 291ZM166 147L211 151Q225 63 181 70Q158 74 166 147Z'},
 {id:6,size:[440,433],box:[141,132,162,177],macro:[193,218,37],tone:'hue-rotate(-38deg) saturate(.58)',
  copy:['Black leather with a tan accent.','جلد أسود بتفاصيل عسلي.'],label:['The centre belt','حزام المنتصف'],
  mask:'M144 221L144 190L146 180Q147 169 153 179L177 176L179 152Q220 114 260 154L257 177L272 180L281 185L294 177L295 180L289 186L291 201L299 206Q310 277 284 298Q274 310 253 307L162 302Q139 299 142 268ZM182 175L253 176L257 156Q219 122 181 156Z M289 227L289 277Q296 254 289 227Z'},
 {id:2,size:[329,440],box:[76,49,183,309],macro:[167,188,49],tone:'hue-rotate(180deg) saturate(.45)',
  copy:['A tall tote in deep chestnut.','شنطة كتف باللون الكستنائي.'],label:['The ankh','مفتاح الحياة'],
  mask:'M77 181L101 177L109 127Q111 82 134 68Q151 38 184 57Q218 69 220 122L233 181L254 183L251 260L258 337L122 357L85 344Z M114 175L131 175L120 110L114 132Z M150 178L182 179C178 133 204 35 145 60C121 71 143 130 150 178Z M196 180L221 181Q224 94 191 70Q203 95 196 180Z'},
 {id:3,size:[304,440],box:[33,0,251,405],macro:[127,246,57],tone:'hue-rotate(68deg) saturate(.42)',
  copy:['Hand-tooled curves and braided straps.','نقوش يدوية ومقابض مجدولة.'],label:['The medallion','المدالية'],
  mask:'M34 225L86 219C84 157 107 19 120 7Q137 -9 153 10C171 35 203 145 222 201L226 201L226 213L277 210L283 214L279 226Q279 364 272 386Q267 400 239 400L95 404Q62 404 59 391L41 264L39 241Z M99 218L141 217Q152 191 164 208Q169 194 177 214L212 213C199 165 165 37 145 16Q131 4 123 23C109 68 103 166 99 218Z M150 216L166 216L156 207Z'},
 {id:5,size:[360,440],box:[97,150,155,223],macro:[130,277,63],tone:'hue-rotate(-14deg) saturate(.48)',
  copy:['An embossed bag with a curved profile.','شنطة جلد بارز بتصميم مقوّس.'],label:['Embossed leather','نقشة الجلد'],
  mask:'M98 328Q99 307 119 251Q122 242 135 238C118 118 246 125 228 233Q245 240 253 268L246 274L242 289L248 313L251 361Q247 372 232 372Q161 369 122 361Q98 354 98 328Z M143 234Q152 229 162 226Q151 176 167 161Q139 172 143 234Z M168 225Q186 221 203 227Q213 157 173 162Q154 173 168 225Z M212 229L220 231Q230 174 196 160Q220 175 212 229Z'}
]
let activeLook=0
function lookSVG(look,macro=false){
 const [w,h]=look.size,[x,y,d]=look.macro
 const id='cut-'+look.id
 const clip=!macro && look.mask
 const src=look.file||bags[look.id][0]+'.jpg'
 return `<svg aria-hidden="true" viewBox="${(macro?[x,y,d,d]:look.box).join(' ')}" preserveAspectRatio="xMidYMid meet">
 ${clip?'<defs><clipPath id="'+id+'"><path clip-rule="evenodd" d="'+look.mask+'"/></clipPath></defs>':''}
 <image href="assets/${src}" width="${w}" height="${h}" preserveAspectRatio="none" ${clip?'clip-path="url(#'+id+')"':''}/></svg>`
}
function fitHeading(){
 const title=$('#showcase h1'),line=title.firstElementChild
 line.style.transform='none'
 const ratio=title.clientWidth/line.offsetWidth
 line.style.transform=(ar?'translateY(-'+title.clientHeight*.095+'px) ':'')+'scale('+ratio+','+Math.min(ratio,title.clientHeight/line.offsetHeight)+')'
}
function drawHero(direction=0){
 const view=looks[activeLook],bag=bags[view.id],title=nameOf(bag)
 $('#showcase').ariaLabel=t('Featured bags','شنط مختارة')
 $('#showcase h1 span').textContent=t('Made by hand','صُنع بإيديها في إسكندرية')
 fitHeading()
 const intro=$('.heroCopy'),sample=$('.sample')
 intro.innerHTML=`<div class="lookCount"><bdi dir="ltr">${pad2(activeLook+1)} &nbsp;/&nbsp; 06</bdi><i></i>${t('The collection','المجموعة')}</div><h2>${ar?title:'The '+title}</h2><p>${t(...view.copy)}</p><button data-item="${view.id}">${t('View bag','شوفي الشنطة')} <span>${t('↗','↖')}</span></button>`
 intro.classList.toggle('long',title.length>7)
 sample.innerHTML='<span>'+lookSVG(view,true)+'</span>'+t(...view.label)
 sample.ariaLabel=t('Enlarge detail · ','كبّري التفاصيل · ')+t(...view.label)
 sample.setAttribute('aria-pressed','false')
 $('.pedestal').style.filter=view.tone
 $$('.browse button').forEach((b,i)=>{
  b.ariaLabel=i?t('Next bag','الشنطة التالية'):t('Previous bag','الشنطة السابقة')
  b.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" style="transform:scaleX('+((i===1)!==ar?1:-1)+')"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>'
 })
 $$('.products button').forEach((item,i)=>{
  const selected=i===activeLook,was=item.classList.contains('current')
  item.classList.toggle('current',selected)
  item.inert=!selected
  item.ariaLabel=t('View ','شوفي ')+nameOf(bags[looks[i].id])
  if(!direction||reduced.matches)return
  item.getAnimations().forEach(a=>a.cancel())
  const sign=direction*(ar?-1:1)
  if(selected)item.animate([{opacity:0,transform:'translate('+sign*18+'%,-8%) rotate('+sign*7+'deg)'},{opacity:1,transform:'none'}],{duration:680,easing:'cubic-bezier(.18,.78,.2,1)'})
  else if(was)item.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translate('+-sign*19+'%,-3%) rotate('+-sign*6+'deg)'}],{duration:330,easing:'ease-out'})
 })
 if(direction&&!reduced.matches){
  for(const el of [intro,sample])el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:510})
  $('.spot').animate([{opacity:1},{opacity:.25},{opacity:1}],500)
 }
}
function initHero(){
 const stage=$('.theatre'),products=$('.products')
 products.innerHTML=looks.map(l=>'<button data-item="'+l.id+'" style="--aspect:'+l.box[2]/l.box[3]+'">'+lookSVG(l)+'</button>').join('')
 const shift=n=>{activeLook=(activeLook+n+looks.length)%looks.length;drawHero(n)}
 $$('.browse button').forEach((b,i)=>b.onclick=()=>shift(i?1:-1))
 $('.sample').onclick=e=>{const b=e.currentTarget;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')}
 let start,dragged=false
 stage.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  dragged=false
  start=[e.clientX,e.clientY]
 })
 stage.addEventListener('pointercancel',()=>start=null)
 window.addEventListener('pointerup',e=>{
  if(!start||!e.isPrimary)return
  const x=e.clientX-start[0],y=e.clientY-start[1]
  start=null
  if(Math.abs(x)>44&&Math.abs(x)>Math.abs(y)*1.25){dragged=true;shift(Math.sign(x)*(ar?1:-1))}
 })
 stage.addEventListener('click',e=>{if(dragged&&e.detail){e.stopPropagation();dragged=false}},true)
 window.addEventListener('keydown',e=>{
  if(dlg.open||e.altKey||e.metaKey||e.ctrlKey||stage.getBoundingClientRect().bottom<innerHeight*.45)return
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
   const refocus=products.contains(document.activeElement)||$('.heroCopy').contains(document.activeElement)
   e.preventDefault();shift((e.key==='ArrowRight'?1:-1)*(ar?-1:1))
   if(refocus)$('.products .current').focus({preventScroll:true})
  }
 })
 new ResizeObserver(fitHeading).observe($('#showcase h1'))
 document.fonts.ready.then(fitHeading)
 const appear=new IntersectionObserver(entries=>{
  if(entries.some(v=>v.isIntersecting)){journey.classList.add('unfold');appear.disconnect()}
 })
 appear.observe(journey)
}
