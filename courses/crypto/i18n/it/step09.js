// Italiano: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "ecc-points": {
    "title": "Punti su una curva",
    "summary": "Una chiave privata è un numero k e la chiave pubblica è il punto k·G: facile da calcolare, in pratica impossibile da annullare, e circa 12 volte più piccola di una chiave RSA della stessa forza.",
    "nodes": {
      "k": {
        "label": "Chiave privata k",
        "sub": "giocattolo: k = 7",
        "tag": "segreto"
      },
      "g": {
        "label": "Punto base G",
        "sub": "giocattolo: (15, 13)",
        "tag": "pubblico"
      },
      "mul": {
        "label": "Moltiplica k·G",
        "sub": "somma G a sé k volte",
        "tag": "matematica"
      },
      "pub": {
        "label": "Chiave pubblica P",
        "sub": "giocattolo: 7·G = (10, 15)",
        "tag": "pubblico"
      },
      "eve": {
        "label": "Attaccante",
        "sub": "conosce G e P",
        "tag": "attaccante"
      },
      "curve": {
        "label": "Curva giocattolo",
        "sub": "y² = x³ + 7, mod 17 · 18 punti"
      },
      "rsa": {
        "label": "Chiave RSA-3072",
        "sub": "modulo: 384 byte",
        "tag": "stessa forza"
      }
    },
    "edges": {
      "k-m": "k",
      "g-m": "G",
      "m-p": "k·G",
      "p-e": "P",
      "e-k": "k = ?"
    },
    "steps": [
      {
        "title": "Una curva è un insieme di punti",
        "text": [
          "Una <b>curva ellittica</b> è l'insieme dei punti (x, y) che risolvono un'equazione come y² = x³ + 7, con tutti i conti fatti modulo un primo.",
          "La nostra curva giocattolo usa il primo 17 e ha solo 18 punti. Tutti si accordano su un punto di partenza pubblico, G = (15, 13)."
        ],
        "metrics": [
          {
            "label": "Primo giocattolo",
            "value": "17"
          },
          {
            "label": "Punti",
            "value": "18"
          }
        ]
      },
      {
        "title": "Chiave pubblica = k volte G",
        "text": [
          "Due punti si possono sommare per ottenere un terzo punto sulla curva. Sommare G a sé stesso k volte si scrive k·G.",
          "La tua <b>chiave privata</b> è solo il numero k. La tua chiave pubblica è il punto P = k·G. Con il k giocattolo = 7, P = (10, 15)."
        ],
        "takeaway": "Chiave privata: un numero. Chiave pubblica: un punto.",
        "flows": [
          "7",
          "G",
          "(10, 15)"
        ]
      },
      {
        "title": "Veloce: double-and-add",
        "text": [
          "Le chiavi reali sono numeri da 256 bit, circa 10⁷⁷. Sommare G così tante volte non finirebbe mai.",
          "<b>Double-and-add</b> raddoppia G più e più volte (2G, 4G, 8G…) e somma quelli che corrispondono ai bit di k. Sono circa 256 raddoppi più circa 128 somme (≈ 384 passi sui punti): ben sotto il millisecondo."
        ],
        "subs": {
          "k": "un numero da 256 bit",
          "g": "fissato dalla curva",
          "mul": "~256 raddoppi + somme",
          "pub": "un punto (x, y)"
        },
        "metrics": [
          {
            "label": "Passi sui punti",
            "value": "~384"
          },
          {
            "label": "Tempo",
            "value": "< 1 ms"
          }
        ],
        "flows": [
          "k da 256 bit",
          "P"
        ],
        "callout": "giocattolo: 7 = 4 + 2 + 1, quindi 7·G = 4G + 2G + G"
      },
      {
        "title": "Difficile: tornare da P a k",
        "text": [
          "Un attaccante vede G e P e vuole k. È il problema del <b>logaritmo discreto su curve ellittiche</b>.",
          "I punti saltano sulla curva senza uno schema, quindi non c'è scorciatoia. Il miglior attacco noto richiede circa 2¹²⁸ passi su una curva da 256 bit."
        ],
        "takeaway": "k → P è veloce; P → k è fuori portata. Tutto il trucco sta in questo divario.",
        "metrics": [
          {
            "label": "Avanti",
            "value": "< 1 ms"
          },
          {
            "label": "Indietro",
            "value": "~2¹²⁸ passi"
          }
        ],
        "flows": [
          "P",
          "k?"
        ]
      },
      {
        "title": "Stessa forza, chiavi molto più piccole",
        "text": [
          "Una curva da 256 bit dà circa <b>128 bit di sicurezza</b>, più o meno come RSA con un modulo da 3072 bit.",
          "La chiave pubblica sulla curva sta in circa 32 byte; il modulo RSA ne richiede 384. Chiavi più piccole significano handshake e certificati più piccoli."
        ],
        "takeaway": "ECC: sicurezza da RSA con chiavi grandi circa un decimo.",
        "subs": {
          "pub": "circa 32 byte"
        },
        "metrics": [
          {
            "label": "Chiave curva",
            "value": "32 B"
          },
          {
            "label": "RSA-3072",
            "value": "384 B"
          },
          {
            "label": "Sicurezza",
            "value": "~128 bit"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Conosci G e la chiave pubblica di qualcuno P = k·G. Perché non puoi trovare k sommando G a sé stesso finché non arrivi a P?",
        "options": [
          "La somma di punti è un'operazione segreta",
          "k è intorno a 2²⁵⁶, quindi servirebbero troppe somme",
          "P è cifrato con AES",
          "La curva cambia ogni giorno"
        ],
        "why": "La curva e G sono pubblici. L'unica protezione è la dimensione: camminare da G a P un passo alla volta richiede circa tanti passi quanto k, e gli attacchi più furbi richiedono comunque circa 2¹²⁸."
      },
      {
        "q": "Un piccolo sensore ha bisogno di circa 128 bit di sicurezza e ha poco spazio per le chiavi. Quale chiave pubblica è la più piccola?",
        "options": [
          "RSA-3072, 384 byte",
          "RSA-2048, 256 byte",
          "Una chiave su curva da 256 bit, circa 32 byte"
        ],
        "why": "Una curva da 256 bit dà ~128 bit di sicurezza in circa 32 byte. RSA-2048 non è solo più grande ma anche più debole (~112 bit)."
      }
    ]
  },
  "ecdh": {
    "title": "ECDH e X25519",
    "summary": "Due telefoni si scambiano allo scoperto punti pubblici da 32 byte e ciascuno li moltiplica per il proprio segreto: entrambi arrivano allo stesso punto, mentre Eve, in ascolto, no.",
    "nodes": {
      "alice": {
        "label": "Telefono di Ana",
        "sub": "segreto a"
      },
      "bob": {
        "label": "Telefono di Ben",
        "sub": "segreto b"
      },
      "eve": {
        "label": "Eve",
        "sub": "vede G, A e B",
        "tag": "attaccante"
      },
      "sa": {
        "label": "a·B",
        "sub": "giocattolo: 3·(5G) = 15G",
        "tag": "Ana ottiene"
      },
      "sb": {
        "label": "b·A",
        "sub": "giocattolo: 5·(3G) = 15G",
        "tag": "Ben ottiene"
      },
      "keys": {
        "label": "Chiavi di sessione",
        "sub": "HKDF(segreto) → chiavi AES",
        "tag": "KDF"
      }
    },
    "edges": {
      "a-b": "A = a·G",
      "b-a": "B = b·G",
      "a-e": "copia",
      "b-e": "copia"
    },
    "steps": [
      {
        "title": "Ogni parte sceglie un numero segreto",
        "text": [
          "Ana e Ben vogliono una chiave condivisa, ma ogni messaggio tra loro attraversa internet allo scoperto.",
          "Ognuno sceglie un segreto casuale (a, b) e calcola un punto pubblico: A = a·G, B = b·G. Con <b>X25519</b>, ogni chiave pubblica è di 32 byte. Giocattolo: a = 3, b = 5."
        ],
        "subs": {
          "alice": "segreto a · giocattolo a = 3",
          "bob": "segreto b · giocattolo b = 5"
        },
        "metrics": [
          {
            "label": "Chiave pubblica",
            "value": "32 B"
          },
          {
            "label": "Segreto",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Scambiatevi i punti pubblici allo scoperto",
        "text": [
          "Si inviano A e B a vicenda. Non viaggia niente di segreto.",
          "TLS 1.3 porta A nel ClientHello e B nel ServerHello come <b>key share</b>; Signal fa lo stesso con le prekey."
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Entrambi arrivano allo stesso punto",
        "text": [
          "Ana moltiplica il punto di Ben per il suo segreto: a·B. Ben fa b·A. Entrambi valgono a·b·G, il <b>segreto condiviso</b>.",
          "Giocattolo: 3·(5G) = 5·(3G) = 15G. L'ordine non conta."
        ],
        "takeaway": "a·(b·G) = b·(a·G): stesso segreto, mai inviato.",
        "flows": [
          "×a",
          "×b"
        ]
      },
      {
        "title": "Eve è bloccata",
        "text": [
          "Eve ha copiato G, A e B. Per avere a·b·G le serve a o b, cioè risolvere il logaritmo discreto della curva.",
          "Sommare A e B dà (a + b)·G, che non serve a niente. Questo divario è il <b>problema di Diffie–Hellman</b>."
        ],
        "flows": [
          "A",
          "B"
        ],
        "callout": "A + B = 8G, non 15G. Niente a, niente b."
      },
      {
        "title": "Passa il segreto per una KDF",
        "text": [
          "Una coordinata della curva non è fatta di byte casuali uniformi, quindi non diventa mai direttamente una chiave.",
          "Ogni parte la passa per una <b>KDF</b> come HKDF, mescolata con la trascrizione dell'handshake, per ottenere chiavi AES. Entrambi ottengono chiavi identiche."
        ],
        "metrics": [
          {
            "label": "Segreto condiviso",
            "value": "32 B"
          },
          {
            "label": "Chiavi",
            "value": "AES-256"
          }
        ],
        "flows": [
          "32 B",
          "32 B"
        ]
      },
      {
        "title": "Butta via a e b",
        "text": [
          "Dopo l'handshake entrambi i telefoni cancellano a e b. Alla sessione successiva, nuovi.",
          "Anche se più avanti trapela una chiave a lungo termine, il traffico registrato resta chiuso: <b>forward secrecy</b>."
        ],
        "takeaway": "Segreti di curva nuovi per ogni sessione, un punto condiviso, una KDF sopra.",
        "subs": {
          "alice": "a cancellato",
          "bob": "b cancellato"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "sì"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un'attaccante registra oggi un handshake X25519 e l'anno prossimo ruba la chiave del certificato del server. Può decifrare la registrazione?",
        "options": [
          "Sì, la chiave del certificato decifra la sessione",
          "No, il segreto di sessione veniva da a e b monouso che sono stati cancellati",
          "Sì, ma solo se la sessione usava AES-128"
        ],
        "why": "Con ECDH effimero la chiave del certificato serve solo a firmare; la chiave di sessione veniva da a e b, che non esistono più. Questa è la forward secrecy."
      },
      {
        "q": "Perché Ana e Ben passano il punto condiviso per HKDF invece di usarlo direttamente come chiave AES?",
        "options": [
          "Per accorciarlo per la rete",
          "Perché una coordinata della curva non è fatta di byte casuali uniformi, e un segreto dovrebbe dare più chiavi separate",
          "Così Eve non può vedere il punto"
        ],
        "why": "Una KDF trasforma un segreto strutturato in chiavi uniformi e indipendenti (client→server, server→client, e così via)."
      }
    ]
  },
  "ecies": {
    "title": "ECIES: cifrare verso una chiave pubblica",
    "summary": "Cifri un file da 2 MB per un collega offline: una coppia di chiavi monouso, ECDH con la sua chiave pubblica, una KDF e AES-GCM.",
    "nodes": {
      "bpub": {
        "label": "Chiave del collega",
        "sub": "pubblica B · 32 B",
        "tag": "pubblico"
      },
      "eph": {
        "label": "Coppia monouso",
        "sub": "segreto e · E = e·G",
        "tag": "effimera"
      },
      "file": {
        "label": "Il tuo file",
        "sub": "report.pdf · 2 MB"
      },
      "ecdh": {
        "label": "ECDH + KDF",
        "sub": "e·B → HKDF"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "cifra + tag",
        "tag": "cifrario"
      },
      "pkg": {
        "label": "Cosa invii",
        "sub": "E + testo cifrato + tag"
      },
      "bob": {
        "label": "Collega",
        "sub": "segreto b"
      }
    },
    "edges": {
      "b-x": "B",
      "e-x": "e",
      "x-a": "chiave AES",
      "f-a": "in chiaro",
      "e-p": "E",
      "a-p": "sigillato",
      "p-b": "invia"
    },
    "steps": [
      {
        "title": "Cifrare per chi è offline",
        "text": [
          "Devi inviare un report da 2 MB a un collega che dorme. Hai solo la sua chiave pubblica B.",
          "Non esiste un'operazione \"cifra con una chiave di curva\", quindi usi la <b>cifratura ibrida</b>: la curva concorda una chiave, AES cifra i dati."
        ],
        "metrics": [
          {
            "label": "File",
            "value": "2 MB"
          },
          {
            "label": "La sua chiave",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Crea una coppia di chiavi monouso",
        "text": [
          "Generi un nuovo segreto casuale e e il suo punto E = e·G.",
          "Questa coppia di <b>chiavi effimere</b> esiste solo per questo file; al collega non serve rispondere né essere online."
        ]
      },
      {
        "title": "ECDH con la sua chiave pubblica",
        "text": [
          "Moltiplica il suo punto pubblico per il tuo segreto monouso: e·B. È semplice ECDH, solo con una parte offline.",
          "HKDF trasforma il punto condiviso in una <b>chiave AES</b> da 256 bit."
        ],
        "flows": [
          "B",
          "e"
        ]
      },
      {
        "title": "AES-GCM cifra il file",
        "text": [
          "AES-256-GCM cifra il file da 2 MB con quella chiave e aggiunge un <b>tag di autenticazione</b> da 16 byte che si rompe se cambia anche un solo byte.",
          "Il testo cifrato ha la stessa dimensione del file."
        ],
        "metrics": [
          {
            "label": "Testo cifrato",
            "value": "2 MB"
          },
          {
            "label": "Tag",
            "value": "16 B"
          }
        ],
        "flows": [
          "chiave",
          "2 MB"
        ]
      },
      {
        "title": "Invia E con il testo cifrato, cancella e",
        "text": [
          "Invii il punto pubblico monouso E, il testo cifrato e il tag, poi cancelli e.",
          "Il costo in più è minimo: 32 + 16 = 48 byte. E è pubblico, quindi può viaggiare in chiaro come <b>header</b>."
        ],
        "subs": {
          "eph": "e cancellato · E inviato"
        },
        "metrics": [
          {
            "label": "Overhead",
            "value": "48 B"
          }
        ],
        "flows": [
          "E",
          "ct + tag"
        ]
      },
      {
        "title": "Il collega ricostruisce la stessa chiave",
        "text": [
          "Il collega calcola b·E. Poiché b·(e·G) = e·(b·G), è lo stesso punto, quindi HKDF dà la stessa chiave AES.",
          "GCM controlla prima il tag; un solo byte invertito fa rifiutare la <b>decifratura</b>."
        ],
        "takeaway": "ECIES = ECDH monouso + KDF + AES-GCM. Solo chi ha b può aprirlo.",
        "subs": {
          "bob": "b·E → stessa chiave"
        },
        "flows": [
          "pacchetto"
        ]
      }
    ],
    "quiz": [
      {
        "q": "In ECIES, quale di questi deve avere prima il mittente?",
        "options": [
          "La chiave privata del destinatario",
          "Solo la chiave pubblica del destinatario",
          "Una password condivisa con il destinatario",
          "Una connessione attiva con il destinatario"
        ],
        "why": "Il mittente crea la propria coppia di chiavi monouso e fa ECDH con la chiave pubblica del destinatario. Niente di segreto viene condiviso in anticipo."
      },
      {
        "q": "Uno strumento cifra 1.000 file per lo stesso collega ma riusa un solo segreto effimero e per tutti. Cosa va storto?",
        "options": [
          "Niente, e non viene mai inviato",
          "Ogni file ha la stessa chiave AES, quindi una chiave trapelata li apre tutti",
          "I file diventano più grandi"
        ],
        "why": "Stesso e e stesso B danno lo stesso punto condiviso e la stessa chiave AES (con il rischio di riusare il nonce GCM). La coppia deve essere nuova per ogni messaggio."
      }
    ]
  }
});
