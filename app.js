const $=s=>document.querySelector(s),app=$('#app');
const G=id=>P.find(x=>x.id==id);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>n.toLocaleString('fr-FR').replace(/\u202f/g,' ')+' DA';
let cart={};try{cart=JSON.parse(localStorage.getItem('isoCart2')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('isoCart2',JSON.stringify(cart))}catch(e){}$('#cn').textContent=Object.values(cart).reduce((a,b)=>a+b,0)};
function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(t._t);t._t=setTimeout(()=>t.style.display='none',2200)}
function add(id,q=1){cart[id]=(cart[id]||0)+q;save();toast('Ajouté au panier : '+(G(id).nr||G(id).n))}
const img=(p,eager)=>p.img?`<img src="${p.img}" alt="${p.n}"${eager?'':' loading="lazy" decoding="async"'}>`:`<img class="pl" src="/assets/logo.png" alt="">`;
const price=p=>p.p!=null?`<div class="pr">${fmt(p.p)}</div>`:`<div class="pr q">Prix sur demande</div>`;
const avail=p=>`<div class="av${p.st?' in':''}">${p.st?'En stock':'Sur commande'}</div>`;
const avl=p=>`<div class="av2${p.st?' in':''}"><b>Disponibilité :</b> ${p.st?'En stock – Expédition 69 wilayas / Retrait magasin':'Sur commande – approvisionnement rapide, expédition 69 wilayas'}</div>`;
const tech=p=>{const L=[];const sp=(p.specs||'').split('\n').map(x=>x.trim()).filter(Boolean);if(p.volt&&!sp.some(x=>/^tension/i.test(x)))L.push('Tension : '+esc(p.volt));sp.forEach(x=>L.push(esc(x)));return L.length?`<div class="tc"><b>Caractéristiques techniques</b><ul>${L.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''};
const WA='213549512988';
const waUrl=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const hasV=(v,k)=>{const L=(v||'').split(',').map(x=>x.trim().toLowerCase());return k.split('/').some(x=>L.includes(x.trim().toLowerCase()))};
const fmatch=p=>{const F=new URLSearchParams(location.search),m=F.get('mm'),g=F.get('mg'),t=F.get('tv'),s=F.get('st');return(!m||hasV(p.eb,m))&&(!g||hasV(p.gb,g))&&(!t||hasV(p.volt,t))&&(s!=='1'||p.st)&&(s!=='0'||!p.st)};
function fl(k,v){const u=new URL(location.href);v?u.searchParams.set(k,v):u.searchParams.delete(k);go(u.pathname+u.search)}
const MM=['Perkins','Cummins','Caterpillar','Volvo Penta','Deutz','Baudouin / Weichai','Doosan','Ricardo','Lister Petter','Kohler','John Deere'],MG=['SDMO','Caterpillar','Himoinsa','FG Wilson','Pramac','Olympian','Aksa','Kipor'],TV=['12V DC','24V DC','220V-380V AC'];
const card=p=>`<div class="card">${p.t?`<span class="bd ${p.t=='Populaire'?'pop':''}">${p.t}</span>`:''}<a class="ph" href="${pUrl(p.id,p.nr||p.n)}">${img(p)}</a><div class="cb"><small>${C[p.c][0]} · Réf. ${p.ref}</small><h3><a href="${pUrl(p.id,p.nr||p.n)}">${p.n}</a></h3>${price(p)}${avail(p)}<button class="btn dk" onclick="add(${p.id})">Ajouter au panier</button></div></div>`;
const menu=()=>{$('#menu').innerHTML='<li><a href="/groupes-electrogenes">Groupes électrogènes</a></li><li><a href="/nos-services">Nos services</a></li><li><a href="/boutique">Tout le catalogue</a></li>'+C.map((c,i)=>`<li class="hs"><a href="${catUrl(i)}">${c[0]}</a><div class="dd"><a class="mo" href="${catUrl(i)}">Voir toute la catégorie</a>${c[1].map((s,j)=>`<a href="${catUrl(i,j)}">${s}</a>`).join('')}</div></li>`).join('')};
const BR=[['schneider-electric','Schneider Electric'],['abb','ABB'],['perkins','Perkins'],['socomec','Socomec'],['deutz','Deutz'],['volvo-penta','Volvo Penta'],['cummins','Cummins'],['aksa','Aksa'],['iveco','Iveco'],['comap','ComAp'],['dse','DSE'],['john-deere','John Deere'],['doosan','Doosan'],['kipor','Kipor'],['mebay','Mebay'],['smartgen','SmartGen'],['baudouin','Baudouin'],['ricardo','Ricardo'],['stamford','Stamford'],['leroy-somer','Leroy-Somer'],['siemens','Siemens'],['omron','Omron']];
/* Aucun résultat : message de contact visible + 8 produits proches */
function notFound(q,c){
 const nz=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const ws=nz(q).split(/[^a-z0-9]+/).filter(w=>w.length>=3);
 const sc=p=>{const t=nz((p.nr||p.n)+' '+(p.refr||p.ref)+' '+(p.brand||'')+' '+(p.oem||'')+' '+C[p.c][0]+' '+C[p.c][1][p.s]);let n=0;ws.forEach(w=>{if(t.includes(w))n+=2;else if(w.length>=5&&t.includes(w.slice(0,4)))n+=1});if(c!=null&&p.c==c)n+=1;return n};
 const pick=[...P].sort((x,y)=>(sc(y)-sc(x))||((y.pop|0)-(x.pop|0))||((y.nw|0)-(x.nw|0))).slice(0,8);
 return `<div class="empty nf"><h2>Aucun produit trouvé${q?' pour « '+esc(q)+' »':''}</h2><p>Pas de panique : nous pouvons chercher cette référence pour vous. Contactez-nous, nous vous répondons rapidement.</p><div class="nfb"><a class="btn" href="/devis">Demander un devis</a><a class="btn dk" href="tel:+213549512988">Appeler ${SHOP.phone}</a><a class="btn ol-d" href="mailto:${SHOP.mail}">Écrire un e-mail</a></div></div>${pick.length?`<div class="sec"><div class="sh"><h2>Produits qui pourraient vous intéresser</h2></div><div class="grid">${pick.map(card).join('')}</div></div>`:''}`}
/* Diaporama du hero : vidéo puis 4 images, toutes les 5 s */
let heroT;
function heroGo(n){const f=document.querySelector('.hf');if(!f)return;[f.children,document.querySelector('.hdots').children].forEach(l=>[...l].forEach((e,i)=>e.classList.toggle('on',i==n)));heroTimer()}
function heroTimer(){clearInterval(heroT);heroT=setInterval(()=>{const f=document.querySelector('.hf');if(!f||document.hidden)return;heroGo(([...f.children].findIndex(e=>e.classList.contains('on'))+1)%f.children.length)},5000)}
heroTimer();
const R={
services:servicesBody,
ge:geBody,
home(){const nw=P.filter(p=>p.nw),pp=P.filter(p=>p.pop&&!p.nw);
return `<div class="hero"><div class="w hg"><div><small>ISO POWER – Industrial Solutions</small><h1>Groupe électrogène en Algérie, pièces de rechange et maintenance industrielle</h1><p>Pièces de rechange pour groupes électrogènes, filtration, régulation AVR, modules de commande, démarrage et capteurs, livrés partout en Algérie.</p><div class="hb"><a class="btn ol" href="/nos-services">Nos services</a><a class="btn" href="/boutique">Explorer le catalogue</a><a class="btn ol" href="/devis">Demander un devis</a></div></div><div class="hm"><div class="hf"><video class="sl on" autoplay muted loop playsinline poster="/assets/poster-blue.jpg"><source src="/assets/intro-blue.mp4" type="video/mp4"></video><img class="sl fit" src="/assets/hero-parts.jpg" alt="Pièces de rechange pour groupes électrogènes"><img class="sl" src="/assets/hero-slide-1.jpg" alt="Technicien en maintenance sur un groupe électrogène"><img class="sl" src="/assets/hero-slide-3.jpg" alt="Banc d’automatisme industriel"><img class="sl" src="/assets/hero-slide-4.jpg" alt="Armoire électrique de distribution"></div><div class="hdots"><button type="button" aria-label="Diapositive 1" class="on" onclick="heroGo(0)"></button><button type="button" aria-label="Diapositive 2" onclick="heroGo(1)"></button><button type="button" aria-label="Diapositive 3" onclick="heroGo(2)"></button><button type="button" aria-label="Diapositive 4" onclick="heroGo(3)"></button><button type="button" aria-label="Diapositive 5" onclick="heroGo(4)"></button></div></div></div></div>
<div class="bs"><div class="w"><p>Marques que nous distribuons</p></div><div class="bt"><div class="bm">${BR.map(b=>`<img src="/assets/brands/${b[0]}.png" alt="${b[1]}" decoding="async">`).join('')}${BR.map(b=>`<img src="/assets/brands/${b[0]}.png" alt="" aria-hidden="true" decoding="async">`).join('')}</div></div></div>
<div class="w"><div class="sec"><div class="sh"><h2>Nos catégories</h2><a href="/boutique">Tout le catalogue</a></div><div class="cats">${C.map((c,i)=>`<a class="cc" href="${catUrl(i)}"><span class="cci" style="--bg:url(/assets/cats/cat-${c[2]}-photo.jpg)"></span><h3><i>${String(i+1).padStart(2,'0')}</i>${c[0]}</h3><p>${c[1].join(', ')}</p></a>`).join('')}</div></div>
<div class="sec"><div class="pcs"><div class="pcl"><small>Qualité et disponibilité immédiate</small><h2>Pièces de rechange pour groupes électrogènes</h2><p>Pièces d’origine et d’équivalence certifiée : filtration, régulation AVR, modules de commande, démarrage et capteurs, pour toutes les grandes marques.</p><ul class="pcm"><li>Perkins</li><li>Cummins</li><li>Caterpillar</li><li>Baudouin</li><li>DSE</li><li>Stamford</li><li>Leroy-Somer</li></ul><a class="btn" href="/boutique">Explorer le catalogue</a></div><div class="pcr"><h3>Besoin d’une référence spécifique ?</h3><p>Envoyez-nous la photo de la plaque signalétique ou de la pièce, nos techniciens l’identifient pour vous.</p><a class="btn wa" target="_blank" rel="noopener" href="${waUrl('Bonjour, voici la photo de la plaque signalétique / de la pièce à identifier :')}">Envoyer une photo sur WhatsApp</a></div></div></div>
<div class="sec"><div class="sh"><h2>Nouveautés</h2><a href="/boutique">Voir tout</a></div><div class="grid">${nw.map(card).join('')}</div></div>
<div class="sec"><div class="sh"><h2>Produits populaires</h2><a href="/boutique">Voir tout</a></div><div class="grid">${pp.map(card).join('')}</div></div>
<div class="sec cta2w"><div class="cta"><div><h2>Une référence à sourcer ou une offre volume ?</h2><p>Envoyez-nous votre liste, nous vous répondons rapidement.</p></div><a class="btn" href="/devis">Demander un devis</a></div></div>
${homeSeoText()}
<div class="sec"><div class="ab"><div><div class="sh"><h2>À propos d’ISO POWER</h2></div><p>Forte de son expertise dans l'énergie, ISO POWER est le partenaire de référence pour la vente, l'installation et la maintenance de groupes électrogènes et d'équipements industriels.</p><p>Nous accompagnons les industries, les établissements de santé, les centres de données et les commerces pour garantir une continuité de service absolue.</p><a class="btn dk" href="/devis">Nous contacter</a></div><video controls muted loop playsinline preload="auto" poster="/assets/poster-white.jpg"><source src="/assets/intro-white.mp4" type="video/mp4"></video></div></div></div>`},
shop(a,b,q){let c=a!==undefined&&a!==''?+a:null,s=b!==undefined?+b:null,L=P.filter(p=>(c==null||p.c==c)&&(s==null||p.s==s)&&(!q||(p.n+' '+p.ref+' '+(p.oem||'')+' '+(p.brand||'')+' '+(p.compat||'')+' '+(p.eb||'')+' '+(p.gb||'')).toLowerCase().includes(q.toLowerCase()))&&fmatch(p));
const sort=$('#so')?$('#so').value:'';if(sort=='az')L=[...L].sort((x,y)=>x.n.localeCompare(y.n));
const title=q?`Résultats pour « ${q} »`:c==null?'Tout le catalogue':s==null?C[c][0]:C[c][1][s];
const F=new URLSearchParams(location.search),sel=(k,lab,list)=>`<label>${lab}<select onchange="fl('${k}',this.value)"><option value="">Tous</option>${list.map(o=>`<option${F.get(k)==o?' selected':''}>${o}</option>`).join('')}</select></label>`,
fbox=`<div class="side fl"><h4>Filtrer les pièces</h4><div class="fb">${sel('mm','Marque de moteur',MM)}${sel('mg','Marque de groupe',MG)}${sel('tv','Tension',TV)}<label>Disponibilité<select onchange="fl('st',this.value)"><option value="">Toutes</option><option value="1"${F.get('st')=='1'?' selected':''}>En stock (livraison immédiate)</option><option value="0"${F.get('st')=='0'?' selected':''}>Sur commande</option></select></label>${['mm','mg','tv','st'].some(k=>F.get(k))?`<a class="rz" href="${location.pathname}">Réinitialiser les filtres</a>`:''}</div></div>`;
const catm=`<div class="side fl cm"><h4>Catégories</h4><div class="fb"><label>Catégorie<select onchange="go(this.value)"><option value="/boutique"${c==null?' selected':''}>Tout le catalogue</option>${C.map((x,i)=>`<optgroup label="${x[0]}"><option value="${catUrl(i)}"${c==i&&s==null?' selected':''}>${x[0]} (toutes)</option>${x[1].map((y,j)=>`<option value="${catUrl(i,j)}"${c==i&&s==j?' selected':''}>${y}</option>`).join('')}</optgroup>`).join('')}</select></label></div></div>`;
const side=`<div class="sd"><div class="side"><h4>Catégories</h4><a href="/boutique" class="${c==null?'on':''}">Tout le catalogue</a>${C.map((x,i)=>`<a href="${catUrl(i)}" class="${c==i&&s==null?'on':''}">${x[0]}</a>`+(c==i?x[1].map((y,j)=>`<a class="sub ${s==j?'on':''}" href="${catUrl(i,j)}">${y}</a>`).join(''):'')).join('')}</div>${catm}${fbox}</div>`;
return `<div class="w"><div class="bc"><a href="/">Accueil</a> / <a href="/boutique">Boutique</a>${c!=null?' / <a href="'+catUrl(c)+'">'+C[c][0]+'</a>':''}${s!=null?' / '+C[c][1][s]:''}</div><div class="shop">${side}<div><div class="top2"><h1>${title} <small style="font-size:14px;color:var(--mut);font-weight:400">(${L.length})</small></h1><select id="so" onchange="route()"><option value="">Trier : par défaut</option><option value="az"${sort=='az'?' selected':''}>Nom A–Z</option></select></div>${c!=null?`<p class="meta" style="margin:0 0 14px">${catIntro(c,s)}</p>`:''}${L.length?`<div class="grid sg">${L.map(card).join('')}</div>`:notFound(q,c)}</div></div></div>`},
p(id){const p=G(id);if(!p)return R.shop();let n=1;window.qd=d=>{n=Math.max(1,n+d);$('#qn').textContent=n};window.qa=()=>add(id,n);
return `<div class="w"><div class="bc"><a href="/">Accueil</a> / <a href="${catUrl(p.c)}">${C[p.c][0]}</a> / <a href="${catUrl(p.c,p.s)}">${C[p.c][1][p.s]}</a></div><div class="pd"><div class="ph">${img(p,1)}</div><div><span class="meta">${C[p.c][1][p.s]}</span><h1>${p.n}</h1><div class="meta">Réf. ISO POWER : <b>${p.ref}</b></div>${p.oem?`<div class="meta">Références OEM / Équivalences : <b>${p.oem}</b></div>`:''}${p.compat?`<div class="meta">Compatibilité moteurs : <b>${p.compat}</b></div>`:''}${p.brand?`<div class="meta">Marque : <b>${p.brand}</b></div>`:''}<div style="margin:14px 0">${price(p)}</div>${tech(p)}<p class="meta">${p.desc?p.desc.replace(/\n/g,'<br>'):'Produit professionnel pour applications industrielles. Contactez-nous pour la fiche technique, la disponibilité et les conditions de livraison.'}</p>${avl(p)}<div class="row"><div class="qty"><button onclick="qd(-1)">−</button><span id="qn">1</span><button onclick="qd(1)">+</button></div><button class="btn dk" onclick="qa()">Ajouter au panier</button><a class="btn" href="/devis?produit=${p.id}">Demander un devis</a><a class="btn wa" target="_blank" rel="noopener" href="${waUrl('Bonjour, je souhaite commander : '+(p.nr||p.n)+' (Réf. '+(p.refr||p.ref)+') '+location.href)}">Commander via WhatsApp</a></div><div class="meta">Paiement à la livraison · Livraison partout en Algérie</div></div></div><div class="sec"><div class="sh"><h2>Produits similaires</h2></div><div class="grid">${P.filter(x=>x.c==p.c&&x.id!=p.id).slice(0,4).map(card).join('')}</div></div></div>`},
cart(){const ids=Object.keys(cart);if(!ids.length)return `<div class="w"><div class="sec"><div class="empty">Votre panier est vide.<br><br><a class="btn dk" href="/boutique">Parcourir le catalogue</a></div></div></div>`;
let tot=0,unk=false;const rows=ids.map(i=>{const p=G(i),q=cart[i];if(p.p!=null)tot+=p.p*q;else unk=true;return `<div class="ln"><a class="ph" href="${pUrl(p.id,p.nr||p.n)}">${img(p)}</a><div><a href="${pUrl(p.id,p.nr||p.n)}"><b>${p.n}</b></a><div class="meta">Réf. ${p.ref}</div><button class="rm" onclick="del(${i})">Retirer</button></div><div class="qty"><button onclick="chg(${i},-1)">−</button><span>${q}</span><button onclick="chg(${i},1)">+</button></div><div class="pr ${p.p==null?'q':''}">${p.p!=null?fmt(p.p*q):'Sur demande'}</div></div>`}).join('');
return `<div class="w"><div class="sec"><div class="sh"><h2>Mon panier</h2></div><div class="two"><div class="tbl">${rows}</div><div class="box"><h3>Récapitulatif</h3><p>Articles : <b>${Object.values(cart).reduce((a,b)=>a+b,0)}</b></p>${tot?`<p>Sous-total : <b>${fmt(tot)}</b></p>`:''}${unk?'<p class="meta">Les prix sur demande seront confirmés par notre équipe avant livraison.</p>':''}<p class="meta">Paiement à la livraison.</p><a class="btn dk" style="width:100%" href="/commande">Passer la commande</a></div></div></div></div>`},
checkout(){if(!Object.keys(cart).length)return R.cart();
return `<div class="w"><div class="sec"><div class="sh"><h2>Finaliser la commande</h2></div><div class="two"><form class="box" id="ck"><h3>Vos informations</h3><div class="f2"><label>Nom et prénom<input name="n" required></label><label>Téléphone<input name="t" type="tel" required></label></div><div class="f2"><label>Wilaya<input name="w" required></label><label>Commune<input name="c" required></label></div><label>Adresse de livraison<input name="a" required></label><label>Remarques (facultatif)<textarea name="r" rows="3"></textarea></label><button class="btn dk" style="width:100%">Envoyer la commande</button><p class="meta">${window.sb?'Notre équipe vous appelle pour confirmer la commande. Paiement à la livraison.':`Votre messagerie s’ouvrira avec la commande prête à envoyer à ${SHOP.mail}. Paiement à la livraison.`}</p></form><div class="box"><h3>Votre commande</h3>${Object.keys(cart).map(i=>`<p>${cart[i]} × ${G(i).n}</p>`).join('')}</div></div></div></div>`},
done(k){k=decodeURIComponent(k||'');const q=k=='devis';return `<div class="w"><div class="sec"><div class="empty"><h2>${q?'Demande de devis envoyée':'Commande envoyée, merci !'}</h2>${q?'':`<p>Votre numéro de commande : <b>${esc(k)}</b></p>`}<p>Notre équipe vous contacte très vite par téléphone.${q?'':' Paiement à la livraison.'}</p><br><a class="btn dk" href="/boutique">Continuer mes achats</a></div></div></div>`},
devis(id){const pre=id!==undefined&&G(id)?'- '+G(id).n+'\n':'';
return `<div class="w"><div class="sec"><div class="sh"><h2>Demande de devis</h2></div><div class="two"><form class="box" id="dv"><div class="f2"><label>Nom / Société<input name="n" required></label><label>Téléphone<input name="t" type="tel" required></label></div><label>E-mail<input name="e" type="email"></label><label>Produits ou références recherchés<textarea name="m" rows="6" required>${pre}</textarea></label><button class="btn dk" style="width:100%">Envoyer la demande</button></form><div class="box"><h3>Contact</h3><p><b>Adresse</b><br>SNTP – Hamiz, Alger</p><p><b>Téléphone</b><br><a href="tel:+213549512988">${SHOP.phone}</a></p><p><b>E-mail</b><br><a href="mailto:${SHOP.mail}">${SHOP.mail}</a></p></div></div></div></div>`}
};
window.del=i=>{delete cart[i];save();route()};window.chg=(i,d)=>{cart[i]=Math.max(1,cart[i]+d);save();route()};
const mail=(s,b)=>location.href='mailto:'+SHOP.mail+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);

