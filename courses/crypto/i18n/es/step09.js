// Español: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "ecc-points": {
    "title": "Puntos en una curva",
    "summary": "Una clave privada es un número k y la clave pública es el punto k·G: fácil de calcular, prácticamente imposible de deshacer, y unas 12 veces más pequeña que una clave RSA de la misma fuerza.",
    "nodes": {
      "k": { "label": "Clave privada k", "sub": "juguete: k = 7", "tag": "secreto" },
      "g": { "label": "Punto base G", "sub": "juguete: (15, 13)", "tag": "público" },
      "mul": { "label": "Multiplica k·G", "sub": "suma G consigo mismo k veces", "tag": "matemática" },
      "pub": { "label": "Clave pública P", "sub": "juguete: 7·G = (10, 15)", "tag": "público" },
      "eve": { "label": "Atacante", "sub": "conoce G y P", "tag": "atacante" },
      "curve": { "label": "Curva de juguete", "sub": "y² = x³ + 7, mod 17 · 18 puntos" },
      "rsa": { "label": "Clave RSA-3072", "sub": "módulo: 384 bytes", "tag": "misma fuerza" }
    },
    "edges": {
      "k-m": "k",
      "g-m": "G",
      "m-p": "k·G",
      "p-e": "P",
      "e-k": "k = ?"
    },
    "steps": [
      {
        "title": "Una curva es un conjunto de puntos",
        "text": [
          "Una <b>curva elíptica</b> es el conjunto de puntos (x, y) que resuelven una ecuación como y² = x³ + 7, con toda la aritmética módulo un primo.",
          "Nuestra curva de juguete usa el primo 17 y tiene solo 18 puntos. Todos acuerdan un punto de partida público, G = (15, 13)."
        ],
        "metrics": [
          { "label": "Primo de juguete", "value": "17" },
          { "label": "Puntos", "value": "18" }
        ]
      },
      {
        "title": "Clave pública = k veces G",
        "text": [
          "Dos puntos se pueden sumar para obtener un tercer punto de la curva. Sumar G consigo mismo k veces se escribe k·G.",
          "Tu <b>clave privada</b> es solo el número k. Tu clave pública es el punto P = k·G. Con el k de juguete = 7, P = (10, 15)."
        ],
        "takeaway": "Clave privada: un número. Clave pública: un punto.",
        "flows": [ "7", "G", "(10, 15)" ]
      },
      {
        "title": "Rápido: double-and-add",
        "text": [
          "Las claves reales son números de 256 bits, unos 10⁷⁷. Sumar G tantas veces nunca terminaría.",
          "<b>Double-and-add</b> duplica G una y otra vez (2G, 4G, 8G…) y suma los que corresponden a los bits de k. Son unas 256 duplicaciones más unas 128 sumas (≈ 384 pasos de punto): mucho menos de un milisegundo."
        ],
        "subs": {
          "k": "un número de 256 bits",
          "g": "fijado por la curva",
          "mul": "~256 duplicaciones + sumas",
          "pub": "un punto (x, y)"
        },
        "metrics": [
          { "label": "Pasos de punto", "value": "~384" },
          { "label": "Tiempo", "value": "< 1 ms" }
        ],
        "flows": [ "k de 256 bits", "P" ],
        "callout": "juguete: 7 = 4 + 2 + 1, así que 7·G = 4G + 2G + G"
      },
      {
        "title": "Difícil: volver de P a k",
        "text": [
          "Un atacante ve G y P y quiere k. Ese es el problema del <b>logaritmo discreto de curva elíptica</b>.",
          "Los puntos saltan por la curva sin patrón, así que no hay atajo. El mejor ataque conocido necesita unos 2¹²⁸ pasos en una curva de 256 bits."
        ],
        "takeaway": "k → P es rápido; P → k está fuera de alcance. Esa brecha es todo el truco.",
        "metrics": [
          { "label": "Hacia adelante", "value": "< 1 ms" },
          { "label": "Hacia atrás", "value": "~2¹²⁸ pasos" }
        ],
        "flows": [ "P", "¿k?" ]
      },
      {
        "title": "Misma fuerza, claves mucho más pequeñas",
        "text": [
          "Una curva de 256 bits da unos <b>128 bits de seguridad</b>, más o menos lo mismo que RSA con un módulo de 3072 bits.",
          "La clave pública de curva cabe en unos 32 bytes; el módulo RSA necesita 384. Claves más pequeñas significan handshakes y certificados más pequeños."
        ],
        "takeaway": "ECC: seguridad al nivel de RSA con claves de una décima parte del tamaño.",
        "subs": { "pub": "unos 32 bytes" },
        "metrics": [
          { "label": "Clave de curva", "value": "32 B" },
          { "label": "RSA-3072", "value": "384 B" },
          { "label": "Seguridad", "value": "~128 bits" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Conoces G y la clave pública de alguien, P = k·G. ¿Por qué no puedes hallar k sumando G consigo mismo hasta llegar a P?",
        "options": [
          "La suma de puntos es una operación secreta",
          "k anda por 2²⁵⁶, así que necesitarías demasiadas sumas",
          "P está cifrado con AES",
          "La curva cambia cada día"
        ],
        "why": "La curva y G son públicos. La única protección es el tamaño: ir de G a P paso a paso toma tantos pasos como k, y los ataques más listos igual necesitan unos 2¹²⁸."
      },
      {
        "q": "Un sensor pequeño necesita unos 128 bits de seguridad y tiene poco espacio para claves. ¿Qué clave pública es la más pequeña?",
        "options": [
          "RSA-3072, 384 bytes",
          "RSA-2048, 256 bytes",
          "Una clave de curva de 256 bits, unos 32 bytes"
        ],
        "why": "Una curva de 256 bits da ~128 bits de seguridad en unos 32 bytes. RSA-2048 no solo es más grande sino más débil (~112 bits)."
      }
    ]
  },
  "ecdh": {
    "title": "ECDH y X25519",
    "summary": "Dos teléfonos intercambian puntos públicos de 32 bytes a la vista y cada uno multiplica por su propio secreto: ambos llegan al mismo punto, y Eve, que escucha, no.",
    "nodes": {
      "alice": { "label": "Teléfono de Ana", "sub": "secreto a" },
      "bob": { "label": "Teléfono de Ben", "sub": "secreto b" },
      "eve": { "label": "Eve", "sub": "ve G, A y B", "tag": "atacante" },
      "sa": { "label": "a·B", "sub": "juguete: 3·(5G) = 15G", "tag": "Ana obtiene" },
      "sb": { "label": "b·A", "sub": "juguete: 5·(3G) = 15G", "tag": "Ben obtiene" },
      "keys": { "label": "Claves de sesión", "sub": "HKDF(secreto) → claves AES", "tag": "KDF" }
    },
    "edges": {
      "a-b": "A = a·G",
      "b-a": "B = b·G",
      "a-e": "copia",
      "b-e": "copia"
    },
    "steps": [
      {
        "title": "Cada lado elige un número secreto",
        "text": [
          "Ana y Ben quieren una clave compartida, pero cada mensaje entre ellos cruza internet abierta.",
          "Cada uno elige un secreto aleatorio (a, b) y calcula un punto público: A = a·G, B = b·G. Con <b>X25519</b>, cada clave pública mide 32 bytes. Juguete: a = 3, b = 5."
        ],
        "subs": {
          "alice": "secreto a · juguete a = 3",
          "bob": "secreto b · juguete b = 5"
        },
        "metrics": [
          { "label": "Clave pública", "value": "32 B" },
          { "label": "Secreto", "value": "32 B" }
        ]
      },
      {
        "title": "Intercambian los puntos públicos a la vista",
        "text": [
          "Se envían A y B. No viaja nada secreto.",
          "TLS 1.3 lleva A en el ClientHello y B en el ServerHello como un <b>key share</b>; Signal hace lo mismo con prekeys."
        ],
        "flows": [ "A", "B" ]
      },
      {
        "title": "Ambos llegan al mismo punto",
        "text": [
          "Ana multiplica el punto de Ben por su secreto: a·B. Ben hace b·A. Ambos valen a·b·G, el <b>secreto compartido</b>.",
          "Juguete: 3·(5G) = 5·(3G) = 15G. El orden no importa."
        ],
        "takeaway": "a·(b·G) = b·(a·G): el mismo secreto, nunca enviado.",
        "flows": [ "×a", "×b" ]
      },
      {
        "title": "Eve está atascada",
        "text": [
          "Eve copió G, A y B. Para obtener a·b·G necesita a o b, lo que significa resolver el logaritmo discreto de la curva.",
          "Sumar A y B da (a + b)·G, que no sirve. Esa brecha es el <b>problema de Diffie–Hellman</b>."
        ],
        "flows": [ "A", "B" ],
        "callout": "A + B = 8G, no 15G. Sin a, sin b."
      },
      {
        "title": "Pasa el secreto por una KDF",
        "text": [
          "Una coordenada de curva no son bytes aleatorios uniformes, así que nunca se vuelve una clave directamente.",
          "Cada lado la pasa por una <b>KDF</b> como HKDF, mezclada con la transcripción del handshake, para obtener claves AES. Ambos obtienen claves idénticas."
        ],
        "metrics": [
          { "label": "Secreto compartido", "value": "32 B" },
          { "label": "Claves", "value": "AES-256" }
        ],
        "flows": [ "32 B", "32 B" ]
      },
      {
        "title": "Tira a y b",
        "text": [
          "Tras el handshake ambos teléfonos borran a y b. En la próxima sesión, nuevos.",
          "Aunque una clave de largo plazo se filtre después, el tráfico grabado sigue cerrado: <b>forward secrecy</b>."
        ],
        "takeaway": "Secretos de curva nuevos por sesión, un punto compartido, una KDF encima.",
        "subs": {
          "alice": "a borrado",
          "bob": "b borrado"
        },
        "metrics": [ { "label": "Forward secrecy", "value": "sí" } ]
      }
    ],
    "quiz": [
      {
        "q": "Una atacante graba hoy un handshake X25519 y el año que viene roba la clave del certificado del servidor. ¿Puede descifrar la grabación?",
        "options": [
          "Sí, la clave del certificado descifra la sesión",
          "No, el secreto de sesión salió de a y b de un solo uso, que se borraron",
          "Sí, pero solo si la sesión usó AES-128"
        ],
        "why": "Con ECDH efímero la clave del certificado solo firma; la clave de sesión salió de a y b, que ya no existen. Eso es forward secrecy."
      },
      {
        "q": "¿Por qué Ana y Ben pasan el punto compartido por HKDF en vez de usarlo directamente como clave AES?",
        "options": [
          "Para acortarlo para la red",
          "Porque una coordenada de curva no son bytes aleatorios uniformes, y un secreto debe dar varias claves separadas",
          "Para que Eve no vea el punto"
        ],
        "why": "Una KDF convierte un secreto con estructura en claves uniformes e independientes (cliente→servidor, servidor→cliente, etc.)."
      }
    ]
  },
  "ecies": {
    "title": "ECIES: cifrar hacia una clave pública",
    "summary": "Cifras un archivo de 2 MB para un colega que está offline: un par de claves de un solo uso, ECDH con su clave pública, una KDF y AES-GCM.",
    "nodes": {
      "bpub": { "label": "Clave del colega", "sub": "pública B · 32 B", "tag": "público" },
      "eph": { "label": "Par de un solo uso", "sub": "secreto e · E = e·G", "tag": "efímero" },
      "file": { "label": "Tu archivo", "sub": "report.pdf · 2 MB" },
      "ecdh": { "label": "ECDH + KDF", "sub": "e·B → HKDF" },
      "aes": { "label": "AES-256-GCM", "sub": "cifra + tag", "tag": "cifrado" },
      "pkg": { "label": "Lo que envías", "sub": "E + texto cifrado + tag" },
      "bob": { "label": "Colega", "sub": "secreto b" }
    },
    "edges": {
      "b-x": "B",
      "e-x": "e",
      "x-a": "clave AES",
      "f-a": "texto plano",
      "e-p": "E",
      "a-p": "sellado",
      "p-b": "envía"
    },
    "steps": [
      {
        "title": "Cifra para alguien que está offline",
        "text": [
          "Debes enviar un informe de 2 MB a un colega que está durmiendo. Lo único que tienes es su clave pública B.",
          "No existe una operación \"cifrar con una clave de curva\", así que usas <b>cifrado híbrido</b>: la curva acuerda una clave y AES cifra los datos."
        ],
        "metrics": [
          { "label": "Archivo", "value": "2 MB" },
          { "label": "Su clave", "value": "32 B" }
        ]
      },
      {
        "title": "Crea un par de claves de un solo uso",
        "text": [
          "Generas un secreto aleatorio nuevo e y su punto E = e·G.",
          "Este par de <b>clave efímera</b> existe solo para este archivo; el colega no necesita responder ni estar en línea."
        ]
      },
      {
        "title": "ECDH con su clave pública",
        "text": [
          "Multiplica su punto público por tu secreto de un solo uso: e·B. Es ECDH simple, solo que con un lado offline.",
          "HKDF convierte el punto compartido en una <b>clave AES</b> de 256 bits."
        ],
        "flows": [ "B", "e" ]
      },
      {
        "title": "AES-GCM cifra el archivo",
        "text": [
          "AES-256-GCM cifra el archivo de 2 MB con esa clave y agrega un <b>tag de autenticación</b> de 16 bytes que se rompe si cambia cualquier byte.",
          "El texto cifrado mide lo mismo que el archivo."
        ],
        "metrics": [
          { "label": "Texto cifrado", "value": "2 MB" },
          { "label": "Tag", "value": "16 B" }
        ],
        "flows": [ "clave", "2 MB" ]
      },
      {
        "title": "Envía E con el texto cifrado, borra e",
        "text": [
          "Envías el punto público de un solo uso E, el texto cifrado y el tag, y luego borras e.",
          "El costo extra es mínimo: 32 + 16 = 48 bytes. E es público, así que puede viajar en claro como <b>encabezado</b>."
        ],
        "subs": { "eph": "e borrado · E enviado" },
        "metrics": [ { "label": "Overhead", "value": "48 B" } ],
        "flows": [ "E", "ct + tag" ]
      },
      {
        "title": "El colega reconstruye la misma clave",
        "text": [
          "El colega calcula b·E. Como b·(e·G) = e·(b·G), es el mismo punto, así que HKDF da la misma clave AES.",
          "GCM revisa primero el tag; un solo byte invertido hace que el <b>descifrado</b> se niegue."
        ],
        "takeaway": "ECIES = ECDH de un solo uso + KDF + AES-GCM. Solo quien tiene b puede abrirlo.",
        "subs": { "bob": "b·E → misma clave" },
        "flows": [ "paquete" ]
      }
    ],
    "quiz": [
      {
        "q": "En ECIES, ¿cuál de estas cosas debe tener el emisor de antemano?",
        "options": [
          "La clave privada del destinatario",
          "Solo la clave pública del destinatario",
          "Una contraseña compartida con el destinatario",
          "Una conexión en vivo con el destinatario"
        ],
        "why": "El emisor crea su propio par de claves de un solo uso y hace ECDH contra la clave pública del destinatario. No se comparte nada secreto por adelantado."
      },
      {
        "q": "Una herramienta cifra 1,000 archivos para el mismo colega pero reutiliza un único secreto efímero e para todos. ¿Qué sale mal?",
        "options": [
          "Nada, e nunca se envía",
          "Todos los archivos reciben la misma clave AES, así que una clave filtrada los abre todos",
          "Los archivos se vuelven más grandes"
        ],
        "why": "El mismo e y el mismo B dan el mismo punto compartido y la misma clave AES (y arriesgan reutilizar el nonce de GCM). El par debe ser nuevo por mensaje."
      }
    ]
  }
});
