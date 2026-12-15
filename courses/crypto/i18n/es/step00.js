// Español: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "crypto-promises": {
    "title": "Candado, huella, sello",
    "summary": "Ana le envía a Ben una factura de $500 por el Wi-Fi de un café. Eve la lee, Mallory la edita, y cada herramienta cripto frena un ataque distinto.",
    "nodes": {
      "ana": { "label": "Ana", "sub": "factura: $500" },
      "wifi": { "label": "Wi-Fi del café", "sub": "cualquiera cerca", "tag": "red" },
      "ben": { "label": "Ben", "sub": "paga facturas" },
      "eve": { "label": "Eve", "sub": "lee el tráfico", "tag": "atacante" },
      "mal": { "label": "Mallory", "sub": "edita el tráfico", "tag": "atacante" },
      "tools": { "label": "Herramientas", "sub": "(vacío)" }
    },
    "edges": {
      "a-w": "factura",
      "w-b": "factura",
      "w-e": "copia",
      "m-w": "edita"
    },
    "steps": [
      {
        "title": "Una factura cruza una red abierta",
        "text": [
          "Ana le envía a Ben una factura: paga $500 a su cuenta bancaria. Viaja por el Wi-Fi de un café, donde cualquiera cerca puede ver o cambiar los paquetes.",
          "La criptografía hace unas pocas <b>promesas</b> separadas. Veamos qué ataque frena cada una."
        ],
        "metrics": [ { "label": "Factura", "value": "$500" } ],
        "flows": [ "$500", "$500" ]
      },
      {
        "title": "Eve lee todo",
        "text": [
          "Eve solo escucha. Copia la factura y ahora conoce la cuenta bancaria de Ana y quiénes son sus clientes.",
          "La promesa rota es la <b>confidencialidad</b>: solo Ana y Ben deberían poder leerla."
        ],
        "metrics": [ { "label": "Confidencialidad", "value": "rota" } ],
        "flows": [ "$500", "copia" ],
        "callout": "Paga $500 al IBAN DE89 3704…"
      },
      {
        "title": "Mallory cambia el monto",
        "text": [
          "Mallory es peor: se pone en el medio y reescribe $500 como $5,000, con su propio número de cuenta.",
          "Ben no lo nota. La promesa rota es la <b>integridad</b>: que el mensaje llegue tal como se envió."
        ],
        "metrics": [
          { "label": "Integridad", "value": "rota" },
          { "label": "Ben paga", "value": "$5,000" }
        ],
        "flows": [ "$500", "edita", "$5,000" ]
      },
      {
        "title": "El candado: cifrado",
        "text": [
          "Ana y Ben comparten una clave secreta. Ana revuelve la factura con ella: <b>cifrado</b>. Ahora Eve copia solo ruido.",
          "Cuidado: un candado oculta el contenido, pero por sí solo no prueba que nadie lo alteró."
        ],
        "subs": {
          "ana": "cifra con la clave",
          "eve": "solo ve ruido",
          "tools": "candado: secreto"
        },
        "metrics": [ { "label": "Confidencialidad", "value": "a salvo" } ],
        "flows": [ "9f3a…", "9f3a…" ],
        "callout": "9f3a 1c77 e0b2 … (ruido)"
      },
      {
        "title": "La huella: un hash",
        "text": [
          "Ana adjunta un <b>hash</b> de la factura, una huella corta. Cualquier cambio en la factura la cambia.",
          "Pero cualquiera puede calcular un hash. Mallory edita el monto, calcula una huella nueva, y la verificación de Ben igual pasa."
        ],
        "subs": { "tools": "candado: secreto · hash: cambios" },
        "metrics": [
          { "label": "Cambio accidental", "value": "detectado" },
          { "label": "Mallory", "value": "no frenada" }
        ],
        "flows": [ "$5,000 + hash nuevo", "verificación OK" ]
      },
      {
        "title": "El sello: un MAC o una firma",
        "text": [
          "Un sello es una huella que solo quien tiene la clave puede hacer. Un <b>MAC</b> mezcla la clave compartida en el tag; una firma digital usa la clave privada de Ana.",
          "Mallory no puede recalcular el sello para $5,000, así que Ben rechaza la edición."
        ],
        "takeaway": "Solo un sello con clave frena a un atacante que puede editar y recalcular.",
        "subs": {
          "ben": "rechaza sello malo",
          "mal": "edición rechazada",
          "tools": "candado: secreto · hash: cambios · sello: emisor"
        },
        "metrics": [
          { "label": "Integridad", "value": "a salvo" },
          { "label": "Autenticidad", "value": "a salvo" }
        ],
        "flows": [ "$5,000, sello viejo", "sello falla" ]
      },
      {
        "title": "Cada herramienta cumple una promesa",
        "text": [
          "Los sistemas reales como HTTPS combinan las tres: cifrar para el secreto, sellar para la integridad y el origen.",
          "Cuando elijas una herramienta, pregunta primero <b>qué promesa</b> necesitas. La mayoría de los bugs cripto vienen de usar un candado donde hacía falta un sello, o al revés."
        ],
        "takeaway": "El candado oculta, la huella detecta cambios, el sello prueba quién lo envió.",
        "subs": { "ben": "paga $500" },
        "metrics": [
          { "label": "Secreto", "value": "candado" },
          { "label": "Integridad", "value": "sello" },
          { "label": "Origen", "value": "sello" }
        ],
        "flows": [ "cifrado + sellado", "$500" ]
      }
    ],
    "quiz": [
      {
        "q": "Una empresa cifra sus backups pero nunca agrega un MAC ni una firma. ¿Qué ataque NO se previene?",
        "options": [
          "Que alguien lea los archivos de backup",
          "Que alguien modifique en silencio los archivos de backup",
          "Que alguien adivine el contenido a partir del texto cifrado"
        ],
        "why": "El cifrado da secreto. Detectar cambios requiere protección de integridad: un MAC, una firma o un cifrado autenticado."
      },
      {
        "q": "Una página de descarga muestra un hash SHA-256 junto al archivo, ambos servidos desde el mismo servidor hackeado. ¿Qué prueba el hash?",
        "options": [
          "Que el archivo es el original",
          "Nada útil: el atacante puede reemplazar ambos",
          "Que el servidor es auténtico"
        ],
        "why": "Un hash no tiene clave, así que quien puede cambiar el archivo también puede publicar un hash que coincida. Probar el origen requiere un sello: un MAC o una firma."
      }
    ]
  },
  "kerckhoffs": {
    "title": "Clave secreta, diseño público",
    "summary": "Un atacante tiene la especificación completa de AES y el texto cifrado; solo le falta la clave de 128 bits, y probar todas las claves tomaría unos 10¹⁹ años.",
    "nodes": {
      "design": { "label": "Diseño de AES", "sub": "publicado, revisado", "tag": "público" },
      "key": { "label": "Clave secreta", "sub": "128 bits aleatorios", "tag": "secreto" },
      "enc": { "label": "Cifrar", "sub": "AES-128", "tag": "cifrado" },
      "ct": { "label": "Texto cifrado", "sub": "enviado a la vista" },
      "atk": { "label": "Atacante", "sub": "sabe AES, no la clave", "tag": "atacante" },
      "rig": { "label": "Equipo de cracking", "sub": "10¹² claves / segundo", "tag": "atacante" }
    },
    "edges": {
      "d-e": "algoritmo",
      "k-e": "clave",
      "e-c": "texto cifrado",
      "d-a": "lee la spec",
      "r-c": "prueba una clave"
    },
    "steps": [
      {
        "title": "Dos entradas: el diseño y la clave",
        "text": [
          "Un cifrado como AES tiene dos partes: el algoritmo, que es público, y una clave, que solo tú conoces.",
          "<b>Principio de Kerckhoffs</b>: un sistema debe seguir seguro aunque todo, salvo la clave, sea público."
        ],
        "metrics": [
          { "label": "Público", "value": "algoritmo" },
          { "label": "Secreto", "value": "solo la clave" }
        ],
        "flows": [ "AES", "clave", "9f3a…" ]
      },
      {
        "title": "Asume que el atacante conoce el diseño",
        "text": [
          "El atacante lee la spec de AES, descarga código open source y captura el texto cifrado. No pasa nada.",
          "Ocultar el algoritmo en su lugar, <b>seguridad por oscuridad</b>, falla cuando alguien le hace ingeniería inversa, y un diseño secreto nunca recibe revisión pública."
        ],
        "flows": [ "spec" ],
        "callout": "Tengo la spec, el código y el texto cifrado. Sin clave."
      },
      {
        "title": "Lo único que queda: adivinar la clave",
        "text": [
          "Sin una falla en AES, el único ataque es la <b>fuerza bruta</b>: probar claves una por una hasta que el texto cifrado se descifre en algo con sentido.",
          "Este equipo prueba un billón (10¹²) de claves por segundo."
        ],
        "metrics": [
          { "label": "Claves posibles", "value": "2¹²⁸ ≈ 3.4×10³⁸" },
          { "label": "Velocidad", "value": "10¹² / s" }
        ],
        "flows": [ "clave #1", "clave #2", "clave #3" ]
      },
      {
        "title": "10¹⁹ años",
        "text": [
          "3.4×10³⁸ claves a 10¹² por segundo son unos 3.4×10²⁶ segundos: más o menos <b>10¹⁹ años</b> para probarlas todas.",
          "El universo tiene unos 1.4×10¹⁰ años. Mil millones de estos equipos aún necesitan diez mil millones de años."
        ],
        "takeaway": "Una clave de 128 bits no se puede romper por fuerza bruta. Los atacantes buscan otras debilidades.",
        "metrics": [
          { "label": "Probar todas", "value": "≈ 10¹⁹ años" },
          { "label": "Edad del universo", "value": "1.4×10¹⁰ años" }
        ],
        "flows": [ "sigue adivinando" ]
      },
      {
        "title": "Una clave de 40 bits cae en un segundo",
        "text": [
          "En los años 90, las reglas de exportación de EE. UU. limitaban algunos productos a claves de 40 bits, la llamada cripto <b>de exportación</b>.",
          "2⁴⁰ son unas 1.1×10¹² claves: este mismo equipo las prueba todas en más o menos un segundo."
        ],
        "subs": { "key": "40 bits (exportación)" },
        "metrics": [
          { "label": "Claves posibles", "value": "2⁴⁰ ≈ 1.1×10¹²" },
          { "label": "Probar todas", "value": "≈ 1 segundo" }
        ],
        "flows": [ "la encontré" ]
      },
      {
        "title": "Cada bit duplica el trabajo",
        "text": [
          "Pasar de 40 a 128 bits no hace el ataque 3 veces más difícil: lo hace 2⁸⁸ veces más difícil, porque cada bit extra <b>duplica</b> las claves.",
          "Así que mantén el diseño público, la clave secreta y la clave larga."
        ],
        "takeaway": "Algoritmo público, clave secreta, clave larga.",
        "subs": { "key": "128 bits aleatorios" },
        "metrics": [ { "label": "40 → 128 bits", "value": "2⁸⁸ × más trabajo" } ],
        "flows": [ "clave de 128 bits", "9f3a…" ]
      }
    ],
    "quiz": [
      {
        "q": "DES usa claves de 56 bits. A 10¹² claves por segundo, ¿cuánto tarda más o menos probarlas todas?",
        "options": [
          "Unas 20 horas",
          "Unos 2,000 años",
          "Unos 10¹⁹ años",
          "Más o menos un segundo"
        ],
        "why": "2⁵⁶ ≈ 7.2×10¹⁶ claves ÷ 10¹² por segundo ≈ 72,000 segundos, unas 20 horas. Por eso se retiró DES."
      },
      {
        "q": "Un proveedor dice: \"Nuestro cifrado es propietario y secreto, así que es más seguro que AES.\" ¿Cuál es la mejor respuesta?",
        "options": [
          "De acuerdo: los atacantes no pueden atacar lo que no ven",
          "Un diseño secreto se filtra tarde o temprano y nunca tuvo revisión pública; solo la clave debe ser secreta",
          "Solo si su clave es de más de 128 bits"
        ],
        "why": "Principio de Kerckhoffs: asume que el atacante conoce el algoritmo. Se confía en los cifrados públicos y bien estudiados justamente porque muchos expertos no lograron romperlos."
      }
    ]
  }
});
