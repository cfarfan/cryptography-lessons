// Nederlands: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "aes-blocks": {
    "title": "AES versleutelt blokken van 16 bytes",
    "summary": "Een rapport van 1 MB wordt 65.536 blokken van 16 bytes; AES maakt van elk blok onder de sleutel een ander blok van 16 bytes, in 10, 12 of 14 rondes.",
    "nodes": {
      "file": {
        "label": "Rapport.pdf",
        "sub": "1 MB = 1.048.576 bytes"
      },
      "p1": {
        "label": "P1",
        "tag": "16 bytes"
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
        "label": "Sleutel",
        "sub": "128 bits"
      },
      "aes": {
        "label": "AES",
        "sub": "16 bytes in, 16 uit",
        "tag": "block cipher"
      },
      "rounds": {
        "label": "Eén AES-ronde",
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
        "title": "Een bestand van 1 MB, een machine van 16 bytes",
        "text": [
          "Je moet een rapport van 1 MB versleutelen met AES. AES ziet nooit een bestand: het neemt steeds precies 16 bytes (128 bits).",
          "Dat vaste stuk is de <b>blokgrootte</b>."
        ],
        "metrics": [
          {
            "label": "Bestand",
            "value": "1.048.576 bytes"
          },
          {
            "label": "AES-blok",
            "value": "16 bytes"
          }
        ]
      },
      {
        "title": "Knip het bestand in blokken",
        "text": [
          "Verdeel het bestand in <b>blokken</b> van 16 bytes: 1.048.576 ÷ 16 = 65.536 stuks.",
          "Een bestand waarvan de grootte geen veelvoud van 16 is, krijgt padding, of een mode die het niet nodig heeft."
        ],
        "metrics": [
          {
            "label": "Blokken",
            "value": "65.536"
          }
        ],
        "flows": [
          "knip"
        ]
      },
      {
        "title": "Eén blok erin, één blok eruit",
        "text": [
          "Blok P1 en de sleutel gaan AES in; blok C1 komt eruit, weer precies 16 bytes.",
          "Een <b>block cipher</b> is een geheime schudding van alle 2<sup>128</sup> mogelijke blokken: elke sleutel kiest één omkeerbare schudding, dus dezelfde sleutel maakt van C1 weer P1."
        ],
        "takeaway": "Even groot erin als eruit; alleen de sleutel kan het terugdraaien.",
        "flows": [
          "P1",
          "sleutel",
          "C1"
        ],
        "callout": "C1 = 3f a9 07 c2 … (16 bytes)"
      },
      {
        "title": "Binnenin: dezelfde ronde, herhaald",
        "text": [
          "AES husselt een blok in <b>rondes</b>: bytes vervangen, rijen schuiven, kolommen mengen, een rondesleutel toevoegen. Een langere sleutel krijgt meer rondes.",
          "Het blok blijft 16 bytes bij elke sleutelgrootte; alleen de sleutel en het aantal rondes veranderen."
        ],
        "subs": {
          "key": "128, 192 of 256 bits",
          "aes": "AES-128: 10 rondes"
        },
        "metrics": [
          {
            "label": "AES-128",
            "value": "10 rondes"
          },
          {
            "label": "AES-192",
            "value": "12 rondes"
          },
          {
            "label": "AES-256",
            "value": "14 rondes"
          }
        ],
        "flows": [
          "rondesleutels"
        ]
      },
      {
        "title": "Doe dat nu 65.536 keer",
        "text": [
          "Elk blok gaat door dezelfde AES met dezelfde sleutel. Met AES-instructies in de CPU kost de hele megabyte ongeveer een milliseconde of minder.",
          "Hoe de blokken aan elkaar vastzitten, regelt een <b>mode of operation</b>: de volgende lessen."
        ],
        "takeaway": "AES is een machine van 16 bytes; een mode maakt er een bestandscipher van.",
        "metrics": [
          {
            "label": "AES-aanroepen",
            "value": "65.536"
          },
          {
            "label": "Output",
            "value": "1.048.576 bytes"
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
        "q": "Je stapt over van AES-128 naar AES-256. Wat verandert er?",
        "options": [
          "Het blok groeit naar 32 bytes",
          "De sleutel groeit naar 256 bits en de rondes gaan van 10 naar 14",
          "De ciphertext wordt twee keer zo lang",
          "Niets: de namen zijn marketing"
        ],
        "why": "AES gebruikt altijd blokken van 16 bytes. Het getal in de naam is de sleutelgrootte, die ook het aantal rondes bepaalt: 10, 12 of 14."
      },
      {
        "q": "Hoeveel AES-blokken van 16 bytes heeft een bericht van 64 KB (65.536 bytes)?",
        "options": [
          "4.096",
          "65.536",
          "1.024",
          "16"
        ],
        "why": "Deel de grootte door de blokgrootte: 65.536 ÷ 16 = 4.096 blokken."
      }
    ]
  },
  "ecb-leaks": {
    "title": "ECB lekt patronen",
    "summary": "Een klein smiley-icoon dat blok voor blok in ECB-mode is versleuteld, laat nog steeds zijn glimlach zien; CTR maakt er ruis van.",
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
        "sub": "ECB-mode"
      }
    },
    "edges": {},
    "groups": {
      "gl": "Plaintext: 25 blokken",
      "ge": "ECB-ciphertext",
      "gt": "CTR-ciphertext"
    },
    "steps": [
      {
        "title": "Een icoon van blokken",
        "text": [
          "Hier is een klein icoon van 5×5. Elke cel staat voor één blok van 16 bytes: achtergrondblokken zijn allemaal <code>00</code>-bytes, inktblokken allemaal <code>FF</code>.",
          "Het plaatje heeft dus maar twee verschillende blokken. Die <b>herhaling</b> is normaal in echte bestanden."
        ],
        "metrics": [
          {
            "label": "Blokken",
            "value": "25"
          },
          {
            "label": "Verschillende blokken",
            "value": "2"
          }
        ]
      },
      {
        "title": "ECB: elk blok apart",
        "text": [
          "De eenvoudigste mode, <b>ECB</b> (electronic codebook), versleutelt elk blok apart met dezelfde sleutel.",
          "Elk <code>00</code>-blok wordt <code>c4…</code> en elk <code>FF</code>-blok wordt <code>7e…</code>. Zelfde input, zelfde output, elke keer."
        ],
        "flows": [
          "00…",
          "c4…"
        ]
      },
      {
        "title": "De glimlach overleeft de encryptie",
        "text": [
          "Niemand kan <code>7e…</code> lezen zonder de sleutel. Maar iedereen ziet waar de gelijke blokken zitten, en de omtrek is het <b>lek</b>.",
          "Hetzelfde gebeurt met herhaalde records in een database of vaste headers in een bestand."
        ],
        "takeaway": "ECB verbergt de bytes, maar niet welke blokken gelijk zijn.",
        "metrics": [
          {
            "label": "Verschillende ciphertextblokken",
            "value": "2"
          },
          {
            "label": "Glimlach zichtbaar",
            "value": "ja"
          }
        ]
      },
      {
        "title": "CTR: elke positie krijgt zijn eigen waarde",
        "text": [
          "In <b>CTR</b>-mode wordt elk blok gemengd met een andere tellerwaarde voordat het ciphertext wordt (CBC rijgt in plaats daarvan het vorige blok erin).",
          "De 16 gelijke achtergrondblokken worden nu 16 ongerelateerde ciphertexts. De glimlach is weg."
        ],
        "subs": {
          "enc": "CTR-mode"
        },
        "metrics": [
          {
            "label": "Verschillende ciphertextblokken",
            "value": "25"
          },
          {
            "label": "Glimlach zichtbaar",
            "value": "nee"
          }
        ],
        "flows": [
          "00…",
          "1e…"
        ]
      },
      {
        "title": "Regel: gebruik nooit ECB",
        "text": [
          "Libraries bieden ECB nog steeds aan, vaak als standaard als je geen mode opgeeft. Kies een <b>authenticated mode</b> zoals AES-GCM, die op CTR is gebouwd."
        ],
        "takeaway": "Gelijke plaintextblokken mogen geen gelijke ciphertextblokken geven.",
        "metrics": [
          {
            "label": "ECB",
            "value": "vermijden"
          },
          {
            "label": "GCM",
            "value": "gebruiken"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een tabel slaat het land van elke klant op, versleuteld met AES-ECB onder één sleutel. Wat kan een aanvaller met de tabel te weten komen?",
        "options": [
          "Niets: AES is veilig",
          "Welke klanten hetzelfde land delen, en hoeveel per land",
          "De encryptiesleutel",
          "Alleen het aantal rijen"
        ],
        "why": "ECB zet gelijke plaintextblokken om in gelijke ciphertextblokken, dus gelijke landen verschijnen als gelijke ciphertexts en kunnen geteld worden."
      },
      {
        "q": "Waarom verbergt CTR-mode de glimlach?",
        "options": [
          "Het gebruikt een langere sleutel",
          "Het comprimeert het plaatje eerst",
          "Elke blokpositie krijgt een andere teller, dus gelijke blokken worden anders versleuteld",
          "Het slaat de achtergrondblokken over"
        ],
        "why": "De teller maakt elke positie uniek. Gelijke plaintextblokken op verschillende posities geven niet langer gelijke ciphertext."
      }
    ]
  },
  "ctr-mode": {
    "title": "CTR-mode: een keystream",
    "summary": "CTR versleutelt een teller om een keystream te maken en XORt die met de data, zodat een speler naar minuut 40 van een versleutelde film kan springen zonder de eerste 40 minuten aan te raken.",
    "nodes": {
      "ctr": {
        "label": "Tellerblok",
        "sub": "nonce ‖ 0"
      },
      "aes": {
        "label": "AES",
        "sub": "zelfde sleutel"
      },
      "ks": {
        "label": "Keystream",
        "sub": "blok 0 · 16 bytes"
      },
      "pt": {
        "label": "Filmdata",
        "sub": "plaintextblok 0"
      },
      "xor": {
        "label": "XOR",
        "sub": "bit voor bit"
      },
      "ct": {
        "label": "Ciphertext",
        "sub": "blok 0"
      },
      "player": {
        "label": "Videospeler",
        "sub": "spring naar 40:00"
      }
    },
    "edges": {
      "pl-c": "zoek"
    },
    "steps": [
      {
        "title": "Versleutel een teller, niet de film",
        "text": [
          "Een streamingdienst bewaart een film van 90 minuten, 1,35 GB, versleuteld met AES. In <b>CTR-mode</b> ziet AES de film nooit.",
          "Het versleutelt in plaats daarvan een tellerblok: een nonce die uniek is voor deze film, gevolgd door een bloknummer dat bij 0 begint."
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
        "title": "De output is een keystream",
        "text": [
          "AES maakt van het tellerblok 16 willekeurig ogende bytes. Niemand zonder de sleutel kan ze voorspellen.",
          "Die bytes zijn de <b>keystream</b>: een one-time pad, op bestelling gemaakt."
        ],
        "flows": [
          "nonce ‖ 0",
          "keystream"
        ],
        "callout": "7f 0c 9e 31 … (16 bytes)"
      },
      {
        "title": "XOR de keystream met de data",
        "text": [
          "Ciphertext = filmblok <b>XOR</b> keystream. XOR draait elk databit om waar de keystream een 1 heeft.",
          "Ontsleutelen is dezelfde bewerking: XOR de ciphertext met dezelfde keystream en de film komt terug."
        ],
        "takeaway": "CTR maakt van een block cipher een stream cipher.",
        "flows": [
          "keystream",
          "filmbytes",
          "ciphertext"
        ],
        "callout": "data 0110 ⊕ keystream 1100 = 1010"
      },
      {
        "title": "Blokken wachten niet op elkaar",
        "text": [
          "Blok 1 gebruikt teller 1, blok 2 teller 2, enzovoort. Geen blok hangt van een ander af, dus acht CPU-cores kunnen elk tegelijk keystream maken.",
          "CTR is <b>parallel</b>, en de data heeft geen padding nodig."
        ],
        "subs": {
          "ctr": "nonce ‖ 0, 1, 2, …",
          "ks": "blokken 0, 1, 2, …"
        },
        "metrics": [
          {
            "label": "Filmblokken",
            "value": "84.375.000"
          },
          {
            "label": "Volgorde nodig",
            "value": "geen"
          }
        ],
        "flows": [
          "1, 2, 3…",
          null
        ]
      },
      {
        "title": "Spring meteen naar minuut 40",
        "text": [
          "De kijker springt naar 40:00. Bij 15 MB per minuut is dat byte 600.000.000, dus blok 37.500.000.",
          "De speler zet de teller op 37.500.000 en ontsleutelt vanaf daar. De eerste 40 minuten worden nooit aangeraakt. CTR is <b>seekable</b>."
        ],
        "takeaway": "Elk blok is direct bereikbaar: bereken gewoon zijn teller. De nonce mag nooit herhalen, zoals de volgende les laat zien.",
        "subs": {
          "ctr": "nonce ‖ 37.500.000",
          "ks": "blok 37.500.000",
          "pt": "versleuteld blok 37.500.000",
          "xor": "geeft film op 40:00"
        },
        "metrics": [
          {
            "label": "Blokken overgeslagen",
            "value": "37.500.000"
          },
          {
            "label": "Eerst ontsleuteld",
            "value": "0 bytes"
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
        "q": "Wat gaat er in CTR-mode echt door de AES block cipher?",
        "options": [
          "De plaintextblokken",
          "De ciphertext van het vorige blok",
          "Blokken met nonce ‖ teller",
          "De sleutel zelf"
        ],
        "why": "CTR versleutelt tellerblokken om keystream te maken; de data komt de output van AES alleen via XOR tegen."
      },
      {
        "q": "Een versleuteld log van 1,6 GB gebruikt CTR. Je hebt bytes 800.000.000 tot 800.000.015 nodig. Welk blok ontsleutel je?",
        "options": [
          "Blok 50.000.000, direct",
          "Alle blokken van 0 tot 50.000.000",
          "Blok 800.000.000",
          "Je moet het hele bestand ontsleutelen"
        ],
        "why": "800.000.000 ÷ 16 = 50.000.000. Zet de teller daar en maak één blok keystream; CTR heeft niets daarvoor nodig."
      }
    ]
  },
  "nonce-reuse": {
    "title": "Hergebruik nooit een nonce",
    "summary": "Een chatapp stuurt twee berichten met dezelfde sleutel en nonce; de ciphertexts XORen laat de keystream wegvallen, en één geraden bericht onthult het andere.",
    "nodes": {
      "p1": {
        "label": "Bericht 1",
        "sub": "\"Hallo, Ben!\""
      },
      "ks": {
        "label": "Keystream K",
        "sub": "AES-CTR(key, nonce 7)"
      },
      "p2": {
        "label": "Bericht 2",
        "sub": "\"PIN is 4417\""
      },
      "c1": {
        "label": "Ciphertext 1",
        "sub": "C1 = P1 ⊕ K"
      },
      "eve": {
        "label": "Eve",
        "sub": "neemt verkeer op",
        "tag": "aanvaller"
      },
      "c2": {
        "label": "Ciphertext 2",
        "sub": "C2 = P2 ⊕ K"
      },
      "res": {
        "label": "C1 ⊕ C2",
        "sub": "= P1 ⊕ P2 (K valt weg)"
      }
    },
    "edges": {
      "p1-c1": "⊕ K",
      "p2-c2": "⊕ K"
    },
    "steps": [
      {
        "title": "Bericht 1 gaat de deur uit",
        "text": [
          "Een chatapp versleutelt met AES-CTR. Bericht 1, \"Hallo, Ben!\", wordt geXORd met de keystream K, gemaakt van de sleutel en <b>nonce</b> 7.",
          "Een nonce is een \"number used once\". Hier zet een bug hem na elke herstart van de app terug op 7."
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
        "title": "De app herstart; weer dezelfde nonce",
        "text": [
          "Bericht 2, \"PIN is 4417\", wordt versleuteld met dezelfde sleutel en nonce 7. Dezelfde input voor AES, dus de <b>zelfde keystream</b> K.",
          "Elke ciphertext op zich is nog steeds onleesbaar."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7 (weer)"
          }
        ],
        "flows": [
          "zelfde K",
          "P2"
        ]
      },
      {
        "title": "Eve neemt beide ciphertexts op",
        "text": [
          "Eve zit op het netwerk en bewaart C1 en C2. Ze heeft geen sleutel, en elk ziet eruit als willekeurige bytes.",
          "Maar ze ziet dezelfde nonce in beide pakketheaders: <b>nonce-hergebruik</b>."
        ],
        "subs": {
          "eve": "heeft C1, C2, 2× nonce 7"
        },
        "flows": [
          "C1",
          "C2"
        ]
      },
      {
        "title": "XOR de twee, en de sleutel verdwijnt",
        "text": [
          "Eve XORt C1 met C2. Omdat K ⊕ K = 0, valt de keystream volledig weg.",
          "Wat overblijft is <b>P1 ⊕ P2</b>: de twee plaintexts door elkaar, zonder enige sleutel."
        ],
        "takeaway": "Een keystream hergebruiken haalt de encryptie tussen de twee berichten weg.",
        "flows": [
          "C1 ⊕ C2"
        ],
        "callout": "(P1⊕K) ⊕ (P2⊕K) = P1 ⊕ P2"
      },
      {
        "title": "Eén gok ontgrendelt de ander",
        "text": [
          "Bericht 1 is de standaardgroet van de app, dus Eve gokt \"Hallo, Ben!\". XOR dat in P1 ⊕ P2 en P2 komt eruit: \"PIN is 4417\".",
          "Dit is een <b>known-plaintext</b>-aanval; zelfs gedeeltelijke gokken onthullen de bijbehorende stukken."
        ],
        "subs": {
          "res": "⊕ \"Hallo, Ben!\" = \"PIN is 4417\""
        },
        "metrics": [
          {
            "label": "Sleutel gevonden",
            "value": "nee"
          },
          {
            "label": "Bericht 2 gelezen",
            "value": "ja"
          }
        ]
      },
      {
        "title": "De oplossing: een verse nonce per bericht",
        "text": [
          "Gebruik een <b>unieke nonce</b> per bericht onder één sleutel: een teller die herstarts overleeft, of een willekeurige. De nonce van AES-GCM is 96 bits; met willekeurige nonces stop je na 2<sup>32</sup> berichten per sleutel.",
          "XChaCha20, een variant van ChaCha20 (stap 7), heeft een nonce van 192 bits, dus willekeurige nonces zijn veilig."
        ],
        "takeaway": "Zelfde sleutel + zelfde nonce = zelfde keystream. Laat het paar nooit herhalen.",
        "subs": {
          "ks": "nonce 7, dan 8, 9, …",
          "c1": "C1 = P1 ⊕ K7",
          "c2": "C2 = P2 ⊕ K8"
        },
        "metrics": [
          {
            "label": "GCM-nonce",
            "value": "96 bits"
          },
          {
            "label": "Grens willek. nonce",
            "value": "2³² ber./sleutel"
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
        "q": "Twee bestanden zijn versleuteld met AES-CTR onder dezelfde sleutel en nonce. Je kent bestand A. Wat kun je over bestand B te weten komen?",
        "options": [
          "Niets zonder de sleutel",
          "Alleen de lengte",
          "Heel B, overal waar A het dekt",
          "De sleutel zelf"
        ],
        "why": "C_A ⊕ C_B = A ⊕ B. XOR de bekende A erin en je krijgt B voor elke byte waar A bestaat. De sleutel blijft verborgen, maar is niet meer nodig."
      },
      {
        "q": "Welk nonce-schema is veilig voor AES-GCM onder één sleutel?",
        "options": [
          "Een teller op schijf, zodat hij herstarts overleeft",
          "De huidige tijd in seconden",
          "Altijd 0, want de sleutel is geheim",
          "De lengte van het bericht"
        ],
        "why": "De nonce hoeft alleen uniek te zijn per sleutel. Een blijvende teller garandeert dat; tijdstempels herhalen binnen een seconde en constanten elke keer."
      }
    ]
  }
});
