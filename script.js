const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
// [nama, harga, kategori, sub-kategori, gambar]
const P=[
["Jus Semangka",10000,"Jus Buah","Segar & Manis","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200018/Jus_Semangka.jpg"],["Jus Melon",10000,"Jus Buah","Segar & Manis","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200017/Jus_Melon.jpg"],
["Jus Pepaya",10000,"Jus Buah","Segar & Manis","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200016/Jus_Pepaya.jpg"],["Jus Mangga",15000,"Jus Buah","Segar & Manis","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200015/Jus_Mangga.jpg"],
["Jus Nanas",10000,"Jus Buah","Segar & Manis","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200016/Jus_Nanas.jpg"],["Jus Jambu",10000,"Jus Buah","Segar & Manis","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200018/Jus_Jambu.jpg"],
["Jus Naga",10000,"Jus Buah","Segar & Manis","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200017/Jus_Naga.jpg"],["Jus Stroberi",17000,"Jus Buah","Segar & Manis","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796207452/Jus_Stroberi.jpg"],
["Jus Sunkis",10000,"Jus Buah","Asam & Citrus","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200017/Jus_Sunkis.jpg"],["Jus Belimbing",10000,"Jus Buah","Asam & Citrus","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200017/Jus_Belimbing.jpg"],
["Jus Alpukat",15000,"Jus Buah","Creamy & Rich","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200039/Jus_Alpukat.jpg"],["Jus Durian",17000,"Jus Buah","Creamy & Rich","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796207452/Jus_Durian.jpg"],
["Jus Sirsak",12000,"Jus Buah","Creamy & Rich","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200017/Jus_Sirsak.jpg"],["Jus Apel",13000,"Jus Buah","Ringan & Mild","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200017/Jus_Apel.png"],
["Jus Wortel",10000,"Jus Sayur","All","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200017/Jus_Wortel.jpg"],["Jus Tomat",10000,"Jus Sayur","All","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200017/Jus_Tomat.jpg"],["Jus Buah Bit",12000,"Jus Sayur","All","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796200016/Jus_Buah_Bit.jpg"],
["Pisang Mix Stroberi",17000,"Jus Mix","Sweet & Refreshing Mix","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796207452/Jus_Pisang_mix_Stroberi.jpg"],["Stroberi Mix Naga",17000,"Jus Mix","Sweet & Refreshing Mix","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796207457/Jus_stroberi_mix_naga.png"],
["Stroberi Mix Nanas",17000,"Jus Mix","Sweet & Refreshing Mix","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796207454/Jus_stroberi_mix_nanas.png"],["Melon Mix Stroberi",17000,"Jus Mix","Sweet & Refreshing Mix","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796207456/Jus_melon_mix_stroberi.png"],
["Naga Mix Pisang",17000,"Jus Mix","Sweet & Refreshing Mix","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796207455/Jus_naga_mix_pisang.png"],["Mangga Mix Stroberi",17000,"Jus Mix","Sweet & Refreshing Mix","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796207457/Jus_mangga_mix_stroberi.png"],
["Apel Stroberi",17000,"Jus Mix","Sweet & Refreshing Mix","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796207455/Jus_apel_mix_stroberi.png"],["Mangga Mix Jeruk",17000,"Jus Mix","Tangy & Citrus Mix","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796207455/Jus_mangga_mix_jeruk.png"],
["Apel Jeruk",17000,"Jus Mix","Tangy & Citrus Mix","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796207455/Jus_apel_mix_jeruk.png"],["Jambu Naga",17000,"Jus Mix","Light & Fresh Mix","https://res.cloudinary.com/qkxk1gwe/image/upload/v1796207458/Jus_jambu_mix_naga.png"],
["Sop Buah Original",15000,"Sop Buah","Fresh & Fruity","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/sopbuah"],["Sop Buah Jambu",17000,"Sop Buah","Fresh & Fruity","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/Gemini_Generated_Image_vlj9u1vlj9u1vlj9"],
["Sop Buah Melon",17000,"Sop Buah","Fresh & Fruity","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/Gemini_Generated_Image_w2pjv6w2pjv6w2pj"],["Sop Buah Jeruk",17000,"Sop Buah","Fresh & Fruity","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/Gemini_Generated_Image_skfzabskfzabskfz"],
["Sop Buah Naga",17000,"Sop Buah","Fresh & Fruity","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/Gemini_Generated_Image_qu76q3qu76q3qu76"],["Sop Buah Alpukat",20000,"Sop Buah","Creamy & Rich","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/Gemini_Generated_Image_stbtulstbtulstbt"],
["Sop Buah Mangga",20000,"Sop Buah","Creamy & Rich","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/Gemini_Generated_Image_c5zovgc5zovgc5zo"],["Sop Buah Durian",20000,"Sop Buah","Creamy & Rich","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/Gemini_Generated_Image_x1ns50x1ns50x1ns"],
["Es Teler",17000,"Dessert & Lainnya","Dessert Berbasis Buah","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/es_teler"],["Es Campur",15000,"Dessert & Lainnya","Dessert Berbasis Buah","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/es_campur"],
["Alpukat Kocok",15000,"Dessert & Lainnya","Dessert Berbasis Buah","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/alpukat_kocok"],["Jeruk Panas",8000,"Dessert & Lainnya","Minuman Citrus","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/Jeruk_Peras_Panas"],
["Jeruk Lemon",10000,"Dessert & Lainnya","Minuman Citrus","https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/jeruk_lemon"]
];
const img=p=>p[4].startsWith("http")?p[4]:"canva://"+p[4]+"/1";
const CATS=["Jus Buah","Jus Sayur","Jus Mix","Sop Buah","Dessert & Lainnya"];
const cart=new Map();let cat="Jus Buah",sub="All",opened="Jus Buah",unlocked=false;
const ICON={"Jus Buah":"🍊","Jus Sayur":"🥕","Jus Mix":"🍹","Sop Buah":"🍓","Dessert & Lainnya":"🍨"};
function toast(m){const e=$("#toast");clearTimeout(toast.t);clearTimeout(toast.h);e.classList.remove("out");e.hidden=true;void e.offsetWidth;e.textContent=m;e.hidden=false;
 toast.t=setTimeout(()=>{e.classList.add("out");toast.h=setTimeout(()=>{e.hidden=true},320)},2500)}
