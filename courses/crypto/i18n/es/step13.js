// Español: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "quantum-threat": {
    "title": "Qué rompe una computadora cuántica",
    "summary": "El tráfico grabado en 2025 podría abrirse años después: el algoritmo de Shor rompe el intercambio de claves, mientras que Grover apenas le hace mella a AES-256.",
    "nodes": {
      "conn": { "label": "Sesión TLS", "sub": "X25519 + AES-256-GCM", "tag": "2025" },
      "eve": { "label": "Grabador", "sub": "guarda tráfico cifrado", "tag": "atacante" },
      "qc": { "label": "Computadora cuántica", "sub": "grande, con corrección de errores", "tag": "futuro" },
      "kx": { "label": "Intercambio X25519", "sub": "igual RSA y ECC", "tag": "clave pública" },
      "aes": { "label": "AES-256", "sub": "cifrado simétrico", "tag": "simétrico" },
      "plain": { "label": "Texto plano", "sub": "emails, historias clínicas, chats" }
    },
    "edges": {
      "c-e": "copia",
      "e-q": "grabación",
      "q-k": "Shor",
      "q-a": "Grover",
      "k-p": "clave de sesión"
    },
    "steps": [
      {
        "title": "Seguro hoy",
        "text": [
          "La sesión TLS del portal de un hospital usa X25519 para acordar una clave y AES-256-GCM para los datos.",
          "Romper cualquiera de los dos en una computadora normal toma unos 2¹²⁸ pasos o más: muy fuera del alcance de cualquier atacante <b>clásico</b>."
        ],
        "metrics": [ { "label": "Ataque clásico", "value": "≥ 2¹²⁸ pasos" } ]
      },
      {
        "title": "Cosecha ahora",
        "text": [
          "Un atacante no puede leer el tráfico, así que simplemente lo graba. El almacenamiento es barato y paciente.",
          "Esto es <b>harvest now, decrypt later</b> (cosecha ahora, descifra después): la grabación de 2025 espera una herramienta mejor."
        ],
        "subs": { "eve": "grabado en 2025" },
        "flows": [ "texto cifrado" ]
      },
      {
        "title": "Shor rompe el intercambio de claves",
        "text": [
          "Una computadora cuántica grande que corra el <b>algoritmo de Shor</b> resuelve de forma eficiente la factorización y los logaritmos discretos, incluso sobre curvas elípticas.",
          "RSA, X25519, ECDSA: todos los esquemas de clave pública vistos en este curso caen. El intercambio de claves grabado entrega su secreto."
        ],
        "subs": { "kx": "roto por Shor" },
        "metrics": [ { "label": "RSA / ECC", "value": "rotos" } ],
        "flows": [ "grabación", "Shor" ]
      },
      {
        "title": "Grover solo reduce a la mitad a AES",
        "text": [
          "El <b>algoritmo de Grover</b> acelera la búsqueda por fuerza bruta, pero solo con una raíz cuadrada. Una clave de 256 bits todavía necesita unos 2¹²⁸ pasos cuánticos.",
          "AES-256 y SHA-256 siguen seguros. AES-128 baja a 2⁶⁴ en papel, una razón para preferir claves de 256 bits."
        ],
        "takeaway": "Lo cuántico rompe la matemática de clave pública; la criptografía simétrica solo necesita claves más grandes.",
        "subs": { "aes": "aún ~2¹²⁸ pasos" },
        "metrics": [
          { "label": "RSA / ECC", "value": "rotos" },
          { "label": "AES-256", "value": "quedan ~2¹²⁸" }
        ],
        "flows": [ "Grover" ]
      },
      {
        "title": "Descifra después",
        "text": [
          "Que AES sea fuerte no ayuda: la clave AES salió del intercambio roto, así que el atacante simplemente la deriva y lee el tráfico de 2025.",
          "Los datos que deben seguir secretos por 10+ años están en riesgo <b>hoy</b>, así que el intercambio de claves debe pasar primero a post-cuántico."
        ],
        "takeaway": "El tráfico grabado es tan seguro como su intercambio de claves. Arregla primero el intercambio de claves.",
        "subs": { "plain": "tráfico de 2025, legible" },
        "flows": [ "clave AES" ]
      }
    ],
    "quiz": [
      {
        "q": "¿Cuál de estos amenaza más una computadora cuántica grande?",
        "options": [
          "El cifrado de archivos con AES-256",
          "Los hashes SHA-256",
          "Un intercambio ECDH grabado el año pasado",
          "Una contraseña aleatoria de 30 caracteres"
        ],
        "why": "El algoritmo de Shor rompe directamente la matemática de curvas elípticas y RSA. Grover solo saca la raíz cuadrada a la fuerza bruta, así que las claves simétricas y los hashes de 256 bits mantienen un gran margen."
      },
      {
        "q": "Todavía no existen computadoras cuánticas capaces de correr Shor. ¿Por qué pasar ahora al intercambio de claves post-cuántico?",
        "options": [
          "Porque AES caerá primero",
          "Porque el tráfico grabado hoy se podrá descifrar cuando existan",
          "Porque las computadoras clásicas ya pueden correr Shor"
        ],
        "why": "Cosecha ahora, descifra después: todo lo que deba seguir secreto más allá de la llegada de esa máquina ya está expuesto si se grabó."
      }
    ]
  },
  "ml-kem": {
    "title": "ML-KEM e intercambio de claves híbrido",
    "summary": "Los navegadores ahora envían un share X25519 y una clave ML-KEM-768 en el mismo ClientHello, así que un atacante tendría que romper ambos.",
    "nodes": {
      "browser": { "label": "Navegador", "sub": "ClientHello" },
      "server": { "label": "Servidor web", "sub": "ServerHello" },
      "kem": { "label": "ML-KEM-768", "sub": "KEM basado en lattices", "tag": "FIPS 203" },
      "comb": { "label": "Combinar", "sub": "ambos secretos → HKDF", "tag": "híbrido" }
    },
    "edges": {
      "c-s": "clave de encaps.",
      "s-c": "texto cifrado"
    },
    "steps": [
      {
        "title": "Un estándar nuevo: ML-KEM",
        "text": [
          "En agosto de 2024 el NIST publicó el FIPS 203: <b>ML-KEM</b>, un intercambio de claves basado en problemas de lattices que ningún algoritmo cuántico conocido resuelve de forma eficiente.",
          "ML-KEM-768, el tamaño intermedio, es el que usan los navegadores."
        ],
        "metrics": [
          { "label": "Estándar", "value": "FIPS 203" },
          { "label": "Año", "value": "2024" }
        ]
      },
      {
        "title": "Cómo funciona un KEM",
        "text": [
          "El navegador envía una clave de encapsulamiento. El servidor elige un secreto aleatorio y lo encierra en un texto cifrado con esa clave; solo el navegador puede abrirlo.",
          "Esto es un <b>mecanismo de encapsulamiento de claves</b>: ambos terminan con el mismo secreto de 32 bytes."
        ],
        "subs": {
          "browser": "desencapsula → 32 B",
          "server": "encapsula → 32 B"
        },
        "flows": [ "clave", "texto cifrado" ]
      },
      {
        "title": "El precio: el tamaño",
        "text": [
          "Una clave de encapsulamiento ML-KEM-768 mide 1,184 bytes y el texto cifrado 1,088. X25519 envía 32 bytes en cada dirección.",
          "El handshake crece más de 2 KB, y el ClientHello puede dejar de caber en un solo paquete. Calcularlo es rápido; el costo es el <b>ancho de banda</b>."
        ],
        "labels": {
          "c-s": "1,184 B",
          "s-c": "1,088 B"
        },
        "metrics": [
          { "label": "Clave ML-KEM", "value": "1,184 B" },
          { "label": "Texto cifrado", "value": "1,088 B" },
          { "label": "X25519", "value": "32 B" }
        ],
        "flows": [ "1,184 B", "1,088 B" ]
      },
      {
        "title": "Híbrido: envía ambos",
        "text": [
          "Los navegadores usan <b>X25519MLKEM768</b>: un key share que contiene una clave ML-KEM y un punto X25519 (1,216 bytes), respondido con 1,120.",
          "Cada lado obtiene dos secretos y mete ambos en HKDF."
        ],
        "labels": {
          "c-s": "1,216 B",
          "s-c": "1,120 B"
        },
        "flows": [ "ML-KEM + X25519", "ct + X25519", null, null ]
      },
      {
        "title": "Rompe ambos, o no obtienes nada",
        "text": [
          "Una computadora cuántica rompe X25519 pero no ML-KEM. Una falla sorpresa en el joven ML-KEM igual deja en pie a X25519.",
          "La clave de sesión sigue a salvo a menos que caigan <b>ambos</b>. Los principales navegadores lo activaron por defecto a partir de 2024."
        ],
        "takeaway": "Intercambio de claves híbrido: matemática nueva para el futuro, matemática probada como red de seguridad.",
        "subs": { "comb": "seguro salvo que caigan ambos" },
        "metrics": [
          { "label": "Atacante cuántico", "value": "bloqueado" },
          { "label": "Falla en ML-KEM", "value": "cubierta" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿Por qué los navegadores combinan X25519 con ML-KEM en vez de pasarse solo a ML-KEM?",
        "options": [
          "ML-KEM es demasiado lento de calcular",
          "Si ML-KEM resulta tener una falla, X25519 sigue protegiendo la sesión",
          "X25519 es resistente a la computación cuántica",
          "TLS exige dos intercambios de claves"
        ],
        "why": "Híbrido significa que un atacante debe romper ambos. X25519 está bien estudiado contra ataques clásicos; ML-KEM cubre el cuántico."
      },
      {
        "q": "¿Más o menos cuánto más grande es el key share híbrido del cliente que X25519 solo?",
        "options": [
          "Cerca de 2×",
          "Cerca de 10×",
          "Cerca de 38×",
          "Del mismo tamaño"
        ],
        "why": "Solo la clave de encapsulamiento ML-KEM-768 mide 1,184 bytes; suma el punto X25519 de 32 bytes y el share mide 1,216 bytes: 38 veces los 32 bytes de X25519 solo."
      }
    ]
  }
});
