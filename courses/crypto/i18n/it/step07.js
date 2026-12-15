// Italiano: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "bit-flipping": {
    "title": "Invertire bit senza la chiave",
    "summary": "Un attaccante trasforma un bonifico cifrato da $100 in $900 invertendo un bit del testo cifrato AES-CTR; con AES-GCM il tag se ne accorge.",
    "nodes": {
      "app": {
        "label": "App bancaria",
        "sub": "invia amount=$100"
      },
      "mal": {
        "label": "Mallory",
        "sub": "sulla rete",
        "tag": "attaccante"
      },
      "srv": {
        "label": "Server della banca",
        "sub": "decifra, poi paga"
      },
      "note": {
        "label": "Byte 8: \"1\" → \"9\"",
        "sub": "0x31 ⊕ 0x39 = 0x08: inverti un bit"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Un bonifico cifrato",
        "text": [
          "Un'app bancaria invia <code>amount=$100</code> cifrato con AES-CTR e nient'altro. Mallory, sulla rete, non può leggerlo.",
          "La cifratura dà <b>riservatezza</b>. Ferma anche le modifiche?"
        ],
        "metrics": [
          {
            "label": "Bonifico",
            "value": "$100"
          },
          {
            "label": "Controllo integrità",
            "value": "nessuno"
          }
        ],
        "flows": [
          "testo cifrato"
        ]
      },
      {
        "title": "Sa dove si trova l'importo",
        "text": [
          "Il formato è pubblico: le cifre iniziano al byte 8. In CTR, testo in chiaro = testo cifrato ⊕ keystream, quindi invertire un bit del cifrato inverte lo stesso bit del testo in chiaro.",
          "Un cifrario che si può modificare così è <b>malleabile</b>."
        ],
        "callout": "amount=$100 · il byte 8 è \"1\""
      },
      {
        "title": "Uno XOR, nessuna chiave",
        "text": [
          "In ASCII \"1\" è 0x31 e \"9\" è 0x39; differiscono solo nel bit 0x08. Mallory mette in XOR il byte 8 del cifrato con 0x08 e inoltra il messaggio.",
          "È un <b>attacco di bit-flipping</b>: nessuna chiave, nessuna decifratura."
        ],
        "flows": [
          "byte 8 ⊕ 0x08"
        ]
      },
      {
        "title": "Il server paga $900",
        "text": [
          "Il server decifra e legge <code>amount=$900</code>. Niente sembra strano: i byte si decifrano senza errori.",
          "Senza un controllo di <b>integrità</b>, il server non distingue un messaggio modificato da uno vero."
        ],
        "takeaway": "La sola cifratura nasconde i dati; non li protegge dalle modifiche.",
        "subs": {
          "srv": "pagato amount=$900"
        },
        "metrics": [
          {
            "label": "Inviati",
            "value": "$100"
          },
          {
            "label": "Pagati",
            "value": "$900"
          }
        ],
        "flows": [
          "byte 8 ⊕ 0x08"
        ]
      },
      {
        "title": "AES-GCM: il tag se ne accorge",
        "text": [
          "Con AES-GCM l'app aggiunge un <b>tag di autenticazione</b> da 16 byte, calcolato con la chiave sul testo cifrato. Il bit invertito da Mallory non corrisponde più al tag, e lei non può crearne uno nuovo.",
          "Il server controlla prima il tag e rifiuta il messaggio."
        ],
        "takeaway": "Usa la cifratura autenticata (AEAD): qualsiasi bit modificato fa fallire il controllo del tag.",
        "subs": {
          "app": "AES-GCM + tag da 16 byte",
          "srv": "tag ✗ → rifiutato"
        },
        "metrics": [
          {
            "label": "Pagati",
            "value": "$0"
          },
          {
            "label": "Tag",
            "value": "128 bit"
          }
        ],
        "flows": [
          "dati + tag",
          "modificato + vecchio tag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un'app cifra JSON solo con AES-CTR. Un attaccante sa che il campo \"admin\":false sta a un offset fisso. Cosa può fare?",
        "options": [
          "Niente senza la chiave",
          "Invertire dei bit per cambiarlo in un altro valore della stessa lunghezza",
          "Leggere tutto il JSON",
          "Recuperare la chiave dall'offset"
        ],
        "why": "CTR è malleabile: mettere in XOR il testo cifrato con (vecchio ⊕ nuovo) cambia il testo in chiaro in modo prevedibile. Ecco perché \"false\" potrebbe diventare \"true \" (stessa lunghezza) senza la chiave."
      },
      {
        "q": "Perché AES-GCM ferma la modifica $100 → $900?",
        "options": [
          "Usa un keystream diverso",
          "Nasconde dove si trova l'importo",
          "Il destinatario controlla un tag con chiave sul testo cifrato prima di usarlo",
          "Cifra due volte"
        ],
        "why": "Il tag dipende da ogni bit del testo cifrato e dalla chiave. L'attaccante non può calcolare un tag valido per il messaggio modificato, quindi viene rifiutato."
      }
    ]
  },
  "chacha20-poly1305": {
    "title": "ChaCha20-Poly1305",
    "summary": "Un telefono economico senza hardware AES apre una connessione TLS con ChaCha20-Poly1305: un veloce cifrario a flusso software più un MAC monouso, impacchettati in un solo AEAD.",
    "nodes": {
      "phone": {
        "label": "Telefono economico",
        "sub": "niente istruzioni AES"
      },
      "cha": {
        "label": "ChaCha20",
        "sub": "20 round di add, rotate, XOR",
        "tag": "cifrario a flusso"
      },
      "poly": {
        "label": "Poly1305",
        "sub": "MAC monouso",
        "tag": "MAC"
      },
      "srv": {
        "label": "Web server",
        "sub": "TLS 1.3"
      }
    },
    "edges": {
      "p-c": "chiave, nonce, dati",
      "c-s": "testo cifrato",
      "c-p": "chiave monouso",
      "p-s": "tag da 16 byte"
    },
    "steps": [
      {
        "title": "Un telefono senza hardware AES",
        "text": [
          "La maggior parte dei chip di laptop e smartphone di fascia alta ha le <b>istruzioni AES</b>, quindi AES-GCM è quasi gratis. Questo telefono economico non le ha.",
          "In software AES è lento, e le versioni veloci basate su tabelle possono far trapelare bit della chiave tramite il timing della cache."
        ],
        "metrics": [
          {
            "label": "Hardware AES",
            "value": "no"
          },
          {
            "label": "Serve",
            "value": "AEAD veloce e sicuro"
          }
        ]
      },
      {
        "title": "ChaCha20 crea il keystream",
        "text": [
          "<b>ChaCha20</b> è un cifrario a flusso. Mescola una chiave da 256 bit, un nonce da 96 bit e un contatore di blocco con 20 round di addizione, rotazione e XOR a 32 bit.",
          "Escono blocchi di keystream da 64 byte, messi in XOR con i dati, come in CTR."
        ],
        "metrics": [
          {
            "label": "Chiave",
            "value": "256 bit"
          },
          {
            "label": "Nonce",
            "value": "96 bit"
          }
        ]
      },
      {
        "title": "Poly1305 crea il tag di questo messaggio",
        "text": [
          "Il primo blocco di ChaCha20 (contatore 0) non serve per i dati; diventa una nuova chiave da 32 byte per <b>Poly1305</b>.",
          "Poly1305 è un MAC monouso: trasforma header e testo cifrato in un tag da 16 byte. La sua chiave non viene mai riusata, ed è questo che lo rende sicuro."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "128 bit"
          }
        ]
      },
      {
        "title": "Un solo pacchetto: cifratura autenticata",
        "text": [
          "Il server ricostruisce la chiave Poly1305, ricalcola il tag e confronta. Un solo bit cambiato ovunque e il record viene scartato prima di decifrare.",
          "Cifrario più MAC, combinati in un ordine fisso e sicuro, sono un <b>AEAD</b>."
        ],
        "takeaway": "ChaCha20-Poly1305 = cifrario a flusso + MAC monouso, venduti come un solo AEAD.",
        "subs": {
          "srv": "tag ✓ → decifra"
        }
      },
      {
        "title": "Perché piace a telefoni e VPN",
        "text": [
          "Addizione, rotazione e XOR sono veloci e a tempo costante su qualsiasi CPU, quindi niente tabelle e niente fughe di timing. Sui chip senza hardware AES batte di gran lunga AES-GCM in software.",
          "È standard in <b>TLS 1.3</b>, WireGuard e SSH. Stessa regola di GCM: mai ripetere un nonce con la stessa chiave."
        ],
        "takeaway": "Con hardware AES, AES-GCM; senza, ChaCha20-Poly1305. Entrambi sono AEAD.",
        "subs": {
          "phone": "sceglie ChaCha20"
        },
        "metrics": [
          {
            "label": "Chiave / nonce / tag",
            "value": "256 / 96 / 128 bit"
          },
          {
            "label": "Fughe di timing",
            "value": "nessuna per design"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Da dove prende Poly1305 la sua chiave per ogni messaggio?",
        "options": [
          "Riusa direttamente la chiave di ChaCha20",
          "Dal primo blocco di keystream ChaCha20 per quel nonce",
          "Dal certificato del server",
          "Non ha chiave"
        ],
        "why": "Il blocco 0 di ChaCha20 con il nonce del messaggio dà una nuova chiave monouso. Poly1305 è sicuro solo se ogni chiave si usa una volta."
      },
      {
        "q": "Un server supporta AES-256-GCM e ChaCha20-Poly1305. Quale dovrebbe preferire un telefono economico senza istruzioni AES?",
        "options": [
          "AES-256-GCM: più grande è più sicuro",
          "ChaCha20-Poly1305: veloce e a tempo costante in software",
          "Nessuno dei due: usa AES-CBC",
          "Quello con il nonce più corto"
        ],
        "why": "Entrambi sono AEAD robusti. Senza AES hardware, ChaCha20-Poly1305 è più veloce ed evita fughe di cache-timing, ed è per questo che client TLS come questo lo preferiscono."
      }
    ]
  },
  "padding-oracle": {
    "title": "Il padding oracle",
    "summary": "Un server che risponde \"padding errato\" in modo diverso da \"sessione errata\" permette a un attaccante di decifrare un cookie AES-CBC byte per byte, senza chiave.",
    "nodes": {
      "att": {
        "label": "Attaccante",
        "sub": "ha copiato il cookie di una vittima",
        "tag": "attaccante"
      },
      "srv": {
        "label": "Web server",
        "sub": "cookie di sessione AES-CBC"
      },
      "pad": {
        "label": "Padding PKCS#7",
        "sub": "mancano 3 byte → 03 03 03"
      },
      "res": {
        "label": "Cookie in chiaro",
        "sub": "48 byte, tutti ignoti"
      }
    },
    "edges": {
      "a-r": "byte per byte"
    },
    "steps": [
      {
        "title": "Un cookie cifrato",
        "text": [
          "Un sito tiene la sessione in un cookie: 48 byte cifrati con AES-CBC, più un IV (il blocco iniziale casuale di CBC). L'attaccante ha copiato il cookie di una vittima ma non può leggerlo.",
          "Il server decifra qualsiasi cookie gli venga inviato. Questo lo rende un <b>servizio di decifratura</b> gratuito, se parla troppo."
        ],
        "metrics": [
          {
            "label": "Cookie",
            "value": "3 blocchi · 48 byte"
          },
          {
            "label": "Chiave nota",
            "value": "no"
          }
        ],
        "flows": [
          "cookie"
        ]
      },
      {
        "title": "CBC ha bisogno di padding",
        "text": [
          "CBC lavora su blocchi interi da 16 byte, quindi l'ultimo blocco viene riempito con il <b>padding</b>: N byte mancanti diventano N copie del byte N.",
          "Dopo aver decifrato, il server controlla quel padding prima di ogni altra cosa."
        ],
        "flows": [
          "ultimo blocco"
        ],
        "callout": "finisce 03 03 03 ✓ · finisce 03 07 03 ✗"
      },
      {
        "title": "Due errori diversi",
        "text": [
          "Un padding rotto restituisce \"padding error\". Un padding valido con spazzatura dentro restituisce \"invalid session\".",
          "Queste due risposte rivelano un fatto sui byte decifrati. Un server che lo rivela è un <b>padding oracle</b>."
        ],
        "takeaway": "Qualsiasi differenza osservabile (messaggio, codice di stato, timing) può essere l'oracle.",
        "flows": [
          "cookie alterato",
          "padding error"
        ],
        "callout": "500 padding error  contro  403 invalid session"
      },
      {
        "title": "Indovina un byte, al massimo 256 tentativi",
        "text": [
          "In CBC, il blocco cifrato precedente viene messo in XOR con il testo in chiaro successivo. L'attaccante cambia il suo ultimo byte, provando da 0 a 255.",
          "Quando la risposta diventa \"invalid session\", quel byte si è decifrato in <code>01</code>: padding valido. Uno XOR dà poi il <b>vero byte in chiaro</b>."
        ],
        "subs": {
          "res": "47 ignoti · 1 byte trovato"
        },
        "metrics": [
          {
            "label": "Richieste per questo byte",
            "value": "≤ 256"
          }
        ],
        "flows": [
          "prova 0x00…0xff",
          "invalid session",
          "1 byte"
        ]
      },
      {
        "title": "Ripeti per ogni byte",
        "text": [
          "Poi l'attaccante punta al padding <code>02 02</code>, poi <code>03 03 03</code>, spostandosi di un byte a sinistra ogni volta, blocco dopo blocco.",
          "L'intero cookie cade in al massimo 48 × 256 = 12.288 richieste: minuti di traffico <b>automatizzato</b>."
        ],
        "subs": {
          "res": "user=ana;role=admin;sid=8f1c…"
        },
        "metrics": [
          {
            "label": "Richieste max",
            "value": "12.288"
          },
          {
            "label": "Chiave necessaria",
            "value": "no"
          }
        ],
        "flows": [
          null,
          null,
          "byte dopo"
        ]
      },
      {
        "title": "La soluzione: controlla prima un tag",
        "text": [
          "Con un AEAD come AES-GCM non c'è padding, e il tag si controlla prima di decifrare. Ogni cookie alterato fallisce allo stesso modo, quindi non c'è niente da imparare.",
          "Restituisci anche un <b>errore uniforme</b>, con lo stesso timing, per ogni fallimento."
        ],
        "takeaway": "Autentica prima di decifrare, e fallisci sempre allo stesso modo.",
        "subs": {
          "srv": "AES-GCM: prima il tag"
        },
        "metrics": [
          {
            "label": "Errori distinti",
            "value": "1"
          },
          {
            "label": "Byte rivelati",
            "value": "0"
          }
        ],
        "flows": [
          "cookie alterato",
          "tag ✗ (sempre)"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un server CBC restituisce HTTP 500 per un padding errato e HTTP 200 con \"accedi di nuovo\" per una sessione errata. È un padding oracle?",
        "options": [
          "No: nessuno dei due messaggi parla di padding",
          "Sì: i codici di stato sono diversi, ed è tutto ciò che serve all'attaccante",
          "Solo se l'attaccante conosce la chiave",
          "No: HTTPS nasconde il codice di stato"
        ],
        "why": "L'oracle è qualsiasi differenza osservabile tra \"padding non valido\" e \"padding valido\". Codici, messaggi o tempi di risposta diversi contano tutti."
      },
      {
        "q": "Più o meno quante richieste servono, al massimo, per decifrare un cookie CBC da 32 byte tramite un padding oracle?",
        "options": [
          "32",
          "256",
          "8.192",
          "2¹²⁸"
        ],
        "why": "Fino a 256 tentativi per byte: 32 × 256 = 8.192. Procedere un byte alla volta trasforma una ricerca impossibile in una piccola."
      }
    ]
  }
});
