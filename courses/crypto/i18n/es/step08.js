// Español: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "rsa-keys": {
    "title": "Un par de claves RSA",
    "summary": "Con los primos de juguete 61 y 53, Ben crea un par de claves RSA, Ana cifra 65 como 2790, y solo el exponente privado lo devuelve.",
    "nodes": {
      "primes": { "label": "Primos secretos", "sub": "p = 61, q = 53" },
      "pub": { "label": "Clave pública", "sub": "n = 3233, e = 17" },
      "priv": { "label": "Clave privada", "sub": "d = 2753" },
      "eve": { "label": "Eve", "sub": "ve n y e", "tag": "atacante" },
      "ana": { "label": "Ana", "sub": "mensaje m = 65" },
      "ct": { "label": "Texto cifrado", "sub": "c = 2790" },
      "ben": { "label": "Ben", "sub": "crea las claves" }
    },
    "edges": {
      "pr-pub": "n = p·q",
      "pr-priv": "vía φ",
      "pub-ana": "publicada",
      "ana-ct": "m¹⁷ mod n",
      "ct-ben": "c^d mod n"
    },
    "steps": [
      {
        "title": "Empieza con dos primos secretos",
        "text": [
          "Ben quiere que cualquiera pueda enviarle secretos. Elige dos <b>primos</b> aleatorios, p = 61 y q = 53, y no se los dice a nadie.",
          "Son tamaños de juguete para que la matemática quepa en pantalla. Los primos RSA reales tienen 1,024 bits o más cada uno."
        ],
        "metrics": [
          { "label": "p, q (juguete)", "value": "61, 53" },
          { "label": "p, q reales", "value": "1,024+ bits c/u" }
        ]
      },
      {
        "title": "La clave pública: n y e",
        "text": [
          "Ben los multiplica: n = 61 × 53 = 3233. Con un exponente pequeño e = 17, el par (n, e) es su <b>clave pública</b>.",
          "Puede publicarla en cualquier lado. Multiplicar fue fácil; volver de 3233 a 61 y 53 es la dirección difícil."
        ],
        "metrics": [
          { "label": "n", "value": "3233" },
          { "label": "e", "value": "17" }
        ],
        "flows": [ "61 × 53" ]
      },
      {
        "title": "La clave privada: d",
        "text": [
          "Ben calcula φ = (p − 1)(q − 1) = 60 × 52 = 3120, y luego el número d con e·d ≡ 1 (mod φ): d = 2753.",
          "Ese d es la <b>clave privada</b>. Calcularlo requiere φ, y φ requiere p y q."
        ],
        "metrics": [
          { "label": "φ", "value": "3120" },
          { "label": "d", "value": "2753" }
        ],
        "flows": [ "φ = 3120" ],
        "callout": "17 × 2753 = 46,801 = 15 × 3120 + 1"
      },
      {
        "title": "Ana cifra con la clave pública",
        "text": [
          "Ana obtiene (3233, 17) y cifra su mensaje m = 65: <code>c = m^e mod n</code> = 65<sup>17</sup> mod 3233 = 2790.",
          "Cualquiera podría hacer este paso. Ese es el punto del <b>cifrado de clave pública</b>."
        ],
        "metrics": [
          { "label": "m", "value": "65" },
          { "label": "c", "value": "2790" }
        ],
        "flows": [ "(3233, 17)", "65" ]
      },
      {
        "title": "Solo Ben puede descifrar",
        "text": [
          "Ben calcula <code>m = c^d mod n</code> = 2790<sup>2753</sup> mod 3233 = 65. El mensaje volvió.",
          "Elevar a e y luego a d se deshace solo porque e·d ≡ 1 (mod φ). Esta es la <b>trampilla</b> de RSA."
        ],
        "takeaway": "Cifra con (n, e); descifra con d. El mismo n, exponentes distintos.",
        "subs": { "ben": "recupera m = 65" },
        "flows": [ "d", "2790" ]
      },
      {
        "title": "La seguridad depende de factorizar",
        "text": [
          "Eve ve n = 3233 y e = 17. Si puede <b>factorizar</b> n en 61 × 53, reconstruye φ y d. Con números de juguete puede, al instante.",
          "Un n real tiene de 2048 a 4096 bits (de 617 a 1,234 dígitos). Ningún método conocido lo factoriza en un tiempo útil."
        ],
        "takeaway": "Quien factorice n obtiene la clave privada. Un n grande lo deja fuera de alcance.",
        "subs": { "eve": "3233 = 61 × 53 (juguete: fácil)" },
        "metrics": [
          { "label": "n de juguete", "value": "factorizado al instante" },
          { "label": "n real", "value": "2048–4096 bits" }
        ],
        "flows": [ "3233" ]
      }
    ],
    "quiz": [
      {
        "q": "RSA de juguete con p = 5, q = 11 y e = 3. ¿Cuánto vale n y cuánto φ?",
        "options": [
          "n = 55, φ = 40",
          "n = 16, φ = 40",
          "n = 55, φ = 54",
          "n = 40, φ = 55"
        ],
        "why": "n = p·q = 55. φ = (p − 1)(q − 1) = 4 × 10 = 40. Luego d es el inverso de 3 mod 40, que es 27."
      },
      {
        "q": "¿Cuál de estos puede publicar Ben sin riesgo?",
        "options": [
          "p y q",
          "d",
          "φ",
          "n y e"
        ],
        "why": "La clave pública es (n, e). Cualquiera de p, q, φ o d le permite a cualquiera calcular la clave privada."
      }
    ]
  },
  "textbook-rsa": {
    "title": "El RSA de libro está roto",
    "summary": "Un voto \"sí\"/\"no\" cifrado con RSA crudo lo lee cualquiera que cifre ambas respuestas con la clave pública y compare; la aleatoriedad de OAEP lo impide.",
    "nodes": {
      "pub": { "label": "Clave pública electoral", "sub": "(n, e): cualquiera la obtiene" },
      "voter": { "label": "Votante", "sub": "vota \"sí\"" },
      "enc": { "label": "Cifrado RSA", "sub": "c = m^e mod n, crudo" },
      "box": { "label": "Servidor de votos", "sub": "guarda c" },
      "eve": { "label": "Eve", "sub": "ve los votos en tránsito", "tag": "atacante" },
      "table": { "label": "Tabla de Eve", "sub": "\"sí\" → 5c1f… · \"no\" → 0e73…" }
    },
    "edges": {
      "e-eve": "copia",
      "eve-t": "compara"
    },
    "steps": [
      {
        "title": "Un voto secreto con RSA",
        "text": [
          "Una votación online cifra cada voto con la clave pública RSA de la elección, directo de la fórmula: <code>c = m^e mod n</code>, sin padding.",
          "Eso es <b>RSA de libro</b>. Solo hay dos mensajes posibles: \"sí\" y \"no\"."
        ],
        "metrics": [ { "label": "Votos posibles", "value": "2" } ],
        "flows": [ "(n, e)", "\"sí\"", "5c1f…" ]
      },
      {
        "title": "Mismo voto, mismo texto cifrado",
        "text": [
          "Nada aleatorio entra en la fórmula. Todo \"sí\" se cifra exactamente como <code>5c1f…</code>, siempre, para cada votante.",
          "El RSA de libro es <b>determinista</b>."
        ],
        "flows": [ "\"sí\"", "5c1f…" ],
        "callout": "\"sí\" → 5c1f…, una y otra vez"
      },
      {
        "title": "Eve cifra cada voto posible",
        "text": [
          "La clave pública es pública, así que Eve cifra \"sí\" y \"no\" ella misma. Dos cifrados arman toda su <b>tabla de adivinanzas</b>.",
          "Nunca necesita la clave privada."
        ],
        "metrics": [ { "label": "Cifrados que necesita Eve", "value": "2" } ],
        "flows": [ "\"sí\", \"no\"" ]
      },
      {
        "title": "Coincide, y el voto queda expuesto",
        "text": [
          "Eve copia un voto de la red y lo busca: <code>5c1f…</code> es \"sí\". Todos los votos se leen igual.",
          "Con pocos mensajes posibles, un cifrado determinista es una <b>tabla de búsqueda</b>."
        ],
        "takeaway": "Cifrado determinista + pocos mensajes posibles = sin secreto.",
        "subs": { "table": "5c1f… = \"sí\" ✓" },
        "metrics": [ { "label": "Votos leídos", "value": "todos" } ],
        "flows": [ "5c1f…", "coincide: \"sí\"" ]
      },
      {
        "title": "OAEP agrega aleatoriedad",
        "text": [
          "El padding <b>OAEP</b> mezcla bytes aleatorios nuevos en el mensaje antes del paso RSA. El mismo \"sí\" ahora da un texto cifrado distinto cada vez.",
          "La tabla de Eve no coincide con nada, y OAEP también bloquea otros trucos de manipulación."
        ],
        "takeaway": "Nunca uses RSA crudo. Cifra con RSA-OAEP (y firma con RSA-PSS).",
        "subs": {
          "enc": "RSA-OAEP: padding aleatorio",
          "table": "91a4… → sin coincidencia"
        },
        "metrics": [ { "label": "Mismo voto, mismo cifrado", "value": "nunca" } ],
        "flows": [ "\"sí\"", "91a4…", "91a4…", "sin coincidencia" ]
      }
    ],
    "quiz": [
      {
        "q": "Un hospital cifra el grupo sanguíneo de cada paciente (8 valores posibles) con RSA crudo bajo una clave publicada. ¿Qué tan difícil es leerlos todos?",
        "options": [
          "Imposible sin la clave privada",
          "Fácil: cifra los 8 valores y compara",
          "Requiere factorizar n",
          "Solo es posible con una computadora cuántica"
        ],
        "why": "El RSA crudo es determinista y la clave es pública, así que 8 cifrados dan una tabla de búsqueda completa."
      },
      {
        "q": "¿Qué cambia OAEP?",
        "options": [
          "Hace la clave más larga",
          "Oculta la clave pública",
          "Mezcla bytes aleatorios en cada mensaje, así que los textos cifrados nunca se repiten",
          "Reemplaza RSA por AES"
        ],
        "why": "OAEP es un padding aleatorio aplicado antes de la operación RSA. Mismo mensaje, texto cifrado distinto cada vez, así que adivinar y comparar falla."
      }
    ]
  },
  "hybrid-encryption": {
    "title": "Cifrado híbrido",
    "summary": "Para enviar un backup de 2 GB a la clave pública RSA de alguien, cifra los datos con una clave AES-GCM nueva y usa RSA solo para envolver esa clave de 32 bytes.",
    "nodes": {
      "backup": { "label": "Backup", "sub": "2 GB" },
      "aes": { "label": "AES-256-GCM", "sub": "rápido, cualquier tamaño" },
      "key": { "label": "Clave AES", "sub": "32 bytes aleatorios" },
      "rsa": { "label": "RSA-OAEP", "sub": "clave pública del destinatario" },
      "pkg": { "label": "Paquete cifrado", "sub": "vacío" },
      "rcpt": { "label": "Destinatario", "sub": "tiene la clave privada" }
    },
    "edges": {
      "b-r": "¿los 2 GB?"
    },
    "steps": [
      {
        "title": "RSA no puede cargar 2 GB",
        "text": [
          "Debes enviar un backup de 2 GB a un socio que solo te dio una clave pública RSA-2048. RSA-OAEP con SHA-256 admite como máximo <b>190 bytes</b> por operación.",
          "Serían más de 10 millones de operaciones RSA, cada una miles de veces más lenta que AES sobre los mismos bytes."
        ],
        "metrics": [
          { "label": "Límite RSA-2048 OAEP", "value": "190 bytes" },
          { "label": "Operaciones necesarias", "value": "> 10 millones" }
        ],
        "flows": [ "2 GB" ]
      },
      {
        "title": "Crea una clave AES nueva",
        "text": [
          "En su lugar, genera una clave AES aleatoria de 256 bits solo para este backup: 32 bytes de un generador aleatorio seguro.",
          "Esta clave de un solo uso es la <b>clave de datos</b> (o clave de sesión)."
        ],
        "metrics": [ { "label": "Clave de datos", "value": "32 bytes" } ]
      },
      {
        "title": "AES-GCM cifra los datos",
        "text": [
          "AES-256-GCM cifra los 2 GB completos con la clave de datos y agrega un tag de 16 bytes. Con hardware AES toma más o menos un segundo.",
          "Esta parte lleva el grueso: velocidad <b>simétrica</b> para los datos grandes."
        ],
        "subs": { "pkg": "2 GB cifrados + tag" },
        "flows": [ "clave", "2 GB", "texto cifrado" ]
      },
      {
        "title": "RSA envuelve solo la clave",
        "text": [
          "Ahora RSA-OAEP cifra solo la clave AES de 32 bytes con la clave pública del destinatario. Salen 256 bytes: la <b>clave envuelta</b>.",
          "Una sola operación RSA, muy por debajo del límite de 190 bytes."
        ],
        "takeaway": "Asimétrico para la clave, simétrico para los datos.",
        "subs": { "pkg": "2 GB cifrados + clave envuelta de 256 bytes" },
        "metrics": [
          { "label": "Operaciones RSA", "value": "1" },
          { "label": "Overhead", "value": "256 + 16 bytes" }
        ],
        "flows": [ "32 B", "256 B" ]
      },
      {
        "title": "El destinatario lo revierte",
        "text": [
          "La clave privada del destinatario desenvuelve la clave AES; AES-GCM revisa el tag y descifra los 2 GB.",
          "Esto es <b>cifrado híbrido</b>, el patrón detrás de PGP, S/MIME y el \"envelope encryption\" de la nube."
        ],
        "takeaway": "La criptografía de clave pública mueve un secreto pequeño; un AEAD simétrico mueve los datos.",
        "subs": { "rcpt": "desenvuelve la clave → descifra 2 GB" },
        "flows": [ "paquete" ]
      }
    ],
    "quiz": [
      {
        "q": "En el cifrado híbrido, ¿qué cifra realmente la clave pública RSA?",
        "options": [
          "Todo el archivo, en pedazos de 190 bytes",
          "Solo una clave simétrica aleatoria",
          "El hash del archivo",
          "El tag de AES-GCM"
        ],
        "why": "RSA envuelve la clave de datos corta y aleatoria. Los datos en sí pasan por el AEAD simétrico rápido."
      },
      {
        "q": "Envías el mismo backup de 2 GB a tres destinatarios. ¿Cuál es el enfoque correcto más barato?",
        "options": [
          "Cifrar el backup tres veces con tres claves AES",
          "Cifrarlo una vez con una clave AES, y envolver esa clave tres veces, una por cada clave RSA de los destinatarios",
          "Cifrarlo con RSA tres veces",
          "Enviar la clave AES en texto plano junto con el archivo"
        ],
        "why": "El cifrado del grueso se hace una vez. Cada destinatario solo necesita su propia copia envuelta de 256 bytes de la misma clave de datos."
      }
    ]
  }
});
