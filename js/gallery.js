const U=(id,w)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
/* gallery + lightbox */
const G=['1517248135467-4c7edcad34c4','1563379091339-03b21ab4a4f8','1414235077428-338989a2e8c0','1561336313-0bd5e0b27ec8','1542314831-068cd1dbfeeb','1599487488170-d11ec9c172f0','1555396273-367ea4eb4db5','1585937421612-70a008356fbe','1611892440504-42a792e24d32','1555939594-58d7cb561ad1','1589302168068-964664d93dc0','1631515243349-e0cb75fb8d3a'];
$('#gal').innerHTML=G.map(id=>`<img src="${U(id,700)}" data-big="${U(id,1600)}" alt="Kohinoor gallery photo" loading="lazy" decoding="async">`).join('');
$('#gal').onclick=e=>{if(e.target.tagName!=='IMG')return;const lb=document.createElement('div');lb.className='lb';lb.innerHTML=`<img src="${e.target.dataset.big}" alt="">`;lb.onclick=()=>{lb.remove();lenis&&lenis.start()};document.body.append(lb);lenis&&lenis.stop()};
addEventListener('keydown',e=>{if(e.key==='Escape'){const l=$('.lb');if(l)l.click()}});
