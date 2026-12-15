// Español: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "passkeys": {
    "title": "Passkeys: inicia sesión con una firma",
    "summary": "Ana inicia sesión en bank.example con su teléfono: un par de claves por sitio firma un desafío nuevo atado al origen, así que no hay contraseña que robar con phishing ni que se filtre.",
    "nodes": {
      "phone": { "label": "Teléfono de Ana", "sub": "una clave por sitio", "tag": "autenticador" },
      "priv": { "label": "Clave privada", "sub": "hardware seguro", "tag": "bank.example" },
      "bio": { "label": "Face ID", "sub": "se verifica en el teléfono" },
      "browser": { "label": "Navegador", "sub": "ve el origen real" },
      "server": { "label": "bank.example", "sub": "verifica firmas", "tag": "relying party" },
      "db": { "label": "Base de usuarios", "sub": "clave pública + ID de credencial" },
      "mal": { "label": "bank-example.co", "sub": "la imitación de Mallory", "tag": "atacante" },
      "atk": { "label": "Atacante", "sub": "tiene la DB filtrada", "tag": "atacante" }
    },
    "edges": {
      "s-d": "guarda",
      "bio-p": "desbloquea",
      "m-b": "¿iniciar sesión?"
    },
    "steps": [
      {
        "title": "Registro: un par de claves nuevo para este sitio",
        "text": [
          "Ana agrega una passkey en bank.example. Su teléfono, el <b>autenticador</b>, crea un par de claves nuevo solo para este sitio.",
          "La clave privada se queda en el hardware seguro del teléfono. El banco, el relying party, guarda solo la clave pública y un ID de credencial."
        ],
        "metrics": [
          { "label": "Clave pública (P-256)", "value": "65 B" },
          { "label": "Contraseñas guardadas", "value": "0" }
        ],
        "flows": [ "clave pública", "clave pública", null ]
      },
      {
        "title": "El inicio de sesión empieza con un desafío nuevo",
        "text": [
          "A la mañana siguiente Ana inicia sesión. El servidor envía un <b>desafío</b>: 32 bytes aleatorios, hechos solo para este inicio de sesión.",
          "Lo que lo responda no se puede reutilizar después, porque el próximo inicio de sesión recibe otro desafío."
        ],
        "metrics": [
          { "label": "Desafío", "value": "32 B" },
          { "label": "Uso", "value": "una vez" }
        ],
        "flows": [ "desafío", "desafío" ],
        "callout": "desafío: 7f3c 09e1 … a91e (32 B)"
      },
      {
        "title": "Face ID desbloquea la clave, en el teléfono",
        "text": [
          "El teléfono le pide a Ana que lo mire. Esta <b>verificación de usuario</b> (Face ID, huella o PIN del dispositivo) desbloquea la clave privada localmente.",
          "El escaneo de la cara nunca sale del teléfono. El banco solo sabe que hubo verificación, no cómo es la cara de Ana."
        ],
        "metrics": [ { "label": "Biometría enviada al banco", "value": "ninguna" } ]
      },
      {
        "title": "Firma el desafío y el origen",
        "text": [
          "El navegador agrega el <b>origen</b> que realmente cargó, https://bank.example. El teléfono firma el desafío junto con él, normalmente con ES256 (ECDSA P-256); también se permite Ed25519.",
          "El servidor verifica la firma con la clave pública guardada. Es válida: Ana entró."
        ],
        "takeaway": "Iniciar sesión = firmar un desafío nuevo, atado al origen del sitio.",
        "subs": { "server": "Ana inició sesión" },
        "labels": { "s-d": "busca la clave" },
        "metrics": [
          { "label": "Firma (ES256)", "value": "≈ 70 B" },
          { "label": "Inicio de sesión", "value": "OK" }
        ],
        "flows": [ "firma", "firma" ],
        "callout": "firma: desafío + origen bank.example"
      },
      {
        "title": "Phishing: nada que tipear, nada que robar",
        "text": [
          "Mallory lleva a Ana a bank-example.co, una copia perfecta. El navegador informa ese origen real, y el teléfono no tiene passkey para él, así que no ofrece ninguna.",
          "Incluso una firma reenviada nombraría el origen equivocado, así que el banco la rechazaría. Las passkeys son <b>resistentes al phishing</b>."
        ],
        "subs": { "phone": "sin clave para este sitio" },
        "metrics": [ { "label": "Claves para bank-example.co", "value": "0" } ],
        "flows": [ null, "origen: bank-example.co" ]
      },
      {
        "title": "Una filtración no revela nada útil",
        "text": [
          "Meses después se filtra la tabla del banco. El atacante obtiene claves públicas e IDs de credencial: ningún <b>hash de contraseña</b> que crackear, nada con qué iniciar sesión.",
          "Las passkeys sincronizadas (en el llavero de la plataforma) son copias cifradas de extremo a extremo de las mismas claves privadas; el banco nunca las ve."
        ],
        "takeaway": "Una passkey cambia un secreto compartido por un par de claves por sitio: el servidor no guarda nada que valga la pena robar.",
        "subs": { "phone": "una clave por sitio" },
        "metrics": [
          { "label": "Hashes que crackear", "value": "0" },
          { "label": "Logins posibles", "value": "0" }
        ],
        "flows": [ "claves públicas" ]
      }
    ],
    "quiz": [
      {
        "q": "Ana abre una copia perfecta de su banco en bank-examp1e.com y toca \"Iniciar sesión con passkey\". ¿Por qué el atacante no puede entrar a su cuenta?",
        "options": [
          "Face ID detecta que la página es falsa",
          "El desafío está cifrado, así que la copia no puede leerlo",
          "El navegador informa el origen falso, así que no se usa la passkey del banco",
          "La copia no puede cargar el certificado del banco"
        ],
        "why": "Una passkey está atada al sitio que la registró, y el origen lo informa el navegador, no la página. Una firma para un origen no sirve en otro."
      },
      {
        "q": "A una tienda que solo usa passkeys le roban la tabla de usuarios. ¿Qué obtiene el ladrón?",
        "options": [
          "Claves públicas e IDs de credencial, que no sirven para iniciar sesión",
          "Hashes de contraseñas que una GPU puede crackear offline",
          "Claves privadas, cifradas con el PIN de cada usuario",
          "Datos de Face ID que funcionan en otros teléfonos"
        ],
        "why": "El servidor solo guarda claves públicas. Iniciar sesión requiere la clave privada, que nunca salió de los dispositivos de los usuarios."
      }
    ]
  },
  "oauth-pkce": {
    "title": "OAuth: una llave, no tu contraseña",
    "summary": "Una app de impresión de fotos obtiene un token limitado y de corta vida para leer las fotos de Ana sin ver nunca su contraseña, y PKCE vuelve inútil un código de un solo uso robado.",
    "nodes": {
      "ana": { "label": "Ana", "sub": "en su navegador" },
      "as": { "label": "photos.example", "sub": "login + consentimiento", "tag": "servidor de autorización" },
      "app": { "label": "prints.example", "sub": "quiere las fotos de Ana", "tag": "cliente" },
      "api": { "label": "API de fotos", "sub": "las 2,400 fotos de Ana", "tag": "servidor de recursos" },
      "mal": { "label": "Mallory", "sub": "app falsa en el teléfono", "tag": "atacante" },
      "ver": { "label": "code_verifier", "sub": "64 caracteres al azar", "tag": "lo guarda la app" }
    },
    "edges": {
      "p-a": "redirige",
      "a-s": "¿autorizar?",
      "s-a": "redirige",
      "a-p": "código",
      "p-s": "código",
      "s-p": "token",
      "p-r": "Bearer token",
      "r-p": "fotos",
      "a-m": "código robado",
      "m-s": "canjea"
    },
    "steps": [
      {
        "title": "No entregues tu contraseña",
        "text": [
          "prints.example quiere imprimir las fotos de Ana desde photos.example. Tipear su contraseña de fotos en la app de impresión le daría acceso total, para siempre.",
          "Con OAuth la app, llamada <b>cliente</b>, envía el navegador de Ana al servidor de autorización de photos.example."
        ],
        "metrics": [ { "label": "Contraseña vista por la app", "value": "nunca" } ],
        "callout": "client_id=prints · scope=photos.read"
      },
      {
        "title": "Ana inicia sesión y aprueba un scope",
        "text": [
          "Ana inicia sesión en la propia página de photos.example, así que la app de impresión no ve nada. Luego aprueba un <b>scope</b>: <code>photos.read</code>.",
          "Es todo lo que recibirá la app: leer sus fotos, no borrarlas, no cambiar su cuenta."
        ],
        "subs": { "as": "Ana aprobó photos.read" },
        "metrics": [ { "label": "Scope", "value": "photos.read" } ],
        "flows": [ "Permitir" ],
        "callout": "prints.example quiere ver tus fotos. [Permitir]"
      },
      {
        "title": "De vuelta con un código de un solo uso",
        "text": [
          "photos.example redirige el navegador de vuelta a prints.example con un <b>código de autorización</b> en la URL.",
          "El código todavía no es acceso. Funciona una vez y vence en minutos, porque las URL terminan en el historial y en los logs."
        ],
        "metrics": [
          { "label": "Usos del código", "value": "1" },
          { "label": "Vida del código", "value": "≤ 10 min" }
        ],
        "callout": "prints.example/cb?code=Q7xK…"
      },
      {
        "title": "Cambia el código por un access token",
        "text": [
          "La app envía el código directo al servidor de autorización por TLS y recibe un <b>access token</b>: válido por 3,600 s, solo para <code>photos.read</code>.",
          "Llama a la API de fotos, el servidor de recursos, con ese token. Ana puede revocarlo cuando quiera sin cambiar su contraseña."
        ],
        "takeaway": "Un access token es una llave limitada y con vencimiento, no la contraseña del usuario.",
        "subs": { "app": "puede leer fotos, 1 h" },
        "labels": { "s-p": "access token" },
        "metrics": [
          { "label": "El token vence", "value": "3,600 s" },
          { "label": "Puede borrar fotos", "value": "no" }
        ]
      },
      {
        "title": "La trampa: Mallory atrapa el código",
        "text": [
          "En un teléfono, la app de impresión no puede ocultar un client secret: cualquiera puede desempaquetarla. La app falsa de Mallory registra el mismo callback y recibe la redirección.",
          "Con la <b>intercepción del código</b>, ella lo canjea primero y se lleva un token."
        ],
        "subs": { "as": "el código parece válido" },
        "metrics": [ { "label": "Tokens para Mallory", "value": "1" } ]
      },
      {
        "title": "PKCE: comprométete primero con un secreto",
        "text": [
          "La solución: antes de redirigir, la app crea un <b>code_verifier</b> aleatorio y lo guarda. Envía solo <code>code_challenge = BASE64URL(SHA-256(verifier))</code>, método S256.",
          "El challenge viaja con el request; el servidor lo guarda junto al código."
        ],
        "subs": { "as": "guarda el challenge" },
        "labels": {
          "p-a": "+ code_challenge",
          "a-s": "+ code_challenge"
        },
        "metrics": [ { "label": "Verifier enviado", "value": "aún no" } ],
        "callout": "guardado: challenge E9Mel… (S256)"
      },
      {
        "title": "Solo la app real puede canjearlo",
        "text": [
          "En el intercambio la app envía el código más el verifier. El servidor hashea el verifier y lo compara con el challenge guardado: coincide, se emite el token.",
          "Mallory tiene el código pero no el verifier, y SHA-256 no se puede invertir: <b>invalid_grant</b>."
        ],
        "takeaway": "PKCE: quien inició el flujo tiene el verifier, así que un código robado no sirve.",
        "subs": { "as": "el hash coincide" },
        "labels": {
          "m-s": "solo código",
          "p-s": "código + verifier"
        },
        "metrics": [
          { "label": "Tokens para Mallory", "value": "0" },
          { "label": "Método", "value": "S256" }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dejas que una app de TV lea tus fotos (scope photos.read). Meses después se filtra su access token. ¿Qué puede hacer el ladrón?",
        "options": [
          "Leer tus fotos hasta que el token venza o lo revoques",
          "Iniciar sesión en photos.example con tu contraseña",
          "Borrar tus fotos, ya que el token está atado a tu cuenta",
          "Nada, porque los tokens están cifrados para esa TV"
        ],
        "why": "Un access token lleva solo el scope que aprobaste y un vencimiento. La contraseña nunca salió de photos.example, y cualquiera que tenga un bearer token puede usarlo, por eso importan las vidas cortas."
      },
      {
        "q": "Una app de teléfono usa PKCE con S256. Una app maliciosa intercepta la redirección y obtiene el código de autorización. ¿Por qué no puede obtener un token?",
        "options": [
          "El código está cifrado con la clave pública de la app real",
          "No puede enviar el verifier cuyo SHA-256 coincide con el challenge",
          "El código vence antes de que una segunda app pueda usarlo",
          "El servidor solo acepta códigos desde la misma dirección IP"
        ],
        "why": "El servidor guardó el challenge, un hash del verifier. Canjear el código requiere el verifier mismo, que solo tuvo la app que inició el flujo."
      }
    ]
  },
  "oidc-id-token": {
    "title": "OpenID Connect: el ID token",
    "summary": "Ana usa \"Iniciar sesión con accounts.example\" en shop.example: la tienda recibe un JWT firmado que dice quién es, y confía en él solo tras verificar la firma y los claims.",
    "nodes": {
      "ana": { "label": "Ana", "sub": "en su navegador" },
      "prov": { "label": "accounts.example", "sub": "firma ID tokens", "tag": "proveedor OpenID" },
      "jwks": { "label": "JWKS", "sub": "claves públicas, por kid" },
      "shop": { "label": "shop.example", "sub": "¿quién es?", "tag": "cliente" },
      "mal": { "label": "Mallory", "sub": "falsifica un token", "tag": "atacante" },
      "hdr": { "label": "Header", "sub": "eyJhbGci…" },
      "pay": { "label": "Payload", "sub": "eyJpc3Mi…" },
      "sig": { "label": "Firma", "sub": "SflKxw…" }
    },
    "edges": {
      "s-a": "redirige",
      "a-p": "inicia sesión",
      "p-s": "id_token",
      "j-s": "claves públicas",
      "j-g": "verifica",
      "m-s": "falso"
    },
    "groups": {
      "jwt": "ID token = header . payload . firma"
    },
    "steps": [
      {
        "title": "OAuth dice qué, no quién",
        "text": [
          "Ana hace clic en \"Iniciar sesión con accounts.example\" en shop.example. OAuth simple le daría a la tienda un token para alguna API, no una respuesta confiable a \"¿quién es?\".",
          "<b>OpenID Connect</b> (OIDC) agrega esa respuesta: la tienda pide el scope <code>openid</code>."
        ],
        "metrics": [ { "label": "Contraseña vista por la tienda", "value": "nunca" } ],
        "callout": "scope=openid email · nonce=n-0S6…"
      },
      {
        "title": "Vuelve un ID token",
        "text": [
          "Ana inicia sesión en accounts.example. Tras el mismo intercambio de código que en OAuth, la tienda recibe un access token más un <b>ID token</b>.",
          "Es la declaración del proveedor: quién acaba de iniciar sesión, cuándo y para qué app."
        ],
        "metrics": [ { "label": "Tokens recibidos", "value": "2" } ]
      },
      {
        "title": "Un JWT: tres partes y dos puntos",
        "text": [
          "El ID token es un <b>JWT</b>: header.payload.firma, cada parte codificada en base64url. El header nombra el algoritmo, RS256, y el ID de la clave.",
          "Codificado no es cifrado: cualquiera que tenga el token puede decodificar y leer el payload. Nunca pongas secretos en él."
        ],
        "subs": { "hdr": "alg RS256 · kid k1" },
        "metrics": [
          { "label": "Partes", "value": "3" },
          { "label": "Payload cifrado", "value": "no" }
        ],
        "callout": "decodificar base64url → JSON plano"
      },
      {
        "title": "Claims: quién, de parte de quién, para quién",
        "text": [
          "El payload contiene <b>claims</b>. iss: quién lo emitió. sub: el ID estable de Ana en este proveedor (usa este, no su email). aud: la app para la que se hizo.",
          "exp: cuándo vence. nonce: el valor aleatorio que la tienda envió al inicio."
        ],
        "subs": { "pay": "iss · sub · aud · exp · nonce" },
        "metrics": [ { "label": "exp", "value": "ahora + 3,600 s" } ],
        "callout": "iss accounts.example · sub 24400320 · aud shop-123"
      },
      {
        "title": "Verifica la firma con el JWKS",
        "text": [
          "La tienda descarga las claves públicas del proveedor, el <b>JWKS</b>, elige la que tiene kid k1 y verifica la firma RS256, como en el paso 10.",
          "Usa el algoritmo que espera, no el que diga el header. Válida: accounts.example hizo exactamente este token."
        ],
        "subs": { "sig": "RS256 · válida" },
        "metrics": [
          { "label": "Firma", "value": "válida" },
          { "label": "Clave", "value": "kid k1" }
        ]
      },
      {
        "title": "Luego revisa los claims",
        "text": [
          "Una firma válida solo prueba quién lo escribió. La tienda también revisa: iss es accounts.example, aud es su propio client ID, exp está en el futuro.",
          "Y el nonce coincide con el que envió, así que un token viejo no se puede <b>reenviar</b>. Todo pasa: Ana inició sesión."
        ],
        "takeaway": "Confía en un ID token solo después de verificar la firma y que iss, aud, exp y nonce estén bien.",
        "subs": { "shop": "Ana = sub 24400320" },
        "metrics": [ { "label": "iss · aud · exp · nonce", "value": "4 / 4" } ]
      },
      {
        "title": "Los errores clásicos",
        "text": [
          "Mallory envía un token con <b>alg: none</b> y una firma vacía. Una tienda que confía en el header, o que solo decodifica, la dejaría entrar como cualquiera. Esta espera RS256 y lo rechaza.",
          "Además, nunca trates un access token como prueba de quién inició sesión, ni te saltes el chequeo de aud."
        ],
        "takeaway": "Decodificar no es verificar: revisa primero la firma, con el algoritmo que esperas.",
        "subs": { "shop": "rechazado: sin firma" },
        "metrics": [ { "label": "Logins falsificados", "value": "0" } ],
        "callout": "{\"alg\":\"none\"} . {\"sub\":\"24400320\"} . (vacía)"
      }
    ],
    "quiz": [
      {
        "q": "quiz.example también usa \"Iniciar sesión con accounts.example\". Su dueño reenvía a shop.example el ID token de Ana, con firma válida. ¿Qué chequeo lo frena?",
        "options": [
          "El chequeo de la firma, porque el token se copió",
          "El chequeo de aud: el token nombra el client ID de quiz.example",
          "El chequeo de exp, ya que un token copiado siempre está vencido",
          "Ninguno: un token con firma válida debe aceptarse"
        ],
        "why": "La firma es genuina, y el token puede seguir vigente. aud dice a qué app se emitió el token; un token para otra app debe rechazarse."
      },
      {
        "q": "Un desarrollador decodifica el ID token con base64url y confía en sub siempre que exp siga en el futuro. ¿Qué está mal?",
        "options": [
          "sub cambia en cada inicio de sesión, así que no puede identificar a Ana",
          "Solo el proveedor puede revisar exp, nunca la app",
          "Cualquiera puede escribir ese payload; sin verificar, no prueba nada",
          "base64url no puede llevar JSON de forma segura, así que se pierden claims"
        ],
        "why": "Decodificar no requiere clave, así que cualquiera puede armar un payload con cualquier sub y exp. Solo la firma, verificada con la clave pública del proveedor, muestra que de verdad vino del proveedor."
      }
    ]
  },
  "video-drm": {
    "title": "DRM de video: Widevine y medios cifrados",
    "summary": "Ana ve una película en stream.example: un solo archivo cifrado con AES para todos, y una licencia que le entrega la clave al CDM de su dispositivo, nunca a la página web.",
    "nodes": {
      "pack": { "label": "Empaquetador", "sub": "cifra una vez", "tag": "stream.example" },
      "cdn": { "label": "CDN", "sub": "film.mp4, cifrado" },
      "player": { "label": "Reproductor de Ana", "sub": "web app en el navegador", "tag": "JavaScript" },
      "lic": { "label": "Servidor de licencias", "sub": "tiene la clave de contenido", "tag": "stream.example" },
      "cdm": { "label": "Widevine CDM", "sub": "módulo cerrado", "tag": "en navegador / SO" },
      "disp": { "label": "Pantalla", "sub": "Ana mira" },
      "mal": { "label": "Mallory", "sub": "quiere una copia", "tag": "atacante" }
    },
    "edges": {
      "p-c": "texto cifrado",
      "p-l": "clave",
      "c-pl": "segmentos",
      "m-d": "cuadros",
      "d-x": "cámara",
      "m-x": "¿clave?"
    },
    "steps": [
      {
        "title": "Un archivo, cifrado una vez",
        "text": [
          "stream.example cifra la película una vez con AES-128 y una clave de contenido aleatoria, usando <b>Common Encryption</b> (CENC, ISO/IEC 23001-7): el esquema <code>cenc</code> es AES-CTR, <code>cbcs</code> es AES-CBC sobre un patrón de bloques.",
          "Todos descargan los mismos bytes del CDN. El archivo nombra un ID de clave, nunca la clave."
        ],
        "metrics": [
          { "label": "Clave de contenido", "value": "128 bits" },
          { "label": "Copias cifradas", "value": "1" }
        ],
        "callout": "esquema cenc · KID 3f2a…9c (16 B)"
      },
      {
        "title": "Play choca con un archivo cerrado",
        "text": [
          "Ana aprieta play. El reproductor descarga segmentos de 4 segundos y ve que están cifrados bajo el KID 3f2a…9c.",
          "A través de las <b>Encrypted Media Extensions</b> (EME) del navegador, una API del W3C, la página le pasa ese ID de clave a un CDM. La página misma nunca descifra nada."
        ],
        "metrics": [ { "label": "Segmento", "value": "4 s" } ],
        "flows": [ null, "KID" ]
      },
      {
        "title": "El CDM pide una licencia",
        "text": [
          "El <b>CDM</b> (Content Decryption Module), aquí Widevine, es un módulo cerrado que viene con el navegador o el SO. Arma un request de licencia para ese ID de clave.",
          "La app solo reenvía este blob opaco al servidor de licencias; no puede leerlo ni cambiarlo."
        ],
        "metrics": [ { "label": "Request legible por la app", "value": "no" } ],
        "flows": [ "request", "request" ]
      },
      {
        "title": "Una licencia, envuelta para este dispositivo",
        "text": [
          "El servidor revisa la suscripción de Ana y devuelve una <b>licencia</b>: la clave de contenido cifrada para que solo su CDM pueda desenvolverla, más reglas como un vencimiento.",
          "La app la pasa con <code>session.update()</code>. Tuvo la licencia, pero nunca la clave utilizable."
        ],
        "takeaway": "Cifra una vez para todos; envía a cada dispositivo solo una licencia que solo él puede abrir.",
        "subs": {
          "lic": "suscripción activa",
          "cdm": "tiene la clave de contenido"
        },
        "metrics": [ { "label": "Clave vista por la app", "value": "ninguna" } ],
        "flows": [ "licencia", "licencia" ]
      },
      {
        "title": "L1: descifra y decodifica en hardware",
        "text": [
          "En un dispositivo Widevine <b>L1</b>, el descifrado y la decodificación ocurren dentro de un entorno de ejecución confiable, y los cuadros van directo a la pantalla.",
          "La clave y los cuadros decodificados nunca llegan a la app ni al SO normal. Los servicios transmiten hasta 4K aquí."
        ],
        "subs": {
          "cdm": "L1 · dentro de un TEE",
          "disp": "4K"
        },
        "metrics": [
          { "label": "Nivel de seguridad", "value": "L1" },
          { "label": "Calidad máx.", "value": "4K" }
        ]
      },
      {
        "title": "L3: solo software, techo más bajo",
        "text": [
          "Sin ese hardware, como en muchos navegadores de escritorio, el CDM corre como <b>L3</b>: software en memoria común, protegido sobre todo por ofuscación.",
          "Su clave es más fácil de extraer, así que los servicios suelen limitar L3 a entre 480p y 720p."
        ],
        "subs": {
          "cdm": "L3 · software",
          "disp": "720p"
        },
        "metrics": [
          { "label": "Nivel de seguridad", "value": "L3" },
          { "label": "Calidad máx.", "value": "720p" }
        ]
      },
      {
        "title": "Final honesto: el DRM sube el costo",
        "text": [
          "Mallory todavía puede apuntar una cámara a la pantalla, y ya se han extraído claves L3. El DRM no hace imposible copiar.",
          "<b>Sube el costo</b>: no se puede copiar y pegar el archivo, hay claves por dispositivo, y la mejor calidad solo en dispositivos protegidos por hardware."
        ],
        "takeaway": "DRM = AES + entrega de claves a código confiable; frena la copia, no la impide.",
        "subs": {
          "cdm": "L1 · dentro de un TEE",
          "disp": "4K"
        },
        "metrics": [ { "label": "Copiar", "value": "más difícil, no imposible" } ]
      }
    ],
    "quiz": [
      {
        "q": "Un servicio tiene 2 millones de suscriptores. ¿Cuántas copias cifradas de una película guarda con CENC?",
        "options": [
          "Una por suscriptor, cada una con su propia clave",
          "Una por tipo de dispositivo: TV, teléfono y navegador",
          "Una, compartida por todos; cada dispositivo recibe su propia licencia",
          "Ninguna: el CDN cifra cada stream al vuelo"
        ],
        "why": "Common Encryption cifra el archivo una vez bajo una clave de contenido. El control por usuario y por dispositivo está en la licencia, que envuelve esa clave para un CDM."
      },
      {
        "q": "Una página web de streaming usa EME con Widevine. ¿Dónde existe el video descifrado en un dispositivo L1?",
        "options": [
          "En el JavaScript de la página, que pasa los cuadros al elemento video",
          "Dentro del entorno confiable, camino a la pantalla",
          "En el servidor de licencias, que transmite cuadros descifrados",
          "En la caché del navegador, descifrado tras la primera reproducción"
        ],
        "why": "La app solo reenvía requests y licencias opacos. En L1, el CDM descifra y decodifica dentro de un TEE, así que ni la clave ni los cuadros llegan a la página ni al SO."
      }
    ]
  }
});
