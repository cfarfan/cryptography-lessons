// Español: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "certificates": {
    "title": "Certificados y la cadena de confianza",
    "summary": "Un navegador que abre bank.example revisa una cadena de certificados firmados hasta una raíz en la que ya confía, y un certificado falso rompe la cadena.",
    "nodes": {
      "browser": { "label": "Navegador", "sub": "abre bank.example" },
      "leaf": { "label": "bank.example", "sub": "nombre + clave pública", "tag": "cert. hoja" },
      "forged": { "label": "bank.example", "sub": "clave del atacante", "tag": "cert. falso" },
      "inter": { "label": "CA emisora", "sub": "firma certs de sitios", "tag": "intermedia" },
      "root": { "label": "CA raíz", "sub": "firma intermedias", "tag": "cert. raíz" },
      "store": { "label": "Trust store del SO", "sub": "~150 raíces incluidas" }
    },
    "edges": {
      "l-b": "del servidor",
      "l-i": "firmado por",
      "i-r": "firmado por",
      "r-s": "¿listada?",
      "f-s": "¿emisor?"
    },
    "steps": [
      {
        "title": "¿De quién es esta clave pública?",
        "text": [
          "Abres bank.example y el servidor envía una clave pública. En el Wi-Fi de un café, un atacante podría enviar la suya.",
          "Por eso la clave llega dentro de un <b>certificado</b>: el nombre, la clave pública y las fechas, firmados por una autoridad de certificación (CA)."
        ],
        "flows": [ "cert" ]
      },
      {
        "title": "Revisa la firma que lleva",
        "text": [
          "El certificado dice quién lo firmó: una <b>CA intermedia</b>. El servidor también envía el certificado de esa CA.",
          "El navegador verifica la firma de la hoja con la clave pública de la intermedia. Coincide."
        ],
        "flows": [ "verifica" ]
      },
      {
        "title": "Sube hasta una raíz en la que ya confías",
        "text": [
          "La intermedia, a su vez, la firmó una CA raíz. El navegador también verifica esa firma.",
          "El certificado raíz ya está en el trust store del SO, instalado con el sistema, no descargado de la red. Esa raíz es el <b>ancla de confianza</b>."
        ],
        "metrics": [
          { "label": "Cadena", "value": "3 certs" },
          { "label": "Raíces confiables", "value": "~150" }
        ],
        "flows": [ "verifica", "encontrada" ]
      },
      {
        "title": "Luego los detalles",
        "text": [
          "Una <b>cadena de confianza</b> válida no basta. El nombre debe coincidir con bank.example, la fecha de hoy debe estar dentro del período de validez, y el certificado no debe estar revocado.",
          "Todo pasa: el navegador usa esta clave pública para el handshake."
        ],
        "takeaway": "Cada certificado lo avala el de arriba, hasta una raíz que ya tienes.",
        "callout": "nombre OK · válido 90 días · no revocado"
      },
      {
        "title": "Un certificado falso falla",
        "text": [
          "Un atacante crea un certificado para bank.example con su propia clave y lo firma con su propia CA.",
          "Ese emisor no está en ningún trust store, así que la cadena nunca llega a una <b>raíz confiable</b>. El navegador se detiene con una advertencia a pantalla completa."
        ],
        "subs": { "browser": "conexión bloqueada" },
        "metrics": [ { "label": "Cadena hasta la raíz", "value": "ninguna" } ],
        "flows": [ "cert falso", "no encontrada" ],
        "callout": "La conexión no es privada"
      }
    ],
    "quiz": [
      {
        "q": "¿Por qué el servidor no puede simplemente enviar el certificado de la CA raíz, como hace con la intermedia?",
        "options": [
          "Es demasiado grande para enviarlo",
          "Cualquier cosa que envíe el servidor podría venir de un atacante; el ancla ya debe estar en tu dispositivo",
          "Las raíces son secretas",
          "Los navegadores no soportan tres certificados"
        ],
        "why": "La confianza tiene que empezar en algún lugar que el atacante no pueda tocar. El trust store viene con el SO o el navegador, así que la cadena termina en una clave que ya tienes."
      },
      {
        "q": "Abres bank.example y recibes un certificado válido y vigente para shop.example que llega hasta una raíz confiable. ¿Qué hace el navegador?",
        "options": [
          "Lo acepta: la cadena y las firmas son válidas",
          "Lo rechaza: el nombre del certificado debe coincidir con el sitio",
          "Lo acepta si ambos sitios usan la misma CA",
          "Le pide en línea a la CA raíz que lo avale"
        ],
        "why": "Un certificado real de otro sitio no prueba nada sobre este. El navegador revisa el nombre además de las firmas, las fechas y la revocación; si falla cualquiera, la conexión se corta."
      }
    ]
  },
  "tls13-handshake": {
    "title": "El handshake de TLS 1.3",
    "summary": "Un navegador abre shop.example: key shares en los dos primeros mensajes, un certificado y una firma, y el primer request sale tras un solo viaje de ida y vuelta.",
    "nodes": {
      "browser": { "label": "Navegador", "sub": "abre shop.example" },
      "server": { "label": "Servidor web", "sub": "shop.example" },
      "keys": { "label": "Mismo secreto", "sub": "X25519 → HKDF → claves", "tag": "ambos lados" },
      "cert": { "label": "Certificado", "sub": "shop.example, firmado por CA" }
    },
    "edges": {
      "c-s": "ClientHello",
      "s-c": "ServerHello"
    },
    "steps": [
      {
        "title": "El ClientHello trae un key share",
        "text": [
          "El navegador abre shop.example, a 50 ms de distancia. Su primer mensaje lista los cifrados que soporta y ya incluye un <b>key share</b> X25519: un punto público de 32 bytes.",
          "Apuesta a que el servidor elegirá X25519, así que no hace falta un viaje extra."
        ],
        "metrics": [ { "label": "Ida y vuelta", "value": "50 ms" } ],
        "flows": [ "hello + share" ]
      },
      {
        "title": "ServerHello: ahora ambos comparten un secreto",
        "text": [
          "El servidor elige AES-128-GCM, responde con su propio key share, y ambos lados calculan el mismo secreto ECDHE.",
          "HKDF lo convierte en <b>claves de handshake</b>. Todo lo que sigue al ServerHello va cifrado."
        ],
        "flows": [ "share", null, null ]
      },
      {
        "title": "El servidor prueba quién es",
        "text": [
          "En el mismo envío el servidor manda su certificado y el <b>CertificateVerify</b>: una firma sobre todo el handshake hasta ese momento, hecha con la clave privada del certificado.",
          "Un MAC Finished sella la transcripción."
        ],
        "labels": { "s-c": "cifrado" },
        "flows": [ "cert", "cert + firma + Finished" ]
      },
      {
        "title": "Un viaje de ida y vuelta, y luego el request",
        "text": [
          "El navegador revisa la cadena de certificados y la firma, y luego envía su propio Finished junto con el primer request HTTP.",
          "Los datos fluyen tras solo <b>un viaje de ida y vuelta</b> (TLS 1.2 necesitaba dos)."
        ],
        "takeaway": "Los key shares van en los dos primeros mensajes, así que el handshake cuesta un viaje de ida y vuelta.",
        "labels": { "c-s": "cifrado" },
        "metrics": [
          { "label": "TLS 1.3", "value": "1 RTT · 50 ms" },
          { "label": "TLS 1.2", "value": "2 RTT · 100 ms" }
        ],
        "flows": [ "Finished + GET" ]
      },
      {
        "title": "Tráfico AEAD, claves descartadas",
        "text": [
          "Las páginas ahora fluyen bajo <b>AEAD</b> (AES-GCM o ChaCha20-Poly1305) con claves de tráfico derivadas del mismo secreto.",
          "Los secretos ECDHE se borran tras el handshake, así que las grabaciones siguen a salvo aunque la clave del servidor se filtre después."
        ],
        "subs": { "keys": "secretos ECDHE borrados" },
        "metrics": [ { "label": "Forward secrecy", "value": "siempre" } ],
        "flows": [ "página", "GET" ]
      }
    ],
    "quiz": [
      {
        "q": "¿Por qué un cliente TLS 1.3 puede enviar su primer request HTTP tras un solo viaje de ida y vuelta?",
        "options": [
          "Se salta la verificación del certificado",
          "Envía su key share en el ClientHello, así que las claves existen apenas llega el ServerHello",
          "Reutiliza la clave privada del servidor",
          "Envía el request sin cifrar"
        ],
        "why": "El intercambio de claves viaja junto con los mensajes hello. Tras un viaje de ida y vuelta ambos lados tienen claves y el servidor ya probó su identidad."
      },
      {
        "q": "¿Qué prueba el CertificateVerify que el certificado solo no prueba?",
        "options": [
          "Que la CA es confiable",
          "Que el servidor tiene la clave privada del certificado, ahora mismo, para este handshake",
          "Que el sitio no es malicioso"
        ],
        "why": "Cualquiera puede copiar un certificado público. Solo el servidor real puede firmar la transcripción de este handshake con la clave privada correspondiente."
      }
    ]
  },
  "totp": {
    "title": "Contraseñas de un solo uso (TOTP)",
    "summary": "Una app autenticadora y un servidor de login calculan el mismo código de 6 dígitos a partir de un secreto compartido y el reloj, sin hablar entre sí.",
    "nodes": {
      "phone": { "label": "Autenticador", "sub": "la app de tu teléfono" },
      "server": { "label": "Servidor de login", "sub": "tiene el mismo secreto" },
      "secret": { "label": "Secreto compartido", "sub": "20 bytes aleatorios" },
      "clock": { "label": "Reloj", "sub": "T = ⌊tiempo unix / 30⌋" }
    },
    "edges": {
      "qr": "código QR, 1 vez",
      "p-s": "código tipeado",
      "c-p": "T",
      "c-s": "T"
    },
    "steps": [
      {
        "title": "Configura una vez: comparte un secreto",
        "text": [
          "Cuando activas 2FA, el servidor crea un secreto aleatorio de 20 bytes y lo muestra como un código QR. Tu app lo escanea y lo guarda.",
          "Ahora ambos lados tienen el mismo <b>secreto compartido</b>. Es la única vez que viaja."
        ],
        "metrics": [ { "label": "Secreto", "value": "20 B" } ],
        "flows": [ "secreto" ]
      },
      {
        "title": "Ambos leen el reloj",
        "text": [
          "Cada lado divide la hora Unix actual por 30 y descarta el resto. Ese número es el <b>paso de tiempo</b> T.",
          "A los 1,765,000,000 s, T = 58,833,333 tanto en el teléfono como en el servidor."
        ],
        "flows": [ "T", "T" ],
        "callout": "T = 58,833,333 (válido por 30 s)"
      },
      {
        "title": "HMAC, luego recorta a 6 dígitos",
        "text": [
          "La app calcula HMAC-SHA1(secreto, T): 20 bytes. El <b>truncado dinámico</b> elige 4 de esos bytes usando el último byte como offset, los convierte en un número y se queda con los últimos 6 dígitos.",
          "Resultado de ejemplo: 492 039."
        ],
        "subs": { "phone": "muestra 492 039" },
        "metrics": [
          { "label": "Código", "value": "492 039" },
          { "label": "Dígitos", "value": "6" }
        ]
      },
      {
        "title": "El servidor verifica por su cuenta",
        "text": [
          "Tipeas 492 039. El servidor corre el mismo HMAC con su copia del secreto y su propio reloj, y obtiene el mismo código: login OK.",
          "El teléfono y el servidor nunca hablaron. Los servidores suelen aceptar un paso de más o de menos por el <b>desfase del reloj</b>."
        ],
        "takeaway": "Mismo secreto + mismo reloj = mismo código, sin ningún mensaje entre ellos.",
        "subs": { "server": "calcula 492 039 · coincide" },
        "flows": [ "492 039" ]
      },
      {
        "title": "30 segundos después el código no sirve",
        "text": [
          "T avanza a 58,833,334 y la app muestra un código nuevo. El viejo ya no coincide, y un buen servidor se niega a aceptar un código dos veces.",
          "Un código robado vale segundos, no días. Pero una página de login falsa aún puede reenviarlo en vivo: TOTP no es <b>a prueba de phishing</b>."
        ],
        "takeaway": "TOTP = HMAC(secreto, ventana de tiempo), recortado a 6 dígitos.",
        "subs": {
          "phone": "muestra 817 254",
          "server": "código viejo rechazado"
        },
        "metrics": [ { "label": "Vida del código", "value": "30 s" } ],
        "flows": [ "T + 1", "código viejo" ]
      }
    ],
    "quiz": [
      {
        "q": "El reloj de tu teléfono va 4 minutos adelantado. ¿Qué pasa con tus códigos TOTP?",
        "options": [
          "Nada, los códigos solo dependen del secreto",
          "Fallan: el teléfono va 8 pasos de tiempo por delante del servidor",
          "Funcionan, pero con 5 dígitos"
        ],
        "why": "El paso de tiempo es parte de la entrada del HMAC. Los servidores toleran más o menos un paso (30 s) de desfase, no ocho."
      },
      {
        "q": "Un atacante copia la base de datos del servidor, incluido el secreto TOTP de cada usuario. ¿Qué puede hacer?",
        "options": [
          "Nada: los códigos cambian cada 30 s",
          "Generar códigos válidos para cualquier usuario en cualquier momento",
          "Solo leer códigos viejos"
        ],
        "why": "El secreto más el reloj es todo lo que hace falta. A diferencia de los hashes de contraseñas, los secretos TOTP deben guardarse en una forma que el servidor pueda usar, así que necesitan una protección fuerte."
      }
    ]
  }
});