function show(v){
 if(v==="game"&&!unlocked){toast("Mini game tersedia setelah permintaan pesanan terkirim.");return}
 const apply=()=>{
  $$(".view").forEach(s=>s.hidden=s.id!==v);
  $$(".nav .pill").forEach(b=>b.classList.toggle("on",b.dataset.view===v));
  if(v==="pesanan")renderCart();if(v==="pembayaran")renderPay();
  if(v==="beranda")place(true)};
 if(document.startViewTransition&&!matchMedia("(prefers-reduced-motion:reduce)").matches){
  document.startViewTransition(()=>{apply();scrollTo({top:0,behavior:"instant"})})}
 else{apply();scrollTo({top:0,behavior:"smooth"})}
}
function goCat(c){cat=c;sub="All";opened=c;$("#q").value="";updateSide();renderMenu();show("menu")}
const subsOf=c=>[...new Set(P.filter(p=>p[2]===c).map(p=>p[3]))].filter(s=>s!=="All");
function buildSide(){
 $("#acc").replaceChildren(...CATS.map(c=>{
  const ss=subsOf(c),d=document.createElement("div");d.className="acc"+(ss.length?"":" nosub");d.dataset.c=c;
  d.innerHTML='<button type="button" aria-expanded="false"><span class="ic" aria-hidden="true">'+ICON[c]+'</span><span class="nm">'+c+'</span><span class="chev"></span></button><div class="subw"><div class="subs"><div class="sbi"></div></div></div>';
  d.querySelector("button").onclick=()=>{opened=ss.length&&cat===c&&opened===c?null:c;cat=c;sub="All";$("#q").value="";updateSide();renderMenu()};
  const w=d.querySelector(".sbi");
  ss.forEach(s=>{const x=document.createElement("button");x.type="button";x.textContent=s;x.dataset.s=s;x.onclick=()=>{sub=sub===s?"All":s;updateSide();renderMenu()};w.append(x)});
  return d}));
 updateSide()}
