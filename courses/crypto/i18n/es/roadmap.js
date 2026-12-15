// Español: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Inicio",
      "phase": "Inicio",
      "intro": [
        "La criptografía te da unas pocas promesas distintas, y cada herramienta cumple solo algunas. Confundirlas es el error más común.",
        "• **Confidencialidad**: solo las personas correctas pueden leerlo (cifrado).",
        "• **Integridad**: nadie lo cambió en el camino (hashes, MACs).",
        "• **Autenticidad**: de verdad viene de quien dice (MACs, firmas).",
        "• Los algoritmos son públicos; solo la **clave** es secreta (principio de Kerckhoffs)."
      ]
    },
    "step-1": {
      "title": "Hashes",
      "phase": "Integridad",
      "intro": [
        "Un **hash criptográfico** convierte cualquier entrada en una huella corta de tamaño fijo. Es rápido de calcular y en la práctica imposible de revertir o de hacer colisionar.",
        "• Misma entrada, mismo digest; un bit cambiado cambia cerca de la mitad de la salida.",
        "• La seguridad ante colisiones es solo la mitad del tamaño de salida (la cota del cumpleaños).",
        "• MD5 y SHA-1 están rotos para colisiones; usa SHA-256, SHA-3 o BLAKE2."
      ]
    },
    "step-2": {
      "title": "MACs",
      "phase": "Integridad",
      "intro": [
        "Un hash no prueba nada sobre quién envió un mensaje: cualquiera puede recalcularlo. Un **MAC** mezcla una clave secreta, así que solo quien tiene la clave puede producir un tag válido.",
        "• Usa HMAC (o el tag integrado de un cifrado), nunca un hash(clave + mensaje) casero.",
        "• Verifica los tags con una comparación en tiempo constante.",
        "• Un MAC prueba integridad y origen entre partes que comparten una clave."
      ]
    },
    "step-3": {
      "title": "Contraseñas",
      "phase": "Integridad",
      "intro": [
        "Las contraseñas son secretos de baja entropía que la gente reutiliza. Cuando se filtra una base de datos, cómo las guardaste decide si los atacantes recuperan millones o casi ninguna.",
        "• Nunca guardes contraseñas ni hashes rápidos de ellas.",
        "• Agrega un **salt** aleatorio único por usuario.",
        "• Usa un hash de contraseñas lento: Argon2id o scrypt (memory-hard), si no, bcrypt."
      ]
    },
    "step-4": {
      "title": "Aleatoriedad",
      "phase": "Claves",
      "intro": [
        "Toda clave, nonce y token empieza como bits aleatorios. Si un atacante puede predecirlos, el cifrado más fuerte no sirve de nada.",
        "• Usa el **CSPRNG** del sistema operativo, nunca un PRNG de propósito general.",
        "• La fuerza se cuenta en bits de entropía: cada bit duplica los intentos."
      ]
    },
    "step-5": {
      "title": "Intercambio de claves",
      "phase": "Claves",
      "intro": [
        "Dos partes que nunca se vieron pueden acordar un secreto compartido mientras todos escuchan. **Diffie–Hellman** lo hizo posible, y está dentro de casi toda conexión segura.",
        "• Cada lado guarda un número privado y publica un valor derivado de él.",
        "• Ambos llegan al mismo secreto; quien escucha tendría que resolver un logaritmo discreto.",
        "• Un intercambio de claves sin autenticar cae ante un man in the middle."
      ]
    },
    "step-6": {
      "title": "Cifrados simétricos",
      "phase": "Cifrado",
      "intro": [
        "Un **cifrado simétrico** usa la misma clave para cifrar y descifrar. Es lo bastante rápido para gigabytes, por eso transporta casi todos los datos cifrados.",
        "• AES cifra bloques de 16 bytes; un **modo** decide cómo se encadenan los bloques.",
        "• ECB filtra patrones; CTR y GCM necesitan un nonce único por mensaje.",
        "• Reutilizar un nonce con la misma clave puede exponer el texto plano."
      ]
    },
    "step-7": {
      "title": "Cifrado autenticado",
      "phase": "Cifrado",
      "intro": [
        "El cifrado oculta los datos pero no impide que los alteren. El **cifrado autenticado** (AEAD) agrega un tag, así que cualquier cambio al texto cifrado se rechaza antes de descifrar.",
        "• Usa AES-GCM o ChaCha20-Poly1305, no un modo pelado.",
        "• Los mensajes de error y los tiempos pueden filtrar el texto plano (padding oracles)."
      ]
    },
    "step-8": {
      "title": "RSA",
      "phase": "Claves públicas",
      "intro": [
        "**RSA** le da a todos una clave pública para cifrar y guarda la clave privada para descifrar. Su seguridad depende de lo difícil que es factorizar un número enorme.",
        "• RSA crudo ('de libro') es determinista e inseguro; usa padding OAEP.",
        "• RSA es lento, así que protege una clave aleatoria pequeña y AES cifra los datos."
      ]
    },
    "step-9": {
      "title": "Curvas elípticas",
      "phase": "Claves públicas",
      "intro": [
        "La **criptografía de curva elíptica** da la misma seguridad que RSA con claves mucho más pequeñas: una clave de curva de 256 bits es tan fuerte como una clave RSA de 3072 bits.",
        "• Multiplicar un punto por un número es fácil; deshacerlo no.",
        "• ECDH (X25519) acuerda claves; ECIES cifra hacia una clave pública."
      ]
    },
    "step-10": {
      "title": "Firmas",
      "phase": "Claves públicas",
      "intro": [
        "Una **firma digital** se hace con una clave privada y se verifica con la clave pública. Cualquiera puede verificarla, nadie más puede falsificarla y cambiar un byte la rompe.",
        "• RSA, ECDSA y EdDSA firman un hash del mensaje.",
        "• ECDSA necesita un nonce secreto nuevo por firma; Ed25519 lo deriva de forma segura."
      ]
    },
    "step-11": {
      "title": "En el mundo real",
      "phase": "Protocolos",
      "intro": [
        "Los sistemas reales combinan las piezas: los certificados atan nombres a claves, TLS une intercambio de claves, firmas y AEAD en un solo handshake, y los códigos de un solo uso reutilizan HMAC.",
        "• Un navegador confía en un sitio a través de una cadena de certificados firmados.",
        "• TLS 1.3 establece una conexión cifrada en un solo viaje de ida y vuelta."
      ]
    },
    "step-12": {
      "title": "Identidad y medios",
      "phase": "Protocolos",
      "intro": [
        "Iniciar sesión, dar acceso y proteger una película reutilizan las mismas herramientas: firmas, desafíos aleatorios, hashes y AES.",
        "• Una passkey firma un desafío nuevo con una clave por sitio, así que no hay contraseña que robar con phishing ni que se filtre.",
        "• OAuth le da a una app un access token limitado y de corta vida en lugar de tu contraseña; PKCE ata el código de un solo uso a la app que lo pidió.",
        "• OpenID Connect agrega un ID token: un JWT firmado que dice quién eres, y la app debe verificarlo antes de confiar en él.",
        "• El DRM de video cifra una película una vez con AES y le entrega a cada reproductor la clave de contenido en una licencia envuelta para su dispositivo."
      ]
    },
    "step-13": {
      "title": "Post-cuántica",
      "phase": "Protocolos",
      "intro": [
        "Una computadora cuántica grande rompería RSA y las curvas elípticas, aunque no AES-256 ni SHA-256. Los datos grabados hoy podrían descifrarse después, así que el cambio ya empezó.",
        "• El NIST estandarizó ML-KEM (intercambio de claves) y ML-DSA (firmas) en 2024.",
        "• Los navegadores combinan X25519 con ML-KEM, así que romper solo uno no basta."
      ]
    }
  }
}
);
