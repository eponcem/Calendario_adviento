/**
 * Cajita de música navideña sintetizada con Web Audio API (sonido celesta / glockenspiel suave)
 * + soporte opcional para un archivo MP3 personalizado en /public/audio/.
 *
 * No depende de enlaces externos que puedan caducar y suena dulce, delicada y acogedora.
 */

const FRECUENCIAS = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
  C6: 1046.5,
};

// Popurrí navideño dulce en formato [nota, duraciónEnTiempos, notaAcompañamiento?]
const MELODIA_CAJITA = [
  // "We Wish You a Merry Christmas" (suave estilo cajita)
  ['G4', 0.9, 'C4'],
  ['C5', 0.9, 'E4'],
  ['C5', 0.45],
  ['D5', 0.45],
  ['C5', 0.45],
  ['B4', 0.45],
  ['A4', 0.9, 'F4'],
  ['A4', 0.9],
  ['A4', 0.9],
  ['D5', 0.9, 'G4'],
  ['D5', 0.45],
  ['E5', 0.45],
  ['D5', 0.45],
  ['C5', 0.45],
  ['B4', 0.9, 'G4'],
  ['G4', 0.9],
  ['G4', 0.9],
  ['E5', 0.9, 'C4'],
  ['E5', 0.45],
  ['F5', 0.45],
  ['E5', 0.45],
  ['D5', 0.45],
  ['C5', 0.9, 'A4'],
  ['A4', 0.9],
  ['G4', 0.45],
  ['G4', 0.45],
  ['A4', 0.9, 'F4'],
  ['D5', 0.9, 'G4'],
  ['B4', 0.9, 'G4'],
  ['C5', 1.8, 'C4'],
  [null, 1.2],

  // "Noche de Paz (Silent Night)" — fragmento dulce
  ['G4', 1.35, 'C4'],
  ['A4', 0.45],
  ['G4', 0.9],
  ['E4', 2.4, 'C4'],
  ['G4', 1.35, 'C4'],
  ['A4', 0.45],
  ['G4', 0.9],
  ['E4', 2.4, 'C4'],
  ['D5', 1.6, 'G4'],
  ['D5', 0.8],
  ['B4', 2.4, 'G4'],
  ['C5', 1.6, 'C4'],
  ['C5', 0.8],
  ['G4', 2.4, 'E4'],
  ['A4', 1.6, 'F4'],
  ['A4', 0.8],
  ['C5', 1.35, 'F4'],
  ['B4', 0.45],
  ['A4', 0.9],
  ['G4', 1.35, 'C4'],
  ['A4', 0.45],
  ['G4', 0.9],
  ['E4', 2.6, 'C4'],
  [null, 1.4],
];

