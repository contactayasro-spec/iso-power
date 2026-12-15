/* ===== CONFIG : modifiez ici ===== */
const SHOP={phone:'0549 51 29 88',mail:'sales.isopower@gmail.com'};
/* Catégories : [nom, [sous-catégories]] */
const C=[
["Automatisme et contrôle",["Automates programmables","Écrans HMI","Capteurs et détecteurs","Relais","Alimentations","Vérins","Distributeurs et électrovannes","Raccords et tubes","Traitement d’air","Pression","Niveau et débit","Température"]],
["Départ moteur",["Contacteurs","Variateurs de vitesse","Démarreurs progressifs","Disjoncteurs moteur"]],
["Distribution d’énergie",["Disjoncteurs","Coffrets et armoires","Sectionneurs","Transformateurs"]],
["Filtration et entretien périodique",["Filtres à huile","Filtres à gasoil / carburant","Filtres à air","Filtres à eau / liquide de refroidissement","Kits d’entretien complets"]],
["Contrôle et commande électronique",["Modules de commande (AMF / MRS)","Communication à distance et télésurveillance","Contrôleurs de vitesse","Chargeurs de batterie automatiques","Relais de commande","Inverseurs de source (ATS) et contacteurs de puissance"]],
["Régulation de tension et alternateur",["Régulateurs de tension (AVR)","Ponts de diodes, redresseurs tournants et varistances","Charbons"]],
["Capteurs, sondes et instrumentation",["Capteurs de pression d’huile","Capteurs et thermocontacts de température d’eau","Capteurs de vitesse (pick-up magnétiques)","Jauges et capteurs de niveau de gasoil","Manomètres et indicateurs"]],
["Démarrage, arrêt et circuit carburant",["Démarreurs électriques","Alternateurs de charge batterie","Électrovannes d’arrêt (solénoïdes stop)","Pompes d’amorçage manuelles","Pompes de transfert gasoil","Injecteurs et pompes d’injection"]],
["Refroidissement et pièces mécaniques moteur",["Thermostats et joints","Pompes à eau et kits de réparation","Courroies et galets tendeurs","Durites, radiateurs et ventilateurs","Pochettes de joints moteur et silentblocs"]]
];
/* Anciennes catégories fusionnées : les produits déjà enregistrés dans Supabase restent visibles */
const CAT_OLD={'Pneumatique':'Automatisme et contrôle','Mesure et régulation':'Automatisme et contrôle'};
/* Produits : n=nom, c=catégorie, s=sous-cat., p=prix en DA (null = sur demande), ref, img (ex: 'assets/p1.jpg'), t=badge */
const P=[
{ref:"ISO-1001",n:"Automate programmable compact 24 E/S",c:0,s:0,t:"Nouveau"},
{ref:"ISO-1005",n:"Alimentation 24 V DC 10 A",c:0,s:4,t:"Nouveau"},
{ref:"ISO-1006",n:"Contacteur tripolaire 9 A, bobine 230 V AC",c:1,s:0,t:"Populaire"},
{ref:"ISO-1007",n:"Variateur de vitesse triphasé 0,75 kW",c:1,s:1,t:"Populaire"},
{ref:"ISO-1010",n:"Disjoncteur modulaire 3P 32 A courbe C",c:2,s:0,t:"Populaire"},
{ref:"ISO-1012",n:"Coffret métallique 600 × 400 × 200 mm",c:2,s:1,t:"Nouveau"},
{ref:"ISO-1022",n:"Vérin pneumatique ISO cylindrique",c:0,s:5,t:"Populaire"},
{ref:"ISO-1025",n:"Filtre régulateur lubrificateur",c:0,s:8,t:"Nouveau"}
];
P.forEach((x,i)=>{x.id=i;x.ref=x.ref||'ISO-'+String(1001+i);x.p=x.p??null;if(x.img&&!/^(https?:)?\/\//.test(x.img))x.img='/'+x.img.replace(/^\//,'');x.nw=x.t=='Nouveau';x.pop=x.t=='Populaire'});
