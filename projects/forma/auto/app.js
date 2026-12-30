const cars=[
 ['Porsche','Panamera','porsche',2019,'550 л.с.','3,8 с',8490000,'4,0 л · Бензин','Полный','Чёрный'],
 ['BMW','M5','bmw',2020,'600 л.с.','3,4 с',7990000,'4,4 л · Бензин','Полный','Белый'],
 ['Audi','RS 7','audi',2022,'600 л.с.','3,6 с',10900000,'4,0 л · Бензин','Полный','Серый']
]
let index=0
function select(i){
 index=(i+cars.length)%cars.length
 const [make,model,file,year,power,time,price]=cars[index]
 if($('.stage').dataset.src!==file+'.jpg')switchPhoto($('.stage'),file+'.jpg',make+' '+model)
 $('.make').textContent=make
 $('h1').textContent=model
 $('.specs').innerHTML='<div><small>Год выпуска</small>'+year+'</div><div><small>Мощность</small>'+power+'</div><div><small>0–100 км/ч</small>'+time+'</div><div class="price">'+money(price)+'</div>'
 $('#current').textContent='0'+(index+1)
 $('.track').style.setProperty('--progress',((index+1)/3*100)+'%')
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('h1').animate([{opacity:0,transform:'translateX(-25px)'},{opacity:1,transform:'translateX(0)'}],{duration:420})
}
$('.stage').dataset.src='porsche.jpg'
select(0)
carousel('main',d=>select(index+d))
all('.catalog').forEach(b=>b.onclick=()=>{
 show('В наличии',cars.map(([brand,model,file,year,,,price],i)=>'<button class="row '+(index===i?'active':'')+'"><img alt="" src="'+file+'.jpg"><div>'+brand+' '+model+'<small>'+year+' · '+money(price)+'</small></div>'+arrow+'</button>').join(''))
 all('.row').forEach((r,i)=>r.onclick=()=>{select(i);modal.close()})
})
function drive(){booking('Тест-драйв',cars[index].slice(0,2).join(' ')+' · Москва, ул. Автомобильная, 8')}
$('.drive').onclick=drive
$('.more').onclick=()=>{
 const [brand,model,,year,power,time,price,engine,system,color]=cars[index]
 show(brand+' '+model,[year+' год',engine+' · '+power,system+' привод','Разгон до 100 км/ч за '+time,color+' кузов',money(price)].map(x=>'<p>'+x+'</p>').join('')+'<button class="btn">Тест-драйв '+arrow+'</button>')
 $('dialog .btn').onclick=drive
}
all('.info').forEach(b=>b.onclick=()=>show('Vektor','<p>Камерный автосалон в Москве. Специализируемся на спортивных седанах и лифтбеках с пробегом.</p><p>На встречу выделяем час. Сначала смотрим документы и машину на подъёмнике, затем выезжаем на тест-драйв.</p><small>Демо-проект. Комплектации и цены приведены для примера.</small>'))
all('.contacts').forEach(b=>b.onclick=()=>show('Контакты','<p>Москва, ул. Автомобильная, 8<br>Ежедневно с 10:00 до 20:00</p><p>showroom@vektor.example</p><small>Вымышленные контакты демонстрационного автосалона.</small>'))

