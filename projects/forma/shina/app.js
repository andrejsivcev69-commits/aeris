const service=$('#service'),car=$('#type'),size=$('#size')
size.innerHTML=Array.from({length:10},(_,i)=>'<option>R'+(i+13)+'</option>').join('')
size.selectedIndex=3
function calculate(){
 const n=service.selectedIndex,r=size.selectedIndex,t=car.selectedIndex
 const total=[2000+200*r+400*t,1200+100*r+200*t,1000+100*r+200*t,700+50*r+100*t][n]
 $('.total small').textContent=n===3?'За 1 прокол':'За 4 колеса'
 $('output').textContent=money(total)
}
all('select').forEach(el=>el.onchange=calculate)
calculate()
$('#book').onclick=()=>booking('Запись в сервис',[service.value,car.value,size.value,$('output').textContent].join(' · '))
all('details').forEach(d=>d.ontoggle=()=>{
 if(!d.open)return
 all('details').filter(x=>x!==d).forEach(x=>x.open=false)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.animate([{opacity:.55},{opacity:1}],{duration:270})
})
