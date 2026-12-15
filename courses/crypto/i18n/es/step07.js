// Español: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "bit-flipping": {
    "title": "Invertir bits sin la clave",
    "summary": "Un atacante convierte una transferencia cifrada de $100 en $900 invirtiendo un bit del texto cifrado AES-CTR; con AES-GCM el tag lo detecta.",
    "nodes": {
      "app": { "label": "App del banco", "sub": "envía amount=$100" },
      "mal": { "label": "Mallory", "sub": "en la red", "tag": "atacante" },
      "srv": { "label": "Servidor del banco", "sub": "descifra y paga" },
      "note": { "label": "Byte 8: \"1\" → \"9\"", "sub": "0x31 ⊕ 0x39 = 0x08: invierte un bit" }
    },
    "edges": {},
    "steps": [
      {
        "title": "Una transferencia cifrada",
        "text": [
          "Una app de banco envía <code>amount=$100</code> cifrado con AES-CTR y nada más. Mallory, en la red, no puede leerlo.",
          "El cifrado da <b>confidencialidad</b>. ¿También impide los cambios?"
        ],
        "metrics": [
          { "label": "Transferencia", "value": "$100" },
          { "label": "Chequeo de integridad", "value": "ninguno" }
        ],
        "flows": [ "texto cifrado" ]
      },
      {
        "title": "Ella sabe dónde está el monto",
        "text": [
          "El formato es público: los dígitos empiezan en el byte 8. En CTR, texto plano = texto cifrado ⊕ keystream, así que invertir un bit del texto cifrado invierte el mismo bit del texto plano.",
          "Un cifrado que se puede editar así es <b>maleable</b>."
        ],
        "callout": "amount=$100 · el byte 8 es \"1\""
      },
      {
        "title": "Un XOR, sin clave",
        "text": [
          "El \"1\" en ASCII es 0x31 y el \"9\" es 0x39; solo difieren en el bit 0x08. Mallory hace XOR del byte 8 del texto cifrado con 0x08 y reenvía el mensaje.",
          "Esto es un <b>ataque de inversión de bits</b>: sin clave, sin descifrar."
        ],
        "flows": [ "byte 8 ⊕ 0x08" ]
      },
      {
        "title": "El servidor paga $900",
        "text": [
          "El servidor descifra y lee <code>amount=$900</code>. Nada parece raro: los bytes se descifran sin problema.",
          "Sin un chequeo de <b>integridad</b>, el servidor no puede distinguir un mensaje editado de uno real."
        ],
        "takeaway": "El cifrado solo oculta los datos; no los protege de cambios.",
        "subs": { "srv": "pagó amount=$900" },
        "metrics": [
          { "label": "Enviado", "value": "$100" },
          { "label": "Pagado", "value": "$900" }
        ],
        "flows": [ "byte 8 ⊕ 0x08" ]
      },
      {
        "title": "AES-GCM: el tag lo detecta",
        "text": [
          "Con AES-GCM la app agrega un <b>tag de autenticación</b> de 16 bytes, calculado con la clave sobre el texto cifrado. El bit invertido de Mallory ya no coincide con el tag, y ella no puede hacer uno nuevo.",
          "El servidor revisa primero el tag y rechaza el mensaje."
        ],
        "takeaway": "Usa cifrado autenticado (AEAD): cualquier bit cambiado falla el chequeo del tag.",
        "subs": {
          "app": "AES-GCM + tag de 16 bytes",
          "srv": "tag ✗ → rechazado"
        },
        "metrics": [
          { "label": "Pagado", "value": "$0" },
          { "label": "Tag", "value": "128 bits" }
        ],
        "flows": [ "datos + tag", "editado + tag viejo" ]
      }
    ],
    "quiz": [
      {
        "q": "Una app cifra JSON solo con AES-CTR. Un atacante sabe que el campo \"admin\":false está en una posición fija. ¿Qué puede hacer?",
        "options": [
          "Nada sin la clave",
          "Invertir bits para cambiarlo por otro valor del mismo largo",
          "Leer todo el JSON",
          "Recuperar la clave a partir de la posición"
        ],
        "why": "CTR es maleable: hacer XOR del texto cifrado con (viejo ⊕ nuevo) cambia el texto plano de forma predecible. Por eso \"false\" podría volverse \"true \" (mismo largo) sin la clave."
      },
      {
        "q": "¿Por qué AES-GCM frena la edición de $100 → $900?",
        "options": [
          "Usa un keystream distinto",
          "Oculta dónde está el monto",
          "El receptor revisa un tag con clave sobre el texto cifrado antes de usarlo",
          "Cifra dos veces"
        ],
        "why": "El tag depende de cada bit del texto cifrado y de la clave. El atacante no puede calcular un tag válido para el mensaje editado, así que se rechaza."
      }
    ]
  },
  "chacha20-poly1305": {
    "title": "ChaCha20-Poly1305",
    "summary": "Un teléfono económico sin hardware AES abre una conexión TLS con ChaCha20-Poly1305: un cifrado de flujo rápido en software más un MAC de un solo uso, empaquetados como un AEAD.",
    "nodes": {
      "phone": { "label": "Teléfono económico", "sub": "sin instrucciones AES" },
      "cha": { "label": "ChaCha20", "sub": "20 rondas de suma, rotación, XOR", "tag": "cifrado de flujo" },
      "poly": { "label": "Poly1305", "sub": "MAC de un solo uso", "tag": "MAC" },
      "srv": { "label": "Servidor web", "sub": "TLS 1.3" }
    },
    "edges": {
      "p-c": "clave, nonce, datos",
      "c-s": "texto cifrado",
      "c-p": "clave de 1 uso",
      "p-s": "tag de 16 bytes"
    },
    "steps": [
      {
        "title": "Un teléfono sin hardware AES",
        "text": [
          "La mayoría de los chips de laptops y de teléfonos de gama alta tienen <b>instrucciones AES</b>, así que AES-GCM es casi gratis. Este teléfono económico no tiene ninguna.",
          "En software, AES es lento, y las versiones rápidas basadas en tablas pueden filtrar bits de la clave por el timing de la caché."
        ],
        "metrics": [
          { "label": "Hardware AES", "value": "no" },
          { "label": "Necesita", "value": "AEAD rápido y seguro" }
        ]
      },
      {
        "title": "ChaCha20 crea el keystream",
        "text": [
          "<b>ChaCha20</b> es un cifrado de flujo. Mezcla una clave de 256 bits, un nonce de 96 bits y un contador de bloque con 20 rondas de suma, rotación y XOR de 32 bits.",
          "Salen bloques de keystream de 64 bytes, que se combinan con XOR con los datos, como en CTR."
        ],
        "metrics": [
          { "label": "Clave", "value": "256 bits" },
          { "label": "Nonce", "value": "96 bits" }
        ]
      },
      {
        "title": "Poly1305 etiqueta este único mensaje",
        "text": [
          "El primer bloque de ChaCha20 (contador 0) no se usa para datos; se vuelve una clave nueva de 32 bytes para <b>Poly1305</b>.",
          "Poly1305 es un MAC de un solo uso: convierte el encabezado y el texto cifrado en un tag de 16 bytes. Su clave nunca se reutiliza, y eso es lo que lo hace seguro."
        ],
        "metrics": [ { "label": "Tag", "value": "128 bits" } ]
      },
      {
        "title": "Un solo paquete: cifrado autenticado",
        "text": [
          "El servidor reconstruye la clave de Poly1305, recalcula el tag y compara. Un bit cambiado en cualquier parte y el registro se descarta antes de descifrar.",
          "Cifrado más MAC, combinados en un orden fijo y seguro, es un <b>AEAD</b>."
        ],
        "takeaway": "ChaCha20-Poly1305 = cifrado de flujo + MAC de un solo uso, vendidos como un AEAD.",
        "subs": { "srv": "tag ✓ → descifra" }
      },
      {
        "title": "Por qué les gusta a teléfonos y VPN",
        "text": [
          "Suma, rotación y XOR son rápidas y de tiempo constante en cualquier CPU: sin tablas y sin fugas por tiempo. En chips sin hardware AES le gana por mucho a AES-GCM en software.",
          "Es estándar en <b>TLS 1.3</b>, WireGuard y SSH. La misma regla que GCM: nunca repitas un nonce bajo una misma clave."
        ],
        "takeaway": "Con hardware AES, AES-GCM; sin él, ChaCha20-Poly1305. Ambos son AEAD.",
        "subs": { "phone": "elige ChaCha20" },
        "metrics": [
          { "label": "Clave / nonce / tag", "value": "256 / 96 / 128 bits" },
          { "label": "Fugas por tiempo", "value": "ninguna por diseño" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "¿De dónde saca Poly1305 su clave para cada mensaje?",
        "options": [
          "Reutiliza directamente la clave de ChaCha20",
          "Del primer bloque de keystream de ChaCha20 para ese nonce",
          "Del certificado del servidor",
          "No tiene clave"
        ],
        "why": "El bloque 0 de ChaCha20 bajo el nonce del mensaje da una clave nueva de un solo uso. Poly1305 solo es seguro si cada clave se usa una vez."
      },
      {
        "q": "Un servidor soporta AES-256-GCM y ChaCha20-Poly1305. ¿Cuál debería preferir un teléfono de gama baja sin instrucciones AES?",
        "options": [
          "AES-256-GCM: más grande es más seguro",
          "ChaCha20-Poly1305: rápido y de tiempo constante en software",
          "Ninguno: usar AES-CBC",
          "El que tenga el nonce más corto"
        ],
        "why": "Ambos son AEAD fuertes. Sin AES por hardware, ChaCha20-Poly1305 es más rápido y evita fugas por timing de caché, por eso los clientes TLS como este lo prefieren."
      }
    ]
  },
  "padding-oracle": {
    "title": "El padding oracle",
    "summary": "Un servidor que responde \"padding inválido\" distinto que \"sesión inválida\" le permite a un atacante descifrar una cookie AES-CBC byte por byte, sin la clave.",
    "nodes": {
      "att": { "label": "Atacante", "sub": "copió la cookie de una víctima", "tag": "atacante" },
      "srv": { "label": "Servidor web", "sub": "cookie de sesión AES-CBC" },
      "pad": { "label": "Padding PKCS#7", "sub": "faltan 3 bytes → 03 03 03" },
      "res": { "label": "Cookie en texto plano", "sub": "48 bytes, todos desconocidos" }
    },
    "edges": {
      "a-r": "byte por byte"
    },
    "steps": [
      {
        "title": "Una cookie cifrada",
        "text": [
          "Un sitio guarda la sesión en una cookie: 48 bytes cifrados con AES-CBC, más un IV (el bloque inicial aleatorio de CBC). El atacante copió la cookie de una víctima pero no puede leerla.",
          "El servidor descifra cualquier cookie que le envíen. Eso lo vuelve un <b>servicio de descifrado</b> gratis, si habla de más."
        ],
        "metrics": [
          { "label": "Cookie", "value": "3 bloques · 48 bytes" },
          { "label": "Clave conocida", "value": "no" }
        ],
        "flows": [ "cookie" ]
      },
      {
        "title": "CBC necesita padding",
        "text": [
          "CBC trabaja con bloques completos de 16 bytes, así que el último bloque se rellena con <b>padding</b>: N bytes faltantes se vuelven N copias del byte N.",
          "Tras descifrar, el servidor revisa ese padding antes que nada."
        ],
        "flows": [ "último bloque" ],
        "callout": "termina 03 03 03 ✓ · termina 03 07 03 ✗"
      },
      {
        "title": "Dos errores distintos",
        "text": [
          "Un padding roto devuelve \"error de padding\". Un padding válido con basura adentro devuelve \"sesión inválida\".",
          "Esas dos respuestas filtran un dato sobre los bytes descifrados. Un servidor que lo filtra es un <b>padding oracle</b>."
        ],
        "takeaway": "Cualquier diferencia observable (mensaje, código de estado, tiempo) puede ser el oráculo.",
        "flows": [ "cookie alterada", "error de padding" ],
        "callout": "500 error de padding  vs  403 sesión inválida"
      },
      {
        "title": "Adivina un byte, hasta 256 intentos",
        "text": [
          "En CBC, el bloque cifrado anterior se combina con XOR con el siguiente texto plano. El atacante cambia su último byte, probando de 0 a 255.",
          "Cuando la respuesta cambia a \"sesión inválida\", ese byte se descifró como <code>01</code>: padding válido. Un XOR da entonces el <b>byte real del texto plano</b>."
        ],
        "subs": { "res": "47 desconocidos · 1 byte hallado" },
        "metrics": [ { "label": "Requests para este byte", "value": "≤ 256" } ],
        "flows": [ "prueba 0x00…0xff", "sesión inválida", "1 byte" ]
      },
      {
        "title": "Repite con cada byte",
        "text": [
          "Luego el atacante apunta al padding <code>02 02</code>, después a <code>03 03 03</code>, moviéndose un byte a la izquierda cada vez, bloque por bloque.",
          "Toda la cookie cae en como máximo 48 × 256 = 12,288 requests: minutos de tráfico <b>automatizado</b>."
        ],
        "subs": { "res": "user=ana;role=admin;sid=8f1c…" },
        "metrics": [
          { "label": "Requests máx.", "value": "12,288" },
          { "label": "¿Hace falta la clave?", "value": "no" }
        ],
        "flows": [ null, null, "siguiente byte" ]
      },
      {
        "title": "La solución: revisa un tag primero",
        "text": [
          "Con un AEAD como AES-GCM no hay padding, y el tag se revisa antes de descifrar. Toda cookie alterada falla igual, así que no hay nada que aprender.",
          "Además, devuelve un <b>error uniforme</b> con el mismo tiempo para cada falla."
        ],
        "takeaway": "Autentica antes de descifrar, y falla igual siempre.",
        "subs": { "srv": "AES-GCM: tag revisado primero" },
        "metrics": [
          { "label": "Errores distintos", "value": "1" },
          { "label": "Bytes filtrados", "value": "0" }
        ],
        "flows": [ "cookie alterada", "tag ✗ (siempre)" ]
      }
    ],
    "quiz": [
      {
        "q": "Un servidor CBC devuelve HTTP 500 con padding malo y HTTP 200 con \"inicia sesión\" con una sesión mala. ¿Es un padding oracle?",
        "options": [
          "No: ningún mensaje menciona el padding",
          "Sí: los códigos de estado difieren, y es todo lo que el atacante necesita",
          "Solo si el atacante conoce la clave",
          "No: HTTPS oculta el código de estado"
        ],
        "why": "El oráculo es cualquier diferencia observable entre \"padding inválido\" y \"padding válido\". Códigos, mensajes o tiempos de respuesta distintos, todo cuenta."
      },
      {
        "q": "¿Más o menos cuántos requests, como máximo, para descifrar una cookie CBC de 32 bytes con un padding oracle?",
        "options": [
          "32",
          "256",
          "8,192",
          "2¹²⁸"
        ],
        "why": "Hasta 256 intentos por byte: 32 × 256 = 8,192. Ir byte a byte convierte una búsqueda imposible en una pequeña."
      }
    ]
  }
});
