/**
 * Motor de fechas y desbloqueo diario del Calendario de Adviento (1 al 24 de diciembre).
 *
 * - Usa la hora local del dispositivo (para que el día cambie exactamente a las 00:00 de su zona horaria).
 * - Soporta simulación de fechas y desbloqueo completo en Modo Vista Previa.
 */

export const TOTAL_DIAS = 24;

/**
 * Devuelve la fecha efectiva actual (real o simulada en modo vista previa).
 * @param {string | null} fechaSimuladaISO - formato "YYYY-MM-DD" o null
 * @returns {Date}
 */
export function obtenerFechaActual(fechaSimuladaISO = null) {
  if (fechaSimuladaISO) {
    const [anio, mes, dia] = fechaSimuladaISO.split('-').map(Number);
    if (!Number.isNaN(anio) && !Number.isNaN(mes) && !Number.isNaN(dia)) {
      const ahoraReal = new Date();
      return new Date(
        anio,
        mes - 1,
        dia,
        ahoraReal.getHours(),
        ahoraReal.getMinutes(),
        ahoraReal.getSeconds()
      );
    }
  }
  return new Date();
}

/**
 * Devuelve la fecha exacta de desbloqueo de un día del calendario (00:00:00 hora local).
 * @param {number} dia - 1..24
 * @param {number} anio - ej. 2026
 * @returns {Date}
 */
export function obtenerFechaDesbloqueoDia(dia, anio) {
  return new Date(anio, 11, dia, 0, 0, 0, 0); // Mes 11 = diciembre en JS
}

/**
 * Determina el estado de un día específico del calendario.
 * @param {number} dia - 1..24
 * @param {number} anio - ej. 2026
 * @param {Date} ahora
 * @param {boolean} desbloquearTodos
 */
export function evaluarEstadoDia(dia, anio, ahora, desbloquearTodos = false) {
  const fechaDesbloqueo = obtenerFechaDesbloqueoDia(dia, anio);
  const inicioHoy = new Date(
    ahora.getFullYear(),
    ahora.getMonth(),
    ahora.getDate(),
    0,
    0,
    0,
    0
  );

  const esHoy =
    ahora.getFullYear() === anio &&
    ahora.getMonth() === 11 &&
    ahora.getDate() === dia;

  const desbloqueadoPorFecha = ahora.getTime() >= fechaDesbloqueo.getTime();
  const desbloqueado = desbloquearTodos || desbloqueadoPorFecha;

  const diffMs = fechaDesbloqueo.getTime() - inicioHoy.getTime();
  const diasRestantes = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));

  return {
    desbloqueado,
    desbloqueadoPorFecha,
    esHoy,
    diasRestantes,
    fechaDesbloqueo,
  };
}

/**
 * Calcula los datos de la cuenta regresiva hacia el próximo día por abrir.
 * @param {number} anio
 * @param {Date} ahora
 */
export function calcularCuentaRegresiva(anio, ahora) {
  const inicioAdviento = obtenerFechaDesbloqueoDia(1, anio);
  const finAdviento = obtenerFechaDesbloqueoDia(TOTAL_DIAS, anio);

  // Caso 1: Antes del 1 de diciembre
  if (ahora.getTime() < inicioAdviento.getTime()) {
    return {
      estado: 'antes',
      proximoDia: 1,
      etiqueta: 'Falta muy poco para abrir el Día 1',
      ...desglosarDiferencia(inicioAdviento.getTime() - ahora.getTime()),
    };
  }

  // Caso 2: Ya es 24 de diciembre o posterior
  if (ahora.getTime() >= finAdviento.getTime()) {
    return {
      estado: 'completo',
      proximoDia: null,
      etiqueta: '¡Llegó Nochebuena! Todos los regalos están desbloqueados',
      dias: 0,
      horas: 0,
      minutos: 0,
      segundos: 0,
    };
  }

  // Caso 3: Entre el 1 y el 23 de diciembre
  const diaActual = ahora.getDate();
  const proximoDia = Math.min(TOTAL_DIAS, diaActual + 1);
  const fechaProximo = obtenerFechaDesbloqueoDia(proximoDia, anio);

  return {
    estado: 'en_curso',
    diaActual,
    proximoDia,
    etiqueta: `Próximo regalo (Día ${proximoDia}) en`,
    ...desglosarDiferencia(fechaProximo.getTime() - ahora.getTime()),
  };
}

function desglosarDiferencia(ms) {
  const totalSegundos = Math.max(0, Math.floor(ms / 1000));
  const dias = Math.floor(totalSegundos / 86400);
  const horas = Math.floor((totalSegundos % 86400) / 3600);
  const minutos = Math.floor((totalSegundos % 3600) / 60);
  const segundos = totalSegundos % 60;
  return { dias, horas, minutos, segundos };
}

export function formatearDosDigitos(num) {
  return String(num).padStart(2, '0');
}

export function formatearFechaCorta(fechaISO) {
  if (!fechaISO) return '';
  try {
    return new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(fechaISO));
  } catch {
    return '';
  }
}
