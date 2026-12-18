import { CATALOG, CONFIG, DRAW, THEMES } from '../data/catalog';
import type {
  AppState,
  AtlasCard,
  BoosterOpening,
  CollectionEntry,
  DrawnCard,
  MotionPref,
  PackKind,
  ProfileTheme,
  RarityId,
  UserProfile,
} from '../types/atlas';

export const STORAGE_KEY = 'atlas-jpe-demo-v1';

export function defaultProfile(): UserProfile {
  return {
    group: '',
    bio: '',
    theme: 'emeraude',
    banner: null,
    vitrine: { name: 'Vitrine 1', ids: [] },
  };
}

export function rollNextPackKind(): PackKind {
  // 600 est divisible exactement par 100 (3 % = 18/600) et par 24 (1/24 = 25/600)
  const roll = randInt(600);
  if (roll < 18) return 'objets';
  if (roll < 43) return 'ulco_dark';
  return 'classic';
}

export function freshState(): AppState {
  const now = Date.now();
  return {
    v: 3,
    pseudonym: null,
    slot0Start: Math.floor(now / CONFIG.SLOT_MS) * CONFIG.SLOT_MS,
    offsetMs: 0,
    lastSlot: 0,
    available: CONFIG.INITIAL_BOOSTERS,
    nextPackKind: rollNextPackKind(),
    collection: {},
    openings: [],
    settings: { motion: null },
    profile: defaultProfile(),
  };
}

function normalizeCollection(
  raw: Record<string, CollectionEntry> | undefined,
): Record<string, CollectionEntry> {
  if (!raw) return {};
  const next: Record<string, CollectionEntry> = {};
  for (const [id, entry] of Object.entries(raw)) {
    if (!entry) continue;
    // Les doublons ne s'accumulent jamais dans l'inventaire : une seule carte reste.
    next[id] = { q: 1, first: entry.first, last: entry.last };
  }
  return next;
}

const DEV_TEST_GRANT_PREFIX = 'atlas-jpe-dev-grant-ulco-10-';

export function isLocalDevPreview(): boolean {
  if (!import.meta.env.DEV || typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.startsWith('ais-dev-')
  );
}

export function applyDevTestPackGrant(
  state: AppState,
  scope: 'local' | 'cloud',
): AppState {
  if (!isLocalDevPreview()) return state;
  const key = `${DEV_TEST_GRANT_PREFIX}${scope}`;
  try {
    if (localStorage.getItem(key) === '1') return state;
    localStorage.setItem(key, '1');
  } catch {
    return state;
  }
  return {
    ...state,
    available: state.available + 10,
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return applyDevTestPackGrant(freshState(), 'local');
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const now = Date.now();
    const isLegacySlot = (parsed.v ?? 1) < 3;
    const maxCap = isLocalDevPreview() ? 30 : CONFIG.STOCK_CAP_BOOSTERS;

    const merged: AppState = {
      ...freshState(),
      ...parsed,
      v: 3,
      // Recalage propre sur les créneaux de 30 minutes lors d'un changement de cadence
      slot0Start: isLegacySlot
        ? Math.floor(now / CONFIG.SLOT_MS) * CONFIG.SLOT_MS
        : (parsed.slot0Start ?? Math.floor(now / CONFIG.SLOT_MS) * CONFIG.SLOT_MS),
      lastSlot: isLegacySlot ? 0 : (parsed.lastSlot ?? 0),
      available: Math.min(
        maxCap,
        Math.max(
          (parsed.v ?? 1) < 2
            ? Math.max(parsed.available ?? 0, 1)
            : (parsed.available ?? 0),
          0,
        ),
      ),
      nextPackKind:
        parsed.nextPackKind === 'objets' ||
        parsed.nextPackKind === 'ulco_dark' ||
        parsed.nextPackKind === 'classic'
          ? parsed.nextPackKind
          : rollNextPackKind(),
      collection: normalizeCollection(parsed.collection),
      settings: { motion: parsed.settings?.motion ?? null },
      profile: {
        ...defaultProfile(),
        ...(parsed.profile ?? {}),
        vitrine: {
          name: parsed.profile?.vitrine?.name ?? 'Vitrine 1',
          ids: Array.isArray(parsed.profile?.vitrine?.ids)
            ? parsed.profile.vitrine.ids
            : [],
        },
      },
    };
    return applyDevTestPackGrant(syncSlots(merged).state, 'local');
  } catch {
    return applyDevTestPackGrant(freshState(), 'local');
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage indisponible
  }
}

export function nowVirtual(state: AppState): number {
  return Date.now() + state.offsetMs;
}

export function currentSlot(state: AppState): number {
  return Math.floor((nowVirtual(state) - state.slot0Start) / CONFIG.SLOT_MS);
}

