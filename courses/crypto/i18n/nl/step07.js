// Nederlands: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "bit-flipping": {
    "title": "Bits omdraaien zonder de sleutel",
    "summary": "Een aanvaller maakt van een versleutelde overboeking van $100 er een van $900 door één bit van AES-CTR-ciphertext om te draaien; met AES-GCM vangt de tag het af.",
    "nodes": {
      "app": {
        "label": "Bankapp",
        "sub": "stuurt amount=$100"
      },
      "mal": {
        "label": "Mallory",
        "sub": "op het netwerk",
        "tag": "aanvaller"
      },
      "srv": {
        "label": "Bankserver",
        "sub": "ontsleutelt, betaalt dan"
      },
      "note": {
        "label": "Byte 8: \"1\" → \"9\"",
        "sub": "0x31 ⊕ 0x39 = 0x08: draai één bit om"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Een versleutelde overboeking",
        "text": [
          "Een bankapp stuurt <code>amount=$100</code>, versleuteld met alleen AES-CTR. Mallory, op het netwerk, kan het niet lezen.",
          "Encryptie geeft <b>vertrouwelijkheid</b>. Houdt het ook wijzigingen tegen?"
        ],
        "metrics": [
          {
            "label": "Overboeking",
            "value": "$100"
          },
          {
            "label": "Integriteitscheck",
            "value": "geen"
          }
        ],
        "flows": [
          "ciphertext"
        ]
      },
      {
        "title": "Ze weet waar het bedrag staat",
        "text": [
          "Het formaat is openbaar: de cijfers beginnen bij byte 8. In CTR geldt plaintext = ciphertext ⊕ keystream, dus een ciphertextbit omdraaien draait hetzelfde plaintextbit om.",
          "Een cipher die je zo kunt bewerken is <b>malleable</b>."
        ],
        "callout": "amount=$100 · byte 8 is \"1\""
      },
      {
        "title": "Eén XOR, geen sleutel nodig",
        "text": [
          "ASCII \"1\" is 0x31 en \"9\" is 0x39; ze verschillen alleen in bit 0x08. Mallory XORt ciphertextbyte 8 met 0x08 en stuurt het bericht door.",
          "Dit is een <b>bit-flipping-aanval</b>: geen sleutel, geen ontsleuteling."
        ],
        "flows": [
          "byte 8 ⊕ 0x08"
        ]
      },
      {
        "title": "De server betaalt $900",
        "text": [
          "De server ontsleutelt en leest <code>amount=$900</code>. Niets lijkt fout: de bytes ontsleutelen netjes.",
          "Zonder <b>integriteits</b>check kan de server een bewerkt bericht niet van een echt bericht onderscheiden."
        ],
        "takeaway": "Alleen encryptie verbergt data; het beschermt die niet tegen wijzigingen.",
        "subs": {
          "srv": "betaald amount=$900"
        },
        "metrics": [
          {
            "label": "Verstuurd",
            "value": "$100"
          },
          {
            "label": "Betaald",
            "value": "$900"
          }
        ],
        "flows": [
          "byte 8 ⊕ 0x08"
        ]
      },
      {
        "title": "AES-GCM: de tag vangt het af",
        "text": [
          "Met AES-GCM voegt de app een <b>authentication tag</b> van 16 bytes toe, met de sleutel berekend over de ciphertext. Mallory's omgedraaide bit past niet meer bij de tag, en een nieuwe maken kan ze niet.",
          "De server controleert eerst de tag en weigert het bericht."
        ],
        "takeaway": "Gebruik authenticated encryption (AEAD): elk gewijzigd bit faalt op de tagcheck.",
        "subs": {
          "app": "AES-GCM + tag van 16 bytes",
          "srv": "tag ✗ → geweigerd"
        },
        "metrics": [
          {
            "label": "Betaald",
            "value": "$0"
          },
          {
            "label": "Tag",
            "value": "128 bits"
          }
        ],
        "flows": [
          "data + tag",
          "bewerkt + oude tag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een app versleutelt JSON met alleen AES-CTR. Een aanvaller weet dat het veld \"admin\":false op een vaste offset staat. Wat kan hij doen?",
        "options": [
          "Niets zonder de sleutel",
          "Bits omdraaien om het te veranderen in een andere waarde van dezelfde lengte",
          "De hele JSON lezen",
          "De sleutel uit de offset afleiden"
        ],
        "why": "CTR is malleable: de ciphertext XORen met (oud ⊕ nieuw) verandert de plaintext voorspelbaar. Daarom kon \"false\" zonder de sleutel \"true \" worden (zelfde lengte)."
      },
      {
        "q": "Waarom stopt AES-GCM de wijziging van $100 → $900?",
        "options": [
          "Het gebruikt een andere keystream",
          "Het verbergt waar het bedrag staat",
          "De ontvanger controleert een tag met sleutel over de ciphertext voordat hij die gebruikt",
          "Het versleutelt twee keer"
        ],
        "why": "De tag hangt af van elk ciphertextbit en van de sleutel. De aanvaller kan geen geldige tag berekenen voor het bewerkte bericht, dus het wordt geweigerd."
      }
    ]
  },
  "chacha20-poly1305": {
    "title": "ChaCha20-Poly1305",
    "summary": "Een goedkope telefoon zonder AES-hardware opent een TLS-verbinding met ChaCha20-Poly1305: een snelle software-stream cipher plus een eenmalige MAC, verpakt als één AEAD.",
    "nodes": {
      "phone": {
        "label": "Goedkope telefoon",
        "sub": "geen AES-instructies"
      },
      "cha": {
        "label": "ChaCha20",
        "sub": "20 rondes optellen, roteren, XOR",
        "tag": "stream cipher"
      },
      "poly": {
        "label": "Poly1305",
        "sub": "eenmalige MAC",
        "tag": "MAC"
      },
      "srv": {
        "label": "Webserver",
        "sub": "TLS 1.3"
      }
    },
    "edges": {
      "p-c": "sleutel, nonce, data",
      "c-s": "ciphertext",
      "c-p": "eenmalige sleutel",
      "p-s": "tag van 16 bytes"
    },
    "steps": [
      {
        "title": "Een telefoon zonder AES-hardware",
        "text": [
          "De meeste laptopchips en topmodellen hebben <b>AES-instructies</b>, dus AES-GCM is bijna gratis. Deze goedkope telefoon heeft ze niet.",
          "In software is AES traag, en de snelle versies met tabellen kunnen sleutelbits lekken via cache-timing."
        ],
        "metrics": [
          {
            "label": "AES-hardware",
            "value": "nee"
          },
          {
            "label": "Nodig",
            "value": "snelle, veilige AEAD"
          }
        ]
      },
      {
        "title": "ChaCha20 maakt de keystream",
        "text": [
          "<b>ChaCha20</b> is een stream cipher. Het mengt een sleutel van 256 bits, een nonce van 96 bits en een blokteller met 20 rondes van 32-bit optellen, roteren en XOR.",
          "Er komen keystreamblokken van 64 bytes uit, geXORd met de data, zoals bij CTR."
        ],
        "metrics": [
          {
            "label": "Sleutel",
            "value": "256 bits"
          },
          {
            "label": "Nonce",
            "value": "96 bits"
          }
        ]
      },
      {
        "title": "Poly1305 tagt dit ene bericht",
        "text": [
          "Het eerste blok van ChaCha20 (teller 0) wordt niet voor data gebruikt; het wordt een verse sleutel van 32 bytes voor <b>Poly1305</b>.",
          "Poly1305 is een eenmalige MAC: het maakt van de header en de ciphertext een tag van 16 bytes. Zijn sleutel wordt nooit hergebruikt, en dat maakt hem veilig."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "128 bits"
          }
        ]
      },
      {
        "title": "Eén pakket: authenticated encryption",
        "text": [
          "De server bouwt de Poly1305-sleutel opnieuw, herberekent de tag en vergelijkt. Eén gewijzigd bit waar dan ook en het record wordt weggegooid vóór het ontsleutelen.",
          "Cipher plus MAC, gecombineerd in een vaste veilige volgorde, is een <b>AEAD</b>."
        ],
        "takeaway": "ChaCha20-Poly1305 = stream cipher + eenmalige MAC, verkocht als één AEAD.",
        "subs": {
          "srv": "tag ✓ → ontsleutel"
        }
      },
      {
        "title": "Waarom telefoons en VPN's het fijn vinden",
        "text": [
          "Optellen, roteren en XOR zijn snel en constant-time op elke CPU, dus geen tabellen en geen timinglekken. Op chips zonder AES-hardware is het veel sneller dan AES-GCM in software.",
          "Het is standaard in <b>TLS 1.3</b>, WireGuard en SSH. Zelfde regel als bij GCM: herhaal nooit een nonce onder één sleutel."
        ],
        "takeaway": "Met AES-hardware AES-GCM; zonder ChaCha20-Poly1305. Beide zijn AEAD's.",
        "subs": {
          "phone": "kiest ChaCha20"
        },
        "metrics": [
          {
            "label": "Sleutel / nonce / tag",
            "value": "256 / 96 / 128 bits"
          },
          {
            "label": "Timinglekken",
            "value": "geen, by design"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Waar haalt Poly1305 voor elk bericht zijn sleutel vandaan?",
        "options": [
          "Het hergebruikt de ChaCha20-sleutel direct",
          "Uit het eerste ChaCha20-keystreamblok voor die nonce",
          "Uit het certificaat van de server",
          "Het heeft geen sleutel"
        ],
        "why": "Blok 0 van ChaCha20 onder de nonce van het bericht levert een verse eenmalige sleutel. Poly1305 is alleen veilig als elke sleutel één keer gebruikt wordt."
      },
      {
        "q": "Een server ondersteunt AES-256-GCM en ChaCha20-Poly1305. Wat moet een eenvoudige telefoon zonder AES-instructies kiezen?",
        "options": [
          "AES-256-GCM: groter is veiliger",
          "ChaCha20-Poly1305: snel en constant-time in software",
          "Geen van beide: gebruik AES-CBC",
          "Degene met de kortste nonce"
        ],
        "why": "Beide zijn sterke AEAD's. Zonder AES in hardware is ChaCha20-Poly1305 sneller en vermijdt het cache-timinglekken, en daarom kiezen zulke TLS-clients het."
      }
    ]
  },
  "padding-oracle": {
    "title": "Het padding oracle",
    "summary": "Een server die op \"foute padding\" anders antwoordt dan op \"foute sessie\", laat een aanvaller een AES-CBC-cookie byte voor byte ontsleutelen, zonder sleutel.",
    "nodes": {
      "att": {
        "label": "Aanvaller",
        "sub": "kopieerde een cookie",
        "tag": "aanvaller"
      },
      "srv": {
        "label": "Webserver",
        "sub": "AES-CBC-sessiecookie"
      },
      "pad": {
        "label": "PKCS#7-padding",
        "sub": "3 bytes tekort → 03 03 03"
      },
      "res": {
        "label": "Cookie-plaintext",
        "sub": "48 bytes, alle onbekend"
      }
    },
    "edges": {
      "a-r": "byte voor byte"
    },
    "steps": [
      {
        "title": "Een versleutelde cookie",
        "text": [
          "Een site bewaart de sessie in een cookie: 48 bytes versleuteld met AES-CBC, plus een IV (het willekeurige startblok van CBC). De aanvaller kopieerde de cookie van een slachtoffer, maar kan hem niet lezen.",
          "De server ontsleutelt elke cookie die je hem stuurt. Dat maakt hem een gratis <b>ontsleutelservice</b>, als hij te veel praat."
        ],
        "metrics": [
          {
            "label": "Cookie",
            "value": "3 blokken · 48 bytes"
          },
          {
            "label": "Sleutel bekend",
            "value": "nee"
          }
        ],
        "flows": [
          "cookie"
        ]
      },
      {
        "title": "CBC heeft padding nodig",
        "text": [
          "CBC werkt op volle blokken van 16 bytes, dus het laatste blok wordt aangevuld met <b>padding</b>: N ontbrekende bytes worden N kopieën van de byte N.",
          "Na het ontsleutelen controleert de server eerst die padding."
        ],
        "flows": [
          "laatste blok"
        ],
        "callout": "eindigt 03 03 03 ✓ · eindigt 03 07 03 ✗"
      },
      {
        "title": "Twee verschillende fouten",
        "text": [
          "Kapotte padding geeft \"padding error\". Geldige padding met onzin erin geeft \"invalid session\".",
          "Die twee antwoorden lekken één feit over de ontsleutelde bytes. Een server die dat lekt is een <b>padding oracle</b>."
        ],
        "takeaway": "Elk zichtbaar verschil (melding, statuscode, timing) kan het oracle zijn.",
        "flows": [
          "aangepaste cookie",
          "padding error"
        ],
        "callout": "500 padding error  vs  403 invalid session"
      },
      {
        "title": "Raad één byte, hooguit 256 pogingen",
        "text": [
          "In CBC wordt het vorige ciphertextblok in de volgende plaintext geXORd. De aanvaller verandert de laatste byte ervan en probeert 0 tot 255.",
          "Als het antwoord omslaat naar \"invalid session\", ontsleutelde die byte naar <code>01</code>: geldige padding. Eén XOR geeft dan de <b>echte plaintextbyte</b>."
        ],
        "subs": {
          "res": "47 onbekend · 1 byte gevonden"
        },
        "metrics": [
          {
            "label": "Requests voor deze byte",
            "value": "≤ 256"
          }
        ],
        "flows": [
          "gok 0x00…0xff",
          "invalid session",
          "1 byte"
        ]
      },
      {
        "title": "Herhaal voor elke byte",
        "text": [
          "Daarna mikt de aanvaller op padding <code>02 02</code>, dan <code>03 03 03</code>, elke keer één byte naar links, blok voor blok.",
          "De hele cookie valt in hooguit 48 × 256 = 12.288 requests: minuten <b>geautomatiseerd</b> verkeer."
        ],
        "subs": {
          "res": "user=ana;role=admin;sid=8f1c…"
        },
        "metrics": [
          {
            "label": "Max. requests",
            "value": "12.288"
          },
          {
            "label": "Sleutel nodig",
            "value": "nee"
          }
        ],
        "flows": [
          null,
          null,
          "volgende byte"
        ]
      },
      {
        "title": "De oplossing: controleer eerst een tag",
        "text": [
          "Met een AEAD zoals AES-GCM is er geen padding, en de tag wordt gecontroleerd vóór het ontsleutelen. Elke gemanipuleerde cookie faalt op dezelfde manier, dus er valt niets te leren.",
          "Geef ook één <b>uniforme foutmelding</b> terug, met dezelfde timing bij elke fout."
        ],
        "takeaway": "Authenticeer voordat je ontsleutelt, en faal elke keer op dezelfde manier.",
        "subs": {
          "srv": "AES-GCM: eerst tagcheck"
        },
        "metrics": [
          {
            "label": "Verschillende fouten",
            "value": "1"
          },
          {
            "label": "Gelekte bytes",
            "value": "0"
          }
        ],
        "flows": [
          "aangepaste cookie",
          "tag ✗ (altijd)"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een CBC-server geeft HTTP 500 bij foute padding en HTTP 200 met \"log in\" bij een foute sessie. Is dat een padding oracle?",
        "options": [
          "Nee: geen van beide meldingen noemt padding",
          "Ja: de statuscodes verschillen, en meer heeft de aanvaller niet nodig",
          "Alleen als de aanvaller de sleutel kent",
          "Nee: HTTPS verbergt de statuscode"
        ],
        "why": "Het oracle is elk zichtbaar verschil tussen \"padding ongeldig\" en \"padding geldig\". Andere codes, meldingen of responstijden tellen allemaal."
      },
      {
        "q": "Hoeveel requests zijn er hooguit ongeveer nodig om een CBC-cookie van 32 bytes via een padding oracle te ontsleutelen?",
        "options": [
          "32",
          "256",
          "8.192",
          "2¹²⁸"
        ],
        "why": "Hooguit 256 gokken per byte: 32 × 256 = 8.192. Byte voor byte maakt van een onmogelijke zoektocht een kleine."
      }
    ]
  }
});
