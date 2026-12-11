/* booking → WhatsApp */
$('#book').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
  const msg=`Hello Kohinoor, I’d like to reserve a table.\nName: ${f.name}\nPhone: ${f.phone}\nDate: ${f.date} at ${f.time}\nGuests: ${f.guests}${f.note?'\nNote: '+f.note:''}`;
  open('https://wa.me/918088486692?text='+encodeURIComponent(msg),'_blank')};

/* map: click to interact so smooth scrolling is never trapped inside the iframe */
const map=$('.map');
map.addEventListener('click',()=>map.classList.add('on'));
map.addEventListener('mouseleave',()=>map.classList.remove('on'));
