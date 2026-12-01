import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Music,
  VolumeX,
  Ticket,
  Sparkles,
  Clock,
  Heart,
  Star,
} from 'lucide-react';
import confetti from 'canvas-confetti';

import { CONFIG_CALENDARIO, REGALOS_24_DIAS } from './config/calendario';
import {
  TOTAL_DIAS,
  obtenerFechaActual,
  evaluarEstadoDia,
  calcularCuentaRegresiva,
  formatearDosDigitos,
} from './utils/dateEngine';
import {
  cargarProgreso,
  guardarProgreso,
  reiniciarProgreso,
  normalizarTexto,
} from './utils/storage';
import { cajitaMusica } from './utils/musicBox';

import SnowCanvas from './components/SnowCanvas';
import WelcomeGate from './components/WelcomeGate';
import DayCard from './components/DayCard';
import GiftModal from './components/GiftModal';
import AlbumDrawer from './components/AlbumDrawer';
import { PreviewAuthModal, PreviewDock } from './components/PreviewBar';

const MENSAJES_PACIENCIA = [
  '¡Paciencia! Cinnamoroll todavía está envolviendo el regalo del Día {d} 🎀',
  '¡Shhh! El Día {d} aún duerme entre las nubes hasta el {d} de diciembre ☁️',
  'Falta poquito... Cinnamoroll está horneando la sorpresa del Día {d} 🥐✨',
  '¡Aún no se puede espiar! Vuelve el {d} de diciembre para abrirlo ❄️',
];

