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
function clear(){consent.checked=false;mail.querySelector('output').textContent=''}
window.addEventListener('pageshow',clear)
document.querySelector('#brief').addEventListener('submit',clear)
mail.onsubmit=e=>{e.preventDefault();if(!consent.checked)return
const body=document.querySelector('#result pre').textContent+'\n\nДаю согласие на обработку персональных данных для ответа на запрос. Редакция 2.\nДата подтверждения: '+new Date().toISOString()
location.href='mailto:balanslab@mail.ru?subject='+encodeURIComponent('Запрос с сайта БалансЛаб')+'&body='+encodeURIComponent(body)
mail.querySelector('output').textContent='Отправьте письмо в почтовой программе. Если она не открылась, сохраните запрос и напишите на balanslab@mail.ru.'
consent.checked=false}
})()
