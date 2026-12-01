/**
 * ============================================================================
 *  ARCHIVO PRINCIPAL DE PERSONALIZACIÓN — CALENDARIO DE ADVIENTO CINNAMOROLL
 * ============================================================================
 *
 *  Edita este único archivo para personalizar nombres, contraseña, música y
 *  los 24 regalos (del 1 al 24 de diciembre).
 *
 *  CONSEJO PARA PROBAR TODOS LOS DÍAS ANTES DEL 24 DE DICIEMBRE:
 *  - Abre la página añadiendo ?preview=cinnamoroll al final de la URL, O
 *  - Presiona Ctrl + Shift + P en cualquier momento, O
 *  - Haz 5 clics seguidos en la estrella pequeña del pie de página.
 *  Ahí podrás desbloquear los 24 días, simular cualquier fecha y probar todo.
 */

export const CONFIG_CALENDARIO = {
  // Nombres y dedicatoria principal
  nombreNovia: 'Mi Catalinha', // Ej: 'Sofi', 'Valeria', 'Mi cielo'
  nombreTuyo: 'Tu netinho', // Ej: 'Mateo', 'Carlos'
  anio: 2026, // Diciembre de 2026 (días 1 al 24)

  tituloPrincipal: '24 Días Contigo',
  subtituloPrincipal:
    'Cada día hasta Nochebuena, Cinnamoroll trae una pequeña sorpresa hecha especialmente para ti.',
  notaPie: 'Hecho con todo mi cariño para nuestra Navidad juntos',

  // Clave secreta para activar TU Modo Vista Previa (solo tú la sabes)
  claveVistaPrevia: '6789',

  // Pantalla de bienvenida con pregunta o contraseña secreta de pareja
  pantallaSecreta: {
    activa: true, // Cambia a false si prefieres que entre directo sin pantalla de acceso
    titulo: 'Un regalo especial te espera',
    saludo: '¡Hola, mi catalinha hermosa',
    descripcion:
      'Cinnamoroll está cuidando tus 24 regalos de Navidad. Responde nuestra pregunta secreta para abrir el sobre:',
    pregunta: '¿Cual fue la serie que nos dejo metidos en la vacaciones de invierno?',
    // Puedes poner varias respuestas válidas (no importan mayúsculas ni tildes)
    respuestasValidas: ['THE BOYS', 'The boys', 'the boys', 'The Boys'],
    placeholder: 'Escribe tu respuesta aquí...',
    pista: 'Empieza con "The...." ☁️',
    textoBoton: 'Abrir mi calendario',
    mensajeError: 'Casi... ¡intenta de nuevo o mira la pistita! ❄️',
  },

  // Música navideña de fondo
  musica: {
    // Por defecto usa la cajita de música navideña integrada (no requiere archivos).
    // Si quieres usar un MP3 propio, guárdalo en `public/audio/cancion.mp3`
    // y escribe aquí: './audio/cancion.mp3'
    archivoPersonalizado: '',
    nombrePista: 'Cajita navideña de Cinnamoroll',
  },
};

/**
 * TIPOS DE REGALO SOPORTADOS (campo `tipo`):
 * ----------------------------------------------------------------------------
 *  1. 'carta'     -> Carta romántica en papel crema con firma y sello de corazón
 *  2. 'cupon'     -> Cupón canjeable con botón interactivo y sello "¡CANJEADO!"
 *  3. 'foto'      -> Recuerdo estilo Polaroid (pon tus fotos en public/fotos/)
 *  4. 'cancion'   -> Dedicatoria musical / video (enlace a Spotify o YouTube)
 *  5. 'sorpresa'  -> Mini-actividad interactiva (subtipo: 'raspadita',
 *                    'frasco-razones', 'galleta-fortuna' o 'quiz-pareja')
 *  6. 'pista'     -> Pista secreta hacia un regalo físico real (con pista extra)
 *
 * PALETAS SUAVES PARA CADA PUERTITA (campo `estilo`, opcional):
 *   'cielo' | 'crema' | 'fresa' | 'canela' | 'menta'
 */