function updateSide(){$$(".acc").forEach(d=>{const c=d.dataset.c,o=c===opened;d.classList.toggle("on",c===cat);d.classList.toggle("open",o);
 d.querySelector("button").setAttribute("aria-expanded",o);d.querySelectorAll(".sbi button").forEach(x=>x.classList.toggle("on",c===cat&&x.dataset.s===sub))})}
function renderMenu(){
 const q=$("#q").value.trim(),ss=subsOf(cat);
 $("#mtitle").textContent=q?"Hasil pencarian":cat;
 $("#chips").replaceChildren(...(q||!ss.length?[]:["All",...ss]).map(s=>{const b=document.createElement("button");b.type="button";b.textContent=s;b.className=sub===s?"on":"";b.onclick=()=>{sub=s;updateSide();renderMenu()};return b}));
 renderGrid()}
function renderGrid(){
 const q=$("#q").value.trim().toLowerCase(),g=document.createElement("div");g.className="grid";let n=0;
 P.forEach((p,i)=>{
  if(q?!p[0].toLowerCase().includes(q):(p[2]!==cat||(sub!=="All"&&p[3]!==sub)))return;
  const a=document.createElement("article");a.className="prod";a.style.setProperty("--i",Math.min(n++,12));
  a.innerHTML='<img loading="lazy" src="'+img(p)+'" alt="Ilustrasi '+p[0].toLowerCase()+'"><div class="pt"><h3>'+p[0]+'</h3><small class="pc">'+p[2]+(p[3]!=="All"?" · "+p[3]:"")+'</small><p>'+money(p[1]).replace("Rp","Rp ")+'</p></div>';
  const b=document.createElement("button");b.className="add";b.textContent="+";b.setAttribute("aria-label","Tambah "+p[0]+" ke keranjang");
  b.onclick=()=>{fly(a.querySelector("img"));setQty(i,(cart.get(i)||0)+1,true);toast(p[0]+" ditambahkan ke keranjang.")};a.append(b);g.append(a)});
 if(!g.children.length){g.textContent="Menu tidak ditemukan."}
 $("#pgrid").replaceChildren(g)}
function setQty(i,n,late){n>0?cart.set(i,Math.min(n,99)):cart.delete(i);const cc=$("#cc");cc.textContent=[...cart.values()].reduce((a,b)=>a+b,0);cc.classList.remove("bump");void cc.offsetWidth;
 cc.style.animationDelay=late&&!matchMedia("(prefers-reduced-motion:reduce)").matches?".6s":"0s";if(n>0)cc.classList.add("bump");renderCart();renderPay()}
const sub$=()=>[...cart].reduce((s,[i,q])=>s+P[i][1]*q,0);
const dm=()=>document.querySelector('input[name=delivery]:checked').value;
const fee=()=>dm()==="Diantar langsung dari Jus Ikin"?5000:0;
const rows=new Map(),RM=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function dropRow(d){d.style.maxHeight=d.offsetHeight+"px";void d.offsetWidth;d.classList.add("out");setTimeout(()=>d.remove(),520)}
function tween(el,to){
 const from=el._v??0;el._v=to;cancelAnimationFrame(el._r);
 if(from===to||RM()){el.textContent=money(to);return}
 const t0=performance.now(),d=450,f=t=>{const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=money(Math.round(from+(to-from)*e));if(k<1)el._r=requestAnimationFrame(f)};
 el._r=requestAnimationFrame(f)}
