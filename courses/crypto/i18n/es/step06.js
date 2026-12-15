// Español: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "aes-blocks": {
    "title": "AES cifra bloques de 16 bytes",
    "summary": "Un informe de 1 MB se vuelve 65,536 bloques de 16 bytes; AES convierte cada uno en otro bloque de 16 bytes con la clave, en 10, 12 o 14 rondas.",
    "nodes": {
      "file": { "label": "Informe.pdf", "sub": "1 MB = 1,048,576 bytes" },
      "p1": { "label": "P1", "tag": "16 bytes" },
      "p2": { "label": "P2" },
      "p3": { "label": "P3" },
      "pd": { "label": "…" },
      "pn": { "label": "P65,536" },
      "key": { "label": "Clave", "sub": "128 bits" },
      "aes": { "label": "AES", "sub": "entran 16 bytes, salen 16", "tag": "cifrado de bloque" },
      "rounds": { "label": "Una ronda de AES", "sub": "SubBytes → ShiftRows → MixColumns → AddRoundKey" },
      "c1": { "label": "C1" },
      "c2": { "label": "C2" },
      "c3": { "label": "C3" },
      "cd": { "label": "…" },
      "cn": { "label": "C65,536" }
    },
    "edges": {},
    "steps": [
      {
        "title": "Un archivo de 1 MB, una máquina de 16 bytes",
        "text": [
          "Debes cifrar un informe de 1 MB con AES. AES nunca ve un archivo: solo toma exactamente 16 bytes (128 bits) a la vez.",
          "Ese trozo fijo es el <b>tamaño de bloque</b>."
        ],
        "metrics": [
          { "label": "Archivo", "value": "1,048,576 bytes" },
          { "label": "Bloque AES", "value": "16 bytes" }
        ]
      },
      {
        "title": "Corta el archivo en bloques",
        "text": [
          "Divide el archivo en <b>bloques</b> de 16 bytes: 1,048,576 ÷ 16 = 65,536 bloques.",
          "Un archivo cuyo tamaño no es múltiplo de 16 recibe padding, o un modo que no lo necesita."
        ],
        "metrics": [ { "label": "Bloques", "value": "65,536" } ],
        "flows": [ "divide" ]
      },
      {
        "title": "Entra un bloque, sale un bloque",
        "text": [
          "El bloque P1 y la clave entran a AES; sale el bloque C1, de nuevo exactamente 16 bytes.",
          "Un <b>cifrado de bloque</b> es una permutación con clave de los 2<sup>128</sup> bloques posibles: cada clave elige una permutación reversible, así que la misma clave convierte C1 de vuelta en P1."
        ],
        "takeaway": "Mismo tamaño de entrada y salida; solo la clave puede deshacerlo.",
        "flows": [ "P1", "clave", "C1" ],
        "callout": "C1 = 3f a9 07 c2 … (16 bytes)"
      },
      {
        "title": "Por dentro: la misma ronda, repetida",
        "text": [
          "AES revuelve un bloque en <b>rondas</b>: sustituye bytes, desplaza filas, mezcla columnas, suma una clave de ronda. Una clave más larga tiene más rondas.",
          "El bloque sigue siendo de 16 bytes con cualquier tamaño de clave; solo cambian la clave y el número de rondas."
        ],
        "subs": {
          "key": "128, 192 o 256 bits",
          "aes": "AES-128: 10 rondas"
        },
        "metrics": [
          { "label": "AES-128", "value": "10 rondas" },
          { "label": "AES-192", "value": "12 rondas" },
          { "label": "AES-256", "value": "14 rondas" }
        ],
        "flows": [ "claves de ronda" ]
      },
      {
        "title": "Ahora hazlo 65,536 veces",
        "text": [
          "Cada bloque pasa por el mismo AES con la misma clave. Con instrucciones AES en la CPU, el megabyte entero toma un milisegundo o menos.",
          "Cómo se unen los bloques es tarea de un <b>modo de operación</b>: las próximas lecciones."
        ],
        "takeaway": "AES es una máquina de 16 bytes; un modo la convierte en un cifrado de archivos.",
        "metrics": [
          { "label": "Llamadas a AES", "value": "65,536" },
          { "label": "Salida", "value": "1,048,576 bytes" }
        ],
        "flows": [ "P2", "P3", "P65,536", null, null, null ]
      }
    ],
    "quiz": [
      {
        "q": "Pasas de AES-128 a AES-256. ¿Qué cambia?",
        "options": [
          "El bloque crece a 32 bytes",
          "La clave crece a 256 bits y las rondas pasan de 10 a 14",
          "El texto cifrado mide el doble",
          "Nada: los nombres son marketing"
        ],
        "why": "AES siempre usa bloques de 16 bytes. El número del nombre es el tamaño de la clave, que también fija el número de rondas: 10, 12 o 14."
      },
      {
        "q": "¿Cuántos bloques AES de 16 bytes tiene un mensaje de 64 KB (65,536 bytes)?",
        "options": [
          "4,096",
          "65,536",
          "1,024",
          "16"
        ],
        "why": "Divide el tamaño por el tamaño de bloque: 65,536 ÷ 16 = 4,096 bloques."
      }
    ]
  },
  "ecb-leaks": {
    "title": "ECB filtra patrones",
    "summary": "Un pequeño ícono de carita cifrado bloque por bloque en modo ECB sigue mostrando su sonrisa; CTR lo convierte en ruido.",
    "nodes": {
      "l00": { "label": "00" }, "e00": { "label": "c4" }, "t00": { "label": "9b" },
      "l01": { "label": "FF" }, "e01": { "label": "7e" }, "t01": { "label": "41" },
      "l02": { "label": "00" }, "e02": { "label": "c4" }, "t02": { "label": "e7" },
      "l03": { "label": "FF" }, "e03": { "label": "7e" }, "t03": { "label": "0d" },
      "l04": { "label": "00" }, "e04": { "label": "c4" }, "t04": { "label": "5a" },
      "l10": { "label": "00" }, "e10": { "label": "c4" }, "t10": { "label": "c3" },
      "l11": { "label": "FF" }, "e11": { "label": "7e" }, "t11": { "label": "28" },
      "l12": { "label": "00" }, "e12": { "label": "c4" }, "t12": { "label": "f6" },
      "l13": { "label": "FF" }, "e13": { "label": "7e" }, "t13": { "label": "73" },
      "l14": { "label": "00" }, "e14": { "label": "c4" }, "t14": { "label": "b0" },
      "l20": { "label": "00" }, "e20": { "label": "c4" }, "t20": { "label": "1e" },
      "l21": { "label": "00" }, "e21": { "label": "c4" }, "t21": { "label": "8c" },
      "l22": { "label": "00" }, "e22": { "label": "c4" }, "t22": { "label": "64" },
      "l23": { "label": "00" }, "e23": { "label": "c4" }, "t23": { "label": "d9" },
      "l24": { "label": "00" }, "e24": { "label": "c4" }, "t24": { "label": "37" },
      "l30": { "label": "FF" }, "e30": { "label": "7e" }, "t30": { "label": "a2" },
      "l31": { "label": "00" }, "e31": { "label": "c4" }, "t31": { "label": "5f" },
      "l32": { "label": "00" }, "e32": { "label": "c4" }, "t32": { "label": "06" },
      "l33": { "label": "00" }, "e33": { "label": "c4" }, "t33": { "label": "eb" },
      "l34": { "label": "FF" }, "e34": { "label": "7e" }, "t34": { "label": "91" },
      "l40": { "label": "00" }, "e40": { "label": "c4" }, "t40": { "label": "4c" },
      "l41": { "label": "FF" }, "e41": { "label": "7e" }, "t41": { "label": "b8" },
      "l42": { "label": "FF" }, "e42": { "label": "7e" }, "t42": { "label": "2d" },
      "l43": { "label": "FF" }, "e43": { "label": "7e" }, "t43": { "label": "70" },
      "l44": { "label": "00" }, "e44": { "label": "c4" }, "t44": { "label": "f3" },
      "enc": { "label": "AES", "sub": "modo ECB" }
    },
    "edges": {},
    "groups": {
      "gl": "Texto plano: 25 bloques",
      "ge": "Texto cifrado ECB",
      "gt": "Texto cifrado CTR"
    },
    "steps": [
      {
        "title": "Un ícono hecho de bloques",
        "text": [
          "Aquí hay un ícono diminuto de 5×5. Cada celda representa un bloque de 16 bytes: los bloques de fondo son todos bytes <code>00</code>, los de tinta todos <code>FF</code>.",
          "Así que la imagen tiene solo dos bloques distintos. Esa <b>repetición</b> es normal en archivos reales."
        ],
        "metrics": [
          { "label": "Bloques", "value": "25" },
          { "label": "Bloques distintos", "value": "2" }
        ]
      },
      {
        "title": "ECB: cada bloque por su cuenta",
        "text": [
          "El modo más simple, <b>ECB</b> (electronic codebook), cifra cada bloque por separado con la misma clave.",
          "Cada bloque <code>00</code> se vuelve <code>c4…</code> y cada bloque <code>FF</code> se vuelve <code>7e…</code>. Misma entrada, misma salida, siempre."
        ],
        "flows": [ "00…", "c4…" ]
      },
      {
        "title": "La sonrisa sobrevive al cifrado",
        "text": [
          "Nadie puede leer <code>7e…</code> sin la clave. Pero cualquiera ve dónde están los bloques iguales, y el contorno es la <b>fuga</b>.",
          "Lo mismo pasa con registros repetidos en una base de datos o con encabezados fijos en un archivo."
        ],
        "takeaway": "ECB oculta los bytes pero no qué bloques son iguales.",
        "metrics": [
          { "label": "Bloques cifrados distintos", "value": "2" },
          { "label": "Sonrisa visible", "value": "sí" }
        ]
      },
      {
        "title": "CTR: cada posición recibe su propio valor",
        "text": [
          "En modo <b>CTR</b> cada bloque se mezcla con un valor de contador distinto antes de volverse texto cifrado (CBC, en cambio, encadena el bloque anterior).",
          "Los 16 bloques de fondo iguales ahora se vuelven 16 textos cifrados sin relación. La sonrisa desapareció."
        ],
        "subs": { "enc": "modo CTR" },
        "metrics": [
          { "label": "Bloques cifrados distintos", "value": "25" },
          { "label": "Sonrisa visible", "value": "no" }
        ],
        "flows": [ "00…", "1e…" ]
      },
      {
        "title": "Regla: nunca uses ECB",
        "text": [
          "Las librerías todavía ofrecen ECB, a menudo como valor por defecto cuando no se indica un modo. Elige un <b>modo autenticado</b> como AES-GCM, que se basa en CTR."
        ],
        "takeaway": "Bloques de texto plano iguales no deben dar bloques cifrados iguales.",
        "metrics": [
          { "label": "ECB", "value": "evitar" },
          { "label": "GCM", "value": "usar" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una tabla guarda el país de cada cliente, cifrado con AES-ECB bajo una sola clave. ¿Qué puede aprender un atacante con la tabla?",
        "options": [
          "Nada: AES es seguro",
          "Qué clientes comparten país, y cuántos hay por país",
          "La clave de cifrado",
          "Solo el número de filas"
        ],
        "why": "ECB convierte bloques de texto plano iguales en bloques cifrados iguales, así que los países iguales aparecen como textos cifrados iguales y se pueden contar."
      },
      {
        "q": "¿Por qué el modo CTR oculta la sonrisa?",
        "options": [
          "Usa una clave más larga",
          "Primero comprime la imagen",
          "Cada posición de bloque recibe un contador distinto, así que los bloques iguales se cifran distinto",
          "Se salta los bloques de fondo"
        ],
        "why": "El contador hace única cada posición. Los bloques de texto plano iguales en posiciones distintas ya no producen texto cifrado igual."
      }
    ]
  },
  "ctr-mode": {
    "title": "Modo CTR: un keystream",
    "summary": "CTR cifra un contador para crear un keystream y lo combina con XOR con los datos, así un reproductor puede saltar al minuto 40 de una película cifrada sin tocar los primeros 40 minutos.",
    "nodes": {
      "ctr": { "label": "Bloque contador", "sub": "nonce ‖ 0" },
      "aes": { "label": "AES", "sub": "misma clave" },
      "ks": { "label": "Keystream", "sub": "bloque 0 · 16 bytes" },
      "pt": { "label": "Datos de la película", "sub": "bloque de texto plano 0" },
      "xor": { "label": "XOR", "sub": "bit a bit" },
      "ct": { "label": "Texto cifrado", "sub": "bloque 0" },
      "player": { "label": "Reproductor", "sub": "salta a 40:00" }
    },
    "edges": {
      "pl-c": "salta"
    },
    "steps": [
      {
        "title": "Cifra un contador, no la película",
        "text": [
          "Un servicio de streaming guarda una película de 90 minutos, 1.35 GB, cifrada con AES. En <b>modo CTR</b> AES nunca ve la película.",
          "En su lugar cifra un bloque contador: un nonce único para esta película, seguido de un número de bloque que empieza en 0."
        ],
        "metrics": [ { "label": "Película", "value": "90 min · 1.35 GB" } ],
        "flows": [ "nonce ‖ 0" ]
      },
      {
        "title": "La salida es un keystream",
        "text": [
          "AES convierte el bloque contador en 16 bytes de apariencia aleatoria. Nadie sin la clave puede predecirlos.",
          "Esos bytes son el <b>keystream</b>: un one-time pad hecho a pedido."
        ],
        "flows": [ "nonce ‖ 0", "keystream" ],
        "callout": "7f 0c 9e 31 … (16 bytes)"
      },
      {
        "title": "Haz XOR del keystream con los datos",
        "text": [
          "Texto cifrado = bloque de la película <b>XOR</b> keystream. XOR invierte cada bit de datos donde el keystream tiene un 1.",
          "Descifrar es la misma operación: XOR del texto cifrado con el mismo keystream y la película vuelve."
        ],
        "takeaway": "CTR convierte un cifrado de bloque en un cifrado de flujo.",
        "flows": [ "keystream", "bytes de película", "texto cifrado" ],
        "callout": "datos 0110 ⊕ keystream 1100 = 1010"
      },
      {
        "title": "Los bloques no se esperan entre sí",
        "text": [
          "El bloque 1 usa el contador 1, el bloque 2 el contador 2, y así. Ningún bloque depende de otro, así que ocho núcleos de CPU pueden generar keystream a la vez.",
          "CTR es <b>paralelo</b>, y los datos no necesitan padding."
        ],
        "subs": {
          "ctr": "nonce ‖ 0, 1, 2, …",
          "ks": "bloques 0, 1, 2, …"
        },
        "metrics": [
          { "label": "Bloques de la película", "value": "84,375,000" },
          { "label": "Orden necesario", "value": "ninguno" }
        ],
        "flows": [ "1, 2, 3…", null ]
      },
      {
        "title": "Salta directo al minuto 40",
        "text": [
          "El espectador salta a 40:00. A 15 MB por minuto eso es el byte 600,000,000, o sea el bloque 37,500,000.",
          "El reproductor pone el contador en 37,500,000 y descifra desde ahí. Los primeros 40 minutos nunca se tocan. CTR permite <b>saltar</b>."
        ],
        "takeaway": "Se puede llegar a cualquier bloque directamente: solo calcula su contador. El nonce nunca debe repetirse, como muestra la próxima lección.",
        "subs": {
          "ctr": "nonce ‖ 37,500,000",
          "ks": "bloque 37,500,000",
          "pt": "bloque cifrado 37,500,000",
          "xor": "da la película en 40:00"
        },
        "metrics": [
          { "label": "Bloques saltados", "value": "37,500,000" },
          { "label": "Descifrado antes", "value": "0 bytes" }
        ],
        "flows": [ "40:00", "nonce ‖ 37,500,000", null, null, null ]
      }
    ],
    "quiz": [
      {
        "q": "En modo CTR, ¿qué pasa realmente por el cifrado de bloque AES?",
        "options": [
          "Los bloques de texto plano",
          "El texto cifrado del bloque anterior",
          "Bloques nonce ‖ contador",
          "La clave misma"
        ],
        "why": "CTR cifra bloques contador para crear keystream; los datos solo se encuentran con la salida de AES a través del XOR."
      },
      {
        "q": "Un log cifrado de 1.6 GB usa CTR. Necesitas los bytes 800,000,000 a 800,000,015. ¿Qué bloque descifras?",
        "options": [
          "El bloque 50,000,000, directamente",
          "Todos los bloques de 0 a 50,000,000",
          "El bloque 800,000,000",
          "Debes descifrar todo el archivo"
        ],
        "why": "800,000,000 ÷ 16 = 50,000,000. Pon el contador ahí y genera un bloque de keystream; CTR no necesita nada anterior."
      }
    ]
  },
  "nonce-reuse": {
    "title": "Nunca reutilices un nonce",
    "summary": "Una app de chat envía dos mensajes con la misma clave y el mismo nonce; hacer XOR de los textos cifrados cancela el keystream, y adivinar un mensaje revela el otro.",
    "nodes": {
      "p1": { "label": "Mensaje 1", "sub": "\"¡Hola, Ben!\"" },
      "ks": { "label": "Keystream K", "sub": "AES-CTR(clave, nonce 7)" },
      "p2": { "label": "Mensaje 2", "sub": "\"PIN es 4417\"" },
      "c1": { "label": "Texto cifrado 1", "sub": "C1 = P1 ⊕ K" },
      "eve": { "label": "Eve", "sub": "graba el tráfico", "tag": "atacante" },
      "c2": { "label": "Texto cifrado 2", "sub": "C2 = P2 ⊕ K" },
      "res": { "label": "C1 ⊕ C2", "sub": "= P1 ⊕ P2 (K se cancela)" }
    },
    "edges": {
      "p1-c1": "⊕ K",
      "p2-c2": "⊕ K"
    },
    "steps": [
      {
        "title": "Sale el mensaje 1",
        "text": [
          "Una app de chat cifra con AES-CTR. El mensaje 1, \"¡Hola, Ben!\", se combina con XOR con el keystream K hecho con la clave y el <b>nonce</b> 7.",
          "Un nonce es un \"número usado una vez\". Aquí un bug lo reinicia a 7 cada vez que la app se reinicia."
        ],
        "metrics": [ { "label": "Nonce", "value": "7" } ],
        "flows": [ "K", "P1" ]
      },
      {
        "title": "La app se reinicia; el mismo nonce otra vez",
        "text": [
          "El mensaje 2, \"PIN es 4417\", se cifra con la misma clave y el nonce 7. Las mismas entradas a AES, así que el <b>mismo keystream</b> K.",
          "Cada texto cifrado por separado sigue siendo ilegible."
        ],
        "metrics": [ { "label": "Nonce", "value": "7 (otra vez)" } ],
        "flows": [ "mismo K", "P2" ]
      },
      {
        "title": "Eve graba ambos textos cifrados",
        "text": [
          "Eve está en la red y guarda C1 y C2. No tiene la clave, y cada uno parece bytes aleatorios.",
          "Pero nota el mismo nonce en los encabezados de ambos paquetes: una <b>reutilización de nonce</b>."
        ],
        "subs": { "eve": "tiene C1, C2, nonce 7 dos veces" },
        "flows": [ "C1", "C2" ]
      },
      {
        "title": "XOR de los dos, y la clave desaparece",
        "text": [
          "Eve hace XOR de C1 con C2. Como K ⊕ K = 0, el keystream se cancela por completo.",
          "Lo que queda es <b>P1 ⊕ P2</b>: los dos textos planos mezclados, sin ninguna clave de por medio."
        ],
        "takeaway": "Reutilizar un keystream elimina el cifrado entre los dos mensajes.",
        "flows": [ "C1 ⊕ C2" ],
        "callout": "(P1⊕K) ⊕ (P2⊕K) = P1 ⊕ P2"
      },
      {
        "title": "Adivinar uno abre el otro",
        "text": [
          "El mensaje 1 es el saludo estándar de la app, así que Eve adivina \"¡Hola, Ben!\". Lo combina con XOR con P1 ⊕ P2 y sale P2: \"PIN es 4417\".",
          "Es un ataque de <b>texto plano conocido</b>; incluso adivinanzas parciales revelan las partes que coinciden."
        ],
        "subs": { "res": "⊕ \"¡Hola, Ben!\" = \"PIN es 4417\"" },
        "metrics": [
          { "label": "Clave recuperada", "value": "no" },
          { "label": "Mensaje 2 leído", "value": "sí" }
        ]
      },
      {
        "title": "La solución: un nonce nuevo en cada mensaje",
        "text": [
          "Usa un <b>nonce único</b> por mensaje bajo una misma clave: un contador que se guarda entre reinicios, o uno aleatorio. El nonce de AES-GCM es de 96 bits; con nonces aleatorios, detente tras 2<sup>32</sup> mensajes por clave.",
          "XChaCha20, una variante de ChaCha20 (paso 7), tiene un nonce de 192 bits, así que los aleatorios son seguros."
        ],
        "takeaway": "Misma clave + mismo nonce = mismo keystream. Nunca dejes que el par se repita.",
        "subs": {
          "ks": "nonce 7, luego 8, 9, …",
          "c1": "C1 = P1 ⊕ K7",
          "c2": "C2 = P2 ⊕ K8"
        },
        "metrics": [
          { "label": "Nonce de GCM", "value": "96 bits" },
          { "label": "Límite nonce aleatorio", "value": "2³² msgs/clave" }
        ],
        "flows": [ "K7", "K8" ]
      }
    ],
    "quiz": [
      {
        "q": "Dos archivos se cifraron con AES-CTR bajo la misma clave y el mismo nonce. Conoces el archivo A. ¿Qué puedes aprender del archivo B?",
        "options": [
          "Nada sin la clave",
          "Solo su longitud",
          "Todo B, hasta donde llegue A",
          "La clave misma"
        ],
        "why": "C_A ⊕ C_B = A ⊕ B. Aplica XOR con el A conocido y obtienes B en cada byte donde exista A. La clave sigue oculta, pero ya no hace falta."
      },
      {
        "q": "¿Qué esquema de nonce es seguro para AES-GCM bajo una sola clave?",
        "options": [
          "Un contador guardado en disco para que sobreviva a los reinicios",
          "La hora actual en segundos",
          "Siempre 0, ya que la clave es secreta",
          "La longitud del mensaje"
        ],
        "why": "El nonce solo tiene que ser único por clave. Un contador persistente lo garantiza; las marcas de tiempo se repiten dentro de un segundo y las constantes se repiten siempre."
      }
    ]
  }
});
