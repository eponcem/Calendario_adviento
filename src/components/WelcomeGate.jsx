import { useState } from 'react';
import { Heart, HelpCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { normalizarTexto } from '../utils/storage';
import { cajitaMusica } from '../utils/musicBox';

export default function WelcomeGate({ config, onUnlock, onActivarPreview }) {
  const gate = config.pantallaSecreta;
  const [respuesta, setRespuesta] = useState('');
  const [error, setError] = useState('');
  const [mostrarPista, setMostrarPista] = useState(false);
  const [sacudiendo, setSacudiendo] = useState(false);
  const [desbloqueando, setDesbloqueando] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const valorNormalizado = normalizarTexto(respuesta);
    if (!valorNormalizado) {
      setError('Escribe tu respuesta para abrir el sobre 💌');
      activarSacudida();
      return;
    }

    const clavePreview = normalizarTexto(config.claveVistaPrevia);
    const validas = (gate.respuestasValidas || []).map(normalizarTexto);
    const coincide = validas.includes(valorNormalizado);
    const esModoCreador = valorNormalizado === `preview:${clavePreview}`;

    if (coincide || esModoCreador) {
      setError('');
      setDesbloqueando(true);
      cajitaMusica.tocarEfecto('entrar');
      confetti({
        particleCount: 55,
        spread: 72,
        origin: { y: 0.58 },
        colors: ['#9fd0ff', '#ffcad4', '#e24c64', '#ebc69a', '#ffffff'],
      });
      if (esModoCreador && onActivarPreview) {
        onActivarPreview();
      }
      window.setTimeout(() => {
        onUnlock();
      }, 620);
    } else {
      setError(gate.mensajeError || 'Intenta de nuevo ❄️');
      cajitaMusica.tocarEfecto('bloqueado');
      activarSacudida();
    }
  };

  const activarSacudida = () => {
    setSacudiendo(false);
    window.requestAnimationFrame(() => setSacudiendo(true));
    window.setTimeout(() => setSacudiendo(false), 500);
  };

  return (
    <div className="gate-backdrop">
      <div
        className={`gate-card ${sacudiendo ? 'shake' : ''} ${
          desbloqueando ? 'unlocking' : ''
        }`}
      >
        <div className="gate-illustration-wrap">
          <img
            src="./images/gate-sobre.jpg"
            alt="Cinnamoroll sosteniendo un sobre navideño con sello de corazón"
            className="gate-illustration"
          />
        </div>

        <span className="gate-badge">
          <Sparkles size={14} /> Para {config.nombreNovia}
        </span>

        <h1 className="gate-title">{gate.saludo}</h1>
        <p className="gate-desc">{gate.descripcion}</p>

        <div className="gate-question-box">
          <span className="gate-question-label">Pregunta secreta de pareja</span>
          <p className="gate-question-text">{gate.pregunta}</p>
        </div>

        <form onSubmit={handleSubmit} className="gate-form">
          <input
            type="text"
            className="gate-input"
            value={respuesta}
            onChange={(e) => {
              setRespuesta(e.target.value);
              if (error) setError('');
            }}
            placeholder={gate.placeholder}
            autoFocus
            autoComplete="off"
          />

          <button type="submit" className="gate-submit">
            <Heart size={18} fill="currentColor" />
            {gate.textoBoton || 'Abrir mi calendario'}
          </button>

          {error && <p className="gate-error">{error}</p>}
        </form>

        {gate.pista && (
          <div>
            <button
              type="button"
              className="gate-hint-btn"
              onClick={() => setMostrarPista((v) => !v)}
            >
              <HelpCircle size={15} />
              {mostrarPista ? 'Ocultar pistita' : '¿Necesitas una pistita?'}
            </button>

            {mostrarPista && <div className="gate-hint-box">💡 {gate.pista}</div>}
          </div>
        )}
      </div>
    </div>
  );
}