export const REGALOS_24_DIAS = [
  {
    dia: 1,
    tipo: 'cupon',
    estilo: 'fresa',
    titulo: 'Masaje relajante + Click Sushi',
    subtitulo: 'Tu primer regalo de Adviento 🍣',
    icono: '🍣',
    ilustracion: './images/cocoa-arbol.jpg',
    cupon: {
      codigo: 'CINNA-SUSHI-01',
      titulo: 'Vale VIP: Masaje + Sushi click',
      beneficio:
        'Para empezar diciembre consintiéndote como te mereces: primero te hago un masaje súper relajante sin apuros y después vamos juntos a comer un delicioso sushi al local de Click Sushi.',
      validez: 'Válido desde hoy, cuando tú digas',
      condicion: 'Incluye cariños extra, elección libre de rolls.',
    },
    notaExtra:
      '¡Bienvenida a tus 24 días de sorpresas navideñas! Toca el botón cuando quieras canjearlo y muéstramelo.',
  },
  {
    dia: 2,
    tipo: 'cupon',
    estilo: 'cielo',
    titulo: 'Noche de pelis y chocolate caliente',
    subtitulo: 'Plan invernal acogedor',
    icono: '🎟️',
    cupon: {
      codigo: 'CINNA-PELIS-02',
      titulo: 'Maratón de Películas Navideñas',
      beneficio:
        'Tú eliges la película (o las dos), las mantitas más suaves y yo preparo chocolate caliente con malvaviscos y algo rico para picar.',
      validez: 'Válido cuando tú quieras, sin fecha de vencimiento',
      condicion: 'Incluye abrazos ilimitados y cero celulares.',
    },
    notaExtra: 'Cuando quieras usarlo, toca el botón de canjear y muéstramelo.',
  },
  {
    dia: 3,
    tipo: 'cancion',
    estilo: 'crema',
    titulo: 'Una canción para encender diciembre',
    subtitulo: 'Dedicatoria musical #1',
    icono: '🎵',
    cancion: {
      titulo: 'All I Want for Christmas Is You',
      artista: 'Mariah Carey (o cámbiala por su canción favorita)',
      // Pega aquí el enlace real de Spotify o YouTube que quieras dedicarle:
      url: 'https://open.spotify.com/search/All%20I%20Want%20for%20Christmas%20Is%20You',
      plataforma: 'Escuchar canción',
      dedicatoria:
        'Cada vez que suena algo navideño pienso en lo afortunado que soy de cerrar este año a tu lado. No necesito nada debajo del árbol si estás conmigo.',
    },
  },
  {
    dia: 4,
    tipo: 'sorpresa',
    subtipo: 'raspadita',
    estilo: 'canela',
    titulo: 'Rasca y descubre tu sorpresa',
    subtitulo: 'Tarjeta mágica cubierta de nieve',
    icono: '✨',
    raspadita: {
      instruccion: 'Desliza tu dedo o cursor sobre la nieve dorada para revelar tu premio:',
      premioTitulo: '¡Antojo dulce a domicilio!',
      premioTexto:
        'Hoy (o el día que quieras) te debo tu postre, helado o rol de canela favorito. Solo dímelo y lo consigo para ti.',
      etiqueta: 'Premio desbloqueado 🧁',
    },
  },
  {
    dia: 5,
    tipo: 'foto',
    estilo: 'menta',
    titulo: 'Uno de mis momentos favoritos contigo',
    subtitulo: 'Recuerdo Polaroid #1',
    icono: '📸',
    polaroid: {
      // Cambia esta ruta cuando subas tu foto a `public/fotos/foto-1.jpg`
      imagen: './images/hero-villa.jpg',
      fecha: 'Un recuerdo que atesoro ✨',
      leyenda: 'Contigo cualquier día normal se vuelve mágico',
      mensaje:
        'Puedes cambiar esta imagen por una foto nuestra en la carpeta public/fotos/. Mientras tanto, quiero recordarte que cada instante a tu lado es mi lugar seguro favorito.',
    },
  },
  {
    dia: 6,
    tipo: 'pista',
    estilo: 'fresa',
    titulo: 'Pista secreta #1',
    subtitulo: 'Hay un detallito real esperándote',
    icono: '🔎',
    pista: {
      intro:
        '¡Atención exploradora navideña! Cinnamoroll escondió un pequeño regalo físico para ti hoy:',
      pistaPrincipal:
        'Busca cerca del lugar donde siempre guardas algo dulce o donde preparas tu bebida favorita por la mañana.',
      pistaExtra:
        'Pista extra: Si aún no lo encuentras, pregúntame mirándome con ojitos de Cinnamoroll y te daré una señal 😉',
      notaFinal: 'Nota para editar: cambia esta pista por el escondite real o por el detalle que le darás hoy.',
    },
  },
  {
    dia: 7,
    tipo: 'cupon',
    estilo: 'canela',
    titulo: 'Desayuno o merienda consentida',
    subtitulo: 'Vale dulce de domingo',
    icono: '🥐',
    cupon: {
      codigo: 'CINNA-CAFE-07',
      titulo: 'Merienda Especial con Roles de Canela',
      beneficio:
        'Válido por un desayuno en la cama o una merienda súper acogedora con cafecito/té y tu panecillo o rol de canela favorito.',
      validez: 'Canjeable cualquier mañana o tarde',
      condicion: 'No tienes que mover ni un dedo, yo preparo y sirvo todo.',
    },
  },
  {
    dia: 8,
    tipo: 'sorpresa',
    subtipo: 'frasco-razones',
    estilo: 'cielo',
    titulo: 'El frasquito mágico de Cinnamoroll',
    subtitulo: 'Toca el frasco para sacar papelitos',
    icono: '🫙',
    frasco: {
      instruccion: 'Cada clic saca un papelito nuevo con una de las mil razones por las que te amo:',
      razones: [
        'Por la forma en que se iluminan tus ojos cuando hablas de algo que te emociona.',
        'Porque tu risa tiene el poder instantáneo de arreglarme cualquier día difícil.',
        'Por tu ternura y la forma tan bonita en que cuidas a las personas que quieres.',
        'Porque hasta quedarnos sin hacer nada contigo se siente como el mejor plan.',
        'Por lo fuerte, inteligente y auténtica que eres todos los días.',
        'Por cada abrazo tuyo que se siente exactamente como llegar a casa.',
        'Porque contigo aprendí que el amor de verdad es tranquilo, divertido y hermoso.',
      ],
    },
  },
  {
    dia: 9,
    tipo: 'carta',
    estilo: 'crema',
    titulo: 'Lo que más admiro de ti',
    subtitulo: 'Una cartita desde el corazón',
    icono: '❄️',
    contenido: [
      'A veces en medio de la rutina no nos detenemos lo suficiente a decir en voz alta lo mucho que admiramos a la persona que amamos.',
      'Hoy quiero que sepas que admiro tu corazón, tu manera de ver las cosas bonitas de la vida y todo el esfuerzo que pones en tus sueños. Me haces sentir súper orgulloso de ti.',
      'Gracias por dejarme acompañarte, reír contigo y ser tu equipo en las buenas y en las no tan buenas.',
    ],
    firma: 'Siempre tu fan número uno 💙',
  },
  {
    dia: 10,
    tipo: 'cancion',
    estilo: 'menta',
    titulo: 'Nuestra playlist de invierno',
    subtitulo: 'Música para días de frío y mantitas',
    icono: '🎧',
    cancion: {
      titulo: 'Playlist: Navidad Cozy & Nosotros',
      artista: 'Selección especial para ti',
      url: 'https://open.spotify.com/search/cozy%20christmas%20lofi',
      plataforma: 'Abrir playlist',
      dedicatoria:
        'Puedes cambiar este enlace por una playlist hecha por ti en Spotify o YouTube con canciones que te recuerden a ella. ¡Es un detallazo que siempre emociona!',
    },
  },
  {
    dia: 11,
    tipo: 'carta',
    estilo: 'cielo',
    titulo: 'Gracias por existir en mi vida',
    subtitulo: 'Una cartita navideña para ti',
    icono: '💌',
    contenido: [
      'Quería aprovechar este día de diciembre para frenar un ratito y decirte lo feliz que me hace compartir mi vida contigo.',
      'Me encanta cómo haces que cada día sea más bonito solo con estar ahí, con tus risas, tu ternura y la forma tan especial en que me acompañas.',
      'Todavía quedan muchos regalos por abrir hasta el 24, pero ninguno le gana a tenerte a mi lado.',
    ],
    firma: 'Con todo mi corazón, hoy y siempre ♥',
  },
  {
    dia: 12,
    tipo: 'sorpresa',
    subtipo: 'galleta-fortuna',
    estilo: 'canela',
    titulo: '¡Mitad de Adviento! Rol de la fortuna',
    subtitulo: 'Ya recorrimos 12 días juntos',
    icono: '🌀',
    galleta: {
      instruccion: '¡Llegamos a la mitad del camino hasta Nochebuena! Toca el rol de canela mágico para descubrir tu deseo secreto:',
      deseoTitulo: 'Deseo navideño cumplido ✨',
      deseoTexto:
        'Hoy tienes derecho a pedirme UN favor o caprichito tierno (desde que te cante una canción hasta ir por un café juntos) y no puedo decir que no.',
      fraseExtra: 'Gracias por hacer estos primeros 12 días tan especiales.',
    },
  },
  {
    dia: 13,
    tipo: 'foto',
    estilo: 'fresa',
    titulo: 'Mi sonrisa favorita del mundo',
    subtitulo: 'Recuerdo Polaroid #2',
    icono: '📷',
    polaroid: {
      imagen: './images/cocoa-arbol.jpg',
      fecha: 'Mi lugar favorito es contigo 💕',
      leyenda: 'Tu sonrisa ilumina más que todas las luces de Navidad',
      mensaje:
        'Reemplaza esta foto por una en la que salga sonriendo (o una selfie de los dos). Cada vez que veo tu sonrisa siento que todo está bien en el mundo.',
    },
  },
  {
    dia: 14,
    tipo: 'pista',
    estilo: 'menta',
    titulo: 'Pista secreta #2',
    subtitulo: 'Segunda misión navideña',
    icono: '🎁',
    pista: {
      intro: '¡Cinnamoroll dejó otra sorpresita cerca de ti!',
      pistaPrincipal:
        'Mira dentro de tu mochila, bolso favorito o en el cajón donde guardas tus cosas lindas.',
      pistaExtra:
        'Pista extra: Tiene envoltura especial y viene acompañada de un beso enorme de mi parte.',
      notaFinal: 'Recuerda personalizar esta pista según el detalle físico que quieras darle el día 14.',
    },
  },
  {
    dia: 15,
    tipo: 'cupon',
    estilo: 'fresa',
    titulo: 'Cena a tu total elección',
    subtitulo: 'Tú decides el menú de hoy',
    icono: '🍽️',
    cupon: {
      codigo: 'CINNA-CENA-15',
      titulo: 'Noche de Cena Especial',
      beneficio:
        'Tú eliges exactamente qué quieres cenar: vamos a tu restaurante favorito, pedimos tu comida preferida o te la cocino con mucho amor.',
      validez: 'Válido para cualquier noche que te provoque',
      condicion: 'Postre obligatoriamente incluido.',
    },
  },
  {
    dia: 16,
    tipo: 'carta',
    estilo: 'cielo',
    titulo: 'Nuestros pequeños rituales',
    subtitulo: 'Las cosas chiquitas que lo son todo',
    icono: '🌟',
    contenido: [
      'Me he dado cuenta de que mis recuerdos más bonitos contigo no son solo los días grandes, sino las cosas pequeñitas: nuestros chistes internos, mirarnos y entendernos sin decir nada, los mensajes de buenos días y cómo siempre encuentro paz cuando te abrazo.',
      'Quiero seguir coleccionando mil días normales contigo, porque contigo lo ordinario siempre se siente extraordinario.',
    ],
    firma: 'Tu cómplice favorito ✨',
  },
  {
    dia: 17,
    tipo: 'sorpresa',
    subtipo: 'quiz-pareja',
    estilo: 'crema',
    titulo: 'Mini quiz navideño de pareja',
    subtitulo: '3 preguntitas dulces sobre nosotros',
    icono: '🎀',
    quiz: {
      intro: 'Responde estas 3 preguntas rápidas (puedes editarlas con sus propios recuerdos en calendario.js):',
      preguntas: [
        {
          pregunta: '¿Cuál es el plan navideño perfecto para nosotros?',
          opciones: [
            'Manta, pelis, chocolate caliente y abrazos',
            'Pasear viendo luces de Navidad de la mano',
            '¡Las dos cosas juntas!',
          ],
          respuestaCorrecta: 2,
          comentario: '¡Exacto! Mientras sea contigo, cualquier plan es 10/10.',
        },
        {
          pregunta: '¿Qué tanto te quiero?',
          opciones: [
            'Muchísimo',
            'Hasta las nubes de Cinnamoroll y de vuelta',
            'Infinitamente más de lo que cabe en 24 regalos',
          ],
          respuestaCorrecta: 2,
          comentario: '¡Todas eran verdad, pero esa es la más exacta! ♥',
        },
        {
          pregunta: '¿Quién tiene la sonrisa más bonita del universo?',
          opciones: ['Tú', 'Obviamente tú', 'Tú, sin discusión posible'],
          respuestaCorrecta: 1,
          comentario: 'Cero dudas, 100% confirmado científicamente ✨',
        },
      ],
      premioFinal: '¡100% en amor! Ganaste un abrazo gigante de 60 segundos + un besito en la frente.',
    },
  },
  {
    dia: 18,
    tipo: 'cancion',
    estilo: 'canela',
    titulo: 'La canción que suena a abrazarte',
    subtitulo: 'Dedicatoria musical #3',
    icono: '🎶',
    cancion: {
      titulo: 'Lover (o vuestra canción romántica especial)',
      artista: 'Edita con el artista y canción que les encante',
      url: 'https://open.spotify.com/search/Lover%20Taylor%20Swift',
      plataforma: 'Escuchar ahora',
      dedicatoria:
        'Ponla un ratito, cierra los ojos e imagina que estamos bailando lento con las luces del arbolito encendidas.',
    },
  },
  {
    dia: 19,
    tipo: 'cupon',
    estilo: 'menta',
    titulo: 'Día libre de preocupaciones',
    subtitulo: 'Yo me encargo de todo',
    icono: '🧸',
    cupon: {
      codigo: 'CINNA-RELAX-19',
      titulo: 'Comodín "Hoy Descansas Tú"',
      beneficio:
        'Elige una tarea, recado o pendiente que te dé pereza hacer y yo me encargo por completo mientras tú descansas.',
      validez: 'Válido siempre que necesites un respiro',
      condicion: 'Se acompaña automáticamente de tu bebida favorita.',
    },
  },
  {
    dia: 20,
    tipo: 'foto',
    estilo: 'cielo',
    titulo: 'Un recuerdo cerquita del corazón',
    subtitulo: 'Recuerdo Polaroid #3',
    icono: '🌨️',
    polaroid: {
      imagen: './images/gate-sobre.jpg',
      fecha: 'Para recordar siempre ❄️',
      leyenda: 'Faltan solo 4 días para Nochebuena juntos',
      mensaje:
        'Coloca aquí otra de tus fotos favoritas juntos. Gracias por regalarme tantos momentos hermosos este año; no puedo esperar a todos los que vienen.',
    },
  },
  {
    dia: 21,
    tipo: 'sorpresa',
    subtipo: 'raspadita',
    estilo: 'fresa',
    titulo: 'Raspadita especial de cuenta regresiva',
    subtitulo: '¡Ya casi llega Nochebuena!',
    icono: '🎄',
    raspadita: {
      instruccion: 'Raspa la escarcha mágica para ver qué preparó Cinnamoroll para estos últimos días:',
      premioTitulo: '¡Tarde de fotos y paseo navideño!',
      premioTexto:
        'Vamos a caminar, ver luces bonitas, tomar algo calentito y sacarnos fotos lindas para guardar en nuestro álbum.',
      etiqueta: 'Plan mágico desbloqueado 📸',
    },
  },
  {
    dia: 22,
    tipo: 'pista',
    estilo: 'canela',
    titulo: 'Pista secreta #3',
    subtitulo: 'Antesala de Nochebuena',
    icono: '🗝️',
    pista: {
      intro: 'Solo faltan dos días para el 24 y hay un pequeño tesoro esperándote:',
      pistaPrincipal:
        'Pídeme que cierre la mano y elige izquierda o derecha... ¡o busca debajo de tu almohada esta noche!',
      pistaExtra:
        'Pista extra: Es algo pensado solo para ti, con olor o toque muy navideño.',
      notaFinal: 'Edita esta pista si tienes un detallito físico especial para el 22 de diciembre.',
    },
  },
  {
    dia: 23,
    tipo: 'cupon',
    estilo: 'crema',
    titulo: 'Cita sorpresa planeada de principio a fin',
    subtitulo: 'La víspera de Nochebuena',
    icono: '✨',
    cupon: {
      codigo: 'CINNA-VIP-23',
      titulo: 'Cita Sorpresa Total',
      beneficio:
        'Tú solo te pones linda y te dejas sorprender: yo planeo el lugar, la hora, la comida y una actividad súper especial para los dos.',
      validez: 'Válido para nuestra próxima salida especial',
      condicion: 'Código de vestimenta: cómoda, feliz y lista para sonreír.',
    },
  },
  {
    dia: 24,
    tipo: 'carta',
    esGranFinal: true,
    estilo: 'fresa',
    titulo: '¡Feliz Nochebuena, mi amor!',
    subtitulo: 'Día 24 · El Gran Final de nuestro Adviento',
    icono: '🎅',
    ilustracion: './images/nochebuena-trineo.jpg',
    contenido: [
      '¡Llegamos al 24 de diciembre! Si estás leyendo esto, ya abrimos juntos todo este caminito navideño de la mano de Cinnamoroll.',
      'Más allá de cualquier detalle, cupón o sorpresa de esta página, quiero que nunca olvides que el regalo más bonito de mi año —y de mi vida— eres tú. Gracias por tu amor, tu paciencia, tus risas y por iluminar mis días mucho más que cualquier estrella de Navidad.',
      'Te deseo una Nochebuena llena de paz, abrazos eternos y sueños cumplidos. Y ahora... dame un abrazo gigante, porque todavía queda un último regalo esperando por ti en persona.',
    ],
    firma: 'Te amo con todo mi ser. ¡Feliz Navidad! 🎄💙',
    // Bono especial del Día 24: ¡un cupón dorado extra dentro de la carta final!
    cuponBono: {
      codigo: 'NAVIDAD-2026-SIEMPRE',
      titulo: 'Vale Dorado: Un Año Nuevo Lleno de Aventuras Juntos',
      beneficio:
        'Válido por 365 días más de risas, viajes, comidas ricas, apoyo incondicional y amor infinito.',
      validez: 'Para siempre ✨',
    },
  },
];
