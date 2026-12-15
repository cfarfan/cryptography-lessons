// Italiano: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "dh-paint": {
    "title": "Diffie–Hellman con la vernice",
    "summary": "Ana e Ben si accordano su un colore segreto sul Wi-Fi del bar mentre Eve vede ogni barattolo di vernice che si scambiano: mescolare è facile, separare no.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "laptop al bar"
      },
      "wifi": {
        "label": "Wi-Fi del bar",
        "sub": "tutti possono ascoltare",
        "tag": "rete"
      },
      "ben": {
        "label": "Ben",
        "sub": "laptop al bar"
      },
      "base": {
        "label": "Base pubblica",
        "sub": "giallo · noto a tutti"
      },
      "eve": {
        "label": "Eve",
        "sub": "copia ogni miscela",
        "tag": "attaccante"
      }
    },
    "edges": {
      "w-e": "copia"
    },
    "steps": [
      {
        "title": "Due sconosciuti, una rete aperta",
        "text": [
          "Ana e Ben vogliono cifrare la loro chat, quindi serve a entrambi la stessa chiave segreta. Non si sono mai incontrati, e tutto ciò che inviano passa per il Wi-Fi del bar.",
          "Due persone possono accordarsi su un segreto mentre tutti ascoltano? Questo è lo <b>scambio di chiavi</b>."
        ],
        "metrics": [
          {
            "label": "Segreto condiviso",
            "value": "ancora nessuno"
          },
          {
            "label": "Canale privato",
            "value": "nessuno"
          }
        ]
      },
      {
        "title": "Parti da un colore pubblico",
        "text": [
          "Pensa ai segreti come a della vernice. I due si accordano, in pubblico, su un <b>colore base</b>: giallo.",
          "Ancora niente è nascosto. Chiunque al bar può conoscere la base."
        ],
        "flows": [
          "giallo",
          "giallo"
        ]
      },
      {
        "title": "Ognuno aggiunge un colore privato",
        "text": [
          "Ana aggiunge un <b>colore privato</b>, il rosso, che non invia mai. Ben aggiunge il blu. Ora Ana ha l'arancione, Ben il verde.",
          "Mescolare richiede un secondo. Separare una miscela nei suoi colori è in pratica impossibile."
        ],
        "takeaway": "Facile in un senso, difficile da annullare: tutto il trucco sta in questa asimmetria.",
        "subs": {
          "ana": "rosso segreto · arancione",
          "ben": "blu segreto · verde"
        }
      },
      {
        "title": "Scambiatevi le miscele in pubblico",
        "text": [
          "Inviano le loro miscele sul Wi-Fi. Eve le copia entrambe: ora ha giallo, arancione e verde.",
          "Va bene così. I <b>valori pubblici</b> sono fatti per essere visti."
        ],
        "subs": {
          "eve": "ha giallo, arancione, verde"
        },
        "flows": [
          "arancione",
          "arancione",
          "verde",
          "verde",
          "copia"
        ]
      },
      {
        "title": "Aggiungi ancora una volta il tuo segreto",
        "text": [
          "Ana versa il suo rosso nel verde di Ben. Ben versa il suo blu nell'arancione di Ana.",
          "Ora entrambi i barattoli contengono giallo + rosso + blu: lo stesso marrone. Quel marrone è il loro <b>segreto condiviso</b>."
        ],
        "takeaway": "Stessi tre colori, ordine diverso, stesso risultato.",
        "subs": {
          "ana": "verde + rosso = marrone",
          "ben": "arancione + blu = marrone"
        },
        "metrics": [
          {
            "label": "Segreto condiviso",
            "value": "marrone"
          }
        ]
      },
      {
        "title": "Eve ha ogni barattolo tranne quello giusto",
        "text": [
          "Eve potrebbe mescolare arancione e verde, ma così ha due gialli: la tonalità sbagliata. Per ottenere il marrone dovrebbe estrarre il rosso o il blu da una miscela, e non può.",
          "Nel vero Diffie–Hellman, la vernice sono numeri e separare è un <b>problema matematico difficile</b>."
        ],
        "takeaway": "Diffie–Hellman: pubblica le miscele, tieni gli ingredienti, entrambi arrivano a un solo segreto.",
        "subs": {
          "eve": "arancione + verde = sbagliato"
        },
        "metrics": [
          {
            "label": "Segreto condiviso",
            "value": "marrone"
          },
          {
            "label": "Eve",
            "value": "bloccata"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Nella versione con la vernice, cosa non deve mai inviare Ana sul Wi-Fi?",
        "options": [
          "Il giallo di base",
          "La sua miscela arancione",
          "Il suo rosso privato",
          "La miscela verde di Ben"
        ],
        "why": "La base e le miscele sono pubbliche per design. Solo l'ingrediente privato resta a casa; è quello che servirebbe a Eve."
      },
      {
        "q": "Perché Eve non può semplicemente mescolare le due miscele pubbliche per avere il segreto?",
        "options": [
          "Il risultato contiene la base due volte, quindi è il valore sbagliato",
          "Mescolare è troppo lento per lei",
          "Il Wi-Fi cifra le miscele",
          "Non conosce la base"
        ],
        "why": "arancione + verde = giallo + giallo + rosso + blu. Il segreto richiede esattamente una base, quindi dovrebbe separare, che è la direzione difficile."
      }
    ]
  },
  "dh-numbers": {
    "title": "Diffie–Hellman con i numeri",
    "summary": "La vernice diventa potenze modulari: con i numeri giocattolo p = 23 e g = 5, Ana e Ben arrivano entrambi al segreto 2, ed Eve si trova davanti a un logaritmo discreto.",
    "nodes": {
      "params": {
        "label": "Parametri pubblici",
        "sub": "p = 23 (primo) · g = 5"
      },
      "ana": {
        "label": "Ana",
        "sub": "privato a = 6"
      },
      "ben": {
        "label": "Ben",
        "sub": "privato b = 15"
      },
      "eve": {
        "label": "Eve",
        "sub": "conosce p e g",
        "tag": "attaccante"
      }
    },
    "edges": {
      "a-b": "A = 8",
      "b-a": "B = 19",
      "a-e": "intercettato",
      "b-e": "intercettato"
    },
    "steps": [
      {
        "title": "Numeri pubblici, numeri privati",
        "text": [
          "La vernice diventa aritmetica. Tutti conoscono un primo <code>p = 23</code> e una base <code>g = 5</code>. Sono dimensioni giocattolo, così puoi verificare i conti.",
          "Ana sceglie un <b>esponente privato</b> <code>a = 6</code>; Ben sceglie <code>b = 15</code>. Nessuno dei due viene mai inviato."
        ],
        "metrics": [
          {
            "label": "p (giocattolo)",
            "value": "23"
          },
          {
            "label": "p reale",
            "value": "2048+ bit"
          }
        ],
        "flows": [
          "p, g",
          "p, g"
        ]
      },
      {
        "title": "Mescola: eleva g al tuo segreto",
        "text": [
          "Ana calcola <code>A = g^a mod p</code>: 5<sup>6</sup> = 15.625, e 15.625 mod 23 = 8. Ben ottiene <code>B = 5^15 mod 23 = 19</code>.",
          "<b>mod p</b> tiene solo il resto, quindi i numeri non superano mai p e l'esponente resta nascosto."
        ],
        "subs": {
          "ana": "a = 6 · A = 8",
          "ben": "b = 15 · B = 19"
        },
        "callout": [
          "5⁶ = 15.625 → mod 23 = 8",
          "5¹⁵ mod 23 = 19"
        ]
      },
      {
        "title": "Scambiatevi A e B allo scoperto",
        "text": [
          "Ana invia 8, Ben invia 19. Eve li registra entrambi. Sono le <b>chiavi pubbliche</b> di questo scambio.",
          "Ora Eve conosce p, g, A e B: tutto tranne a e b."
        ],
        "subs": {
          "eve": "conosce 23, 5, 8, 19"
        },
        "flows": [
          null,
          null,
          "copia",
          "copia"
        ]
      },
      {
        "title": "Entrambi arrivano allo stesso numero",
        "text": [
          "Ana calcola <code>B^a = 19^6 mod 23 = 2</code>. Ben calcola <code>A^b = 8^15 mod 23 = 2</code>.",
          "Entrambi valgono <code>g^(a·b) mod p</code>, solo in un ordine diverso. 2 è il <b>segreto condiviso</b>; un suo hash diventa la chiave AES."
        ],
        "takeaway": "(g^b)^a = (g^a)^b: stesso segreto, calcolato da ciascuna parte.",
        "subs": {
          "ana": "19⁶ mod 23 = 2",
          "ben": "8¹⁵ mod 23 = 2"
        },
        "metrics": [
          {
            "label": "Segreto condiviso",
            "value": "2"
          },
          {
            "label": "Inviato in rete",
            "value": "mai"
          }
        ]
      },
      {
        "title": "Eve deve annullare una potenza",
        "text": [
          "Per avere il segreto, a Eve serve a: il numero per cui <code>5^a mod 23 = 8</code>. Trovarlo è il problema del <b>logaritmo discreto</b>.",
          "Con p = 23 le basta provare tutti i 22 esponenti. I numeri giocattolo cadono subito."
        ],
        "subs": {
          "eve": "trova a: 5^a mod 23 = 8"
        },
        "metrics": [
          {
            "label": "Tentativi con p = 23",
            "value": "≤ 22"
          }
        ],
        "callout": "5, 2, 10, 4, 20, 8 ✓ → a = 6"
      },
      {
        "title": "Le dimensioni reali la rendono impossibile",
        "text": [
          "Il vero Diffie–Hellman usa un primo da <b>2048 bit</b> o più: un numero di 617 cifre. Nemmeno i migliori algoritmi noti riescono a calcolarne il logaritmo in un tempo utile.",
          "Il Diffie–Hellman su curve ellittiche (X25519) ottiene la stessa sicurezza con chiavi molto più piccole."
        ],
        "takeaway": "Diffie–Hellman è sicuro perché l'elevamento a potenza mod p è facile e il suo inverso, il logaritmo discreto, no.",
        "subs": {
          "eve": "p ha 617 cifre: bloccata"
        },
        "metrics": [
          {
            "label": "p (reale)",
            "value": "2048 bit"
          },
          {
            "label": "Sicurezza",
            "value": "≈ 112 bit"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Prova giocattolo: p = 23, g = 5, a di Ana = 2, b di Ben = 3. Quanto vale A, il valore che Ana invia?",
        "options": [
          "10",
          "2",
          "25",
          "8"
        ],
        "why": "A = g^a mod p = 5² mod 23 = 25 mod 23 = 2. Si invia il resto della divisione per p."
      },
      {
        "q": "Eve ha p, g, A e B. Quale problema deve risolvere per ottenere il segreto condiviso?",
        "options": [
          "Fattorizzare p in numeri primi",
          "Trovare a da g^a mod p = A (logaritmo discreto)",
          "Invertire una funzione di hash",
          "Indovinare direttamente la chiave AES"
        ],
        "why": "Conoscere a (o b) le permette di calcolare il segreto. Recuperare un esponente da g^a mod p è il problema del logaritmo discreto, impraticabile a 2048 bit."
      }
    ]
  },
  "mitm": {
    "title": "Il man in the middle",
    "summary": "Su un finto hotspot d'albergo, Mallory esegue uno scambio Diffie–Hellman con Ana e un altro con Ben, poi legge tutto ciò che passa in mezzo, finché Ben non firma la sua metà.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "invia A"
      },
      "mal": {
        "label": "Mallory",
        "sub": "gestisce l'hotspot",
        "tag": "attaccante"
      },
      "ben": {
        "label": "Ben",
        "sub": "invia B"
      },
      "cert": {
        "label": "Certificato di Ben",
        "sub": "garantisce la sua chiave"
      }
    },
    "edges": {
      "c-a": "verifica"
    },
    "steps": [
      {
        "title": "La metà di Ana finisce nel posto sbagliato",
        "text": [
          "Ana si collega al Wi-Fi \"Hotel_Guest\". È il laptop di Mallory. Ana avvia Diffie–Hellman con Ben e invia il suo valore A.",
          "Il Diffie–Hellman semplice è <b>non autenticato</b>: niente in A o B dice chi l'ha inviato."
        ],
        "metrics": [
          {
            "label": "Prova di chi ha inviato A",
            "value": "nessuna"
          }
        ],
        "flows": [
          "A"
        ]
      },
      {
        "title": "Mallory si finge Ana",
        "text": [
          "Mallory tiene A e invia a Ben il proprio valore, M, come se venisse da Ana.",
          "Ben non ha modo di distinguere M da un vero A: sono solo numeri. Questa <b>sostituzione</b> è il cuore dell'attacco."
        ],
        "subs": {
          "ben": "crede che M sia di Ana"
        },
        "flows": [
          "M (come Ana)"
        ]
      },
      {
        "title": "Mallory si finge Ben",
        "text": [
          "Ben risponde con B. Mallory lo tiene e invia M ad Ana come se fosse di Ben.",
          "Ogni parte completa uno <b>scambio dall'aspetto normale</b>. Nessun errore compare da nessuna parte."
        ],
        "subs": {
          "ana": "crede che M sia di Ben"
        },
        "flows": [
          "B",
          "M (come Ben)"
        ]
      },
      {
        "title": "Due chiavi, una nel mezzo",
        "text": [
          "Ana condivide la chiave K1 con Mallory; Ben condivide K2 con Mallory. Ana e Ben non condividono nulla.",
          "Mallory ha entrambe le chiavi: è il <b>man in the middle</b>."
        ],
        "takeaway": "La matematica ha funzionato alla perfezione. Solo, con la persona sbagliata.",
        "subs": {
          "ana": "chiave K1 (con Mallory)",
          "ben": "chiave K2 (con Mallory)",
          "mal": "ha K1 e K2"
        },
        "metrics": [
          {
            "label": "Chiavi create",
            "value": "2"
          },
          {
            "label": "Condivise da Ana e Ben",
            "value": "0"
          }
        ]
      },
      {
        "title": "Decifra, leggi, ricifra, inoltra",
        "text": [
          "Ana invia un messaggio con K1. Mallory lo decifra, lo legge o lo modifica, lo cifra di nuovo con K2 e lo passa avanti.",
          "Entrambe le parti vedono una chat cifrata funzionante. Questo <b>relay</b> silenzioso può andare avanti per ore."
        ],
        "flows": [
          "messaggio K1",
          "messaggio K2"
        ],
        "callout": "\"Il codice della porta è 4417\": letto, poi inoltrato"
      },
      {
        "title": "La soluzione: Ben firma la sua metà",
        "text": [
          "Ben firma B con una chiave privata a lungo termine, e il suo <b>certificato</b> dice ad Ana quale chiave è davvero sua. Mallory non può firmare M come Ben, quindi Ana lo rifiuta.",
          "Firme e certificati arrivano nei passi 10 e 11."
        ],
        "takeaway": "Lo scambio di chiavi dà segretezza; solo l'autenticazione ti dice con chi la condividi.",
        "subs": {
          "ana": "rifiuta M: non firmato da Ben",
          "ben": "firma B"
        },
        "metrics": [
          {
            "label": "Prova di chi ha inviato B",
            "value": "firma"
          }
        ],
        "flows": [
          "chiave di Ben",
          "M, firma non valida"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uno scambio Diffie–Hellman si completa senza errori da entrambe le parti. Cosa dimostra?",
        "options": [
          "Che nessuno stava ascoltando",
          "Che ogni parte condivide una chiave con qualcuno, non per forza con l'altra",
          "Che la chiave condivisa è lunga 2048 bit",
          "Che la connessione è autenticata"
        ],
        "why": "Un man in the middle produce due scambi perfettamente validi. Senza firme, il successo non dice nulla su chi c'è dall'altra parte."
      },
      {
        "q": "Quale modifica ferma il man in the middle?",
        "options": [
          "Usare un primo p più grande",
          "Eseguire lo scambio due volte",
          "Calcolare l'hash del segreto condiviso prima di usarlo",
          "Firmare i valori DH con una chiave che l'altra parte può verificare"
        ],
        "why": "L'attacco scambia i valori pubblici. Una firma legata a un'identità nota rende rilevabile un valore scambiato; numeri più grandi o hash in più no."
      }
    ]
  }
});
