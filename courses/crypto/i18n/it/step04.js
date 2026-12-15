// Italiano: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "csprng": {
    "title": "Random sicuro contro Math.random",
    "summary": "Un sito crea i token di reset password con Math.random. Un attaccante ne chiede alcuni per il proprio account, recupera lo stato del generatore e prevede il token della vittima.",
    "nodes": {
      "atk": {
        "label": "Attaccante",
        "sub": "ha anche lui un account",
        "tag": "attaccante"
      },
      "vic": {
        "label": "Ana",
        "sub": "riceve email di reset"
      },
      "app": {
        "label": "Servizio reset",
        "sub": "token = Math.random()"
      },
      "prng": {
        "label": "Stato PRNG",
        "sub": "128 bit, una formula",
        "tag": "PRNG generico"
      },
      "os": {
        "label": "CSPRNG del SO",
        "sub": "entropia hardware",
        "tag": "sicuro"
      },
      "sol": {
        "label": "Solver di stato",
        "sub": "conosce l'algoritmo"
      }
    },
    "edges": {
      "p-a": "next()",
      "o-a": "32 byte",
      "a-v": "token via email",
      "x-a": "reset",
      "a-x": "token",
      "x-s": "3 token"
    },
    "steps": [
      {
        "title": "Token che sembrano casuali",
        "text": [
          "Password dimenticata? Il sito invia via email un link di reset con un token costruito da Math.random(). Sembra casuale: k3f9q2xw….",
          "Ma Math.random è un <b>PRNG</b>: una formula fissa che trasforma un piccolo stato interno nel numero successivo. È nato per giochi e simulazioni, non per i segreti."
        ],
        "flows": [
          "next()",
          "k3f9q2xw…"
        ]
      },
      {
        "title": "L'attaccante raccoglie qualche token",
        "text": [
          "L'attaccante clicca \"password dimenticata\" sul proprio account tre volte e riceve tre token.",
          "Ogni token è una fetta dell'<b>output</b> del generatore, e gli output dipendono direttamente dallo stato nascosto."
        ],
        "metrics": [
          {
            "label": "Token visti",
            "value": "3"
          }
        ],
        "flows": [
          "reset",
          "next()",
          "token 1, 2, 3"
        ]
      },
      {
        "title": "Ricava lo stato nascosto",
        "text": [
          "L'algoritmo è pubblico (V8 usa xorshift128+). Un solver trova l'unico stato da 128 bit che produce quei tre token. È il <b>recupero dello stato</b>.",
          "Da qui in poi, l'attaccante può calcolare ogni output futuro."
        ],
        "metrics": [
          {
            "label": "Stato nascosto",
            "value": "recuperato"
          }
        ],
        "flows": [
          "3 token",
          "stato trovato"
        ]
      },
      {
        "title": "Prevedi il token di Ana",
        "text": [
          "L'attaccante chiede un reset per l'account di Ana. Il sito le invia il prossimo output, che l'attaccante ha già calcolato.",
          "Apre il link di reset prima che Ana legga l'email. È un <b>account takeover</b>."
        ],
        "metrics": [
          {
            "label": "Account di Ana",
            "value": "rubato"
          }
        ],
        "flows": [
          "reset ana",
          "p8d1m0zr…",
          "p8d1m0zr…"
        ],
        "callout": "Prossimo token previsto: p8d1m0zr…"
      },
      {
        "title": "Usa il CSPRNG del sistema operativo",
        "text": [
          "Un <b>CSPRNG</b> (PRNG crittograficamente sicuro) riceve il seed dal sistema operativo a partire dal rumore hardware ed è progettato in modo che gli output passati non rivelino nulla su quelli futuri.",
          "Usa crypto.randomBytes in Node.js, secrets in Python, SecureRandom in Java. Il solver non arriva da nessuna parte."
        ],
        "takeaway": "Tutto ciò che è segreto (chiavi, token, salt, nonce) viene dal CSPRNG del SO.",
        "subs": {
          "app": "token = 32 byte CSPRNG"
        },
        "metrics": [
          {
            "label": "Previsione",
            "value": "impossibile"
          }
        ],
        "flows": [
          "32 byte",
          "token",
          "nessuno schema"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Qual è la fonte giusta per un ID di sessione in Python?",
        "options": [
          "random.randint con seed dall'ora corrente",
          "secrets.token_urlsafe(32)",
          "uuid1(), che include il timestamp e l'indirizzo MAC",
          "hash(username + time)"
        ],
        "why": "Il modulo secrets legge il CSPRNG del SO. Il modulo random, i timestamp e uuid1 sono prevedibili per un attaccante."
      },
      {
        "q": "Dare ai PRNG tipo Math.random un seed segreto da 64 bit risolve il problema. Vero?",
        "options": [
          "Vero: un seed segreto rende imprevedibili gli output",
          "Falso: i suoi output rivelano comunque lo stato, e la formula non è progettata per nasconderlo"
        ],
        "why": "Un PRNG generico rivela il suo stato attraverso gli output, comunque sia stato inizializzato. Un CSPRNG è progettato in modo che gli output non rivelino lo stato."
      }
    ]
  },
  "entropy": {
    "title": "L'entropia conta i tentativi",
    "summary": "Una password di 8 lettere minuscole casuali ha circa 38 bit di entropia, quattro parole casuali da una lista di 7.776 circa 52, e una chiave casuale 128: ogni bit raddoppia i tentativi.",
    "nodes": {
      "pw": {
        "label": "8 lettere minuscole",
        "sub": "qmzvtrkb"
      },
      "dw": {
        "label": "4 parole casuali",
        "sub": "otter-lamp-ninth-grove"
      },
      "key": {
        "label": "Chiave da 128 bit",
        "sub": "byte casuali"
      },
      "coin": {
        "label": "Un bit",
        "sub": "2 scelte · 10 bit = 1.024"
      },
      "rig": {
        "label": "Rig di tentativi",
        "sub": "10¹⁰ tentativi / s",
        "tag": "attaccante"
      }
    },
    "edges": {
      "r-p": "2³⁸ tentativi",
      "r-d": "2⁵² tentativi",
      "r-k": "2¹²⁸ tentativi"
    },
    "steps": [
      {
        "title": "Un bit è un lancio di moneta",
        "text": [
          "Un lancio di moneta casuale ha due esiti ugualmente probabili: un bit. Dieci lanci danno 2¹⁰ = 1.024 esiti.",
          "L'<b>entropia</b> conta, in bit, quanti valori ugualmente probabili potrebbe avere un segreto. Ogni bit in più raddoppia i tentativi che servono a un attaccante."
        ],
        "metrics": [
          {
            "label": "1 bit",
            "value": "2"
          },
          {
            "label": "10 bit",
            "value": "1.024"
          },
          {
            "label": "20 bit",
            "value": "≈ 1 milione"
          }
        ]
      },
      {
        "title": "8 lettere minuscole casuali: 38 bit",
        "text": [
          "Ogni lettera ha 26 opzioni, quindi 8 lettere danno 26⁸ ≈ 2×10¹¹ password. Sono circa 2³⁸: <b>38 bit</b>.",
          "Contro un hash veloce a 10¹⁰ tentativi al secondo, provarle tutte richiede circa 21 secondi."
        ],
        "metrics": [
          {
            "label": "Entropia",
            "value": "≈ 38 bit"
          },
          {
            "label": "Tempo per provarle",
            "value": "≈ 21 s"
          }
        ],
        "flows": [
          "tentativo"
        ]
      },
      {
        "title": "4 parole casuali: 52 bit",
        "text": [
          "Tira i dadi per scegliere 4 parole da una lista di 7.776 (il metodo <b>diceware</b>). Ogni parola aggiunge log₂ 7.776 ≈ 12,9 bit; quattro ne danno circa 52.",
          "Stesso rig: circa 4 giorni. Dietro un hash lento come bcrypt, molto di più. Ed è facile da ricordare."
        ],
        "metrics": [
          {
            "label": "Entropia",
            "value": "≈ 52 bit"
          },
          {
            "label": "Tempo per provarle",
            "value": "≈ 4 giorni"
          }
        ],
        "flows": [
          "tentativo"
        ]
      },
      {
        "title": "Una chiave casuale da 128 bit",
        "text": [
          "Una chiave di 16 byte casuali dal CSPRNG ha <b>128 bit</b>: 2¹²⁸ ≈ 3,4×10³⁸ valori.",
          "A 10¹⁰ tentativi al secondo sono circa 10²¹ anni. Le macchine hanno bisogno di chiavi; le persone di passphrase."
        ],
        "metrics": [
          {
            "label": "Entropia",
            "value": "128 bit"
          },
          {
            "label": "Tempo per provarle",
            "value": "≈ 10²¹ anni"
          }
        ],
        "flows": [
          "tentativo"
        ]
      },
      {
        "title": "Conta solo la casualità",
        "text": [
          "Questi numeri valgono solo se il segreto è stato scelto <b>a caso</b>. Anche \"Sunshine1\" ha 9 caratteri, ma lo scelgono le persone, quindi sta in cima a ogni lista di tentativi.",
          "L'entropia misura come è stato scelto il segreto, non che aspetto ha."
        ],
        "takeaway": "Entropia = log₂(scelte ugualmente probabili). Ogni bit raddoppia il lavoro dell'attaccante.",
        "subs": {
          "pw": "Sunshine1: scelta umana"
        },
        "metrics": [
          {
            "label": "+1 bit",
            "value": "2× tentativi"
          },
          {
            "label": "+10 bit",
            "value": "≈ 1.000× tentativi"
          }
        ],
        "flows": [
          "Sunshine1?",
          "tentativo",
          "tentativo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un PIN ha 6 cifre casuali. Più o meno quanti bit di entropia sono?",
        "options": [
          "6 bit",
          "Circa 20 bit",
          "Circa 60 bit",
          "128 bit"
        ],
        "why": "10⁶ = 1.000.000 valori, e 2²⁰ ≈ 1.048.576, quindi circa 20 bit. Pochi, ed ecco perché i PIN hanno bisogno di un limite ai tentativi."
      },
      {
        "q": "Un generatore di password sceglie 5 parole casuali da una lista di 7.776. Più o meno quanti bit sono?",
        "options": [
          "Circa 39",
          "Circa 52",
          "Circa 65",
          "Circa 128"
        ],
        "why": "Ogni parola aggiunge log₂ 7.776 ≈ 12,9 bit, quindi 5 parole danno circa 65 bit: 7.776 volte più tentativi che con 4 parole."
      }
    ]
  }
});
