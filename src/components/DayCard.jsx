import { Lock, Sparkles, Check, Gift } from 'lucide-react';

const ETIQUETA_TIPO = {
  carta: 'Carta',
  cupon: 'Cupón',
  foto: 'Polaroid',
  cancion: 'Canción',
  sorpresa: 'Sorpresa',
  pista: 'Pista',
};

export default function DayCard({
  regalo,
  estadoDia,
  abierto,
  canjeado,
  sacudiendo,
  onClick,
}) {
  const { desbloqueado, esHoy, diasRestantes } = estadoDia;
  const esFinal = Boolean(regalo.esGranFinal);
  const tema = regalo.estilo || 'cielo';

  const clases = [
    'day-card',
    `theme-${tema}`,
    !desbloqueado ? 'is-locked' : abierto ? 'is-opened' : 'is-ready',
    esHoy && desbloqueado ? 'is-today' : '',
    esFinal ? 'is-finale' : '',
    sacudiendo ? 'wiggle' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={clases}
      onClick={onClick}
      aria-label={`Día ${regalo.dia}: ${
        desbloqueado ? regalo.titulo : `Bloqueado, faltan ${diasRestantes} días`
      }`}
    >
      <div className="day-card-top">
        <span className="day-number-ornament">{regalo.dia}</span>

        {!desbloqueado ? (
          <span className="day-status-pill pill-locked">
            <Lock size={12} /> {diasRestantes === 1 ? 'Mañana' : `En ${diasRestantes}d`}
          </span>
        ) : abierto ? (
          <span className="day-status-pill pill-opened">
            <Check size={12} /> {canjeado ? 'Canjeado' : 'Abierto'}
          </span>
        ) : (
          <span className="day-status-pill pill-ready">
            <Sparkles size={12} /> {esHoy ? '¡Hoy!' : '¡Ábreme!'}
          </span>
        )}
      </div>

      <div className="day-card-center">
        <div className="day-emoji-bubble" aria-hidden="true">
          {!desbloqueado ? (esFinal ? '🎄' : '❄️') : abierto ? regalo.icono || '🎁' : '🎁'}
        </div>

        <div>
          <h3 className="day-card-title">
            {!desbloqueado
              ? esFinal
                ? 'Gran Sorpresa de Nochebuena'
                : 'Regalo secreto'
              : abierto
              ? regalo.titulo
              : esFinal
              ? '¡Llegó el Día 24! Ábrelo'
              : '¡Toca para desenvolver!'}
          </h3>
          <p className="day-card-sub">
            {!desbloqueado
              ? `${regalo.dia} de diciembre`
              : abierto
              ? regalo.subtitulo
              : `${regalo.dia} de diciembre · Listo para ti`}
          </p>
        </div>
      </div>

      <div className="day-card-footer">
        <span>
          {!desbloqueado
            ? 'Esperando medianoche'
            : abierto
            ? ETIQUETA_TIPO[regalo.tipo] || 'Regalo'
            : esFinal
            ? 'Especial Nochebuena ✨'
            : 'Desenvolver regalo'}
        </span>
        <span aria-hidden="true">
          {!desbloqueado ? '☁️' : abierto ? 'Volver a ver →' : <Gift size={15} />}
        </span>
      </div>
    </button>
  );
}
