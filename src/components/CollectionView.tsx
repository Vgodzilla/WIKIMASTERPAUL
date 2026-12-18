import { useEffect, useMemo, useRef, useState } from 'react';
import { CATALOG, CATS, RAR } from '../data/catalog';
import type {
  AtlasCard,
  CategoryId,
  CollectionEntry,
  CollectionFilters,
  MotionPref,
  RarityId,
} from '../types/atlas';
import { CardFace } from './CardFace';

const RARITY_FILTERS: Array<[RarityId, string]> = [
  [7, 'PRIME'],
  [6, 'L'],
  [5, 'UR'],
  [4, 'SR'],
  [3, 'R'],
  [2, 'PC'],
  [1, 'C'],
];

interface CollectionViewProps {
  collection: Record<string, CollectionEntry>;
  filters: CollectionFilters;
  motionMode: MotionPref;
  onFiltersChange: (next: CollectionFilters) => void;
  onOpenCard: (cardId: string, list: AtlasCard[]) => void;
  onGoHome: () => void;
  onAnnounce: (msg: string) => void;
  onScrollTop: () => void;
}

export function CollectionView({
  collection,
  filters,
  motionMode,
  onFiltersChange,
  onOpenCard,
  onGoHome,
  onAnnounce,
  onScrollTop,
}: CollectionViewProps) {
  const [swapKey, setSwapKey] = useState(0);
  const [pageSize, setPageSize] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 600 ? 24 : 48,
  );
  const tiltRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onResize = () => {
      setPageSize(window.innerWidth < 600 ? 24 : 48);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const ownedCards = useMemo(
    () => CATALOG.filter((c) => Boolean(collection[c.id])),
    [collection],
  );

  const filteredCards = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    const list = ownedCards.filter((c) => {
      if (filters.rar && c.rarity_id !== filters.rar) return false;
      if (filters.cat && c.category_id !== filters.cat) return false;
      if (q) {
        const hay =
          `${c.name} ${CATS[c.category_id].label} ${c.subcategory || ''} ${c.short_description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (filters.sort === 'desc') {
      return [...list].sort(
        (a, b) => b.rarity_id - a.rarity_id || a.display_number - b.display_number,
      );
    }
    if (filters.sort === 'asc') {
      return [...list].sort(
        (a, b) => a.rarity_id - b.rarity_id || a.display_number - b.display_number,
      );
    }
    return list;
  }, [filters.cat, filters.q, filters.rar, filters.sort, ownedCards]);

  const pages = Math.max(1, Math.ceil(filteredCards.length / pageSize));
  const safePage = Math.min(Math.max(1, filters.page), pages);
  const slice = filteredCards.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize,
  );

  const clearTilt = () => {
    const el = tiltRef.current;
    if (el) {
      el.classList.remove('tilt');
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
      tiltRef.current = null;
    }
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (
      e.pointerType !== 'mouse' ||
      motionMode !== 'full' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }
    const btn = e.currentTarget;
    if (tiltRef.current && tiltRef.current !== btn) {
      clearTilt();
    }
    tiltRef.current = btn;
    const b = btn.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    btn.classList.add('tilt');
    btn.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    btn.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
  };

  const updateFilters = (patch: Partial<CollectionFilters>) => {
    clearTilt();
    setSwapKey((k) => k + 1);
    onFiltersChange({ ...filters, ...patch });
  };

  return (
    <div className="wrap full coll">
      <div className="ch">
        <h1>Collection</h1>
        <button
          className="sel"
          aria-disabled="true"
          title="Non disponible : ce jeu n’a ni échange ni vente de cartes"
          onClick={() =>
            onAnnounce(
              'Cette fonction n’est pas disponible : le jeu n’a ni échange ni vente de cartes.',
            )
          }
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8" />
            <path d="M8.5 11.5l3 3L20 6" />
          </svg>
          Sélectionner
        </button>
      </div>

      <div className="crow">
        <input
          className="search"
          type="search"
          placeholder="Rechercher par titre ou catégorie..."
          aria-label="Rechercher par titre ou catégorie"
          value={filters.q}
          onChange={(e) => updateFilters({ q: e.target.value, page: 1 })}
        />

        <select
          className="dd"
          id="tagSel"
          aria-label="Catégories"
          value={filters.cat}
          onChange={(e) =>
            updateFilters({
              cat: e.target.value as CategoryId | '',
              page: 1,
            })
          }
        >
          <option value="">Toutes les catégories</option>
          <option value="A">Personnalités</option>
          <option value="F">Faits</option>
          <option value="O">Objets</option>
          <option value="S">Face sombre</option>
          <option value="C">Organismes</option>
          <option value="E">Concepts</option>
        </select>

        <select
          className="dd"
          id="sortSel"
          aria-label="Trier par rareté"
          value={filters.sort}
          onChange={(e) =>
            updateFilters({
              sort: e.target.value as CollectionFilters['sort'],
              page: 1,
            })
          }
        >
          <option value="">Rareté</option>
          <option value="desc">Du plus rare au moins rare</option>
          <option value="asc">Du moins rare au plus rare</option>
        </select>
      </div>

      <div className="rrow" role="group" aria-label="Filtrer par rareté">
        {RARITY_FILTERS.map(([r, label]) => (
          <button
            key={r}
            className="rl"
            data-rar={r}
            aria-pressed={filters.rar === r}
            aria-label={RAR[r].label}
            onClick={() =>
              updateFilters({ rar: filters.rar === r ? null : r, page: 1 })
            }
          >
            {label}
          </button>
        ))}
        {filters.rar !== null && (
          <button
            className="rreset"
            onClick={() => updateFilters({ rar: null, page: 1 })}
          >
            × Réinitialiser rareté
          </button>
        )}
      </div>

      {ownedCards.length > 0 && (
        <div className="pager">
          <button
            className="pbtn"
            disabled={safePage <= 1}
            onClick={() => {
              updateFilters({ page: safePage - 1 });
              onScrollTop();
            }}
          >
            ← Précédent
          </button>
          <span className="pg" role="status">
            Page {safePage} / {pages}
          </span>
          <button
            className="pbtn"
            disabled={safePage >= pages}
            onClick={() => {
              updateFilters({ page: safePage + 1 });
              onScrollTop();
            }}
          >
            Suivant →
          </button>
        </div>
      )}

      {ownedCards.length === 0 ? (
        <div className="empty">
          <p>Ta collection est vide pour l’instant.</p>
          <p>Ouvre un paquet pour découvrir tes premières cartes.</p>
          <button className="btn" onClick={onGoHome}>
            Ouvrir un paquet
          </button>
        </div>
      ) : filteredCards.length === 0 ? (
        <div className="empty">
          <p>Aucune carte ne correspond à ces filtres.</p>
          <button
            className="btn"
            onClick={() =>
              updateFilters({ rar: null, cat: '', q: '', sort: '', page: 1 })
            }
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div
          key={swapKey}
          className={`cgrid${motionMode === 'full' && swapKey > 0 ? ' swap' : ''}`}
        >
          {slice.map((card) => (
            <div key={card.id} className="cell">
              <button
                className="card-btn"
                aria-label={`Ouvrir la fiche : ${card.name}`}
                onPointerMove={handleCardPointerMove}
                onPointerLeave={clearTilt}
                onClick={() => onOpenCard(card.id, filteredCards)}
              >
                <CardFace card={card} coll />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
