import { useEffect, useRef, useState } from 'react';
import { getCardScores } from '../lib/game';
import type { AtlasCard, CollectionEntry, MotionPref } from '../types/atlas';
import { CardFace } from './CardFace';

interface CardSheetProps {
  cards: AtlasCard[];
  index: number;
  collection: Record<string, CollectionEntry>;
  motionMode: MotionPref;
  onIndexChange: (nextIndex: number) => void;
  onClose: () => void;
}

export function CardSheet({
  cards,
  index,
  collection,
  motionMode,
  onIndexChange,
  onClose,
}: CardSheetProps) {
  const card = cards[index];
  const own = card ? collection[card.id] : undefined;

  const [tiltTransform, setTiltTransform] = useState('');
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setTiltTransform('');
    closeBtnRef.current?.focus();
  }, [index, card?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && index > 0) {
        onIndexChange(index - 1);
      } else if (e.key === 'ArrowRight' && index < cards.length - 1) {
        onIndexChange(index + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cards.length, index, onClose, onIndexChange]);

  if (!card || !own) return null;

  const r = card.rarity_id;
  const { prime, cool } = getCardScores(card);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (r < 3 || motionMode !== 'full') return;
    const b = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    setTiltTransform(
      `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`,
    );
  };

  return (
    <div
      className="sheet"
      role="dialog"
      aria-modal="true"
      aria-label="Détail de la carte"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet-in">
        <div className="sheet-head">
          <button
            ref={closeBtnRef}
            className="sheet-close"
            aria-label="Fermer la fiche"
            onClick={onClose}
          >
            ✕
          </button>

          {index > 0 && (
            <button
              className="sheet-nav prev"
              aria-label="Carte précédente"
              onClick={() => onIndexChange(index - 1)}
            >
              ‹
            </button>
          )}

          {index < cards.length - 1 && (
            <button
              className="sheet-nav next"
              aria-label="Carte suivante"
              onClick={() => onIndexChange(index + 1)}
            >
              ›
            </button>
          )}

          <div
            className="big-card"
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setTiltTransform('')}
            onPointerUp={() => setTiltTransform('')}
            onPointerCancel={() => setTiltTransform('')}
            style={{
              transform: tiltTransform || undefined,
              transition: tiltTransform ? undefined : 'transform 0.25s ease',
            }}
          >
            <CardFace card={card} live />
          </div>
        </div>

        <div className="info">
          <h2 className="text-center">{card.name}</h2>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#3a2618] bg-[#1b1511] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-2xl leading-none" aria-hidden="true">
                  🔥
                </span>
                <span className="font-mono text-2xl font-bold tabular-nums text-[#ff9f5a]">
                  {prime}
                  <span className="text-sm font-medium text-[#9e7c64]">
                    /100
                  </span>
                </span>
              </div>
              <div className="mt-2 text-sm font-semibold text-[#f3f5f4]">
                Score Prime
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#2a2019]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#ff7a3d] to-[#ffd166]"
                  style={{ width: `${prime}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[#1a2e3a] bg-[#11191e] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-2xl leading-none" aria-hidden="true">
                  😎
                </span>
                <span className="font-mono text-2xl font-bold tabular-nums text-[#5ec8f8]">
                  {cool}
                  <span className="text-sm font-medium text-[#64889c]">
                    /100
                  </span>
                </span>
              </div>
              <div className="mt-2 text-sm font-semibold text-[#f3f5f4]">
                Score Cool
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#18262e]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#38bdf8] to-[#818cf8]"
                  style={{ width: `${cool}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
