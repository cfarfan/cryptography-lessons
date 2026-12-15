// Español: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "csprng": {
    "title": "Random seguro vs Math.random",
    "summary": "Un sitio genera tokens de reseteo de contraseña con Math.random. Un atacante pide algunos para su propia cuenta, recupera el estado del generador y predice el token de la víctima.",
    "nodes": {
      "atk": { "label": "Atacante", "sub": "también tiene cuenta", "tag": "atacante" },
      "vic": { "label": "Ana", "sub": "recibe emails de reseteo" },
      "app": { "label": "Servicio de reseteo", "sub": "token = Math.random()" },
      "prng": { "label": "Estado del PRNG", "sub": "128 bits, una fórmula", "tag": "PRNG genérico" },
      "os": { "label": "CSPRNG del SO", "sub": "entropía de hardware", "tag": "seguro" },
      "sol": { "label": "Solver de estado", "sub": "conoce el algoritmo" }
    },
    "edges": {
      "p-a": "next()",
      "o-a": "32 bytes",
      "a-v": "token por email",
      "x-a": "reseteo",
      "a-x": "token",
      "x-s": "3 tokens"
    },
    "steps": [
      {
        "title": "Tokens que parecen aleatorios",
        "text": [
          "¿Olvidaste tu contraseña? El sitio envía por email un enlace de reseteo con un token hecho con Math.random(). Parece aleatorio: k3f9q2xw….",
          "Pero Math.random es un <b>PRNG</b>: una fórmula fija que convierte un estado interno pequeño en el siguiente número. Se hizo para juegos y simulaciones, no para secretos."
        ],
        "flows": [ "next()", "k3f9q2xw…" ]
      },
      {
        "title": "El atacante junta algunos tokens",
        "text": [
          "El atacante hace clic en \"olvidé mi contraseña\" en su propia cuenta tres veces y recibe tres tokens.",
          "Cada token es un pedazo de la <b>salida</b> del generador, y las salidas dependen directamente del estado oculto."
        ],
        "metrics": [ { "label": "Tokens vistos", "value": "3" } ],
        "flows": [ "resetéame", "next()", "token 1, 2, 3" ]
      },
      {
        "title": "Resuelve el estado oculto",
        "text": [
          "El algoritmo es público (V8 usa xorshift128+). Un solver encuentra el único estado de 128 bits que produce esos tres tokens. Esto es <b>recuperación del estado</b>.",
          "Desde ahora, el atacante puede calcular cada salida futura."
        ],
        "metrics": [ { "label": "Estado oculto", "value": "recuperado" } ],
        "flows": [ "3 tokens", "estado hallado" ]
      },
      {
        "title": "Predice el token de Ana",
        "text": [
          "El atacante pide un reseteo de la cuenta de Ana. El sitio le envía por email la siguiente salida, que el atacante ya calculó.",
          "Abre el enlace de reseteo antes de que Ana lea el email. Eso es un <b>robo de cuenta</b>."
        ],
        "metrics": [ { "label": "Cuenta de Ana", "value": "robada" } ],
        "flows": [ "resetea ana", "p8d1m0zr…", "p8d1m0zr…" ],
        "callout": "Siguiente token predicho: p8d1m0zr…"
      },
      {
        "title": "Usa el CSPRNG del SO",
        "text": [
          "Un <b>CSPRNG</b> (PRNG criptográficamente seguro) lo alimenta el sistema operativo con ruido de hardware y está diseñado para que las salidas pasadas no revelen nada de las futuras.",
          "Usa crypto.randomBytes en Node.js, secrets en Python, SecureRandom en Java. El solver no llega a nada."
        ],
        "takeaway": "Todo lo secreto (claves, tokens, salts, nonces) sale del CSPRNG del SO.",
        "subs": { "app": "token = 32 bytes CSPRNG" },
        "metrics": [ { "label": "Predicción", "value": "inviable" } ],
        "flows": [ "32 bytes", "token", "sin patrón" ]
      }
    ],
    "quiz": [
      {
        "q": "¿Cuál es la fuente correcta para un ID de sesión en Python?",
        "options": [
          "random.randint con la hora actual como semilla",
          "secrets.token_urlsafe(32)",
          "uuid1(), que incluye la marca de tiempo y la dirección MAC",
          "hash(usuario + hora)"
        ],
        "why": "El módulo secrets lee el CSPRNG del SO. El módulo random, las marcas de tiempo y uuid1 son predecibles para un atacante."
      },
      {
        "q": "Darle a un PRNG estilo Math.random una semilla secreta de 64 bits resuelve el problema. ¿Verdadero?",
        "options": [
          "Verdadero: una semilla secreta hace las salidas impredecibles",
          "Falso: sus salidas siguen revelando su estado, y la fórmula no está diseñada para ocultarlo"
        ],
        "why": "Un PRNG genérico filtra su estado a través de sus salidas sin importar cómo se sembró. Un CSPRNG está diseñado para que las salidas no revelen el estado."
      }
    ]
  },
  "entropy": {
    "title": "Entropía es contar intentos",
    "summary": "Una contraseña de 8 minúsculas al azar tiene unos 38 bits de entropía, cuatro palabras al azar de una lista de 7,776 unos 52, y una clave aleatoria 128: cada bit duplica los intentos.",
    "nodes": {
      "pw": { "label": "8 minúsculas", "sub": "qmzvtrkb" },
      "dw": { "label": "4 palabras al azar", "sub": "otter-lamp-ninth-grove" },
      "key": { "label": "Clave de 128 bits", "sub": "bytes aleatorios" },
      "coin": { "label": "Un bit", "sub": "2 opciones · 10 bits = 1,024" },
      "rig": { "label": "Equipo de intentos", "sub": "10¹⁰ intentos / s", "tag": "atacante" }
    },
    "edges": {
      "r-p": "2³⁸ intentos",
      "r-d": "2⁵² intentos",
      "r-k": "2¹²⁸ intentos"
    },
    "steps": [
      {
        "title": "Un bit es lanzar una moneda",
        "text": [
          "Un lanzamiento de moneda al azar tiene dos resultados igual de probables: un bit. Diez lanzamientos dan 2¹⁰ = 1,024 resultados.",
          "La <b>entropía</b> cuenta cuántos valores igual de probables podría tener un secreto, en bits. Cada bit extra duplica los intentos que necesita un atacante."
        ],
        "metrics": [
          { "label": "1 bit", "value": "2" },
          { "label": "10 bits", "value": "1,024" },
          { "label": "20 bits", "value": "≈ 1 millón" }
        ]
      },
      {
        "title": "8 minúsculas al azar: 38 bits",
        "text": [
          "Cada letra tiene 26 opciones, así que 8 letras dan 26⁸ ≈ 2×10¹¹ contraseñas. Eso es unos 2³⁸: <b>38 bits</b>.",
          "Contra un hash rápido a 10¹⁰ intentos por segundo, probarlas todas toma unos 21 segundos."
        ],
        "metrics": [
          { "label": "Entropía", "value": "≈ 38 bits" },
          { "label": "Probar todas", "value": "≈ 21 s" }
        ],
        "flows": [ "intento" ]
      },
      {
        "title": "4 palabras al azar: 52 bits",
        "text": [
          "Tira dados para elegir 4 palabras de una lista de 7,776 (el método <b>diceware</b>). Cada palabra suma log₂ 7,776 ≈ 12.9 bits; cuatro dan unos 52.",
          "Mismo equipo: unos 4 días. Detrás de un hash lento como bcrypt, muchísimo más. Y es fácil de recordar."
        ],
        "metrics": [
          { "label": "Entropía", "value": "≈ 52 bits" },
          { "label": "Probar todas", "value": "≈ 4 días" }
        ],
        "flows": [ "intento" ]
      },
      {
        "title": "Una clave aleatoria de 128 bits",
        "text": [
          "Una clave de 16 bytes aleatorios del CSPRNG tiene <b>128 bits</b>: 2¹²⁸ ≈ 3.4×10³⁸ valores.",
          "A 10¹⁰ intentos por segundo son unos 10²¹ años. Las máquinas necesitan claves; las personas, frases de contraseña."
        ],
        "metrics": [
          { "label": "Entropía", "value": "128 bits" },
          { "label": "Probar todas", "value": "≈ 10²¹ años" }
        ],
        "flows": [ "intento" ]
      },
      {
        "title": "Solo cuenta el azar",
        "text": [
          "Estos números valen solo si el secreto se eligió <b>al azar</b>. \"Sunshine1\" también tiene 9 caracteres, pero lo eligen personas, así que está cerca del inicio de toda lista de intentos.",
          "La entropía mide cómo se eligió el secreto, no cómo se ve."
        ],
        "takeaway": "Entropía = log₂(opciones igual de probables). Cada bit duplica el trabajo del atacante.",
        "subs": { "pw": "Sunshine1: elegida a mano" },
        "metrics": [
          { "label": "+1 bit", "value": "2× intentos" },
          { "label": "+10 bits", "value": "≈ 1,000× intentos" }
        ],
        "flows": [ "¿Sunshine1?", "intento", "intento" ]
      }
    ],
    "quiz": [
      {
        "q": "Un PIN tiene 6 dígitos al azar. ¿Más o menos cuántos bits de entropía son?",
        "options": [
          "6 bits",
          "Unos 20 bits",
          "Unos 60 bits",
          "128 bits"
        ],
        "why": "10⁶ = 1,000,000 valores, y 2²⁰ ≈ 1,048,576, así que unos 20 bits. Es poco, por eso los PIN necesitan límites de intentos."
      },
      {
        "q": "Un generador de contraseñas elige 5 palabras al azar de una lista de 7,776. ¿Más o menos cuántos bits son?",
        "options": [
          "Unos 39",
          "Unos 52",
          "Unos 65",
          "Unos 128"
        ],
        "why": "Cada palabra suma log₂ 7,776 ≈ 12.9 bits, así que 5 palabras dan unos 65 bits: 7,776 veces más intentos que 4 palabras."
      }
    ]
  }
});
