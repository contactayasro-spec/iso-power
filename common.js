/* Fonctions partagées entre la boutique (navigateur) et la page serveur api/page.js (SEO).
   Ne dépend que de C (data.js). Ne pas y mettre de code lié au navigateur. */
function slugify(s){
  return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'')
    .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,80).replace(/-+$/,'')||'produit';
}
function catUrl(i,j){return '/categorie/'+slugify(C[i][0])+(j!=null?'/'+slugify(C[i][1][j]):'')}
function pUrl(id,name){return '/produit/'+id+'-'+slugify(name)}
function fmtDA(n){return Number(n).toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g,' ')+' DA'}
function clip(s,n){s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n-1).replace(/\s+\S*$/,'')+'…':s}
/* Petit texte descriptif des pages catégorie (utile pour Google : texte unique par page) */
function catIntro(i,j){
  if(j!=null)return C[i][1][j]+' : '+C[i][0].toLowerCase()+' chez ISO POWER. Livraison partout en Algérie, paiement à la livraison. Pour une référence précise ou une offre de quantité, demandez un devis au 0549 51 29 88.';
  return 'Découvrez notre sélection de '+C[i][0].toLowerCase()+' : '+C[i][1].join(', ').toLowerCase()+'. Livraison partout en Algérie, paiement à la livraison, devis rapide au 0549 51 29 88.';
}
/* ===== Page « Nos services » (même contenu côté serveur et navigateur) ===== */
/* [titre, introduction, liste, 2e introduction, 2e liste] */
const SERVICES=[
['Vente de Groupes Électrogènes','Nous proposons une large gamme de groupes électrogènes adaptés aux besoins résidentiels, commerciaux et industriels :',['Groupes électrogènes diesel et gaz','Groupes ouverts et insonorisés','Puissances de 5 kVA à plusieurs MVA','Solutions de secours et de production continue','Armoires de commande et de transfert automatique (ATS)','Équipements neufs et reconditionnés']],
['Installation et Mise en Service','Nos équipes assurent l’installation complète de vos équipements :',['Étude et dimensionnement','Installation mécanique et électrique','Raccordement des systèmes ATS','Configuration des contrôleurs','Paramétrage et essais de fonctionnement','Mise en service sur site']],
['Maintenance Préventive','Réduisez les risques de panne grâce à nos contrats de maintenance :',['Contrôles périodiques','Vidanges moteur','Remplacement des filtres','Contrôle du circuit de refroidissement','Vérification des batteries','Contrôle de l’alternateur','Rapports techniques détaillés']],
['Maintenance Curative','Intervention rapide en cas de panne :',['Diagnostic complet','Recherche de défauts électriques et mécaniques','Réparation moteur diesel','Réparation alternateur','Réparation armoires de commande','Remplacement des pièces défectueuses','Essais après réparation']],
['Assistance Technique','Support technique assuré par des spécialistes :',['Assistance téléphonique','Diagnostic à distance','Conseil d’exploitation','Accompagnement technique','Support pour mise en service']],
['Solutions Électriques Industrielles','',['Armoires de transfert de source ATS','Armoires de synchronisation','Tableaux de distribution électrique','Compensation d’énergie réactive','Variateurs de vitesse','Systèmes de supervision']],
['Contrats de Maintenance','ISO POWER Algérie propose des contrats adaptés à vos besoins :',['Contrat annuel de maintenance préventive','Maintenance trimestrielle, semestrielle ou annuelle','Interventions prioritaires en cas de panne','Suivi de l’historique des équipements','Rapports techniques après chaque visite']],
['Fourniture d’Équipements Associés','',['Réservoirs de carburant','Silencieux industriels','Batteries de démarrage','Chargeurs de batteries','Radiateurs','Câbles de puissance','Armoires électriques','Systèmes ATS']],
['Service d’Urgence 24h/24 et 7j/7','',['Assistance technique d’urgence','Intervention rapide sur site','Diagnostic et dépannage','Mise en sécurité des installations','Remise en service dans les meilleurs délais']],
['Services Multimarques','Maintenance et réparation de groupes électrogènes équipés de moteurs :',['Perkins','Cummins','Volvo Penta','Doosan','Baudouin','Deutz','Iveco','Yanmar'],'et d’alternateurs :',['Leroy Somer','Stamford','Mecc Alte','Marelli Motori']]
];
function servicesBody(){
  const ul=(l,c)=>'<ul class="sl'+(c?' ch':'')+'">'+l.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
  const nn=i=>(i<9?'0':'')+(i+1);
  const nav=SERVICES.map((s,i)=>'<li><a href="#s'+(i+1)+'"><i>'+nn(i)+'</i><span>'+s[0]+'</span></a></li>').join('');
  const rows=SERVICES.map((s,i)=>{
    const ur=/Urgence/.test(s[0]),mm=!!s[3];
    const act=ur?'<a class="sa" href="tel:+213542073639">Appeler le 0542 07 36 39</a><a class="sa" href="/devis">Demander un devis</a>':'<a class="sa" href="/devis">Demander un devis</a>';
    return '<section class="sr'+(ur?' ur':'')+'" id="s'+(i+1)+'"><div class="sn">'+nn(i)+'</div><div class="sb"><h2>'+s[0]+'</h2>'+(s[1]?'<p>'+s[1]+'</p>':'')+ul(s[2],mm)+(mm?'<p>'+s[3]+'</p>'+ul(s[4],mm):'')+'<div class="svc">'+act+'</div></div></section>';
  }).join('');
  return '<div class="w"><div class="bc"><a href="/">Accueil</a> / Nos services</div>'+
    '<div class="svh"><small>ISO POWER – Industrial Solutions</small><h1>Nos services</h1><p>Vente, installation, maintenance et dépannage de groupes électrogènes et d’équipements industriels.</p></div>'+
    '<div class="svq"><div><b>Besoin d’une intervention ou d’une offre ?</b><span>Décrivez-nous votre besoin, ou appelez notre assistance technique.</span></div><div class="hb"><a class="btn" href="/devis">Demander un devis</a><a class="btn ol" href="tel:+213542073639">0542 07 36 39</a></div></div>'+
    '<div class="svl"><div class="svn" role="navigation" aria-label="Sommaire des services"><h3>Sommaire</h3><ol>'+nav+'</ol></div><div class="svr">'+rows+'</div></div></div>';
}

