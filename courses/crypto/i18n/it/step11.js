// Italiano: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "certificates": {
    "title": "Certificati e catena di fiducia",
    "summary": "Un browser che apre bank.example verifica una catena di certificati firmati fino a una root di cui si fida già, e un certificato falso spezza la catena.",
    "nodes": {
      "browser": {
        "label": "Browser",
        "sub": "apre bank.example"
      },
      "leaf": {
        "label": "bank.example",
        "sub": "nome + chiave pubblica",
        "tag": "cert foglia"
      },
      "forged": {
        "label": "bank.example",
        "sub": "chiave dell'attaccante",
        "tag": "cert falso"
      },
      "inter": {
        "label": "CA emittente",
        "sub": "firma i cert dei siti",
        "tag": "intermedia"
      },
      "root": {
        "label": "Root CA",
        "sub": "firma le intermedie",
        "tag": "cert root"
      },
      "store": {
        "label": "Trust store del SO",
        "sub": "~150 root integrate"
      }
    },
    "edges": {
      "l-b": "dal server",
      "l-i": "firmato da",
      "i-r": "firmato da",
      "r-s": "presente?",
      "f-s": "emittente?"
    },
    "steps": [
      {
        "title": "Di chi è questa chiave pubblica?",
        "text": [
          "Apri bank.example e il server invia una chiave pubblica. Sul Wi-Fi del bar, un attaccante potrebbe inviare la sua al suo posto.",
          "Per questo la chiave arriva dentro un <b>certificato</b>: il nome, la chiave pubblica e le date, firmati da un'autorità di certificazione (CA)."
        ],
        "flows": [
          "cert"
        ]
      },
      {
        "title": "Verifica la firma che porta",
        "text": [
          "Il certificato dice chi l'ha firmato: una <b>CA intermedia</b>. Il server invia anche il certificato di quella CA.",
          "Il browser verifica la firma della foglia con la chiave pubblica dell'intermedia. Coincide."
        ],
        "flows": [
          "verifica"
        ]
      },
      {
        "title": "Risali a una root di cui ti fidi già",
        "text": [
          "L'intermedia è stata a sua volta firmata da una root CA. Il browser verifica anche quella firma.",
          "Il certificato della root è già nel trust store del SO, installato con il sistema, non scaricato dalla rete. Quella root è il <b>trust anchor</b>."
        ],
        "metrics": [
          {
            "label": "Catena",
            "value": "3 cert"
          },
          {
            "label": "Root fidate",
            "value": "~150"
          }
        ],
        "flows": [
          "verifica",
          "trovata"
        ]
      },
      {
        "title": "Poi i dettagli",
        "text": [
          "Una <b>catena di fiducia</b> valida non basta. Il nome deve corrispondere a bank.example, la data di oggi deve rientrare nel periodo di validità, e il certificato non deve essere revocato.",
          "Tutto ok: il browser usa questa chiave pubblica per l'handshake."
        ],
        "takeaway": "Ogni certificato è garantito da quello sopra, fino a una root che hai già.",
        "callout": "nome OK · valido 90 giorni · non revocato"
      },
      {
        "title": "Un certificato falso fallisce",
        "text": [
          "Un attaccante crea un certificato per bank.example con la propria chiave e lo firma con la propria CA.",
          "Quell'emittente non è in nessun trust store, quindi la catena non arriva mai a una <b>root fidata</b>. Il browser si ferma con un avviso a tutta pagina."
        ],
        "subs": {
          "browser": "connessione bloccata"
        },
        "metrics": [
          {
            "label": "Catena fino alla root",
            "value": "nessuna"
          }
        ],
        "flows": [
          "cert falso",
          "non trovata"
        ],
        "callout": "La connessione non è privata"
      }
    ],
    "quiz": [
      {
        "q": "Perché il certificato della root CA non può semplicemente essere inviato dal server, come l'intermedio?",
        "options": [
          "È troppo grande da inviare",
          "Tutto ciò che invia il server potrebbe venire da un attaccante; l'ancora deve essere già sul tuo dispositivo",
          "Le root sono segrete",
          "I browser non supportano tre certificati"
        ],
        "why": "La fiducia deve partire da un punto che l'attaccante non può toccare. Il trust store arriva con il SO o il browser, quindi la catena finisce su una chiave che hai già."
      },
      {
        "q": "Apri bank.example e ricevi un certificato valido e non scaduto per shop.example che risale a una root fidata. Cosa fa il browser?",
        "options": [
          "Lo accetta: catena e firme sono valide",
          "Lo rifiuta: il nome nel certificato deve corrispondere al sito",
          "Lo accetta se entrambi i siti usano la stessa CA",
          "Chiede online alla root CA di garantirlo"
        ],
        "why": "Un certificato vero per un altro sito non dimostra niente su questo. Il browser controlla il nome oltre a firme, date e revoca; se uno solo fallisce, la connessione salta."
      }
    ]
  },
  "tls13-handshake": {
    "title": "L'handshake di TLS 1.3",
    "summary": "Un browser apre shop.example: key share nei primi due messaggi, un certificato e una firma, e la prima richiesta parte dopo un solo round trip.",
    "nodes": {
      "browser": {
        "label": "Browser",
        "sub": "apre shop.example"
      },
      "server": {
        "label": "Web server",
        "sub": "shop.example"
      },
      "keys": {
        "label": "Stesso segreto",
        "sub": "X25519 → HKDF → chiavi",
        "tag": "entrambe le parti"
      },
      "cert": {
        "label": "Certificato",
        "sub": "shop.example, firmato CA"
      }
    },
    "edges": {
      "c-s": "ClientHello",
      "s-c": "ServerHello"
    },
    "steps": [
      {
        "title": "ClientHello porta una key share",
        "text": [
          "Il browser apre shop.example, a 50 ms di distanza. Il suo primo messaggio elenca i cifrari supportati e include già una <b>key share</b> X25519: un punto pubblico da 32 byte.",
          "Scommette che il server sceglierà X25519, così non serve un round trip in più."
        ],
        "metrics": [
          {
            "label": "Round trip",
            "value": "50 ms"
          }
        ],
        "flows": [
          "hello + share"
        ]
      },
      {
        "title": "ServerHello: ora condividono un segreto",
        "text": [
          "Il server sceglie AES-128-GCM, risponde con la propria key share, ed entrambe le parti calcolano lo stesso segreto ECDHE.",
          "HKDF lo trasforma in <b>chiavi di handshake</b>. Tutto ciò che segue il ServerHello è cifrato."
        ],
        "flows": [
          "share",
          null,
          null
        ]
      },
      {
        "title": "Il server dimostra chi è",
        "text": [
          "Nello stesso volo il server invia il suo certificato e il <b>CertificateVerify</b>: una firma su tutto l'handshake fin lì, fatta con la chiave privata del certificato.",
          "Un MAC Finished sigilla la trascrizione."
        ],
        "labels": {
          "s-c": "cifrato"
        },
        "flows": [
          "cert",
          "cert + firma + Finished"
        ]
      },
      {
        "title": "Un round trip, poi la richiesta",
        "text": [
          "Il browser verifica la catena di certificati e la firma, poi invia il proprio Finished insieme alla prima richiesta HTTP.",
          "I dati passano dopo un solo <b>round trip</b> (TLS 1.2 ne richiedeva due)."
        ],
        "takeaway": "Le key share viaggiano nei primi due messaggi, quindi l'handshake costa un round trip.",
        "labels": {
          "c-s": "cifrato"
        },
        "metrics": [
          {
            "label": "TLS 1.3",
            "value": "1 RTT · 50 ms"
          },
          {
            "label": "TLS 1.2",
            "value": "2 RTT · 100 ms"
          }
        ],
        "flows": [
          "Finished + GET"
        ]
      },
      {
        "title": "Traffico AEAD, chiavi buttate via",
        "text": [
          "Ora le pagine passano con <b>AEAD</b> (AES-GCM o ChaCha20-Poly1305) e chiavi di traffico derivate dallo stesso segreto.",
          "I segreti ECDHE vengono cancellati dopo l'handshake, quindi le registrazioni restano al sicuro anche se più avanti trapela la chiave del server."
        ],
        "subs": {
          "keys": "segreti ECDHE cancellati"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "sempre"
          }
        ],
        "flows": [
          "pagina",
          "GET"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Perché un client TLS 1.3 può inviare la prima richiesta HTTP dopo un solo round trip?",
        "options": [
          "Salta il controllo del certificato",
          "Invia la sua key share nel ClientHello, quindi le chiavi esistono appena arriva il ServerHello",
          "Riusa la chiave privata del server",
          "Invia la richiesta non cifrata"
        ],
        "why": "Lo scambio di chiavi viaggia insieme ai messaggi hello. Dopo un round trip entrambe le parti hanno le chiavi e il server ha dimostrato la sua identità."
      },
      {
        "q": "Cosa dimostra CertificateVerify che il certificato da solo non dimostra?",
        "options": [
          "Che la CA è fidata",
          "Che il server ha la chiave privata del certificato, adesso, per questo handshake",
          "Che il sito non è malevolo"
        ],
        "why": "Chiunque può copiare un certificato pubblico. Solo il vero server può firmare la trascrizione di questo handshake con la chiave privata corrispondente."
      }
    ]
  },
  "totp": {
    "title": "Password monouso (TOTP)",
    "summary": "Un'app di autenticazione e un server di login calcolano lo stesso codice a 6 cifre da un segreto condiviso e dall'orologio, senza parlarsi.",
    "nodes": {
      "phone": {
        "label": "Authenticator",
        "sub": "l'app sul telefono"
      },
      "server": {
        "label": "Server di login",
        "sub": "ha lo stesso segreto"
      },
      "secret": {
        "label": "Segreto condiviso",
        "sub": "20 byte casuali"
      },
      "clock": {
        "label": "Orologio",
        "sub": "T = ⌊unix time / 30⌋"
      }
    },
    "edges": {
      "qr": "QR code, una volta",
      "p-s": "codice digitato",
      "c-p": "T",
      "c-s": "T"
    },
    "steps": [
      {
        "title": "Configura una volta: condividi un segreto",
        "text": [
          "Quando attivi la 2FA, il server crea un segreto casuale da 20 byte e lo mostra come QR code. La tua app lo scansiona e lo salva.",
          "Ora entrambe le parti hanno lo stesso <b>segreto condiviso</b>. È l'unica volta che viaggia."
        ],
        "metrics": [
          {
            "label": "Segreto",
            "value": "20 B"
          }
        ],
        "flows": [
          "segreto"
        ]
      },
      {
        "title": "Entrambi leggono l'orologio",
        "text": [
          "Ogni parte divide l'ora Unix corrente per 30 e scarta il resto. Quel numero è il <b>passo temporale</b> T.",
          "A 1.765.000.000 s, T = 58.833.333 sia sul telefono sia sul server."
        ],
        "flows": [
          "T",
          "T"
        ],
        "callout": "T = 58.833.333 (valido per 30 s)"
      },
      {
        "title": "HMAC, poi taglia a 6 cifre",
        "text": [
          "L'app calcola HMAC-SHA1(segreto, T): 20 byte. Il <b>dynamic truncation</b> sceglie 4 di quei byte usando l'ultimo byte come offset, li trasforma in un numero e tiene le ultime 6 cifre.",
          "Risultato d'esempio: 492 039."
        ],
        "subs": {
          "phone": "mostra 492 039"
        },
        "metrics": [
          {
            "label": "Codice",
            "value": "492 039"
          },
          {
            "label": "Cifre",
            "value": "6"
          }
        ]
      },
      {
        "title": "Il server verifica da solo",
        "text": [
          "Digiti 492 039. Il server esegue lo stesso HMAC con la sua copia del segreto e il proprio orologio, e ottiene lo stesso codice: login OK.",
          "Telefono e server non si sono mai parlati. Di solito i server accettano un passo prima o dopo per la <b>deriva dell'orologio</b>."
        ],
        "takeaway": "Stesso segreto + stesso orologio = stesso codice, senza messaggi tra loro.",
        "subs": {
          "server": "calcola 492 039 · ok"
        },
        "flows": [
          "492 039"
        ]
      },
      {
        "title": "30 secondi dopo il codice è morto",
        "text": [
          "T passa a 58.833.334 e l'app mostra un nuovo codice. Quello vecchio non corrisponde più, e un buon server rifiuta di accettare due volte lo stesso codice.",
          "Un codice rubato vale secondi, non giorni. Ma una finta pagina di login può comunque inoltrarlo in tempo reale: TOTP non è <b>a prova di phishing</b>."
        ],
        "takeaway": "TOTP = HMAC(segreto, finestra di tempo), troncato a 6 cifre.",
        "subs": {
          "phone": "mostra 817 254",
          "server": "vecchio codice rifiutato"
        },
        "metrics": [
          {
            "label": "Durata del codice",
            "value": "30 s"
          }
        ],
        "flows": [
          "T + 1",
          "vecchio codice"
        ]
      }
    ],
    "quiz": [
      {
        "q": "L'orologio del tuo telefono è avanti di 4 minuti. Cosa succede ai tuoi codici TOTP?",
        "options": [
          "Niente, i codici dipendono solo dal segreto",
          "Falliscono: il telefono è 8 passi avanti rispetto al server",
          "Funzionano, ma con 5 cifre"
        ],
        "why": "Il passo temporale fa parte dell'input dell'HMAC. I server tollerano circa un passo (30 s) di deriva, non otto."
      },
      {
        "q": "Un attaccante copia il database del server, compreso il segreto TOTP di ogni utente. Cosa può fare?",
        "options": [
          "Niente: i codici cambiano ogni 30 s",
          "Generare codici validi per qualsiasi utente in qualsiasi momento",
          "Solo leggere vecchi codici"
        ],
        "why": "Il segreto più l'orologio bastano. A differenza degli hash delle password, i segreti TOTP vanno salvati in una forma utilizzabile dal server, quindi richiedono una protezione forte."
      }
    ]
  }
});