export default function App() {
  const [progreso, setProgreso] = useState(() => cargarProgreso());
  const [modoPreview, setModoPreview] = useState(false);
  const [desbloquearTodos, setDesbloquearTodos] = useState(false);
  const [fechaSimulada, setFechaSimulada] = useState(null);
  const [mostrarAuthPreview, setMostrarAuthPreview] = useState(false);

  const [ahora, setAhora] = useState(() => obtenerFechaActual(null));
  const [musicaActiva, setMusicaActiva] = useState(false);
  const [filtro, setFiltro] = useState('todos');
  const [diaSeleccionado, setDiaSeleccionado] = useState(null);
  const [albumAbierto, setAlbumAbierto] = useState(false);
  const [diaSacudiendo, setDiaSacudiendo] = useState(null);
  const [toast, setToast] = useState('');

  const clicsEstrellaRef = useRef({ cuenta: 0, ultimo: 0 });
  const toastTimerRef = useRef(null);

  // Configurar música personalizada si existe
  useEffect(() => {
    if (CONFIG_CALENDARIO.musica?.archivoPersonalizado) {
      cajitaMusica.configurarArchivoPersonalizado(
        CONFIG_CALENDARIO.musica.archivoPersonalizado
      );
    }
    return () => cajitaMusica.detener();
  }, []);

  // Detectar ?preview=clave en la URL al cargar
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramPreview = params.get('preview');
    if (
      paramPreview &&
      normalizarTexto(paramPreview) === normalizarTexto(CONFIG_CALENDARIO.claveVistaPrevia)
    ) {
      setModoPreview(true);
      setDesbloquearTodos(true);
      setProgreso((prev) => ({ ...prev, puertaDesbloqueada: true }));
    }
  }, []);

  // Atajo de teclado Ctrl + Shift + P para el modo vista previa
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        if (modoPreview) {
          setModoPreview(false);
        } else {
          setMostrarAuthPreview(true);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modoPreview]);

  // Guardar progreso en localStorage cuando cambia
  useEffect(() => {
    guardarProgreso(progreso);
  }, [progreso]);

  // Reloj en vivo cada segundo (actualiza la cuenta regresiva y desbloquea automáticamente a medianoche)
  useEffect(() => {
    setAhora(obtenerFechaActual(fechaSimulada));
    const id = window.setInterval(() => {
      setAhora(obtenerFechaActual(fechaSimulada));
    }, 1000);
    return () => window.clearInterval(id);
  }, [fechaSimulada]);

  const mostrarToast = (mensaje) => {
    setToast(mensaje);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 3400);
  };

  // Estados calculados de los 24 días
  const estadosPorDia = useMemo(() => {
    const mapa = {};
    for (const regalo of REGALOS_24_DIAS) {
      mapa[regalo.dia] = evaluarEstadoDia(
        regalo.dia,
        CONFIG_CALENDARIO.anio,
        ahora,
        modoPreview && desbloquearTodos
      );
    }
    return mapa;
  }, [ahora, modoPreview, desbloquearTodos]);

  const cuentaRegresiva = useMemo(
    () => calcularCuentaRegresiva(CONFIG_CALENDARIO.anio, ahora),
    [ahora]
  );

  const totalAbiertos = Object.keys(progreso.diasAbiertos).length;
  const porcentajeProgreso = Math.round((totalAbiertos / TOTAL_DIAS) * 100);

  // Cupones descubiertos (disponibles + canjeados) para el badge de la Cuponera
  const cuponesDescubiertosCount = useMemo(() => {
    let count = 0;
    for (const regalo of REGALOS_24_DIAS) {
      if (!progreso.diasAbiertos[regalo.dia]) continue;
      if (regalo.tipo === 'cupon' && regalo.cupon) count++;
      if (regalo.cuponBono) count++;
    }
    return count;
  }, [progreso.diasAbiertos]);

  const diasFiltrados = useMemo(() => {
    return REGALOS_24_DIAS.filter((regalo) => {
      const estado = estadosPorDia[regalo.dia];
      const abierto = Boolean(progreso.diasAbiertos[regalo.dia]);
      if (filtro === 'disponibles') return estado.desbloqueado;
      if (filtro === 'abiertos') return abierto;
      if (filtro === 'cupones') return regalo.tipo === 'cupon' || Boolean(regalo.cuponBono);
      return true;
    });
  }, [filtro, estadosPorDia, progreso.diasAbiertos]);

  const abrirDia = (dia) => {
    const estado = estadosPorDia[dia];
    if (!estado?.desbloqueado) {
      cajitaMusica.tocarEfecto('bloqueado');
      setDiaSacudiendo(dia);
      window.setTimeout(() => setDiaSacudiendo(null), 500);
      const plantilla = MENSAJES_PACIENCIA[dia % MENSAJES_PACIENCIA.length];
      mostrarToast(plantilla.replaceAll('{d}', String(dia)));
      return;
    }

    const eraNuevo = !progreso.diasAbiertos[dia];
    if (eraNuevo) {
      setProgreso((prev) => ({
        ...prev,
        diasAbiertos: {
          ...prev.diasAbiertos,
          [dia]: new Date().toISOString(),
        },
      }));
      cajitaMusica.tocarEfecto('abrir');

      const esFinal = dia === 24;
      confetti({
        particleCount: esFinal ? 130 : 65,
        spread: esFinal ? 105 : 74,
        origin: { y: 0.56 },
        colors: ['#9fd0ff', '#ffcad4', '#e24c64', '#ebc69a', '#a9decb', '#ffffff'],
      });
    } else {
      cajitaMusica.tocarEfecto('entrar');
    }

    setDiaSeleccionado(dia);
  };

  const canjearCupon = (codigo) => {
    setProgreso((prev) => ({
      ...prev,
      cuponesCanjeados: {
        ...prev.cuponesCanjeados,
        [codigo]: new Date().toISOString(),
      },
    }));
  };

  const deshacerCanje = (codigo) => {
    setProgreso((prev) => {
      const copia = { ...prev.cuponesCanjeados };
      delete copia[codigo];
      return { ...prev, cuponesCanjeados: copia };
    });
  };

  const toggleMusica = () => {
    const sonando = cajitaMusica.alternar();
    setMusicaActiva(sonando);
    if (sonando) {
      mostrarToast(`🎵 Reproduciendo: ${CONFIG_CALENDARIO.musica.nombrePista}`);
    }
  };

  // Clic secreto x5 en la estrella del footer para abrir el Modo Vista Previa
  const handleClicEstrella = () => {
    const ahoraMs = Date.now();
    if (ahoraMs - clicsEstrellaRef.current.ultimo > 2200) {
      clicsEstrellaRef.current.cuenta = 1;
    } else {
      clicsEstrellaRef.current.cuenta += 1;
    }
    clicsEstrellaRef.current.ultimo = ahoraMs;

    if (clicsEstrellaRef.current.cuenta >= 5) {
      clicsEstrellaRef.current.cuenta = 0;
      if (modoPreview) {
        setModoPreview(false);
      } else {
        setMostrarAuthPreview(true);
      }
    }
  };

  // Navegación entre días desbloqueados dentro del modal
  const diasDesbloqueadosLista = useMemo(
    () =>
      REGALOS_24_DIAS.filter((r) => estadosPorDia[r.dia]?.desbloqueado).map((r) => r.dia),
    [estadosPorDia]
  );

  const idxActual = diaSeleccionado ? diasDesbloqueadosLista.indexOf(diaSeleccionado) : -1;
  const prevDia = idxActual > 0 ? diasDesbloqueadosLista[idxActual - 1] : null;
  const nextDia =
    idxActual >= 0 && idxActual < diasDesbloqueadosLista.length - 1
      ? diasDesbloqueadosLista[idxActual + 1]
      : null;

  const regaloActivo = useMemo(
    () => REGALOS_24_DIAS.find((r) => r.dia === diaSeleccionado) || null,
    [diaSeleccionado]
  );

  const mostrarGate =
    CONFIG_CALENDARIO.pantallaSecreta?.activa && !progreso.puertaDesbloqueada;

  return (
    <>
      <SnowCanvas />

      {mostrarGate ? (
        <WelcomeGate
          config={CONFIG_CALENDARIO}
          onUnlock={() =>
            setProgreso((prev) => ({ ...prev, puertaDesbloqueada: true }))
          }
          onActivarPreview={() => {
            setModoPreview(true);
            setDesbloquearTodos(true);
          }}
        />
      ) : (
        <div className="app-shell">
          <div className="container">
            {/* Barra superior */}
            <header className="top-bar">
              <div className="brand-pill">
                <span className="brand-pill-icon" aria-hidden="true">
                  ☁️
                </span>
                <div>
                  <span className="brand-pill-text">
                    Adviento de {CONFIG_CALENDARIO.nombreNovia}
                  </span>
                  <span className="brand-pill-sub">
                    1 al 24 de diciembre · {CONFIG_CALENDARIO.anio}
                  </span>
                </div>
              </div>

              <div className="top-actions">
                <button
                  type="button"
                  className={`pill-btn ${musicaActiva ? 'active-music' : ''}`}
                  onClick={toggleMusica}
                  aria-pressed={musicaActiva}
                >
                  {musicaActiva ? <Music size={17} /> : <VolumeX size={17} />}
                  {musicaActiva ? 'Música: ON' : 'Cajita navideña'}
                </button>

                <button
                  type="button"
                  className="pill-btn wallet-btn"
                  onClick={() => setAlbumAbierto(true)}
                >
                  <Ticket size={17} />
                  Mi Cuponera
                  {cuponesDescubiertosCount > 0 && (
                    <span className="pill-badge">{cuponesDescubiertosCount}</span>
                  )}
                </button>
              </div>
            </header>

            {/* Hero ilustrado Villa Invernal Cinnamoroll */}
            <section className="hero-banner" aria-label="Portada del calendario">
              <img
                src="./images/hero-villa.jpg"
                alt="Villa navideña pastel con Cinnamoroll volando con un regalo"
                className="hero-bg-img"
              />
              <div className="hero-overlay" aria-hidden="true" />

              <div className="hero-content">
                <span className="hero-kicker">
                  <Sparkles size={14} /> Especial Navidad · Para {CONFIG_CALENDARIO.nombreNovia}
                </span>

                <h1 className="hero-title">
                  {CONFIG_CALENDARIO.tituloPrincipal} <span>♥</span>
                </h1>

                <p className="hero-subtitle">{CONFIG_CALENDARIO.subtituloPrincipal}</p>

                {/* Cuenta regresiva */}
                <div className="countdown-box" aria-live="polite">
                  <div className="countdown-label">
                    <Clock size={14} /> {cuentaRegresiva.etiqueta}
                  </div>

                  {cuentaRegresiva.estado === 'completo' ? (
                    <div className="countdown-complete">
                      🎄 ¡Feliz Nochebuena! Disfruta todos tus regalos ✨
                    </div>
                  ) : (
                    <div className="countdown-digits">
                      {cuentaRegresiva.dias > 0 && (
                        <div className="cd-unit">
                          <span className="cd-num">
                            {formatearDosDigitos(cuentaRegresiva.dias)}
                          </span>
                          <span className="cd-txt">Días</span>
                        </div>
                      )}
                      <div className="cd-unit">
                        <span className="cd-num">
                          {formatearDosDigitos(cuentaRegresiva.horas)}
                        </span>
                        <span className="cd-txt">Horas</span>
                      </div>
                      <div className="cd-unit">
                        <span className="cd-num">
                          {formatearDosDigitos(cuentaRegresiva.minutos)}
                        </span>
                        <span className="cd-txt">Min</span>
                      </div>
                      <div className="cd-unit">
                        <span className="cd-num">
                          {formatearDosDigitos(cuentaRegresiva.segundos)}
                        </span>
                        <span className="cd-txt">Seg</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Panel de progreso y filtros */}
            <section className="controls-panel" aria-label="Progreso y filtros">
              <div className="progress-group">
                <div className="progress-header">
                  <span>Progreso de nuestro Adviento</span>
                  <span>
                    {totalAbiertos} / {TOTAL_DIAS} abiertos ({porcentajeProgreso}%)
                  </span>
                </div>
                <div className="progress-track" role="progressbar" aria-valuenow={porcentajeProgreso} aria-valuemin={0} aria-valuemax={100}>
                  <div
                    className="progress-fill"
                    style={{ width: `${porcentajeProgreso}%` }}
                  />
                </div>
              </div>

              <div className="filter-tabs" role="tablist" aria-label="Filtrar días">
                {[
                  { id: 'todos', label: 'Todos (24)' },
                  { id: 'disponibles', label: 'Disponibles' },
                  { id: 'abiertos', label: `Abiertos (${totalAbiertos})` },
                  { id: 'cupones', label: 'Cupones' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={filtro === item.id}
                    className={`filter-tab ${filtro === item.id ? 'active' : ''}`}
                    onClick={() => setFiltro(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </section>

            {/* Grilla de los 24 regalos */}
            <main className="advent-grid" aria-label="24 días del calendario de adviento">
              {diasFiltrados.length === 0 ? (
                <div className="empty-filter">
                  <p style={{ margin: '0 0 6px', fontSize: '1.15rem' }}>
                    ☁️ Aún no hay regalos en esta vista
                  </p>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.94rem',
                    }}
                  >
                    {filtro === 'disponibles'
                      ? 'El Día 1 se desbloquea el 1 de diciembre a las 00:00 ✨'
                      : '¡Abre los regalos disponibles para ir llenando tu colección!'}
                  </p>
                </div>
              ) : (
                diasFiltrados.map((regalo) => {
                  const codigoCupon = regalo.cupon?.codigo || regalo.cuponBono?.codigo;
                  const estaCanjeado = Boolean(
                    codigoCupon && progreso.cuponesCanjeados[codigoCupon]
                  );

                  return (
                    <DayCard
                      key={regalo.dia}
                      regalo={regalo}
                      estadoDia={estadosPorDia[regalo.dia]}
                      abierto={Boolean(progreso.diasAbiertos[regalo.dia])}
                      canjeado={estaCanjeado}
                      sacudiendo={diaSacudiendo === regalo.dia}
                      onClick={() => abrirDia(regalo.dia)}
                    />
                  );
                })
              )}
            </main>

            {/* Pie de página con disparador secreto del modo vista previa */}
            <footer className="site-footer">
              <p style={{ margin: 0 }}>
                <Heart
                  size={14}
                  fill="var(--berry-400)"
                  color="var(--berry-400)"
                  style={{ verticalAlign: '-2px', marginRight: '5px' }}
                />
                {CONFIG_CALENDARIO.notaPie} · {CONFIG_CALENDARIO.nombreTuyo}
              </p>

              <button
                type="button"
                className="secret-star-btn"
                onClick={handleClicEstrella}
                title="Villa Invernal de Cinnamoroll"
              >
                <Star size={13} color="var(--cinnamon-500)" fill="var(--cinnamon-300)" />
                Navidad {CONFIG_CALENDARIO.anio}
              </button>
            </footer>
          </div>
        </div>
      )}

      {/* Modal de regalo abierto */}
      <GiftModal
        regalo={regaloActivo}
        cuponesCanjeados={progreso.cuponesCanjeados}
        onCanjearCupon={canjearCupon}
        onDeshacerCanje={deshacerCanje}
        onClose={() => setDiaSeleccionado(null)}
        onPrev={() => prevDia && abrirDia(prevDia)}
        onNext={() => nextDia && abrirDia(nextDia)}
        tienePrev={Boolean(prevDia)}
        tieneNext={Boolean(nextDia)}
      />

      {/* Cuponera y álbum de recuerdos */}
      <AlbumDrawer
        abierto={albumAbierto}
        regalos={REGALOS_24_DIAS}
        diasAbiertos={progreso.diasAbiertos}
        cuponesCanjeados={progreso.cuponesCanjeados}
        onAbrirDia={(d) => abrirDia(d)}
        onClose={() => setAlbumAbierto(false)}
      />

      {/* Modal secreto para activar vista previa */}
      <PreviewAuthModal
        abierto={mostrarAuthPreview}
        claveCorrecta={CONFIG_CALENDARIO.claveVistaPrevia}
        onSuccess={() => {
          setMostrarAuthPreview(false);
          setModoPreview(true);
          setDesbloquearTodos(true);
          setProgreso((prev) => ({ ...prev, puertaDesbloqueada: true }));
          mostrarToast('✨ Modo Vista Previa activado: puedes probar los 24 días');
        }}
        onClose={() => setMostrarAuthPreview(false)}
      />

      {/* Barra flotante de controles para ti (solo visible en modo vista previa) */}
      {modoPreview && (
        <PreviewDock
          anio={CONFIG_CALENDARIO.anio}
          desbloquearTodos={desbloquearTodos}
          onToggleDesbloquearTodos={() => setDesbloquearTodos((v) => !v)}
          fechaSimulada={fechaSimulada}
          onCambiarFechaSimulada={(f) => setFechaSimulada(f)}
          onBloquearPuerta={() =>
            setProgreso((prev) => ({ ...prev, puertaDesbloqueada: false }))
          }
          onReiniciarProgreso={() => {
            const limpio = reiniciarProgreso();
            setProgreso({ ...limpio, puertaDesbloqueada: true });
            setDiaSeleccionado(null);
            mostrarToast('Progreso reiniciado (días abiertos y cupones limpios)');
          }}
          onSalir={() => {
            setModoPreview(false);
            setDesbloquearTodos(false);
            setFechaSimulada(null);
          }}
        />
      )}

      {/* Notificación flotante de Cinnamoroll */}
      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