/* ===== Page « Groupes électrogènes » (page pilier SEO, même contenu côté serveur et navigateur) ===== */
const GE_FAQ=[
['Comment choisir la puissance d’un groupe électrogène ?','Additionnez la puissance de tous les appareils à alimenter, tenez compte des courants de démarrage des moteurs et des compresseurs, puis gardez une marge d’environ 20 à 25 %. Envoyez-nous votre liste d’équipements : nos techniciens dimensionnent le groupe adapté.'],
['Quelle différence entre un groupe électrogène ouvert et insonorisé ?','Le groupe ouvert est moins cher et convient aux locaux techniques ventilés. Le groupe insonorisé est livré dans un capot (cabine) qui réduit le bruit et protège l’équipement : il est préféré en extérieur, près des habitations, des bureaux ou des établissements de santé.'],
['Faut-il un système ATS avec un groupe électrogène ?','Oui, si vous voulez un démarrage automatique en cas de coupure du réseau. L’armoire de transfert automatique (ATS) détecte la coupure, démarre le groupe et bascule la charge, puis revient au réseau quand il est rétabli.'],
['À quelle fréquence faut-il entretenir un groupe électrogène ?','Suivez les préconisations du constructeur : en général une vidange et le remplacement des filtres à intervalles réguliers (souvent toutes les 250 heures environ ou au moins une fois par an), avec des essais périodiques en charge. Nous proposons des contrats de maintenance préventive.'],
['ISO POWER intervient-il partout en Algérie ?','Oui. Nous livrons les pièces de rechange partout en Algérie et nos équipes se déplacent sur site pour l’installation, la maintenance et le dépannage. Un service d’urgence est disponible 24h/24 et 7j/7.'],
['Quelles marques de moteurs et d’alternateurs prenez-vous en charge ?','Maintenance et réparation multimarques : moteurs Perkins, Cummins, Volvo Penta, Doosan, Baudouin, Deutz, Iveco, Yanmar et alternateurs Leroy Somer, Stamford, Mecc Alte, Marelli Motori.'],
['Comment obtenir un devis ?','Utilisez la page « Demande de devis », appelez le 0549 51 29 88 ou écrivez-nous sur WhatsApp avec votre besoin (puissance, usage, wilaya). Nous vous répondons rapidement.']
];
function geFaq(){return GE_FAQ}
function geBody(){
  const dl=[['Types','Diesel et gaz'],['Versions','Ouverts et insonorisés'],['Puissances','De 5 kVA à plusieurs MVA'],['Équipements','Neufs et reconditionnés'],['Commande','Armoires de commande et de transfert automatique (ATS)'],['Intervention','Partout en Algérie, urgence 24h/24 et 7j/7']];
  const more=[['/nos-services','Nos services','Vente, installation, maintenance et dépannage'],['/boutique','Catalogue de pièces','Filtration, AVR, modules de commande, capteurs'],['/devis','Demande de devis','Indiquez votre puissance, votre usage et votre wilaya']];
  return '<div class="w"><div class="bc"><a href="/">Accueil</a> / Groupes électrogènes</div>'+
  '<div class="svh"><small>ISO POWER – Industrial Solutions</small><h1>Groupes électrogènes en Algérie</h1><p>ISO POWER, basée à SNTP – Hamiz (Alger), vend, installe et entretient des groupes électrogènes pour l’industrie, le commerce, la santé et les particuliers, et fournit les pièces de rechange pour toutes les grandes marques.</p></div>'+
  '<div class="gel"><div class="gem">'+
  '<h2 class="gh">En bref</h2><dl class="gd">'+dl.map(r=>'<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>').join('')+'</dl>'+
  '<h2 class="gh">Questions fréquentes</h2><div class="gef">'+GE_FAQ.map((f,i)=>'<details'+(i==0?' open':'')+'><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>').join('')+'</div>'+
  '<h2 class="gh">Pour aller plus loin</h2><ul class="gl">'+more.map(m=>'<li><a href="'+m[0]+'"><b>'+m[1]+'</b><span>'+m[2]+'</span></a></li>').join('')+'</ul>'+
  '</div><div class="geq"><h2>Un groupe adapté à votre besoin</h2><p>Indiquez-nous votre puissance, votre usage et votre wilaya : nous vous proposons la solution et un devis rapidement.</p><a class="btn" href="/devis">Demander un devis</a><a class="btn ol" href="tel:+213549512988">0549 51 29 88</a></div></div></div>';
}
/* Bloc de texte de l'accueil (même contenu côté serveur et navigateur) */
function homeSeoText(){
  return '<div class="sec"><div class="sh"><h2>ISO POWER : groupes électrogènes et pièces de rechange en Algérie</h2></div><div class="hts">'+
  '<section class="ht"><h3>Groupes électrogènes</h3><p>Vente, installation et mise en service de groupes électrogènes diesel et gaz, ouverts ou insonorisés, avec armoires ATS. <a href="/groupes-electrogenes">Voir nos solutions de groupes électrogènes</a>.</p></section>'+
  '<section class="ht"><h3>Maintenance et dépannage 24h/24</h3><p>Contrats de maintenance préventive, réparation moteur et alternateur, intervention d’urgence sur site dans toute l’Algérie. <a href="/nos-services">Découvrir nos services</a>.</p></section>'+
  '<section class="ht"><h3>Pièces de rechange multimarques</h3><p>Filtration, régulateurs AVR, modules de commande, démarreurs, capteurs et pièces de refroidissement pour Perkins, Cummins, Volvo Penta, Doosan, Deutz, DSE, ComAp, Stamford et Leroy-Somer. <a href="/boutique">Parcourir le catalogue</a>.</p></section>'+
  '<section class="ht"><h3>Où nous trouver</h3><p>ISO POWER – SNTP, Hamiz, Alger. Téléphone / WhatsApp : <a href="tel:+213549512988">0549 51 29 88</a>. Livraison partout en Algérie, paiement à la livraison.</p></section>'+
  '</div></div>';
}
/* Titres et descriptions SEO (même texte côté serveur et côté navigateur) */
function seoMeta(kind,o){
  o=o||{};
  if(kind=='home')return{title:'ISO POWER – Groupes électrogènes en Algérie, pièces de rechange',desc:'ISO POWER (Hamiz, Alger) : vente, installation et maintenance de groupes électrogènes, pièces de rechange multimarques et matériel électrique industriel. Livraison partout en Algérie.'};
  if(kind=='ge')return{title:'Groupes électrogènes en Algérie – Vente, maintenance, dépannage | ISO POWER',desc:'Groupes électrogènes diesel et gaz, ouverts ou insonorisés, de 5 kVA à plusieurs MVA. Installation, maintenance, dépannage 24h/24 et pièces de rechange en Algérie. Devis rapide ISO POWER.'};
  if(kind=='shop')return{title:'Catalogue pièces de rechange pour groupes électrogènes | ISO POWER',desc:'Catalogue ISO POWER : filtration, commande électronique, régulation AVR, capteurs, démarrage, refroidissement, automatisme et départ moteur. Livraison en Algérie, paiement à la livraison.'};
  if(kind=='cat'){
    if(o.s!=null)return{title:C[o.c][1][o.s]+' – '+C[o.c][0]+' | ISO POWER Algérie',desc:clip(catIntro(o.c,o.s),158)};
    return{title:C[o.c][0]+' en Algérie – prix et devis | ISO POWER',desc:clip(catIntro(o.c),158)};
  }
  if(kind=='p'){
    const d=o.desc?clip(String(o.desc).replace(/<[^>]*>/g,' '),158):clip(o.name+' (réf. '+o.ref+') – '+o.sub+', '+o.cat+'. Livraison partout en Algérie, paiement à la livraison. Devis rapide ISO POWER, Hamiz, Alger.',158);
    return{title:clip(o.name,52)+' – Réf. '+o.ref+' | ISO POWER',desc:d};
  }
  if(kind=='services')return{title:'Nos services – Vente et maintenance de groupes électrogènes | ISO POWER',desc:'Vente, installation, maintenance préventive et curative, dépannage 24h/24 de groupes électrogènes multimarques en Algérie.'};
  if(kind=='devis')return{title:'Demande de devis matériel électrique industriel | ISO POWER',desc:'Envoyez votre liste de références ou votre besoin : ISO POWER vous répond rapidement avec un devis. Livraison partout en Algérie.'};
  return{title:({cart:'Mon panier',checkout:'Finaliser la commande',search:'Recherche',done:'Merci'})[o]+' | ISO POWER',desc:''};
}
