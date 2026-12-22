(()=>{
const panel=document.querySelector('#cookie-panel'),open=document.querySelector('#preferences')
function read(){try{return document.cookie.match(/(?:^|; *)bl_choice_v1=(necessary|analytics)(?:;|$)/)?.[1]}catch{return null}}
function apply(v){window.balansConsent=v==='analytics';if(!window.balansConsent)try{sessionStorage.removeItem('channel')}catch{}
panel.querySelector('output').textContent=v?(window.balansConsent?'Выбрано: с аналитикой.':'Выбрано: только необходимые.'):''
}
const initial=read();apply(initial);panel.hidden=!!initial
open.onclick=()=>{panel.hidden=false;apply(read());panel.focus()}
panel.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
try{document.cookie='bl_choice_v1='+btn.value+'; Path='+new URL('.',document.baseURI).pathname+'; Max-Age=15552000; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'')}catch{}
apply(read());panel.hidden=true;open.focus({preventScroll:true})
})
window.addEventListener('pageshow',()=>apply(read()))
window.addEventListener('focus',()=>apply(read()))
const mail=document.querySelector('#mail-request')
if(!mail)return
const consent=mail.elements.agree
const status=mail.querySelector('output'),field=mail.querySelector('textarea')
function clear(){consent.checked=false;status.textContent='';field.hidden=true;field.value=''}
window.addEventListener('pageshow',clear)
document.querySelector('#brief').addEventListener('submit',clear)
mail.onsubmit=async e=>{
 e.preventDefault()
 if(!consent.checked)return
 const body='Источник: сайт БалансЛаб\n'+document.querySelector('#result pre').textContent+'\n\nДаю согласие на обработку персональных данных для ответа на запрос. Редакция 2.\nДата подтверждения: '+new Date().toISOString()
 const copy=e.submitter?.value==='copy'
 clear()
 if(copy){
   try{
     await navigator.clipboard.writeText(body)
     status.textContent='Письмо скопировано. Вставьте его в почту и отправьте на balanslab@mail.ru.'
   }catch{
     field.hidden=false;field.value=body;field.focus();field.select()
     status.textContent='Скопируйте выделенный текст вручную и отправьте на balanslab@mail.ru.'
   }
 }else{
   status.textContent='Проверьте и отправьте письмо в почтовой программе. Для копирования подтвердите согласие повторно.'
   location.href='mailto:balanslab@mail.ru?subject='+encodeURIComponent('[Сайт БалансЛаб] Заявка')+'&body='+encodeURIComponent(body.replace(/\n/g,'\r\n'))
 }
}
})()