class CajitaMusicaNavidena {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reproduciendo = false;
    this.indice = 0;
    this.timerId = null;
    this.audioPersonalizado = null;
    this.rutaPersonalizada = null;
    this.volumen = 0.22;
  }

  configurarArchivoPersonalizado(ruta) {
    this.rutaPersonalizada = ruta || null;
  }

  _asegurarContexto() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volumen;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _tocarNotaCajita(freq, duracion = 0.8, ganancia = 0.35, retraso = 0) {
    const ctx = this._asegurarContexto();
    if (!ctx || !this.masterGain) return;

    const inicio = ctx.currentTime + retraso;

    // Tono principal cristalino (sine)
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, inicio);

    // Armónico superior suave (da el timbre real de cajita de música / celesta)
    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, inicio);

    const env1 = ctx.createGain();
    env1.gain.setValueAtTime(0.0001, inicio);
    env1.gain.exponentialRampToValueAtTime(ganancia, inicio + 0.015);
    env1.gain.exponentialRampToValueAtTime(0.0001, inicio + duracion * 1.45);

    const env2 = ctx.createGain();
    env2.gain.setValueAtTime(0.0001, inicio);
    env2.gain.exponentialRampToValueAtTime(ganancia * 0.16, inicio + 0.01);
    env2.gain.exponentialRampToValueAtTime(0.0001, inicio + duracion * 0.55);

    osc1.connect(env1);
    osc2.connect(env2);
    env1.connect(this.masterGain);
    env2.connect(this.masterGain);

    osc1.start(inicio);
    osc2.start(inicio);
    osc1.stop(inicio + duracion * 1.55);
    osc2.stop(inicio + duracion * 0.65);
  }

  _programarSiguienteNota() {
    if (!this.reproduciendo) return;

    const [nota, tiempos, acompanamiento] = MELODIA_CAJITA[this.indice];
    const tempoSegundos = 0.48; // Tranquilo y dulce
    const duracionSeg = tiempos * tempoSegundos;

    if (nota && FRECUENCIAS[nota]) {
      this._tocarNotaCajita(FRECUENCIAS[nota], Math.max(0.7, duracionSeg), 0.32, 0);
    }
    if (acompanamiento && FRECUENCIAS[acompanamiento]) {
      this._tocarNotaCajita(
        FRECUENCIAS[acompanamiento],
        Math.max(0.9, duracionSeg * 1.2),
        0.13,
        0.02
      );
    }

    this.indice = (this.indice + 1) % MELODIA_CAJITA.length;
    this.timerId = window.setTimeout(() => {
      this._programarSiguienteNota();
    }, duracionSeg * 1000);
  }

  iniciar() {
    if (this.reproduciendo) return;
    this.reproduciendo = true;

    if (this.rutaPersonalizada) {
      try {
        if (!this.audioPersonalizado) {
          this.audioPersonalizado = new Audio(this.rutaPersonalizada);
          this.audioPersonalizado.loop = true;
          this.audioPersonalizado.volume = 0.35;
        }
        this.audioPersonalizado.play().catch(() => {
          // Si el archivo personalizado falla, caemos en la cajita sintetizada
          this._asegurarContexto();
          this._programarSiguienteNota();
        });
        return;
      } catch {
        // Fallback a cajita
      }
    }

    this._asegurarContexto();
    this._programarSiguienteNota();
  }

  detener() {
    this.reproduciendo = false;
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.audioPersonalizado) {
      this.audioPersonalizado.pause();
    }
  }

  alternar() {
    if (this.reproduciendo) {
      this.detener();
      return false;
    }
    this.iniciar();
    return true;
  }

  /**
   * Efectos sutiles de campanita para interacciones tiernas.
   * @param {'abrir' | 'bloqueado' | 'canjear' | 'entrar'} tipo
   */
  tocarEfecto(tipo) {
    try {
      this._asegurarContexto();
      if (tipo === 'abrir') {
        this._tocarNotaCajita(FRECUENCIAS.C5, 0.55, 0.25, 0);
        this._tocarNotaCajita(FRECUENCIAS.E5, 0.55, 0.25, 0.08);
        this._tocarNotaCajita(FRECUENCIAS.G5, 0.65, 0.27, 0.16);
        this._tocarNotaCajita(FRECUENCIAS.C6, 0.9, 0.28, 0.25);
      } else if (tipo === 'entrar') {
        this._tocarNotaCajita(FRECUENCIAS.G4, 0.5, 0.2, 0);
        this._tocarNotaCajita(FRECUENCIAS.C5, 0.6, 0.22, 0.09);
        this._tocarNotaCajita(FRECUENCIAS.E5, 0.7, 0.24, 0.18);
        this._tocarNotaCajita(FRECUENCIAS.G5, 0.95, 0.25, 0.27);
      } else if (tipo === 'canjear') {
        this._tocarNotaCajita(FRECUENCIAS.E5, 0.45, 0.24, 0);
        this._tocarNotaCajita(FRECUENCIAS.A5, 0.75, 0.26, 0.1);
      } else if (tipo === 'bloqueado') {
        this._tocarNotaCajita(FRECUENCIAS.E5, 0.25, 0.14, 0);
        this._tocarNotaCajita(FRECUENCIAS.D5, 0.35, 0.12, 0.11);
      }
    } catch {
      // Silencio si el navegador bloquea el audio
    }
  }
}

export const cajitaMusica = new CajitaMusicaNavidena();
