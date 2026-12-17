(function(){
const $=(s,r=document)=>r.querySelector(s),page=document.body.dataset.page,L=CONFIG.links;
const fmt=n=>'Rs. '+n.toLocaleString('en-US'),EXT=['jpg','jpeg','png','webp'];
window.imgFail=function(el){const i=+(el.dataset.t||0)+1;if(i<EXT.length){el.dataset.t=i;el.src='images/'+el.dataset.n+'.'+EXT[i];}else{el.onerror=null;el.classList.add('noimg');}};
const im=(n,a)=>`<img src="images/${n}" data-n="${n.replace(/\.(jpg|jpeg|png|webp)$/i,'')}" alt="${a}" loading="lazy" onerror="imgFail(this)">`;
const galleryNames=p=>(p.images&&p.images.length?p.images:[p.id]).map((n,i)=>`<button class="jar-photo-thumb ${i===0?'active':''}" data-gallery-src="${n}" data-gallery-id="${p.id}" aria-label="View ${p.name} photo ${i+1}"><img src="images/${n}" alt="${p.name} photo ${i+1}" onerror="this.style.display='none'"></button>`).join('');
function openGallery(id){const p=ALL[id];if(!p)return;const names=p.images&&p.images.length?p.images:[p.id];const first=names[0];document.body.insertAdjacentHTML('beforeend',`<div class="product-modal on" id="productModal"><div class="product-box"><div class="row" style="justify-content:space-between;align-items:center"><h2>${p.name}</h2><button class="sm" data-gallery-close>Close</button></div><div class="product-main"><img id="galleryMain" src="images/${first}" alt="${p.name}" onerror="imgFail(this)" data-n="${first.split('.')[0]}"></div><div class="product-thumbs">${galleryNames(p)}</div><p class="ds">${p.desc||''}</p><p class="pr">${fmt(p.price)}</p><button class="go" data-gallery-add="${p.id}">Add to Cart</button></div></div>`);}
const ALL={};[...CATS.flatMap(c=>c.items),...JAR].forEach(p=>{if(p.price)ALL[p.id]=p;});
let cart={};try{cart=JSON.parse(localStorage.getItem('cart')||'{}')||{};}catch(e){}
const save=()=>{try{localStorage.setItem('cart',JSON.stringify(cart));}catch(e){}};
const lines=()=>Object.keys(cart).filter(id=>ALL[id]).map(id=>({p:ALL[id],q:cart[id]}));
const count=()=>lines().reduce((a,l)=>a+l.q,0),sum=()=>lines().reduce((a,l)=>a+l.p.price*l.q,0);
const card=p=>p.price?`<article class="card"><div class="ph"><button class="photo-open" data-gallery-open="${p.id}" aria-label="View ${p.name} photos">${im(p.id,p.name)}</button></div><div class="cb"><h3>${p.name}</h3><p class="sz">${p.size||''}</p><p class="ds">${p.desc||''}</p><p class="pr">${fmt(p.price)}</p><p class="nt">${p.note||''}</p><div class="bt"><button class="b2" data-add="${p.id}">Add to Cart</button><button class="b1" data-shop="${p.id}">Shop Now</button></div></div></article>`:`<article class="card soon"><div class="ph"><button class="photo-open" data-gallery-open="${p.id}" aria-label="View ${p.name} photos">${im(p.id,p.name)}</button></div><div class="cb"><h3>${p.name}</h3><p class="sz">${p.size||''}</p><p class="ds">${p.desc||''}</p><p class="pr">Coming soon</p></div></article>`;
if($('#shop')){$('#shop').innerHTML=CATS.map(c=>`<h2 id="${c.id}">${c.title}</h2><div class="grid">${c.items.map(card).join('')}</div>`).join('');$('#chips').innerHTML=CATS.map(c=>`<a class="chip" href="#${c.id}">${c.title}</a>`).join('');}
if($('#jarShop'))$('#jarShop').innerHTML=JAR.map(card).join('');
const SV={yt:'<rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 9.2v5.6l5-2.8z" fill="currentColor"/>',tk:'<path d="M15.5 3c.3 2.3 1.7 3.8 4 4.1v3c-1.5 0-2.9-.5-4-1.3v5.4a5.2 5.2 0 1 1-5.2-5.2v3.1a2.1 2.1 0 1 0 2.1 2.1V3z" fill="currentColor"/>',ig:'<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17" cy="7" r="1.1" fill="currentColor"/>',fb:'<path d="M14 8.5h3V4.5h-3c-2.8 0-4.5 1.8-4.5 4.5v2.5H7v4h2.5V21h4v-5.5H16l.5-4h-3V9.4c0-.5.3-.9.5-.9z" fill="currentColor"/>',wa:'<path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 7.8c-.4 3.9 3 7.2 6.9 6.9l1-1.6-2.2-1-.9.9c-1-.4-2.1-1.6-2.5-2.6l.9-.9-1-2.2z" fill="currentColor"/>'};
const num=page==='jar'?CONFIG.whatsappJar:CONFIG.whatsappFrames;
const soc=(k,u,t)=>u?`<a class="soc" href="${u}" target="_blank" rel="noopener" aria-label="${t}"><svg viewBox="0 0 24 24" aria-hidden="true">${SV[k]}</svg><span>${t}</span></a>`:'';
const S=$('#socials');if(S)S.innerHTML=[soc('yt',L.youtube,'YouTube'),soc('tk',L.tiktok,'TikTok'),soc('ig',L.instagram,'Instagram'),soc('fb',L.facebook,'Facebook')].concat([soc('wa','https://wa.me/'+num,'WhatsApp'),soc('wa',L.channel,'WA Channel')]).join('');
document.body.insertAdjacentHTML('beforeend',`<div class="modal" id="cm"><div class="mb" id="cb"></div></div>`);
function refresh(){$('#cartCount').textContent=count();const b=$('#bar');b.innerHTML=count()&&!$('#cm').classList.contains('on')?`<button data-open>View cart · ${count()} items · ${fmt(sum())}</button>`:'';}
let ordered=false,err=false;
const area=()=>$('#o3')?$('#o3').value:'karachi',fee=()=>area()==='karachi'?CONFIG.delivery.karachi:CONFIG.delivery.other;
const PM={cod:'Cash on Delivery',bank:'Bank Transfer',easypaisa:'Easypaisa',card:'Card Transfer'};
function upd(){if(!$('#dl'))return;$('#dl').textContent=fmt(fee());$('#gt').textContent=fmt(sum()+fee());const m=$('#o7').value;$('#pd').innerHTML=m==='cod'?'':`<p class="mu" style="margin:0;font-size:14px">${CONFIG.payment[m]}<br>Payment instructions are shown here. Your order will be submitted securely to our order system.</p>`;}
function drawCart(){const ls=lines(),f=$('#cb');
 const head=`<div class="row" style="justify-content:space-between;align-items:center"><h2>Your Cart</h2><button class="sm" data-close>Close</button></div>`;
 if(ordered){f.innerHTML=head+`<div class="order-success"><p class="d" style="font-size:30px;margin:12px 0">Thank you 💜 for ordering from TheCrazyArtist!</p><p class="mu">We truly appreciate your order. We will contact you soon to confirm the details.</p><p><b>Order number:</b> ${lastNo}</p><div class="success-details"><p><b>Name:</b> ${receipt.name}</p><p><b>Phone:</b> ${receipt.phone}</p><p><b>Address:</b> ${receipt.address}, ${receipt.city||''}</p><p><b>Payment:</b> ${receipt.payment}</p><p><b>Total:</b> ${fmt(receipt.total)}</p></div></div>`;return;}
 if(!ls.length){f.innerHTML=head+`<p class="mu">Your cart is empty. Add a product to begin.</p>`;return;}
 f.innerHTML=head+ls.map(l=>`<div class="ln"><div style="flex:1 1 180px"><b>${l.p.name}</b><div class="mu" style="font-size:13px">${fmt(l.p.price)} each</div></div><div class="q"><button data-m="${l.p.id}" aria-label="Remove one">-</button><span>${l.q}</span><button data-p="${l.p.id}" aria-label="Add one">+</button></div><b class="ac">${fmt(l.p.price*l.q)}</b></div>`).join('')+`<div class="tot" style="font-size:16px;padding-bottom:4px"><span>Subtotal (${count()} items)</span><b>${fmt(sum())}</b></div><div class="tot" style="font-size:16px;padding:4px 0"><span>Delivery</span><b id="dl"></b></div><div class="tot" style="padding-top:8px"><span>Total</span><b class="ac" id="gt"></b></div><p class="mu" style="font-size:13px;margin:0 0 14px">Delivery all over Pakistan in about ${CONFIG.delivery.time}.</p><h3 class="d" style="font-size:28px;margin:0 0 14px">Order details</h3><div class="fg"><div><label for="o1">Full name</label><input id="o1" autocomplete="name"></div><div><label for="o2">Phone / WhatsApp</label><input id="o2" type="tel" autocomplete="tel"></div><div><label for="o3">Delivery area</label><select id="o3"><option value="karachi">Karachi (Rs. ${CONFIG.delivery.karachi})</option><option value="other">Rest of Pakistan (Rs. ${CONFIG.delivery.other})</option></select></div><div><label for="o6">City</label><input id="o6" autocomplete="address-level2"></div></div><div style="margin-top:14px"><label for="o4">Full address</label><input id="o4" autocomplete="street-address"></div><div style="margin-top:14px"><label for="o5">Notes (size, name on frame, etc.)</label><textarea id="o5" rows="2"></textarea></div><div style="margin-top:14px"><label for="o7">Payment method</label><select id="o7">${Object.keys(PM).map(k=>`<option value="${k}">${PM[k]}</option>`).join('')}</select></div><div id="pd" style="margin-top:10px"></div><p class="err" id="er">${err?'Please fill in your name, phone and address.':''}</p><button class="go" id="place">Place Order</button>`;upd();}
function openCart(){$('#cm').classList.add('on');drawCart();refresh();}
function closeCart(){$('#cm').classList.remove('on');ordered=false;refresh();}
function toast(id){const p=ALL[id],t=$('#toast');t.innerHTML=`<div class="tc"><img src="images/${p.images?p.images[0]:p.id+'.jpg'}" alt="" onerror="this.remove()"><div><p class="ac" style="font-size:12px;letter-spacing:2px;margin:0">ADDED TO CART</p><b>${p.name}</b><p>${fmt(p.price)} · Cart: ${count()} items · ${fmt(sum())}</p></div><button class="sm f" data-open>View cart</button><button class="sm" data-tc>Keep shopping</button></div>`;clearTimeout(toast.t);toast.t=setTimeout(()=>t.innerHTML='',6000);}
function add(id,open){cart[id]=(cart[id]||0)+1;ordered=false;save();refresh();open?openCart():toast(id);}
let lastNo='';
function loadFb(){return new Promise((res,rej)=>{if(window.firebase&&firebase.firestore)return res();let i=0;const u=['app','firestore'],nx=()=>{if(i===u.length)return res();const s=document.createElement('script');s.src='https://www.gstatic.com/firebasejs/10.12.2/firebase-'+u[i++]+'-compat.js';s.onload=nx;s.onerror=rej;document.head.appendChild(s);};nx();});}
async function saveOrder(o){const f=CONFIG.firebase;if(!f||!f.apiKey)return;try{await loadFb();if(!firebase.apps.length)firebase.initializeApp(f);await firebase.firestore().collection('orders').add({...o,createdAt:firebase.firestore.FieldValue.serverTimestamp()});}catch(x){console.warn('Order save failed',x);}}
let receipt={};
async function place(){
 const g=i=>$('#o'+i).value.trim(),n=g(1),ph=g(2),c=g(6),a=g(4),notes=g(5),ar=area(),pm=$('#o7').value;
 if(!n||!ph||!a){err=true;$('#er').textContent='Please fill in your name, phone and full address.';return;}
 const ls=lines();if(!ls.length){$('#er').textContent='Your cart is empty.';return;}
 const subtotal=sum(),dl=fee(),total=subtotal+dl,no_='CA-'+Date.now().toString(36).toUpperCase();
 const order={orderNo:no_,name:n,phone:ph,area:ar,city:c,address:a,notes,payment:PM[pm],items:ls.map(l=>({id:l.p.id,name:l.p.name,qty:l.q,price:l.p.price})),subtotal,delivery:dl,total,status:'new',page};
 const btn=$('#place');btn.disabled=true;btn.textContent='Submitting order…';$('#er').textContent='';
 try{
   const f=CONFIG.firebase;if(!f||!f.apiKey)throw new Error('Firebase configuration is missing.');
   await loadFb();if(!firebase.apps.length)firebase.initializeApp(f);
   await firebase.firestore().collection('orders').add({...order,createdAt:firebase.firestore.FieldValue.serverTimestamp()});
   lastNo=no_;receipt={name:n,phone:ph,address:a,city:c,payment:PM[pm],total};
   cart={};save();ordered=true;err=false;drawCart();refresh();
 }catch(x){console.error('Order save failed:',x);$('#er').textContent='Order could not be submitted. Please try again or contact us. Your cart has been kept.';btn.disabled=false;btn.textContent='Place Order';}
}
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
 if(d.galleryOpen){openGallery(d.galleryOpen);return;}
 if('galleryClose' in d){$('#productModal')?.remove();return;}
if(d.gallerySrc){const main=$('#galleryMain');if(main){main.src='images/'+d.gallerySrc;main.dataset.n=d.gallerySrc.replace(/\.(jpg|jpeg|png|webp)$/i,'');main.dataset.t='0';}document.querySelectorAll('.jar-photo-thumb').forEach(x=>x.classList.toggle('active',x===t));return;}
 if(d.galleryAdd){$('#productModal')?.remove();add(d.galleryAdd,false);return;}
 if(d.add)add(d.add,false);else if(d.shop)add(d.shop,true);else if('open' in d){$('#toast').innerHTML='';openCart();}
 else if('close' in d)closeCart();else if('tc' in d)$('#toast').innerHTML='';
 else if(d.p||d.m){const id=d.p||d.m,q=(cart[id]||0)+(d.p?1:-1);if(q<=0)delete cart[id];else cart[id]=q;save();drawCart();refresh();}
 else if(t.id==='place')place();else if(t.id==='cartBtn')openCart();
 else if(t===$('#cm'))closeCart();});
