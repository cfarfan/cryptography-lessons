// Italiano: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "sign-verify": {
    "title": "Firma con la privata, verifica con la pubblica",
    "summary": "Un fornitore firma un aggiornamento software; ogni laptop lo verifica con la chiave pubblica del fornitore, così un mirror che cambia un solo byte viene scoperto.",
    "nodes": {
      "upd": {
        "label": "Aggiornamento 2.4",
        "sub": "app-2.4.pkg · 80 MB"
      },
      "hash": {
        "label": "SHA-256",
        "sub": "digest da 32 byte",
        "tag": "hash"
      },
      "sign": {
        "label": "Firma",
        "sub": "chiave privata fornitore",
        "tag": "fornitore"
      },
      "mirror": {
        "label": "Mirror di download",
        "sub": "gestito da terzi",
        "tag": "mirror"
      },
      "laptop": {
        "label": "Laptop",
        "sub": "ha la chiave pubblica"
      },
      "verify": {
        "label": "Verifica",
        "sub": "hash del file, controlla firma",
        "tag": "updater"
      }
    },
    "edges": {
      "u-m": "file",
      "s-m": "firma",
      "m-l": "file + firma"
    },
    "steps": [
      {
        "title": "Gli aggiornamenti passano per mani estranee",
        "text": [
          "Un fornitore rilascia un aggiornamento da 80 MB. Arriva a milioni di laptop attraverso mirror di download che il fornitore non gestisce.",
          "Ogni laptop deve installarlo solo se è <b>esattamente</b> ciò che il fornitore ha costruito."
        ],
        "metrics": [
          {
            "label": "Aggiornamento",
            "value": "80 MB"
          }
        ],
        "flows": [
          "file",
          "file"
        ]
      },
      {
        "title": "Prima calcola l'hash del file",
        "text": [
          "Firmare direttamente 80 MB sarebbe lento, quindi il fornitore prima ne calcola l'hash con SHA-256.",
          "Il <b>digest</b> da 32 byte rappresenta tutto il file: cambia un byte qualsiasi e il digest cambia del tutto."
        ],
        "metrics": [
          {
            "label": "Digest",
            "value": "32 B"
          }
        ],
        "flows": [
          "80 MB"
        ]
      },
      {
        "title": "Firma il digest con la chiave privata",
        "text": [
          "Il fornitore firma il digest con la sua chiave privata. Il risultato è una <b>firma</b>: 64 byte con Ed25519 o ECDSA P-256.",
          "Solo la chiave privata può crearla. La firma viaggia accanto al file."
        ],
        "metrics": [
          {
            "label": "Firma",
            "value": "64 B"
          }
        ],
        "flows": [
          "digest",
          "firma"
        ]
      },
      {
        "title": "Chiunque abbia la chiave pubblica può verificare",
        "text": [
          "Il laptop è arrivato con la chiave pubblica del fornitore già integrata. Calcola l'hash del file ricevuto e verifica la firma su quel digest.",
          "Coincidono, quindi l'aggiornamento è <b>autentico</b> e viene installato."
        ],
        "takeaway": "La chiave privata firma, la pubblica verifica. Chiunque può controllare; solo uno può firmare.",
        "flows": [
          "file + firma",
          "valida"
        ]
      },
      {
        "title": "Un byte cambiato, e la verifica fallisce",
        "text": [
          "Un mirror compromesso infila un malware, modificando il file. Il digest del laptop non corrisponde più a quello firmato, quindi il controllo fallisce e l'aggiornamento viene <b>rifiutato</b>.",
          "L'attaccante non può firmare il nuovo file: servirebbe la chiave privata del fornitore."
        ],
        "takeaway": "Una firma lega i byte esatti a chi ha la chiave. Qualsiasi modifica la rompe.",
        "subs": {
          "mirror": "compromesso · 1 byte diverso",
          "verify": "non valida · rifiutato"
        },
        "metrics": [
          {
            "label": "Byte cambiati",
            "value": "1"
          },
          {
            "label": "Installato",
            "value": "no"
          }
        ],
        "flows": [
          "manomesso",
          "non valida"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un'attaccante sul mirror sostituisce sia l'aggiornamento sia la sua firma, firmando il falso con la propria chiave privata. Cosa fa il laptop?",
        "options": [
          "Lo installa: il file e la sua firma coincidono",
          "Lo rifiuta: la firma non si verifica con la chiave pubblica del fornitore integrata nel laptop",
          "Lo installa se l'hash SHA-256 nel download coincide",
          "Chiede al mirror quale chiave l'ha firmato"
        ],
        "why": "Una firma conta solo se si verifica con una chiave di cui ti fidi già. Il laptop verifica con la chiave pubblica del fornitore, non con una chiave qualsiasi arrivata insieme al download."
      },
      {
        "q": "Un mirror pubblica l'aggiornamento del fornitore con accanto un hash SHA-256 corrispondente, ma senza firma. Perché è più debole?",
        "options": [
          "SHA-256 è rotto",
          "Chi modifica il file può modificare anche l'hash pubblicato",
          "Gli hash sono troppo lunghi da confrontare"
        ],
        "why": "Un hash da solo non ha nessuna chiave dietro. Una firma si può produrre solo con la chiave privata, quindi un attaccante non può ricrearla."
      }
    ]
  },
  "ecdsa-nonce": {
    "title": "Riusare il nonce ECDSA rivela la chiave privata",
    "summary": "Il server di firma di un produttore di console usava lo stesso nonce segreto per ogni firma; due firme sono bastate per ricavare la chiave privata.",
    "nodes": {
      "signer": {
        "label": "Server di firma",
        "sub": "chiave d · nonce k",
        "tag": "produttore console"
      },
      "sig1": {
        "label": "Firma 1",
        "sub": "gioco A · (r, s₁)"
      },
      "sig2": {
        "label": "Firma 2",
        "sub": "gioco B · (r, s₂)"
      },
      "eve": {
        "label": "Attaccante",
        "sub": "raccoglie firme pubbliche",
        "tag": "attaccante"
      },
      "kn": {
        "label": "Nonce k",
        "sub": "giocattolo: k = 17",
        "tag": "recuperato"
      },
      "dn": {
        "label": "Chiave privata d",
        "sub": "giocattolo: d = 42",
        "tag": "recuperata"
      }
    },
    "edges": {
      "e-k": "sottrai",
      "k-d": "risolvi"
    },
    "steps": [
      {
        "title": "Ogni firma ECDSA richiede un segreto nuovo",
        "text": [
          "Una firma ECDSA è una coppia di numeri (r, s). r viene dal punto k·G; s mescola k, l'hash del messaggio h e la chiave privata d: s = (h + r·d) / k.",
          "k è il <b>nonce</b>. Deve essere casuale, segreto e mai usato due volte."
        ],
        "metrics": [
          {
            "label": "Numeri giocattolo",
            "value": "mod 101"
          }
        ]
      },
      {
        "title": "Un firmatario difettoso riusa k",
        "text": [
          "Questo server di firma usava lo stesso k per ogni firma. Stesso k significa stesso punto k·G, quindi lo stesso r compare in ogni firma.",
          "Chiunque può notare l'<b>r ripetuto</b>. Valori giocattolo: r = 23, s₁ = 99 (gioco A), s₂ = 66 (gioco B)."
        ],
        "subs": {
          "sig1": "A · r = 23, s₁ = 99",
          "sig2": "B · r = 23, s₂ = 66"
        },
        "flows": [
          "r = 23",
          "r = 23"
        ]
      },
      {
        "title": "Le firme sono pubbliche",
        "text": [
          "Le firme sono dentro ogni gioco, e gli hash dei giochi A e B sono facili da calcolare: giocattolo h₁ = 10, h₂ = 55.",
          "Ora l'attaccante ha due equazioni con le stesse due incognite, k e d. È un <b>sistema risolvibile</b>."
        ],
        "subs": {
          "eve": "h₁ = 10, h₂ = 55"
        },
        "flows": [
          "r, s₁, h₁",
          "r, s₂, h₂"
        ]
      },
      {
        "title": "Sottrai per ottenere k",
        "text": [
          "Sottrai le due equazioni e d si annulla: s₁ − s₂ = (h₁ − h₂) / k.",
          "Quindi k = (h₁ − h₂) / (s₁ − s₂). Giocattolo: (10 − 55) / (99 − 66) mod 101 = 17. Il <b>nonce</b> segreto è svelato."
        ],
        "flows": [
          "k = 17"
        ],
        "callout": "k = (h₁ − h₂) / (s₁ − s₂)"
      },
      {
        "title": "Poi la chiave privata",
        "text": [
          "Noto k, riordina una qualsiasi delle due firme: d = (s·k − h) / r.",
          "Giocattolo: (99·17 − 10) / 23 mod 101 = 42. È la <b>chiave privata</b>. Ora l'attaccante può firmare qualsiasi cosa come il produttore della console."
        ],
        "metrics": [
          {
            "label": "Firme necessarie",
            "value": "2"
          }
        ],
        "flows": [
          "d = 42"
        ],
        "callout": "d = (s₁·k − h₁) / r"
      },
      {
        "title": "È successo a una console di gioco",
        "text": [
          "Nel 2010 dei ricercatori hanno mostrato che il server di firma del codice di una console usava un k costante. Hanno recuperato la chiave, e chiunque poteva firmare software che la console avrebbe eseguito.",
          "Anche pochi <b>bit distorti</b> in k fanno trapelare d su molte firme, tramite attacchi a reticolo."
        ],
        "takeaway": "ECDSA: un nonce ripetuto espone la chiave privata. k deve essere unico e segreto.",
        "subs": {
          "signer": "chiave d trapelata"
        }
      }
    ],
    "quiz": [
      {
        "q": "Vedi due firme ECDSA della stessa chiave con lo stesso valore di r. Cosa ti dice?",
        "options": [
          "Niente; r è comunque pubblico",
          "Lo stesso nonce k è stato riusato, quindi si può calcolare la chiave privata",
          "I due messaggi erano identici",
          "Le firme non sono valide"
        ],
        "why": "r dipende solo da k. Un r ripetuto significa un k ripetuto, e due firme con lo stesso k danno due equazioni che si risolvono per k e poi per d."
      },
      {
        "q": "Un team genera k da un contatore (1, 2, 3, …) così non si ripete mai. È sicuro?",
        "options": [
          "Sì, k non si ripete mai",
          "No, k deve anche essere segreto e imprevedibile; un k noto rivela d da una sola firma",
          "Solo se il contatore parte da un numero grande"
        ],
        "why": "Noto k, d = (s·k − h)/r da una sola firma. Il nonce deve essere unico, segreto e casuale uniforme (o derivato in modo deterministico, come fanno RFC 6979 ed EdDSA)."
      }
    ]
  },
  "ed25519": {
    "title": "Ed25519",
    "summary": "Crei una chiave SSH con ssh-keygen -t ed25519: il nonce viene da un hash invece che da un generatore casuale, le chiavi sono di 32 byte e le firme di 64.",
    "nodes": {
      "priv": {
        "label": "Chiave privata",
        "sub": "seed da 32 byte",
        "tag": "segreto"
      },
      "msg": {
        "label": "Dati di login",
        "sub": "sessione SSH da firmare"
      },
      "rng": {
        "label": "Generatore casuale",
        "sub": "ECDSA lo usa ogni volta"
      },
      "nonce": {
        "label": "Nonce",
        "sub": "ECDSA: k casuale",
        "tag": "per firma"
      },
      "sig": {
        "label": "Firma",
        "sub": "R ‖ S · 64 byte"
      },
      "server": {
        "label": "Server SSH",
        "sub": "authorized_keys"
      }
    },
    "edges": {
      "r-n": "k casuale",
      "n-s": "r"
    },
    "steps": [
      {
        "title": "ECDSA scommette sul generatore casuale",
        "text": [
          "ECDSA ha bisogno di un nonce casuale nuovo per ogni firma. Un generatore debole (una VM clonata, una libreria difettosa) può far trapelare la chiave.",
          "Stai creando una chiave SSH e vuoi eliminare del tutto questo <b>modo di fallire</b>."
        ]
      },
      {
        "title": "EdDSA arriva al nonce con un hash",
        "text": [
          "Ed25519 calcola il nonce come SHA-512 di una metà segreta della chiave hashata più il messaggio. Nessun generatore casuale al momento della firma.",
          "Stesso messaggio, stesso nonce; messaggio diverso, nonce diverso. Questo <b>nonce deterministico</b> non può ripetersi per sbaglio."
        ],
        "takeaway": "Niente casualità durante la firma, quindi niente bug da casualità scadente.",
        "subs": {
          "nonce": "SHA-512(metà chiave ‖ msg)",
          "rng": "non serve"
        },
        "labels": {
          "r-n": "non usato"
        },
        "flows": [
          "metà chiave",
          "msg"
        ]
      },
      {
        "title": "Chiavi piccole, firme piccole",
        "text": [
          "Il nonce dà il punto R; la firma è R più un numero S: 64 byte in tutto.",
          "La chiave pubblica è di 32 byte. Ed25519 offre circa 128 bit di sicurezza sulla curva <b>edwards25519</b>, stesso campo di X25519."
        ],
        "metrics": [
          {
            "label": "Chiave pubblica",
            "value": "32 B"
          },
          {
            "label": "Firma",
            "value": "64 B"
          },
          {
            "label": "Sicurezza",
            "value": "~128 bit"
          }
        ],
        "flows": [
          "R"
        ]
      },
      {
        "title": "Login SSH con ssh-ed25519",
        "text": [
          "<code>ssh-keygen -t ed25519</code> scrive una riga pubblica come <code>ssh-ed25519 AAAAC3Nz…</code> che aggiungi al file <b>authorized_keys</b> del server.",
          "Al login il tuo laptop firma i dati della sessione; il server li verifica con quella chiave da 32 byte."
        ],
        "subs": {
          "server": "authorized_keys · OK"
        },
        "flows": [
          "firma"
        ],
        "callout": "ssh-ed25519 AAAAC3Nz… tu@laptop"
      },
      {
        "title": "Veloce e difficile da usare male",
        "text": [
          "Ed25519 firma e verifica in fretta ed è stato progettato per girare a <b>tempo costante</b>, così il timing non rivela la chiave.",
          "Per le nuove chiavi di firma è la scelta di default in SSH, ed è molto usato per firmare pacchetti e commit."
        ],
        "takeaway": "Ed25519: nonce deterministici, chiavi da 32 byte, firme da 64 byte."
      }
    ],
    "quiz": [
      {
        "q": "Firmi due volte lo stesso messaggio con la stessa chiave Ed25519. Cosa ottieni?",
        "options": [
          "Due firme diverse, per via di un nonce casuale",
          "La stessa firma entrambe le volte",
          "Un errore: i messaggi si possono firmare una volta sola"
        ],
        "why": "Il nonce è un hash della chiave e del messaggio, quindi gli stessi input danno lo stesso nonce e la stessa firma."
      },
      {
        "q": "Una flotta di VM è clonata da un solo snapshot, quindi i loro generatori casuali partono dallo stesso stato. Quali chiavi di firma sono più a rischio?",
        "options": [
          "Le chiavi Ed25519",
          "Le chiavi ECDSA che firmano con nonce casuali",
          "Entrambe allo stesso modo"
        ],
        "why": "Generatori clonati possono dare a due firme lo stesso k, ed ECDSA allora rivela la chiave. Ed25519 non usa il generatore durante la firma."
      }
    ]
  }
});
