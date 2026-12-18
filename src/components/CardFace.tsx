import { CATS, RAR } from '../data/catalog';
import { numLabel } from '../lib/game';
import type { AtlasCard, CategoryId } from '../types/atlas';
import { ObjetSvgArt } from './ObjetSvgArt';

function CategoryIcon({ cat }: { cat: CategoryId }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {cat === 'A' && (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
        </>
      )}
      {cat === 'B' && (
        <path d="M3 17h18M5 17v-3a7 7 0 0 1 14 0v3M12 7V4" />
      )}
      {cat === 'C' && (
        <path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M3 10l9-6 9 6" />
      )}
      {cat === 'D' && (
        <>
          <path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      )}
      {cat === 'E' && (
        <>
          <path d="M4 20V4l16 16H4z" />
          <path d="M4 13h4M4 9h2M13 20v-3M17 20v-6" />
        </>
      )}
      {cat === 'F' && (
        <>
          <path d="M10 11H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3a1 1 0 0 1 1 1v5c0 2.5-1.5 4.5-4 5.5" />
          <path d="M20 11h-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3a1 1 0 0 1 1 1v5c0 2.5-1.5 4.5-4 5.5" />
        </>
      )}
      {cat === 'O' && (
        <>
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" />
          <polyline points="4,7.5 12,12 20,7.5" />
          <line x1="12" y1="12" x2="12" y2="21" />
        </>
      )}
      {cat === 'S' && (
        <>
          <path d="M5 20v-8a7 7 0 0 1 14 0v8l-2.5-2-2.5 2-2-2-2 2-2.5-2L5 20z" />
          <circle cx="9.5" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}

function CompassEmblem() {
  return (
    <svg className="emb" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle
        cx="50"
        cy="50"
        r="42"
        stroke="currentColor"
        strokeWidth="2.4"
        opacity=".75"
      />
      <circle
        cx="50"
        cy="50"
        r="33"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity=".4"
      />
      <path
        d="M50 12l8 30 30 8-30 8-8 30-8-30-30-8 30-8z"
        fill="currentColor"
      />
    </svg>
  );
}

export interface CardFaceProps {
  card: AtlasCard;
  coll?: boolean;
  live?: boolean;
  play?: boolean;
  isNew?: boolean;
  isDuplicate?: boolean;
}

export function CardFace({
  card,
  coll = false,
  live = false,
  play = false,
  isNew = false,
  isDuplicate = false,
}: CardFaceProps) {
  const cat = CATS[card.category_id];
  const r = card.rarity_id;
  const kp = card.key_points?.[0] ?? '';
  const isFait = card.card_type === 'fait';
  const isObjet = card.card_type === 'objet';
  const isDark = card.card_type === 'dark';
  const isGolden = Boolean(card.is_golden);
  const isPrime = r === 7 && !isObjet && !isDark;
  const maxStars = isPrime ? 7 : 6;

  const ariaLabel = `Carte ${card.name}, ${cat.label}, rareté ${RAR[r].label}${isGolden ? ' Golden' : ''}, ${r} étoile${r > 1 ? 's' : ''} sur ${maxStars}`;

  const className = [
    'card',
    `r${r}`,
    isFait ? 'fait' : '',
    isObjet ? 'objet' : '',
    isDark ? 'dark' : '',
    isGolden ? 'golden' : '',
    coll ? 'coll' : '',
    live && !isObjet ? 'live' : '',
    play && !isObjet ? 'play' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={className} role="img" aria-label={ariaLabel}>
      {isGolden && <i className="gold-glint" aria-hidden="true" />}
      <div className="c-img">
        {!isObjet && <i className="waves" />}
        {!isObjet && <i className="holo" />}
        {isPrime && (
          <span className="c-prime-top" aria-hidden="true">
            PRIME
          </span>
        )}
        {isObjet && card.image_url ? (
          <img
            className="c-photo"
            src={card.image_url}
            alt={card.name}
            referrerPolicy="no-referrer"
            loading="lazy"
          />
        ) : isObjet && card.svg_art ? (
          <ObjetSvgArt kind={card.svg_art} />
        ) : isDark ? (
          <>
            <svg className="dark-ghost" viewBox="0 0 40 44" aria-hidden="true">
              <path
                d="M20 4C11 4 6 11 6 20v19l4.5-4 4.5 4 5-4 5 4 4.5-4 4.5 4V20C34 11 29 4 20 4z"
                fill="currentColor"
              />
              <circle cx="15" cy="18" r="2.4" fill="#120507" />
              <circle cx="25" cy="18" r="2.4" fill="#120507" />
              <ellipse cx="20" cy="25" rx="2.2" ry="3.2" fill="#120507" />
            </svg>
            <span className="dark-title" aria-hidden="true">
              FACE SOMBRE
            </span>
          </>
        ) : isFait ? (
          <span className="fait-title" aria-hidden="true">
            FAIT SUR
          </span>
        ) : (
          <CompassEmblem />
        )}
        {!isPrime && (
          <span className="c-badge">
            {isObjet ? 'OBJ' : isDark ? 'ULCO' : isGolden ? 'GOLD' : RAR[r].ab}
          </span>
        )}
        {isNew ? (
          <span className="c-pill new">NOUVELLE</span>
        ) : isDuplicate ? (
          <span className="c-pill dup">DOUBLON</span>
        ) : null}
        {card.provisional && <span className="c-prov">Provisoire</span>}
        {!isObjet && <i className="sheen" />}
      </div>

      <div className="c-body">
        <div className="c-name">{card.name}</div>
        {!isObjet && (
          <div className="c-sub">
            <CategoryIcon cat={card.category_id} />
            <span>
              {cat.label}
              {card.subcategory ? ` · ${card.subcategory}` : ''}
            </span>
          </div>
        )}
        <div className="c-desc">
          {isFait || isObjet || isDark ? (
            card.facts && card.facts.length > 1 && !coll ? (
              <blockquote className="c-quote">
                <ul className="c-facts">
                  {card.facts.map((fact, idx) => (
                    <li key={idx}>{fact}</li>
                  ))}
                </ul>
              </blockquote>
            ) : card.short_description ? (
              <blockquote className="c-quote">{card.short_description}</blockquote>
            ) : null
          ) : card.facts && card.facts.length > 0 && !coll ? (
            <ul className="c-facts">
              {card.facts.map((fact, idx) => (
                <li key={idx}>{fact}</li>
              ))}
            </ul>
          ) : (
            <>
              {card.short_description}
              {kp && (
                <p className="kp">
                  <b>À retenir.</b> {kp}
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <div className="c-foot">
        <span className="c-stars" aria-hidden="true">
          {Array.from({ length: maxStars }, (_, idx) => idx + 1).map((i) => (
            <svg
              key={i}
              className={`star${i <= r ? '' : ' off'}`}
              viewBox="0 0 24 24"
            >
              <use href="#star" />
            </svg>
          ))}
        </span>
        <span className="c-id">{card.demo ? 'DÉMO' : numLabel(card)}</span>
      </div>
    </div>
  );
}