$('#cm').addEventListener('click',e=>{if(e.target.id==='cm')closeCart();});
document.addEventListener('click',e=>{if(e.target.id==='productModal')e.target.remove();});
$('#cm').addEventListener('change',e=>{if(e.target.id==='o3'||e.target.id==='o7')upd();});
// ---- Islamic Jar: mood experience (Arabic aur tarjuma Quran API se)

// ---- Islamic Jar: Short Quranic Mood Verses
if($('#moods')){
 const box=$('#chit');
 let cur=-1;

 const VERSES=[
  {
   name:'Anxiety',color:'#7ED321',ref:'Surah Ar-Ra\'d 13:28',
   ar:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
   en:'Surely, in the remembrance of Allah do hearts find comfort.',
   ur:'سن لو! اللہ کے ذکر ہی سے دلوں کو اطمینان ملتا ہے۔'
  },
  {
   name:'Happy',color:'#1E90E8',ref:'Surah Ar-Rahman 55:13',
   ar:'فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ',
   en:'So which of the favors of your Lord will you both deny?',
   ur:'پس تم دونوں اپنے رب کی کون کون سی نعمتوں کو جھٹلاؤ گے؟'
  },
  {
   name:'Thankful',color:'#F2C230',ref:'Surah Ad-Duha 93:11',
   ar:'وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ',
   en:'And proclaim the blessings of your Lord.',
   ur:'اور اپنے رب کی نعمتوں کا ذکر کرو۔'
  },
  {
   name:'Sad',color:'#D81E2B',ref:'Surah Ad-Duha 93:3',
   ar:'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ',
   en:'Your Lord has not abandoned you, nor has He become displeased.',
   ur:'آپ کے رب نے نہ آپ کو چھوڑا ہے اور نہ وہ ناراض ہوا ہے۔'
  },
  {
   name:'Angry',color:'#B48CE8',ref:'Surah Al-Baqarah 2:286',
   ar:'رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ',
   en:'Our Lord, do not burden us with what we cannot bear.',
   ur:'اے ہمارے رب! ہم پر ایسا بوجھ نہ ڈال جس کی ہم میں طاقت نہیں۔'
  },
  {
   name:'Motivated',color:'#F07BB5',ref:'Surah Al-Inshirah 94:5',
   ar:'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
   en:'Indeed, with hardship comes ease.',
   ur:'بے شک ہر مشکل کے ساتھ آسانی ہے۔'
  }
 ];

 $('#moods').innerHTML=VERSES.map((m,i)=>
  `<button class="mood" data-mood="${i}">
  <i style="background:${m.color}"></i>${m.name}</button>`
 ).join('');

 function draw(){
  if(cur<0)return;
  const m=VERSES[cur];
  box.style.borderColor=m.color;
  box.innerHTML=`
   <p class="mu" style="font-size:13px;letter-spacing:3px;margin:0 0 14px">${m.name.toUpperCase()}</p>
   <p class="ar" lang="ar" dir="rtl">${m.ar}</p>
   <p style="margin:14px 0 0">${m.en}</p>
   <p class="ar ur" lang="ur" dir="rtl">${m.ur}</p>
   <p class="mu" style="font-size:14px;margin:12px 0 0">${m.ref}</p>
  `;
 }

 $('#moods').addEventListener('click',e=>{
  const b=e.target.closest('[data-mood]');
  if(!b)return;
  cur=+b.dataset.mood;

  $('#moods').querySelectorAll('.mood').forEach((x,i)=>{
   x.style.borderColor=i===cur?VERSES[i].color:'';
   x.style.background=i===cur?VERSES[i].color+'33':'none';
  });

  draw();
 });
}

refresh();
})();
