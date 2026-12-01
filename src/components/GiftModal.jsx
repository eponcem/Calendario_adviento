import { useEffect, useState } from 'react';
import {
  X,
  Ticket,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Check,
  Search,
  Heart,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  RaspaditaNavidena,
  FrascoRazones,
  GalletaFortuna,
  QuizPareja,
} from './InteractiveGifts';
import { cajitaMusica } from '../utils/musicBox';
import { formatearFechaCorta } from '../utils/dateEngine';

export default function GiftModal({
  regalo,
  cuponesCanjeados,
  onCanjearCupon,
  onDeshacerCanje,
  onClose,
  onPrev,
  onNext,
  tienePrev,
  tieneNext,
}) {
  const [mostrarPistaExtra, setMostrarPistaExtra] = useState(false);

  useEffect(() => {
    setMostrarPistaExtra(false);
  }, [regalo?.dia]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!regalo) return null;

  const renderCuponCard = (cupon, esDorado = false) => {
    const fechaCanje = cuponesCanjeados[cupon.codigo];
    const estaCanjeado = Boolean(fechaCanje);

    const handleCanjear = () => {
      cajitaMusica.tocarEfecto('canjear');
      confetti({
        particleCount: 70,
        spread: 78,
        origin: { y: 0.6 },
        colors: ['#e24c64', '#ebc69a', '#9fd0ff', '#ffcad4', '#ffffff'],
      });
      onCanjearCupon(cupon.codigo);
    };

    return (
      <div
        className={`coupon-ticket ${esDorado ? 'gold-coupon' : ''} ${
          estaCanjeado ? 'is-redeemed' : ''
        }`}
      >
        <div className="coupon-top-row">
          <span className="coupon-code">
            <Ticket size={13} style={{ verticalAlign: '-2px', marginRight: '4px' }} />
            {cupon.codigo}
          </span>
          {estaCanjeado && (
            <span className="redeem-stamp">
              <Check size={15} /> ¡CANJEADO! ♥
            </span>
          )}
        </div>

        <h3 className="coupon-title">{cupon.titulo}</h3>
        <p className="coupon-benefit">{cupon.beneficio}</p>

        <div className="coupon-meta">
          {cupon.validez && <span>✨ {cupon.validez}</span>}
          {cupon.condicion && <span>🎀 {cupon.condicion}</span>}
          {estaCanjeado && (
            <span style={{ color: 'var(--mint-500)', fontWeight: 800 }}>
              Canjeado el {formatearFechaCorta(fechaCanje)}
            </span>
          )}
        </div>

        {!estaCanjeado ? (
          <button type="button" className="action-btn" onClick={handleCanjear}>
            <Heart size={18} fill="currentColor" /> Marcar cupón como canjeado
          </button>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                padding: '10px 14px',
                borderRadius: '14px',
                background: 'var(--mint-100)',
                color: '#256c54',
                fontWeight: 800,
                fontSize: '0.92rem',
              }}
            >
              ¡Listo! Enséñame esta pantalla para cobrar tu regalo 💕
            </div>
            <button
              type="button"
              className="undo-link"
              onClick={() => onDeshacerCanje(cupon.codigo)}
            >
              ¿Lo tocaste sin querer? Volver a marcar como disponible
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gift-modal-title"
    >
      <div className={`modal-card ${regalo.esGranFinal ? 'finale-modal' : ''}`}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar regalo"
        >
          <X size={20} />
        </button>

        <div className="modal-header">
          <span className="modal-day-tag">
            <Sparkles size={14} /> Día {regalo.dia} de Diciembre
          </span>
          <h2 id="gift-modal-title" className="modal-title">
            {regalo.titulo}
          </h2>
          {regalo.subtitulo && <p className="modal-subtitle">{regalo.subtitulo}</p>}
        </div>

        {/* Ilustración opcional para cartas especiales (Día 1 y Día 24) */}
        {regalo.ilustracion && (
          <img
            src={regalo.ilustracion}
            alt={regalo.titulo}
            className={regalo.esGranFinal ? 'modal-hero-art' : 'modal-cozy-art'}
          />
        )}

        {/* TIPO 1: CARTA ROMÁNTICA */}
        {regalo.tipo === 'carta' && (
          <div>
            <div className="letter-sheet">
              {(regalo.contenido || []).map((parrafo, idx) => (
                <p key={idx}>{parrafo}</p>
              ))}
              {regalo.firma && <div className="letter-signature">{regalo.firma}</div>}
              {regalo.posdata && <div className="letter-ps">{regalo.posdata}</div>}
            </div>

            {regalo.cuponBono && renderCuponCard(regalo.cuponBono, true)}
          </div>
        )}

        {/* TIPO 2: CUPÓN CANJEABLE */}
        {regalo.tipo === 'cupon' && regalo.cupon && (
          <div>
            {renderCuponCard(regalo.cupon, false)}
            {regalo.notaExtra && (
              <p
                style={{
                  textAlign: 'center',
                  color: 'var(--ink-500)',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  marginTop: '12px',
                }}
              >
                ☁️ {regalo.notaExtra}
              </p>
            )}
          </div>
        )}

        {/* TIPO 3: FOTO POLAROID */}
        {regalo.tipo === 'foto' && regalo.polaroid && (
          <div className="polaroid-wrap">
            <div className="polaroid-frame">
              <div className="polaroid-tape" aria-hidden="true" />
              <img
                src={regalo.polaroid.imagen}
                alt={regalo.polaroid.leyenda || regalo.titulo}
                className="polaroid-img"
              />
              <p className="polaroid-caption">{regalo.polaroid.leyenda}</p>
              <div className="polaroid-date">{regalo.polaroid.fecha}</div>
            </div>

            {regalo.polaroid.mensaje && (
              <div className="polaroid-note">{regalo.polaroid.mensaje}</div>
            )}
          </div>
        )}

        {/* TIPO 4: CANCIÓN / PLAYLIST */}
        {regalo.tipo === 'cancion' && regalo.cancion && (
          <div className="song-card">
            <div className="vinyl-disc" aria-hidden="true">
              <div className="vinyl-center" />
            </div>
            <h3 className="song-title">{regalo.cancion.titulo}</h3>
            <p className="song-artist">{regalo.cancion.artista}</p>
            <div className="song-dedication">“{regalo.cancion.dedicatoria}”</div>
            {regalo.cancion.url && (
              <a
                href={regalo.cancion.url}
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn sky-btn"
              >
                <ExternalLink size={18} />
                {regalo.cancion.plataforma || 'Escuchar canción'}
              </a>
            )}
          </div>
        )}

        {/* TIPO 5: SORPRESA INTERACTIVA */}
        {regalo.tipo === 'sorpresa' && (
          <>
            {regalo.subtipo === 'raspadita' && regalo.raspadita && (
              <RaspaditaNavidena datos={regalo.raspadita} />
            )}
            {regalo.subtipo === 'frasco-razones' && regalo.frasco && (
              <FrascoRazones datos={regalo.frasco} />
            )}
            {regalo.subtipo === 'galleta-fortuna' && regalo.galleta && (
              <GalletaFortuna datos={regalo.galleta} />
            )}
            {regalo.subtipo === 'quiz-pareja' && regalo.quiz && (
              <QuizPareja datos={regalo.quiz} />
            )}
          </>
        )}

        {/* TIPO 6: PISTA HACIA REGALO FÍSICO */}
        {regalo.tipo === 'pista' && regalo.pista && (
          <div className="clue-box">
            <p style={{ margin: 0, fontWeight: 700, color: 'var(--cinnamon-600)' }}>
              <Search size={16} style={{ verticalAlign: '-3px', marginRight: '6px' }} />
              {regalo.pista.intro}
            </p>
            <div className="clue-main">{regalo.pista.pistaPrincipal}</div>

            {regalo.pista.pistaExtra && (
              <div>
                <button
                  type="button"
                  className="action-btn ghost-btn"
                  onClick={() => setMostrarPistaExtra((v) => !v)}
                >
                  {mostrarPistaExtra ? 'Ocultar pista extra' : 'Necesito una pista extra 🔎'}
                </button>
                {mostrarPistaExtra && (
                  <div className="clue-extra">💡 {regalo.pista.pistaExtra}</div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Navegación rápida entre regalos desbloqueados */}
        <div className="modal-footer-nav">
          <button
            type="button"
            className="nav-mini-btn"
            onClick={onPrev}
            disabled={!tienePrev}
          >
            <ChevronLeft size={16} /> Día anterior
          </button>

          <button type="button" className="nav-mini-btn" onClick={onClose}>
            Volver al calendario
          </button>

          <button
            type="button"
            className="nav-mini-btn"
            onClick={onNext}
            disabled={!tieneNext}
          >
            Día siguiente <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
