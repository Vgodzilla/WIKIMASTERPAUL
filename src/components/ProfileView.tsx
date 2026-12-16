import { useMemo, useRef, useState } from 'react';
import { BY_ID, CATALOG, THEMES, VIT_MAX } from '../data/catalog';
import {
  initials,
  isValidPseudonym,
  sinceLabel,
  themeOf,
} from '../lib/game';
import { sanitizeBannerUrl } from '../lib/cloudSync';
import type {
  AtlasCard,
  CollectionEntry,
  UserProfile,
} from '../types/atlas';
import { CardFace } from './CardFace';

interface ProfileViewProps {
  pseudonym: string | null;
  slot0Start: number;
  profile: UserProfile;
  collection: Record<string, CollectionEntry>;
  cloudEnabled: boolean;
  accountEmail: string | null;
  onOpenAuth: () => void;
  onSignOut: () => void;
  onSaveProfile: (pseudonym: string, nextProfile: UserProfile) => void;
  onOpenCard: (cardId: string, list: AtlasCard[]) => void;
  onGoCollection: () => void;
  onAnnounce: (msg: string) => void;
}

interface ProfileDraft {
  pseudonym: string;
  group: string;
  bio: string;
  theme: string;
  banner: string | null;
}

export function ProfileView({
  pseudonym,
  slot0Start,
  profile,
  collection,
  cloudEnabled,
  accountEmail,
  onOpenAuth,
  onSignOut,
  onSaveProfile,
  onOpenCard,
  onGoCollection,
  onAnnounce,
}: ProfileViewProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<ProfileDraft | null>(null);
  const [err, setErr] = useState('');
  const [vitOpen, setVitOpen] = useState(false);
  const [vitName, setVitName] = useState(profile.vitrine.name);
  const [vitIds, setVitIds] = useState<string[]>([]);

  const fileRef = useRef<HTMLInputElement | null>(null);

  const ownedCards = useMemo(
    () => CATALOG.filter((c) => Boolean(collection[c.id])),
    [collection],
  );

  const vitrineCards = useMemo(
    () =>
      (profile.vitrine.ids || [])
        .filter((id) => Boolean(collection[id] && BY_ID[id]))
        .map((id) => BY_ID[id]),
    [collection, profile.vitrine.ids],
  );

  const activeTheme = themeOf(editing && draft ? draft.theme : profile.theme);
  const activeBanner = sanitizeBannerUrl(
    editing && draft ? draft.banner : profile.banner,
  );
  const displayName = editing && draft ? draft.pseudonym : pseudonym || '';
  const gotCount = ownedCards.length;
  const stats = `${gotCount} ${
    gotCount > 1 ? 'cartes découvertes' : 'carte découverte'
  } · Depuis ${sinceLabel(slot0Start)}`;

  const startEdit = () => {
    setDraft({
      pseudonym: pseudonym || '',
      group: profile.group,
      bio: profile.bio,
      theme: profile.theme,
      banner: profile.banner,
    });
    setErr('');
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
    setDraft(null);
    setErr('');
  };

  const saveEdit = () => {
    if (!draft) return;
    const trimmed = draft.pseudonym.trim();
    if (!isValidPseudonym(trimmed)) {
      setErr(
        'Pseudonyme : entre 3 et 20 caractères (lettres, chiffres, espace, tiret).',
      );
      return;
    }
    onSaveProfile(trimmed, {
      ...profile,
      group: draft.group.trim().slice(0, 60),
      bio: draft.bio.slice(0, 300),
      theme: draft.theme,
      banner: draft.banner,
    });
    setEditing(false);
    setDraft(null);
    setErr('');
    onAnnounce('Profil enregistré.');
  };

  const handleBannerChange = (file: File | undefined) => {
    if (!file || !/^image\//.test(file.type)) {
      setErr('Choisis un fichier image.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const W = 1600;
        const H = 400;
        const canvas = document.createElement('canvas');
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const sc = Math.max(W / img.width, H / img.height);
        const w = img.width * sc;
        const h = img.height * sc;
        ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
        setDraft((prev) => (prev ? { ...prev, banner: dataUrl } : prev));
        setErr('');
      };
      img.onerror = () => setErr('Image illisible.');
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const openVitrineModal = () => {
    setVitName(profile.vitrine.name);
    setVitIds(profile.vitrine.ids.filter((id) => Boolean(collection[id])));
    setVitOpen(true);
  };

  const toggleVitCard = (id: string) => {
    setVitIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= VIT_MAX) return prev;
      return [...prev, id];
    });
  };

  const saveVitrine = () => {
    const cleanName = vitName.trim().slice(0, 30) || 'Vitrine 1';
    onSaveProfile(pseudonym || '', {
      ...profile,
      vitrine: { name: cleanName, ids: vitIds },
    });
    setVitOpen(false);
    onAnnounce('Vitrine enregistrée.');
  };

  return (
    <div
      className="pf"
      style={{ '--tc': activeTheme.c } as React.CSSProperties}
    >
      <h1>Mon Profil</h1>

      <section className="pf-ban" aria-label="Profil">
        {activeBanner ? (
          <div
            className="bn"
            style={{ backgroundImage: `url("${activeBanner}")` }}
          />
        ) : (
          <div />
        )}

        {editing && draft ? (
          <>
            <div className="pf-tools">
              <button
                className="pf-btn"
                onClick={() => fileRef.current?.click()}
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
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <circle cx="9" cy="10" r="1.6" />
                  <path d="M21 16l-5-5-9 9" />
                </svg>
                {activeBanner ? 'Changer la bannière' : 'Ajouter une bannière'}
              </button>

              {activeBanner && (
                <button
                  className="pf-btn"
                  onClick={() =>
                    setDraft((prev) => (prev ? { ...prev, banner: null } : prev))
                  }
                >
                  Retirer
                </button>
              )}

              <button className="pf-btn" onClick={cancelEdit}>
                Annuler
              </button>
              <button className="pf-btn go" onClick={saveEdit}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12.5l4.5 4.5L19 7" />
                </svg>
                Terminer
              </button>

              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => handleBannerChange(e.target.files?.[0])}
              />
            </div>

            <div className="pf-av">{initials(displayName)}</div>

            <div className="pf-edit">
              <label>
                Pseudonyme
                <input
                  maxLength={20}
                  autoComplete="off"
                  value={draft.pseudonym}
                  onChange={(e) =>
                    setDraft({ ...draft, pseudonym: e.target.value })
                  }
                />
              </label>

              <label>
                Groupe / Classe (facultatif)
                <input
                  maxLength={60}
                  autoComplete="off"
                  placeholder="Ex. Master 1 Urbanisme"
                  value={draft.group}
                  onChange={(e) =>
                    setDraft({ ...draft, group: e.target.value })
                  }
                />
              </label>

              <label>
                Bio
                <textarea
                  maxLength={300}
                  placeholder="Écris ta bio : ce que tu collectionnes, ce que tu recherches..."
                  value={draft.bio}
                  onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                />
              </label>
              <span className="cnt">{draft.bio.length} / 300</span>

              <div className="pf-theme">
                <div className="th">
                  <span>Thème</span>
                  <b>{activeTheme.label}</b>
                </div>
                <div className="sw-row">
                  {THEMES.map((t) => (
                    <button
                      key={t.id}
                      className="sw"
                      aria-pressed={t.id === draft.theme}
                      aria-label={`Thème ${t.label}`}
                      onClick={() => setDraft({ ...draft, theme: t.id })}
                    >
                      <i style={{ background: t.c }} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pf-err" role="alert">
                {err}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="pf-tools">
              {cloudEnabled &&
                (accountEmail ? (
                  <button className="pf-btn" onClick={onSignOut}>
                    Déconnexion
                  </button>
                ) : (
                  <button className="pf-btn go" onClick={onOpenAuth}>
                    Se connecter
                  </button>
                ))}
              <button className="pf-btn" onClick={startEdit}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z" />
                </svg>
                Personnaliser
              </button>
            </div>

            <div className="pf-av">{initials(displayName)}</div>
            <h2 className="pf-name">{displayName}</h2>
            {profile.group && (
              <p className="pf-group">Groupe : {profile.group}</p>
            )}
            <p className="pf-stats">{stats}</p>
            {profile.bio ? (
              <p className="pf-bio">{profile.bio}</p>
            ) : (
              <div className="pf-prompt">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 4l1.6 4.4L15 10l-4.4 1.6L9 16l-1.6-4.4L3 10l4.4-1.6zM17 13l.9 2.1L20 16l-2.1.9L17 19l-.9-2.1L14 16l2.1-.9z" />
                </svg>
                <span>
                  Ajoute une bannière, une bio et ton groupe pour personnaliser
                  ton profil.
                </span>
              </div>
            )}
          </>
        )}
      </section>

      <section className="pf-vit" aria-label="Vitrine">
        <h2>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4v2a4 4 0 0 0 4 4M16 6h4v2a4 4 0 0 1-4 4M12 14v4M8 21h8M10 18h4" />
          </svg>
          Vitrine
        </h2>

        <div className="vit-sub">
          <span>{profile.vitrine.name}</span>
          <button aria-label="Modifier la vitrine" onClick={openVitrineModal}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z" />
            </svg>
          </button>
        </div>

        <div className="vit-cards">
          {vitrineCards.length > 0 ? (
            vitrineCards.map((card) => (
              <button
                key={card.id}
                className="card-btn"
                aria-label={`Ouvrir la fiche : ${card.name}`}
                onClick={() => onOpenCard(card.id, vitrineCards)}
              >
                <CardFace card={card} coll />
              </button>
            ))
          ) : (
            <div className="vit-empty">
              <p>Ta vitrine est vide pour l’instant.</p>
              {ownedCards.length > 0 ? (
                <>
                  <p>
                    Choisis jusqu’à {VIT_MAX} cartes de ta collection à mettre
                    en avant.
                  </p>
                  <button className="pf-btn" onClick={openVitrineModal}>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z" />
                    </svg>
                    Choisir des cartes
                  </button>
                </>
              ) : (
                <p>
                  Ouvre un paquet pour découvrir des cartes à mettre en avant.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      <button className="pf-coll" onClick={onGoCollection}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z" />
        </svg>
        Ma Collection
      </button>

      {vitOpen && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label="Modifier la vitrine"
        >
          <div className="modal-in wide">
            <h2>Ma vitrine</h2>
            <label className="block text-[13.5px] font-semibold text-[#cfd4d1]">
              Nom de la vitrine
              <input
                maxLength={30}
                autoComplete="off"
                value={vitName}
                onChange={(e) => setVitName(e.target.value)}
              />
            </label>

            <p className="mt-2.5 text-[var(--soft)]">
              {vitIds.length} / {VIT_MAX} cartes choisies
            </p>

            {ownedCards.length > 0 ? (
              <div className="pick-grid">
                {ownedCards.map((card) => {
                  const selected = vitIds.includes(card.id);
                  const disabled = vitIds.length >= VIT_MAX && !selected;
                  return (
                    <button
                      key={card.id}
                      className={`pick${selected ? ' on' : ''}`}
                      aria-pressed={selected}
                      aria-label={card.name}
                      disabled={disabled}
                      onClick={() => toggleVitCard(card.id)}
                    >
                      <CardFace card={card} coll />
                      <span className="chk">✓</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="empty py-6">
                Tu n’as encore aucune carte à mettre en vitrine.
              </p>
            )}

            <div className="mbtns">
              <button
                className="btn sec"
                onClick={() => setVitOpen(false)}
              >
                Annuler
              </button>
              <button className="btn" onClick={saveVitrine}>
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
