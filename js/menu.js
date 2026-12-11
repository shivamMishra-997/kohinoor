/* menu: [name, description, price, category, veg] */
const C=['House Classics','Biryani & Rice','Breakfast & Irani','Starters & Kebabs','Drinks & Desserts'];
const M=[['Hyderabadi Regular Biryani','Aromatic long-grain basmati rice cooked over wood fire with rich Hyderabadi masala.',150,0,1],['Gulbarga Regular Tahari','Flavourful spiced rice simmered with fresh herbs and signature local spices.',90,0,1],['Classic Irani Chai','Smooth, creamy, aromatic tea brewed with cardamom and a rich frothy milk layer.',15,0,1],['Refreshing Lemon Tea','Light, zesty, freshly brewed tea with a bright citrus twist.',15,0,1],['Special Ghee Roth','Traditional sweet baked delicacy enriched with pure aromatic ghee.',25,0,1],['Creamy Royal Ghee Roth','Rich, melt-in-the-mouth royal ghee roth topped with luscious cream.',35,0,1],['Subz Nizami Veg Biryani','Seasonal vegetables and paneer cooked in traditional dum style with aromatic spices.',180,1,1],['Bun Maska','Soft, freshly baked Irani sweet bun slathered with creamy white butter.',45,2,1],['Osmania Biscuits (4)','Classic sweet-and-salty Hyderabadi tea-time biscuits baked golden.',40,2,1],['Irani Samosa (2 pcs)','Crispy, flaky pastry pockets filled with spiced onion.',40,2,1],['Paneer Tikka','Cottage cheese marinated in spiced hung curd, grilled with peppers and onions.',190,3,1],['Zafrani Irani Chai','Signature Irani chai infused with saffron strands and crushed cardamom.',30,4,1],['Sweet / Salted Lassi','Chilled, thick yogurt drink churned to a smooth, creamy finish.',60,4,1],['Double Ka Meetha','Hyderabadi bread pudding soaked in saffron milk, topped with dry fruits.',90,4,1],['Qubani Ka Meetha','Rich, slow-stewed apricot dessert served with fresh cream.',110,4,1],['Extra Mirchi Ka Salan / Raita','Peanut-sesame chilli gravy or cooling spiced yogurt raita.',40,4,1],
['Hyderabadi Chicken Biryani','Slow-cooked on wood fire with basmati rice, marinated chicken and traditional dum spices.',150,0,0],['Gulbarga Chicken Tahari','Spiced rice and tender chicken prepared in classic Gulbarga heritage style.',90,0,0],['Kohinoor Special Chicken Dum Biryani (Full)','Generous wood-fired chicken dum biryani with mirchi ka salan and raita.',240,1,0],['Mutton Zafrani Dum Biryani','Bone-in mutton layered with saffron-infused rice and caramelised onions.',320,1,0],['Mutton Tahari (House Specialty)','Slow-simmered mutton with fragrant basmati, whole spices and fresh coriander.',260,1,0],['Egg Dum Biryani','Spiced boiled eggs layered with dum-cooked biryani rice, with salan and raita.',170,1,0],['Mutton Paya Soup with 2 Chapati','Rich, spiced mutton trotter broth served hot with soft whole-wheat chapatis.',220,2,0],['Kheema Pav / Chapati','Minced mutton cooked with green peas, ginger-garlic and traditional spices.',210,2,0],['Chicken Tangdi Kebab (4 pcs)','Drumsticks marinated in yogurt, ginger and smoky spices, roasted over wood fire.',230,3,0],['Hyderabadi Chicken 65','Crispy, spicy chicken bites tossed with curry leaves, green chillies and garlic.',200,3,0],['Mutton Seekh Kebab','Skewered minced mutton with fresh herbs and warm spices, char-grilled over wood.',280,3,0]];
const U=(id,w)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`,FB='1589302168068-964664d93dc0';
/* Menu photos stored by exact dish name, using the matching files in veg/ and non-veg/. */
const P={
  'Hyderabadi Regular Biryani':'veg/Hyderabadi Regular Biryani.png',
  'Gulbarga Regular Tahari':'veg/Gulbarga Regular Tahari.png',
  'Classic Irani Chai':'veg/Classic Irani Chai.png',
  'Refreshing Lemon Tea':'veg/lemon tea.png',
  'Special Ghee Roth':'veg/Special Ghee Roth.png',
  'Creamy Royal Ghee Roth':'veg/Creamy Royal Ghee Roth.png',
  'Subz Nizami Veg Biryani':'veg/Subz Nizami Veg Biryani.png',
  'Bun Maska':'veg/Bun Maska.png',
  'Osmania Biscuits (4)':'veg/Osmania Biscuits.png',
  'Irani Samosa (2 pcs)':'veg/Irani Samosa.jpg',
  'Paneer Tikka':'veg/Paneer tikka.jpg',
  'Zafrani Irani Chai':'veg/Zafrani Irani chai.png',
  'Sweet / Salted Lassi':'veg/lassi.png',
  'Double Ka Meetha':'veg/Double ka Meetha.png',
  'Qubani Ka Meetha':'veg/Qubani ka Meetha.png',
  'Extra Mirchi Ka Salan / Raita':'veg/Raita.png',
  'Hyderabadi Chicken Biryani':'non-veg/Chicken Dum biryani.png',
  'Gulbarga Chicken Tahari':'veg/Gulbarga Regular Tahari.png',
  'Kohinoor Special Chicken Dum Biryani (Full)':'non-veg/Chicken Dum biryani.png',
  'Mutton Zafrani Dum Biryani':'non-veg/Mutton Zafrani Dum Briyani.png',
  'Mutton Tahari (House Specialty)':'non-veg/Mutton Tahari.png',
  'Egg Dum Biryani':'non-veg/Egg Dum Biryani.png',
  'Mutton Paya Soup with 2 Chapati':'non-veg/soup.png',
  'Kheema Pav / Chapati':'non-veg/keema pav.png',
  'Chicken Tangdi Kebab (4 pcs)':'non-veg/Chicken tangdi kabab.png',
  'Mutton Seekh Kebab':'non-veg/Mutton seekh kebaba.png'
};
const pic=n=>P[n]||null;
let cat=-1;
function drawMenu(){const t=v=>{const h=M.filter(m=>m[4]===v&&(cat<0||m[3]===cat)).map(([n,d,p,c])=>{const photo=pic(n);const src=photo?encodeURI(photo):U(FB,600);return `<article class="tile"><span class="mark" aria-label="${v?'Veg':'Non-veg'}"></span><figure><img src="${src}" alt="${n}" loading="lazy" decoding="async" width="600" height="750" onerror="this.onerror=null;this.src='${U(FB,600)}'"></figure><div class="tb"><span class="cat">${C[c]}</span><h4>${n}</h4><p>${d}</p><b>₹${p}</b></div></article>`}).join('');return h||'<p class="empty">Nothing in this category — try another filter.</p>'};
  $('#vegT').innerHTML=t(1);$('#nvT').innerHTML=t(0)}
$('#chips').innerHTML=['All',...C].map((c,i)=>`<button class="chip${i?'':' on'}" data-i="${i-1}">${c}</button>`).join('');
$('#chips').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;cat=+b.dataset.i;document.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));drawMenu()};
drawMenu();