function renderCart(){
 const r=$("#cart-items");$("#empty").hidden=cart.size>0;
 for(const [i,d] of rows)if(!cart.has(i)){rows.delete(i);dropRow(d)}
 for(const [i,q] of cart){
  let d=rows.get(i);
  if(!d){d=document.createElement("div");d.className="crow";
   d.innerHTML='<div><img src="'+img(P[i])+'" alt=""><b>'+P[i][0]+'</b><div class="muted">'+money(P[i][1])+' · Subtotal <span class="cs"></span></div></div>';
   const c=document.createElement("div");c.className="qty";const m=document.createElement("button"),p=document.createElement("button"),n=document.createElement("b");n.className="qn";
   m.textContent="−";p.textContent="+";m.setAttribute("aria-label","Kurangi "+P[i][0]);p.setAttribute("aria-label","Tambah "+P[i][0]);
   m.onclick=()=>setQty(i,(cart.get(i)||0)-1);p.onclick=()=>setQty(i,(cart.get(i)||0)+1);
   c.append(m,n,p);d.append(c);rows.set(i,d);r.append(d)}
  const n=d.querySelector(".qn"),txt=String(q);
  d.querySelector(".cs").textContent=money(P[i][1]*q);
  if(n.textContent!==txt){const had=n.textContent!=="";n.textContent=txt;
   if(had&&!RM())n.animate([{transform:"scale(1.5)"},{transform:"none"}],{duration:350,easing:"cubic-bezier(.16,1,.3,1)"})}}
 tween($("#sub"),sub$());tween($("#fee"),fee());tween($("#tot"),sub$()+fee());
 $("#dnote").textContent={"Dine in":"Nikmati pesanan Anda langsung di kedai. Tanpa ongkir.","Take away":"Ambil pesanan di kedai. Hubungi kedai untuk lokasi pengambilan.","Diantar langsung dari Jus Ikin":"Delivery diantar langsung dari Jus Ikin dengan ongkir Rp5.000."}[dm()];
}
function renderPay(){
 const r=$("#sitems");r.replaceChildren();
 for(const [i,q] of cart){const p=document.createElement("p");p.style.cssText="display:flex;justify-content:space-between;gap:10px;margin:6px 0";p.innerHTML="<span>"+q+" × "+P[i][0]+"</span><b>"+money(q*P[i][1])+"</b>";r.append(p)}
 if(!cart.size)r.textContent="Belum ada produk dalam pesanan.";
 tween($("#stot"),sub$()+fee());
}
function showErr(id,m){const e=$(id);e.textContent=m;e.hidden=false}
// Favorit carousel: loop tanpa putus, ikut jari saat digeser, autoplay pelan
const FAV=[3,10,8,7,11,0],N=FAV.length;let fi=N,busy=false,auto;
const stopAuto=()=>clearInterval(auto);
function startAuto(){stopAuto();if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;auto=setInterval(()=>{if($("#beranda").hidden||document.hidden)return;go(1)},4200)}
function place(now){const t=$("#ftrack");if(!t.children.length)return;t.style.transition=now?"none":"";t.style.transform="translateX(-"+t.children[fi].offsetLeft+"px)";if(now){void t.offsetWidth;t.style.transition=""}}
function settle(){busy=false;if(fi>=2*N||fi<N){fi=(fi%N+N)%N+N;place(true)}}
function go(d){if(d===0){place();return}if(busy)return;fi+=d;busy=true;place();clearTimeout(go.f);go.f=setTimeout(settle,900)}
function buildFav(){
 const t=$("#ftrack");
 t.replaceChildren(...[0,1,2].flatMap(()=>FAV.map(i=>{const p=P[i],d=document.createElement("div");d.className="fcard";
  d.innerHTML='<div class="fimg"><span class="bs">BEST SELLER</span><img loading="lazy" draggable="false" src="'+img(p)+'" alt="'+p[0]+'"></div><b>'+p[0]+'</b><span>'+money(p[1]).replace("Rp","Rp ")+'</span>';return d})));
 $("#fprev").onclick=()=>{go(-1);startAuto()};$("#fnext").onclick=()=>{go(1);startAuto()};
 const vp=$("#fvp");let x0=null,dx=0,base=0;
 vp.addEventListener("pointerdown",e=>{if(busy)return;x0=e.clientX;dx=0;base=t.children[fi].offsetLeft;t.style.transition="none";stopAuto();vp.setPointerCapture(e.pointerId)});
 vp.addEventListener("pointermove",e=>{if(x0===null)return;dx=e.clientX-x0;t.style.transform="translateX("+(-base+dx)+"px)"});
 const end=e=>{if(x0===null)return;const step=t.children[1].offsetLeft-t.children[0].offsetLeft;let n=Math.round(-dx/step);if(!n&&Math.abs(dx)>30)n=dx<0?1:-1;x0=null;t.style.transition="";go(Math.max(-2,Math.min(2,n)));if(e.pointerType==="touch")startAuto()};
 vp.addEventListener("pointerup",end);vp.addEventListener("pointercancel",end);
 t.addEventListener("transitionend",e=>{if(e.target===t&&e.propertyName==="transform")settle()});
 vp.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")stopAuto()});vp.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")startAuto()});
 addEventListener("resize",()=>place(true));
 place(true);startAuto()}
