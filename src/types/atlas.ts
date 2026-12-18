export type CategoryId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'O' | 'S';

export type RarityId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type PackKind = 'classic' | 'objets' | 'ulco_dark';

export type TabId = 'paquets' | 'collection' | 'profil';

export type MotionPref = 'full' | 'reduced' | 'none';

export interface CardSource {
  title: string;
  source_type: 'institutional' | 'scientific' | 'complementary';
  consulted: boolean;
  url?: string;
  verified_on?: string;
}

export type ObjetSvgKind =
  | 'apple'
  | 'sephora'
  | 'portfolio'
  | 'stylo_brest'
  | 'paquet_clopes'
  | 'ongle'
  | 'casquette_mit'
  | 'verre_ulco'
  | 'puff'
  | 'poster_tinder';

export interface AtlasCard {
  id: string;
  display_number: number;
  category_id: CategoryId;
  subcategory: string;
  rarity_id: RarityId;
  name: string;
  short_description: string;
  long_description: string;
  key_points: string[];
  facts?: string[];
  card_type?: 'fait' | 'objet' | 'dark';
  is_golden?: boolean;
  image_url?: string;
  svg_art?: ObjetSvgKind;
  score_override?: { prime: number; cool: number };
  sources: CardSource[];
  editorial_status?: 'to_verify' | 'verified';
  provisional?: boolean;
  demo?: boolean;
  is_drawable: boolean;
}

export interface CollectionEntry {
  q: number;
  first: number;
  last: number;
}

export interface DrawnCard {
  id: string;
  rarity: RarityId;
  isNew: boolean;
}

export interface BoosterOpening {
  id: string;
  at: number;
  cards: DrawnCard[];
  revealed: boolean;
  packKind?: PackKind;
}

export interface Vitrine {
  name: string;
  ids: string[];
}

export interface UserProfile {
  group: string;
  bio: string;
  theme: string;
  banner: string | null;
  vitrine: Vitrine;
}

export interface AppState {
  v: number;
  pseudonym: string | null;
  slot0Start: number;
  offsetMs: number;
  lastSlot: number;
  available: number;
  nextPackKind?: PackKind;
  collection: Record<string, CollectionEntry>;
  openings: BoosterOpening[];
  settings: {
    motion: MotionPref | null;
  };
  profile: UserProfile;
}

export interface ProfileTheme {
  id: string;
  label: string;
  c: string;
}

export interface CollectionFilters {
  rar: RarityId | null;
  cat: CategoryId | '';
  q: string;
  sort: '' | 'desc' | 'asc';
  page: number;
}
