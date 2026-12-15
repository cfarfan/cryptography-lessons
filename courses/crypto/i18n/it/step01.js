// Italiano: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hash-fingerprint": {
    "title": "Un hash è un'impronta",
    "summary": "Scarichi una ISO Linux da 4 GB e la confronti con lo SHA-256 pubblicato: 32 byte che cambiano del tutto se cambia un solo bit del file.",
    "nodes": {
      "iso": {
        "label": "linux.iso",
        "sub": "download da 4 GB"
      },
      "bad": {
        "label": "Copia corrotta",
        "sub": "un bit invertito"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "funzione di hash",
        "tag": "hash"
      },
      "dig": {
        "label": "Il tuo digest",
        "sub": "32 byte"
      },
      "pub": {
        "label": "Hash pubblicato",
        "sub": "pagina release, HTTPS"
      }
    },
    "edges": {
      "i-s": "legge 4 GB",
      "s-d": "digest",
      "p-d": "confronta",
      "b-s": "legge 4 GB",
      "d-i": "invertire?"
    },
    "steps": [
      {
        "title": "Questo file da 4 GB è quello vero?",
        "text": [
          "Scarichi da un mirror un installer Linux da 4 GB. Alcuni bit potrebbero essere danneggiati, o il mirror potrebbe servire un file manomesso.",
          "Una <b>funzione di hash</b> come SHA-256 legge ogni byte e produce un digest corto: un'impronta del file."
        ],
        "metrics": [
          {
            "label": "Input",
            "value": "4 GB"
          },
          {
            "label": "Digest",
            "value": "32 byte"
          }
        ],
        "flows": [
          "4 GB",
          "e3b7…41fa"
        ]
      },
      {
        "title": "Stesso input, stesso digest, dimensione fissa",
        "text": [
          "Calcola di nuovo l'hash dello stesso file e ottieni esattamente gli stessi 64 caratteri hex. L'hashing è <b>deterministico</b>.",
          "Un file da 1 byte e uno da 4 GB danno entrambi 256 bit. La dimensione del digest non dipende mai dall'input."
        ],
        "subs": {
          "dig": "256 bit · e3b7…41fa"
        },
        "flows": [
          "stessi 4 GB",
          "e3b7…41fa"
        ],
        "callout": "Prova 1: e3b7…41fa · Prova 2: e3b7…41fa"
      },
      {
        "title": "Confronta con l'hash pubblicato",
        "text": [
          "Il progetto pubblica lo SHA-256 di ogni release sul proprio sito. Confronti il tuo digest con quello.",
          "Tutti i 64 caratteri coincidono, quindi il tuo file è la release bit per bit. Questo controllo è la verifica dell'<b>integrità</b>."
        ],
        "takeaway": "Digest uguali significano, in pratica, file uguali.",
        "metrics": [
          {
            "label": "Coincidenza",
            "value": "64 / 64 hex"
          }
        ],
        "flows": [
          "e3b7…41fa"
        ]
      },
      {
        "title": "Inverti un bit, cambia metà del digest",
        "text": [
          "Ora calcola l'hash di una copia con un bit invertito su 32 miliardi. Il nuovo digest sembra completamente scollegato.",
          "Cambia circa metà dei 256 bit di output. È l'<b>effetto valanga</b>: non esiste un digest \"quasi uguale\"."
        ],
        "subs": {
          "dig": "256 bit · 07c2…b19e"
        },
        "metrics": [
          {
            "label": "Bit di input cambiati",
            "value": "1 su 3,2×10¹⁰"
          },
          {
            "label": "Bit di digest cambiati",
            "value": "≈ 128 su 256"
          }
        ],
        "flows": [
          "1 bit diverso",
          "07c2…b19e"
        ]
      },
      {
        "title": "Non puoi tornare indietro",
        "text": [
          "Qualcuno potrebbe ricostruire il file da 4 GB dal suo digest da 32 byte? No: un hash è a senso unico.",
          "Trovare un input qualsiasi per un dato digest richiede circa 2²⁵⁶ tentativi. È la <b>resistenza alla preimmagine</b>."
        ],
        "takeaway": "Un hash: stesso input, stesso digest a dimensione fissa; piccola modifica, digest tutto nuovo; nessuna via di ritorno.",
        "subs": {
          "dig": "256 bit · e3b7…41fa"
        },
        "metrics": [
          {
            "label": "Invertire un digest",
            "value": "≈ 2²⁵⁶ tentativi"
          }
        ],
        "flows": [
          "invertire?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Calcoli con SHA-256 l'hash di un file da 10 byte e di uno da 10 GB. Quanto sono lunghi i due digest?",
        "options": [
          "10 byte e circa 10 GB",
          "Entrambi 32 byte (256 bit)",
          "Entrambi 64 byte",
          "Dipende dal contenuto"
        ],
        "why": "Una funzione di hash produce sempre un output di dimensione fissa. SHA-256 dà 256 bit, mostrati come 64 caratteri hex."
      },
      {
        "q": "Due download hanno digest che differiscono solo nell'ultimo carattere hex. Cosa ti dice?",
        "options": [
          "I file sono quasi identici",
          "I file sono diversi; dai digest non si ricava altro",
          "Solo l'ultimo byte del file è diverso"
        ],
        "why": "Per l'effetto valanga, digest simili non significano file simili. Qualsiasi differenza nel digest significa solo che gli input sono diversi."
      }
    ]
  },
  "hash-collisions": {
    "title": "Collisioni e limite del compleanno",
    "summary": "In una stanza di 23 persone, un compleanno in comune è testa o croce. La stessa matematica fa sì che un hash a n bit resista alle collisioni solo per circa 2^(n/2) tentativi.",
    "nodes": {
      "room": {
        "label": "Festa da 23",
        "sub": "365 compleanni possibili"
      },
      "pairs": {
        "label": "Coppie",
        "sub": "23 × 22 / 2 = 253"
      },
      "match": {
        "label": "Stesso compleanno",
        "sub": "probabilità: ?"
      },
      "hash": {
        "label": "Hash a n bit",
        "sub": "2ⁿ digest possibili",
        "tag": "hash"
      },
      "atk": {
        "label": "Caccia",
        "sub": "hash di input casuali",
        "tag": "attaccante"
      },
      "real": {
        "label": "Hash reali",
        "sub": "MD5 · 128 bit"
      }
    },
    "edges": {
      "r-p": "confronta tutti",
      "p-m": "uguali?",
      "r-m": "stima"
    },
    "steps": [
      {
        "title": "23 persone, 365 compleanni",
        "text": [
          "A una festa di 23 persone, qual è la probabilità che due ospiti compiano gli anni lo stesso giorno? I più dicono circa il 6%, perché 23 è poco rispetto a 365.",
          "La risposta vera sorprende, ed è la chiave del <b>paradosso del compleanno</b>."
        ],
        "metrics": [
          {
            "label": "Ospiti",
            "value": "23"
          },
          {
            "label": "Giorni",
            "value": "365"
          }
        ],
        "flows": [
          "6%?"
        ]
      },
      {
        "title": "Contano le coppie, non le persone",
        "text": [
          "Due ospiti qualsiasi possono coincidere, e 23 ospiti formano 253 <b>coppie</b>. Ogni coppia ha 1 probabilità su 365.",
          "Con così tante possibilità, la probabilità di almeno una coincidenza arriva al 50,7%. In breve: le coincidenze compaiono dopo circa √365 ≈ 19 persone."
        ],
        "subs": {
          "match": "probabilità: 50,7%"
        },
        "metrics": [
          {
            "label": "Coppie",
            "value": "253"
          },
          {
            "label": "P(coincidenza)",
            "value": "50,7%"
          }
        ],
        "flows": [
          "253 coppie",
          "trovata!"
        ]
      },
      {
        "title": "Anche gli hash hanno compleanni",
        "text": [
          "Una <b>collisione</b> sono due input diversi con lo stesso digest. Un attaccante calcola l'hash di input casuali e aspetta che due qualsiasi coincidano.",
          "Per un hash a n bit servono circa 2<sup>n/2</sup> tentativi, la radice quadrata di 2ⁿ, proprio come √365 per i compleanni."
        ],
        "takeaway": "Un hash a n bit dà solo circa n/2 bit di resistenza alle collisioni.",
        "metrics": [
          {
            "label": "Colpire un dato digest",
            "value": "≈ 2ⁿ"
          },
          {
            "label": "Trovare una coppia",
            "value": "≈ 2^(n/2)"
          }
        ],
        "flows": [
          "digest"
        ]
      },
      {
        "title": "MD5: 128 bit, rotto",
        "text": [
          "MD5 ha digest da 128 bit, quindi anche un design perfetto darebbe solo 2⁶⁴ di resistenza alle collisioni.",
          "Peggio ancora, nel 2004 i ricercatori hanno trovato delle scorciatoie. Oggi un laptop trova collisioni MD5 in pochi secondi. MD5 è <b>rotto</b> per qualsiasi uso di sicurezza."
        ],
        "metrics": [
          {
            "label": "Limite MD5",
            "value": "2⁶⁴"
          },
          {
            "label": "Attacco reale",
            "value": "secondi"
          }
        ],
        "flows": [
          "secondi"
        ]
      },
      {
        "title": "SHA-1: 160 bit, SHAttered",
        "text": [
          "SHA-1 ha digest da 160 bit: un limite di 2⁸⁰. Nel 2017 l'attacco <b>SHAttered</b> ha costruito due PDF diversi con lo stesso SHA-1.",
          "È costato circa 2⁶³ calcoli SHA-1, tantissimi ma alla portata dell'hardware di Google. I browser stavano già eliminando i certificati SHA-1."
        ],
        "subs": {
          "real": "SHA-1 · 160 bit"
        },
        "metrics": [
          {
            "label": "Limite SHA-1",
            "value": "2⁸⁰"
          },
          {
            "label": "SHAttered (2017)",
            "value": "≈ 2⁶³"
          }
        ],
        "flows": [
          "≈ 2⁶³ lavoro"
        ]
      },
      {
        "title": "SHA-256: 2¹²⁸ e regge",
        "text": [
          "SHA-256 ha digest da 256 bit, quindi una collisione richiede circa 2¹²⁸ tentativi, come forzare una chiave da 128 bit.",
          "Non si conosce nessuna scorciatoia. Usa <b>SHA-256</b>, SHA-3 o BLAKE2 ogni volta che le collisioni contano: certificati, firme, ID di file."
        ],
        "takeaway": "Vuoi 128 bit di sicurezza contro le collisioni? Ti serve un hash da 256 bit.",
        "subs": {
          "hash": "256 bit · 2²⁵⁶ digest",
          "real": "SHA-256 · 256 bit"
        },
        "metrics": [
          {
            "label": "Limite SHA-256",
            "value": "2¹²⁸"
          },
          {
            "label": "Attacco noto",
            "value": "nessuno"
          }
        ],
        "flows": [
          "digest",
          "servono 2¹²⁸"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un sistema usa un hash da 64 bit come ID univoco dei file caricati. Più o meno dopo quanti file una collisione diventa probabile?",
        "options": [
          "Circa 2⁶⁴ file",
          "Circa 2³² file, circa 4 miliardi",
          "Circa 64 file",
          "Mai: 64 bit bastano e avanzano"
        ],
        "why": "Per il limite del compleanno, le collisioni diventano probabili dopo circa 2^(n/2) elementi: 2³² per un hash da 64 bit."
      },
      {
        "q": "Perché MD5 e SHA-1 sono considerati rotti, mentre SHA-256 no?",
        "options": [
          "Sono più lenti da calcolare",
          "Esistono attacchi di collisione pratici contro di loro; per SHA-256 non se ne conosce nessuno",
          "I loro digest si possono invertire fino all'input originale"
        ],
        "why": "I ricercatori hanno costruito veri input in collisione per MD5 (2004) e SHA-1 (SHAttered, 2017). Per SHA-256 non si conosce nessuna scorciatoia sotto il suo limite del compleanno di 2¹²⁸."
      }
    ]
  },
  "proof-of-work": {
    "title": "Proof of work",
    "summary": "Un miner deve trovare un nonce il cui digest SHA-256 inizi con 0000: in media circa 65.536 tentativi, mentre chiunque può verificare la risposta con un solo hash.",
    "nodes": {
      "blk": {
        "label": "Dati del blocco",
        "sub": "transazioni + nonce 0"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "un hash a tentativo",
        "tag": "hash"
      },
      "chk": {
        "label": "Inizia con 0000?",
        "sub": "l'obiettivo",
        "tag": "verifica"
      },
      "ver": {
        "label": "Qualsiasi nodo",
        "sub": "verifica la risposta"
      }
    },
    "edges": {
      "b-s": "dati + nonce",
      "s-c": "digest",
      "c-b": "no: nonce + 1"
    },
    "steps": [
      {
        "title": "Un rompicapo che si risolve solo a forza bruta",
        "text": [
          "Un miner vuole pubblicare un blocco. La regola: lo SHA-256 del blocco, compreso un contatore chiamato <b>nonce</b>, deve iniziare con quattro zeri hex.",
          "Con nonce 0 il digest inizia con 8c1f. Non basta."
        ],
        "metrics": [
          {
            "label": "Obiettivo",
            "value": "0000…"
          },
          {
            "label": "Tentativi",
            "value": "1"
          }
        ],
        "flows": [
          "nonce 0",
          "8c1f…"
        ]
      },
      {
        "title": "Prova, fallisci, aggiungi uno, ripeti",
        "text": [
          "Gli hash sono imprevedibili, quindi <b>non c'è scorciatoia</b>: il miner incrementa il nonce e ricalcola l'hash.",
          "Ogni cifra hex è 0 con probabilità 1 su 16, quindi quattro zeri capitano una volta ogni 16⁴ tentativi."
        ],
        "subs": {
          "blk": "transazioni + nonce 1, 2, 3…"
        },
        "metrics": [
          {
            "label": "Probabilità a tentativo",
            "value": "1 / 65.536"
          },
          {
            "label": "Tentativi",
            "value": "3"
          }
        ],
        "flows": [
          "nonce 1",
          "3a07…",
          "nonce + 1"
        ]
      },
      {
        "title": "Circa 65.536 tentativi dopo",
        "text": [
          "In media servono 16⁴ = 65.536 tentativi. In questa prova giocattolo, il nonce 71.284 dà un digest che inizia con 0000a91c.",
          "Quel nonce è la <b>proof of work</b>: la prova che qualcuno ha speso calcolo vero."
        ],
        "subs": {
          "blk": "transazioni + nonce 71.284"
        },
        "metrics": [
          {
            "label": "Tentativi medi",
            "value": "65.536"
          },
          {
            "label": "Questa prova",
            "value": "71.285"
          }
        ],
        "flows": [
          "nonce 71.284",
          "0000a91c…"
        ],
        "callout": "0000a91c… trovato (prova giocattolo)"
      },
      {
        "title": "Uno zero in più: 16× il lavoro",
        "text": [
          "Alza l'obiettivo a cinque zeri e la media diventa 16⁵ ≈ 1 milione di tentativi; sei zeri, circa 16,8 milioni.",
          "Questa manopola è la <b>difficoltà</b>. Bitcoin la regola in modo che all'intera rete servano circa 10 minuti per blocco."
        ],
        "subs": {
          "chk": "obiettivo: 5 zeri"
        },
        "labels": {
          "c-b": "no: continua"
        },
        "metrics": [
          {
            "label": "4 zeri",
            "value": "65.536"
          },
          {
            "label": "5 zeri",
            "value": "1.048.576"
          },
          {
            "label": "6 zeri",
            "value": "16,8 Mln"
          }
        ],
        "flows": [
          "0000f3…",
          "non basta"
        ]
      },
      {
        "title": "Verificare costa un hash",
        "text": [
          "Chiunque può verificare il lavoro: calcola una volta l'hash del blocco con il nonce pubblicato e guarda le prime cifre.",
          "Difficile da trovare, banale da verificare: questa <b>asimmetria</b> rende la proof of work utile contro lo spam e nelle blockchain."
        ],
        "takeaway": "Proof of work: costosa da trovare, un hash per verificarla; ogni zero hex in più è 16× il lavoro.",
        "subs": {
          "chk": "obiettivo: 4 zeri",
          "ver": "1 hash: valido"
        },
        "metrics": [
          {
            "label": "Miner",
            "value": "≈ 65.536 hash"
          },
          {
            "label": "Verificatore",
            "value": "1 hash"
          }
        ],
        "flows": [
          "nonce 71.284"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un rompicapo richiede un digest che inizi con 3 zeri hex. Quanti tentativi servono in media, più o meno?",
        "options": [
          "3",
          "48",
          "4.096",
          "65.536"
        ],
        "why": "Ogni cifra hex è 0 con probabilità 1/16, quindi tre zeri richiedono circa 16³ = 4.096 tentativi."
      },
      {
        "q": "Perché un verificatore può controllare una proof of work a così basso costo?",
        "options": [
          "Riusa la GPU del miner",
          "Calcola l'hash del blocco una sola volta con il nonce dato",
          "Si fida della firma del miner",
          "Controlla un campione casuale dei tentativi"
        ],
        "why": "Trovare il nonce richiede molti tentativi, ma verificare richiede un solo hash del blocco con quel nonce."
      }
    ]
  }
});