// Game
let sc=0,sec=30,lv=3,run=false,gt,ft,sw;
function loseLife(){if(!run)return;$("#lives").textContent=--lv;if(lv<=0)endGame()}
function spawn(){const L=$("#fl"),f=document.createElement("button"),bomb=Math.random()<.18;
 const cols=["#ed4f43","#f5a623","#e52f4d","#8fca4f","#f4c62f","#e63f75"];
 f.className="fruit";f.dataset.bomb=bomb?1:"";f.textContent=bomb?"💣":"";f.style.background=bomb?"#333":cols[Math.floor(Math.random()*cols.length)];
 f.setAttribute("aria-label",bomb?"Bom":"Buah");f.style.left=Math.random()*Math.max(1,L.clientWidth-70)+"px";let y=L.clientHeight;f.style.top="0";f.style.willChange="transform";f.style.transform="translate3d(0,"+y+"px,0)";
 f.onclick=()=>slice(f);L.append(f);
 const spd=120+Math.random()*40,spin=(Math.random()-.5)*160;let last=performance.now(),ang=0;
 const step=t=>{if(!f.isConnected)return;const dt=Math.max(0,Math.min(50,t-last));last=t;y-=spd*dt/1000;ang+=spin*dt/1000;
  f.style.transform="translate3d(0,"+y+"px,0) rotate("+ang+"deg)";
  if(y<-80){f.remove();if(!bomb)loseLife();return}
  f.t=requestAnimationFrame(step)};
 f.t=requestAnimationFrame(step)}
function slice(f){if(!run||!f.isConnected)return;cancelAnimationFrame(f.t);
 if(f.dataset.bomb){f.remove();loseLife();toast("Bom terkena! Nyawa berkurang.");return}
 const L=$("#fl").getBoundingClientRect(),r=f.getBoundingClientRect();
 for(let i=0;i<8;i++){const d=document.createElement("i");d.className="sp";d.style.left=r.left-L.left+26+"px";d.style.top=r.top-L.top+26+"px";d.style.setProperty("--dx",Math.cos(i)*46+"px");d.style.setProperty("--dy",Math.sin(i)*46+"px");$("#fl").append(d);setTimeout(()=>d.remove(),420)}
 f.remove();$("#score").textContent=++sc}
