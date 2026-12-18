import { useCallback, useEffect, useRef, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { CardSheet } from './components/CardSheet';
import { CollectionView } from './components/CollectionView';
import { HomeView } from './components/HomeView';
import { ProfileView } from './components/ProfileView';
import { RevealStage } from './components/RevealStage';
import { CATALOG, CONFIG, DRAW, RAR } from './data/catalog';
import {
  loadCloudState,
  syncBoosterOpeningToCloud,
  syncProfileToCloud,
} from './lib/cloudSync';
import {
  applyDevTestPackGrant,
  drawBooster,
  isValidPseudonym,
  loadState,
  motionDuration,
  nextSlotCountdown,
  nextSlotLabel,
  performOpenBooster,
  progressPct,
  resolveMotion,
  saveState,
  syncSlots,
  wait,
} from './lib/game';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import type {
  AppState,
  AtlasCard,
  BoosterOpening,
  CollectionFilters,
  PackKind,
  RarityId,
  TabId,
  UserProfile,
} from './types/atlas';

type ActiveModal = null | 'pseudo' | 'how' | 'auth';

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [tab, setTab] = useState<TabId>('paquets');
  const [filters, setFilters] = useState<CollectionFilters>({
    rar: null,
    cat: '',
    q: '',
    sort: '',
    page: 1,
  });
  const [countdown, setCountdown] = useState(() => nextSlotCountdown(state));

  const [userId, setUserId] = useState<string | null>(null);
  const [accountEmail, setAccountEmail] = useState<string | null>(null);

  const [openingPhase, setOpeningPhase] = useState<'idle' | 'dim' | 'gone'>(
    'idle',
  );
  const [openingPackKind, setOpeningPackKind] = useState<PackKind | null>(null);
  const [activeReveal, setActiveReveal] = useState<BoosterOpening | null>(null);
  const [justReturned, setJustReturned] = useState(false);

  const [sheetState, setSheetState] = useState<{
    cards: AtlasCard[];
    index: number;
  } | null>(null);

  const [modal, setModal] = useState<ActiveModal>(() =>
    state.pseudonym ? null : 'pseudo',
  );
  const [pseudoInput, setPseudoInput] = useState('');
  const [pseudoErr, setPseudoErr] = useState('');
  const [liveMsg, setLiveMsg] = useState('');

  const mainRef = useRef<HTMLElement | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;
  const userIdRef = useRef(userId);
  userIdRef.current = userId;

  const motionMode = resolveMotion(state.settings.motion);

  const announce = useCallback((text: string) => {
    setLiveMsg('');
    window.setTimeout(() => setLiveMsg(text), 30);
  }, []);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    const cls = document.documentElement.classList;
    cls.remove('m-full', 'm-reduced', 'm-none');
    cls.add(`m-${motionMode}`);
  }, [motionMode]);

  // Connexion & synchronisation Supabase Auth + PostgreSQL
  useEffect(() => {
    if (!supabase) return;
    let cancelled = false;

    const hydrateSession = async (uid: string, email: string | null) => {
      setUserId(uid);
      setAccountEmail(email);
      try {
        const cloudState = applyDevTestPackGrant(
          await loadCloudState(uid, stateRef.current),
          'cloud',
        );
        if (cancelled) return;
        setState(cloudState);
        if (cloudState.pseudonym) {
          setModal((m) => (m === 'pseudo' ? null : m));
        }
      } catch (err) {
        if (!cancelled) {
          announce(
            err instanceof Error
              ? err.message
              : 'Impossible de synchroniser les données.',
          );
        }
      }
    };

    void supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user;
      if (user && !cancelled) {
        void hydrateSession(user.id, user.email ?? null);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user;
      if (user) {
        void hydrateSession(user.id, user.email ?? null);
      } else {
        setUserId(null);
        setAccountEmail(null);
      }
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [announce]);

  // Synchronise les créneaux de 30 minutes et met à jour le compte à rebours
  useEffect(() => {
    const tick = () => {
      setState((prev) => {
        const res = syncSlots(prev);
        if (res.changed && userIdRef.current) {
          void syncProfileToCloud(userIdRef.current, res.state).catch(() => {
            // La synchronisation reprendra au prochain changement
          });
        }
        return res.changed ? res.state : prev;
      });
      setCountdown(nextSlotCountdown(stateRef.current));
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Compatibilité debug window.__atlas
  useEffect(() => {
    (window as unknown as Record<string, unknown>).__atlas = {
      progressPct: () => progressPct(stateRef.current.collection),
      drawBooster,
      DRAW,
      CONFIG,
      CATALOG,
      getState: () => stateRef.current,
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modal && modal !== 'pseudo') {
        setModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal]);

  const handleTabChange = (nextTab: TabId) => {
    if (openingPhase !== 'idle' || activeReveal) return;
    setJustReturned(false);
    setState((prev) => {
      const res = syncSlots(prev);
      return res.changed ? res.state : prev;
    });
    setTab(nextTab);
    if (mainRef.current) mainRef.current.scrollTop = 0;
  };

  const handleOpenBooster = async () => {
    if (openingPhase !== 'idle' || activeReveal) return;
    const res = performOpenBooster(stateRef.current);
    if (!res) return;

    setOpeningPackKind(res.opening.packKind ?? 'classic');
    setState(res.nextState);
    if (userIdRef.current) {
      const newCardIds = res.opening.cards
        .filter((c) => c.isNew)
        .map((c) => c.id);
      void syncBoosterOpeningToCloud(
        userIdRef.current,
        newCardIds,
        res.opening.at,
        res.nextState,
      ).catch(() => {
        announce('Paquet enregistré localement ; synchronisation à réessayer.');
      });
    }

    setJustReturned(false);
    setOpeningPhase('dim');
    await wait(motionDuration(520, motionMode));
    setOpeningPhase('gone');
    await wait(motionDuration(520, motionMode));
    setActiveReveal(res.opening);
  };

  const handleResumeOpening = () => {
    const pending = state.openings.find((o) => !o.revealed);
    if (!pending || activeReveal) return;
    setActiveReveal(pending);
  };

  const handleFinishReveal = useCallback(
    (openingId: string) => {
      setState((prev) => ({
        ...prev,
        openings: prev.openings.map((o) =>
          o.id === openingId ? { ...o, revealed: true } : o,
        ),
      }));
      setActiveReveal(null);
      setOpeningPhase('idle');
      setOpeningPackKind(null);
      setTab('paquets');
      setJustReturned(true);
      announce(
        `Ouverture terminée. ${stateRef.current.available} paquets disponibles.`,
      );
    },
    [announce],
  );

  const handleSubmitPseudo = () => {
    const trimmed = pseudoInput.trim();
    if (!isValidPseudonym(trimmed)) {
      setPseudoErr(
        'Entre 3 et 20 caractères : lettres, chiffres, espace, tiret.',
      );
      return;
    }
    const nextState: AppState = { ...stateRef.current, pseudonym: trimmed };
    setState(nextState);
    if (userIdRef.current) {
      void syncProfileToCloud(userIdRef.current, nextState).catch(() => {
        announce('Pseudonyme enregistré localement.');
      });
    }
    setPseudoErr('');
    setModal(null);
  };

  const handleSaveProfile = (
    nextPseudonym: string,
    nextProfile: UserProfile,
  ) => {
    const nextState: AppState = {
      ...stateRef.current,
      pseudonym: nextPseudonym || stateRef.current.pseudonym,
      profile: nextProfile,
    };
    setState(nextState);
    if (userIdRef.current) {
      void syncProfileToCloud(userIdRef.current, nextState).catch(() => {
        announce('Profil enregistré localement.');
      });
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    announce('Déconnecté.');
  };

  const handleOpenCardSheet = (cardId: string, list: AtlasCard[]) => {
    const ownedList = list.filter((c) => Boolean(state.collection[c.id]));
    const index = Math.max(
      0,
      ownedList.findIndex((c) => c.id === cardId),
    );
    if (ownedList.length > 0) {
      setSheetState({ cards: ownedList, index });
    }
  };

  const hasPending = state.openings.some((o) => !o.revealed);

  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <symbol id="star" viewBox="0 0 24 24">
          <path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z" />
        </symbol>
      </svg>

      {!userId && (
        <span
          className="demo-tag"
          title="Sauvegarde locale sur cet appareil"
        >
          LOCAL
        </span>
      )}

      <div id="app">
        <main ref={mainRef} tabIndex={-1}>
          {tab === 'paquets' && (
            <HomeView
              available={state.available}
              packKind={
                openingPackKind ??
                (state.available > 0
                  ? (state.nextPackKind ?? 'classic')
                  : 'classic')
              }
              nextLabel={nextSlotLabel(state)}
              countdown={countdown}
              hasPending={hasPending}
              openingPhase={openingPhase}
              justReturned={justReturned}
              onOpen={() => void handleOpenBooster()}
              onResume={handleResumeOpening}
              onHow={() => setModal('how')}
            />
          )}

          {tab === 'collection' && (
            <CollectionView
              collection={state.collection}
              filters={filters}
              motionMode={motionMode}
              onFiltersChange={setFilters}
              onOpenCard={handleOpenCardSheet}
              onGoHome={() => handleTabChange('paquets')}
              onAnnounce={announce}
              onScrollTop={() => {
                if (mainRef.current) mainRef.current.scrollTop = 0;
              }}
            />
          )}

          {tab === 'profil' && (
            <ProfileView
              pseudonym={state.pseudonym}
              slot0Start={state.slot0Start}
              profile={state.profile}
              collection={state.collection}
              cloudEnabled={isSupabaseConfigured}
              accountEmail={accountEmail}
              onOpenAuth={() => setModal('auth')}
              onSignOut={() => void handleSignOut()}
              onSaveProfile={handleSaveProfile}
              onOpenCard={handleOpenCardSheet}
              onGoCollection={() => handleTabChange('collection')}
              onAnnounce={announce}
            />
          )}
        </main>

        <nav className="tabs" aria-label="Navigation principale">
          <button
            aria-current={tab === 'paquets' ? 'page' : undefined}
            onClick={() => handleTabChange('paquets')}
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
              <path d="M7 3h10l-1 3.5v11L17 21H7l1-3.5v-11z" />
              <path d="M10 11.5h4" />
            </svg>
            Paquets
          </button>

          <button
            aria-current={tab === 'collection' ? 'page' : undefined}
            onClick={() => handleTabChange('collection')}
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
              <path d="M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3zM21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z" />
            </svg>
            Collection
          </button>

          <button
            aria-current={tab === 'profil' ? 'page' : undefined}
            onClick={() => handleTabChange('profil')}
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
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
            </svg>
            Profil
          </button>
        </nav>
      </div>

      {sheetState && (
        <CardSheet
          cards={sheetState.cards}
          index={sheetState.index}
          collection={state.collection}
          motionMode={motionMode}
          onIndexChange={(nextIndex) =>
            setSheetState((prev) =>
              prev ? { ...prev, index: nextIndex } : null,
            )
          }
          onClose={() => setSheetState(null)}
        />
      )}

      {activeReveal && (
        <RevealStage
          opening={activeReveal}
          collection={state.collection}
          motionMode={motionMode}
          onFinish={handleFinishReveal}
          onAnnounce={announce}
        />
      )}

      {modal === 'pseudo' && (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="modal-in">
            <h2>Choisis ton pseudonyme</h2>
            <p>
              Il sert seulement à personnaliser ton espace. Aucune autre
              information n’est demandée.
            </p>
            <input
              maxLength={20}
              autoComplete="off"
              autoFocus
              aria-label="Pseudonyme"
              placeholder="Entre 3 et 20 caractères"
              value={pseudoInput}
              onChange={(e) => setPseudoInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSubmitPseudo();
              }}
            />
            <div className="err" role="alert">
              {pseudoErr}
            </div>
            <button className="btn" onClick={handleSubmitPseudo}>
              Commencer
            </button>
            {isSupabaseConfigured && (
              <button
                type="button"
                className="mt-3 w-full py-2 text-center text-sm font-medium text-[#5ec8f8]"
                onClick={() => setModal('auth')}
              >
                J’ai déjà un compte · Me connecter
              </button>
            )}
          </div>
        </div>
      )}

      {modal === 'auth' && isSupabaseConfigured && (
        <AuthModal
          onClose={() => setModal(state.pseudonym ? null : 'pseudo')}
          onSuccess={announce}
        />
      )}

      {modal === 'how' && (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal(null);
          }}
        >
          <div className="modal-in">
            <h2>Comment ça marche ?</h2>
            <ol className="mb-3 list-decimal pl-5 text-sm">
              <li>
                Chaque nouveau joueur commence avec{' '}
                <b>{CONFIG.INITIAL_BOOSTERS} paquets offerts</b>, puis reçoit{' '}
                <b>1 paquet toutes les 30 minutes</b> (stock maximum :{' '}
                {CONFIG.STOCK_CAP_BOOSTERS} paquets, soit{' '}
                {CONFIG.STOCK_CAP_CARDS} cartes en attente).
              </li>
              <li>
                Chaque paquet contient <b>{CONFIG.CARDS_PER_BOOSTER} cartes</b>{' '}
                tirées aléatoirement parmi tout le catalogue (la 5e carte est
                garantie Peu commune ou plus ; les cartes <b>PRIME</b> tombent
                en moyenne 1 fois tous les 40 paquets).
              </li>
              <li>
                <b>Paquet spécial « Les objets »</b> (jaune pâle) : à chaque
                paquet, tu as <b>{CONFIG.OBJET_BOOSTER_PCT} %</b> de chance de
                tomber sur ce booster contenant{' '}
                <b>{CONFIG.OBJET_CARDS_PER_BOOSTER} cartes Objets</b> exclusives.
              </li>
              <li>
                <b>Paquet spécial « La face sombre de l’ULCO »</b> (noir et
                rouge) : <b>1 chance sur {CONFIG.DARK_BOOSTER_DENOM}</b> de
                tomber sur ce booster contenant{' '}
                <b>{CONFIG.DARK_CARDS_PER_BOOSTER} cartes Face sombre</b>{' '}
                exclusives.
              </li>
              <li>
                Les doublons peuvent tomber au tirage, mais ne s’accumulent pas
                dans ta collection : seul un exemplaire est conservé.
              </li>
            </ol>

            <h3 className="mb-2 mt-3 text-sm font-bold text-[#f3f5f4]">
              Chances de tirage par rareté
            </h3>
            <table className="w-full border-collapse text-left text-xs text-[#cfd3d1]">
              <thead>
                <tr className="border-b border-[#202522] text-[#7e807f]">
                  <th className="py-1.5">Rareté</th>
                  <th className="py-1.5 text-right">Cartes 1–4</th>
                  <th className="py-1.5 text-right">5e carte</th>
                </tr>
              </thead>
              <tbody>
                {([1, 2, 3, 4, 5, 6, 7] as RarityId[]).map((r, idx) => {
                  const fmtPct = (v: number) =>
                    (v / 10000).toLocaleString('fr-FR', {
                      maximumFractionDigits: 1,
                    });
                  return (
                    <tr
                      key={r}
                      className={`border-b border-[#202522]/70${
                        r === 7 ? ' font-semibold text-[#f3f5f4]' : ''
                      }`}
                    >
                      <td className="py-1.5 font-medium">
                        {RAR[r].label} ({RAR[r].ab})
                      </td>
                      <td className="py-1.5 text-right tabular-nums">
                        {fmtPct(DRAW.standard[idx])} %
                      </td>
                      <td className="py-1.5 text-right tabular-nums text-[#5ec8f8]">
                        {fmtPct(DRAW.guaranteed[idx])} %
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <button className="btn mt-4" onClick={() => setModal(null)}>
              Compris
            </button>
          </div>
        </div>
      )}

      <div className="sr" aria-live="polite">
        {liveMsg}
      </div>
    </>
  );
}
