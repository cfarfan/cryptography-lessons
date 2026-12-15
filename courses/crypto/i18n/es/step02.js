// Español: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hmac": {
    "title": "HMAC: un hash con clave",
    "summary": "Un proveedor de pagos firma cada webhook con HMAC-SHA256 y un secreto compartido, así tu servidor puede rechazar mensajes \"pedido pagado\" falsos.",
    "nodes": {
      "prov": { "label": "Proveedor de pagos", "sub": "envía webhooks" },
      "shop": { "label": "Tu servidor", "sub": "POST /webhook" },
      "key": { "label": "Secreto del webhook", "sub": "whsec_… compartido 1 vez", "tag": "secreto" },
      "atk": { "label": "Atacante", "sub": "conoce tu URL", "tag": "atacante" }
    },
    "edges": {
      "p-s": "pedido pagado",
      "a-s": "webhook falso"
    },
    "steps": [
      {
        "title": "\"El pedido 1042 está pagado\"",
        "text": [
          "Cuando un cliente paga $80, el proveedor llama a tu servidor: un <b>webhook</b> que dice que el pedido 1042 está pagado. Tu servidor entonces envía la mercadería.",
          "Pero esa URL es pública. ¿Cómo sabes que el mensaje vino del proveedor?"
        ],
        "metrics": [
          { "label": "Pedido", "value": "1042" },
          { "label": "Monto", "value": "$80" }
        ],
        "flows": [ "1042 pagó $80" ]
      },
      {
        "title": "Un hash simple no prueba nada",
        "text": [
          "Supón que el header trajera el SHA-256 del cuerpo. El atacante escribe \"pedido 1043 pagado\", lo hashea y envía ambos.",
          "Tu verificación pasa, porque un hash <b>no tiene secreto</b>: cualquiera puede calcularlo para cualquier mensaje."
        ],
        "metrics": [
          { "label": "Chequeo de hash", "value": "pasa" },
          { "label": "Envío", "value": "gratis" }
        ],
        "flows": [ "1043 pagó + sha256" ]
      },
      {
        "title": "Mezcla un secreto compartido",
        "text": [
          "Cuando configuras los webhooks, el proveedor te da un secreto que solo ustedes dos conocen.",
          "Ahora cada webhook lleva <b>HMAC</b>-SHA256(secreto, cuerpo): un tag de 32 bytes que cambia por completo si cambia el secreto o cualquier byte del cuerpo."
        ],
        "metrics": [ { "label": "Tag", "value": "32 bytes" } ],
        "flows": [ "secreto", "secreto", "cuerpo + tag" ],
        "callout": "X-Signature: 5d1e…c09a"
      },
      {
        "title": "Recalcula y compara",
        "text": [
          "Tu servidor calcula el HMAC-SHA256 del cuerpo recibido con su propia copia del secreto.",
          "El mismo tag que en el header: el cuerpo vino de alguien con el secreto y no se cambió. Ese tag es un <b>MAC</b>, un código de autenticación de mensajes."
        ],
        "takeaway": "Tag HMAC = prueba de que el emisor conoce la clave compartida.",
        "subs": { "shop": "tag coincide: envía" },
        "flows": [ "1042 pagó $80" ]
      },
      {
        "title": "La falsificación falla",
        "text": [
          "El atacante envía de nuevo \"pedido 1043 pagado\", ahora con un tag inventado. Sin el secreto, la probabilidad de adivinar el tag correcto de 256 bits es de unos <b>2⁻²⁵⁶</b>.",
          "Los tags difieren, así que tu servidor responde 401 y no envía nada."
        ],
        "takeaway": "Hash: cualquiera puede hacerlo. HMAC: solo quien tiene la clave.",
        "subs": { "shop": "tag no coincide: 401" },
        "metrics": [
          { "label": "Webhooks falsos", "value": "rechazados" },
          { "label": "Webhooks reales", "value": "aceptados" }
        ],
        "flows": [ "1043 + tag adivinado" ]
      }
    ],
    "quiz": [
      {
        "q": "Un servicio interno firma mensajes con HMAC. Un tercero quiere probar después que el servicio, y no el receptor, escribió un mensaje. ¿HMAC lo permite?",
        "options": [
          "Sí, el tag prueba que lo escribió el servicio",
          "No: ambos lados tienen la misma clave, así que cualquiera pudo hacer el tag",
          "Sí, si se usa SHA-512 en vez de SHA-256"
        ],
        "why": "Un MAC prueba el origen solo entre quienes tienen la clave. Probarlo ante terceros requiere una firma digital, donde solo el emisor tiene la clave privada."
      },
      {
        "q": "¿Qué valor de header frena los webhooks falsos?",
        "options": [
          "SHA-256(cuerpo)",
          "HMAC-SHA256(secreto, cuerpo)",
          "El nombre del proveedor en un header \"From\"",
          "Un ID de request aleatorio"
        ],
        "why": "Solo un valor que depende de un secreto que el atacante no tiene puede probar el origen. Todo lo demás se puede copiar o recalcular."
      }
    ]
  },
  "length-extension": {
    "title": "Por qué no hash(clave + mensaje)",
    "summary": "Una API firma \"amount=10\" con SHA-256(clave ‖ mensaje). Un atacante que nunca ve la clave agrega \"&admin=true\" y calcula un tag válido igual.",
    "nodes": {
      "cli": { "label": "Cliente", "sub": "request firmado" },
      "api": { "label": "Servidor API", "sub": "tag = sha256(key‖msg)" },
      "atk": { "label": "Atacante", "sub": "sin clave", "tag": "atacante" },
      "st": { "label": "Estado SHA-256", "sub": "digest = último estado", "tag": "interno" }
    },
    "edges": {
      "c-a": "msg + tag",
      "c-x": "observa",
      "x-s": "reanuda",
      "s-a": "falsificado"
    },
    "steps": [
      {
        "title": "Un MAC casero",
        "text": [
          "Una API verifica los requests con tag = SHA-256(clave ‖ mensaje), con la clave pegada al inicio. Parece seguro: sin la clave, nadie puede calcular el tag.",
          "Esto es un <b>MAC de prefijo secreto</b>, y está roto."
        ],
        "flows": [ "amount=10 · 9b74…" ],
        "callout": "sha256(key ‖ \"amount=10\") = 9b74…"
      },
      {
        "title": "El atacante ve un request firmado",
        "text": [
          "El atacante consigue <b>un mensaje y su tag</b>: de su propia cuenta, de un archivo de log o de un proxy. La clave sigue secreta.",
          "Es todo lo que necesita, por cómo está construido SHA-256."
        ],
        "metrics": [
          { "label": "El atacante sabe", "value": "msg + tag" },
          { "label": "Clave", "value": "desconocida" }
        ],
        "flows": [ "amount=10 · 9b74…" ],
        "callout": "msg \"amount=10\", tag 9b74…, clave ???"
      },
      {
        "title": "El digest es el estado de la máquina",
        "text": [
          "SHA-256 consume la entrada en bloques de 64 bytes y lleva un estado de 256 bits de un bloque al siguiente. Este diseño se llama <b>Merkle–Damgård</b>.",
          "El digest final es justo ese estado. Así que el tag 9b74… le dice al atacante dónde se detuvo el hashing."
        ],
        "flows": [ "carga 9b74…" ]
      },
      {
        "title": "Sigue hasheando: un tag falso válido",
        "text": [
          "El atacante reanuda desde ese estado y hashea más bytes: el padding de SHA-256 y luego \"&admin=true\". El resultado es el tag correcto para el mensaje más largo.",
          "Esta <b>extensión de longitud</b> solo requiere adivinar el largo de la clave, y unos pocos intentos lo cubren."
        ],
        "subs": { "api": "tag válido: ¡admin!" },
        "metrics": [
          { "label": "¿Hace falta la clave?", "value": "no" },
          { "label": "Tag falso", "value": "aceptado" }
        ],
        "flows": [ "…&admin=true · c41e…" ]
      },
      {
        "title": "Pasó de verdad: Flickr, 2009",
        "text": [
          "La API de Flickr firmaba las llamadas con un hash MD5 de secreto ‖ parámetros. En 2009 los investigadores Duong y Rizzo falsificaron llamadas firmadas con este mismo ataque.",
          "MD5, SHA-1, SHA-256 y SHA-512 son todos <b>vulnerables</b> si se usan así."
        ],
        "metrics": [ { "label": "API de Flickr", "value": "2009" } ],
        "flows": [ "reanuda", "llamada falsa" ]
      },
      {
        "title": "La solución: usa HMAC",
        "text": [
          "<b>HMAC</b> hashea dos veces: un hash interno de clave y mensaje, y luego un hash externo con la clave otra vez. El tag es el digest externo, que no revela nada útil del estado interno.",
          "El mismo SHA-256 por dentro, pero los ataques de extensión fallan."
        ],
        "takeaway": "Nunca construyas un MAC como hash(clave ‖ msg). Usa HMAC.",
        "subs": { "api": "HMAC-SHA256: rechazado" },
        "metrics": [ { "label": "Tag falso", "value": "rechazado" } ],
        "flows": [ "llamada falsa" ]
      }
    ],
    "quiz": [
      {
        "q": "Un compañero propone tag = SHA-256(secreto + userId) para las cookies de login. ¿Cuál es el problema principal?",
        "options": [
          "SHA-256 es demasiado lento para cookies",
          "Un atacante puede extender los datos y calcular un tag válido sin el secreto",
          "El tag es demasiado corto",
          "Ninguno, siempre que el secreto sea largo"
        ],
        "why": "Hashear con prefijo secreto usando un hash Merkle–Damgård permite la extensión de longitud sin importar el largo del secreto. HMAC-SHA256 es la solución estándar."
      }
    ]
  },
  "constant-time-compare": {
    "title": "Compara tags en tiempo constante",
    "summary": "Un servidor verifica tags HMAC con una comparación que sale temprano, y su tiempo de respuesta le dice a un atacante cuántos bytes acertó, un byte a la vez.",
    "nodes": {
      "atk": { "label": "Atacante", "sub": "envía tags adivinados", "tag": "atacante" },
      "srv": { "label": "Chequeo del tag", "sub": "para en la 1.ª diferencia" },
      "clk": { "label": "Cronómetro", "sub": "promedia miles de intentos" },
      "tag": { "label": "Tag recuperado", "sub": "?? ?? ?? … (32 bytes)" }
    },
    "edges": {
      "a-s": "intento",
      "s-a": "401",
      "a-c": "mide"
    },
    "steps": [
      {
        "title": "El \"==\" de siempre para temprano",
        "text": [
          "El servidor verifica el tag HMAC de un request falso con una comparación normal. Recorre los 32 bytes de izquierda a derecha y retorna en la primera diferencia: una <b>salida temprana</b>.",
          "Respuesta correcta, siempre. Pero no siempre en el mismo tiempo."
        ],
        "flows": [ "00 00 00…", "401" ],
        "callout": "byte 1: 00 ≠ a7 → para"
      },
      {
        "title": "El tiempo revela hasta dónde llegó",
        "text": [
          "Si el primer byte es correcto, el loop corre un paso más. La diferencia es mínima, nanosegundos, pero promediada sobre miles de requests se nota a través del ruido de la red.",
          "La información que se filtra por el tiempo es un <b>canal lateral de tiempo</b>."
        ],
        "metrics": [
          { "label": "1.er byte mal", "value": "más rápido" },
          { "label": "1.er byte bien", "value": "algo más lento" }
        ],
        "flows": [ "intento", "401", "Δt" ]
      },
      {
        "title": "Byte 1: prueba los 256 valores",
        "text": [
          "El atacante envía 256 versiones del tag, cambiando solo el primer byte, muchas veces cada una. La más lenta, a7, es la correcta.",
          "Aprendió un byte <b>sin la clave</b>."
        ],
        "subs": { "tag": "a7 ?? ?? … (32 bytes)" },
        "metrics": [ { "label": "Intentos para byte 1", "value": "256" } ],
        "flows": [ "a5", "a6", "a7", "a7 más lento" ]
      },
      {
        "title": "Luego el siguiente byte, y el siguiente",
        "text": [
          "Con a7 fijo, el byte 2 se encuentra igual: 3f. Luego el byte 3, y así.",
          "Son unos 32 × 256 = 8,192 intentos (por las repeticiones para vencer el ruido), en vez de 2²⁵⁶. El ataque funciona <b>byte por byte</b>."
        ],
        "subs": { "tag": "a7 3f 9c 02 … (32 bytes)" },
        "metrics": [
          { "label": "Byte por byte", "value": "≈ 8,192 intentos" },
          { "label": "Adivinar a ciegas", "value": "2²⁵⁶" }
        ],
        "flows": [ "a7 3f ??", "401 (más lento)" ]
      },
      {
        "title": "La solución: revisa siempre cada byte",
        "text": [
          "Una <b>comparación en tiempo constante</b> mira los 32 bytes sin importar dónde difieren, así que un tag incorrecto siempre tarda lo mismo.",
          "Usa la de la librería: hmac.compare_digest en Python, crypto.timingSafeEqual en Node.js, MessageDigest.isEqual en Java."
        ],
        "takeaway": "Verifica MACs con una comparación en tiempo constante, nunca con ==.",
        "subs": {
          "srv": "revisa los 32 bytes",
          "tag": "?? ?? ?? … (32 bytes)"
        },
        "metrics": [ { "label": "Fuga por tiempo", "value": "ninguna" } ],
        "flows": [ "intento", "401", "Δt = 0" ]
      }
    ],
    "quiz": [
      {
        "q": "Tu código Node.js hace `if (receivedTag === expectedTag)` para verificar un HMAC. ¿Qué deberías cambiar?",
        "options": [
          "Nada: === es exacto",
          "Usar crypto.timingSafeEqual sobre los dos buffers",
          "Pasar de HMAC-SHA256 a HMAC-SHA512",
          "Agregar un retardo aleatorio antes de cada respuesta"
        ],
        "why": "=== puede parar en el primer carácter distinto y filtrar tiempo. Una comparación en tiempo constante elimina la fuga; los retardos aleatorios solo agregan ruido que el promedio elimina."
      }
    ]
  }
});
