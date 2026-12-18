import { useCallback, useEffect, useRef, useState } from 'react';
import { BY_ID, RAR } from '../data/catalog';
import { motionDuration, wait } from '../lib/game';
import type { BoosterOpening, CollectionEntry, MotionPref } from '../types/atlas';
import { CardFace } from './CardFace';

interface RevealStageProps {
  opening: BoosterOpening;
  collection: Record<string, CollectionEntry>;
  motionMode: MotionPref;
  onFinish: (openingId: string) => void;
  onAnnounce: (text: string) => void;
}

export function RevealStage({
  opening,
  collection,
  motionMode,
  onFinish,
  onAnnounce,
}: RevealStageProps) {
  const total = opening.cards.length;
  const [idx, setIdx] = useState(0);
  const [maxSeen, setMaxSeen] = useState(0);
  const [seen, setSeen] = useState<Record<number, boolean>>({ 0: true });
  const [phase, setPhase] = useState<'placeholder' | 'in' | 'out'>('placeholder');
  const [dir, setDir] = useState(1);
  const [playFx, setPlayFx] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  const busyRef = useRef(false);
  const aliveRef = useRef(true);
  const fxTimerRef = useRef<number | null>(null);

  const announceCard = useCallback(
    (cardIndex: number) => {
      const drawn = opening.cards[cardIndex];
      const card = BY_ID[drawn.id];
      if (!card) return;
      onAnnounce(
        `Carte ${cardIndex + 1} sur ${total} : ${card.name}, rareté ${RAR[card.rarity_id].label}${
          drawn.isNew ? ', nouvelle' : ', déjà possédée'
        }`,
      );
    },
    [opening.cards, onAnnounce, total],
  );

  const triggerRarityFx = useCallback(
    (cardIndex: number) => {
      if (fxTimerRef.current !== null) {
        window.clearTimeout(fxTimerRef.current);
        fxTimerRef.current = null;
      }
      setPlayFx(false);
      const card = BY_ID[opening.cards[cardIndex].id];
      if (
        card &&
        card.rarity_id >= 3 &&
        card.card_type !== 'objet' &&
        motionMode !== 'none'
      ) {
        fxTimerRef.current = window.setTimeout(() => {
          if (aliveRef.current) setPlayFx(true);
        }, motionDuration(380, motionMode));
      }
    },
    [motionMode, opening.cards],
  );

  useEffect(() => {
    aliveRef.current = true;
    const t = window.setTimeout(() => {
      if (!aliveRef.current) return;
      setDir(1);
      setPhase('in');
      announceCard(0);
      triggerRarityFx(0);
    }, motionDuration(300, motionMode));

    return () => {
      aliveRef.current = false;
      window.clearTimeout(t);
      if (fxTimerRef.current !== null) {
        window.clearTimeout(fxTimerRef.current);
      }
    };
  }, [announceCard, motionMode, triggerRarityFx]);

  const goTo = useCallback(
    async (target: number, direction?: number) => {
      if (busyRef.current || target < 0 || target >= total || target === idx) {
        return;
      }
      busyRef.current = true;
      const d = direction ?? (target > idx ? 1 : -1);
      setDir(d);

      if (motionMode !== 'none') {
        setPhase('out');
        await wait(motionDuration(200, motionMode));
      }

      if (!aliveRef.current) return;
      setIdx(target);
      setMaxSeen((prev) => Math.max(prev, target));
      setSeen((prev) => ({ ...prev, [target]: true }));
      setPhase('in');
      announceCard(target);
      triggerRarityFx(target);
      busyRef.current = false;
    },
    [announceCard, idx, motionMode, total, triggerRarityFx],
  );

  const handleFinish = useCallback(async () => {
    if (maxSeen < total - 1 || busyRef.current) return;
    busyRef.current = true;
    if (motionMode !== 'none') {
      setFadingOut(true);
      await wait(motionDuration(300, motionMode));
    }
    if (!aliveRef.current) return;
    onFinish(opening.id);
  }, [maxSeen, motionMode, onFinish, opening.id, total]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        void goTo(idx + 1, 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        void goTo(idx - 1, -1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goTo, idx]);

  const drawn = opening.cards[idx];
  const card = BY_ID[drawn.id];
  const finished = maxSeen >= total - 1;
  const remaining = total - 1 - idx;
  const mainLabel = finished
    ? 'Continuer'
    : remaining === 1
      ? 'Encore 1 carte'
      : `Encore ${remaining} cartes`;

  const isDarkPack = opening.packKind === 'ulco_dark';

  return (
    <div
      className={`stage on${fadingOut ? ' fadeout' : ''}${isDarkPack ? ' ulco-dark' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Révélation des cartes"
    >
      {isDarkPack && (
        <div className="ghost-layer" aria-hidden="true">
          {[
            { cls: 'g1' },
            { cls: 'g2' },
            { cls: 'g3' },
            { cls: 'g4' },
            { cls: 'g5' },
          ].map((g) => (
            <svg key={g.cls} className={`ghost ${g.cls}`} viewBox="0 0 40 44">
              <path
                d="M20 4C11 4 6 11 6 20v19l4.5-4 4.5 4 5-4 5 4 4.5-4 4.5 4V20C34 11 29 4 20 4z"
                fill="currentColor"
              />
              <circle cx="15" cy="18" r="2.4" fill="#180609" />
              <circle cx="25" cy="18" r="2.4" fill="#180609" />
              <ellipse cx="20" cy="25" rx="2.2" ry="3.2" fill="#180609" />
            </svg>
          ))}
        </div>
      )}

      <div className="rv">
        <p className="rv-count">
          {opening.packKind === 'objets'
            ? 'Les objets · '
            : isDarkPack
              ? 'La face sombre de l’ULCO · '
              : ''}
          Carte <b>{idx + 1}</b> / {total}
        </p>

        <div className="rv-card">
          {phase === 'placeholder' ? (
            <div className="rv-ph" />
          ) : (
            <div
              key={`${idx}-${phase}`}
              className={`rv-face ${phase}`}
              style={
                {
                  '--dx': `${dir * 36}px`,
                  '--ry': `${dir * 14}deg`,
                } as React.CSSProperties
              }
            >
              <CardFace
                card={card}
                isNew={drawn.isNew}
                isDuplicate={!drawn.isNew}
                play={playFx}
              />
            </div>
          )}
        </div>

        <div className="rv-ctrl">
          <button
            className="arrow"
            disabled={idx === 0}
            aria-label="Carte précédente"
            onClick={() => void goTo(idx - 1, -1)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>

          <div className="dots">
            {opening.cards.map((c, i) => (
              <button
                key={c.id}
                className={`dot${i === idx ? ' cur' : seen[i] ? ' seen' : ''}`}
                aria-label={`Carte ${i + 1} sur ${total}`}
                aria-current={i === idx ? 'true' : undefined}
                onClick={() => void goTo(i)}
              >
                <i />
              </button>
            ))}
          </div>

          <button
            className="arrow nx"
            disabled={idx >= total - 1}
            aria-label="Carte suivante"
            onClick={() => void goTo(idx + 1, 1)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <button
          className={`rv-main${finished ? ' go' : ''}`}
          onClick={() => {
            if (finished) {
              void handleFinish();
            } else {
              void goTo(idx + 1, 1);
            }
          }}
        >
          {mainLabel}
        </button>
      </div>
    </div>
  );
}
