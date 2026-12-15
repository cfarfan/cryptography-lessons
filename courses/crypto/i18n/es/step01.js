// Español: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hash-fingerprint": {
    "title": "Un hash es una huella",
    "summary": "Descargas una ISO de Linux de 4 GB y la comparas con el SHA-256 publicado: 32 bytes que cambian por completo si cambia un solo bit del archivo.",
    "nodes": {
      "iso": { "label": "linux.iso", "sub": "descarga de 4 GB" },
      "bad": { "label": "Copia dañada", "sub": "un bit invertido" },
      "sha": { "label": "SHA-256", "sub": "función hash", "tag": "hash" },
      "dig": { "label": "Tu digest", "sub": "32 bytes" },
      "pub": { "label": "Hash publicado", "sub": "página oficial, HTTPS" }
    },
    "edges": {
      "i-s": "lee 4 GB",
      "s-d": "digest",
      "p-d": "compara",
      "b-s": "lee 4 GB",
      "d-i": "¿revertir?"
    },
    "steps": [
      {
        "title": "¿Este archivo de 4 GB es el real?",
        "text": [
          "Descargas un instalador de Linux de 4 GB desde un mirror. Algunos bits podrían estar dañados, o el mirror podría servir un archivo alterado.",
          "Una <b>función hash</b> como SHA-256 lee cada byte y produce un digest corto: una huella del archivo."
        ],
        "metrics": [
          { "label": "Entrada", "value": "4 GB" },
          { "label": "Digest", "value": "32 bytes" }
        ],
        "flows": [ "4 GB", "e3b7…41fa" ]
      },
      {
        "title": "Misma entrada, mismo digest, tamaño fijo",
        "text": [
          "Vuelve a hashear el mismo archivo y obtienes exactamente los mismos 64 caracteres hex. El hashing es <b>determinista</b>.",
          "Un archivo de 1 byte y uno de 4 GB dan ambos 256 bits. El tamaño del digest nunca depende de la entrada."
        ],
        "subs": { "dig": "256 bits · e3b7…41fa" },
        "flows": [ "mismos 4 GB", "e3b7…41fa" ],
        "callout": "Corrida 1: e3b7…41fa · Corrida 2: e3b7…41fa"
      },
      {
        "title": "Compara con el hash publicado",
        "text": [
          "El proyecto publica el SHA-256 de cada versión en su propio sitio. Comparas tu digest con ese.",
          "Los 64 caracteres coinciden, así que tu archivo es la versión oficial bit por bit. Esa verificación es de <b>integridad</b>."
        ],
        "takeaway": "Digests iguales significan, en la práctica, archivos iguales.",
        "metrics": [ { "label": "Coinciden", "value": "64 / 64 hex" } ],
        "flows": [ "e3b7…41fa" ]
      },
      {
        "title": "Invierte un bit, cambia medio digest",
        "text": [
          "Ahora hashea una copia con un bit invertido de 32 mil millones. El nuevo digest parece no tener ninguna relación.",
          "Cambian cerca de la mitad de los 256 bits de salida. Es el <b>efecto avalancha</b>: no existe un digest \"casi igual\"."
        ],
        "subs": { "dig": "256 bits · 07c2…b19e" },
        "metrics": [
          { "label": "Bits de entrada cambiados", "value": "1 de 3.2×10¹⁰" },
          { "label": "Bits de digest cambiados", "value": "≈ 128 de 256" }
        ],
        "flows": [ "1 bit distinto", "07c2…b19e" ]
      },
      {
        "title": "No puedes ir hacia atrás",
        "text": [
          "¿Alguien podría reconstruir el archivo de 4 GB a partir de su digest de 32 bytes? No: un hash es de un solo sentido.",
          "Encontrar cualquier entrada para un digest dado requiere unos 2²⁵⁶ intentos. Eso es <b>resistencia a preimagen</b>."
        ],
        "takeaway": "Un hash: misma entrada, mismo digest de tamaño fijo; un cambio mínimo, un digest totalmente nuevo; sin vuelta atrás.",
        "subs": { "dig": "256 bits · e3b7…41fa" },
        "metrics": [ { "label": "Revertir un digest", "value": "≈ 2²⁵⁶ intentos" } ],
        "flows": [ "¿revertir?" ]
      }
    ],
    "quiz": [
      {
        "q": "Hasheas un archivo de 10 bytes y uno de 10 GB con SHA-256. ¿Cuánto miden los dos digests?",
        "options": [
          "10 bytes y unos 10 GB",
          "Ambos 32 bytes (256 bits)",
          "Ambos 64 bytes",
          "Depende del contenido"
        ],
        "why": "Una función hash siempre produce una salida de tamaño fijo. SHA-256 da 256 bits, que se muestran como 64 caracteres hex."
      },
      {
        "q": "Dos descargas tienen digests que difieren solo en el último carácter hex. ¿Qué te dice eso?",
        "options": [
          "Los archivos son casi idénticos",
          "Los archivos son distintos; no se puede leer nada más de los digests",
          "Solo difiere el último byte del archivo"
        ],
        "why": "Por el efecto avalancha, digests parecidos no significan archivos parecidos. Cualquier diferencia en el digest solo significa que las entradas difieren."
      }
    ]
  },
  "hash-collisions": {
    "title": "Colisiones y la cota del cumpleaños",
    "summary": "En una sala de 23 personas, que dos cumplan años el mismo día es como lanzar una moneda. La misma matemática hace que un hash de n bits resista colisiones solo unos 2^(n/2) intentos.",
    "nodes": {
      "room": { "label": "Fiesta de 23", "sub": "365 cumpleaños posibles" },
      "pairs": { "label": "Parejas", "sub": "23 × 22 / 2 = 253" },
      "match": { "label": "Mismo cumpleaños", "sub": "probabilidad: ?" },
      "hash": { "label": "Hash de n bits", "sub": "2ⁿ digests posibles", "tag": "hash" },
      "atk": { "label": "Caza de colisiones", "sub": "hashea entradas al azar", "tag": "atacante" },
      "real": { "label": "Hashes reales", "sub": "MD5 · 128 bits" }
    },
    "edges": {
      "r-p": "compara todas",
      "p-m": "¿alguna igual?",
      "r-m": "intuición"
    },
    "steps": [
      {
        "title": "23 personas, 365 cumpleaños",
        "text": [
          "En una fiesta de 23, ¿qué probabilidad hay de que dos invitados cumplan años el mismo día? La mayoría dice cerca de 6%, porque 23 es poco al lado de 365.",
          "La respuesta real sorprende, y es la clave de la <b>paradoja del cumpleaños</b>."
        ],
        "metrics": [
          { "label": "Invitados", "value": "23" },
          { "label": "Días", "value": "365" }
        ],
        "flows": [ "¿6%?" ]
      },
      {
        "title": "Se trata de parejas, no de personas",
        "text": [
          "Dos invitados cualesquiera pueden coincidir, y 23 invitados forman 253 <b>parejas</b>. Cada pareja tiene 1 posibilidad en 365.",
          "Con tantas oportunidades, la probabilidad de al menos una coincidencia llega a 50.7%. A grandes rasgos: aparecen coincidencias tras unas √365 ≈ 19 personas."
        ],
        "subs": { "match": "probabilidad: 50.7%" },
        "metrics": [
          { "label": "Parejas", "value": "253" },
          { "label": "P(coincide)", "value": "50.7%" }
        ],
        "flows": [ "253 parejas", "¡coincide!" ]
      },
      {
        "title": "Los hashes también cumplen años",
        "text": [
          "Una <b>colisión</b> son dos entradas distintas con el mismo digest. Un atacante hashea entradas al azar y espera a que dos coincidan.",
          "Para un hash de n bits eso toma unos 2<sup>n/2</sup> intentos, la raíz cuadrada de 2ⁿ, igual que √365 para los cumpleaños."
        ],
        "takeaway": "Un hash de n bits da solo unos n/2 bits de resistencia a colisiones.",
        "metrics": [
          { "label": "Acertar un digest dado", "value": "≈ 2ⁿ" },
          { "label": "Hallar cualquier par", "value": "≈ 2^(n/2)" }
        ],
        "flows": [ "digest" ]
      },
      {
        "title": "MD5: 128 bits, roto",
        "text": [
          "MD5 tiene digests de 128 bits, así que incluso un diseño perfecto daría solo 2⁶⁴ de resistencia a colisiones.",
          "Peor aún, en 2004 se encontraron atajos. Hoy una laptop encuentra colisiones de MD5 en segundos. MD5 está <b>roto</b> para cualquier uso de seguridad."
        ],
        "metrics": [
          { "label": "Cota de MD5", "value": "2⁶⁴" },
          { "label": "Ataque real", "value": "segundos" }
        ],
        "flows": [ "segundos" ]
      },
      {
        "title": "SHA-1: 160 bits, roto por SHAttered",
        "text": [
          "SHA-1 tiene digests de 160 bits: una cota de 2⁸⁰. En 2017 el ataque <b>SHAttered</b> construyó dos PDF distintos con el mismo SHA-1.",
          "Costó unos 2⁶³ cálculos de SHA-1, enorme pero alcanzable con hardware a escala de Google. Los navegadores ya estaban retirando los certificados SHA-1."
        ],
        "subs": { "real": "SHA-1 · 160 bits" },
        "metrics": [
          { "label": "Cota de SHA-1", "value": "2⁸⁰" },
          { "label": "SHAttered (2017)", "value": "≈ 2⁶³" }
        ],
        "flows": [ "≈ 2⁶³ de trabajo" ]
      },
      {
        "title": "SHA-256: 2¹²⁸ y resiste",
        "text": [
          "SHA-256 tiene digests de 256 bits, así que una colisión requiere unos 2¹²⁸ intentos, lo mismo que la fuerza bruta contra una clave de 128 bits.",
          "No se conoce ningún atajo. Usa <b>SHA-256</b>, SHA-3 o BLAKE2 siempre que importen las colisiones: certificados, firmas, IDs de archivos."
        ],
        "takeaway": "¿Quieres 128 bits de seguridad ante colisiones? Necesitas un hash de 256 bits.",
        "subs": {
          "hash": "256 bits · 2²⁵⁶ digests",
          "real": "SHA-256 · 256 bits"
        },
        "metrics": [
          { "label": "Cota de SHA-256", "value": "2¹²⁸" },
          { "label": "Ataque conocido", "value": "ninguno" }
        ],
        "flows": [ "digest", "hacen falta 2¹²⁸" ]
      }
    ],
    "quiz": [
      {
        "q": "Un sistema usa un hash de 64 bits como ID único de los archivos subidos. ¿Más o menos cuántos archivos hasta que una colisión sea probable?",
        "options": [
          "Unos 2⁶⁴ archivos",
          "Unos 2³² archivos, cerca de 4 mil millones",
          "Unos 64 archivos",
          "Nunca: 64 bits sobran"
        ],
        "why": "Por la cota del cumpleaños, las colisiones se vuelven probables tras unos 2^(n/2) elementos: 2³² para un hash de 64 bits."
      },
      {
        "q": "¿Por qué MD5 y SHA-1 se consideran rotos y SHA-256 no?",
        "options": [
          "Son más lentos de calcular",
          "Existen ataques de colisión prácticos contra ellos; no se conoce ninguno contra SHA-256",
          "Sus digests se pueden revertir a la entrada original"
        ],
        "why": "Se construyeron entradas reales que colisionan para MD5 (2004) y SHA-1 (SHAttered, 2017). SHA-256 no tiene ningún atajo conocido por debajo de su cota del cumpleaños de 2¹²⁸."
      }
    ]
  },
  "proof-of-work": {
    "title": "Proof of work",
    "summary": "Un minero debe encontrar un nonce cuyo digest SHA-256 empiece con 0000: unos 65,536 intentos en promedio, mientras que cualquiera puede verificar la respuesta con un solo hash.",
    "nodes": {
      "blk": { "label": "Datos del bloque", "sub": "transacciones + nonce 0" },
      "sha": { "label": "SHA-256", "sub": "un hash por intento", "tag": "hash" },
      "chk": { "label": "¿Empieza 0000?", "sub": "el objetivo", "tag": "chequeo" },
      "ver": { "label": "Cualquier nodo", "sub": "verifica la respuesta" }
    },
    "edges": {
      "b-s": "datos + nonce",
      "s-c": "digest",
      "c-b": "no: nonce + 1"
    },
    "steps": [
      {
        "title": "Un acertijo que solo resuelve la fuerza bruta",
        "text": [
          "Un minero quiere publicar un bloque. La regla: el SHA-256 del bloque, incluido un contador llamado <b>nonce</b>, debe empezar con cuatro ceros hex.",
          "Con el nonce 0 el digest empieza con 8c1f. No alcanza."
        ],
        "metrics": [
          { "label": "Objetivo", "value": "0000…" },
          { "label": "Intentos", "value": "1" }
        ],
        "flows": [ "nonce 0", "8c1f…" ]
      },
      {
        "title": "Prueba, falla, suma uno, repite",
        "text": [
          "Los hashes son impredecibles, así que <b>no hay atajo</b>: el minero incrementa el nonce y vuelve a hashear.",
          "Cada dígito hex es 0 con probabilidad 1 en 16, así que cuatro ceros salen una vez cada 16⁴ intentos."
        ],
        "subs": { "blk": "transacciones + nonce 1, 2, 3…" },
        "metrics": [
          { "label": "Prob. por intento", "value": "1 / 65,536" },
          { "label": "Intentos", "value": "3" }
        ],
        "flows": [ "nonce 1", "3a07…", "nonce + 1" ]
      },
      {
        "title": "Unos 65,536 intentos después",
        "text": [
          "En promedio toma 16⁴ = 65,536 intentos. En esta corrida de juguete, el nonce 71,284 da un digest que empieza con 0000a91c.",
          "Ese nonce es la <b>proof of work</b>: la evidencia de que alguien gastó cómputo real."
        ],
        "subs": { "blk": "transacciones + nonce 71,284" },
        "metrics": [
          { "label": "Intentos promedio", "value": "65,536" },
          { "label": "Esta corrida", "value": "71,285" }
        ],
        "flows": [ "nonce 71,284", "0000a91c…" ],
        "callout": "0000a91c… encontrado (de juguete)"
      },
      {
        "title": "Un cero más: 16× el trabajo",
        "text": [
          "Sube el objetivo a cinco ceros y el promedio pasa a 16⁵ ≈ 1 millón de intentos; con seis ceros, unos 16.8 millones.",
          "Esta perilla es la <b>dificultad</b>. Bitcoin la ajusta para que toda la red necesite unos 10 minutos por bloque."
        ],
        "subs": { "chk": "objetivo: 5 ceros" },
        "labels": { "c-b": "no: sigue" },
        "metrics": [
          { "label": "4 ceros", "value": "65,536" },
          { "label": "5 ceros", "value": "1,048,576" },
          { "label": "6 ceros", "value": "16.8 M" }
        ],
        "flows": [ "0000f3…", "no alcanza" ]
      },
      {
        "title": "Verificar cuesta un hash",
        "text": [
          "Cualquiera puede verificar el trabajo: hashea el bloque una vez con el nonce publicado y mira los primeros dígitos.",
          "Difícil de encontrar, trivial de verificar: esta <b>asimetría</b> es lo que hace útil la proof of work contra el spam y en las blockchains."
        ],
        "takeaway": "Proof of work: cara de encontrar, un hash para verificar; cada cero hex extra es 16× más trabajo.",
        "subs": {
          "chk": "objetivo: 4 ceros",
          "ver": "1 hash: válido"
        },
        "metrics": [
          { "label": "Minero", "value": "≈ 65,536 hashes" },
          { "label": "Verificador", "value": "1 hash" }
        ],
        "flows": [ "nonce 71,284" ]
      }
    ],
    "quiz": [
      {
        "q": "Un acertijo pide un digest que empiece con 3 ceros hex. ¿Cuántos intentos toma más o menos en promedio?",
        "options": [
          "3",
          "48",
          "4,096",
          "65,536"
        ],
        "why": "Cada dígito hex es 0 con probabilidad 1/16, así que tres ceros toman unos 16³ = 4,096 intentos."
      },
      {
        "q": "¿Por qué un verificador puede comprobar una proof of work tan barato?",
        "options": [
          "Reutiliza la GPU del minero",
          "Solo hashea el bloque una vez con el nonce dado",
          "Confía en la firma del minero",
          "Revisa una muestra al azar de los intentos"
        ],
        "why": "Encontrar el nonce requiere muchos intentos, pero verificar requiere un solo hash del bloque con ese nonce."
      }
    ]
  }
});
