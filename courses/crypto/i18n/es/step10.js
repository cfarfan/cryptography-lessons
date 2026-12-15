// Español: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "sign-verify": {
    "title": "Firma con la privada, verifica con la pública",
    "summary": "Un proveedor firma una actualización de software; cada laptop la verifica con la clave pública del proveedor, así que un mirror que cambia un byte queda en evidencia.",
    "nodes": {
      "upd": { "label": "Versión 2.4", "sub": "app-2.4.pkg · 80 MB" },
      "hash": { "label": "SHA-256", "sub": "digest de 32 bytes", "tag": "hash" },
      "sign": { "label": "Firmar", "sub": "clave privada del proveedor", "tag": "proveedor" },
      "mirror": { "label": "Mirror de descarga", "sub": "lo opera un tercero", "tag": "mirror" },
      "laptop": { "label": "Laptop", "sub": "tiene la clave pública" },
      "verify": { "label": "Verificar", "sub": "hashea, revisa firma", "tag": "updater" }
    },
    "edges": {
      "u-m": "archivo",
      "s-m": "firma",
      "m-l": "archivo + firma"
    },
    "steps": [
      {
        "title": "Las actualizaciones viajan por manos ajenas",
        "text": [
          "Un proveedor publica una actualización de 80 MB. Llega a millones de laptops a través de mirrors de descarga que el proveedor no opera.",
          "Cada laptop debe instalarla solo si es <b>exactamente</b> lo que construyó el proveedor."
        ],
        "metrics": [ { "label": "Actualización", "value": "80 MB" } ],
        "flows": [ "archivo", "archivo" ]
      },
      {
        "title": "Primero hashea el archivo",
        "text": [
          "Firmar 80 MB directamente sería lento, así que el proveedor primero lo hashea con SHA-256.",
          "El <b>digest</b> de 32 bytes representa todo el archivo: cambia cualquier byte y el digest cambia por completo."
        ],
        "metrics": [ { "label": "Digest", "value": "32 B" } ],
        "flows": [ "80 MB" ]
      },
      {
        "title": "Firma el digest con la clave privada",
        "text": [
          "El proveedor firma el digest con su clave privada. El resultado es una <b>firma</b>: 64 bytes con Ed25519 o ECDSA P-256.",
          "Solo la clave privada puede crearla. La firma viaja junto al archivo."
        ],
        "metrics": [ { "label": "Firma", "value": "64 B" } ],
        "flows": [ "digest", "firma" ]
      },
      {
        "title": "Cualquiera con la clave pública puede verificar",
        "text": [
          "La laptop vino con la clave pública del proveedor incorporada. Hashea el archivo que recibió y verifica la firma contra ese digest.",
          "Coinciden, así que la actualización es <b>auténtica</b> y se instala."
        ],
        "takeaway": "La clave privada firma, la pública verifica. Cualquiera puede verificar; solo uno puede firmar.",
        "flows": [ "archivo + firma", "válida" ]
      },
      {
        "title": "Un byte cambiado, y la verificación falla",
        "text": [
          "Un mirror hackeado mete malware y cambia el archivo. El digest de la laptop ya no coincide con el firmado, así que la verificación falla y la actualización se <b>rechaza</b>.",
          "El atacante no puede firmar el archivo nuevo: para eso necesita la clave privada del proveedor."
        ],
        "takeaway": "Una firma ata los bytes exactos a quien tiene la clave. Cualquier cambio la rompe.",
        "subs": {
          "mirror": "hackeado · 1 byte distinto",
          "verify": "inválida · rechazada"
        },
        "metrics": [
          { "label": "Bytes cambiados", "value": "1" },
          { "label": "Instalada", "value": "no" }
        ],
        "flows": [ "alterado", "inválida" ]
      }
    ],
    "quiz": [
      {
        "q": "Una atacante en el mirror cambia tanto la actualización como su firma, firmando la falsa con su propia clave privada. ¿Qué hace la laptop?",
        "options": [
          "La instala: el archivo y su firma coinciden",
          "La rechaza: la firma no se verifica con la clave pública del proveedor incorporada en la laptop",
          "La instala si coincide el hash SHA-256 de la descarga",
          "Le pregunta al mirror qué clave la firmó"
        ],
        "why": "Una firma solo cuenta si se verifica con una clave en la que ya confías. La laptop verifica contra la clave pública del proveedor, no contra cualquier clave que llegue con la descarga."
      },
      {
        "q": "Un mirror publica la actualización del proveedor con un hash SHA-256 que coincide al lado, pero sin firma. ¿Por qué es más débil?",
        "options": [
          "SHA-256 está roto",
          "Quien cambie el archivo también puede cambiar el hash publicado",
          "Los hashes son demasiado largos para comparar"
        ],
        "why": "Un hash solo no tiene ninguna clave detrás. Una firma solo se puede producir con la clave privada, así que un atacante no puede recrearla."
      }
    ]
  },
  "ecdsa-nonce": {
    "title": "Reutilizar el nonce de ECDSA filtra la clave privada",
    "summary": "El servidor de firmas de un fabricante de consolas usaba el mismo nonce secreto en cada firma; dos firmas bastaron para despejar la clave privada.",
    "nodes": {
      "signer": { "label": "Servidor de firmas", "sub": "clave d · nonce k", "tag": "fabricante" },
      "sig1": { "label": "Firma 1", "sub": "juego A · (r, s₁)" },
      "sig2": { "label": "Firma 2", "sub": "juego B · (r, s₂)" },
      "eve": { "label": "Atacante", "sub": "junta firmas públicas", "tag": "atacante" },
      "kn": { "label": "Nonce k", "sub": "juguete: k = 17", "tag": "recuperado" },
      "dn": { "label": "Clave privada d", "sub": "juguete: d = 42", "tag": "recuperada" }
    },
    "edges": {
      "e-k": "resta",
      "k-d": "despeja"
    },
    "steps": [
      {
        "title": "Toda firma ECDSA necesita un secreto nuevo",
        "text": [
          "Una firma ECDSA son dos números (r, s). r sale del punto k·G; s mezcla k, el hash del mensaje h y la clave privada d: s = (h + r·d) / k.",
          "k es el <b>nonce</b>. Debe ser aleatorio, secreto y nunca usarse dos veces."
        ],
        "metrics": [ { "label": "Números de juguete", "value": "mod 101" } ]
      },
      {
        "title": "Un firmador con bugs reutiliza k",
        "text": [
          "Este servidor de firmas usaba el mismo k en cada firma. El mismo k significa el mismo punto k·G, así que el mismo r aparece en cada firma.",
          "Cualquiera puede notar el <b>r repetido</b>. Valores de juguete: r = 23, s₁ = 99 (juego A), s₂ = 66 (juego B)."
        ],
        "subs": {
          "sig1": "A · r = 23, s₁ = 99",
          "sig2": "B · r = 23, s₂ = 66"
        },
        "flows": [ "r = 23", "r = 23" ]
      },
      {
        "title": "Las firmas son públicas",
        "text": [
          "Las firmas vienen dentro de cada juego, y los hashes de los juegos A y B son fáciles de calcular: de juguete, h₁ = 10, h₂ = 55.",
          "El atacante ahora tiene dos ecuaciones con las mismas dos incógnitas, k y d. Es un <b>sistema resoluble</b>."
        ],
        "subs": { "eve": "h₁ = 10, h₂ = 55" },
        "flows": [ "r, s₁, h₁", "r, s₂, h₂" ]
      },
      {
        "title": "Resta para obtener k",
        "text": [
          "Resta las dos ecuaciones y d se cancela: s₁ − s₂ = (h₁ − h₂) / k.",
          "Así que k = (h₁ − h₂) / (s₁ − s₂). Juguete: (10 − 55) / (99 − 66) mod 101 = 17. El <b>nonce</b> secreto quedó expuesto."
        ],
        "flows": [ "k = 17" ],
        "callout": "k = (h₁ − h₂) / (s₁ − s₂)"
      },
      {
        "title": "Luego la clave privada",
        "text": [
          "Con k conocido, reordena cualquiera de las firmas: d = (s·k − h) / r.",
          "Juguete: (99·17 − 10) / 23 mod 101 = 42. Esa es la <b>clave privada</b>. El atacante ahora puede firmar cualquier cosa como el fabricante."
        ],
        "metrics": [ { "label": "Firmas necesarias", "value": "2" } ],
        "flows": [ "d = 42" ],
        "callout": "d = (s₁·k − h₁) / r"
      },
      {
        "title": "Esto le pasó a una consola de videojuegos",
        "text": [
          "En 2010, unos investigadores mostraron que el servidor de firma de código de una consola usaba un k constante. Recuperaron la clave, y cualquiera pudo firmar software que la consola ejecutaría.",
          "Incluso unos pocos <b>bits sesgados</b> en k filtran d a lo largo de muchas firmas, con ataques de lattices."
        ],
        "takeaway": "ECDSA: un nonce repetido expone la clave privada. k debe ser único y secreto.",
        "subs": { "signer": "clave d filtrada" }
      }
    ],
    "quiz": [
      {
        "q": "Ves dos firmas ECDSA de la misma clave con el mismo valor de r. ¿Qué te dice eso?",
        "options": [
          "Nada; r es público de todos modos",
          "Se reutilizó el mismo nonce k, así que se puede calcular la clave privada",
          "Los dos mensajes eran idénticos",
          "Las firmas son inválidas"
        ],
        "why": "r depende solo de k. Un r repetido significa un k repetido, y dos firmas con el mismo k dan dos ecuaciones que despejan k y luego d."
      },
      {
        "q": "Un equipo genera k con un contador (1, 2, 3, …) para que nunca se repita. ¿Es seguro?",
        "options": [
          "Sí, k nunca se repite",
          "No, k también debe ser secreto e impredecible; un k conocido revela d con una sola firma",
          "Solo si el contador empieza en un número grande"
        ],
        "why": "Con k conocido, d = (s·k − h)/r con una sola firma. El nonce debe ser único, secreto y uniformemente aleatorio (o derivado de forma determinista, como hacen el RFC 6979 y EdDSA)."
      }
    ]
  },
  "ed25519": {
    "title": "Ed25519",
    "summary": "Creas una clave SSH con ssh-keygen -t ed25519: el nonce sale de un hash en lugar de un generador aleatorio, las claves miden 32 bytes y las firmas 64.",
    "nodes": {
      "priv": { "label": "Clave privada", "sub": "semilla de 32 bytes", "tag": "secreto" },
      "msg": { "label": "Datos de login", "sub": "sesión SSH a firmar" },
      "rng": { "label": "Generador aleatorio", "sub": "ECDSA lo necesita siempre" },
      "nonce": { "label": "Nonce", "sub": "ECDSA: k aleatorio", "tag": "por firma" },
      "sig": { "label": "Firma", "sub": "R ‖ S · 64 bytes" },
      "server": { "label": "Servidor SSH", "sub": "authorized_keys" }
    },
    "edges": {
      "r-n": "k aleatorio",
      "n-s": "r"
    },
    "steps": [
      {
        "title": "ECDSA apuesta por el generador aleatorio",
        "text": [
          "ECDSA necesita un nonce aleatorio nuevo en cada firma. Un generador débil (una VM clonada, una librería con bugs) puede filtrar la clave.",
          "Estás creando una clave SSH y quieres eliminar ese <b>modo de falla</b> por completo."
        ]
      },
      {
        "title": "EdDSA llega al nonce con un hash",
        "text": [
          "Ed25519 calcula el nonce como SHA-512 de una mitad secreta de la clave hasheada más el mensaje. Sin generador aleatorio al firmar.",
          "Mismo mensaje, mismo nonce; otro mensaje, otro nonce. Este <b>nonce determinista</b> no puede repetirse por accidente."
        ],
        "takeaway": "Sin aleatoriedad al firmar, no hay bugs de mala aleatoriedad.",
        "subs": {
          "nonce": "SHA-512(mitad clave ‖ msg)",
          "rng": "no hace falta"
        },
        "labels": { "r-n": "no se usa" },
        "flows": [ "mitad de clave", "msg" ]
      },
      {
        "title": "Claves pequeñas, firmas pequeñas",
        "text": [
          "El nonce da el punto R; la firma es R más un número S: 64 bytes en total.",
          "La clave pública mide 32 bytes. Ed25519 ofrece unos 128 bits de seguridad sobre la curva <b>edwards25519</b>, el mismo campo que X25519."
        ],
        "metrics": [
          { "label": "Clave pública", "value": "32 B" },
          { "label": "Firma", "value": "64 B" },
          { "label": "Seguridad", "value": "~128 bits" }
        ],
        "flows": [ "R" ]
      },
      {
        "title": "Login SSH con ssh-ed25519",
        "text": [
          "<code>ssh-keygen -t ed25519</code> escribe una línea pública como <code>ssh-ed25519 AAAAC3Nz…</code> que agregas al <b>authorized_keys</b> del servidor.",
          "Al hacer login tu laptop firma los datos de la sesión; el servidor la verifica con esa clave de 32 bytes."
        ],
        "subs": { "server": "authorized_keys · OK" },
        "flows": [ "firma" ],
        "callout": "ssh-ed25519 AAAAC3Nz… tu@laptop"
      },
      {
        "title": "Rápido y difícil de usar mal",
        "text": [
          "Ed25519 firma y verifica rápido y se diseñó para correr en <b>tiempo constante</b>, así que el tiempo no filtra la clave.",
          "Para claves de firma nuevas es la opción por defecto en SSH, y se usa mucho para firmar paquetes y commits."
        ],
        "takeaway": "Ed25519: nonces deterministas, claves de 32 bytes, firmas de 64 bytes."
      }
    ],
    "quiz": [
      {
        "q": "Firmas el mismo mensaje dos veces con la misma clave Ed25519. ¿Qué obtienes?",
        "options": [
          "Dos firmas distintas, por un nonce aleatorio",
          "La misma firma las dos veces",
          "Un error: los mensajes solo se pueden firmar una vez"
        ],
        "why": "El nonce es un hash de la clave y el mensaje, así que las mismas entradas dan el mismo nonce y la misma firma."
      },
      {
        "q": "Una flota de VMs se clona desde un mismo snapshot, así que sus generadores aleatorios arrancan en el mismo estado. ¿Qué claves de firma corren más riesgo?",
        "options": [
          "Las claves Ed25519",
          "Las claves ECDSA que firman con nonces aleatorios",
          "Ambas por igual"
        ],
        "why": "Los generadores clonados pueden darle a dos firmas el mismo k, y entonces ECDSA filtra la clave. Ed25519 no usa el generador al firmar."
      }
    ]
  }
});