function endGame(){run=false;clearInterval(gt);clearInterval(ft);$("#fl").replaceChildren();$("#gm").hidden=false;$("#gm").textContent="Permainan selesai! Skor akhir: "+sc+".";$("#sg").hidden=true;$("#rg").hidden=false}
function startGame(){clearInterval(gt);clearInterval(ft);$("#fl").replaceChildren();sc=0;sec=30;lv=3;run=true;
 $("#score").textContent=0;$("#timer").textContent=30;$("#lives").textContent=3;$("#gm").hidden=true;$("#sg").hidden=true;$("#rg").hidden=true;
 ft=setInterval(spawn,650);spawn();gt=setInterval(()=>{$("#timer").textContent=--sec;if(sec<=0)endGame()},1000)}

// Efek tambahan: fly-to-cart, progress scroll, parallax, scroll reveal
function fly(im){
 if(!im||RM())return;
 const f=im.getBoundingClientRect(),t=$("#cc").getBoundingClientRect();if(!f.width||!t.width)return;
 const g=new Image();g.src=im.currentSrc||im.src;g.className="fly";
 g.style.cssText="left:"+f.left+"px;top:"+f.top+"px;width:"+f.width+"px;height:"+f.height+"px";document.body.append(g);
 const dx=t.left+t.width/2-(f.left+f.width/2),dy=t.top+t.height/2-(f.top+f.height/2);
 g.animate([{transform:"translate(0,0) scale(1)",opacity:1},
  {transform:"translate("+dx*.45+"px,"+(dy*.45-40)+"px) scale(.6)",opacity:1,offset:.5},
  {transform:"translate("+dx+"px,"+dy+"px) scale(.1)",opacity:.3}],{duration:800,easing:"cubic-bezier(.45,0,.55,1)"}).onfinish=()=>g.remove()}
function fx(){
 const bar=document.createElement("div");bar.id="sp";document.body.append(bar);
 const hero=$(".hero"),nav=$(".nav"),brand=$(".brand");let tick=false;
 const upd=()=>{tick=false;const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  bar.style.setProperty("--p",max>0?Math.min(1,y/max):0);
  nav.classList.toggle("stuck",y>brand.offsetHeight);
  if(!$("#beranda").hidden)hero.style.setProperty("--sy",Math.min(y,900)/500)};
 addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
 addEventListener("resize",upd);upd()}
function reveal(){
 if(!("IntersectionObserver" in window)||RM())return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  const el=e.target;el.classList.add("in");
  setTimeout(()=>{el.classList.remove("rv","in");el.style.removeProperty("--d")},1200+(parseFloat(el.style.getPropertyValue("--d"))||0))}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
 [[".cats>h2,.cats>.q",80],[".catrow .cat",110],[".favwrap .fav",0],[".info>div",110],[".story .glass",0],["footer>div",120]].forEach(([sel,step])=>
  $$(sel).forEach((el,i)=>{el.classList.add("rv");el.style.setProperty("--d",i*step+"ms");io.observe(el)}))}

