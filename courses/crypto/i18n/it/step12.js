// Italiano: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "passkeys": {
    "title": "Passkey: accedi con una firma",
    "summary": "Ana accede a bank.example con il telefono: una coppia di chiavi per sito firma un challenge nuovo legato all'origin, quindi non c'è nessuna password da rubare con il phishing o da far trapelare.",
    "nodes": {
      "phone": {
        "label": "Telefono di Ana",
        "sub": "una chiave per sito",
        "tag": "authenticator"
      },
      "priv": {
        "label": "Chiave privata",
        "sub": "hardware sicuro",
        "tag": "bank.example"
      },
      "bio": {
        "label": "Face ID",
        "sub": "verificato sul telefono"
      },
      "browser": {
        "label": "Browser",
        "sub": "vede l'origin vero"
      },
      "server": {
        "label": "bank.example",
        "sub": "verifica le firme",
        "tag": "relying party"
      },
      "db": {
        "label": "Database utenti",
        "sub": "chiave pubblica + ID credenziale"
      },
      "mal": {
        "label": "bank-example.co",
        "sub": "il sosia di Mallory",
        "tag": "attaccante"
      },
      "atk": {
        "label": "Attaccante",
        "sub": "ha il DB trapelato",
        "tag": "attaccante"
      }
    },
    "edges": {
      "s-d": "salva",
      "bio-p": "sblocca",
      "m-b": "accedi?"
    },
    "steps": [
      {
        "title": "Registrazione: una nuova coppia di chiavi per questo sito",
        "text": [
          "Ana aggiunge una passkey su bank.example. Il suo telefono, l'<b>authenticator</b>, crea una coppia di chiavi nuova di zecca solo per questo sito.",
          "La chiave privata resta nell'hardware sicuro del telefono. La banca, la relying party, salva solo la chiave pubblica e un ID di credenziale."
        ],
        "metrics": [
          {
            "label": "Chiave pubblica (P-256)",
            "value": "65 B"
          },
          {
            "label": "Password salvate",
            "value": "0"
          }
        ],
        "flows": [
          "chiave pubblica",
          "chiave pubblica",
          null
        ]
      },
      {
        "title": "L'accesso parte da un challenge nuovo",
        "text": [
          "La mattina dopo Ana accede. Il server invia un <b>challenge</b>: 32 byte casuali, creati solo per questo accesso.",
          "Qualunque risposta non si può riusare dopo, perché l'accesso successivo riceve un challenge diverso."
        ],
        "metrics": [
          {
            "label": "Challenge",
            "value": "32 B"
          },
          {
            "label": "Usato",
            "value": "una volta"
          }
        ],
        "flows": [
          "challenge",
          "challenge"
        ],
        "callout": "challenge: 7f3c 09e1 … a91e (32 B)"
      },
      {
        "title": "Face ID sblocca la chiave, sul telefono",
        "text": [
          "Il telefono chiede ad Ana di guardarlo. Questa <b>verifica dell'utente</b> (Face ID, impronta o PIN del dispositivo) sblocca la chiave privata in locale.",
          "La scansione del volto non lascia mai il telefono. La banca sa solo che la verifica è avvenuta, non che faccia ha Ana."
        ],
        "metrics": [
          {
            "label": "Biometria inviata alla banca",
            "value": "nessuna"
          }
        ]
      },
      {
        "title": "Firma il challenge e l'origin",
        "text": [
          "Il browser aggiunge l'<b>origin</b> che ha davvero caricato, https://bank.example. Il telefono firma il challenge insieme a esso, di solito con ES256 (ECDSA P-256); è ammesso anche Ed25519.",
          "Il server verifica la firma con la chiave pubblica salvata. È valida: Ana è dentro."
        ],
        "takeaway": "Accedere = firmare un challenge nuovo, legato all'origin del sito.",
        "subs": {
          "server": "Ana ha fatto l'accesso"
        },
        "labels": {
          "s-d": "cerca la chiave"
        },
        "metrics": [
          {
            "label": "Firma (ES256)",
            "value": "≈ 70 B"
          },
          {
            "label": "Accesso",
            "value": "OK"
          }
        ],
        "flows": [
          "firma",
          "firma"
        ],
        "callout": "firma: challenge + origin bank.example"
      },
      {
        "title": "Phishing: niente da digitare, niente da rubare",
        "text": [
          "Mallory manda Ana su bank-example.co, una copia perfetta. Il browser riporta quell'origin reale, e il telefono non ha passkey per quel sito, quindi non ne propone nessuna.",
          "Anche una firma inoltrata indicherebbe l'origin sbagliato, quindi la banca la rifiuterebbe. Le passkey sono <b>resistenti al phishing</b>."
        ],
        "subs": {
          "phone": "nessuna chiave per il sito"
        },
        "metrics": [
          {
            "label": "Chiavi per bank-example.co",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "origin: bank-example.co"
        ]
      },
      {
        "title": "Un breach non rivela niente di utile",
        "text": [
          "Mesi dopo la tabella della banca trapela. L'attaccante ottiene chiavi pubbliche e ID di credenziale: nessun <b>hash di password</b> da craccare, niente con cui accedere.",
          "Le passkey sincronizzate (nel portachiavi della piattaforma) sono copie cifrate end-to-end delle stesse chiavi private; la banca non le vede mai."
        ],
        "takeaway": "Una passkey sostituisce un segreto condiviso con una coppia di chiavi per sito: il server non ha niente che valga la pena rubare.",
        "subs": {
          "phone": "una chiave per sito"
        },
        "metrics": [
          {
            "label": "Hash da craccare",
            "value": "0"
          },
          {
            "label": "Accessi possibili",
            "value": "0"
          }
        ],
        "flows": [
          "chiavi pubbliche"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana apre una copia perfetta della sua banca su bank-examp1e.com e tocca \"Accedi con una passkey\". Perché l'attaccante non può entrare nel suo account?",
        "options": [
          "Face ID si accorge che la pagina è falsa",
          "Il challenge è cifrato, quindi la copia non può leggerlo",
          "Il browser riporta l'origin falso, quindi la passkey della banca non viene usata",
          "La copia non può caricare il certificato della banca"
        ],
        "why": "Una passkey è legata al sito che l'ha registrata, e l'origin lo riporta il browser, non la pagina. Una firma per un origin è inutile su un altro."
      },
      {
        "q": "A un negozio che usa solo passkey rubano la tabella utenti. Cosa ottiene il ladro?",
        "options": [
          "Chiavi pubbliche e ID di credenziale, con cui non si può accedere",
          "Hash di password che una GPU può craccare offline",
          "Chiavi private, cifrate con il PIN di ogni utente",
          "Dati di Face ID che funzionano su altri telefoni"
        ],
        "why": "Il server salva solo chiavi pubbliche. Per accedere serve la chiave privata, che non ha mai lasciato i dispositivi degli utenti."
      }
    ]
  },
  "oauth-pkce": {
    "title": "OAuth: una chiave, non la tua password",
    "summary": "Un'app di stampa foto ottiene un token limitato e di breve durata per leggere le foto di Ana senza mai vedere la sua password, e PKCE rende inutile un codice monouso rubato.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "nel suo browser"
      },
      "as": {
        "label": "photos.example",
        "sub": "accesso + consenso",
        "tag": "authorization server"
      },
      "app": {
        "label": "prints.example",
        "sub": "vuole le foto di Ana",
        "tag": "client"
      },
      "api": {
        "label": "API Foto",
        "sub": "le 2.400 foto di Ana",
        "tag": "resource server"
      },
      "mal": {
        "label": "Mallory",
        "sub": "app falsa sul telefono",
        "tag": "attaccante"
      },
      "ver": {
        "label": "code_verifier",
        "sub": "64 caratteri casuali",
        "tag": "tenuto dall'app"
      }
    },
    "edges": {
      "p-a": "redirect",
      "a-s": "autorizzi?",
      "s-a": "redirect",
      "a-p": "codice",
      "p-s": "codice",
      "s-p": "token",
      "p-r": "Bearer token",
      "r-p": "foto",
      "a-m": "codice rubato",
      "m-s": "riscatta"
    },
    "steps": [
      {
        "title": "Non consegnare la tua password",
        "text": [
          "prints.example vuole stampare le foto di Ana da photos.example. Digitare la password delle foto nell'app di stampa le darebbe accesso completo, per sempre.",
          "Con OAuth l'app, chiamata <b>client</b>, manda invece il browser di Ana all'authorization server di photos.example."
        ],
        "metrics": [
          {
            "label": "Password vista dall'app",
            "value": "mai"
          }
        ],
        "callout": "client_id=prints · scope=photos.read"
      },
      {
        "title": "Ana accede e approva uno scope",
        "text": [
          "Ana accede sulla pagina di photos.example, quindi l'app di stampa non vede nulla. Poi approva uno <b>scope</b>: <code>photos.read</code>.",
          "È tutto ciò che l'app otterrà: leggere le sue foto, non cancellarle, non modificare il suo account."
        ],
        "subs": {
          "as": "Ana ha approvato photos.read"
        },
        "metrics": [
          {
            "label": "Scope",
            "value": "photos.read"
          }
        ],
        "flows": [
          "Consenti"
        ],
        "callout": "prints.example vuole vedere le tue foto. [Consenti]"
      },
      {
        "title": "Di ritorno con un codice monouso",
        "text": [
          "photos.example reindirizza il browser a prints.example con un <b>authorization code</b> nell'URL.",
          "Il codice non è ancora un accesso. Funziona una volta e scade in pochi minuti, perché gli URL finiscono nella cronologia e nei log."
        ],
        "metrics": [
          {
            "label": "Usi del codice",
            "value": "1"
          },
          {
            "label": "Durata del codice",
            "value": "≤ 10 min"
          }
        ],
        "callout": "prints.example/cb?code=Q7xK…"
      },
      {
        "title": "Scambia il codice con un access token",
        "text": [
          "L'app invia il codice direttamente all'authorization server su TLS e riceve un <b>access token</b>: valido 3.600 s, solo per <code>photos.read</code>.",
          "Chiama l'API Foto, il resource server, con quel token. Ana può revocarlo quando vuole senza cambiare la password."
        ],
        "takeaway": "Un access token è una chiave limitata che scade, non la password dell'utente.",
        "subs": {
          "app": "può leggere le foto, 1 h"
        },
        "labels": {
          "s-p": "access token"
        },
        "metrics": [
          {
            "label": "Il token scade",
            "value": "3.600 s"
          },
          {
            "label": "Può cancellare foto",
            "value": "no"
          }
        ]
      },
      {
        "title": "La trappola: Mallory prende il codice",
        "text": [
          "Su un telefono, l'app di stampa non può nascondere un client secret: chiunque può spacchettarla. L'app falsa di Mallory registra lo stesso callback e riceve il redirect.",
          "Con l'<b>intercettazione del codice</b>, lo riscatta per prima e se ne va con un token."
        ],
        "subs": {
          "as": "il codice sembra valido"
        },
        "metrics": [
          {
            "label": "Token per Mallory",
            "value": "1"
          }
        ]
      },
      {
        "title": "PKCE: impegnati prima su un segreto",
        "text": [
          "Soluzione: prima del redirect, l'app crea un <b>code_verifier</b> casuale e lo tiene. Invia solo <code>code_challenge = BASE64URL(SHA-256(verifier))</code>, metodo S256.",
          "Il challenge viaggia con la richiesta; il server lo salva accanto al codice."
        ],
        "subs": {
          "as": "salva il challenge"
        },
        "labels": {
          "p-a": "+ code_challenge",
          "a-s": "+ code_challenge"
        },
        "metrics": [
          {
            "label": "Verifier inviato",
            "value": "non ancora"
          }
        ],
        "callout": "salvato: challenge E9Mel… (S256)"
      },
      {
        "title": "Solo l'app vera può riscattarlo",
        "text": [
          "Allo scambio l'app invia il codice più il verifier. Il server calcola l'hash del verifier e lo confronta con il challenge salvato: coincide, token emesso.",
          "Mallory ha il codice ma non il verifier, e SHA-256 non si può invertire: <b>invalid_grant</b>."
        ],
        "takeaway": "PKCE: chi ha avviato il flusso ha il verifier, quindi un codice rubato è inutile.",
        "subs": {
          "as": "l'hash coincide"
        },
        "labels": {
          "m-s": "solo codice",
          "p-s": "codice + verifier"
        },
        "metrics": [
          {
            "label": "Token per Mallory",
            "value": "0"
          },
          {
            "label": "Metodo",
            "value": "S256"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Permetti a un'app per TV di leggere le tue foto (scope photos.read). Mesi dopo il suo access token trapela. Cosa può fare il ladro?",
        "options": [
          "Leggere le tue foto finché il token non scade o lo revochi",
          "Accedere a photos.example con la tua password",
          "Cancellare le tue foto, perché il token è legato al tuo account",
          "Niente, perché i token sono cifrati per quella sola TV"
        ],
        "why": "Un access token porta solo lo scope che hai approvato e una scadenza. La password non ha mai lasciato photos.example, e chiunque abbia un bearer token può usarlo, quindi le durate brevi contano."
      },
      {
        "q": "Un'app per telefono usa PKCE con S256. Un'app malevola intercetta il redirect e ottiene l'authorization code. Perché non può ottenere un token?",
        "options": [
          "Il codice è cifrato con la chiave pubblica dell'app vera",
          "Non può inviare il verifier il cui SHA-256 coincide con il challenge",
          "Il codice scade prima che una seconda app possa usarlo",
          "Il server accetta codici solo dallo stesso indirizzo IP"
        ],
        "why": "Il server ha salvato il challenge, un hash del verifier. Riscattare il codice richiede il verifier stesso, che ha sempre avuto solo l'app che ha avviato il flusso."
      }
    ]
  },
  "oidc-id-token": {
    "title": "OpenID Connect: l'ID token",
    "summary": "Ana usa \"Accedi con accounts.example\" su shop.example: il negozio riceve un JWT firmato che dice chi è, e se ne fida solo dopo aver verificato la firma e i claim.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "nel suo browser"
      },
      "prov": {
        "label": "accounts.example",
        "sub": "firma gli ID token",
        "tag": "OpenID provider"
      },
      "jwks": {
        "label": "JWKS",
        "sub": "chiavi pubbliche, per kid"
      },
      "shop": {
        "label": "shop.example",
        "sub": "chi è costei?",
        "tag": "client"
      },
      "mal": {
        "label": "Mallory",
        "sub": "falsifica un token",
        "tag": "attaccante"
      },
      "hdr": {
        "label": "Header",
        "sub": "eyJhbGci…"
      },
      "pay": {
        "label": "Payload",
        "sub": "eyJpc3Mi…"
      },
      "sig": {
        "label": "Firma",
        "sub": "SflKxw…"
      }
    },
    "edges": {
      "s-a": "redirect",
      "a-p": "accedi",
      "p-s": "id_token",
      "j-s": "chiavi pubbliche",
      "j-g": "verifica",
      "m-s": "falso"
    },
    "groups": {
      "jwt": "ID token = header . payload . firma"
    },
    "steps": [
      {
        "title": "OAuth dice cosa, non chi",
        "text": [
          "Ana clicca \"Accedi con accounts.example\" su shop.example. OAuth da solo darebbe al negozio un token per qualche API, non una risposta affidabile a \"chi è costei?\".",
          "<b>OpenID Connect</b> (OIDC) aggiunge quella risposta: il negozio chiede lo scope <code>openid</code>."
        ],
        "metrics": [
          {
            "label": "Password vista dal negozio",
            "value": "mai"
          }
        ],
        "callout": "scope=openid email · nonce=n-0S6…"
      },
      {
        "title": "Torna indietro un ID token",
        "text": [
          "Ana accede su accounts.example. Dopo lo stesso scambio del codice di OAuth, il negozio riceve un access token più un <b>ID token</b>.",
          "È la dichiarazione del provider: chi ha appena fatto l'accesso, quando e per quale app."
        ],
        "metrics": [
          {
            "label": "Token ricevuti",
            "value": "2"
          }
        ]
      },
      {
        "title": "Un JWT: tre parti e due punti",
        "text": [
          "L'ID token è un <b>JWT</b>: header.payload.firma, ogni parte codificata in base64url. L'header indica l'algoritmo, RS256, e l'ID della chiave.",
          "Codificato non vuol dire cifrato: chiunque abbia il token può decodificare e leggere il payload. Non metterci mai segreti."
        ],
        "subs": {
          "hdr": "alg RS256 · kid k1"
        },
        "metrics": [
          {
            "label": "Parti",
            "value": "3"
          },
          {
            "label": "Payload cifrato",
            "value": "no"
          }
        ],
        "callout": "decodifica base64url → JSON in chiaro"
      },
      {
        "title": "Claim: chi, da chi, per chi",
        "text": [
          "Il payload contiene i <b>claim</b>. iss: chi l'ha emesso. sub: l'ID stabile di Ana presso questo provider (usa questo, non la sua email). aud: l'app per cui è stato creato.",
          "exp: quando scade. nonce: il valore casuale che il negozio ha inviato all'inizio."
        ],
        "subs": {
          "pay": "iss · sub · aud · exp · nonce"
        },
        "metrics": [
          {
            "label": "exp",
            "value": "ora + 3.600 s"
          }
        ],
        "callout": "iss accounts.example · sub 24400320 · aud shop-123"
      },
      {
        "title": "Verifica la firma con il JWKS",
        "text": [
          "Il negozio scarica le chiavi pubbliche del provider, il <b>JWKS</b>, sceglie quella con kid k1 e verifica la firma RS256, come nel passo 10.",
          "Usa l'algoritmo che si aspetta, non quello che dichiara l'header. Valida: accounts.example ha creato proprio questo token."
        ],
        "subs": {
          "sig": "RS256 · valida"
        },
        "metrics": [
          {
            "label": "Firma",
            "value": "valida"
          },
          {
            "label": "Chiave",
            "value": "kid k1"
          }
        ]
      },
      {
        "title": "Poi controlla i claim",
        "text": [
          "Una firma valida prova solo chi l'ha scritto. Il negozio controlla anche: iss è accounts.example, aud è il suo client ID, exp è nel futuro.",
          "E il nonce coincide con quello inviato, così un vecchio token non può essere <b>riusato</b>. Tutto ok: Ana ha fatto l'accesso."
        ],
        "takeaway": "Fidati di un ID token solo dopo che firma, iss, aud, exp e nonce risultano tutti corretti.",
        "subs": {
          "shop": "Ana = sub 24400320"
        },
        "metrics": [
          {
            "label": "iss · aud · exp · nonce",
            "value": "4 / 4"
          }
        ]
      },
      {
        "title": "Gli errori classici",
        "text": [
          "Mallory invia un token con <b>alg: none</b> e una firma vuota. Un negozio che si fida dell'header, o che si limita a decodificare, la farebbe entrare come chiunque. Questo si aspetta RS256 e lo rifiuta.",
          "E non trattare mai un access token come prova di chi ha fatto l'accesso, né saltare il controllo di aud."
        ],
        "takeaway": "Decodificare non è verificare: controlla prima la firma, con l'algoritmo che ti aspetti.",
        "subs": {
          "shop": "rifiutato: non firmato"
        },
        "metrics": [
          {
            "label": "Accessi falsificati",
            "value": "0"
          }
        ],
        "callout": "{\"alg\":\"none\"} . {\"sub\":\"24400320\"} . (vuota)"
      }
    ],
    "quiz": [
      {
        "q": "Anche quiz.example usa \"Accedi con accounts.example\". Il suo proprietario riusa l'ID token di Ana, firmato in modo valido, su shop.example. Quale controllo lo ferma?",
        "options": [
          "Il controllo della firma, perché il token è stato copiato",
          "Il controllo di aud: il token indica il client ID di quiz.example",
          "Il controllo di exp, perché un token copiato è sempre scaduto",
          "Nessuno: un token firmato in modo valido va accettato"
        ],
        "why": "La firma è autentica, e il token può essere ancora fresco. aud dice a quale app è stato emesso il token; un token per un'altra app va rifiutato."
      },
      {
        "q": "Uno sviluppatore decodifica in base64url l'ID token e si fida di sub ogni volta che exp è ancora nel futuro. Cosa c'è che non va?",
        "options": [
          "sub cambia a ogni accesso, quindi non può identificare Ana",
          "Solo il provider può controllare exp, mai l'app",
          "Chiunque può scrivere quel payload; senza verifica non prova nulla",
          "base64url non trasporta JSON in modo sicuro, quindi i claim si perdono"
        ],
        "why": "Decodificare non richiede chiavi, quindi chiunque può costruire un payload con qualsiasi sub ed exp. Solo la firma, verificata con la chiave pubblica del provider, dimostra che viene davvero dal provider."
      }
    ]
  },
  "video-drm": {
    "title": "DRM video: Widevine e media cifrati",
    "summary": "Ana guarda un film in streaming da stream.example: un solo file cifrato con AES per tutti, e una licenza che consegna la chiave al CDM del suo dispositivo, mai alla pagina web.",
    "nodes": {
      "pack": {
        "label": "Packager",
        "sub": "cifra una volta",
        "tag": "stream.example"
      },
      "cdn": {
        "label": "CDN",
        "sub": "film.mp4, cifrato"
      },
      "player": {
        "label": "Player di Ana",
        "sub": "web app nel browser",
        "tag": "JavaScript"
      },
      "lic": {
        "label": "License server",
        "sub": "ha la chiave del contenuto",
        "tag": "stream.example"
      },
      "cdm": {
        "label": "CDM Widevine",
        "sub": "modulo chiuso",
        "tag": "in browser / SO"
      },
      "disp": {
        "label": "Schermo",
        "sub": "Ana guarda"
      },
      "mal": {
        "label": "Mallory",
        "sub": "vuole una copia",
        "tag": "attaccante"
      }
    },
    "edges": {
      "p-c": "testo cifrato",
      "p-l": "chiave",
      "c-pl": "segmenti",
      "m-d": "frame",
      "d-x": "telecamera",
      "m-x": "chiave?"
    },
    "steps": [
      {
        "title": "Un file, cifrato una volta",
        "text": [
          "stream.example cifra il film una volta con AES-128 e una chiave del contenuto casuale, usando il <b>Common Encryption</b> (CENC, ISO/IEC 23001-7): lo schema <code>cenc</code> è AES-CTR, <code>cbcs</code> è AES-CBC su un pattern di blocchi.",
          "Tutti scaricano gli stessi byte dalla CDN. Il file indica un ID di chiave, mai la chiave."
        ],
        "metrics": [
          {
            "label": "Chiave del contenuto",
            "value": "128 bit"
          },
          {
            "label": "Copie cifrate",
            "value": "1"
          }
        ],
        "callout": "schema cenc · KID 3f2a…9c (16 B)"
      },
      {
        "title": "Play trova un file chiuso",
        "text": [
          "Ana preme play. L'app del player scarica segmenti da 4 secondi e vede che sono cifrati con KID 3f2a…9c.",
          "Tramite le <b>Encrypted Media Extensions</b> (EME) del browser, un'API W3C, la pagina passa quell'ID di chiave a un CDM. La pagina non decifra mai nulla."
        ],
        "metrics": [
          {
            "label": "Segmento",
            "value": "4 s"
          }
        ],
        "flows": [
          null,
          "KID"
        ]
      },
      {
        "title": "Il CDM chiede una licenza",
        "text": [
          "Il <b>CDM</b> (Content Decryption Module), qui Widevine, è un modulo chiuso fornito con il browser o il SO. Costruisce una richiesta di licenza per quell'ID di chiave.",
          "L'app si limita a inoltrare questo blob opaco al license server; non può leggerlo né modificarlo."
        ],
        "metrics": [
          {
            "label": "Richiesta leggibile dall'app",
            "value": "no"
          }
        ],
        "flows": [
          "richiesta",
          "richiesta"
        ]
      },
      {
        "title": "Una licenza, avvolta per questo dispositivo",
        "text": [
          "Il server controlla l'abbonamento di Ana, poi restituisce una <b>licenza</b>: la chiave del contenuto cifrata in modo che solo il suo CDM possa estrarla, più regole come una scadenza.",
          "L'app la passa con <code>session.update()</code>. Ha avuto in mano la licenza, ma mai la chiave utilizzabile."
        ],
        "takeaway": "Cifra una volta per tutti; invia a ogni dispositivo solo una licenza che solo lui può aprire.",
        "subs": {
          "lic": "abbonamento attivo",
          "cdm": "ha la chiave del contenuto"
        },
        "metrics": [
          {
            "label": "Chiave vista dall'app",
            "value": "nessuna"
          }
        ],
        "flows": [
          "licenza",
          "licenza"
        ]
      },
      {
        "title": "L1: decifra e decodifica in hardware",
        "text": [
          "Su un dispositivo Widevine <b>L1</b>, decifratura e decodifica avvengono dentro un trusted execution environment, e i frame vanno dritti allo schermo.",
          "La chiave e i frame decodificati non raggiungono mai l'app né il normale SO. Qui i servizi trasmettono fino al 4K."
        ],
        "subs": {
          "cdm": "L1 · dentro un TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Livello di sicurezza",
            "value": "L1"
          },
          {
            "label": "Qualità max",
            "value": "4K"
          }
        ]
      },
      {
        "title": "L3: solo software, tetto più basso",
        "text": [
          "Senza quell'hardware, come in molti browser desktop, il CDM gira come <b>L3</b>: software nella memoria normale, protetto soprattutto dall'offuscamento.",
          "La sua chiave è più facile da estrarre, quindi spesso i servizi limitano L3 tra 480p e 720p."
        ],
        "subs": {
          "cdm": "L3 · software",
          "disp": "720p"
        },
        "metrics": [
          {
            "label": "Livello di sicurezza",
            "value": "L3"
          },
          {
            "label": "Qualità max",
            "value": "720p"
          }
        ]
      },
      {
        "title": "Finale onesto: il DRM alza il costo",
        "text": [
          "Mallory può ancora puntare una telecamera sullo schermo, e chiavi L3 sono già state estratte in passato. Il DRM non rende impossibile copiare.",
          "<b>Alza il costo</b>: niente copia-incolla del file, chiavi per dispositivo, e la qualità migliore solo sui dispositivi protetti in hardware."
        ],
        "takeaway": "DRM = AES + consegna della chiave a codice fidato; rallenta la copia, non la ferma.",
        "subs": {
          "cdm": "L1 · dentro un TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Copiare",
            "value": "più difficile, non impossibile"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un servizio ha 2 milioni di abbonati. Quante copie cifrate di un film conserva con CENC?",
        "options": [
          "Una per abbonato, ciascuna con la propria chiave",
          "Una per tipo di dispositivo: TV, telefono e browser",
          "Una, condivisa da tutti; ogni dispositivo riceve la propria licenza",
          "Nessuna: la CDN cifra ogni stream al volo"
        ],
        "why": "Il Common Encryption cifra il file una volta con una chiave del contenuto. Il controllo per utente e per dispositivo sta nella licenza, che avvolge quella chiave per un solo CDM."
      },
      {
        "q": "Una pagina web di streaming usa EME con Widevine. Dove esiste il video decifrato su un dispositivo L1?",
        "options": [
          "Nel JavaScript della pagina, che passa i frame all'elemento video",
          "Dentro l'ambiente fidato, mentre va verso lo schermo",
          "Sul license server, che trasmette frame decifrati",
          "Nella cache del browser, decifrato dopo la prima visione"
        ],
        "why": "L'app inoltra solo richieste e licenze opache. Su L1, il CDM decifra e decodifica dentro un TEE, quindi né la chiave né i frame raggiungono la pagina o il SO."
      }
    ]
  }
});
