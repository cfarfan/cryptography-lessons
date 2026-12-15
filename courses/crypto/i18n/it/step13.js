// Italiano: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "quantum-threat": {
    "title": "Cosa rompe un computer quantistico",
    "summary": "Il traffico registrato nel 2025 potrebbe essere aperto anni dopo: l'algoritmo di Shor rompe lo scambio di chiavi, mentre Grover scalfisce appena AES-256.",
    "nodes": {
      "conn": {
        "label": "Sessione TLS",
        "sub": "X25519 + AES-256-GCM",
        "tag": "2025"
      },
      "eve": {
        "label": "Registratore",
        "sub": "salva traffico cifrato",
        "tag": "attaccante"
      },
      "qc": {
        "label": "Computer quantistico",
        "sub": "grande, con correzione d'errore",
        "tag": "futuro"
      },
      "kx": {
        "label": "Scambio X25519",
        "sub": "RSA ed ECC allo stesso modo",
        "tag": "chiave pubblica"
      },
      "aes": {
        "label": "AES-256",
        "sub": "cifrario simmetrico",
        "tag": "simmetrico"
      },
      "plain": {
        "label": "Testo in chiaro",
        "sub": "email, cartelle, chat"
      }
    },
    "edges": {
      "c-e": "copia",
      "e-q": "registrazione",
      "q-k": "Shor",
      "q-a": "Grover",
      "k-p": "chiave di sessione"
    },
    "steps": [
      {
        "title": "Sicuro oggi",
        "text": [
          "La sessione TLS del portale di un ospedale usa X25519 per concordare una chiave e AES-256-GCM per i dati.",
          "Rompere l'uno o l'altro su un computer normale richiede circa 2¹²⁸ passi o più: molto oltre qualsiasi attaccante <b>classico</b>."
        ],
        "metrics": [
          {
            "label": "Attacco classico",
            "value": "≥ 2¹²⁸ passi"
          }
        ]
      },
      {
        "title": "Raccogli ora",
        "text": [
          "Un attaccante non può leggere il traffico, quindi si limita a registrarlo. Lo storage costa poco ed è paziente.",
          "È l'<b>harvest now, decrypt later</b>: la registrazione del 2025 aspetta uno strumento migliore."
        ],
        "subs": {
          "eve": "registrato nel 2025"
        },
        "flows": [
          "testo cifrato"
        ]
      },
      {
        "title": "Shor rompe lo scambio di chiavi",
        "text": [
          "Un grande computer quantistico che esegue l'<b>algoritmo di Shor</b> risolve in modo efficiente fattorizzazione e logaritmi discreti, anche sulle curve ellittiche.",
          "RSA, X25519, ECDSA: cadono tutti gli schemi a chiave pubblica visti finora nel corso. Lo scambio di chiavi registrato cede il suo segreto."
        ],
        "subs": {
          "kx": "rotto da Shor"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "rotti"
          }
        ],
        "flows": [
          "registrazione",
          "Shor"
        ]
      },
      {
        "title": "Grover dimezza soltanto AES",
        "text": [
          "L'<b>algoritmo di Grover</b> accelera la ricerca a forza bruta, ma solo di una radice quadrata. Una chiave da 256 bit richiede ancora circa 2¹²⁸ passi quantistici.",
          "AES-256 e SHA-256 restano sicuri. AES-128 scende a 2⁶⁴ sulla carta, un motivo in più per preferire chiavi da 256 bit."
        ],
        "takeaway": "Il quantistico rompe la matematica a chiave pubblica; alla crittografia simmetrica bastano chiavi più grandi.",
        "subs": {
          "aes": "ancora ~2¹²⁸ passi"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "rotti"
          },
          {
            "label": "AES-256",
            "value": "restano ~2¹²⁸"
          }
        ],
        "flows": [
          "Grover"
        ]
      },
      {
        "title": "Decifra dopo",
        "text": [
          "Che AES sia robusto non aiuta: la chiave AES è uscita dallo scambio rotto, quindi l'attaccante la deriva e legge il traffico del 2025.",
          "I dati che devono restare segreti per 10+ anni sono a rischio <b>già oggi</b>, quindi è lo scambio di chiavi che deve passare per primo al post-quantum."
        ],
        "takeaway": "Il traffico registrato è sicuro quanto il suo scambio di chiavi. Sistema prima lo scambio di chiavi.",
        "subs": {
          "plain": "traffico 2025, leggibile"
        },
        "flows": [
          "chiave AES"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Quale di questi è più minacciato da un grande computer quantistico?",
        "options": [
          "La cifratura di file AES-256",
          "Gli hash SHA-256",
          "Uno scambio di chiavi ECDH registrato l'anno scorso",
          "Una password casuale di 30 caratteri"
        ],
        "why": "L'algoritmo di Shor rompe del tutto la matematica di curve ellittiche e RSA. Grover si limita a fare la radice quadrata della forza bruta, quindi chiavi simmetriche e hash da 256 bit mantengono un ampio margine."
      },
      {
        "q": "Computer quantistici abbastanza grandi da eseguire Shor non esistono ancora. Perché passare adesso a uno scambio di chiavi post-quantum?",
        "options": [
          "Perché AES si romperà per primo",
          "Perché il traffico registrato oggi potrà essere decifrato quando esisteranno",
          "Perché i computer classici possono già eseguire Shor"
        ],
        "why": "Harvest now, decrypt later: tutto ciò che deve restare segreto oltre l'arrivo di una macchina del genere è già esposto, se è stato registrato."
      }
    ]
  },
  "ml-kem": {
    "title": "ML-KEM e scambio di chiavi ibrido",
    "summary": "Ora i browser inviano una share X25519 e una chiave ML-KEM-768 nello stesso ClientHello, così un attaccante dovrebbe romperle entrambe.",
    "nodes": {
      "browser": {
        "label": "Browser",
        "sub": "ClientHello"
      },
      "server": {
        "label": "Web server",
        "sub": "ServerHello"
      },
      "kem": {
        "label": "ML-KEM-768",
        "sub": "KEM basato su reticoli",
        "tag": "FIPS 203"
      },
      "comb": {
        "label": "Combina",
        "sub": "entrambi i segreti → HKDF",
        "tag": "ibrido"
      }
    },
    "edges": {
      "c-s": "chiave di incaps.",
      "s-c": "testo cifrato"
    },
    "steps": [
      {
        "title": "Un nuovo standard: ML-KEM",
        "text": [
          "Ad agosto 2024 il NIST ha pubblicato FIPS 203: <b>ML-KEM</b>, uno scambio di chiavi basato su problemi di reticoli che nessun algoritmo quantistico noto risolve in modo efficiente.",
          "ML-KEM-768, la taglia media, è quella usata dai browser."
        ],
        "metrics": [
          {
            "label": "Standard",
            "value": "FIPS 203"
          },
          {
            "label": "Anno",
            "value": "2024"
          }
        ]
      },
      {
        "title": "Come funziona un KEM",
        "text": [
          "Il browser invia una chiave di incapsulamento. Il server sceglie un segreto casuale e lo chiude in un testo cifrato con quella chiave; solo il browser può aprirlo.",
          "È un <b>key encapsulation mechanism</b>: entrambi finiscono con lo stesso segreto da 32 byte."
        ],
        "subs": {
          "browser": "decapsula → 32 B",
          "server": "incapsula → 32 B"
        },
        "flows": [
          "chiave",
          "testo cifrato"
        ]
      },
      {
        "title": "Il prezzo: la dimensione",
        "text": [
          "Una chiave di incapsulamento ML-KEM-768 è di 1.184 byte e il testo cifrato di 1.088. X25519 invia 32 byte per direzione.",
          "L'handshake cresce di oltre 2 KB, e il ClientHello potrebbe non stare più in un solo pacchetto. Calcolarlo è veloce; il costo è la <b>banda</b>."
        ],
        "labels": {
          "c-s": "1.184 B",
          "s-c": "1.088 B"
        },
        "metrics": [
          {
            "label": "Chiave ML-KEM",
            "value": "1.184 B"
          },
          {
            "label": "Testo cifrato",
            "value": "1.088 B"
          },
          {
            "label": "X25519",
            "value": "32 B"
          }
        ],
        "flows": [
          "1.184 B",
          "1.088 B"
        ]
      },
      {
        "title": "Ibrido: invia entrambi",
        "text": [
          "I browser usano <b>X25519MLKEM768</b>: una sola key share che contiene sia una chiave ML-KEM sia un punto X25519 (1.216 byte), con una risposta da 1.120.",
          "Ogni parte ottiene due segreti e li passa entrambi a HKDF."
        ],
        "labels": {
          "c-s": "1.216 B",
          "s-c": "1.120 B"
        },
        "flows": [
          "ML-KEM + X25519",
          "ct + X25519",
          null,
          null
        ]
      },
      {
        "title": "Rompile entrambe, o niente",
        "text": [
          "Un computer quantistico rompe X25519 ma non ML-KEM. Un difetto inatteso nel giovane ML-KEM lascia comunque in piedi X25519.",
          "La chiave di sessione resta sicura a meno che non cadano <b>entrambi</b>. I principali browser l'hanno attivato di default a partire dal 2024."
        ],
        "takeaway": "Scambio di chiavi ibrido: matematica nuova per il futuro, matematica collaudata come rete di sicurezza.",
        "subs": {
          "comb": "sicuro se non cadono entrambi"
        },
        "metrics": [
          {
            "label": "Attaccante quantistico",
            "value": "bloccato"
          },
          {
            "label": "Difetto in ML-KEM",
            "value": "coperto"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Perché i browser combinano X25519 con ML-KEM invece di passare al solo ML-KEM?",
        "options": [
          "ML-KEM è troppo lento da calcolare",
          "Se ML-KEM si rivela difettoso, X25519 protegge comunque la sessione",
          "X25519 è sicuro contro i computer quantistici",
          "TLS richiede due scambi di chiavi"
        ],
        "why": "Ibrido significa che un attaccante deve romperli entrambi. X25519 è ben studiato contro gli attacchi classici; ML-KEM copre quello quantistico."
      },
      {
        "q": "Più o meno quanto è più grande la key share ibrida del client rispetto al semplice X25519?",
        "options": [
          "Circa 2×",
          "Circa 10×",
          "Circa 38×",
          "Della stessa dimensione"
        ],
        "why": "La sola chiave di incapsulamento ML-KEM-768 è di 1.184 byte; aggiungi il punto X25519 da 32 byte e la share è di 1.216 byte: 38 volte i 32 byte del solo X25519."
      }
    ]
  }
});
