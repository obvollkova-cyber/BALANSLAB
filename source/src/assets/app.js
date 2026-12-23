const $=q=>document.querySelector(q),m=$('#menu'),f=$('#brief'),params=new URLSearchParams(location.hash.startsWith('#service=')?location.hash.slice(1):location.search)
m.onclick=()=>m.setAttribute('aria-expanded',$('header nav').classList.toggle('open'))
const event=name=>{if(window.balansConsent===true&&window.ym&&window.counterID)window.ym(window.counterID,'reachGoal',name)}
document.querySelectorAll('a').forEach(a=>{if(a.download) a.addEventListener('click',()=>event('download'));if(a.href.includes('raschet.html'))a.addEventListener('click',()=>event('estimate'))})
if(f){
const s=f.elements.service,r=$('#result')
const out=document.querySelector("#estimate")
function applyParams(params){
s.value=params.get('service')||'ooo';if(!s.value)s.selectedIndex=0
for(const key of ['tax','ops','staff'])if(params.has(key))f.elements[key].value=params.get(key)
for(const key of ['plan','nd'])if([...f.elements[key].options].some(o=>o.value===params.get(key)))f.elements[key].value=params.get(key)
}
applyParams(params)
window.addEventListener("hashchange",()=>{if(location.hash.startsWith("#service=")){f.reset();applyParams(new URLSearchParams(location.hash.slice(1)));update()}})
function calculate(){
 const [amount,detail]=window.estimateService()
 return amount+' • '+detail+(s.value==='3-ndfl'?'':' Ориентир без НДС.')
}
const phone=f.elements.callback
function update(){
 const callback=f.elements.goal.value==='Обратный звонок'
 phone.disabled=phone.parentElement.hidden=!callback
 const ok=/^\+?[\d\s()-]+$/.test(phone.value.trim())&&/^\d{7,15}$/.test(phone.value.replace(/\D/g,''))
 phone.setCustomValidity(callback&&!ok?'Укажите телефон для связи, от 7 до 15 цифр.':'')
 out.textContent=calculate();let personal=s.value==='3-ndfl';for(let el of [$('#biz'),$('#person')])el.hidden=el.disabled=el.id==='biz'?personal:!personal;r.hidden=true}
window.addEventListener('pageshow',update);update();f.oninput=update;f.addEventListener('focusin',()=>event('form_start'),{once:true})
f.onsubmit=e=>{e.preventDefault();let t=Array.from(f.querySelectorAll('select:enabled,input:enabled')).map(el=>el.parentNode.firstChild.textContent+': '+(el.options?el.selectedOptions[0]?.text||'уточню позже':el.value||'уточню позже')).join('\n');if(out.textContent&&out.textContent.includes('₽'))t+='\n'+out.textContent;$('pre').textContent=t;r.querySelector('a').href='data:text/plain;charset=utf-8,'+encodeURIComponent(t);r.hidden=false;r.scrollIntoView({block:'center'});event('form_complete');event('calculator');event(['price','consult','offer','callback','price'][f.elements.goal.selectedIndex])}
}

