const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const arrow='<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>'
all('[data-arrow]').forEach(x=>x.insertAdjacentHTML('beforeend',arrow))
const modal=document.createElement('dialog')
modal.setAttribute('aria-labelledby','title')
document.body.append(modal)
function show(title,html){
 modal.innerHTML='<button autofocus class="close" aria-label="Закрыть">×</button><h2 id="title">'+title+'</h2>'+html
 $('.close').onclick=()=>modal.close()
 if(!modal.open)modal.showModal()
 else $('.close').focus()
}
modal.onclick=e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()}
const money=n=>n.toLocaleString('ru-RU')+' ₽'
function booking(subject,detail){
 const days=Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()+1+i);return d.toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'long'})})
 show(subject,'<p>'+detail+'</p><form><label>Дата<select name="day">'+days.map(d=>'<option>'+d+'</option>').join('')+'</select></label><label>Время<select name="time">'+['10:00','12:30','14:00','16:30','18:00'].map(t=>'<option>'+t+'</option>').join('')+'</select></label><small>Демо. Время можно выбрать для примера. Бронь в расписании не создаётся.</small><button class="btn">Выбрать время '+arrow+'</button></form>')
 $('dialog form').onsubmit=e=>{
  e.preventDefault()
  const data=new FormData(e.target)
  show('Время выбрано','<p>'+subject+' · '+detail+'</p><p>'+data.get('day')+', '+data.get('time')+'</p><small>Это демо. Запись не отправлена.</small><button class="btn" onclick="modal.close()">Готово</button>')
 }
}
function carousel(container,change){
 const area=$(container)
 $('[data-prev]').onclick=()=>change(-1)
 $('[data-next]').onclick=()=>change(1)
 area.addEventListener('keydown',e=>{
  if(modal.open)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();change(e.key==='ArrowLeft'?-1:1)}
 })
 let start
 area.addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
 area.addEventListener('touchend',e=>{
  if(!start)return
  const p=e.changedTouches[0],dx=p.clientX-start.clientX
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(p.clientY-start.clientY)*1.5)change(dx<0?1:-1)
  start=null
 })
}
function switchPhoto(frame,src,alt){
 const img=new Image()
 img.src=src;img.alt=alt
 img.onload=()=>{
  if(frame.dataset.src!==src)return
  frame.replaceChildren(frame.lastElementChild,img)
  img.style.animation="uncover .7s cubic-bezier(.2,.7,.25,1) both"
 }
 frame.dataset.src=src
}

if (window.parent !== window) {
  document.querySelector('a[href$="index.html#work"]')?.addEventListener('click', event => {
    event.preventDefault()
    parent.postMessage('back-to-work', '*')
  })
}
