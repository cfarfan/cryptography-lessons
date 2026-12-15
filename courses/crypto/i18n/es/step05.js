// Español: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "dh-paint": {
    "title": "Diffie–Hellman con pintura",
    "summary": "Ana y Ben acuerdan un color secreto por el Wi-Fi de un café mientras Eve ve cada lata de pintura que se envían: mezclar es fácil, separar no.",
    "nodes": {
      "ana": { "label": "Ana", "sub": "laptop en el café" },
      "wifi": { "label": "Wi-Fi del café", "sub": "todos pueden escuchar", "tag": "red" },
      "ben": { "label": "Ben", "sub": "laptop en el café" },
      "base": { "label": "Base pública", "sub": "amarillo · todos lo saben" },
      "eve": { "label": "Eve", "sub": "copia cada mezcla", "tag": "atacante" }
    },
    "edges": {
      "w-e": "copia"
    },
    "steps": [
      {
        "title": "Dos desconocidos, una red abierta",
        "text": [
          "Ana y Ben quieren cifrar su chat, así que necesitan la misma clave secreta. Nunca se vieron, y todo lo que envían cruza el Wi-Fi del café.",
          "¿Pueden dos personas acordar un secreto mientras todos escuchan? Eso es el <b>intercambio de claves</b>."
        ],
        "metrics": [
          { "label": "Secreto compartido", "value": "aún ninguno" },
          { "label": "Canal privado", "value": "ninguno" }
        ]
      },
      {
        "title": "Empieza con un color público",
        "text": [
          "Piensa en los secretos como pintura. Ambos acuerdan, en público, un <b>color base</b>: amarillo.",
          "Todavía no hay nada oculto. Cualquiera en el café puede conocer la base."
        ],
        "flows": [ "amarillo", "amarillo" ]
      },
      {
        "title": "Cada uno mezcla un color privado",
        "text": [
          "Ana agrega un <b>color privado</b>, rojo, que nunca envía. Ben agrega azul. Ana ahora tiene naranja; Ben, verde.",
          "Mezclar toma un segundo. Separar una mezcla en sus colores es prácticamente imposible."
        ],
        "takeaway": "Fácil en un sentido, difícil de deshacer: esa asimetría es todo el truco.",
        "subs": {
          "ana": "rojo secreto · mezcla naranja",
          "ben": "azul secreto · mezcla verde"
        }
      },
      {
        "title": "Intercambian las mezclas en público",
        "text": [
          "Envían sus mezclas por el Wi-Fi. Eve copia ambas: ahora tiene amarillo, naranja y verde.",
          "No pasa nada. Los <b>valores públicos</b> están hechos para verse."
        ],
        "subs": { "eve": "tiene amarillo, naranja, verde" },
        "flows": [ "naranja", "naranja", "verde", "verde", "copia" ]
      },
      {
        "title": "Agrega tu secreto una vez más",
        "text": [
          "Ana vierte su rojo en el verde de Ben. Ben vierte su azul en el naranja de Ana.",
          "Ahora ambas latas tienen amarillo + rojo + azul: el mismo marrón. Ese marrón es su <b>secreto compartido</b>."
        ],
        "takeaway": "Los mismos tres colores, en otro orden, dan el mismo resultado.",
        "subs": {
          "ana": "verde + rojo = marrón",
          "ben": "naranja + azul = marrón"
        },
        "metrics": [ { "label": "Secreto compartido", "value": "marrón" } ]
      },
      {
        "title": "Eve tiene todas las latas menos la correcta",
        "text": [
          "Eve podría mezclar naranja y verde, pero eso lleva dos amarillos: el tono equivocado. Para obtener marrón debe sacar el rojo o el azul de una mezcla, y no puede.",
          "En el Diffie–Hellman real, la pintura son números y separar es un <b>problema matemático difícil</b>."
        ],
        "takeaway": "Diffie–Hellman: publica mezclas, guarda los ingredientes, ambos llegan a un mismo secreto.",
        "subs": { "eve": "naranja + verde = otro tono" },
        "metrics": [
          { "label": "Secreto compartido", "value": "marrón" },
          { "label": "Eve", "value": "atascada" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "En la versión con pintura, ¿qué cosa Ana nunca debe enviar por el Wi-Fi?",
        "options": [
          "El amarillo base",
          "Su mezcla naranja",
          "Su rojo privado",
          "La mezcla verde de Ben"
        ],
        "why": "La base y las mezclas son públicas por diseño. Solo el ingrediente privado se queda en casa; es lo que Eve necesitaría."
      },
      {
        "q": "¿Por qué Eve no puede simplemente mezclar las dos mezclas públicas para obtener el secreto?",
        "options": [
          "El resultado contiene la base dos veces, así que es el valor equivocado",
          "Mezclar es demasiado lento para ella",
          "El Wi-Fi cifra las mezclas",
          "No conoce la base"
        ],
        "why": "naranja + verde = amarillo + amarillo + rojo + azul. El secreto necesita exactamente una base, así que tendría que separar, que es la dirección difícil."
      }
    ]
  },
  "dh-numbers": {
    "title": "Diffie–Hellman con números",
    "summary": "La pintura se vuelve potencias modulares: con números de juguete p = 23 y g = 5, Ana y Ben llegan al secreto 2, y Eve se enfrenta a un logaritmo discreto.",
    "nodes": {
      "params": { "label": "Parámetros públicos", "sub": "p = 23 (primo) · g = 5" },
      "ana": { "label": "Ana", "sub": "privado a = 6" },
      "ben": { "label": "Ben", "sub": "privado b = 15" },
      "eve": { "label": "Eve", "sub": "conoce p y g", "tag": "atacante" }
    },
    "edges": {
      "a-b": "A = 8",
      "b-a": "B = 19",
      "a-e": "escuchado",
      "b-e": "escuchado"
    },
    "steps": [
      {
        "title": "Números públicos, números privados",
        "text": [
          "La pintura se vuelve aritmética. Todos conocen un primo <code>p = 23</code> y una base <code>g = 5</code>. Son tamaños de juguete para que puedas verificar las cuentas.",
          "Ana elige un <b>exponente privado</b> <code>a = 6</code>; Ben elige <code>b = 15</code>. Ninguno se envía nunca."
        ],
        "metrics": [
          { "label": "p (juguete)", "value": "23" },
          { "label": "p real", "value": "2048+ bits" }
        ],
        "flows": [ "p, g", "p, g" ]
      },
      {
        "title": "Mezcla: eleva g a tu secreto",
        "text": [
          "Ana calcula <code>A = g^a mod p</code>: 5<sup>6</sup> = 15,625, y 15,625 mod 23 = 8. Ben obtiene <code>B = 5^15 mod 23 = 19</code>.",
          "<b>mod p</b> se queda solo con el resto, así que los números nunca pasan de p y el exponente queda oculto."
        ],
        "subs": {
          "ana": "a = 6 · A = 8",
          "ben": "b = 15 · B = 19"
        },
        "callout": [
          "5⁶ = 15,625 → mod 23 = 8",
          "5¹⁵ mod 23 = 19"
        ]
      },
      {
        "title": "Intercambian A y B a la vista",
        "text": [
          "Ana envía 8, Ben envía 19. Eve registra ambos. Son las <b>claves públicas</b> de este intercambio.",
          "Eve ahora conoce p, g, A y B: todo salvo a y b."
        ],
        "subs": { "eve": "sabe 23, 5, 8, 19" },
        "flows": [ null, null, "copia", "copia" ]
      },
      {
        "title": "Ambos llegan al mismo número",
        "text": [
          "Ana calcula <code>B^a = 19^6 mod 23 = 2</code>. Ben calcula <code>A^b = 8^15 mod 23 = 2</code>.",
          "Ambos son iguales a <code>g^(a·b) mod p</code>, solo que en otro orden. 2 es el <b>secreto compartido</b>; un hash de él se vuelve la clave AES."
        ],
        "takeaway": "(g^b)^a = (g^a)^b: el mismo secreto, calculado en cada lado.",
        "subs": {
          "ana": "19⁶ mod 23 = 2",
          "ben": "8¹⁵ mod 23 = 2"
        },
        "metrics": [
          { "label": "Secreto compartido", "value": "2" },
          { "label": "Enviado por la red", "value": "nunca" }
        ]
      },
      {
        "title": "Eve debe deshacer una potencia",
        "text": [
          "Para obtener el secreto, Eve necesita a: el número con <code>5^a mod 23 = 8</code>. Encontrarlo es el problema del <b>logaritmo discreto</b>.",
          "Con p = 23 simplemente prueba los 22 exponentes. Los números de juguete caen al instante."
        ],
        "subs": { "eve": "halla a: 5^a mod 23 = 8" },
        "metrics": [ { "label": "Intentos con p = 23", "value": "≤ 22" } ],
        "callout": "5, 2, 10, 4, 20, 8 ✓ → a = 6"
      },
      {
        "title": "Los tamaños reales lo hacen imposible",
        "text": [
          "El Diffie–Hellman real usa un primo de <b>2048 bits</b> o más: un número de 617 dígitos. Ni los mejores algoritmos conocidos pueden sacar ese logaritmo en un tiempo útil.",
          "Diffie–Hellman de curva elíptica (X25519) logra la misma seguridad con claves mucho más pequeñas."
        ],
        "takeaway": "Diffie–Hellman es seguro porque la exponenciación mod p es fácil y su inversa, el logaritmo discreto, no.",
        "subs": { "eve": "p tiene 617 dígitos: atascada" },
        "metrics": [
          { "label": "p (real)", "value": "2048 bits" },
          { "label": "Seguridad", "value": "≈ 112 bits" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Corrida de juguete: p = 23, g = 5, a de Ana = 2, b de Ben = 3. ¿Cuánto vale A, el valor que envía Ana?",
        "options": [
          "10",
          "2",
          "25",
          "8"
        ],
        "why": "A = g^a mod p = 5² mod 23 = 25 mod 23 = 2. Lo que se envía es el resto de dividir por p."
      },
      {
        "q": "Eve tiene p, g, A y B. ¿Qué problema debe resolver para obtener el secreto compartido?",
        "options": [
          "Factorizar p en primos",
          "Hallar a a partir de g^a mod p = A (logaritmo discreto)",
          "Revertir una función hash",
          "Adivinar directamente la clave AES"
        ],
        "why": "Conocer a (o b) le permite calcular el secreto. Recuperar un exponente a partir de g^a mod p es el problema del logaritmo discreto, inviable con 2048 bits."
      }
    ]
  },
  "mitm": {
    "title": "El man in the middle",
    "summary": "En un hotspot de hotel falso, Mallory hace un intercambio Diffie–Hellman con Ana y otro con Ben, y lee todo lo que pasa entre ellos, hasta que Ben firma su mitad.",
    "nodes": {
      "ana": { "label": "Ana", "sub": "envía A" },
      "mal": { "label": "Mallory", "sub": "controla el hotspot", "tag": "atacante" },
      "ben": { "label": "Ben", "sub": "envía B" },
      "cert": { "label": "Certificado de Ben", "sub": "avala su clave de firma" }
    },
    "edges": {
      "c-a": "verifica"
    },
    "steps": [
      {
        "title": "La mitad de Ana va al lugar equivocado",
        "text": [
          "Ana se conecta al Wi-Fi \"Hotel_Guest\". Es la laptop de Mallory. Ana empieza un Diffie–Hellman con Ben y envía su valor A.",
          "El Diffie–Hellman simple es <b>no autenticado</b>: nada en A o B dice quién lo envió."
        ],
        "metrics": [ { "label": "Prueba de quién envió A", "value": "ninguna" } ],
        "flows": [ "A" ]
      },
      {
        "title": "Mallory se hace pasar por Ana",
        "text": [
          "Mallory se queda con A y le envía a Ben su propio valor, M, como si viniera de Ana.",
          "Ben no tiene forma de distinguir M de un A real: ambos son solo números. Esta <b>sustitución</b> es el núcleo del ataque."
        ],
        "subs": { "ben": "cree que M es de Ana" },
        "flows": [ "M (como Ana)" ]
      },
      {
        "title": "Mallory se hace pasar por Ben",
        "text": [
          "Ben responde con B. Mallory se lo queda y le envía M a Ana como si fuera de Ben.",
          "Cada lado termina un <b>intercambio de apariencia normal</b>. No aparece ningún error."
        ],
        "subs": { "ana": "cree que M es de Ben" },
        "flows": [ "B", "M (como Ben)" ]
      },
      {
        "title": "Dos claves, una en el medio",
        "text": [
          "Ana comparte la clave K1 con Mallory; Ben comparte K2 con Mallory. Ana y Ben no comparten nada.",
          "Mallory tiene ambas claves: es el <b>man in the middle</b>."
        ],
        "takeaway": "La matemática funcionó perfecto. Solo que con la persona equivocada.",
        "subs": {
          "ana": "clave K1 (con Mallory)",
          "ben": "clave K2 (con Mallory)",
          "mal": "tiene K1 y K2"
        },
        "metrics": [
          { "label": "Claves creadas", "value": "2" },
          { "label": "Compartidas por Ana y Ben", "value": "0" }
        ]
      },
      {
        "title": "Descifra, lee, recifra, reenvía",
        "text": [
          "Ana envía un mensaje con K1. Mallory lo descifra, lo lee o lo edita, lo cifra de nuevo con K2 y lo pasa.",
          "Ambos lados ven un chat cifrado que funciona. Este <b>relay</b> silencioso puede durar horas."
        ],
        "flows": [ "mensaje K1", "mensaje K2" ],
        "callout": "\"El código de la puerta es 4417\": leído y reenviado"
      },
      {
        "title": "La solución: Ben firma su mitad",
        "text": [
          "Ben firma B con una clave privada de largo plazo, y su <b>certificado</b> le dice a Ana qué clave es realmente suya. Mallory no puede firmar M como Ben, así que Ana lo rechaza.",
          "Las firmas y los certificados llegan en los pasos 10 y 11."
        ],
        "takeaway": "El intercambio de claves da secreto; solo la autenticación te dice con quién lo compartes.",
        "subs": {
          "ana": "rechaza M: Ben no la firmó",
          "ben": "firma B"
        },
        "metrics": [ { "label": "Prueba de quién envió B", "value": "firma" } ],
        "flows": [ "clave de Ben", "M, firma inválida" ]
      }
    ],
    "quiz": [
      {
        "q": "Un intercambio Diffie–Hellman termina sin errores en ambos lados. ¿Qué prueba eso?",
        "options": [
          "Que nadie estaba escuchando",
          "Que cada lado comparte una clave con alguien, no necesariamente con el otro",
          "Que la clave compartida mide 2048 bits",
          "Que la conexión está autenticada"
        ],
        "why": "Un man in the middle produce dos intercambios perfectamente válidos. Sin firmas, el éxito no dice nada de quién está del otro lado."
      },
      {
        "q": "¿Qué cambio frena al man in the middle?",
        "options": [
          "Usar un primo p más grande",
          "Hacer el intercambio dos veces",
          "Hashear el secreto compartido antes de usarlo",
          "Firmar los valores DH con una clave que el otro lado pueda verificar"
        ],
        "why": "El ataque cambia los valores públicos. Una firma atada a una identidad conocida hace detectable un valor cambiado; números más grandes o más hashing no."
      }
    ]
  }
});