/* ===== Supabase : catalogue, commandes, devis, visites ===== */
let ready=false;
async function fetchRows(){
 let all=[],from=0;
 for(;;){const{data,error}=await sb.from('products').select('id,ref,name,category,subcategory,brand,description,price,image_url,is_new,is_popular,oem,compat,specs,voltage,engine_brand,genset_brand,in_stock').eq('visible',true).order('id').range(from,from+999);
  if(error)throw error;all=all.concat(data);if(data.length<1000)break;from+=1000}
 return all}
function applyRows(all){
 const out=[];
 all.forEach(r=>{fixCat(r);const c=C.findIndex(x=>x[0]==r.category);if(c<0)return;let s=C[c][1].indexOf(r.subcategory);if(s<0)s=0;
  out.push({id:r.id,nr:r.name,n:esc(r.name),c,s,p:r.price!=null?+r.price:null,ref:esc(r.ref),refr:r.ref,img:r.image_url?esc(r.image_url):null,nw:r.is_new,pop:r.is_popular,t:r.is_new?'Nouveau':r.is_popular?'Populaire':null,brand:r.brand?esc(r.brand):'',desc:r.description?esc(r.description):'',descr:r.description||'',oem:r.oem?esc(r.oem):'',compat:r.compat?esc(r.compat):'',specs:r.specs||'',volt:r.voltage||'',eb:r.engine_brand||'',gb:r.genset_brand||'',st:!!r.in_stock})});
 P.length=0;P.push(...out)}
