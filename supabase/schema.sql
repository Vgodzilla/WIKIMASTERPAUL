-- ============================================================
-- Atlas Master Paul — Schéma Supabase (PostgreSQL + RLS)
-- À exécuter dans : Supabase Dashboard -> SQL Editor -> New query
-- ============================================================

-- 1. Profils joueurs & stock de paquets
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  pseudonym text not null check (char_length(pseudonym) between 3 and 20),
  group_name text not null default '' check (char_length(group_name) <= 60),
  bio text not null default '' check (char_length(bio) <= 300),
  theme text not null default 'emeraude' check (
    theme in (
      'emeraude', 'ocean', 'violet', 'rose', 'ambre',
      'glacier', 'orange', 'turquoise', 'indigo', 'fuchsia'
    )
  ),
  banner_url text check (
    banner_url is null
    or (
      char_length(banner_url) <= 250000
      and (
        banner_url like 'data:image/jpeg;base64,%'
        or banner_url like 'https://%'
      )
    )
  ),
  vitrine_name text not null default 'Vitrine 1' check (char_length(vitrine_name) <= 30),
  vitrine_ids text[] not null default '{}' check (coalesce(array_length(vitrine_ids, 1), 0) <= 5),
  slot0_start bigint not null,
  last_slot integer not null default 0 check (last_slot >= 0),
  available_boosters integer not null default 3 check (available_boosters between 0 and 10),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Cartes possédées par chaque joueur (clé primaire composite = jamais de doublons accumulés)
create table if not exists public.user_cards (
  user_id uuid not null references auth.users(id) on delete cascade,
  card_id text not null check (char_length(card_id) between 1 and 32),
  first_obtained_at bigint not null,
  created_at timestamptz not null default now(),
  primary key (user_id, card_id)
);

-- Index pour accélérer le chargement de la collection d'un joueur
create index if not exists idx_user_cards_user_id on public.user_cards(user_id);

-- Mise à jour automatique de updated_at sur profiles
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

-- ============================================================
-- Sécurité : Row Level Security (RLS) stricte par utilisateur
-- ============================================================
alter table public.profiles enable row level security;
alter table public.user_cards enable row level security;

-- Politiques sur public.profiles : chaque joueur accède uniquement à son propre profil
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Politiques sur public.user_cards : chaque joueur accède uniquement à sa propre collection
drop policy if exists "user_cards_select_own" on public.user_cards;
create policy "user_cards_select_own"
  on public.user_cards for select
  using (auth.uid() = user_id);

drop policy if exists "user_cards_insert_own" on public.user_cards;
create policy "user_cards_insert_own"
  on public.user_cards for insert
  with check (auth.uid() = user_id);

drop policy if exists "user_cards_delete_own" on public.user_cards;
create policy "user_cards_delete_own"
  on public.user_cards for delete
  using (auth.uid() = user_id);
