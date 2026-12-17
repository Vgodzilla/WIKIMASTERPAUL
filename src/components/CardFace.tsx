import { CATS, RAR } from '../data/catalog';
import { numLabel } from '../lib/game';
import type { AtlasCard, CategoryId } from '../types/atlas';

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
    </svg>
  );
}

function ObjetSvgArt({ kind }: { kind: 'apple' | 'sephora' }) {
  if (kind === 'apple') {
    return (
      <svg
        className="c-svg-art"
        viewBox="0 0 240 180"
        role="presentation"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="obj-ap-bg" cx="50%" cy="46%" r="65%">
            <stop offset="0%" stopColor="#fffce8" />
            <stop offset="100%" stopColor="#f5e6a4" />
          </radialGradient>
          <linearGradient id="obj-ap-metal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f3f5f7" />
            <stop offset="45%" stopColor="#cbd2d9" />
            <stop offset="100%" stopColor="#7b8794" />
          </linearGradient>
        </defs>
        <rect width="240" height="180" fill="url(#obj-ap-bg)" />
        <ellipse cx="120" cy="146" rx="44" ry="8" fill="#cbb768" opacity=".32" />
        <g transform="translate(120 92)">
          <path
            d="M3-52c7-9 17-12 24-11 1 10-5 20-12 25-6 5-15 8-22 7-1-9 4-15 10-21z"
            fill="url(#obj-ap-metal)"
            stroke="#52606d"
            strokeWidth="1.4"
          />
          <path
            d="M36-10c0 16 12 24 13 25-2 6-6 14-12 21-6 8-12 15-21 15-8 0-11-5-21-5s-13 5-21 5c-8 0-15-8-21-16-12-17-19-46-8-64 6-9 16-15 26-15 9 0 16 5 21 5 5 0 14-6 24-5 4 0 16 2 24 13-1 1-14 8-14 21z"
            fill="url(#obj-ap-metal)"
            stroke="#52606d"
            strokeWidth="1.6"
          />
          <path
            d="M-24-28c-7 9-9 22-5 35"
            fill="none"
            stroke="#ffffff"
            strokeOpacity=".65"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className="c-svg-art"
      viewBox="0 0 240 180"
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="obj-sp-bg" cx="50%" cy="46%" r="65%">
          <stop offset="0%" stopColor="#fffce8" />
          <stop offset="100%" stopColor="#f5e6a4" />
        </radialGradient>
        <clipPath id="obj-sp-bag">
          <rect x="74" y="48" width="92" height="104" rx="6" />
        </clipPath>
      </defs>
      <rect width="240" height="180" fill="url(#obj-sp-bg)" />
      <ellipse cx="120" cy="156" rx="52" ry="8" fill="#cbb768" opacity=".32" />
      <path
        d="M98 52V38c0-11 9-19 22-19s22 8 22 19v14"
        fill="none"
        stroke="#18181b"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g clipPath="url(#obj-sp-bag)">
        <rect x="74" y="48" width="92" height="104" fill="#ffffff" />
        <rect x="74" y="48" width="13" height="104" fill="#141416" />
        <rect x="100" y="48" width="13" height="104" fill="#141416" />
        <rect x="126" y="48" width="13" height="104" fill="#141416" />
        <rect x="152" y="48" width="14" height="104" fill="#141416" />
      </g>
      <rect
        x="74"
        y="48"
        width="92"
        height="104"
        rx="6"
        fill="none"
        stroke="#141416"
        strokeWidth="2"
      />
      <rect
        x="86"
        y="86"
        width="68"
        height="26"
        rx="4"
        fill="#141416"
        stroke="#f5e6a4"
        strokeWidth="1.5"
      />
      <text
        x="120"
        y="103"
        textAnchor="middle"
        fontFamily="Outfit,Inter,sans-serif"
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="2.4"
        fill="#ffffff"
      >
        SEPHORA
      </text>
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
  const isPrime = r === 7 && !isObjet;
  const maxStars = isPrime ? 7 : 6;

  const ariaLabel = `Carte ${card.name}, ${cat.label}, rareté ${RAR[r].label}, ${r} étoile${r > 1 ? 's' : ''} sur ${maxStars}`;

  const className = [
    'card',
    `r${r}`,
    isFait ? 'fait' : '',
    isObjet ? 'objet' : '',
    coll ? 'coll' : '',
    live && !isObjet ? 'live' : '',
    play && !isObjet ? 'play' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={className} role="img" aria-label={ariaLabel}>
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
        ) : isFait ? (
          <span className="fait-title" aria-hidden="true">
            FAIT SUR
          </span>
        ) : (
          <CompassEmblem />
        )}
        {!isPrime && (
          <span className="c-badge">{isObjet ? 'OBJ' : RAR[r].ab}</span>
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
        <div className="c-sub">
          <CategoryIcon cat={card.category_id} />
          <span>
            {cat.label}
            {card.subcategory ? ` · ${card.subcategory}` : ''}
          </span>
        </div>
        <div className="c-desc">
          {isFait || isObjet ? (
            card.facts && card.facts.length > 1 && !coll ? (
              <blockquote className="c-quote">
                <ul className="c-facts">
                  {card.facts.map((fact, idx) => (
                    <li key={idx}>{fact}</li>
                  ))}
                </ul>
              </blockquote>
            ) : (
              <blockquote className="c-quote">{card.short_description}</blockquote>
            )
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