const purge=()=>{Object.keys(cart).forEach(i=>{if(!G(i))delete cart[i]});save()};
const lines=()=>Object.keys(cart).map(i=>({p:G(i),q:cart[i]})).filter(x=>x.p);
const newCode=()=>'IP-'+Date.now().toString(36).toUpperCase().slice(-5)+Math.random().toString(36).slice(2,5).toUpperCase();
async function submitOrder(e){e.preventDefault();const f=e.target,btn=f.querySelector('button'),L=lines();
 const items=L.map(({p,q})=>({id:p.id,ref:p.refr||p.ref,name:p.nr||p.n,qty:q,price:p.p})),
  total=L.reduce((a,{p,q})=>a+(p.p!=null?p.p*q:0),0),unp=L.some(({p})=>p.p==null),
  row={code:newCode(),name:f.n.value.trim(),phone:f.t.value.trim(),wilaya:f.w.value.trim(),commune:f.c.value.trim(),address:f.a.value.trim(),notes:f.r.value.trim()||null,items,total,has_unpriced:unp};
 if(window.sb){btn.disabled=true;btn.textContent='Envoi en cours…';
  const{error}=await sb.from('orders').insert(row);
  if(!error){cart={};save();go('/merci/'+row.code);return}
  console.error(error);btn.disabled=false;btn.textContent='Envoyer la commande';toast('Envoi impossible, ouverture de votre messagerie…')}
 mail('Commande – '+row.name,'Nom : '+row.name+'\nTéléphone : '+row.phone+'\nWilaya : '+row.wilaya+'\nCommune : '+row.commune+'\nAdresse : '+row.address+'\n\nCommande :\n'+items.map(x=>'- '+x.qty+' x '+x.name+' (Réf. '+x.ref+')').join('\n')+'\n\nRemarques : '+(row.notes||'')+'\nPaiement à la livraison.');cart={};save()}
