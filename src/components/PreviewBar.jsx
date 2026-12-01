import { useState } from 'react';
import { Eye, LockOpen, Calendar, RotateCcw, Lock, X } from 'lucide-react';
import { normalizarTexto } from '../utils/storage';

export function PreviewAuthModal({
  abierto,
  claveCorrecta,
  onSuccess,
  onClose,
}) {
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');

  if (!abierto) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (normalizarTexto(clave) === normalizarTexto(claveCorrecta)) {
      setClave('');
      setError('');
      onSuccess();
    } else {
      setError('Clave incorrecta. Revisa `claveVistaPrevia` en calendario.js.');
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Activar modo vista previa"
    >
      <div className="modal-card" style={{ maxWidth: '420px', textAlign: 'center' }}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar">
          <X size={18} />
        </button>

        <span className="modal-day-tag">
          <Eye size={14} /> Modo Creador
        </span>
        <h3 className="modal-title" style={{ fontSize: '1.4rem', marginBottom: '6px' }}>
          Vista previa secreta
        </h3>
        <p style={{ color: 'var(--ink-700)', fontSize: '0.92rem', margin: '0 0 16px' }}>
          Ingresa tu clave secreta para probar los 24 días y simular fechas antes de enviárselo.
        </p>

        <form onSubmit={handleSubmit} className="gate-form">
          <input
            type="password"
            className="gate-input"
            value={clave}
            onChange={(e) => {
              setClave(e.target.value);
              if (error) setError('');
            }}
            placeholder="Clave de vista previa..."
            autoFocus
          />
          <button type="submit" className="action-btn sky-btn">
            <LockOpen size={17} /> Activar modo vista previa
          </button>
          {error && <p className="gate-error">{error}</p>}
        </form>
      </div>
    </div>
  );
}

export function PreviewDock({
  anio,
  desbloquearTodos,
  onToggleDesbloquearTodos,
  fechaSimulada,
  onCambiarFechaSimulada,
  onBloquearPuerta,
  onReiniciarProgreso,
  onSalir,
}) {
  return (
    <div className="preview-dock" role="region" aria-label="Controles del modo vista previa">
      <div className="preview-dock-group">
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontFamily: 'var(--font-display)',
            fontSize: '0.88rem',
            fontWeight: 600,
            color: '#cde8ff',
          }}
        >
          <Eye size={16} /> Vista Previa
        </span>

        <button
          type="button"
          className={`preview-chip ${desbloquearTodos ? 'on' : ''}`}
          onClick={onToggleDesbloquearTodos}
        >
          <LockOpen size={12} style={{ verticalAlign: '-1px', marginRight: '4px' }} />
          {desbloquearTodos ? '24 días desbloqueados' : 'Desbloquear los 24 días'}
        </button>

        <label
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.78rem',
            fontWeight: 700,
          }}
        >
          <Calendar size={13} />
          <input
            type="date"
            className="preview-date-input"
            value={fechaSimulada || ''}
            onChange={(e) => onCambiarFechaSimulada(e.target.value || null)}
            title="Simular fecha"
          />
        </label>

        <button
          type="button"
          className="preview-chip"
          onClick={() => onCambiarFechaSimulada(`${anio}-12-01`)}
        >
          1 dic
        </button>
        <button
          type="button"
          className="preview-chip"
          onClick={() => onCambiarFechaSimulada(`${anio}-12-12`)}
        >
          12 dic
        </button>
        <button
          type="button"
          className="preview-chip"
          onClick={() => onCambiarFechaSimulada(`${anio}-12-24`)}
        >
          24 dic
        </button>
        {fechaSimulada && (
          <button
            type="button"
            className="preview-chip"
            onClick={() => onCambiarFechaSimulada(null)}
          >
            Fecha real
          </button>
        )}
      </div>

      <div className="preview-dock-group">
        <button type="button" className="preview-chip" onClick={onBloquearPuerta} title="Probar pantalla de contraseña">
          <Lock size={12} style={{ verticalAlign: '-1px', marginRight: '4px' }} />
          Probar acceso
        </button>
        <button type="button" className="preview-chip" onClick={onReiniciarProgreso} title="Borrar días abiertos y cupones">
          <RotateCcw size={12} style={{ verticalAlign: '-1px', marginRight: '4px' }} />
          Reiniciar
        </button>
        <button type="button" className="preview-chip" onClick={onSalir}>
          Salir
        </button>
      </div>
    </div>
  );
}
