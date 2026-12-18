import { CONFIG } from '../data/catalog';
import type { PackKind } from '../types/atlas';
import { PackSvg } from './PackSvg';

interface HomeViewProps {
  available: number;
  packKind: PackKind;
  nextLabel: string;
  countdown: string;
  hasPending: boolean;
  openingPhase: 'idle' | 'dim' | 'gone';
  justReturned: boolean;
  onOpen: () => void;
  onResume: () => void;
  onHow: () => void;
}

export function HomeView({
  available,
  packKind,
  nextLabel,
  countdown,
  hasPending,
  openingPhase,
  justReturned,
  onOpen,
  onResume,
  onHow,
}: HomeViewProps) {
  const cap = CONFIG.STOCK_CAP_BOOSTERS;
  const isLoading = openingPhase !== 'idle';
  const showPack = isLoading || available > 0;
  const isObjets = showPack && packKind === 'objets';
  const isDark = showPack && packKind === 'ulco_dark';
  const activeVariant: PackKind = isObjets
    ? 'objets'
    : isDark
      ? 'ulco_dark'
      : 'classic';

  const sectionClass = [
    'home',
    openingPhase === 'dim' ? 'dim' : '',
    openingPhase === 'gone' ? 'dim gone' : '',
    justReturned && openingPhase === 'idle' ? 'fadein' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="wrap">
      <section className={sectionClass}>
        <h1>
          {isObjets
            ? 'Paquet Les objets'
            : isDark
              ? 'La face sombre de l’ULCO'
              : 'Ouvrir un paquet'}
        </h1>
        <p className="sub">
          {isObjets
            ? `Paquet spécial · Découvrez ${CONFIG.OBJET_CARDS_PER_BOOSTER} cartes Objets`
            : isDark
              ? `Paquet spécial · Découvrez ${CONFIG.DARK_CARDS_PER_BOOSTER} cartes Face sombre`
              : `Découvrez ${CONFIG.CARDS_PER_BOOSTER} cartes Master Paul`}
        </p>
        <button className="link" onClick={onHow}>
          Comment ça marche &amp; chances de tirage ?
        </button>

        <div
          className={`pk${available < 1 ? ' empty' : ''}${isObjets ? ' objets' : ''}${isDark ? ' ulco-dark' : ''}`}
        >
          <PackSvg variant={activeVariant} />
        </div>

        <button
          className={`open${available < 1 ? ' off' : ''}${isLoading ? ' loading' : ''}${isObjets ? ' objets' : ''}${isDark ? ' ulco-dark' : ''}`}
          disabled={available < 1 || isLoading}
          onClick={onOpen}
        >
          {isLoading
            ? 'Ouverture…'
            : isObjets
              ? 'Ouvrir · Les objets'
              : isDark
                ? 'Ouvrir · Face sombre'
                : 'Ouvrir'}
        </button>

        <div className="panel" role="status">
          <div className="cnt">
            <b>{available}</b> / {cap}
          </div>
          <div className="lbl">
            {available > 1 ? 'paquets disponibles' : 'paquet disponible'}
          </div>
          <div className="nxt">
            Prochain paquet dans <b>{countdown}</b> (à <b>{nextLabel}</b>)
          </div>
        </div>

        {available >= cap && (
          <p className="warnline">
            Ton stock est plein : ouvre un paquet pour ne pas perdre les
            prochains.
          </p>
        )}

        {hasPending && (
          <button className="pending" onClick={onResume}>
            Un paquet t’attend : révéler mes cartes
          </button>
        )}
      </section>
    </div>
  );
}
