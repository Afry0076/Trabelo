(function(){var d=document,q=function(s,r){return(r||d).querySelector(s)},all=function(s,r){return[].slice.call((r||d).querySelectorAll(s))};
var b=q('.burger'),n=q('#nav');if(b)b.onclick=function(){var o=n.classList.toggle('on');b.setAttribute('aria-expanded',o)};
var t;function toast(m){var x=q('.toast');x.textContent=m;x.classList.add('on');clearTimeout(t);t=setTimeout(function(){x.classList.remove('on')},5200)}
d.addEventListener('click',function(e){var x=e.target.closest('[data-buy]');if(x){e.preventDefault();toast('This is a preview, so nothing was bought. On the real site this opens the checkout for '+x.dataset.buy+'.')}});
// what brings you here
all('.pick>button').forEach(function(x){x.onclick=function(){all('.pick>button').forEach(function(y){var on=y===x&&!(innerWidth<=820&&x.getAttribute('aria-expanded')==='true');y.setAttribute('aria-expanded',on);q('#'+y.getAttribute('aria-controls')).hidden=!on})}});
var dk=q('.dock'),h1=q('#main section');if(dk&&h1)new IntersectionObserver(function(e){dk.classList.toggle('on',!e[0].isIntersecting)},{rootMargin:'-80px 0px 0px'}).observe(h1);
// season
all('.season button').forEach(function(x){x.onclick=function(){all('.season button').forEach(function(y){y.setAttribute('aria-pressed',y===x)});all('.blk').forEach(function(z){z.hidden=z.id!=='b-'+x.dataset.b})}});
// booking
var f=q('#bk');if(f){var D=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],M=['January','February','March','April','May','June','July','August','September','October','November','December'],box=q('#days'),now=new Date(),c=0;
for(var i=1;c<6;i++){var y=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i);if(y.getDay()===0||y.getDay()===6)continue;var v=D[y.getDay()]+' '+y.getDate()+' '+M[y.getMonth()],l=d.createElement('label');l.innerHTML='<input type="radio" name="day" value="'+v+'"'+(c?'':' checked')+'><span>'+D[y.getDay()]+'<small>'+y.getDate()+' '+M[y.getMonth()]+'</small></span>';box.appendChild(l);c++}
var w=new URLSearchParams(location.search).get('for');if(w)all('[name=who]').forEach(function(r){if(r.dataset.k===w)r.checked=true});
var draw=function(){['who','day','time'].forEach(function(k){var r=q('[name='+k+']:checked',f);q('#s-'+k).textContent=r?r.value:'Not picked yet'})};f.onchange=draw;draw();
f.onsubmit=function(e){e.preventDefault();q('#sent').textContent='Booked in the preview only, so nothing was sent. On the real site this goes into your own calendar.'}}
})();
