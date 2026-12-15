// Italiano: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "password-storage": {
    "title": "Salva hash lenti, non password",
    "summary": "Trapela un database di 1 milione di utenti. Salvate in chiaro, tutte le password sono esposte; come SHA-256, una GPU prova miliardi di tentativi al secondo; con bcrypt, il cracking procede a passo di lumaca.",
    "nodes": {
      "atk": {
        "label": "Attaccante",
        "sub": "DB trapelato · 1 GPU",
        "tag": "attaccante"
      },
      "plain": {
        "label": "In chiaro",
        "sub": "sunshine1",
        "tag": "salvata come"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "4b1a…e07c",
        "tag": "salvata come"
      },
      "bc": {
        "label": "bcrypt, cost 12",
        "sub": "$2b$12$…",
        "tag": "salvata come"
      }
    },
    "edges": {
      "a-p": "basta leggere"
    },
    "steps": [
      {
        "title": "Trapelano 1 milione di righe",
        "text": [
          "Viene rubata la tabella utenti di un negozio: 1 milione di email con password. Il contenuto della colonna password decide quanto è grave.",
          "Salvate <b>in chiaro</b>, non c'è niente da craccare. Ogni password è esposta subito, e molte sono riusate per email e conti bancari."
        ],
        "metrics": [
          {
            "label": "Utenti",
            "value": "1.000.000"
          },
          {
            "label": "Esposte",
            "value": "100%"
          }
        ],
        "flows": [
          "1 Mln password"
        ]
      },
      {
        "title": "Un hash veloce li rallenta appena",
        "text": [
          "Salvata come SHA-256, la colonna sembra rimescolata. Ma l'attaccante può calcolare l'hash delle password probabili e confrontare.",
          "SHA-256 è un <b>hash veloce</b>: una GPU moderna ne calcola circa 10 miliardi al secondo. Una lista di 1 miliardo di password comuni richiede circa 0,1 s per utente."
        ],
        "metrics": [
          {
            "label": "Velocità GPU (circa)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "1 miliardo di tentativi",
            "value": "≈ 0,1 s"
          }
        ],
        "flows": [
          "tentativo"
        ]
      },
      {
        "title": "Un hash lento apposta",
        "text": [
          "bcrypt è fatto per essere lento, e il suo <b>cost factor</b> decide quanto. A cost 12, un hash richiede circa 0,25 s su una CPU da server.",
          "Ora la stessa GPU riesce a fare solo un migliaio di tentativi al secondo. Tutti i numeri qui sono approssimativi; dipendono dall'hardware."
        ],
        "metrics": [
          {
            "label": "SHA-256 (circa)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "bcrypt 12 (circa)",
            "value": "≈ 10³ / s"
          }
        ],
        "flows": [
          "tentativo"
        ]
      },
      {
        "title": "Fai i conti",
        "text": [
          "Con bcrypt, 1 miliardo di tentativi richiede circa 11 giorni per un solo utente. Per tutto il milione di utenti, circa 30.000 anni-GPU.",
          "Le password deboli come 123456 cadono comunque, perché sono le prime della lista. Ma il <b>grosso</b> della tabella resta fuori portata."
        ],
        "subs": {
          "sha": "tutta la tabella: ≈ 1 giorno",
          "bc": "tutta la tabella: ≈ 30.000 anni-GPU"
        },
        "metrics": [
          {
            "label": "Per utente, bcrypt",
            "value": "≈ 11 giorni"
          },
          {
            "label": "Tutti gli utenti",
            "value": "≈ 30.000 anni-GPU"
          }
        ],
        "flows": [
          "craccate",
          "ancora in corso"
        ]
      },
      {
        "title": "Tu paghi una volta, loro a ogni tentativo",
        "text": [
          "Un login vero costa al tuo server un hash bcrypt: 0,25 s, una volta. L'attaccante paga quel prezzo per ogni singolo tentativo.",
          "Man mano che l'hardware accelera, alza il <b>cost</b>: ogni +1 raddoppia il lavoro."
        ],
        "takeaway": "Salva le password con un hash lento e regolabile, mai in chiaro né con un hash veloce.",
        "metrics": [
          {
            "label": "Il tuo login",
            "value": "≈ 0,25 s"
          },
          {
            "label": "Cost 12 → 13",
            "value": "2× lavoro"
          }
        ],
        "flows": [
          "istantaneo",
          "veloce",
          "lento"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un team salva SHA-512(password) e dice \"SHA-512 è più forte di SHA-256, quindi siamo al sicuro\". Qual è il vero problema?",
        "options": [
          "SHA-512 si può invertire",
          "Qualsiasi hash generico è veloce, quindi i tentativi restano economici; usa bcrypt, scrypt o Argon2id",
          "I digest SHA-512 sono troppo lunghi da salvare",
          "Nessuno: SHA-512 va bene per le password"
        ],
        "why": "Craccare password significa indovinare, non invertire. Un hash veloce permette agli attaccanti di provare miliardi di tentativi al secondo; un hash lento per password rende costoso ogni tentativo."
      },
      {
        "q": "bcrypt a cost 12 richiede 0,25 s. L'hardware raddoppia la velocità. Cosa dovresti fare?",
        "options": [
          "Passare a SHA-256",
          "Alzare il cost a 13 per raddoppiare di nuovo il lavoro",
          "Abbassare il cost a 11 per mantenere veloci i login"
        ],
        "why": "Il cost factor è esponenziale: +1 raddoppia il lavoro, e riporta il tempo per hash dov'era prima."
      }
    ]
  },
  "salt": {
    "title": "Il salt rende inutili le tabelle precalcolate",
    "summary": "Tre utenti hanno scelto tutti \"sunshine1\". Senza salt i loro hash sono identici e una tabella precalcolata li cracca subito; con un salt casuale ciascuno, ogni hash è unico.",
    "nodes": {
      "u1": {
        "label": "Ana",
        "sub": "sunshine1"
      },
      "u2": {
        "label": "Ben",
        "sub": "sunshine1"
      },
      "u3": {
        "label": "Chen",
        "sub": "sunshine1"
      },
      "salt": {
        "label": "Salt",
        "sub": "16 byte casuali a testa"
      },
      "h": {
        "label": "Hash",
        "sub": "hash(password)",
        "tag": "hash"
      },
      "db": {
        "label": "Tabella utenti",
        "sub": "a1f9… · a1f9… · a1f9…"
      },
      "rt": {
        "label": "Tabella di lookup",
        "sub": "hash precalcolati",
        "tag": "attaccante"
      }
    },
    "edges": {
      "r-d": "cerca"
    },
    "steps": [
      {
        "title": "Stessa password, stesso hash",
        "text": [
          "Ana, Ben e Chen hanno scelto tutti sunshine1. Il sito salva hash(password), senza aggiungere nulla: un hash <b>senza salt</b>.",
          "L'hashing è deterministico, quindi tutte e tre le righe contengono lo stesso valore."
        ],
        "metrics": [
          {
            "label": "Hash distinti",
            "value": "1 per 3 utenti"
          }
        ],
        "flows": [
          "sunshine1",
          "sunshine1",
          "sunshine1",
          "a1f9…"
        ]
      },
      {
        "title": "Righe uguali rivelano informazioni",
        "text": [
          "Un attaccante con la tabella vede che tre utenti condividono una password, e che probabilmente è una password comune.",
          "Cracchi una riga e le hai craccate tutte e tre. Hash identici trasformano un tentativo in molte <b>corrispondenze</b>."
        ],
        "metrics": [
          {
            "label": "Tentativi necessari",
            "value": "1"
          },
          {
            "label": "Account craccati",
            "value": "3"
          }
        ],
        "callout": "a1f9… compare 3 volte: cracca una volta, vinci 3×"
      },
      {
        "title": "Un hash una volta, crack per sempre",
        "text": [
          "Peggio ancora, l'attaccante non deve nemmeno calcolare hash. Ha calcolato gli hash di miliardi di password comuni una volta, tempo fa.",
          "Craccare ora è una ricerca in tabella. Le tabelle precalcolate, come le <b>rainbow table</b>, funzionano contro ogni database senza salt che usa quell'hash."
        ],
        "metrics": [
          {
            "label": "Lavoro per database",
            "value": "≈ 0"
          }
        ],
        "flows": [
          "a1f9… = sunshine1"
        ]
      },
      {
        "title": "Aggiungi un salt casuale per utente",
        "text": [
          "All'iscrizione, genera 16 byte casuali per ogni utente: un <b>salt</b>. Salva hash(salt ‖ password) e tieni il salt nella stessa riga; non è segreto.",
          "Ora i tre hash non hanno niente in comune."
        ],
        "subs": {
          "h": "hash(salt ‖ password)",
          "db": "7c02… · e95b… · 30da…"
        },
        "metrics": [
          {
            "label": "Hash distinti",
            "value": "3 per 3 utenti"
          }
        ],
        "flows": [
          "salt",
          "7c02…",
          "e95b…",
          "30da…"
        ]
      },
      {
        "title": "Ora le tabelle sono inutili",
        "text": [
          "Una tabella precalcolata andrebbe ricostruita per ogni salt possibile: 2¹²⁸. L'attaccante deve <b>ricominciare da capo</b> per ogni utente.",
          "Il salt non rende più lento un singolo tentativo, quindi abbinalo a un hash lento. bcrypt, scrypt e Argon2 aggiungono il salt per te."
        ],
        "takeaway": "Un salt casuale e unico per utente, più un hash lento.",
        "metrics": [
          {
            "label": "Tabelle precalcolate",
            "value": "inutili"
          },
          {
            "label": "Lavoro",
            "value": "× ogni utente"
          }
        ],
        "flows": [
          "nessun match"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uno sviluppatore usa un unico salt fisso per tutti gli utenti, salvato nel file di configurazione. Cosa c'è ancora che non va?",
        "options": [
          "Niente: un salt è un salt",
          "Utenti con la stessa password hanno ancora lo stesso hash, e una sola tabella per quel salt li cracca tutti",
          "Il salt va tenuto segreto, non nella configurazione",
          "I salt fissi rendono l'hashing più lento"
        ],
        "why": "Il salt aiuta solo se è unico per utente. Un salt condiviso significa solo che l'attaccante costruisce una nuova tabella e la riusa per tutto il database."
      },
      {
        "q": "Dove va salvato il salt di ogni utente?",
        "options": [
          "In un vault separato e segreto",
          "Accanto all'hash, nella stessa riga",
          "Da nessuna parte: generalo nuovo a ogni login"
        ],
        "why": "Il salt non è un segreto; ti serve per ricalcolare l'hash al login. Il suo compito è essere unico, non nascosto."
      }
    ]
  },
  "memory-hard-kdf": {
    "title": "KDF memory-hard: scrypt e Argon2",
    "summary": "Argon2id con 64 MB e 3 passate richiede circa 0,5 s per login, e una GPU da 24 GB può eseguire solo poche centinaia di tentativi alla volta invece di migliaia.",
    "nodes": {
      "login": {
        "label": "Il tuo login",
        "sub": "un utente, un tentativo"
      },
      "argon": {
        "label": "Argon2id",
        "sub": "64 MB · 3 passate",
        "tag": "KDF"
      },
      "mem": {
        "label": "Memoria",
        "sub": "riempita, poi riletta"
      },
      "gpu": {
        "label": "GPU da cracking",
        "sub": "16.384 core · 24 GB",
        "tag": "attaccante"
      },
      "slots": {
        "label": "Tentativi in corso",
        "sub": "≈ 16.000 insieme"
      }
    },
    "edges": {
      "g-s": "in parallelo"
    },
    "steps": [
      {
        "title": "Le GPU vincono facendone migliaia insieme",
        "text": [
          "Una GPU ha migliaia di piccoli core. Gli hash che chiedono poca memoria, come SHA-256 o perfino bcrypt (circa 4 KB), girano sulla maggior parte di essi nello stesso momento.",
          "Questo <b>parallelismo</b> è il vero vantaggio dell'attaccante sulla singola CPU del tuo server."
        ],
        "metrics": [
          {
            "label": "Core GPU",
            "value": "16.384"
          }
        ],
        "flows": [
          "tentativo"
        ]
      },
      {
        "title": "Fai sì che ogni tentativo richieda tanta memoria",
        "text": [
          "Una funzione <b>memory-hard</b> costringe ogni calcolo a riempire un grosso blocco di RAM e a rileggerlo in un ordine imprevedibile. scrypt e Argon2 funzionano così.",
          "Usare meno memoria è possibile solo ricalcolando molto, il che costa più tempo."
        ],
        "metrics": [
          {
            "label": "Memoria a tentativo",
            "value": "64 MB"
          },
          {
            "label": "Passate",
            "value": "3"
          }
        ],
        "flows": [
          "sunshine1",
          "scrive 64 MB",
          "rilegge"
        ]
      },
      {
        "title": "Abbastanza economico per il tuo server",
        "text": [
          "Con 64 MB e 3 passate, un login richiede circa 0,5 s su un server, poi la memoria viene liberata. Questi <b>parametri</b> sono salvati dentro la stringa dell'hash, quindi puoi alzarli più avanti."
        ],
        "metrics": [
          {
            "label": "Tempo di login (circa)",
            "value": "≈ 0,5 s"
          }
        ],
        "flows": [
          "login",
          "64 MB"
        ],
        "callout": "$argon2id$v=19$m=65536,t=3,p=4$…"
      },
      {
        "title": "La GPU finisce la memoria, non i core",
        "text": [
          "Anche l'attaccante deve dare 64 MB a ogni tentativo. Una GPU da 24 GB ne contiene 24 GB ÷ 64 MB = 384 alla volta.",
          "La maggior parte dei suoi 16.384 core resta ferma. La memoria è <b>il collo di bottiglia</b>, e scalare la memoria costa caro, anche nei chip su misura."
        ],
        "subs": {
          "slots": "≈ 384 insieme"
        },
        "metrics": [
          {
            "label": "Prima",
            "value": "≈ 16.000 insieme"
          },
          {
            "label": "Argon2id 64 MB",
            "value": "≈ 384 insieme"
          }
        ],
        "flows": [
          "tentativo"
        ]
      },
      {
        "title": "Cosa usare",
        "text": [
          "Scegli <b>Argon2id</b> per i sistemi nuovi; 64 MB con 3 passate è una delle impostazioni consigliate nella RFC 9106. scrypt è una buona seconda scelta, poi bcrypt.",
          "PBKDF2 è solo time-hard; usalo quando uno standard come FIPS lo richiede, con un numero di iterazioni alto."
        ],
        "takeaway": "Contro le GPU non basta essere lenti: fai sì che ogni tentativo richieda anche memoria.",
        "flows": [
          "64 MB",
          "tentativo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Configuri Argon2id con 256 MB per hash. Una GPU da cracking ha 24 GB. Più o meno quanti tentativi può eseguire alla volta?",
        "options": [
          "Circa 16.000",
          "Circa 96",
          "Circa 384",
          "Circa 24"
        ],
        "why": "24 GB ÷ 256 MB ≈ 96. Più memoria richiede ogni tentativo, meno ne entrano nella scheda nello stesso momento."
      },
      {
        "q": "Perché bcrypt è più debole di Argon2id contro le GPU, anche con un tempo per hash simile?",
        "options": [
          "bcrypt non ha salt",
          "bcrypt richiede solo pochi KB di memoria, quindi molti tentativi girano in parallelo",
          "bcrypt produce hash più corti"
        ],
        "why": "bcrypt è lento, ma usa poca memoria. Argon2id ti fa scegliere un costo di memoria alto, che limita quanti tentativi girano insieme."
      }
    ]
  }
});
