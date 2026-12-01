import { useEffect, useRef, useState } from 'react';
import { Sparkles, Heart, RotateCcw, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { cajitaMusica } from '../utils/musicBox';

/* ============================================================================
 * 1. RASPADITA NAVIDEÑA (Canvas interactivo con dedo o ratón)
 * ============================================================================ */
export function RaspaditaNavidena({ datos }) {
  const canvasRef = useRef(null);
  const rascandoRef = useRef(false);
  const [revelado, setRevelado] = useState(false);

  const dibujarCapaNieve = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c8e4ff');
    grad.addColorStop(0.5, '#e8d7c5');
    grad.addColorStop(1, '#ffd4dc');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Copitos y destellos decorativos sobre la capa raspable
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    for (let i = 0; i < 42; i++) {
      const rx = ((i * 73) % w);
      const ry = ((i * 47) % h);
      ctx.beginPath();
      ctx.arc(rx, ry, (i % 4) + 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#365173';
    ctx.font = '700 20px Fredoka, Nunito, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ Raspa aquí con tu dedo o cursor ✨', w / 2, h / 2 - 4);
    ctx.font = '600 13px Nunito, sans-serif';
    ctx.fillStyle = '#5a7696';
    ctx.fillText('Cinnamoroll escondió un premio debajo', w / 2, h / 2 + 22);
  };

  useEffect(() => {
    dibujarCapaNieve();
  }, [datos]);

  const rasparEn = (clientX, clientY) => {
    if (revelado) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
  };

  const verificarProgreso = () => {
    if (revelado) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparentes = 0;
    const totalMuestras = data.length / 16; // muestreo cada 4 píxeles para rendimiento
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] < 128) transparentes++;
    }
    if (transparentes / totalMuestras > 0.42) {
      descubrirTodo();
    }
  };

  const descubrirTodo = () => {
    if (revelado) return;
    setRevelado(true);
    cajitaMusica.tocarEfecto('canjear');
    confetti({
      particleCount: 55,
      spread: 68,
      origin: { y: 0.6 },
      colors: ['#9fd0ff', '#ffcad4', '#e24c64', '#ebc69a'],
    });
  };

  const reiniciarRaspadita = () => {
    setRevelado(false);
    window.setTimeout(dibujarCapaNieve, 30);
  };

  return (
    <div className="interactive-box">
      <p style={{ margin: '0 0 8px', fontWeight: 700, color: 'var(--ink-700)' }}>
        {datos.instruccion}
      </p>

      <div className="scratch-stage">
        <div className="scratch-prize">
          <span
            style={{
              background: 'var(--berry-100)',
              color: 'var(--berry-600)',
              padding: '4px 12px',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: 800,
            }}
          >
            {datos.etiqueta || 'Premio sorpresa ✨'}
          </span>
          <h4
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.3rem',
              margin: '4px 0',
              color: 'var(--ink-900)',
            }}
          >
            {datos.premioTitulo}
          </h4>
          <p
            style={{
              margin: 0,
              fontSize: '0.94rem',
              lineHeight: 1.5,
              color: 'var(--ink-700)',
            }}
          >
            {datos.premioTexto}
          </p>
        </div>

        <canvas
          ref={canvasRef}
          width={440}
          height={210}
          className={`scratch-canvas ${revelado ? 'revealed' : ''}`}
          onPointerDown={(e) => {
            rascandoRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            rasparEn(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!rascandoRef.current) return;
            rasparEn(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            rascandoRef.current = false;
            verificarProgreso();
          }}
          onPointerCancel={() => {
            rascandoRef.current = false;
            verificarProgreso();
          }}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '8px' }}>
        {!revelado ? (
          <button
            type="button"
            className="nav-mini-btn"
            onClick={descubrirTodo}
          >
            <Sparkles size={14} /> Descubrir premio
          </button>
        ) : (
          <button
            type="button"
            className="nav-mini-btn"
            onClick={reiniciarRaspadita}
          >
            <RotateCcw size={14} /> Volver a raspar
          </button>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. FRASQUITO MÁGICO DE RAZONES POR LAS QUE TE AMO
 * ============================================================================ */
export function FrascoRazones({ datos }) {
  const razones = datos.razones || [];
  const [indice, setIndice] = useState(-1);

  const sacarPapelito = () => {
    cajitaMusica.tocarEfecto('abrir');
    setIndice((prev) => (prev + 1) % razones.length);
  };

  return (
    <div className="interactive-box">
      <p style={{ margin: '0 0 12px', fontWeight: 700, color: 'var(--ink-700)' }}>
        {datos.instruccion}
      </p>

      <button
        type="button"
        className="jar-btn"
        onClick={sacarPapelito}
        aria-label="Sacar un papelito del frasco"
      >
        <svg width="136" height="148" viewBox="0 0 136 148" fill="none">
          {/* Tapa festiva */}
          <rect x="38" y="10" width="60" height="16" rx="7" fill="#E24C64" />
          <rect x="44" y="24" width="48" height="8" rx="4" fill="#EBC69A" />
          {/* Cuerpo de cristal */}
          <rect
            x="24"
            y="32"
            width="88"
            height="104"
            rx="28"
            fill="#FFFFFF"
            fillOpacity="0.88"
            stroke="#9FD0FF"
            strokeWidth="3"
          />
          {/* Papelitos enrollados pastel dentro */}
          <rect x="36" y="88" width="24" height="11" rx="5" transform="rotate(-12 36 88)" fill="#FFCAD4" />
          <rect x="64" y="96" width="28" height="11" rx="5" transform="rotate(8 64 96)" fill="#C7E4FF" />
          <rect x="44" y="106" width="26" height="11" rx="5" transform="rotate(5 44 106)" fill="#FCF0E2" stroke="#EBC69A" />
          <rect x="74" y="78" width="24" height="11" rx="5" transform="rotate(-18 74 78)" fill="#D9F4E8" />
          <rect x="42" y="72" width="26" height="11" rx="5" transform="rotate(14 42 72)" fill="#FFE2E8" />
          {/* Etiqueta central con corazón */}
          <rect x="42" y="50" width="52" height="30" rx="12" fill="#FFFDF9" stroke="#F26C80" strokeWidth="2" />
          <path
            d="M68 72 C68 72 58 65.5 58 60.5 C58 57.5 60.5 55.5 63.2 55.5 C65.2 55.5 67 56.8 68 58.3 C69 56.8 70.8 55.5 72.8 55.5 C75.5 55.5 78 57.5 78 60.5 C78 65.5 68 72 68 72Z"
            fill="#E24C64"
          />
          {/* Brillo del frasco */}
          <path d="M36 48 V112" stroke="#D9EEFF" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </button>

      <div>
        <button
          type="button"
          className="action-btn sky-btn"
          style={{ maxWidth: '280px', margin: '4px auto 0' }}
          onClick={sacarPapelito}
        >
          <Heart size={17} fill="currentColor" />
          {indice === -1 ? 'Sacar el primer papelito' : 'Sacar otro papelito'}
        </button>
      </div>

      {indice >= 0 && (
        <div key={indice} className="reason-slip">
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.76rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: 'var(--berry-600)',
              marginBottom: '6px',
            }}
          >
            Razón #{indice + 1} de {razones.length} 💌
          </span>
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-hand)',
              fontSize: '1.65rem',
              lineHeight: 1.3,
              color: 'var(--ink-900)',
              fontWeight: 600,
            }}
          >
            “{razones[indice]}”
          </p>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 3. ROL DE CANELA / GALLETA MÁGICA DE LA FORTUNA
 * ============================================================================ */
export function GalletaFortuna({ datos }) {
  const [abierto, setAbierto] = useState(false);

  const abrirRol = () => {
    if (abierto) return;
    setAbierto(true);
    cajitaMusica.tocarEfecto('abrir');
    confetti({
      particleCount: 50,
      spread: 65,
      origin: { y: 0.6 },
      colors: ['#ebc69a', '#ffcad4', '#9fd0ff', '#ffffff'],
    });
  };

  return (
    <div className="interactive-box">
      <p style={{ margin: '0 0 12px', fontWeight: 700, color: 'var(--ink-700)' }}>
        {datos.instruccion}
      </p>

      {!abierto ? (
        <div>
          <button
            type="button"
            className="jar-btn"
            onClick={abrirRol}
            aria-label="Abrir rol de canela mágico"
          >
            <svg width="144" height="128" viewBox="0 0 144 128" fill="none">
              {/* Nube */}
              <ellipse cx="72" cy="100" rx="52" ry="18" fill="#E3F2FF" />
              {/* Rol de canela glaseado kawaii */}
              <ellipse cx="72" cy="68" rx="46" ry="34" fill="#D99B66" stroke="#B67640" strokeWidth="3" />
              <path
                d="M72 68 C72 58 84 54 90 62 C97 71 88 86 72 86 C54 86 44 73 48 58 C53 41 75 36 93 46"
                stroke="#8F5325"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Glaseado crema */}
              <path
                d="M36 62 C44 42 62 34 82 38 C98 41 110 53 108 66 C100 59 92 68 83 62 C74 56 64 68 55 61 C47 55 41 66 36 62 Z"
                fill="#FFFDF9"
              />
              {/* Destellitos */}
              <circle cx="24" cy="40" r="4" fill="#F26C80" />
              <circle cx="122" cy="36" r="4.5" fill="#5EA9E8" />
              <circle cx="118" cy="84" r="3" fill="#EBC69A" />
            </svg>
          </button>

          <button
            type="button"
            className="action-btn"
            style={{ maxWidth: '280px', margin: '4px auto 0' }}
            onClick={abrirRol}
          >
            <Sparkles size={17} /> Tocar el rol de canela mágico
          </button>
        </div>
      ) : (
        <div className="reason-slip" style={{ borderColor: 'var(--cinnamon-300)' }}>
          <span
            style={{
              display: 'inline-block',
              background: 'var(--cinnamon-100)',
              color: 'var(--cinnamon-600)',
              padding: '4px 12px',
              borderRadius: '999px',
              fontSize: '0.8rem',
              fontWeight: 800,
              marginBottom: '8px',
            }}
          >
            {datos.deseoTitulo}
          </span>
          <p
            style={{
              margin: '0 0 10px',
              fontSize: '1.05rem',
              lineHeight: 1.6,
              color: 'var(--ink-900)',
              fontWeight: 700,
            }}
          >
            {datos.deseoTexto}
          </p>
          {datos.fraseExtra && (
            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-hand)',
                fontSize: '1.45rem',
                color: 'var(--berry-600)',
              }}
            >
              {datos.fraseExtra}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 4. MINI QUIZ NAVIDEÑO DE PAREJA
 * ============================================================================ */
export function QuizPareja({ datos }) {
  const preguntas = datos.preguntas || [];
  const [paso, setPaso] = useState(0);
  const [seleccionada, setSeleccionada] = useState(null);
  const [terminado, setTerminado] = useState(false);

  const actual = preguntas[paso];

  const elegirOpcion = (idx) => {
    setSeleccionada(idx);
    cajitaMusica.tocarEfecto('canjear');
  };

  const siguiente = () => {
    if (paso + 1 < preguntas.length) {
      setPaso((p) => p + 1);
      setSeleccionada(null);
    } else {
      setTerminado(true);
      cajitaMusica.tocarEfecto('abrir');
      confetti({
        particleCount: 65,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#9fd0ff', '#ffcad4', '#e24c64', '#ebc69a'],
      });
    }
  };

  if (terminado) {
    return (
      <div className="interactive-box">
        <div className="reason-slip" style={{ marginTop: 0, borderColor: 'var(--mint-300)' }}>
          <CheckCircle2 size={38} color="var(--mint-500)" style={{ margin: '0 auto 8px' }} />
          <h4
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.35rem',
              margin: '0 0 8px',
              color: 'var(--ink-900)',
            }}
          >
            ¡Quiz Completado! 🎉
          </h4>
          <p style={{ margin: '0 0 12px', fontWeight: 700, color: 'var(--ink-700)', lineHeight: 1.6 }}>
            {datos.premioFinal}
          </p>
          <button
            type="button"
            className="nav-mini-btn"
            onClick={() => {
              setPaso(0);
              setSeleccionada(null);
              setTerminado(false);
            }}
          >
            <RotateCcw size={14} /> Jugar otra vez
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="interactive-box" style={{ textAlign: 'left' }}>
      <p style={{ margin: '0 0 12px', fontSize: '0.9rem', fontWeight: 700, color: 'var(--ink-500)' }}>
        Pregunta {paso + 1} de {preguntas.length}
      </p>

      <h4
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.15rem',
          color: 'var(--ink-900)',
          margin: '0 0 14px',
        }}
      >
        {actual?.pregunta}
      </h4>

      <div>
        {(actual?.opciones || []).map((opcion, idx) => (
          <button
            key={idx}
            type="button"
            className={`quiz-option ${seleccionada === idx ? 'selected-ok' : ''}`}
            onClick={() => elegirOpcion(idx)}
          >
            {opcion}
          </button>
        ))}
      </div>

      {seleccionada !== null && (
        <div
          style={{
            marginTop: '10px',
            background: '#ffffff',
            borderRadius: '14px',
            padding: '12px 14px',
            border: '1.5px solid var(--mint-300)',
          }}
        >
          <p style={{ margin: '0 0 10px', fontWeight: 700, color: 'var(--ink-900)' }}>
            💙 {actual?.comentario}
          </p>
          <button type="button" className="action-btn sky-btn" onClick={siguiente}>
            {paso + 1 < preguntas.length ? 'Siguiente pregunta →' : 'Ver mi premio ✨'}
          </button>
        </div>
      )}
    </div>
  );
}
