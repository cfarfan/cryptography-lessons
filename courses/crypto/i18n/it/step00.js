// Italiano: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "crypto-promises": {
    "title": "Lucchetto, impronta, sigillo",
    "summary": "Ana manda a Ben via email una fattura da $500 sul Wi-Fi di un bar. Eve la legge, Mallory la modifica, e ogni strumento crittografico ferma un attacco diverso.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "fattura: $500"
      },
      "wifi": {
        "label": "Wi-Fi del bar",
        "sub": "chiunque vicino",
        "tag": "rete"
      },
      "ben": {
        "label": "Ben",
        "sub": "paga le fatture"
      },
      "eve": {
        "label": "Eve",
        "sub": "legge il traffico",
        "tag": "attaccante"
      },
      "mal": {
        "label": "Mallory",
        "sub": "modifica il traffico",
        "tag": "attaccante"
      },
      "tools": {
        "label": "Attrezzi",
        "sub": "(vuoto)"
      }
    },
    "edges": {
      "a-w": "fattura",
      "w-b": "fattura",
      "w-e": "copia",
      "m-w": "modifica"
    },
    "steps": [
      {
        "title": "Una fattura attraversa una rete aperta",
        "text": [
          "Ana manda a Ben una fattura: paga $500 sul suo conto. Viaggia sul Wi-Fi del bar, dove chiunque vicino può vedere o modificare i pacchetti.",
          "La crittografia fa alcune <b>promesse</b> separate. Vediamo quale attacco ferma ciascuna."
        ],
        "metrics": [
          {
            "label": "Fattura",
            "value": "$500"
          }
        ],
        "flows": [
          "$500",
          "$500"
        ]
      },
      {
        "title": "Eve legge tutto",
        "text": [
          "Eve si limita ad ascoltare. Copia la fattura e ora conosce il conto di Ana e chi sono i suoi clienti.",
          "La promessa rotta è la <b>riservatezza</b>: solo Ana e Ben dovrebbero poterla leggere."
        ],
        "metrics": [
          {
            "label": "Riservatezza",
            "value": "rotta"
          }
        ],
        "flows": [
          "$500",
          "copia"
        ],
        "callout": "Paga $500 su IBAN DE89 3704…"
      },
      {
        "title": "Mallory cambia l'importo",
        "text": [
          "Mallory è peggio: sta nel mezzo e riscrive $500 come $5.000, con il proprio numero di conto.",
          "Ben non se ne accorge. La promessa rotta è l'<b>integrità</b>: il messaggio arriva esattamente come è stato inviato."
        ],
        "metrics": [
          {
            "label": "Integrità",
            "value": "rotta"
          },
          {
            "label": "Ben paga",
            "value": "$5.000"
          }
        ],
        "flows": [
          "$500",
          "modifica",
          "$5.000"
        ]
      },
      {
        "title": "Il lucchetto: la cifratura",
        "text": [
          "Ana e Ben condividono una chiave segreta. Ana ci rimescola la fattura: <b>cifratura</b>. Ora Eve copia solo rumore.",
          "Attenzione: un lucchetto nasconde il contenuto, ma da solo non dimostra che nessuno l'abbia manomesso."
        ],
        "subs": {
          "ana": "cifra con la chiave",
          "eve": "vede solo rumore",
          "tools": "lucchetto: segreto"
        },
        "metrics": [
          {
            "label": "Riservatezza",
            "value": "mantenuta"
          }
        ],
        "flows": [
          "9f3a…",
          "9f3a…"
        ],
        "callout": "9f3a 1c77 e0b2 … (rumore)"
      },
      {
        "title": "L'impronta: un hash",
        "text": [
          "Ana allega un <b>hash</b> della fattura, un'impronta corta. Qualsiasi modifica alla fattura la cambia.",
          "Ma chiunque può calcolare un hash. Mallory modifica l'importo, calcola un'impronta nuova, e il controllo di Ben passa lo stesso."
        ],
        "subs": {
          "tools": "lucchetto: segreto · hash: modifiche"
        },
        "metrics": [
          {
            "label": "Modifica casuale",
            "value": "rilevata"
          },
          {
            "label": "Mallory",
            "value": "non fermata"
          }
        ],
        "flows": [
          "$5.000 + nuovo hash",
          "controllo ok"
        ]
      },
      {
        "title": "Il sigillo: un MAC o una firma",
        "text": [
          "Un sigillo è un'impronta che solo chi ha la chiave può creare. Un <b>MAC</b> mescola la chiave condivisa nel tag; una firma digitale usa la chiave privata di Ana.",
          "Mallory non può ricalcolare il sigillo per $5.000, quindi Ben rifiuta la modifica."
        ],
        "takeaway": "Solo un sigillo con chiave ferma un attaccante che può modificare e ricalcolare.",
        "subs": {
          "ben": "rifiuta sigilli falsi",
          "mal": "modifiche rifiutate",
          "tools": "lucchetto: segreto · hash: modifiche · sigillo: mittente"
        },
        "metrics": [
          {
            "label": "Integrità",
            "value": "mantenuta"
          },
          {
            "label": "Autenticità",
            "value": "mantenuta"
          }
        ],
        "flows": [
          "$5.000, vecchio sigillo",
          "sigillo non valido"
        ]
      },
      {
        "title": "Ogni strumento mantiene una promessa",
        "text": [
          "I sistemi reali come HTTPS combinano tutti e tre: cifrare per la segretezza, sigillare per integrità e origine.",
          "Quando scegli uno strumento, chiediti prima <b>quale promessa</b> ti serve. La maggior parte dei bug crittografici nasce dall'usare un lucchetto dove serviva un sigillo, o viceversa."
        ],
        "takeaway": "Il lucchetto nasconde, l'impronta rileva modifiche, il sigillo prova chi l'ha inviato.",
        "subs": {
          "ben": "paga $500"
        },
        "metrics": [
          {
            "label": "Segretezza",
            "value": "lucchetto"
          },
          {
            "label": "Integrità",
            "value": "sigillo"
          },
          {
            "label": "Origine",
            "value": "sigillo"
          }
        ],
        "flows": [
          "chiuso + sigillato",
          "$500"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un'azienda cifra i suoi backup ma non aggiunge mai un MAC o una firma. Quale attacco NON è impedito?",
        "options": [
          "Qualcuno che legge i file di backup",
          "Qualcuno che modifica di nascosto i file di backup",
          "Qualcuno che indovina il contenuto dei file dal testo cifrato"
        ],
        "why": "La cifratura dà segretezza. Rilevare le modifiche richiede protezione dell'integrità: un MAC, una firma o un cifrario autenticato."
      },
      {
        "q": "Una pagina di download mostra un hash SHA-256 accanto al file, entrambi serviti dallo stesso server compromesso. Cosa dimostra l'hash?",
        "options": [
          "Che il file è l'originale",
          "Niente di utile: l'attaccante può sostituire entrambi",
          "Che il server è autentico"
        ],
        "why": "Un hash non ha chiave, quindi chi può cambiare il file può anche pubblicare un hash corrispondente. Provare l'origine richiede un sigillo: un MAC o una firma."
      }
    ]
  },
  "kerckhoffs": {
    "title": "Chiave segreta, design pubblico",
    "summary": "Un attaccante ha la specifica completa di AES e il testo cifrato; manca solo la chiave da 128 bit, e provare ogni chiave richiederebbe circa 10¹⁹ anni.",
    "nodes": {
      "design": {
        "label": "Design di AES",
        "sub": "pubblicato, rivisto",
        "tag": "pubblico"
      },
      "key": {
        "label": "Chiave segreta",
        "sub": "128 bit casuali",
        "tag": "segreto"
      },
      "enc": {
        "label": "Cifra",
        "sub": "AES-128",
        "tag": "cifrario"
      },
      "ct": {
        "label": "Testo cifrato",
        "sub": "viaggia allo scoperto"
      },
      "atk": {
        "label": "Attaccante",
        "sub": "conosce AES, non la chiave",
        "tag": "attaccante"
      },
      "rig": {
        "label": "Rig di cracking",
        "sub": "10¹² chiavi / secondo",
        "tag": "attaccante"
      }
    },
    "edges": {
      "d-e": "algoritmo",
      "k-e": "chiave",
      "e-c": "testo cifrato",
      "d-a": "legge la spec",
      "r-c": "prova una chiave"
    },
    "steps": [
      {
        "title": "Due input: il design e la chiave",
        "text": [
          "Un cifrario come AES ha due parti: l'algoritmo, che è pubblico, e una chiave, che conosci solo tu.",
          "<b>Principio di Kerckhoffs</b>: un sistema deve restare sicuro anche se tutto tranne la chiave è pubblico."
        ],
        "metrics": [
          {
            "label": "Pubblico",
            "value": "algoritmo"
          },
          {
            "label": "Segreto",
            "value": "solo la chiave"
          }
        ],
        "flows": [
          "AES",
          "chiave",
          "9f3a…"
        ]
      },
      {
        "title": "Assumi che l'attaccante conosca il design",
        "text": [
          "L'attaccante legge la specifica di AES, scarica codice open source e cattura il testo cifrato. Va bene così.",
          "Nascondere invece l'algoritmo, la <b>sicurezza tramite oscurità</b>, fallisce appena qualcuno ne fa il reverse engineering, e un design segreto non riceve mai una revisione pubblica."
        ],
        "flows": [
          "spec"
        ],
        "callout": "Ho la spec, il codice e il testo cifrato. Niente chiave."
      },
      {
        "title": "Resta solo una cosa: indovinare la chiave",
        "text": [
          "Senza un difetto in AES, l'unico attacco è la <b>forza bruta</b>: provare le chiavi una per una finché il testo cifrato non si decifra in qualcosa di sensato.",
          "Questo rig prova mille miliardi (10¹²) di chiavi al secondo."
        ],
        "metrics": [
          {
            "label": "Chiavi possibili",
            "value": "2¹²⁸ ≈ 3,4×10³⁸"
          },
          {
            "label": "Velocità",
            "value": "10¹² / s"
          }
        ],
        "flows": [
          "chiave n. 1",
          "chiave n. 2",
          "chiave n. 3"
        ]
      },
      {
        "title": "10¹⁹ anni",
        "text": [
          "3,4×10³⁸ chiavi a 10¹² al secondo fanno circa 3,4×10²⁶ secondi: più o meno <b>10¹⁹ anni</b> per provarle tutte.",
          "L'universo ha circa 1,4×10¹⁰ anni. Un miliardo di rig così ha ancora bisogno di dieci miliardi di anni."
        ],
        "takeaway": "Una chiave da 128 bit non si può forzare. Gli attaccanti cercano altre debolezze.",
        "metrics": [
          {
            "label": "Tempo per provarle",
            "value": "≈ 10¹⁹ anni"
          },
          {
            "label": "Età dell'universo",
            "value": "1,4×10¹⁰ anni"
          }
        ],
        "flows": [
          "ancora a tentativi"
        ]
      },
      {
        "title": "Una chiave da 40 bit cade in un secondo",
        "text": [
          "Negli anni '90, le regole di export degli USA limitavano alcuni prodotti a chiavi da 40 bit, la cosiddetta crittografia <b>export-grade</b>.",
          "2⁴⁰ sono circa 1,1×10¹² chiavi: questo stesso rig le prova tutte in circa un secondo."
        ],
        "subs": {
          "key": "40 bit (export grade)"
        },
        "metrics": [
          {
            "label": "Chiavi possibili",
            "value": "2⁴⁰ ≈ 1,1×10¹²"
          },
          {
            "label": "Tempo per provarle",
            "value": "≈ 1 secondo"
          }
        ],
        "flows": [
          "trovata"
        ]
      },
      {
        "title": "Ogni bit raddoppia il lavoro",
        "text": [
          "Passare da 40 a 128 bit non rende l'attacco 3 volte più difficile: lo rende 2⁸⁸ volte più difficile, perché ogni bit in più <b>raddoppia</b> le chiavi.",
          "Quindi tieni il design pubblico, la chiave segreta e la chiave lunga."
        ],
        "takeaway": "Algoritmo pubblico, chiave segreta, chiave lunga.",
        "subs": {
          "key": "128 bit casuali"
        },
        "metrics": [
          {
            "label": "40 → 128 bit",
            "value": "2⁸⁸ × lavoro"
          }
        ],
        "flows": [
          "chiave da 128 bit",
          "9f3a…"
        ]
      }
    ],
    "quiz": [
      {
        "q": "DES usa chiavi da 56 bit. A 10¹² chiavi al secondo, quanto tempo serve più o meno per provarle tutte?",
        "options": [
          "Circa 20 ore",
          "Circa 2.000 anni",
          "Circa 10¹⁹ anni",
          "Circa un secondo"
        ],
        "why": "2⁵⁶ ≈ 7,2×10¹⁶ chiavi ÷ 10¹² al secondo ≈ 72.000 secondi, circa 20 ore. Ecco perché DES è stato ritirato."
      },
      {
        "q": "Un fornitore dice: \"Il nostro cifrario è proprietario e segreto, quindi è più sicuro di AES.\" Qual è la risposta migliore?",
        "options": [
          "D'accordo: gli attaccanti non possono attaccare ciò che non vedono",
          "Un design segreto prima o poi trapela e non è mai stato rivisto pubblicamente; solo la chiave dovrebbe essere segreta",
          "Solo se la sua chiave è più lunga di 128 bit"
        ],
        "why": "Principio di Kerckhoffs: assumi che l'attaccante conosca l'algoritmo. I cifrari pubblici e ben studiati sono affidabili proprio perché molti esperti non sono riusciti a romperli."
      }
    ]
  }
});
