// Español: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "password-storage": {
    "title": "Guarda hashes lentos, no contraseñas",
    "summary": "Se filtra una base de 1 millón de usuarios. En texto plano, todas las contraseñas quedan expuestas; con SHA-256, una GPU prueba miles de millones de intentos por segundo; con bcrypt, el cracking avanza a paso de tortuga.",
    "nodes": {
      "atk": { "label": "Atacante", "sub": "DB filtrada · 1 GPU", "tag": "atacante" },
      "plain": { "label": "Texto plano", "sub": "sunshine1", "tag": "guardado como" },
      "sha": { "label": "SHA-256", "sub": "4b1a…e07c", "tag": "guardado como" },
      "bc": { "label": "bcrypt, costo 12", "sub": "$2b$12$…", "tag": "guardado como" }
    },
    "edges": {
      "a-p": "solo leer"
    },
    "steps": [
      {
        "title": "Se filtra 1 millón de filas",
        "text": [
          "Roban la tabla de usuarios de una tienda: 1 millón de emails con contraseñas. Lo que haya en la columna de contraseñas decide qué tan grave es.",
          "En <b>texto plano</b>, no hay nada que crackear. Todas las contraseñas quedan expuestas de golpe, y muchas se reutilizan en cuentas de email y de banco."
        ],
        "metrics": [
          { "label": "Usuarios", "value": "1,000,000" },
          { "label": "Expuestas", "value": "100%" }
        ],
        "flows": [ "1M contraseñas" ]
      },
      {
        "title": "Un hash rápido solo los frena un poco",
        "text": [
          "Guardada como SHA-256, la columna se ve revuelta. Pero el atacante puede hashear contraseñas probables y comparar.",
          "SHA-256 es un <b>hash rápido</b>: una GPU moderna calcula unos 10 mil millones por segundo. Una lista de mil millones de contraseñas comunes toma unos 0.1 s por usuario."
        ],
        "metrics": [
          { "label": "Velocidad GPU (aprox.)", "value": "≈ 10¹⁰ / s" },
          { "label": "Mil millones de intentos", "value": "≈ 0.1 s" }
        ],
        "flows": [ "intento" ]
      },
      {
        "title": "Un hash lento a propósito",
        "text": [
          "bcrypt está hecho para ser lento, y su <b>factor de costo</b> fija cuánto. Con costo 12, un hash toma unos 0.25 s en la CPU de un servidor.",
          "La misma GPU ahora logra solo unos mil intentos por segundo. Todos estos números son aproximados; dependen del hardware."
        ],
        "metrics": [
          { "label": "SHA-256 (aprox.)", "value": "≈ 10¹⁰ / s" },
          { "label": "bcrypt 12 (aprox.)", "value": "≈ 10³ / s" }
        ],
        "flows": [ "intento" ]
      },
      {
        "title": "Haz la cuenta",
        "text": [
          "Con bcrypt, mil millones de intentos toman unos 11 días para un usuario. Para el millón de usuarios, unos 30,000 años-GPU.",
          "Las contraseñas débiles como 123456 igual caen, porque están primero en la lista. Pero la <b>mayor parte</b> de la tabla queda fuera de alcance."
        ],
        "subs": {
          "sha": "toda la tabla: ≈ 1 día",
          "bc": "toda la tabla: ≈ 30,000 años-GPU"
        },
        "metrics": [
          { "label": "Por usuario, bcrypt", "value": "≈ 11 días" },
          { "label": "Todos los usuarios", "value": "≈ 30,000 años-GPU" }
        ],
        "flows": [ "crackeada", "sigue" ]
      },
      {
        "title": "Tú pagas una vez, ellos por intento",
        "text": [
          "Un login real le cuesta a tu servidor un hash bcrypt: 0.25 s, una vez. El atacante paga ese precio por cada intento.",
          "A medida que el hardware se acelera, sube el <b>costo</b>: cada +1 duplica el trabajo."
        ],
        "takeaway": "Guarda las contraseñas con un hash lento y ajustable, nunca en texto plano ni con un hash rápido.",
        "metrics": [
          { "label": "Tu login", "value": "≈ 0.25 s" },
          { "label": "Costo 12 → 13", "value": "2× trabajo" }
        ],
        "flows": [ "al instante", "rápido", "lento" ]
      }
    ],
    "quiz": [
      {
        "q": "Un equipo guarda SHA-512(contraseña) y dice \"SHA-512 es más fuerte que SHA-256, así que estamos seguros\". ¿Cuál es el problema real?",
        "options": [
          "SHA-512 se puede revertir",
          "Cualquier hash de propósito general es rápido, así que los intentos siguen siendo baratos; usa bcrypt, scrypt o Argon2id",
          "Los digests de SHA-512 son demasiado largos para guardar",
          "Ninguno: SHA-512 sirve para contraseñas"
        ],
        "why": "Crackear contraseñas es adivinar, no revertir. Un hash rápido deja a los atacantes probar miles de millones de intentos por segundo; un hash de contraseñas lento hace caro cada intento."
      },
      {
        "q": "bcrypt con costo 12 toma 0.25 s. El hardware duplica su velocidad. ¿Qué deberías hacer?",
        "options": [
          "Pasar a SHA-256",
          "Subir el costo a 13 para volver a duplicar el trabajo",
          "Bajar el costo a 11 para que los logins sigan rápidos"
        ],
        "why": "El factor de costo es exponencial: +1 duplica el trabajo, lo que devuelve el tiempo por hash a donde estaba."
      }
    ]
  },
  "salt": {
    "title": "El salt anula las tablas precalculadas",
    "summary": "Tres usuarios eligieron \"sunshine1\". Sin salt sus hashes son idénticos y una tabla precalculada los crackea al instante; con un salt aleatorio para cada uno, cada hash es único.",
    "nodes": {
      "u1": { "label": "Ana", "sub": "sunshine1" },
      "u2": { "label": "Ben", "sub": "sunshine1" },
      "u3": { "label": "Chen", "sub": "sunshine1" },
      "salt": { "label": "Salt", "sub": "16 bytes al azar c/u" },
      "h": { "label": "Hash", "sub": "hash(contraseña)", "tag": "hash" },
      "db": { "label": "Tabla de usuarios", "sub": "a1f9… · a1f9… · a1f9…" },
      "rt": { "label": "Tabla de búsqueda", "sub": "hashes precalculados", "tag": "atacante" }
    },
    "edges": {
      "r-d": "busca"
    },
    "steps": [
      {
        "title": "Misma contraseña, mismo hash",
        "text": [
          "Ana, Ben y Chen eligieron sunshine1. El sitio guarda hash(contraseña), sin nada más: un hash <b>sin salt</b>.",
          "El hashing es determinista, así que las tres filas tienen el mismo valor."
        ],
        "metrics": [ { "label": "Hashes distintos", "value": "1 para 3 usuarios" } ],
        "flows": [ "sunshine1", "sunshine1", "sunshine1", "a1f9…" ]
      },
      {
        "title": "Filas iguales filtran información",
        "text": [
          "Un atacante con la tabla ve que tres usuarios comparten contraseña, y que probablemente es una común.",
          "Crackea una fila y crackeaste las tres. Los hashes idénticos convierten un intento en muchas <b>coincidencias</b>."
        ],
        "metrics": [
          { "label": "Intentos necesarios", "value": "1" },
          { "label": "Cuentas crackeadas", "value": "3" }
        ],
        "callout": "a1f9… aparece 3 veces: crackea una, gana 3×"
      },
      {
        "title": "Hashea una vez, crackea para siempre",
        "text": [
          "Peor aún, el atacante ni siquiera tiene que hashear. Calculó los hashes de miles de millones de contraseñas comunes una vez, hace tiempo.",
          "Crackear ahora es una búsqueda. Las tablas precalculadas, como las <b>rainbow tables</b>, funcionan contra toda base sin salt que use ese hash."
        ],
        "metrics": [ { "label": "Trabajo por base", "value": "≈ 0" } ],
        "flows": [ "a1f9… = sunshine1" ]
      },
      {
        "title": "Agrega un salt aleatorio por usuario",
        "text": [
          "Al registrarse, genera 16 bytes aleatorios para cada usuario: un <b>salt</b>. Guarda hash(salt ‖ contraseña) y deja el salt en la misma fila; no es secreto.",
          "Ahora los tres hashes no tienen nada en común."
        ],
        "subs": {
          "h": "hash(salt ‖ contraseña)",
          "db": "7c02… · e95b… · 30da…"
        },
        "metrics": [ { "label": "Hashes distintos", "value": "3 para 3 usuarios" } ],
        "flows": [ "salt", "7c02…", "e95b…", "30da…" ]
      },
      {
        "title": "Ahora las tablas no sirven",
        "text": [
          "Una tabla precalculada tendría que rehacerse para cada salt posible: 2¹²⁸ de ellos. El atacante debe <b>empezar de cero</b> con cada usuario.",
          "El salt no hace más lento un intento individual, así que combínalo con un hash lento. bcrypt, scrypt y Argon2 agregan el salt por ti."
        ],
        "takeaway": "Un salt aleatorio único por usuario, más un hash lento.",
        "metrics": [
          { "label": "Tablas precalculadas", "value": "inútiles" },
          { "label": "Trabajo", "value": "× cada usuario" }
        ],
        "flows": [ "sin coincidencia" ]
      }
    ],
    "quiz": [
      {
        "q": "Un desarrollador usa un salt fijo para todos los usuarios, guardado en el archivo de configuración. ¿Qué sigue mal?",
        "options": [
          "Nada: un salt es un salt",
          "Los usuarios con la misma contraseña siguen teniendo el mismo hash, y una tabla para ese salt crackea a todos",
          "El salt debe ser secreto, no estar en la config",
          "Los salts fijos hacen más lento el hashing"
        ],
        "why": "El salt solo ayuda si es único por usuario. Un salt compartido solo significa que el atacante arma una tabla nueva y la reutiliza para toda la base."
      },
      {
        "q": "¿Dónde se debe guardar el salt de cada usuario?",
        "options": [
          "En una bóveda aparte y secreta",
          "Junto al hash, en la misma fila",
          "En ningún lado: se genera de nuevo en cada login"
        ],
        "why": "El salt no es un secreto; lo necesitas para recalcular el hash en el login. Su trabajo es ser único, no estar oculto."
      }
    ]
  },
  "memory-hard-kdf": {
    "title": "KDFs memory-hard: scrypt y Argon2",
    "summary": "Argon2id con 64 MB y 3 pasadas toma unos 0.5 s por login, y una GPU de 24 GB solo puede correr unos cientos de intentos a la vez en lugar de miles.",
    "nodes": {
      "login": { "label": "Tu login", "sub": "un usuario, un intento" },
      "argon": { "label": "Argon2id", "sub": "64 MB · 3 pasadas", "tag": "KDF" },
      "mem": { "label": "Memoria", "sub": "se llena y se relee" },
      "gpu": { "label": "GPU de cracking", "sub": "16,384 núcleos · 24 GB", "tag": "atacante" },
      "slots": { "label": "Intentos en curso", "sub": "≈ 16,000 a la vez" }
    },
    "edges": {
      "g-s": "en paralelo"
    },
    "steps": [
      {
        "title": "Las GPU ganan haciendo miles a la vez",
        "text": [
          "Una GPU tiene miles de núcleos pequeños. Los hashes que necesitan poca memoria, como SHA-256 o incluso bcrypt (unos 4 KB), pueden correr en la mayoría de ellos al mismo tiempo.",
          "Ese <b>paralelismo</b> es la verdadera ventaja del atacante sobre la única CPU de tu servidor."
        ],
        "metrics": [ { "label": "Núcleos de GPU", "value": "16,384" } ],
        "flows": [ "intento" ]
      },
      {
        "title": "Haz que cada intento necesite mucha memoria",
        "text": [
          "Una función <b>memory-hard</b> obliga a cada cálculo a llenar un gran bloque de RAM y leerlo en un orden impredecible. scrypt y Argon2 funcionan así.",
          "Usar menos memoria solo es posible recalculando mucho, lo que cuesta más tiempo."
        ],
        "metrics": [
          { "label": "Memoria por intento", "value": "64 MB" },
          { "label": "Pasadas", "value": "3" }
        ],
        "flows": [ "sunshine1", "escribe 64 MB", "relee" ]
      },
      {
        "title": "Lo bastante barato para tu servidor",
        "text": [
          "Con 64 MB y 3 pasadas, un login toma unos 0.5 s en un servidor, y luego la memoria se libera. Estos <b>parámetros</b> se guardan dentro del string del hash, así que puedes subirlos después."
        ],
        "metrics": [ { "label": "Tiempo de login (aprox.)", "value": "≈ 0.5 s" } ],
        "flows": [ "login", "64 MB" ],
        "callout": "$argon2id$v=19$m=65536,t=3,p=4$…"
      },
      {
        "title": "A la GPU se le acaba la memoria, no los núcleos",
        "text": [
          "El atacante también debe darle 64 MB a cada intento. En una GPU de 24 GB caben 24 GB ÷ 64 MB = 384 intentos a la vez.",
          "La mayoría de sus 16,384 núcleos quedan ociosos. La memoria es <b>el cuello de botella</b>, y escalar memoria es caro, incluso en chips a medida."
        ],
        "subs": { "slots": "≈ 384 a la vez" },
        "metrics": [
          { "label": "Antes", "value": "≈ 16,000 a la vez" },
          { "label": "Argon2id 64 MB", "value": "≈ 384 a la vez" }
        ],
        "flows": [ "intento" ]
      },
      {
        "title": "Qué usar",
        "text": [
          "Elige <b>Argon2id</b> para sistemas nuevos; 64 MB con 3 pasadas es una de las configuraciones recomendadas en el RFC 9106. scrypt es una buena segunda opción, y luego bcrypt.",
          "PBKDF2 solo es costoso en tiempo; úsalo cuando un estándar como FIPS lo exija, con un número alto de iteraciones."
        ],
        "takeaway": "Ser lento no basta contra las GPU: haz que cada intento también necesite memoria.",
        "flows": [ "64 MB", "intento" ]
      }
    ],
    "quiz": [
      {
        "q": "Configuras Argon2id con 256 MB por hash. Una GPU de cracking tiene 24 GB. ¿Más o menos cuántos intentos puede correr a la vez?",
        "options": [
          "Unos 16,000",
          "Unos 96",
          "Unos 384",
          "Unos 24"
        ],
        "why": "24 GB ÷ 256 MB ≈ 96. Cuanta más memoria necesita cada intento, menos caben en la tarjeta al mismo tiempo."
      },
      {
        "q": "¿Por qué bcrypt es más débil que Argon2id contra las GPU, incluso con un tiempo por hash parecido?",
        "options": [
          "bcrypt no tiene salt",
          "bcrypt necesita solo unos pocos KB de memoria, así que muchos intentos corren en paralelo",
          "bcrypt produce hashes más cortos"
        ],
        "why": "bcrypt es lento, pero usa poca memoria. Argon2id te deja elegir un costo de memoria alto, lo que limita cuántos intentos corren a la vez."
      }
    ]
  }
});
