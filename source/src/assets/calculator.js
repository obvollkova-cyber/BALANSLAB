(()=>{
const quick=document.querySelector('#quick'),form=quick||document.querySelector('#brief')
if(!form)return
const e=form.elements, rates=JSON.parse(document.querySelector(quick?'#price-data':'#rates').textContent)
const kind=quick?e.kind:e.service, tax=quick?e.mode:e.tax, staff=quick?e.workers:e.staff, ops=quick?e.count:e.ops
const money=n=>n.toLocaleString('ru-RU')+' ₽'
const show=(el,on)=>{el.disabled=!on;el.parentElement.hidden=!on}
function estimate(){
 const id=e.plan.value,person=quick?id==='nd':kind.value==='3-ndfl',pay=['salary','hr'].includes(id),zero=id==='zero',full=id==='full',ip=kind.value==='ip'
 staff.min=pay?'1':'0'
 if(quick)show(kind,!person)
 show(e.nd,person);show(tax,!person&&!pay);show(staff,!zero&&!person);show(ops,full&&!person)
 if(!quick)show(e.extra,full&&!person)
 if(person)return [e.nd.selectedOptions[0].dataset.price,e.nd.selectedOptions[0].text]
 for(const opt of tax.options)opt.hidden=opt.disabled=!ip&&opt.value.startsWith('Патент')
 if(!ip&&tax.value.startsWith('Патент'))tax.value='УСН «Доходы»'
 const k=tax.value,p=rates[k],w=staff.valueAsNumber,n=ops.valueAsNumber
 if(!pay&&!p)return ['Выберите режим','Укажите систему налогообложения.']
 if(zero)return [money(p.zero)+' / месяц','Нулевая отчётность. Применимость тарифа уточним до заключения договора.']
 if(pay&&w===0)return ['Укажите штат','Тариф действует от одного работника.']
 if(w>100000)return ['Уточните штат','Допустимо до 100 000 работников.']
 if(!Number.isSafeInteger(w)||w<0||!staff.validity.valid)return ['Укажите штат','Введите целое число работников от нуля.']
 if(pay){
 const [base,...steps]=rates.ОСН[id],ends=[10,15,30,50,100,Infinity]
 const rate=steps[ends.findIndex(end=>end>=w)]
 return [money(base+Math.max(0,w-3)*rate),money(base)+(w>3?' + '+(w-3)+' × '+money(rate):' за 1–3 работников')+'. Период оплаты уточним.']
 }
 const solo=ip&&!w
 if(!full)return solo?[money(p.soloReport)+' / месяц','Отчётность для ИП без работников.']:[money(p.quarter)+' / квартал',k==='УСН «Доходы»'?'Возможна помесячная оплата — 5 400 ₽.':'Отдельная сдача отчётности без комплексного учёта.']
 if(n>10000000)return ['Уточните объём','Допустимо до 10 000 000 операций.']
 if(!Number.isSafeInteger(n)||n<0||!ops.validity.valid)return ['Укажите объём','Введите целое число операций от нуля.']
 if(n>150||(!quick&&e.extra.value==='ВЭД'))return ['По запросу','Для ВЭД или объёма свыше 150 операций нужен индивидуальный расчёт.']
 const i=Math.max(0,Math.ceil(n/10)-1),limit=1+Math.floor(i/5)
 return [(w>limit?'от ':'')+money((solo?p.solo:p.monthly)[i])+' / месяц',(solo?'ИП без работников. ':'Включено работников — '+limit+'. ')+(i?10*i+1:0)+'–'+10*(i+1)+' операций.'+(w>limit?' Доплата за превышение штата в сумму не входит.':'')]
}
window.estimateService=estimate
if(!quick)return
function render(){
 const [price,note]=estimate(),personal=e.plan.value==='nd'
 quick.querySelector('output').textContent=price;quick.querySelector('.explain').textContent=note
 quick.querySelector('.explain + p').hidden=personal
 const url=new URLSearchParams({service:personal?'3-ndfl':kind.value,plan:e.plan.value,nd:e.nd.value})
 for(const [key,el] of [['tax',tax],['staff',staff],['ops',ops]])if(!el.disabled)url.set(key,el.value)
 quick.querySelector('a').href='raschet.html#'+url
}
window.addEventListener('pageshow',render)
quick.oninput=()=>{render();quick.querySelector('.sample').textContent='Ваши параметры'}
quick.querySelector('a').onclick=ev=>{
 if(!quick.reportValidity()){ev.preventDefault();return}
 if(['hr','salary'].includes(e.plan.value)&&!staff.valueAsNumber){
   ev.preventDefault();staff.setCustomValidity('Укажите хотя бы одного работника.');staff.reportValidity();staff.setCustomValidity('')
 }
}
quick.onsubmit=ev=>ev.preventDefault();render()
})()
