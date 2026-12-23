const fs=require('fs'),path=require('path')
process.chdir(__dirname)
const {host}=require('./site.json')
if(host&&!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host))throw Error('Проверьте домен')
const source='../source/docs/'
fs.mkdirSync('public_html',{recursive:true})
fs.copyFileSync('request.php','public_html/request.php')
for(const name of fs.readdirSync(source)){
 const dest='public_html/'+name
 if(!/\.(html|js|txt|css|xml)$/.test(name)){fs.copyFileSync(source+name,dest);continue}
 let s=fs.readFileSync(source+name,'utf8')
 if(host)s=s.replaceAll('https://obvollkova-cyber.github.io/BALANSLAB/','https://'+host+'/')
 if(name==='raschet.html')s=s.replace('<form id="mail-request">','<form id="mail-request"><label>Электронная почта для ответа<input type="email" required maxlength="254" name="reply" autocomplete="email" placeholder="name@example.ru"></label><input name="website" hidden autocomplete="off"><p>Для прямой отправки укажите почту и подтвердите согласие. Для ручной отправки достаточно согласия.</p>').replace('Откроется черновик письма. Вы сами решаете, отправлять ли его.','').replace('Откроется черновик письма. Вы сами решаете, отправить ли его.','При выборе «Открыть письмо» отправьте черновик самостоятельно.').replace('<button type="submit">Открыть письмо','<button type="submit" value="direct">Отправить заявку</button> <button type="submit" formnovalidate>Открыть письмо').replace('value="copy"','formnovalidate value="copy"').replace('</body>','<script src="mail.js"></script></body>')
 if(name==='privacy.html')s=s.replace('После отправки письма на','При прямой отправке сервер сайта получает указанный email, параметры запроса, телефон при заказе звонка и отметку о согласии. Заявка направляется в выделенный почтовый ящик для обработки в CRM 1С:УФА и ответа. Для ограничения повторов используется номер группы IP-адресов и время запроса. При ручной отправке письма на')
 if(name==='consent.html')s=s.replace('Для доставки сообщений используются почтовые сервисы.', 'Для доставки сообщений используются почтовые сервисы. Заявки, отправленные через серверную форму, обрабатываются в CRM 1С:УФА.').replace('Для обращения по электронной почте','Для обращения через сайт или по электронной почте').replace('Редакция 2.','Редакция web-3.')
 if(name==='choice.js')s=s.replace('Редакция 2.','Редакция web-3.').replace('if(!consent.checked)return','if(!consent.checked){consent.reportValidity();return}')
 if(name==='style.css')s+='\n#mail-request input[type=email]{width:100%;height:auto;margin-bottom:18px}#mail-request button{margin-right:6px}#mail-request button:not([value=direct]){background:#292929;color:white}'
 fs.writeFileSync(dest,s)
}
fs.copyFileSync('mail.js','public_html/mail.js')

