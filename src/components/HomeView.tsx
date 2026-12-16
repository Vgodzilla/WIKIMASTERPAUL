import { CONFIG } from '../data/catalog';
import { PackSvg } from './PackSvg';

interface HomeViewProps {
  available: number;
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
        <h1>Ouvrir un paquet</h1>
        <p className="sub">
          Découvrez {CONFIG.CARDS_PER_BOOSTER} cartes Master Paul
        </p>
        <button className="link" onClick={onHow}>
          Comment ça marche &amp; chances de tirage ?
        </button>

        <div className={`pk${available < 1 ? ' empty' : ''}`}>
          <PackSvg />
        </div>

        <button
          className={`open${available < 1 ? ' off' : ''}${isLoading ? ' loading' : ''}`}
          disabled={available < 1 || isLoading}
          onClick={onOpen}
        >
          {isLoading ? 'Ouverture…' : 'Ouvrir'}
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
