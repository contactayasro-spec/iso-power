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
