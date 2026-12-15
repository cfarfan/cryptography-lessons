// Italiano: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "aes-blocks": {
    "title": "AES cifra blocchi da 16 byte",
    "summary": "Un report da 1 MB diventa 65.536 blocchi da 16 byte; AES trasforma ciascuno in un altro blocco da 16 byte con la chiave, in 10, 12 o 14 round.",
    "nodes": {
      "file": {
        "label": "Report.pdf",
        "sub": "1 MB = 1.048.576 byte"
      },
      "p1": {
        "label": "P1",
        "tag": "16 byte"
      },
      "p2": {
        "label": "P2"
      },
      "p3": {
        "label": "P3"
      },
      "pd": {
        "label": "…"
      },
      "pn": {
        "label": "P65.536"
      },
      "key": {
        "label": "Chiave",
        "sub": "128 bit"
      },
      "aes": {
        "label": "AES",
        "sub": "16 byte dentro, 16 fuori",
        "tag": "cifrario a blocchi"
      },
      "rounds": {
        "label": "Un round di AES",
        "sub": "SubBytes → ShiftRows → MixColumns → AddRoundKey"
      },
      "c1": {
        "label": "C1"
      },
      "c2": {
        "label": "C2"
      },
      "c3": {
        "label": "C3"
      },
      "cd": {
        "label": "…"
      },
      "cn": {
        "label": "C65.536"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Un file da 1 MB, una macchina da 16 byte",
        "text": [
          "Devi cifrare un report da 1 MB con AES. AES non vede mai un file: prende solo esattamente 16 byte (128 bit) alla volta.",
          "Quel pezzo fisso è la <b>dimensione del blocco</b>."
        ],
        "metrics": [
          {
            "label": "File",
            "value": "1.048.576 byte"
          },
          {
            "label": "Blocco AES",
            "value": "16 byte"
          }
        ]
      },
      {
        "title": "Taglia il file in blocchi",
        "text": [
          "Dividi il file in <b>blocchi</b> da 16 byte: 1.048.576 ÷ 16 = 65.536 blocchi.",
          "Un file la cui dimensione non è multipla di 16 riceve un padding, oppure si usa una modalità che non ne ha bisogno."
        ],
        "metrics": [
          {
            "label": "Blocchi",
            "value": "65.536"
          }
        ],
        "flows": [
          "dividi"
        ]
      },
      {
        "title": "Un blocco dentro, un blocco fuori",
        "text": [
          "Il blocco P1 e la chiave entrano in AES; esce il blocco C1, di nuovo esattamente 16 byte.",
          "Un <b>cifrario a blocchi</b> è un rimescolamento con chiave di tutti i 2<sup>128</sup> blocchi possibili: ogni chiave sceglie un rimescolamento reversibile, quindi la stessa chiave riporta C1 a P1."
        ],
        "takeaway": "Stessa dimensione in entrata e in uscita; solo la chiave può annullarlo.",
        "flows": [
          "P1",
          "chiave",
          "C1"
        ],
        "callout": "C1 = 3f a9 07 c2 … (16 byte)"
      },
      {
        "title": "Dentro: lo stesso round, ripetuto",
        "text": [
          "AES rimescola un blocco in <b>round</b>: sostituisce i byte, sposta le righe, mescola le colonne, aggiunge una chiave di round. Una chiave più lunga ha più round.",
          "Il blocco resta di 16 byte per ogni dimensione di chiave; cambiano solo la chiave e il numero di round."
        ],
        "subs": {
          "key": "128, 192 o 256 bit",
          "aes": "AES-128: 10 round"
        },
        "metrics": [
          {
            "label": "AES-128",
            "value": "10 round"
          },
          {
            "label": "AES-192",
            "value": "12 round"
          },
          {
            "label": "AES-256",
            "value": "14 round"
          }
        ],
        "flows": [
          "chiavi di round"
        ]
      },
      {
        "title": "Ora fallo 65.536 volte",
        "text": [
          "Ogni blocco passa per lo stesso AES con la stessa chiave. Con le istruzioni AES nella CPU, l'intero megabyte richiede circa un millisecondo o meno.",
          "Come legare i blocchi tra loro è il compito di una <b>modalità operativa</b>: le prossime lezioni."
        ],
        "takeaway": "AES è una macchina da 16 byte; una modalità la trasforma in un cifrario per file.",
        "metrics": [
          {
            "label": "Chiamate AES",
            "value": "65.536"
          },
          {
            "label": "Output",
            "value": "1.048.576 byte"
          }
        ],
        "flows": [
          "P2",
          "P3",
          "P65.536",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Passi da AES-128 ad AES-256. Cosa cambia?",
        "options": [
          "Il blocco cresce a 32 byte",
          "La chiave cresce a 256 bit e i round passano da 10 a 14",
          "Il testo cifrato diventa lungo il doppio",
          "Niente: i nomi sono marketing"
        ],
        "why": "AES usa sempre blocchi da 16 byte. Il numero nel nome è la dimensione della chiave, che stabilisce anche il numero di round: 10, 12 o 14."
      },
      {
        "q": "Quanti blocchi AES da 16 byte ha un messaggio da 64 KB (65.536 byte)?",
        "options": [
          "4.096",
          "65.536",
          "1.024",
          "16"
        ],
        "why": "Dividi la dimensione per quella del blocco: 65.536 ÷ 16 = 4.096 blocchi."
      }
    ]
  },
  "ecb-leaks": {
    "title": "ECB rivela gli schemi",
    "summary": "Una piccola icona sorridente cifrata blocco per blocco in modalità ECB mostra ancora il suo sorriso; CTR la trasforma in rumore.",
    "nodes": {
      "l00": {
        "label": "00"
      },
      "e00": {
        "label": "c4"
      },
      "t00": {
        "label": "9b"
      },
      "l01": {
        "label": "FF"
      },
      "e01": {
        "label": "7e"
      },
      "t01": {
        "label": "41"
      },
      "l02": {
        "label": "00"
      },
      "e02": {
        "label": "c4"
      },
      "t02": {
        "label": "e7"
      },
      "l03": {
        "label": "FF"
      },
      "e03": {
        "label": "7e"
      },
      "t03": {
        "label": "0d"
      },
      "l04": {
        "label": "00"
      },
      "e04": {
        "label": "c4"
      },
      "t04": {
        "label": "5a"
      },
      "l10": {
        "label": "00"
      },
      "e10": {
        "label": "c4"
      },
      "t10": {
        "label": "c3"
      },
      "l11": {
        "label": "FF"
      },
      "e11": {
        "label": "7e"
      },
      "t11": {
        "label": "28"
      },
      "l12": {
        "label": "00"
      },
      "e12": {
        "label": "c4"
      },
      "t12": {
        "label": "f6"
      },
      "l13": {
        "label": "FF"
      },
      "e13": {
        "label": "7e"
      },
      "t13": {
        "label": "73"
      },
      "l14": {
        "label": "00"
      },
      "e14": {
        "label": "c4"
      },
      "t14": {
        "label": "b0"
      },
      "l20": {
        "label": "00"
      },
      "e20": {
        "label": "c4"
      },
      "t20": {
        "label": "1e"
      },
      "l21": {
        "label": "00"
      },
      "e21": {
        "label": "c4"
      },
      "t21": {
        "label": "8c"
      },
      "l22": {
        "label": "00"
      },
      "e22": {
        "label": "c4"
      },
      "t22": {
        "label": "64"
      },
      "l23": {
        "label": "00"
      },
      "e23": {
        "label": "c4"
      },
      "t23": {
        "label": "d9"
      },
      "l24": {
        "label": "00"
      },
      "e24": {
        "label": "c4"
      },
      "t24": {
        "label": "37"
      },
      "l30": {
        "label": "FF"
      },
      "e30": {
        "label": "7e"
      },
      "t30": {
        "label": "a2"
      },
      "l31": {
        "label": "00"
      },
      "e31": {
        "label": "c4"
      },
      "t31": {
        "label": "5f"
      },
      "l32": {
        "label": "00"
      },
      "e32": {
        "label": "c4"
      },
      "t32": {
        "label": "06"
      },
      "l33": {
        "label": "00"
      },
      "e33": {
        "label": "c4"
      },
      "t33": {
        "label": "eb"
      },
      "l34": {
        "label": "FF"
      },
      "e34": {
        "label": "7e"
      },
      "t34": {
        "label": "91"
      },
      "l40": {
        "label": "00"
      },
      "e40": {
        "label": "c4"
      },
      "t40": {
        "label": "4c"
      },
      "l41": {
        "label": "FF"
      },
      "e41": {
        "label": "7e"
      },
      "t41": {
        "label": "b8"
      },
      "l42": {
        "label": "FF"
      },
      "e42": {
        "label": "7e"
      },
      "t42": {
        "label": "2d"
      },
      "l43": {
        "label": "FF"
      },
      "e43": {
        "label": "7e"
      },
      "t43": {
        "label": "70"
      },
      "l44": {
        "label": "00"
      },
      "e44": {
        "label": "c4"
      },
      "t44": {
        "label": "f3"
      },
      "enc": {
        "label": "AES",
        "sub": "modalità ECB"
      }
    },
    "edges": {},
    "groups": {
      "gl": "In chiaro: 25 blocchi",
      "ge": "Cifrato con ECB",
      "gt": "Cifrato con CTR"
    },
    "steps": [
      {
        "title": "Un'icona fatta di blocchi",
        "text": [
          "Ecco una piccola icona 5×5. Ogni cella rappresenta un blocco da 16 byte: i blocchi di sfondo sono tutti byte <code>00</code>, quelli d'inchiostro tutti <code>FF</code>.",
          "Quindi l'immagine ha solo due blocchi diversi. Questa <b>ripetizione</b> è normale nei file reali."
        ],
        "metrics": [
          {
            "label": "Blocchi",
            "value": "25"
          },
          {
            "label": "Blocchi diversi",
            "value": "2"
          }
        ]
      },
      {
        "title": "ECB: ogni blocco per conto suo",
        "text": [
          "La modalità più semplice, <b>ECB</b> (electronic codebook), cifra ogni blocco separatamente con la stessa chiave.",
          "Ogni blocco <code>00</code> diventa <code>c4…</code> e ogni blocco <code>FF</code> diventa <code>7e…</code>. Stesso input, stesso output, ogni volta."
        ],
        "flows": [
          "00…",
          "c4…"
        ]
      },
      {
        "title": "Il sorriso sopravvive alla cifratura",
        "text": [
          "Nessuno può leggere <code>7e…</code> senza la chiave. Ma chiunque vede dove sono i blocchi uguali, e il contorno è la <b>fuga di informazioni</b>.",
          "Lo stesso succede con record ripetuti in un database o con header fissi in un file."
        ],
        "takeaway": "ECB nasconde i byte ma non quali blocchi sono uguali.",
        "metrics": [
          {
            "label": "Blocchi cifrati diversi",
            "value": "2"
          },
          {
            "label": "Sorriso visibile",
            "value": "sì"
          }
        ]
      },
      {
        "title": "CTR: ogni posizione ha il suo valore",
        "text": [
          "In modalità <b>CTR</b> ogni blocco viene mescolato con un valore di contatore diverso prima di diventare testo cifrato (CBC invece concatena il blocco precedente).",
          "I 16 blocchi di sfondo uguali ora diventano 16 testi cifrati senza relazione. Il sorriso è sparito."
        ],
        "subs": {
          "enc": "modalità CTR"
        },
        "metrics": [
          {
            "label": "Blocchi cifrati diversi",
            "value": "25"
          },
          {
            "label": "Sorriso visibile",
            "value": "no"
          }
        ],
        "flows": [
          "00…",
          "1e…"
        ]
      },
      {
        "title": "Regola: non usare mai ECB",
        "text": [
          "Le librerie offrono ancora ECB, spesso come default quando non si indica una modalità. Scegli una <b>modalità autenticata</b> come AES-GCM, che è costruita su CTR."
        ],
        "takeaway": "Blocchi in chiaro uguali non devono dare blocchi cifrati uguali.",
        "metrics": [
          {
            "label": "ECB",
            "value": "evita"
          },
          {
            "label": "GCM",
            "value": "usa"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Una tabella salva il paese di ogni cliente, cifrato con AES-ECB sotto una sola chiave. Cosa può scoprire un attaccante che ha la tabella?",
        "options": [
          "Niente: AES è sicuro",
          "Quali clienti hanno lo stesso paese, e quanti ce ne sono per paese",
          "La chiave di cifratura",
          "Solo il numero di righe"
        ],
        "why": "ECB trasforma blocchi in chiaro uguali in blocchi cifrati uguali, quindi paesi uguali appaiono come testi cifrati uguali e si possono contare."
      },
      {
        "q": "Perché la modalità CTR nasconde il sorriso?",
        "options": [
          "Usa una chiave più lunga",
          "Prima comprime l'immagine",
          "Ogni posizione di blocco ha un contatore diverso, quindi blocchi uguali si cifrano in modo diverso",
          "Salta i blocchi di sfondo"
        ],
        "why": "Il contatore rende unica ogni posizione. Blocchi in chiaro uguali in posizioni diverse non producono più testi cifrati uguali."
      }
    ]
  },
  "ctr-mode": {
    "title": "Modalità CTR: un keystream",
    "summary": "CTR cifra un contatore per creare un keystream e lo mette in XOR con i dati, così un player può saltare al minuto 40 di un film cifrato senza toccare i primi 40 minuti.",
    "nodes": {
      "ctr": {
        "label": "Blocco contatore",
        "sub": "nonce ‖ 0"
      },
      "aes": {
        "label": "AES",
        "sub": "stessa chiave"
      },
      "ks": {
        "label": "Keystream",
        "sub": "blocco 0 · 16 byte"
      },
      "pt": {
        "label": "Dati del film",
        "sub": "blocco in chiaro 0"
      },
      "xor": {
        "label": "XOR",
        "sub": "bit per bit"
      },
      "ct": {
        "label": "Testo cifrato",
        "sub": "blocco 0"
      },
      "player": {
        "label": "Video player",
        "sub": "salta a 40:00"
      }
    },
    "edges": {
      "pl-c": "seek"
    },
    "steps": [
      {
        "title": "Cifra un contatore, non il film",
        "text": [
          "Un servizio di streaming conserva un film di 90 minuti, 1,35 GB, cifrato con AES. In <b>modalità CTR</b> AES non vede mai il film.",
          "Cifra invece un blocco contatore: un nonce unico per questo film, seguito da un numero di blocco che parte da 0."
        ],
        "metrics": [
          {
            "label": "Film",
            "value": "90 min · 1,35 GB"
          }
        ],
        "flows": [
          "nonce ‖ 0"
        ]
      },
      {
        "title": "L'output è un keystream",
        "text": [
          "AES trasforma il blocco contatore in 16 byte dall'aspetto casuale. Nessuno senza la chiave può prevederli.",
          "Quei byte sono il <b>keystream</b>: un one-time pad creato su richiesta."
        ],
        "flows": [
          "nonce ‖ 0",
          "keystream"
        ],
        "callout": "7f 0c 9e 31 … (16 byte)"
      },
      {
        "title": "Metti in XOR il keystream con i dati",
        "text": [
          "Testo cifrato = blocco del film <b>XOR</b> keystream. XOR inverte ogni bit dei dati dove il keystream ha un 1.",
          "Decifrare è la stessa operazione: metti in XOR il testo cifrato con lo stesso keystream e il film torna."
        ],
        "takeaway": "CTR trasforma un cifrario a blocchi in un cifrario a flusso.",
        "flows": [
          "keystream",
          "byte del film",
          "testo cifrato"
        ],
        "callout": "dati 0110 ⊕ keystream 1100 = 1010"
      },
      {
        "title": "I blocchi non si aspettano a vicenda",
        "text": [
          "Il blocco 1 usa il contatore 1, il blocco 2 il contatore 2, e così via. Nessun blocco dipende da un altro, quindi otto core della CPU possono creare keystream insieme.",
          "CTR è <b>parallelo</b>, e i dati non hanno bisogno di padding."
        ],
        "subs": {
          "ctr": "nonce ‖ 0, 1, 2, …",
          "ks": "blocchi 0, 1, 2, …"
        },
        "metrics": [
          {
            "label": "Blocchi del film",
            "value": "84.375.000"
          },
          {
            "label": "Ordine richiesto",
            "value": "nessuno"
          }
        ],
        "flows": [
          "1, 2, 3…",
          null
        ]
      },
      {
        "title": "Salta dritto al minuto 40",
        "text": [
          "Lo spettatore salta a 40:00. A 15 MB al minuto è il byte 600.000.000, quindi il blocco 37.500.000.",
          "Il player imposta il contatore a 37.500.000 e decifra da lì. I primi 40 minuti non vengono mai toccati. CTR permette il <b>seek</b>."
        ],
        "takeaway": "Ogni blocco è raggiungibile direttamente: basta calcolarne il contatore. Il nonce non deve mai ripetersi, come mostra la prossima lezione.",
        "subs": {
          "ctr": "nonce ‖ 37.500.000",
          "ks": "blocco 37.500.000",
          "pt": "blocco cifrato 37.500.000",
          "xor": "dà il film a 40:00"
        },
        "metrics": [
          {
            "label": "Blocchi saltati",
            "value": "37.500.000"
          },
          {
            "label": "Decifrati prima",
            "value": "0 byte"
          }
        ],
        "flows": [
          "40:00",
          "nonce ‖ 37.500.000",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "In modalità CTR, cosa passa davvero per il cifrario a blocchi AES?",
        "options": [
          "I blocchi in chiaro",
          "Il testo cifrato del blocco precedente",
          "Blocchi nonce ‖ contatore",
          "La chiave stessa"
        ],
        "why": "CTR cifra blocchi contatore per creare il keystream; i dati incontrano l'output di AES solo attraverso lo XOR."
      },
      {
        "q": "Un log cifrato da 1,6 GB usa CTR. Ti servono i byte da 800.000.000 a 800.000.015. Quale blocco decifri?",
        "options": [
          "Il blocco 50.000.000, direttamente",
          "Tutti i blocchi da 0 fino a 50.000.000",
          "Il blocco 800.000.000",
          "Devi decifrare tutto il file"
        ],
        "why": "800.000.000 ÷ 16 = 50.000.000. Imposta lì il contatore e crea un blocco di keystream; CTR non ha bisogno di nulla prima."
      }
    ]
  },
  "nonce-reuse": {
    "title": "Non riusare mai un nonce",
    "summary": "Un'app di chat invia due messaggi con la stessa chiave e lo stesso nonce; lo XOR dei testi cifrati annulla il keystream, e indovinare un messaggio rivela l'altro.",
    "nodes": {
      "p1": {
        "label": "Messaggio 1",
        "sub": "\"Hello, Ben!\""
      },
      "ks": {
        "label": "Keystream K",
        "sub": "AES-CTR(key, nonce 7)"
      },
      "p2": {
        "label": "Messaggio 2",
        "sub": "\"PIN is 4417\""
      },
      "c1": {
        "label": "Cifrato 1",
        "sub": "C1 = P1 ⊕ K"
      },
      "eve": {
        "label": "Eve",
        "sub": "registra il traffico",
        "tag": "attaccante"
      },
      "c2": {
        "label": "Cifrato 2",
        "sub": "C2 = P2 ⊕ K"
      },
      "res": {
        "label": "C1 ⊕ C2",
        "sub": "= P1 ⊕ P2 (K si annulla)"
      }
    },
    "edges": {
      "p1-c1": "⊕ K",
      "p2-c2": "⊕ K"
    },
    "steps": [
      {
        "title": "Parte il messaggio 1",
        "text": [
          "Un'app di chat cifra con AES-CTR. Il messaggio 1, \"Hello, Ben!\", viene messo in XOR con il keystream K creato dalla chiave e dal <b>nonce</b> 7.",
          "Un nonce è un \"number used once\", un numero usato una volta. Qui un bug lo riporta a 7 dopo ogni riavvio dell'app."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7"
          }
        ],
        "flows": [
          "K",
          "P1"
        ]
      },
      {
        "title": "L'app si riavvia; di nuovo lo stesso nonce",
        "text": [
          "Il messaggio 2, \"PIN is 4417\", viene cifrato con la stessa chiave e il nonce 7. Stessi input ad AES, quindi lo <b>stesso keystream</b> K.",
          "Ogni testo cifrato da solo resta illeggibile."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7 (di nuovo)"
          }
        ],
        "flows": [
          "stesso K",
          "P2"
        ]
      },
      {
        "title": "Eve registra entrambi i testi cifrati",
        "text": [
          "Eve sta sulla rete e salva C1 e C2. Non ha la chiave, e ciascuno sembra fatto di byte casuali.",
          "Ma nota lo stesso nonce negli header di entrambi i pacchetti: un <b>riuso del nonce</b>."
        ],
        "subs": {
          "eve": "ha C1, C2, nonce 7 due volte"
        },
        "flows": [
          "C1",
          "C2"
        ]
      },
      {
        "title": "Fai lo XOR dei due e la chiave sparisce",
        "text": [
          "Eve mette in XOR C1 con C2. Poiché K ⊕ K = 0, il keystream si annulla completamente.",
          "Resta <b>P1 ⊕ P2</b>: i due testi in chiaro mescolati, senza nessuna chiave di mezzo."
        ],
        "takeaway": "Riusare un keystream toglie la cifratura tra i due messaggi.",
        "flows": [
          "C1 ⊕ C2"
        ],
        "callout": "(P1⊕K) ⊕ (P2⊕K) = P1 ⊕ P2"
      },
      {
        "title": "Un'ipotesi sblocca l'altro",
        "text": [
          "Il messaggio 1 è il saluto standard dell'app, quindi Eve ipotizza \"Hello, Ben!\". Lo mette in XOR con P1 ⊕ P2 ed esce P2: \"PIN is 4417\".",
          "È un attacco <b>known-plaintext</b>; anche ipotesi parziali rivelano le parti corrispondenti."
        ],
        "subs": {
          "res": "⊕ \"Hello, Ben!\" = \"PIN is 4417\""
        },
        "metrics": [
          {
            "label": "Chiave recuperata",
            "value": "no"
          },
          {
            "label": "Messaggio 2 letto",
            "value": "sì"
          }
        ]
      },
      {
        "title": "La soluzione: un nonce nuovo per ogni messaggio",
        "text": [
          "Usa un <b>nonce unico</b> per messaggio con la stessa chiave: un contatore salvato tra i riavvii, o casuale. Il nonce di AES-GCM è di 96 bit; con nonce casuali, fermati dopo 2<sup>32</sup> messaggi per chiave.",
          "XChaCha20, una variante di ChaCha20 (passo 7), ha un nonce da 192 bit, quindi quelli casuali sono sicuri."
        ],
        "takeaway": "Stessa chiave + stesso nonce = stesso keystream. Non lasciare mai che la coppia si ripeta.",
        "subs": {
          "ks": "nonce 7, poi 8, 9, …",
          "c1": "C1 = P1 ⊕ K7",
          "c2": "C2 = P2 ⊕ K8"
        },
        "metrics": [
          {
            "label": "Nonce GCM",
            "value": "96 bit"
          },
          {
            "label": "Limite nonce casuali",
            "value": "2³² msg/chiave"
          }
        ],
        "flows": [
          "K7",
          "K8"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Due file sono stati cifrati con AES-CTR con la stessa chiave e lo stesso nonce. Conosci il file A. Cosa puoi scoprire del file B?",
        "options": [
          "Niente senza la chiave",
          "Solo la sua lunghezza",
          "Tutto B, dove A lo copre",
          "La chiave stessa"
        ],
        "why": "C_A ⊕ C_B = A ⊕ B. Metti in XOR la A nota e ottieni B per ogni byte dove A esiste. La chiave resta nascosta, ma non serve più."
      },
      {
        "q": "Quale schema di nonce è sicuro per AES-GCM con una sola chiave?",
        "options": [
          "Un contatore salvato su disco, così sopravvive ai riavvii",
          "L'ora corrente in secondi",
          "Sempre 0, tanto la chiave è segreta",
          "La lunghezza del messaggio"
        ],
        "why": "Il nonce deve solo essere unico per chiave. Un contatore persistente lo garantisce; i timestamp si ripetono nello stesso secondo e le costanti si ripetono ogni volta."
      }
    ]
  }
});