async function submitQuote(e){e.preventDefault();const f=e.target,btn=f.querySelector('button'),
 row={name:f.n.value.trim(),phone:f.t.value.trim(),email:f.e.value.trim()||null,message:f.m.value.trim()};
 if(window.sb){btn.disabled=true;btn.textContent='Envoi en cours…';
  const{error}=await sb.from('quotes').insert(row);
  if(!error){go('/merci/devis');return}
  console.error(error);btn.disabled=false;btn.textContent='Envoyer la demande';toast('Envoi impossible, ouverture de votre messagerie…')}
 mail('Demande de devis – '+row.name,'Nom / Société : '+row.name+'\nTéléphone : '+row.phone+'\nE-mail : '+(row.email||'')+'\n\n'+row.message)}
const vid=(()=>{try{let v=localStorage.getItem('isoVid');if(!v){v=crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2);localStorage.setItem('isoVid',v)}return v}catch(e){return 'anon-'+Math.random().toString(36).slice(2)}})();
let lastTrack='';
function track(){
 if(!window.sb||navigator.webdriver||/bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent))return;
 const hash=location.pathname+location.search;if(hash===lastTrack)return;lastTrack=hash;
 let sid=null,first=false;try{sid=sessionStorage.getItem('isoSid')}catch(e){}
 if(!sid){sid=Date.now().toString(36)+Math.random().toString(36).slice(2,8);first=true;try{sessionStorage.setItem('isoSid',sid)}catch(e){}}
 let ref=null;if(first){try{ref=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,''):'Direct';if(ref==location.hostname)ref='Direct'}catch(e){ref='Direct'}}
 const m=hash.match(/^\/produit\/(\d+)/);
 sb.from('visits').insert({visitor_id:vid,session_id:sid,path:hash.slice(0,200),product_id:m?+m[1]:null,referrer:ref,device:matchMedia('(max-width:820px)').matches?'Mobile':'Ordinateur'}).then(()=>{},()=>{})}