((run)=>{document.readyState==="loading"?document.addEventListener("DOMContentLoaded",run):run()})(()=>{
 $$("[data-view]").forEach(b=>b.onclick=()=>b.dataset.view==="menu"?goCat(cat):show(b.dataset.view));
 $$("[data-go]").forEach(b=>b.onclick=()=>b.dataset.go==="menu"?goCat("Jus Buah"):show(b.dataset.go));
 $$(".cat").forEach(b=>b.onclick=()=>goCat(b.dataset.cat));
 $("#story").style.backgroundImage="url('https://res.cloudinary.com/eejc9plz/image/upload/f_auto,q_auto/gerobak_jus_ikin')";
 $("#q").oninput=renderGrid;
 $$("input[name=delivery]").forEach(i=>i.onchange=()=>{renderCart();renderPay()});
 $$("input[name=payment]").forEach(i=>i.onchange=()=>{
  $("#paygrid").classList.toggle("qris",i.value==="QRIS");
  $("#bank").hidden=i.value!=="Transfer rekening";
  if(i.value!=="Transfer rekening")$$("input[name=bank_account]").forEach(b=>b.checked=false)});
 $("#gocheck").onclick=()=>{if(!cart.size){showErr("#cerr","Tambahkan setidaknya satu produk sebelum melanjutkan.");return}$("#cerr").hidden=true;show("pembayaran")};
 $("#payform").addEventListener("submit",async e=>{
  e.preventDefault();$("#perr").hidden=true;
  if(!cart.size){showErr("#perr","Keranjang kosong. Pilih produk terlebih dahulu.");return}
  const name=$("#nm").value.trim(),phone=$("#ph").value.replace(/[\s-]/g,""),pay=document.querySelector("input[name=payment]:checked").value;
  if(name.length<2){showErr("#perr","Masukkan nama pemesan minimal 2 karakter.");$("#nm").focus();return}
  if(!/^(\+?62|0)8\d{7,12}$/.test(phone)){showErr("#perr","Masukkan nomor telepon Indonesia yang valid.");$("#ph").focus();return}
  if(pay==="Transfer rekening"&&!document.querySelector("input[name=bank_account]:checked")){showErr("#perr","Pilih salah satu rekening demo untuk melanjutkan.");return}
  const btn=e.submitter;btn.disabled=true;
  try{
   const res=await fetch("https://script.google.com/macros/s/AKfycbwWdSMaZ_5YBSESS1c0NZrZW0CxTwqrorIEYQFkxTyUjwgJ4khtYX44126pKajfwog5/exec",{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},
    body:JSON.stringify({customer_name:name,customer_phone:phone,items:[...cart].map(([i,q])=>({product_name:P[i][0],quantity:q,unit_price:P[i][1]})),payment_method:pay,
     bank_account:document.querySelector("input[name=bank_account]:checked")?.value||"",delivery_method:dm(),delivery_fee:fee(),notes:$("#notes").value.trim()})});
   if(!res.ok)throw new Error("HTTP request gagal.");
   const txt=await res.text();if(!txt.trim())throw new Error("Respons server kosong.");
   let r;try{r=JSON.parse(txt)}catch{throw new Error("Respons server bukan JSON yang valid.")}
   if(r.success!==true){showErr("#perr",r.message||"Pesanan gagal disimpan. Silakan coba lagi.");return}
   const m=String(r.order_id??"").trim().match(/^(?:IKI-)?(\d+)$/i);
   if(!m){showErr("#perr","Nomor pesanan tidak tersedia dari sistem. Silakan coba lagi.");return}
   unlocked=true;$("#onum").textContent="Nomor pesanan: IKI-"+m[1];$("#paygrid").hidden=true;$("#conf").hidden=false;cart.clear();setQty(-1,0);
  }catch(err){showErr("#perr",err.message||"Pesanan gagal dikirim. Silakan coba lagi nanti.")}
  finally{btn.disabled=false}});
 const gf=$("#gf");
 gf.addEventListener("pointerdown",e=>{sw={x:e.clientX,y:e.clientY}});
 gf.addEventListener("pointerup",e=>{if(!sw)return;const x1=Math.min(sw.x,e.clientX),x2=Math.max(sw.x,e.clientX),y1=Math.min(sw.y,e.clientY),y2=Math.max(sw.y,e.clientY);
  $$("#fl .fruit").forEach(f=>{const r=f.getBoundingClientRect();if(r.right>=x1&&r.left<=x2&&r.bottom>=y1&&r.top<=y2)slice(f)});sw=null});
 $("#sg").onclick=startGame;$("#rg").onclick=startGame;
 const setNav=()=>document.documentElement.style.setProperty("--nav",$(".nav").offsetHeight+"px");setNav();addEventListener("resize",setNav);
 buildSide();buildFav();renderMenu();renderCart();renderPay();fx();reveal();
});
