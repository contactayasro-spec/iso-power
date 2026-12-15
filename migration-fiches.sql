-- ISO POWER : champs des fiches produit (à exécuter une fois dans Supabase > SQL Editor)
alter table public.products add column if not exists oem text;           -- références OEM / équivalences
alter table public.products add column if not exists compat text;        -- compatibilité moteurs
alter table public.products add column if not exists specs text;         -- caractéristiques techniques, une par ligne
alter table public.products add column if not exists voltage text;       -- ex. 12V DC, 24V DC
alter table public.products add column if not exists engine_brand text;  -- ex. Perkins, Cummins
alter table public.products add column if not exists genset_brand text;  -- ex. SDMO, FG Wilson
alter table public.products add column if not exists in_stock boolean not null default false;