function parse(){
 const seg=location.pathname.split('/').filter(Boolean),qs=new URLSearchParams(location.search),k=seg[0]||'home';
 if(k=='boutique')return{k:'shop'};
 if(k=='nos-services')return{k:'services'};
 if(k=='groupes-electrogenes')return{k:'ge'};
 if(k=='categorie'){const c=C.findIndex(x=>slugify(x[0])==seg[1]);if(c<0)return{k:'shop'};const s=seg[2]?C[c][1].findIndex(x=>slugify(x)==seg[2]):-1;return s<0?{k:'shop',c}:{k:'shop',c,s}}
 if(k=='recherche')return{k:'search',q:qs.get('q')||''};
 if(k=='produit')return{k:'p',id:parseInt(seg[1])};
 if(k=='panier')return{k:'cart'};if(k=='commande')return{k:'checkout'};
 if(k=='devis')return{k:'devis',id:qs.get('produit')};
 if(k=='merci')return{k:'done',code:seg[1]};
 return{k:'home'}}
function pageSeo(r){
 let m,noidx=false;
 if(r.k=='home')m=seoMeta('home');
 else if(r.k=='shop')m=r.c==null?seoMeta('shop'):seoMeta('cat',{c:r.c,s:r.s});
 else if(r.k=='p'){const p=G(r.id);if(p)m=seoMeta('p',{name:p.nr||p.n,ref:p.refr||p.ref,cat:C[p.c][0],sub:C[p.c][1][p.s],desc:p.descr});else{m=seoMeta('shop');noidx=true}}
 else if(r.k=='devis')m=seoMeta('devis');
 else if(r.k=='services')m=seoMeta('services');
 else if(r.k=='ge')m=seoMeta('ge');
 else{m=seoMeta('noindex',r.k);noidx=true}
 document.title=m.title;
 const set=(sel,a,v)=>{const e=document.querySelector(sel);if(e)e.setAttribute(a,v)};
 if(m.desc){set('meta[name=description]','content',m.desc);set('meta[property="og:description"]','content',m.desc)}
 set('meta[property="og:title"]','content',m.title);
 set('meta[name=robots]','content',noidx?'noindex, follow':'index, follow, max-image-preview:large');
 const u=((window.ISO_CONFIG&&ISO_CONFIG.site)||location.origin).replace(/\/+$/,'')+(location.pathname.replace(/\/+$/,'')||'/');
 set('link[rel=canonical]','href',u);set('meta[property="og:url"]','content',u);
}
function go(u){history.pushState(null,'',u);route()}
addEventListener('popstate',route);
document.addEventListener('click',e=>{
 const a=e.target.closest&&e.target.closest('a[href^="/"]');
 if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download'))return;
 const u=new URL(a.href,location.href);
 if(u.origin!==location.origin||/^\/(admin|assets|api|sitemap\.xml|robots\.txt)/.test(u.pathname))return;
 e.preventDefault();go(u.pathname+u.search)});
