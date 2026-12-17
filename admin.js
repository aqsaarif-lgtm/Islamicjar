(function(){
const $=s=>document.querySelector(s),f=CONFIG.firebase;
if(!f||!f.apiKey){$('#ge').textContent='Firebase abhi set nahi hua. README.txt ke step follow karke data.js mein firebase details daalein.';return;}
firebase.initializeApp(f);const auth=firebase.auth(),db=firebase.firestore();
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>'Rs. '+(+n||0).toLocaleString('en-US'),ST=['new','confirmed','packed','shipped','delivered','cancelled'];
let orders=[],unsub=null;
$('#li').onclick=()=>{
  auth.signInWithEmailAndPassword(
    $('#em').value.trim(),
    $('#pw').value
  ).catch(error=>{
    $('#le').textContent = error.code + ': ' + error.message;
    console.error(error);
  });
};
$('#out').onclick=()=>auth.signOut();$('#fl').onchange=draw;
auth.onAuthStateChanged(u=>{if(unsub){unsub();unsub=null;}
 $('#login').style.display=u?'none':'block';$('#app').style.display=u?'block':'none';$('#out').style.display=u?'inline-block':'none';
 if(!u)return;$('#ge').textContent='';
 unsub=db.collection('orders').orderBy('createdAt','desc').limit(300).onSnapshot(s=>{orders=s.docs.map(d=>({id:d.id,...d.data()}));draw();},e=>{$('#ge').textContent='Orders nahi khul sake. Shayad ye email admin nahi hai: '+e.message;});});
function draw(){const fl=$('#fl').value,ls=orders.filter(o=>!fl||o.status===fl),live=orders.filter(o=>o.status!=='cancelled');
 $('#stats').innerHTML=`<div>New orders<b>${orders.filter(o=>o.status==='new').length}</b></div><div>All orders<b>${orders.length}</b></div><div>Sales (not cancelled)<b>${fmt(live.reduce((a,o)=>a+(o.total||0),0))}</b></div>`;
 $('#list').innerHTML=ls.length?ls.map(o=>{const d=o.createdAt&&o.createdAt.toDate?o.createdAt.toDate().toLocaleString():'';const ph=String(o.phone||'').replace(/\D/g,'').replace(/^0/,'92');
  return `<article class="oc ${o.status==='new'?'new':''}"><div class="row" style="justify-content:space-between;align-items:center"><h3 class="d">${esc(o.orderNo)}</h3><span class="st">${esc(o.status)}</span></div><p class="mu">${esc(d)} · ${esc(o.page)} page</p>
  <p><b>${esc(o.name)}</b> · <a class="ac" href="https://wa.me/${ph}" target="_blank" rel="noopener">${esc(o.phone)}</a></p><p>${esc(o.address)}, ${esc(o.city)} (${o.area==='karachi'?'Karachi':'Outside Karachi'})</p>
  <ul>${(o.items||[]).map(i=>`<li>${esc(i.name)} x ${esc(i.qty)} = ${fmt(i.price*i.qty)}</li>`).join('')}</ul>
  <p>Subtotal ${fmt(o.subtotal)} + Delivery ${fmt(o.delivery)} = <b class="ac">${fmt(o.total)}</b></p><p>Payment: ${esc(o.payment)}</p>${o.notes&&o.notes!=='-'?`<p>Notes: ${esc(o.notes)}</p>`:''}
  <label style="margin-top:10px" for="s${o.id}">Status</label><select id="s${o.id}" data-id="${o.id}" style="max-width:220px">${ST.map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}</select></article>`;}).join(''):'<p class="mu">Koi order nahi.</p>';
 document.querySelectorAll('#list select').forEach(s=>s.onchange=()=>db.collection('orders').doc(s.dataset.id).update({status:s.value}));}
})();
