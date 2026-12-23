(()=>{
const form=document.querySelector('#mail-request')
if(!form)return
const email=form.querySelector('[type=email]'),status=form.querySelector('output'),button=form.querySelector('button[value=direct]')
const secure=location.protocol==='https:'
if(!secure){
 button.disabled=true
 email.disabled=true
 email.closest('label').hidden=true
 form.querySelector('p').textContent='Прямая отправка доступна только по HTTPS. Пока можно открыть письмо или скопировать расчёт.'
}
let sending=false
form.addEventListener('submit',async e=>{
 if(e.submitter!==button)return
 e.preventDefault();e.stopImmediatePropagation()
 if(!secure||sending||!form.elements.agree.checked||!email.reportValidity())return
 const request=document.querySelector('#result pre').textContent
 const data={request,email:email.value.trim(),website:form.elements.website.value,consent:'web-3'}
 sending=true;button.disabled=true;status.textContent='Передаём заявку…'
 try{
 const r=await fetch('request.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)})
 if(!r.ok){status.textContent=r.status===429?'Слишком много запросов. Повторите через 10 минут.':'Сервис не принял заявку. Откройте письмо или скопируйте его для отправки вручную.';return}
 const result=await r.json()
 if(!result.ok)throw Error()
 status.textContent='Почтовый сервер принял заявку № '+result.id+'. Сохраните этот номер.'
 form.elements.agree.checked=false;email.value=''
 }catch{status.textContent='Подтверждение не получено. Перед повторной отправкой уточните статус по телефону.'}
 finally{button.disabled=false;sending=false}
},true)
})()