function route(){if(!ready)return;const r=parse();
app.innerHTML=r.k=='shop'?R.shop(r.c,r.s):r.k=='search'?R.shop(undefined,undefined,r.q):r.k=='p'?R.p(r.id):r.k=='devis'?R.devis(r.id!=null&&r.id!==''?+r.id:undefined):r.k=='done'?R.done(r.code):R[r.k]();
pageSeo(r);
$('#nav').classList.remove('open');if(typeof hideSug=='function')hideSug();if(!window._keep)window.scrollTo(0,0);
const ck=$('#ck');if(ck)ck.onsubmit=submitOrder;
const dv=$('#dv');if(dv)dv.onsubmit=submitQuote;
autoVideo();
track()}
$('#sf').onsubmit=e=>{e.preventDefault();hideSug();const v=$('#q').value.trim();if(v)go('/recherche?q='+encodeURIComponent(v))};
/* ===== Suggestions pendant la saisie ===== */
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const sugBox=document.createElement('div');sugBox.id='sug';sugBox.hidden=true;$('#sf').appendChild(sugBox);
let sugIdx=-1;
function autoVideo(){const vs=document.querySelectorAll('.ab video');if(!vs.length)return;
 const go=v=>{v.muted=true;const p=v.play();if(p&&p.catch)p.catch(()=>{})};
 if(!('IntersectionObserver' in window)){vs.forEach(go);return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)go(e.target);else e.target.pause()}),{threshold:.35});
 vs.forEach(v=>io.observe(v))}
