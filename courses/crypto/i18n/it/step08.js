// Italiano: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "rsa-keys": {
    "title": "Una coppia di chiavi RSA",
    "summary": "Con i primi giocattolo 61 e 53, Ben costruisce una coppia di chiavi RSA, Ana cifra 65 in 2790, e solo l'esponente privato lo riporta indietro.",
    "nodes": {
      "primes": {
        "label": "Primi segreti",
        "sub": "p = 61, q = 53"
      },
      "pub": {
        "label": "Chiave pubblica",
        "sub": "n = 3233, e = 17"
      },
      "priv": {
        "label": "Chiave privata",
        "sub": "d = 2753"
      },
      "eve": {
        "label": "Eve",
        "sub": "vede n ed e",
        "tag": "attaccante"
      },
      "ana": {
        "label": "Ana",
        "sub": "messaggio m = 65"
      },
      "ct": {
        "label": "Testo cifrato",
        "sub": "c = 2790"
      },
      "ben": {
        "label": "Ben",
        "sub": "crea le chiavi"
      }
    },
    "edges": {
      "pr-pub": "n = p·q",
      "pr-priv": "tramite φ",
      "pub-ana": "pubblicata",
      "ana-ct": "m¹⁷ mod n",
      "ct-ben": "c^d mod n"
    },
    "steps": [
      {
        "title": "Parti da due primi segreti",
        "text": [
          "Ben vuole che chiunque possa mandargli segreti. Sceglie due <b>numeri primi</b> casuali, p = 61 e q = 53, e non li dice a nessuno.",
          "Sono dimensioni giocattolo perché i conti stiano sullo schermo. I primi RSA reali sono da 1.024 bit o più ciascuno."
        ],
        "metrics": [
          {
            "label": "p, q (giocattolo)",
            "value": "61, 53"
          },
          {
            "label": "p, q reali",
            "value": "1.024+ bit l'uno"
          }
        ]
      },
      {
        "title": "La chiave pubblica: n ed e",
        "text": [
          "Ben li moltiplica: n = 61 × 53 = 3233. Con un piccolo esponente e = 17, la coppia (n, e) è la sua <b>chiave pubblica</b>.",
          "Può pubblicarla ovunque. Moltiplicare è stato facile; tornare da 3233 a 61 e 53 è la direzione difficile."
        ],
        "metrics": [
          {
            "label": "n",
            "value": "3233"
          },
          {
            "label": "e",
            "value": "17"
          }
        ],
        "flows": [
          "61 × 53"
        ]
      },
      {
        "title": "La chiave privata: d",
        "text": [
          "Ben calcola φ = (p − 1)(q − 1) = 60 × 52 = 3120, poi il numero d per cui e·d ≡ 1 (mod φ): d = 2753.",
          "Quel d è la <b>chiave privata</b>. Per calcolarlo serve φ, e per φ servono p e q."
        ],
        "metrics": [
          {
            "label": "φ",
            "value": "3120"
          },
          {
            "label": "d",
            "value": "2753"
          }
        ],
        "flows": [
          "φ = 3120"
        ],
        "callout": "17 × 2753 = 46.801 = 15 × 3120 + 1"
      },
      {
        "title": "Ana cifra con la chiave pubblica",
        "text": [
          "Ana prende (3233, 17) e cifra il suo messaggio m = 65: <code>c = m^e mod n</code> = 65<sup>17</sup> mod 3233 = 2790.",
          "Chiunque potrebbe fare questo passo. È proprio il senso della <b>cifratura a chiave pubblica</b>."
        ],
        "metrics": [
          {
            "label": "m",
            "value": "65"
          },
          {
            "label": "c",
            "value": "2790"
          }
        ],
        "flows": [
          "(3233, 17)",
          "65"
        ]
      },
      {
        "title": "Solo Ben può decifrare",
        "text": [
          "Ben calcola <code>m = c^d mod n</code> = 2790<sup>2753</sup> mod 3233 = 65. Il messaggio è tornato.",
          "Elevare a e e poi a d si annulla perché e·d ≡ 1 (mod φ). È la <b>trapdoor</b> di RSA."
        ],
        "takeaway": "Cifra con (n, e); decifra con d. Stesso n, esponenti diversi.",
        "subs": {
          "ben": "recupera m = 65"
        },
        "flows": [
          "d",
          "2790"
        ]
      },
      {
        "title": "La sicurezza si basa sulla fattorizzazione",
        "text": [
          "Eve vede n = 3233 ed e = 17. Se riesce a <b>fattorizzare</b> n in 61 × 53, ricostruisce φ e d. Con i numeri giocattolo ci riesce, subito.",
          "Il vero n è da 2048 a 4096 bit (da 617 a 1.234 cifre). Nessun metodo noto lo fattorizza in un tempo utile."
        ],
        "takeaway": "Chi fattorizza n ottiene la chiave privata. Un n grande lo tiene fuori portata.",
        "subs": {
          "eve": "3233 = 61 × 53 (facile)"
        },
        "metrics": [
          {
            "label": "n giocattolo",
            "value": "fattorizzato subito"
          },
          {
            "label": "n reale",
            "value": "2048–4096 bit"
          }
        ],
        "flows": [
          "3233"
        ]
      }
    ],
    "quiz": [
      {
        "q": "RSA giocattolo con p = 5, q = 11 ed e = 3. Quanto valgono n e φ?",
        "options": [
          "n = 55, φ = 40",
          "n = 16, φ = 40",
          "n = 55, φ = 54",
          "n = 40, φ = 55"
        ],
        "why": "n = p·q = 55. φ = (p − 1)(q − 1) = 4 × 10 = 40. Poi d è l'inverso di 3 mod 40, cioè 27."
      },
      {
        "q": "Quale di questi Ben può pubblicare senza rischi?",
        "options": [
          "p e q",
          "d",
          "φ",
          "n ed e"
        ],
        "why": "La chiave pubblica è (n, e). Ciascuno tra p, q, φ o d permette a chiunque di calcolare la chiave privata."
      }
    ]
  },
  "textbook-rsa": {
    "title": "L'RSA da manuale è rotto",
    "summary": "Un voto \"sì\"/\"no\" cifrato con RSA grezzo lo legge chiunque cifri entrambe le risposte con la chiave pubblica e confronti; la casualità di OAEP lo impedisce.",
    "nodes": {
      "pub": {
        "label": "Chiave pubblica del voto",
        "sub": "(n, e): chiunque può averla"
      },
      "voter": {
        "label": "Elettore",
        "sub": "vota \"sì\""
      },
      "enc": {
        "label": "Cifratura RSA",
        "sub": "c = m^e mod n, grezzo"
      },
      "box": {
        "label": "Server delle schede",
        "sub": "salva c"
      },
      "eve": {
        "label": "Eve",
        "sub": "vede le schede in transito",
        "tag": "attaccante"
      },
      "table": {
        "label": "Tabella di Eve",
        "sub": "\"sì\" → 5c1f… · \"no\" → 0e73…"
      }
    },
    "edges": {
      "e-eve": "copia",
      "eve-t": "confronta"
    },
    "steps": [
      {
        "title": "Un voto segreto con RSA",
        "text": [
          "Un voto online cifra ogni scheda con la chiave pubblica RSA dell'elezione, direttamente dalla formula: <code>c = m^e mod n</code>, senza padding.",
          "È l'<b>RSA da manuale</b>. I messaggi possibili sono solo due: \"sì\" e \"no\"."
        ],
        "metrics": [
          {
            "label": "Voti possibili",
            "value": "2"
          }
        ],
        "flows": [
          "(n, e)",
          "\"sì\"",
          "5c1f…"
        ]
      },
      {
        "title": "Stesso voto, stesso testo cifrato",
        "text": [
          "Nella formula non entra niente di casuale. Ogni \"sì\" si cifra esattamente in <code>5c1f…</code>, ogni volta, per ogni elettore.",
          "L'RSA da manuale è <b>deterministico</b>."
        ],
        "flows": [
          "\"sì\"",
          "5c1f…"
        ],
        "callout": "\"sì\" → 5c1f…, ancora e ancora"
      },
      {
        "title": "Eve cifra ogni voto possibile",
        "text": [
          "La chiave pubblica è pubblica, quindi Eve cifra da sola \"sì\" e \"no\". Due cifrature costruiscono tutta la sua <b>tabella di ipotesi</b>.",
          "Non le serve mai la chiave privata."
        ],
        "metrics": [
          {
            "label": "Cifrature che servono a Eve",
            "value": "2"
          }
        ],
        "flows": [
          "\"sì\", \"no\""
        ]
      },
      {
        "title": "Corrispondenza, e il voto è svelato",
        "text": [
          "Eve copia una scheda dalla rete e la cerca: <code>5c1f…</code> è \"sì\". Ogni scheda si legge allo stesso modo.",
          "Con pochi messaggi possibili, un cifrario deterministico è una <b>tabella di lookup</b>."
        ],
        "takeaway": "Cifratura deterministica + pochi messaggi possibili = nessun segreto.",
        "subs": {
          "table": "5c1f… = \"sì\" ✓"
        },
        "metrics": [
          {
            "label": "Schede lette",
            "value": "tutte"
          }
        ],
        "flows": [
          "5c1f…",
          "trovato: \"sì\""
        ]
      },
      {
        "title": "OAEP aggiunge casualità",
        "text": [
          "Il padding <b>OAEP</b> mescola byte casuali nuovi nel messaggio prima del passo RSA. Lo stesso \"sì\" ora dà un testo cifrato diverso ogni volta.",
          "La tabella di Eve non trova più niente, e OAEP blocca anche altri trucchi di manomissione."
        ],
        "takeaway": "Non usare mai RSA grezzo. Cifra con RSA-OAEP (e firma con RSA-PSS).",
        "subs": {
          "enc": "RSA-OAEP: padding casuale",
          "table": "91a4… → nessun match"
        },
        "metrics": [
          {
            "label": "Stesso voto, stesso cifrato",
            "value": "mai"
          }
        ],
        "flows": [
          "\"sì\"",
          "91a4…",
          "91a4…",
          "nessun match"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un ospedale cifra il gruppo sanguigno di ogni paziente (8 valori possibili) con RSA grezzo e una chiave pubblicata. Quanto è difficile leggerli tutti?",
        "options": [
          "Impossibile senza la chiave privata",
          "Facile: cifra tutti gli 8 valori e confronta",
          "Serve fattorizzare n",
          "Possibile solo con un computer quantistico"
        ],
        "why": "L'RSA grezzo è deterministico e la chiave è pubblica, quindi 8 cifrature danno una tabella di lookup completa."
      },
      {
        "q": "Cosa cambia OAEP?",
        "options": [
          "Rende la chiave più lunga",
          "Nasconde la chiave pubblica",
          "Mescola byte casuali in ogni messaggio, così i testi cifrati non si ripetono mai",
          "Sostituisce RSA con AES"
        ],
        "why": "OAEP è un padding casuale applicato prima dell'operazione RSA. Stesso messaggio, testo cifrato diverso ogni volta, quindi indovinare e confrontare non funziona."
      }
    ]
  },
  "hybrid-encryption": {
    "title": "Cifratura ibrida",
    "summary": "Per inviare un backup da 2 GB alla chiave pubblica RSA di qualcuno, cifra i dati con una nuova chiave AES-GCM e usa RSA solo per avvolgere quella chiave da 32 byte.",
    "nodes": {
      "backup": {
        "label": "Backup",
        "sub": "2 GB"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "veloce, ogni dimensione"
      },
      "key": {
        "label": "Chiave AES",
        "sub": "32 byte casuali"
      },
      "rsa": {
        "label": "RSA-OAEP",
        "sub": "chiave pubblica destinatario"
      },
      "pkg": {
        "label": "Pacchetto cifrato",
        "sub": "vuoto"
      },
      "rcpt": {
        "label": "Destinatario",
        "sub": "ha la chiave privata"
      }
    },
    "edges": {
      "b-r": "tutti i 2 GB?"
    },
    "steps": [
      {
        "title": "RSA non può portare 2 GB",
        "text": [
          "Devi inviare un backup da 2 GB a un partner che ti ha dato solo una chiave pubblica RSA-2048. RSA-OAEP con SHA-256 contiene al massimo <b>190 byte</b> per operazione.",
          "Sarebbero oltre 10 milioni di operazioni RSA, ognuna migliaia di volte più lenta di AES sugli stessi byte."
        ],
        "metrics": [
          {
            "label": "Limite RSA-2048 OAEP",
            "value": "190 byte"
          },
          {
            "label": "Operazioni necessarie",
            "value": "> 10 milioni"
          }
        ],
        "flows": [
          "2 GB"
        ]
      },
      {
        "title": "Crea una nuova chiave AES",
        "text": [
          "Genera invece una chiave AES casuale da 256 bit solo per questo backup: 32 byte da un generatore casuale sicuro.",
          "Questa chiave usa e getta è la <b>data key</b> (o chiave di sessione)."
        ],
        "metrics": [
          {
            "label": "Data key",
            "value": "32 byte"
          }
        ]
      },
      {
        "title": "AES-GCM cifra i dati",
        "text": [
          "AES-256-GCM cifra tutti i 2 GB con la data key e aggiunge un tag da 16 byte. Con l'hardware AES richiede circa un secondo.",
          "Questa parte porta il grosso: velocità <b>simmetrica</b> per i dati grandi."
        ],
        "subs": {
          "pkg": "2 GB cifrati + tag"
        },
        "flows": [
          "chiave",
          "2 GB",
          "testo cifrato"
        ]
      },
      {
        "title": "RSA avvolge solo la chiave",
        "text": [
          "Ora RSA-OAEP cifra solo la chiave AES da 32 byte con la chiave pubblica del destinatario. Escono 256 byte: la <b>chiave avvolta</b>.",
          "Una sola operazione RSA, ben sotto il limite di 190 byte."
        ],
        "takeaway": "Asimmetrico per la chiave, simmetrico per i dati.",
        "subs": {
          "pkg": "2 GB cifrati + chiave avvolta da 256 byte"
        },
        "metrics": [
          {
            "label": "Operazioni RSA",
            "value": "1"
          },
          {
            "label": "Overhead",
            "value": "256 + 16 byte"
          }
        ],
        "flows": [
          "32 B",
          "256 B"
        ]
      },
      {
        "title": "Il destinatario fa il contrario",
        "text": [
          "La chiave privata del destinatario estrae la chiave AES; AES-GCM controlla il tag e decifra i 2 GB.",
          "Questa è la <b>cifratura ibrida</b>, lo schema dietro PGP, S/MIME e la \"envelope encryption\" del cloud."
        ],
        "takeaway": "La crittografia a chiave pubblica sposta un piccolo segreto; un AEAD simmetrico sposta i dati.",
        "subs": {
          "rcpt": "estrae la chiave → decifra 2 GB"
        },
        "flows": [
          "pacchetto"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Nella cifratura ibrida, cosa cifra davvero la chiave pubblica RSA?",
        "options": [
          "Tutto il file, a pezzi da 190 byte",
          "Solo una chiave simmetrica casuale",
          "L'hash del file",
          "Il tag AES-GCM"
        ],
        "why": "RSA avvolge la breve data key casuale. I dati veri passano per il veloce AEAD simmetrico."
      },
      {
        "q": "Invii lo stesso backup da 2 GB a tre destinatari. Qual è l'approccio corretto più economico?",
        "options": [
          "Cifrare il backup tre volte con tre chiavi AES",
          "Cifrarlo una volta con una chiave AES, e avvolgere quella chiave tre volte, una per la chiave RSA di ogni destinatario",
          "Cifrarlo con RSA tre volte",
          "Inviare la chiave AES in chiaro insieme al file"
        ],
        "why": "La cifratura dei dati si fa una volta. Ogni destinatario ha bisogno solo della propria copia avvolta da 256 byte della stessa data key."
      }
    ]
  }
});
