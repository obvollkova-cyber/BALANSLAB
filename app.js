const $=q=>document.querySelector(q),m=$('#menu'),f=$('#brief'),params=new URLSearchParams(location.hash.startsWith('#service=')?location.hash.slice(1):location.search)
m.onclick=()=>m.setAttribute('aria-expanded',$('header nav').classList.toggle('open'))
const event=name=>{if(window.balansConsent===true&&window.ym&&window.counterID)window.ym(window.counterID,'reachGoal',name)}
document.querySelectorAll('a').forEach(a=>{if(a.download) a.onclick=()=>event('download');if(a.href.includes('raschet.html'))a.onclick=()=>event('estimate')})
if(f){
const s=f.elements.service,r=$('#result')
s.value=params.get('service')||'ooo';if(!s.value)s.selectedIndex=0
const rates=JSON.parse($('#rates').textContent),out=$('#estimate'),rub=n=>n.toLocaleString('ru-RU')+' ₽'
for(const key of ['tax','ops','staff'])if(params.has(key))f.elements[key].value=params.get(key)
for(const key of ['plan','nd'])if([...f.elements[key].options].some(o=>o.value===params.get(key)))f.elements[key].value=params.get(key)
function calculate(){
 const [amount,detail]=window.estimateService()
 return amount+' • '+detail+(s.value==='3-ndfl'?'':' Ориентир без НДС.')
}
function update(){out.textContent=calculate();let personal=s.value==='3-ndfl';for(let el of [$('#biz'),$('#person')])el.hidden=el.disabled=el.id==='biz'?personal:!personal;r.hidden=true}
update();f.oninput=update;f.addEventListener('focusin',()=>event('form_start'),{once:true})
f.onsubmit=e=>{e.preventDefault();let t=Array.from(f.querySelectorAll('select:enabled,input:enabled')).map(el=>el.parentNode.firstChild.textContent+': '+(el.options?el.selectedOptions[0].text:el.value||'уточню позже')).join('\n');if(out.textContent&&out.textContent.includes('₽'))t+='\n'+out.textContent;$('pre').textContent=t;r.querySelector('a').href='data:text/plain;charset=utf-8,'+encodeURIComponent(t);r.hidden=false;r.scrollIntoView({block:'center'});event('form_complete');event('calculator');event(['price','consult','offer','callback','price'][f.elements.goal.selectedIndex])}
}