function hideSug(){sugBox.hidden=true;sugBox.innerHTML='';sugIdx=-1}
function showSug(){
 const v=$('#q').value.trim();if(v.length<1){hideSug();return}
 const words=norm(v).split(/\s+/).filter(Boolean);
 const L=P.filter(p=>{const t=norm((p.nr||p.n)+' '+(p.refr||p.ref)+' '+(p.brand||''));return words.every(w=>t.includes(w))});
 const cats=[];C.forEach((c,i)=>{if(words.every(w=>norm(c[0]).includes(w)))cats.push({h:catUrl(i),l:c[0]});c[1].forEach((s,j)=>{if(words.every(w=>norm(s).includes(w)))cats.push({h:catUrl(i,j),l:s,s:c[0]})})});
 let h='';
 cats.slice(0,3).forEach(c=>{h+=`<a class="sg-i sg-c" href="${c.h}"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg><span><b>${esc(c.l)}</b>${c.s?'<small>'+esc(c.s)+'</small>':'<small>Catégorie</small>'}</span></a>`});
 L.slice(0,6).forEach(p=>{const n=p.nr||p.n;h+=`<a class="sg-i" href="${pUrl(p.id,n)}"><img src="${p.img||'/assets/logo.png'}" alt=""><span><b>${esc(n)}</b><small>Réf. ${esc(p.refr||p.ref)}</small></span></a>`});
 if(!h)h='<div class="sg-e">Aucun produit trouvé.<a href="/devis">Contactez-nous : nous cherchons cette référence pour vous</a></div>';
 else h+=`<a class="sg-all" href="/recherche?q=${encodeURIComponent(v)}">Voir tous les résultats${L.length?' ('+L.length+')':''}</a>`;
 sugBox.innerHTML=h;sugBox.hidden=false;sugIdx=-1}
