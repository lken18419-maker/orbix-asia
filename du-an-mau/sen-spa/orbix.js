(()=>{
"use strict";
const one=(q,b=document)=>b.querySelector(q), all=(q,b=document)=>[...b.querySelectorAll(q)];
const menu=one('#mynav'),burger=one('#burger');
const toggle=v=>{menu.classList.toggle('open',v);burger.setAttribute('aria-expanded',String(v));burger.setAttribute('aria-label',v?'Đóng trình đơn':'Mở trình đơn')};
burger.onclick=()=>toggle(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){toggle(false);burger.focus()}});
function paintnav(){
 let choices=all('#mynav a[href^="#"]');let last=choices[0];
 for(let a of choices)if(one(a.hash).getBoundingClientRect().top<innerHeight*.42)last=a;
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-5)last=choices[choices.length-1];
 choices.forEach(a=>{a.classList.toggle('active',a===last);if(a===last)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
window.addEventListener('scroll',paintnav,{passive:true});paintnav();
const split=one('#split'),pic=one('#comparepic');
function compare(num){
 const v=Number(num);split.value=String(v);pic.style.setProperty('--x',v+'%');
 pic.classList.toggle('single',v===0||v===100);
 split.setAttribute('aria-valuetext',v+'% trước, '+(100-v)+'% sau');
 all('[data-x]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.x)===v)))
}
split.oninput=e=>compare(e.currentTarget.value);all('[data-x]').forEach(el=>el.onclick=()=>compare(el.dataset.x));
const vid=one('#video'), movie=one('video'),book=one('#book'),box=one('#demo');
all('[data-video]').forEach(b=>b.onclick=()=>{vid.showModal();movie.currentTime=0;movie.play().catch(()=>{})});
vid.onclose=()=>movie.pause();
all('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
all('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const rect=d.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)d.close()}}));
let step=0,service=0,day=0,hour=-1;
const services=[['Massage đá nóng','90 phút','650.000đ'],['Chăm sóc da mặt','60 phút','450.000đ'],['Gội đầu thảo mộc','45 phút','290.000đ']];
const dates=['Hôm nay','Ngày mai'],slots=[['09:30','10:30','13:30','15:00','16:30','18:30'],['09:00','11:00','14:30','16:00','17:00','18:00']];
function start(){service=1;step=0;day=1;hour=-1;show()}
all('[data-try]').forEach(b=>b.onclick=()=>{book.showModal();start()});
const opt=(group,i,selected,label)=>'<button type="button" class="opt '+group+'" data-group="'+group+'" data-i="'+i+'" aria-pressed="'+(i===selected)+'">'+label+'</button>';
function show(focus){
 let s=services[service],caption=['Chọn liệu trình','Chọn lịch hẹn','Kiểm tra lịch hẹn','Đã thử đặt lịch'][step];
 let txt='<h3 tabindex="-1">'+caption+'</h3>';
 if(step===0)txt+='<p>Mức giá minh họa cho một người.</p>'+services.map(([name,d,c],i)=>opt('serv',i,service,name+'<small>'+d+' · '+c+'</small>')).join('');
 if(step===1)txt+='<p>'+s.join(' · ')+'</p><h4>Ngày hẹn</h4><div class="days">'+dates.map((d,i)=>opt('day',i,day,d)).join('')+'</div><h4>Giờ bắt đầu</h4><div class="hours">'+slots[day].map((d,i)=>opt('hour',i,hour,d)).join('')+'</div>';
 if(step===2)txt+=['Liệu trình','Ngày hẹn','Giờ hẹn','Thời lượng','Tạm tính'].map((name,i)=>'<div class="row"><span>'+name+'</span><strong>'+[s[0],dates[day],slots[day][hour],s[1],s[2]][i]+'</strong></div>').join('');
 if(step===3){
  // khách vừa thấy sản phẩm chạy: mời nhận báo giá (form trên trang chủ mở sẵn gói Website đặt lịch)
  txt+='<p>'+s[0]+' · '+s[1]+'<br><strong>'+dates[day]+' · '+slots[day][hour]+'</strong></p><p class="fine">Quy trình mẫu: không có cuộc hẹn thật nào được tạo.</p>'
  +'<div class="sell"><strong>Bạn muốn khách hàng đặt lịch như thế này?</strong><span>ORBIX có thể xây dựng website đặt lịch riêng theo thương hiệu của bạn.</span><b><i>Từ</i> 9.990.000đ</b>'
  +'<a class="next" href="/?from=/du-an-mau/sen-spa/#bao-gia-booking">Nhận báo giá website</a>'
  +'<div class="sellrow"><a href="https://zalo.me/0937895520" target="_blank" rel="noopener">Trao đổi qua Zalo</a><button class="again">Thử lại</button></div></div>';
 }else txt+='<div class="steps">'+(step>0?'<button id="prev">Quay lại</button>':'')+'<button class="next" '+(step===1&&hour===-1?'disabled':'')+'>'+['Chọn ngày và giờ','Xem lại lịch hẹn','Xác nhận đặt thử'][step]+'</button></div>';
 box.innerHTML=txt;
 if(focus)one(focus,box).focus({preventScroll:true});else{book.scrollTop=0;one('h3',box).focus({preventScroll:true})}
}
box.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.id==='prev'){step--;show();return}
 if(b.classList.contains('again')){start();return}
 if(b.classList.contains('next')){step++;show();return}
 const id=Number(b.dataset.i),group=b.dataset.group;
 if(group==='serv'){if(service!==id)hour=-1;service=id}
 if(group==='day'){if(day!==id)hour=-1;day=id}
 if(group==='hour')hour=id;
 show('[data-group="'+group+'"][data-i="'+id+'"]')
});
})();