export function syncSlots(state: AppState): { state: AppState; changed: boolean } {
  const cur = currentSlot(state);
  if (cur <= state.lastSlot) {
    return { state, changed: false };
  }
  let available = state.available;
  let lastSlot = state.lastSlot;
  for (let s = lastSlot + 1; s <= cur; s++) {
    const room = Math.max(0, CONFIG.STOCK_CAP_BOOSTERS - available);
    const credit = Math.min(CONFIG.BOOSTERS_PER_SLOT, room);
    available += credit;
    lastSlot = s;
  }
  return {
    state: { ...state, available, lastSlot },
    changed: true,
  };
}

export function nextSlotTimestamp(state: AppState): number {
  return state.slot0Start + (currentSlot(state) + 1) * CONFIG.SLOT_MS;
}

export function nextSlotLabel(state: AppState): string {
  const t = nextSlotTimestamp(state);
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    hour: '2-digit',
    minute: '2-digit',
  })
    .format(new Date(t))
    .replace(':', ' h ');
}

export function nextSlotCountdown(state: AppState): string {
  const remainingMs = Math.max(0, nextSlotTimestamp(state) - nowVirtual(state));
  const totalSec = Math.ceil(remainingMs / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}h ${pad(m)}m ${pad(s)}s` : `${m}m ${pad(s)}s`;
}

export function randInt(max: number): number {
  const lim = Math.floor(0x100000000 / max) * max;
  const arr = new Uint32Array(1);
  let x = 0;
  do {
    crypto.getRandomValues(arr);
    x = arr[0];
  } while (x >= lim);
  return x % max;
}

function pickWeighted(weights: readonly number[]): number {
  const total = weights.reduce((a, b) => a + b, 0);
  const r = randInt(total);
  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i];
    if (r < acc) return i;
  }
  return weights.length - 1;
}

function shufflePool<T>(items: T[]): T[] {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

/**
 * Tirage véritablement pondéré par rareté :
 * - On tire d'abord la rareté selon la table de probabilités exacte (DRAW.standard pour les cartes 1–4,
 *   DRAW.guaranteed pour la 5e carte).
 * - Chaque pool de rareté est mélangé uniformément (anciennes et nouvelles cartes confondues,
 *   sans aucune priorité aux cartes récentes ou non possédées).
 * - On privilégie une carte pas encore tirée dans le même paquet s'il en reste, sinon parmi
 *   toutes les cartes de cette rareté pour ne jamais fausser les probabilités.
 */
export function drawBooster(
  catalog: AtlasCard[] = CATALOG,
): Array<{ id: string; rarity: RarityId }> {
  const picked: Array<{ id: string; rarity: RarityId }> = [];
  const usedInPack: Record<string, boolean> = {};
  const rarities: RarityId[] = [1, 2, 3, 4, 5, 6, 7];

  const allPools = rarities.map((r) =>
    shufflePool(
      catalog.filter(
        (c) =>
          c.rarity_id === r &&
          c.is_drawable &&
          c.card_type !== 'objet' &&
          c.card_type !== 'dark',
      ),
    ),
  );

  for (let pos = 0; pos < CONFIG.CARDS_PER_BOOSTER; pos++) {
    const kind = pos === CONFIG.CARDS_PER_BOOSTER - 1 ? 'guaranteed' : 'standard';
    let w: number[] = DRAW[kind].map((p, i) => (allPools[i].length ? p : 0));
    if (w.reduce((a, b) => a + b, 0) === 0) {
      w = DRAW.standard.map((p, i) => (allPools[i].length ? p : 0));
    }
    if (w.reduce((a, b) => a + b, 0) === 0) {
      throw new Error('Catalogue insuffisant');
    }

    const ri = pickWeighted(w);
    const fullPool = allPools[ri];
    const freshPool = fullPool.filter((c) => !usedInPack[c.id]);
    const pool = freshPool.length > 0 ? freshPool : fullPool;
    const card = pool[randInt(pool.length)];

    usedInPack[card.id] = true;
    picked.push({ id: card.id, rarity: card.rarity_id });
  }

  return picked.slice().sort((a, b) => a.rarity - b.rarity);
}

/**
 * Tirage du paquet spécial « Les objets » (3 cartes distinctes parmi les cartes Objets).
 */
export function drawObjetBooster(
  catalog: AtlasCard[] = CATALOG,
): Array<{ id: string; rarity: RarityId }> {
  const pool = shufflePool(
    catalog.filter((c) => c.is_drawable && c.card_type === 'objet'),
  );
  if (pool.length === 0) {
    throw new Error('Catalogue d’objets insuffisant');
  }
  const picked: Array<{ id: string; rarity: RarityId }> = [];
  const count = Math.min(CONFIG.OBJET_CARDS_PER_BOOSTER, pool.length);
  for (let i = 0; i < count; i++) {
    picked.push({ id: pool[i].id, rarity: pool[i].rarity_id });
  }
  return picked;
}

/**
 * Tirage du paquet spécial « La face sombre de l’ULCO » (3 cartes distinctes).
 */
export function drawDarkBooster(
  catalog: AtlasCard[] = CATALOG,
): Array<{ id: string; rarity: RarityId }> {
  const pool = shufflePool(
    catalog.filter((c) => c.is_drawable && c.card_type === 'dark'),
  );
  if (pool.length === 0) {
    throw new Error('Catalogue Face sombre insuffisant');
  }
  const picked: Array<{ id: string; rarity: RarityId }> = [];
  const count = Math.min(CONFIG.DARK_CARDS_PER_BOOSTER, pool.length);
  for (let i = 0; i < count; i++) {
    picked.push({ id: pool[i].id, rarity: pool[i].rarity_id });
  }
  return picked;
}

function uid(): string {
  return 'o' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function performOpenBooster(
  inputState: AppState,
): { nextState: AppState; opening: BoosterOpening } | null {
  const { state } = syncSlots(inputState);
  if (state.available < 1) return null;

  const packKind: PackKind =
    state.nextPackKind === 'objets' || state.nextPackKind === 'ulco_dark'
      ? state.nextPackKind
      : 'classic';
  const drawn =
    packKind === 'objets'
      ? drawObjetBooster(CATALOG)
      : packKind === 'ulco_dark'
        ? drawDarkBooster(CATALOG)
        : drawBooster(CATALOG);
  const at = nowVirtual(state);
  const nextCollection = { ...state.collection };
  const cards: DrawnCard[] = [];

  for (const d of drawn) {
    const alreadyOwned = Boolean(nextCollection[d.id]);
    cards.push({ id: d.id, rarity: d.rarity, isNew: !alreadyOwned });
    if (!alreadyOwned) {
      // Seul un exemplaire est enregistré dans l'inventaire (les doublons ne s'accumulent pas).
      nextCollection[d.id] = { q: 1, first: at, last: at };
    }
  }

  const opening: BoosterOpening = {
    id: uid(),
    at,
    cards,
    revealed: false,
    packKind,
  };

  const nextState: AppState = {
    ...state,
    available: state.available - 1,
    nextPackKind: rollNextPackKind(),
    collection: nextCollection,
    openings: [...state.openings, opening],
  };

  return { nextState, opening };
}

export function resolveMotion(pref: MotionPref | null): MotionPref {
  if (pref) return pref;
  if (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return 'reduced';
  }
  return 'full';
}

export function motionDuration(ms: number, mode: MotionPref): number {
  if (mode === 'none') return 0;
  if (mode === 'reduced') return Math.min(ms, 120);
  return ms;
}

export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function fmtWhen(ms: number): string {
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
    .format(new Date(ms))
    .replace(', ', ' à ')
    .replace(':', ' h ');
}

export function sinceLabel(slot0Start: number): string {
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    month: 'short',
    year: 'numeric',
  }).format(new Date(slot0Start));
}

export function numLabel(c: AtlasCard): string {
  return '#' + String(c.display_number).padStart(2, '0');
}

export function themeOf(id: string): ProfileTheme {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

export function initials(name: string | null | undefined): string {
  const s = String(name || '?').replace(/[^\p{L}\p{N}]/gu, '');
  return (s.slice(0, 2) || '?').toUpperCase();
}

export function isValidPseudonym(value: string): boolean {
  return /^[\p{L}\p{N} _’'.-]{3,20}$/u.test(value.trim());
}

export function realCatalog(): AtlasCard[] {
  return CATALOG.filter((c) => c.is_drawable && !c.demo);
}

export function progressPct(collection: AppState['collection']): number {
  const cat = realCatalog();
  if (!cat.length) return 0;
  const got = cat.filter((c) => Boolean(collection[c.id])).length;
  return got === cat.length ? 100 : Math.floor((got / cat.length) * 100);
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const PRIME_RANGE_BY_RARITY: Record<RarityId, [number, number]> = {
  1: [18, 52],
  2: [38, 64],
  3: [54, 76],
  4: [68, 86],
  5: [78, 94],
  6: [88, 100],
  7: [100, 100],
};

/**
 * Génère un Score Prime (🔥) et un Score Cool (😎) aléatoires et stables par carte.
 * - Les cartes Ultra Légendaires (PRIME) ont toujours le maximum (100 / 100), sauf exception explicite (score_override).
 * - Les cartes Légendaires (et plus rares) sont nettement privilégiées en Score Prime,
 *   tandis que le Score Cool reste indépendant de la rareté.
 */
export function getCardScores(card: AtlasCard): { prime: number; cool: number } {
  if (card.score_override) {
    return { ...card.score_override };
  }
  if (card.rarity_id === 7) {
    return { prime: 100, cool: 100 };
  }
  const [minPrime, maxPrime] = PRIME_RANGE_BY_RARITY[card.rarity_id];
  const primeHash = hashSeed(`${card.id}::prime::${card.name}`);
  const coolHash = hashSeed(`${card.id}::cool::${card.display_number}`);

  const prime = minPrime + (primeHash % (maxPrime - minPrime + 1));
  const cool = 15 + (coolHash % 85); // 15 à 99, indépendant de la rareté

  return { prime, cool };
}
