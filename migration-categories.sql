-- ISO POWER : migration des catégories (à exécuter une fois dans Supabase > SQL Editor)

-- 1) Pneumatique et Mesure et régulation sont fusionnées dans Automatisme et contrôle
--    (les sous-catégories gardent leur nom : Vérins, Pression, etc.)
update public.products
   set category = 'Automatisme et contrôle', updated_at = now()
 where category in ('Pneumatique', 'Mesure et régulation');

-- 2) Produits des catégories supprimées : ils n'apparaissent plus sur le site.
--    Vérifiez-les, puis réaffectez-les depuis /admin (ou supprimez-les).
select ref, name, category, subcategory
  from public.products
 where category in ('Connectique et outillage', 'Électricité bâtiment', 'Câbles');

-- 3) Réorganisation : Départ moteur, Commande et régulation, démarrage / carburant
update public.products set category = 'Distribution d’énergie', subcategory = 'Départ moteur', updated_at = now()
 where category = 'Départ moteur';
update public.products set category = 'Commande et régulation', updated_at = now()
 where category in ('Contrôle et commande électronique', 'Régulation de tension et alternateur');
update public.products set category = 'Refroidissement et pièces mécaniques moteur',
   subcategory = case when subcategory in ('Démarreurs électriques', 'Alternateurs de charge batterie') then subcategory else 'Circuit de gasoil' end,
   updated_at = now()
 where category = 'Démarrage, arrêt et circuit carburant';

-- 4) Sous-catégories supprimées : Raccords et tubes, Traitement d’air
update public.products set subcategory = 'Pression', updated_at = now()
 where category = 'Automatisme et contrôle' and subcategory in ('Raccords et tubes', 'Traitement d’air');