$('#q').addEventListener('input',showSug);
$('#q').addEventListener('focus',showSug);
$('#q').addEventListener('keydown',e=>{
 if(e.key=='Escape'){hideSug();return}
 if(sugBox.hidden||(e.key!='ArrowDown'&&e.key!='ArrowUp'))return;
 const it=[...sugBox.querySelectorAll('a')];if(!it.length)return;e.preventDefault();
 sugIdx=e.key=='ArrowDown'?(sugIdx+1)%it.length:(sugIdx-1+it.length)%it.length;
 it.forEach((x,i)=>x.classList.toggle('on',i==sugIdx));
 it[sugIdx].scrollIntoView({block:'nearest'})});
$('#q').addEventListener('keydown',e=>{if(e.key=='Enter'&&sugIdx>=0){const x=sugBox.querySelectorAll('a')[sugIdx];if(x){e.preventDefault();const u=new URL(x.href);hideSug();go(u.pathname+u.search)}}});
document.addEventListener('click',e=>{if(!e.target.closest('#sf'))hideSug()});
sugBox.addEventListener('click',()=>setTimeout(hideSug,0));
$('#menu').addEventListener('click',e=>{const k=e.target.closest('#menu>li>a');if(k&&matchMedia('(max-width:820px)').matches&&k.parentElement.classList.contains('hs')){e.preventDefault();const li=k.parentElement,w=li.classList.contains('open');document.querySelectorAll('#menu>li.open').forEach(x=>x.classList.remove('open'));if(!w)li.classList.add('open')}});
$('#mb').onclick=()=>$('#nav').classList.toggle('open');
(function legacy(){const h=location.hash;if(!h.startsWith('#/'))return;let u='/';const m=h.match(/^#\/p\/(\d+)/);
 if(m)u='/produit/'+m[1];else if(/^#\/shop/.test(h))u='/boutique';else if(/^#\/cart/.test(h))u='/panier';else if(/^#\/devis/.test(h))u='/devis';
 history.replaceState(null,'',u)})();
menu();save();
(function boot(){
 let cached=null;try{cached=JSON.parse(localStorage.getItem('isoCat')||'null')}catch(e){}
 const go=()=>{if(ready)return;purge();ready=true;menu();save();route()};
 if(!window.sb){go();return}
 if(cached){applyRows(cached);go()}
 else{if(!app.children.length)app.innerHTML='<div class="w"><div class="sec"><div class="grid">'+'<div class="sk"></div>'.repeat(8)+'</div></div></div>';setTimeout(go,4000)}
 fetchRows().then(rows=>{
  const j=JSON.stringify(rows);let old=null;try{old=localStorage.getItem('isoCat')}catch(e){}
  try{localStorage.setItem('isoCat',j)}catch(e){}
  applyRows(rows);purge();
  if(!ready)go();
  else if(j!==old&&!/^\/(commande|devis|merci)/.test(location.pathname)){window._keep=true;route();window._keep=false}
 }).catch(e=>{console.error('Catalogue Supabase indisponible, catalogue local utilisé',e);go()});
})();

/* Menu mobile : un appui en dehors le ferme */
document.querySelector('header').addEventListener('click',e=>{if(!e.target.closest('#nav,#mb'))document.querySelector('#nav').classList.remove('open')});
