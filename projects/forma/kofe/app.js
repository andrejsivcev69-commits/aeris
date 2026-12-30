$('#edge').setAttribute('d',Array.from({length:360},(_,i)=>{let a=i*Math.PI/180,r=76+3*Math.sin(a*18);return (i?'L':'M')+(80+r*Math.cos(a))+','+(80+r*Math.sin(a))}).join('')+'Z')
$('.ribbon').innerHTML='Весь день завтраки <span>✳</span> Свежая выпечка <span>✳</span> Фильтр-кофе <span>✳</span> '.repeat(4)
const shots=[['latte','Латте на цельном молоке'],['ice','Айс-латте с ванилью'],['cup','Кофе на троих']]
let index=0
carousel('figure',d=>{
 index=(index+d+shots.length)%shots.length
 const [file,label]=shots[index]
 switchPhoto($('.arch'),file+'.jpg',label)
 $('figcaption span').textContent=label
})
const menu=[[['Эспрессо','35 мл',170],['Фильтр','250 мл',210],['Капучино','250 мл',260],['Латте','350 мл',290],['Айс-латте с ванилью','350 мл',330]],[['Омлет с пармезаном','Тост, зелень · 240 г',440],['Сырники','Сметана, вишня · 220 г',390],['Овсяная каша','Банан, миндаль · 280 г',320]],[['Булочка с корицей','110 г',220],['Круассан','80 г',190],['Лимонный кекс','120 г',250]]]
const bag=new Map()
function count(){
 $('#bag span').textContent=[...bag.values()].reduce((a,b)=>a+b,0)
}
function render(tab){
 $('#list').innerHTML=menu[tab].map(([n,s,p])=>'<div class="line intro"><div><b>'+n+'</b><small>'+s+'</small></div>'+money(p)+'<button aria-label="Добавить '+n+'">+</button></div>').join('')
 all('#list button').forEach((btn,i)=>btn.onclick=()=>{
  const item=menu[tab][i]
  bag.set(item,(bag.get(item)||0)+1);count()
  btn.textContent='✓';clearTimeout(btn.timer);btn.timer=setTimeout(()=>btn.textContent='+',650)
 })
}
all('.tabs button').forEach((b,i)=>b.onclick=()=>{
 all('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));render(i)
})
render(0)
function cart(){
 if(!bag.size)return show('Корзина','<p>Пока пусто. Выберите напиток или завтрак.</p><a class="btn" href="#menu" onclick="modal.close()">К меню</a>')
 let sum=0,items=[...bag.keys()]
 show('С собой',items.map(item=>{
  const [name,,price]=item,n=bag.get(item)
  sum+=price*n
  return '<div class="line"><div>'+name+'<small>'+money(price*n)+'</small></div><button aria-label="Убрать '+name+'">−</button>'+n+'<button aria-label="Добавить '+name+'">+</button></div>'
 }).join('')+'<small>Демо-заказ без оплаты и отправки в кофейню.</small><button class="btn">Оформить за '+money(sum)+'</button>')
 all('dialog .line button').forEach((b,i)=>b.onclick=()=>{
  const item=items[Math.floor(i/2)],n=bag.get(item)+(i%2?1:-1)
  if(n)bag.set(item,n);else bag.delete(item)
  count();cart();all('dialog .line button')[i]?.focus()
 })
 $('dialog .btn').onclick=()=>{
  show('Заказ собран','<p>'+items.map(x=>x[0]+' × '+bag.get(x)).join('<br>')+'</p><p>Итого '+money(sum)+'</p><small>Это пример заказа. Кофейня его не получит.</small><button class="btn" onclick="modal.close()">Готово</button>')
  bag.clear();count()
 }
}
$('#bag').onclick=cart
