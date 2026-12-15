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
  const ul=l=>'<ul>'+l.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
  return '<div class="w"><div class="bc"><a href="/">Accueil</a> / Nos services</div><div class="svh"><h1>Nos services</h1><p>Vente, installation, maintenance et dépannage de groupes électrogènes et d’équipements industriels.</p></div><div class="sec"><div class="cta"><div><h2>Besoin d’une intervention ou d’une offre ?</h2><p>Décrivez-nous votre besoin, ou appelez notre assistance technique.</p></div><div class="hb"><a class="btn" href="/devis">Demander un devis</a><a class="btn ol" href="tel:+213542073639">0542 07 36 39</a></div></div></div><div class="svg">'+
    SERVICES.map(s=>'<section class="sv"><h2>'+s[0]+'</h2>'+(s[1]?'<p>'+s[1]+'</p>':'')+ul(s[2])+(s[3]?'<p>'+s[3]+'</p>'+ul(s[4]):'')+'<div class="svc"><a class="btn dk" href="/devis">Demander un devis</a></div></section>').join('')+
    '</div></div>';
}
/* Titres et descriptions SEO (même texte côté serveur et côté navigateur) */
function seoMeta(kind,o){
  o=o||{};
    if(kind=='home')return{title:'Groupes électrogènes en Algérie – Pièces de rechange | ISO POWER',desc:'ISO POWER à Alger : groupes électrogènes, pièces de rechange, maintenance industrielle, matériel électrique industriel. Livraison partout en Algérie.'};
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
