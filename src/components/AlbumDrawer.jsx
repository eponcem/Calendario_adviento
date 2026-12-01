import { useEffect, useState } from 'react';
import { X, Ticket, BookHeart, Check, Sparkles } from 'lucide-react';
import { formatearFechaCorta } from '../utils/dateEngine';

export default function AlbumDrawer({
  abierto,
  regalos,
  diasAbiertos,
  cuponesCanjeados,
  onAbrirDia,
  onClose,
}) {
  const [tab, setTab] = useState('cupones');

  useEffect(() => {
    if (!abierto) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [abierto, onClose]);

  if (!abierto) return null;

  // Reunir todos los cupones de días que ella ya abrió (incluyendo el bono dorado del Día 24)
  const cuponesDesbloqueados = [];
  for (const regalo of regalos) {
    if (!diasAbiertos[regalo.dia]) continue;
    if (regalo.tipo === 'cupon' && regalo.cupon) {
      cuponesDesbloqueados.push({
        dia: regalo.dia,
        cupon: regalo.cupon,
        esDorado: false,
      });
    }
    if (regalo.cuponBono) {
      cuponesDesbloqueados.push({
        dia: regalo.dia,
        cupon: regalo.cuponBono,
        esDorado: true,
      });
    }
  }

  const regalosAbiertos = regalos.filter((r) => Boolean(diasAbiertos[r.dia]));

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Mi Cuponera y Recuerdos"
    >
      <div className="modal-card album-modal">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar cuponera"
        >
          <X size={20} />
        </button>

        <div className="modal-header">
          <span className="modal-day-tag">
            <Sparkles size={14} /> Mi Colección Navideña
          </span>
          <h2 className="modal-title">Cuponera y Recuerdos</h2>
          <p className="modal-subtitle">
            Revisa tus cupones disponibles o vuelve a leer cualquier regalo abierto.
          </p>
        </div>

        <div className="album-tabs">
          <button
            type="button"
            className={`filter-tab ${tab === 'cupones' ? 'active' : ''}`}
            onClick={() => setTab('cupones')}
          >
            <Ticket size={14} style={{ verticalAlign: '-2px', marginRight: '5px' }} />
            Mis Cupones ({cuponesDesbloqueados.length})
          </button>
          <button
            type="button"
            className={`filter-tab ${tab === 'recuerdos' ? 'active' : ''}`}
            onClick={() => setTab('recuerdos')}
          >
            <BookHeart size={14} style={{ verticalAlign: '-2px', marginRight: '5px' }} />
            Regalos Abiertos ({regalosAbiertos.length})
          </button>
        </div>

        {tab === 'cupones' ? (
          cuponesDesbloqueados.length === 0 ? (
            <div className="empty-filter">
              <p style={{ margin: '0 0 6px', fontSize: '1.1rem' }}>🎟️ Aún no has abierto ningún cupón</p>
              <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: '0.92rem' }}>
                Cada cupón que descubras en el calendario aparecerá guardado aquí para cuando quieras canjearlo.
              </p>
            </div>
          ) : (
            <div className="album-list">
              {cuponesDesbloqueados.map(({ dia, cupon, esDorado }) => {
                const fechaCanje = cuponesCanjeados[cupon.codigo];
                const canjeado = Boolean(fechaCanje);
                return (
                  <div
                    key={cupon.codigo}
                    className="album-item"
                    style={
                      esDorado
                        ? { borderColor: 'var(--cinnamon-300)', background: '#fffaf2' }
                        : undefined
                    }
                  >
                    <div className="album-item-left">
                      <div
                        className="album-day-dot"
                        style={
                          canjeado
                            ? { background: 'var(--mint-100)', color: 'var(--mint-500)' }
                            : { background: 'var(--berry-100)', color: 'var(--berry-600)' }
                        }
                      >
                        D{dia}
                      </div>
                      <div>
                        <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>
                          {cupon.titulo}
                        </strong>
                        <div style={{ fontSize: '0.82rem', color: 'var(--ink-500)', fontWeight: 700 }}>
                          {canjeado ? (
                            <span style={{ color: 'var(--mint-500)' }}>
                              <Check size={12} style={{ verticalAlign: '-1px' }} /> Canjeado ·{' '}
                              {formatearFechaCorta(fechaCanje)}
                            </span>
                          ) : (
                            <span>Disponible para canjear ✨ · {cupon.codigo}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="nav-mini-btn"
                      onClick={() => {
                        onClose();
                        onAbrirDia(dia);
                      }}
                    >
                      Ver
                    </button>
                  </div>
                );
              })}
            </div>
          )
        ) : regalosAbiertos.length === 0 ? (
          <div className="empty-filter">
            <p style={{ margin: '0 0 6px', fontSize: '1.1rem' }}>💌 Todavía no abres tu primer regalo</p>
            <p style={{ margin: 0, fontFamily: 'var(--font-body)', fontSize: '0.92rem' }}>
              Aquí se irán guardando todas las cartas, fotos, canciones y sorpresas que abras día a día.
            </p>
          </div>
        ) : (
          <div className="album-list">
            {regalosAbiertos.map((regalo) => (
              <div key={regalo.dia} className="album-item">
                <div className="album-item-left">
                  <div className="album-day-dot">{regalo.icono || regalo.dia}</div>
                  <div>
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1rem' }}>
                      Día {regalo.dia}: {regalo.titulo}
                    </strong>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-500)', fontWeight: 700 }}>
                      Abierto el {formatearFechaCorta(diasAbiertos[regalo.dia])}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="nav-mini-btn"
                  onClick={() => {
                    onClose();
                    onAbrirDia(regalo.dia);
                  }}
                >
                  Abrir
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
