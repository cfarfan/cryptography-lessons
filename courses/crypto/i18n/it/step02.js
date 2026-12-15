// Italiano: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hmac": {
    "title": "HMAC: un hash con una chiave",
    "summary": "Un provider di pagamenti firma ogni webhook con HMAC-SHA256 e un segreto condiviso, così il tuo server può rifiutare falsi messaggi \"ordine pagato\".",
    "nodes": {
      "prov": {
        "label": "Provider pagamenti",
        "sub": "invia webhook"
      },
      "shop": {
        "label": "Il tuo server",
        "sub": "POST /webhook"
      },
      "key": {
        "label": "Segreto webhook",
        "sub": "whsec_… condiviso una volta",
        "tag": "segreto"
      },
      "atk": {
        "label": "Attaccante",
        "sub": "conosce il tuo URL",
        "tag": "attaccante"
      }
    },
    "edges": {
      "p-s": "ordine pagato",
      "a-s": "webhook falso"
    },
    "steps": [
      {
        "title": "\"L'ordine 1042 è pagato\"",
        "text": [
          "Quando un cliente paga $80, il provider chiama il tuo server: un <b>webhook</b> che dice che l'ordine 1042 è pagato. Il tuo server allora spedisce la merce.",
          "Ma quell'URL è pubblico. Come sai che il messaggio arriva dal provider?"
        ],
        "metrics": [
          {
            "label": "Ordine",
            "value": "1042"
          },
          {
            "label": "Importo",
            "value": "$80"
          }
        ],
        "flows": [
          "1042 pagato $80"
        ]
      },
      {
        "title": "Un hash semplice non prova nulla",
        "text": [
          "Supponi che l'header contenga lo SHA-256 del body. L'attaccante scrive \"ordine 1043 pagato\", ne calcola l'hash e invia entrambi.",
          "Il tuo controllo passa, perché un hash <b>non ha segreti</b>: chiunque può calcolarlo per qualsiasi messaggio."
        ],
        "metrics": [
          {
            "label": "Controllo hash",
            "value": "passa"
          },
          {
            "label": "Merce spedita",
            "value": "gratis"
          }
        ],
        "flows": [
          "1043 pagato + sha256"
        ]
      },
      {
        "title": "Aggiungi un segreto condiviso",
        "text": [
          "Quando configuri i webhook, il provider ti dà un segreto che conoscete solo voi due.",
          "Ora ogni webhook porta <b>HMAC</b>-SHA256(segreto, body): un tag da 32 byte che cambia del tutto se cambia il segreto o un qualsiasi byte del body."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "32 byte"
          }
        ],
        "flows": [
          "segreto",
          "segreto",
          "body + tag"
        ],
        "callout": "X-Signature: 5d1e…c09a"
      },
      {
        "title": "Ricalcola e confronta",
        "text": [
          "Il tuo server calcola l'HMAC-SHA256 del body ricevuto con la propria copia del segreto.",
          "Stesso tag dell'header: il body arriva da chi ha il segreto e non è stato modificato. Quel tag è un <b>MAC</b>, un message authentication code."
        ],
        "takeaway": "Tag HMAC = prova che il mittente conosce la chiave condivisa.",
        "subs": {
          "shop": "tag ok: spedisci"
        },
        "flows": [
          "1042 pagato $80"
        ]
      },
      {
        "title": "La falsificazione fallisce",
        "text": [
          "L'attaccante invia di nuovo \"ordine 1043 pagato\", ora con un tag inventato. Senza il segreto, la probabilità di indovinare il tag giusto da 256 bit è circa <b>2⁻²⁵⁶</b>.",
          "I tag sono diversi, quindi il tuo server risponde 401 e non spedisce nulla."
        ],
        "takeaway": "Hash: chiunque può crearlo. HMAC: solo chi ha la chiave.",
        "subs": {
          "shop": "tag diverso: 401"
        },
        "metrics": [
          {
            "label": "Webhook falsi",
            "value": "rifiutati"
          },
          {
            "label": "Webhook veri",
            "value": "accettati"
          }
        ],
        "flows": [
          "1043 + tag a caso"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un servizio interno firma i messaggi con HMAC. Una terza parte vuole dimostrare in seguito che un messaggio l'ha scritto il servizio, non il destinatario. HMAC lo permette?",
        "options": [
          "Sì, il tag prova che l'ha scritto il servizio",
          "No: entrambe le parti hanno la stessa chiave, quindi una qualsiasi delle due potrebbe aver creato il tag",
          "Sì, se si usa SHA-512 invece di SHA-256"
        ],
        "why": "Un MAC prova l'origine solo tra chi ha la chiave. Dimostrarla a terzi richiede una firma digitale, dove solo il mittente ha la chiave privata."
      },
      {
        "q": "Quale valore nell'header ferma i webhook falsi?",
        "options": [
          "SHA-256(body)",
          "HMAC-SHA256(segreto, body)",
          "Il nome del provider in un header \"From\"",
          "Un ID di richiesta casuale"
        ],
        "why": "Solo un valore che dipende da un segreto che l'attaccante non ha può provare l'origine. Tutto il resto si può copiare o ricalcolare."
      }
    ]
  },
  "length-extension": {
    "title": "Perché non hash(chiave + messaggio)",
    "summary": "Un'API firma \"amount=10\" con SHA-256(chiave ‖ messaggio). Un attaccante che non vede mai la chiave aggiunge \"&admin=true\" e calcola comunque un tag valido.",
    "nodes": {
      "cli": {
        "label": "Client",
        "sub": "richiesta firmata"
      },
      "api": {
        "label": "Server API",
        "sub": "tag = sha256(key‖msg)"
      },
      "atk": {
        "label": "Attaccante",
        "sub": "senza chiave",
        "tag": "attaccante"
      },
      "st": {
        "label": "Stato SHA-256",
        "sub": "digest = ultimo stato",
        "tag": "interno"
      }
    },
    "edges": {
      "c-a": "msg + tag",
      "c-x": "osserva",
      "x-s": "riprende",
      "s-a": "falso"
    },
    "steps": [
      {
        "title": "Un MAC fatto in casa",
        "text": [
          "Un'API verifica le richieste con tag = SHA-256(chiave ‖ messaggio), con la chiave incollata davanti. Sembra sicuro: senza la chiave nessuno può calcolare il tag.",
          "È un <b>MAC a prefisso segreto</b>, ed è rotto."
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "sha256(chiave ‖ \"amount=10\") = 9b74…"
      },
      {
        "title": "L'attaccante vede una richiesta firmata",
        "text": [
          "L'attaccante ottiene <b>un messaggio e il suo tag</b>: dal proprio account, da un file di log o da un proxy. La chiave resta segreta.",
          "Non gli serve altro, per come è costruito SHA-256."
        ],
        "metrics": [
          {
            "label": "L'attaccante sa",
            "value": "msg + tag"
          },
          {
            "label": "Chiave",
            "value": "sconosciuta"
          }
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "msg \"amount=10\", tag 9b74…, chiave ???"
      },
      {
        "title": "Il digest è lo stato della macchina",
        "text": [
          "SHA-256 consuma l'input in blocchi da 64 byte, portando uno stato da 256 bit da un blocco all'altro. Questo design si chiama <b>Merkle–Damgård</b>.",
          "Il digest finale è solo quello stato. Quindi il tag 9b74… dice all'attaccante dove si è fermato l'hashing."
        ],
        "flows": [
          "carica 9b74…"
        ]
      },
      {
        "title": "Continua l'hashing: un tag falso valido",
        "text": [
          "L'attaccante riparte da quello stato e aggiunge altri byte all'hash: il padding di SHA-256, poi \"&admin=true\". Il risultato è il tag corretto per il messaggio più lungo.",
          "Questa <b>length extension</b> richiede solo di indovinare la lunghezza della chiave, e bastano pochi tentativi."
        ],
        "subs": {
          "api": "tag valido: admin!"
        },
        "metrics": [
          {
            "label": "Chiave necessaria",
            "value": "no"
          },
          {
            "label": "Tag falso",
            "value": "accettato"
          }
        ],
        "flows": [
          "…&admin=true · c41e…"
        ]
      },
      {
        "title": "È successo: Flickr, 2009",
        "text": [
          "L'API di Flickr firmava le chiamate con un hash MD5 di segreto ‖ parametri. Nel 2009 i ricercatori Duong e Rizzo hanno falsificato chiamate firmate proprio con questo attacco.",
          "MD5, SHA-1, SHA-256 e SHA-512 sono tutti <b>vulnerabili</b> se usati così."
        ],
        "metrics": [
          {
            "label": "API Flickr",
            "value": "2009"
          }
        ],
        "flows": [
          "riprende",
          "chiamata falsa"
        ]
      },
      {
        "title": "La soluzione: usa HMAC",
        "text": [
          "<b>HMAC</b> calcola l'hash due volte: un hash interno di chiave e messaggio, poi un hash esterno di nuovo con la chiave. Il tag è il digest esterno, che non rivela nulla di utile sullo stato interno.",
          "Stesso SHA-256 dentro, ma gli attacchi di estensione falliscono."
        ],
        "takeaway": "Non costruire mai un MAC come hash(chiave ‖ msg). Usa HMAC.",
        "subs": {
          "api": "HMAC-SHA256: rifiutato"
        },
        "metrics": [
          {
            "label": "Tag falso",
            "value": "rifiutato"
          }
        ],
        "flows": [
          "chiamata falsa"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un collega propone tag = SHA-256(segreto + userId) per i cookie di login. Qual è il problema principale?",
        "options": [
          "SHA-256 è troppo lento per i cookie",
          "Un attaccante può estendere i dati e calcolare un tag valido senza il segreto",
          "Il tag è troppo corto",
          "Nessuno, purché il segreto sia lungo"
        ],
        "why": "Un hash a prefisso segreto con un hash Merkle–Damgård permette la length extension qualunque sia la lunghezza del segreto. HMAC-SHA256 è la soluzione standard."
      }
    ]
  },
  "constant-time-compare": {
    "title": "Confronta i tag a tempo costante",
    "summary": "Un server verifica i tag HMAC con un confronto che esce al primo errore, e il suo tempo di risposta dice a un attaccante quanti byte erano giusti, un byte alla volta.",
    "nodes": {
      "atk": {
        "label": "Attaccante",
        "sub": "invia tag tentati",
        "tag": "attaccante"
      },
      "srv": {
        "label": "Verifica tag",
        "sub": "si ferma al 1° errore"
      },
      "clk": {
        "label": "Cronometro",
        "sub": "media su migliaia di prove"
      },
      "tag": {
        "label": "Tag recuperato",
        "sub": "?? ?? ?? … (32 byte)"
      }
    },
    "edges": {
      "a-s": "tentativo",
      "s-a": "401",
      "a-c": "misura"
    },
    "steps": [
      {
        "title": "Il solito \"==\" si ferma presto",
        "text": [
          "Il server verifica il tag HMAC di una richiesta falsa con un confronto normale. Scorre i 32 byte da sinistra a destra e si ferma alla prima differenza: un'<b>uscita anticipata</b>.",
          "Risposta corretta, ogni volta. Ma non sempre nello stesso tempo."
        ],
        "flows": [
          "00 00 00…",
          "401"
        ],
        "callout": "byte 1: 00 ≠ a7 → stop"
      },
      {
        "title": "Il tempo rivela fin dove è arrivato",
        "text": [
          "Se il primo byte è giusto, il ciclo fa un passo in più. La differenza è minuscola, nanosecondi, ma in media su migliaia di richieste emerge dal rumore di rete.",
          "Un'informazione che trapela attraverso il tempo è un <b>timing side channel</b>."
        ],
        "metrics": [
          {
            "label": "1° byte sbagliato",
            "value": "più veloce"
          },
          {
            "label": "1° byte giusto",
            "value": "un po' più lento"
          }
        ],
        "flows": [
          "tentativo",
          "401",
          "Δt"
        ]
      },
      {
        "title": "Byte 1: prova tutti i 256 valori",
        "text": [
          "L'attaccante invia 256 versioni del tag, cambiando solo il primo byte, molte volte ciascuna. La più lenta, a7, è quella giusta.",
          "Ha scoperto un byte <b>senza la chiave</b>."
        ],
        "subs": {
          "tag": "a7 ?? ?? … (32 byte)"
        },
        "metrics": [
          {
            "label": "Tentativi per il byte 1",
            "value": "256"
          }
        ],
        "flows": [
          "a5",
          "a6",
          "a7",
          "a7 più lento"
        ]
      },
      {
        "title": "Poi il byte dopo, e quello dopo ancora",
        "text": [
          "Con a7 fissato, il byte 2 si trova allo stesso modo: 3f. Poi il byte 3, e così via.",
          "Sono circa 32 × 256 = 8.192 tentativi (moltiplicati per le ripetizioni contro il rumore), invece di 2²⁵⁶. L'attacco procede <b>byte per byte</b>."
        ],
        "subs": {
          "tag": "a7 3f 9c 02 … (32 byte)"
        },
        "metrics": [
          {
            "label": "Byte per byte",
            "value": "≈ 8.192 tentativi"
          },
          {
            "label": "Alla cieca",
            "value": "2²⁵⁶"
          }
        ],
        "flows": [
          "a7 3f ??",
          "401 (più lento)"
        ]
      },
      {
        "title": "La soluzione: controlla sempre ogni byte",
        "text": [
          "Un <b>confronto a tempo costante</b> guarda tutti i 32 byte ovunque siano le differenze, quindi un tag sbagliato richiede sempre lo stesso tempo.",
          "Usa quello della libreria: hmac.compare_digest in Python, crypto.timingSafeEqual in Node.js, MessageDigest.isEqual in Java."
        ],
        "takeaway": "Verifica i MAC con un confronto a tempo costante, mai con ==.",
        "subs": {
          "srv": "controlla tutti i 32 byte",
          "tag": "?? ?? ?? … (32 byte)"
        },
        "metrics": [
          {
            "label": "Fuga di timing",
            "value": "nessuna"
          }
        ],
        "flows": [
          "tentativo",
          "401",
          "Δt = 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Il tuo codice Node.js fa `if (receivedTag === expectedTag)` per verificare un HMAC. Cosa dovresti cambiare?",
        "options": [
          "Niente: === è esatto",
          "Usare crypto.timingSafeEqual sui due buffer",
          "Passare da HMAC-SHA256 a HMAC-SHA512",
          "Aggiungere un ritardo casuale prima di ogni risposta"
        ],
        "why": "=== può fermarsi al primo carattere diverso e far trapelare il timing. Un confronto a tempo costante elimina la fuga; i ritardi casuali aggiungono solo rumore che la media elimina."
      }
    ]
  }
});
