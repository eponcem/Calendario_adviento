/**
 * Persistencia local (localStorage) para recordar:
 * - Qué días ya abrió ella (con fecha/hora)
 * - Qué cupones ya marcó como canjeados (con fecha/hora)
 * - Si ya pasó la pantalla secreta de bienvenida
 * - Progreso en las sorpresas interactivas
 */

const STORAGE_KEY = 'calendario_cinnamoroll_v1';

const ESTADO_INICIAL = {
  puertaDesbloqueada: false,
  diasAbiertos: {}, // { [dia]: isoTimestamp }
  cuponesCanjeados: {}, // { [codigo]: isoTimestamp }
};

export function cargarProgreso() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...ESTADO_INICIAL };
    const parsed = JSON.parse(raw);
    return {
      puertaDesbloqueada: Boolean(parsed.puertaDesbloqueada),
      diasAbiertos: parsed.diasAbiertos && typeof parsed.diasAbiertos === 'object' ? parsed.diasAbiertos : {},
      cuponesCanjeados:
        parsed.cuponesCanjeados && typeof parsed.cuponesCanjeados === 'object' ? parsed.cuponesCanjeados : {},
    };
  } catch {
    return { ...ESTADO_INICIAL };
  }
}

export function guardarProgreso(estado) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
  } catch {
    // Si localStorage no está disponible (modo privado estricto), ignoramos silenciosamente
  }
}

export function reiniciarProgreso() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // noop
  }
  return { ...ESTADO_INICIAL };
}

/**
 * Normaliza cadenas para comparar respuestas sin importar mayúsculas, tildes ni espacios extra.
 */
export function normalizarTexto(texto) {
  return String(texto || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}
