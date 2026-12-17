import { BY_ID, CONFIG, THEMES, VIT_MAX } from '../data/catalog';
import { defaultProfile, freshState, isValidPseudonym, syncSlots } from './game';
import { supabase } from './supabase';
import type { AppState, CollectionEntry, UserProfile } from '../types/atlas';

const ALLOWED_THEMES = new Set(THEMES.map((t) => t.id));
const MAX_BANNER_LENGTH = 250000;

interface ProfileRow {
  id: string;
  pseudonym: string;
  group_name: string;
  bio: string;
  theme: string;
  banner_url: string | null;
  vitrine_name: string;
  vitrine_ids: string[];
  slot0_start: number;
  last_slot: number;
  available_boosters: number;
}

interface UserCardRow {
  card_id: string;
  first_obtained_at: number;
}

export function sanitizeBannerUrl(url: string | null | undefined): string | null {
  if (!url || url.length > MAX_BANNER_LENGTH) return null;
  if (/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(url)) {
    return url;
  }
  if (url.startsWith('https://') && !/["'()\\\s]/.test(url)) {
    try {
      const parsed = new URL(url);
      if (parsed.protocol === 'https:') return url;
    } catch {
      return null;
    }
  }
  return null;
}

function sanitizeTheme(theme: string | undefined): string {
  return theme && ALLOWED_THEMES.has(theme) ? theme : 'emeraude';
}

function sanitizePseudonym(raw: string | null | undefined): string {
  const trimmed = (raw ?? '').trim().slice(0, 20);
  if (isValidPseudonym(trimmed)) return trimmed;
  return 'Joueur';
}

function sanitizeVitrineIds(ids: string[] | undefined): string[] {
  if (!Array.isArray(ids)) return [];
  const unique: string[] = [];
  for (const id of ids) {
    if (typeof id === 'string' && BY_ID[id] && !unique.includes(id)) {
      unique.push(id);
    }
    if (unique.length >= VIT_MAX) break;
  }
  return unique;
}

function toProfileRow(userId: string, state: AppState): ProfileRow {
  return {
    id: userId,
    pseudonym: sanitizePseudonym(state.pseudonym),
    group_name: (state.profile.group ?? '').trim().slice(0, 60),
    bio: (state.profile.bio ?? '').slice(0, 300),
    theme: sanitizeTheme(state.profile.theme),
    banner_url: sanitizeBannerUrl(state.profile.banner),
    vitrine_name: (state.profile.vitrine.name ?? 'Vitrine 1').trim().slice(0, 30) || 'Vitrine 1',
    vitrine_ids: sanitizeVitrineIds(state.profile.vitrine.ids),
    slot0_start: Math.trunc(state.slot0Start),
    last_slot: Math.max(0, Math.trunc(state.lastSlot)),
    available_boosters: Math.min(
      CONFIG.STOCK_CAP_BOOSTERS,
      Math.max(0, Math.trunc(state.available)),
    ),
  };
}

export async function loadCloudState(
  userId: string,
  localState: AppState,
): Promise<AppState> {
  if (!supabase) return localState;

  const [profileRes, cardsRes] = await Promise.all([
    supabase
      .from('profiles')
      .select(
        'id,pseudonym,group_name,bio,theme,banner_url,vitrine_name,vitrine_ids,slot0_start,last_slot,available_boosters',
      )
      .eq('id', userId)
      .maybeSingle(),
    supabase
      .from('user_cards')
      .select('card_id,first_obtained_at')
      .eq('user_id', userId),
  ]);

  if (profileRes.error) {
    throw new Error('Impossible de charger ton profil en ligne.');
  }
  if (cardsRes.error) {
    throw new Error('Impossible de charger ta collection en ligne.');
  }

  const cloudProfile = profileRes.data as ProfileRow | null;
  const cloudCards = (cardsRes.data ?? []) as UserCardRow[];

  const collection: Record<string, CollectionEntry> = {};
  for (const row of cloudCards) {
    if (BY_ID[row.card_id]) {
      const ts = Number(row.first_obtained_at) || Date.now();
      collection[row.card_id] = { q: 1, first: ts, last: ts };
    }
  }

  // Première connexion : initialise le profil cloud et fusionne les éventuelles cartes locales
  if (!cloudProfile) {
    const base = freshState();
    const initialState: AppState = {
      ...base,
      pseudonym: localState.pseudonym,
      slot0Start: localState.slot0Start,
      lastSlot: localState.lastSlot,
      available: Math.min(
        CONFIG.STOCK_CAP_BOOSTERS,
        Math.max(0, localState.available),
      ),
      profile: localState.profile ?? defaultProfile(),
      collection: { ...localState.collection, ...collection },
      settings: localState.settings,
    };

    const synced = syncSlots(initialState).state;

    // On ne crée la ligne profil en base que si un pseudonyme valide existe déjà
    if (synced.pseudonym && isValidPseudonym(synced.pseudonym)) {
      const { error: insertErr } = await supabase
        .from('profiles')
        .upsert(toProfileRow(userId, synced), { onConflict: 'id' });
      if (insertErr) {
        throw new Error('Impossible d’enregistrer ton profil en ligne.');
      }
    }

    const localIdsToUpload = Object.entries(localState.collection)
      .filter(([cardId]) => Boolean(BY_ID[cardId]) && !collection[cardId])
      .map(([cardId, entry]) => ({
        user_id: userId,
        card_id: cardId,
        first_obtained_at: Math.trunc(entry.first || Date.now()),
      }));

    if (localIdsToUpload.length > 0) {
      await supabase
        .from('user_cards')
        .upsert(localIdsToUpload, {
          onConflict: 'user_id,card_id',
          ignoreDuplicates: true,
        });
    }

    return synced;
  }

  const profile: UserProfile = {
    group: cloudProfile.group_name ?? '',
    bio: cloudProfile.bio ?? '',
    theme: sanitizeTheme(cloudProfile.theme),
    banner: sanitizeBannerUrl(cloudProfile.banner_url),
    vitrine: {
      name: cloudProfile.vitrine_name || 'Vitrine 1',
      ids: sanitizeVitrineIds(cloudProfile.vitrine_ids),
    },
  };

  const hydrated: AppState = {
    v: 3,
    pseudonym: cloudProfile.pseudonym,
    slot0Start: Number(cloudProfile.slot0_start) || Date.now(),
    offsetMs: 0,
    lastSlot: Number(cloudProfile.last_slot) || 0,
    available: Math.min(
      CONFIG.STOCK_CAP_BOOSTERS,
      Math.max(0, Number(cloudProfile.available_boosters) || 0),
    ),
    nextPackKind: localState.nextPackKind,
    collection,
    openings: [],
    settings: localState.settings,
    profile,
  };

  const synced = syncSlots(hydrated);
  if (synced.changed) {
    await syncProfileToCloud(userId, synced.state);
  }
  return synced.state;
}

export async function syncProfileToCloud(
  userId: string,
  state: AppState,
): Promise<void> {
  if (!supabase) return;
  if (!state.pseudonym || !isValidPseudonym(state.pseudonym)) return;

  const { error } = await supabase
    .from('profiles')
    .upsert(toProfileRow(userId, state), { onConflict: 'id' });

  if (error) {
    throw new Error('Impossible de sauvegarder les modifications sur Supabase.');
  }
}

export async function syncBoosterOpeningToCloud(
  userId: string,
  newCardIds: string[],
  obtainedAt: number,
  state: AppState,
): Promise<void> {
  if (!supabase) return;

  const validNewRows = newCardIds
    .filter((id) => Boolean(BY_ID[id]))
    .map((cardId) => ({
      user_id: userId,
      card_id: cardId,
      first_obtained_at: Math.trunc(obtainedAt),
    }));

  if (validNewRows.length > 0) {
    const { error: cardErr } = await supabase
      .from('user_cards')
      .upsert(validNewRows, {
        onConflict: 'user_id,card_id',
        ignoreDuplicates: true,
      });
    if (cardErr) {
      throw new Error('Impossible d’enregistrer les nouvelles cartes.');
    }
  }

  await syncProfileToCloud(userId, state);
}
