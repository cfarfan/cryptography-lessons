// Nederlands: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "rsa-keys": {
    "title": "Een RSA-sleutelpaar",
    "summary": "Met speelgoedpriemgetallen 61 en 53 bouwt Ben een RSA-sleutelpaar, Ana versleutelt 65 tot 2790, en alleen de privé-exponent draait het terug.",
    "nodes": {
      "primes": {
        "label": "Geheime priemen",
        "sub": "p = 61, q = 53"
      },
      "pub": {
        "label": "Publieke sleutel",
        "sub": "n = 3233, e = 17"
      },
      "priv": {
        "label": "Privésleutel",
        "sub": "d = 2753"
      },
      "eve": {
        "label": "Eve",
        "sub": "ziet n en e",
        "tag": "aanvaller"
      },
      "ana": {
        "label": "Ana",
        "sub": "bericht m = 65"
      },
      "ct": {
        "label": "Ciphertext",
        "sub": "c = 2790"
      },
      "ben": {
        "label": "Ben",
        "sub": "maakt de sleutels"
      }
    },
    "edges": {
      "pr-pub": "n = p·q",
      "pr-priv": "via φ",
      "pub-ana": "gepubliceerd",
      "ana-ct": "m¹⁷ mod n",
      "ct-ben": "c^d mod n"
    },
    "steps": [
      {
        "title": "Begin met twee geheime priemgetallen",
        "text": [
          "Ben wil dat iedereen hem geheimen kan sturen. Hij kiest twee willekeurige <b>priemgetallen</b>, p = 61 en q = 53, en vertelt ze aan niemand.",
          "Dit zijn speelgoedgroottes zodat de wiskunde op het scherm past. Echte RSA-priemgetallen zijn elk 1.024 bits of meer."
        ],
        "metrics": [
          {
            "label": "p, q (speelgoed)",
            "value": "61, 53"
          },
          {
            "label": "Echte p, q",
            "value": "elk 1.024+ bits"
          }
        ]
      },
      {
        "title": "De publieke sleutel: n en e",
        "text": [
          "Ben vermenigvuldigt ze: n = 61 × 53 = 3233. Met een kleine exponent e = 17 is het paar (n, e) zijn <b>publieke sleutel</b>.",
          "Die kan hij overal plaatsen. Vermenigvuldigen was makkelijk; van 3233 terug naar 61 en 53 is de moeilijke richting."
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
        "title": "De privésleutel: d",
        "text": [
          "Ben berekent φ = (p − 1)(q − 1) = 60 × 52 = 3120, en dan het getal d met e·d ≡ 1 (mod φ): d = 2753.",
          "Die d is de <b>privésleutel</b>. Om hem te berekenen heb je φ nodig, en voor φ heb je p en q nodig."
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
        "title": "Ana versleutelt met de publieke sleutel",
        "text": [
          "Ana haalt (3233, 17) op en versleutelt haar bericht m = 65: <code>c = m^e mod n</code> = 65<sup>17</sup> mod 3233 = 2790.",
          "Iedereen kan deze stap doen. Dat is het idee van <b>public-key encryptie</b>."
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
        "title": "Alleen Ben kan ontsleutelen",
        "text": [
          "Ben berekent <code>m = c^d mod n</code> = 2790<sup>2753</sup> mod 3233 = 65. Het bericht is terug.",
          "Verheffen tot e en dan tot d heft zichzelf op, omdat e·d ≡ 1 (mod φ). Dit is de RSA-<b>trapdoor</b>."
        ],
        "takeaway": "Versleutel met (n, e); ontsleutel met d. Zelfde n, andere exponenten.",
        "subs": {
          "ben": "krijgt m = 65 terug"
        },
        "flows": [
          "d",
          "2790"
        ]
      },
      {
        "title": "De veiligheid rust op ontbinden",
        "text": [
          "Eve ziet n = 3233 en e = 17. Als ze n kan <b>ontbinden</b> in 61 × 53, bouwt ze φ en d opnieuw. Met speelgoedgetallen kan dat meteen.",
          "Een echte n is 2048 tot 4096 bits (617 tot 1.234 cijfers). Geen bekende methode ontbindt die in bruikbare tijd."
        ],
        "takeaway": "Wie n ontbindt, krijgt de privésleutel. Een grote n houdt dat buiten bereik.",
        "subs": {
          "eve": "3233 = 61 × 53 (speelgoed: makkelijk)"
        },
        "metrics": [
          {
            "label": "Speelgoed-n",
            "value": "meteen ontbonden"
          },
          {
            "label": "Echte n",
            "value": "2048–4096 bits"
          }
        ],
        "flows": [
          "3233"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Speelgoed-RSA met p = 5, q = 11 en e = 3. Wat is n, en wat is φ?",
        "options": [
          "n = 55, φ = 40",
          "n = 16, φ = 40",
          "n = 55, φ = 54",
          "n = 40, φ = 55"
        ],
        "why": "n = p·q = 55. φ = (p − 1)(q − 1) = 4 × 10 = 40. Dan is d de inverse van 3 mod 40, en dat is 27."
      },
      {
        "q": "Wat mag Ben veilig publiceren?",
        "options": [
          "p en q",
          "d",
          "φ",
          "n en e"
        ],
        "why": "De publieke sleutel is (n, e). Met p, q, φ of d kan iedereen de privésleutel berekenen."
      }
    ]
  },
  "textbook-rsa": {
    "title": "Textbook RSA is gebroken",
    "summary": "Een \"ja\"/\"nee\"-stem die met kale RSA is versleuteld, kan iedereen lezen die beide antwoorden met de publieke sleutel versleutelt en vergelijkt; de willekeur van OAEP stopt dat.",
    "nodes": {
      "pub": {
        "label": "Publieke verkiezingssleutel",
        "sub": "(n, e): iedereen kan hem krijgen"
      },
      "voter": {
        "label": "Kiezer",
        "sub": "stemt \"ja\""
      },
      "enc": {
        "label": "RSA-encryptie",
        "sub": "c = m^e mod n, kaal"
      },
      "box": {
        "label": "Stemserver",
        "sub": "bewaart c"
      },
      "eve": {
        "label": "Eve",
        "sub": "ziet stemmen onderweg",
        "tag": "aanvaller"
      },
      "table": {
        "label": "Goktabel van Eve",
        "sub": "\"ja\" → 5c1f… · \"nee\" → 0e73…"
      }
    },
    "edges": {
      "e-eve": "kopie",
      "eve-t": "vergelijk"
    },
    "steps": [
      {
        "title": "Een geheime stemming met RSA",
        "text": [
          "Een online stemming versleutelt elke stem met de publieke RSA-sleutel van de verkiezing, recht uit de formule: <code>c = m^e mod n</code>, zonder padding.",
          "Dat is <b>textbook RSA</b>. Er zijn maar twee mogelijke berichten: \"ja\" en \"nee\"."
        ],
        "metrics": [
          {
            "label": "Mogelijke stemmen",
            "value": "2"
          }
        ],
        "flows": [
          "(n, e)",
          "\"ja\"",
          "5c1f…"
        ]
      },
      {
        "title": "Zelfde stem, zelfde ciphertext",
        "text": [
          "Er gaat niets willekeurigs in de formule. Elke \"ja\" wordt precies <code>5c1f…</code>, elke keer, voor elke kiezer.",
          "Textbook RSA is <b>deterministisch</b>."
        ],
        "flows": [
          "\"ja\"",
          "5c1f…"
        ],
        "callout": "\"ja\" → 5c1f…, keer op keer"
      },
      {
        "title": "Eve versleutelt elke mogelijke stem",
        "text": [
          "De publieke sleutel is openbaar, dus Eve versleutelt zelf \"ja\" en \"nee\". Twee encrypties vormen haar hele <b>goktabel</b>.",
          "Ze heeft de privésleutel nooit nodig."
        ],
        "metrics": [
          {
            "label": "Encrypties voor Eve",
            "value": "2"
          }
        ],
        "flows": [
          "\"ja\", \"nee\""
        ]
      },
      {
        "title": "Match, en de stem ligt op straat",
        "text": [
          "Eve kopieert een stem van het netwerk en zoekt hem op: <code>5c1f…</code> is \"ja\". Elke stem is zo leesbaar.",
          "Met weinig mogelijke berichten is een deterministische cipher een <b>opzoektabel</b>."
        ],
        "takeaway": "Deterministische encryptie + een kleine set berichten = geen geheimhouding.",
        "subs": {
          "table": "5c1f… = \"ja\" ✓"
        },
        "metrics": [
          {
            "label": "Stemmen gelezen",
            "value": "alle"
          }
        ],
        "flows": [
          "5c1f…",
          "match: \"ja\""
        ]
      },
      {
        "title": "OAEP voegt willekeur toe",
        "text": [
          "<b>OAEP</b>-padding mengt verse willekeurige bytes in het bericht vóór de RSA-stap. Dezelfde \"ja\" geeft nu elke keer een andere ciphertext.",
          "Eve's tabel matcht niets meer, en OAEP blokkeert ook andere manipulatietrucs."
        ],
        "takeaway": "Gebruik nooit kale RSA. Versleutel met RSA-OAEP (en onderteken met RSA-PSS).",
        "subs": {
          "enc": "RSA-OAEP: willekeurige padding",
          "table": "91a4… → geen match"
        },
        "metrics": [
          {
            "label": "Zelfde stem, zelfde ciphertext",
            "value": "nooit"
          }
        ],
        "flows": [
          "\"ja\"",
          "91a4…",
          "91a4…",
          "geen match"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een ziekenhuis versleutelt de bloedgroep van elke patiënt (8 mogelijke waarden) met kale RSA onder een gepubliceerde sleutel. Hoe moeilijk is het om ze allemaal te lezen?",
        "options": [
          "Onmogelijk zonder de privésleutel",
          "Makkelijk: versleutel alle 8 waarden en vergelijk",
          "Daarvoor moet je n ontbinden",
          "Alleen mogelijk met een quantumcomputer"
        ],
        "why": "Kale RSA is deterministisch en de sleutel is openbaar, dus 8 encrypties geven een complete opzoektabel."
      },
      {
        "q": "Wat verandert OAEP?",
        "options": [
          "Het maakt de sleutel langer",
          "Het verbergt de publieke sleutel",
          "Het mengt willekeurige bytes in elk bericht, zodat ciphertexts nooit herhalen",
          "Het vervangt RSA door AES"
        ],
        "why": "OAEP is gerandomiseerde padding vóór de RSA-bewerking. Zelfde bericht, elke keer een andere ciphertext, dus gokken en vergelijken faalt."
      }
    ]
  },
  "hybrid-encryption": {
    "title": "Hybride encryptie",
    "summary": "Om een backup van 2 GB naar iemands publieke RSA-sleutel te sturen, versleutel je de data met een verse AES-GCM-sleutel en gebruik je RSA alleen om die sleutel van 32 bytes in te pakken.",
    "nodes": {
      "backup": {
        "label": "Backup",
        "sub": "2 GB"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "snel, elke grootte"
      },
      "key": {
        "label": "AES-sleutel",
        "sub": "32 willekeurige bytes"
      },
      "rsa": {
        "label": "RSA-OAEP",
        "sub": "publieke sleutel ontvanger"
      },
      "pkg": {
        "label": "Versleuteld pakket",
        "sub": "leeg"
      },
      "rcpt": {
        "label": "Ontvanger",
        "sub": "heeft de privésleutel"
      }
    },
    "edges": {
      "b-r": "alle 2 GB?"
    },
    "steps": [
      {
        "title": "RSA kan geen 2 GB dragen",
        "text": [
          "Je moet een backup van 2 GB sturen naar een partner die je alleen een publieke RSA-2048-sleutel gaf. RSA-OAEP met SHA-256 past hooguit <b>190 bytes</b> per bewerking.",
          "Dat zouden meer dan 10 miljoen RSA-bewerkingen zijn, elk duizenden keren trager dan AES op dezelfde bytes."
        ],
        "metrics": [
          {
            "label": "Limiet RSA-2048 OAEP",
            "value": "190 bytes"
          },
          {
            "label": "Bewerkingen nodig",
            "value": "> 10 miljoen"
          }
        ],
        "flows": [
          "2 GB"
        ]
      },
      {
        "title": "Maak een verse AES-sleutel",
        "text": [
          "Genereer in plaats daarvan een willekeurige AES-sleutel van 256 bits, alleen voor deze backup: 32 bytes uit een veilige random generator.",
          "Deze eenmalige sleutel is de <b>data key</b> (of sessiesleutel)."
        ],
        "metrics": [
          {
            "label": "Data key",
            "value": "32 bytes"
          }
        ]
      },
      {
        "title": "AES-GCM versleutelt de data",
        "text": [
          "AES-256-GCM versleutelt de volle 2 GB met de data key en voegt een tag van 16 bytes toe. Met AES-hardware kost dat ongeveer een seconde.",
          "Dit deel draagt het zware werk: <b>symmetrische</b> snelheid voor de grote data."
        ],
        "subs": {
          "pkg": "2 GB ciphertext + tag"
        },
        "flows": [
          "sleutel",
          "2 GB",
          "ciphertext"
        ]
      },
      {
        "title": "RSA pakt alleen de sleutel in",
        "text": [
          "Nu versleutelt RSA-OAEP alleen de AES-sleutel van 32 bytes met de publieke sleutel van de ontvanger. Er komt 256 bytes uit: de <b>wrapped key</b>.",
          "Eén RSA-bewerking, ruim onder de limiet van 190 bytes."
        ],
        "takeaway": "Asymmetrisch voor de sleutel, symmetrisch voor de data.",
        "subs": {
          "pkg": "2 GB ciphertext + wrapped key van 256 bytes"
        },
        "metrics": [
          {
            "label": "RSA-bewerkingen",
            "value": "1"
          },
          {
            "label": "Overhead",
            "value": "256 + 16 bytes"
          }
        ],
        "flows": [
          "32 B",
          "256 B"
        ]
      },
      {
        "title": "De ontvanger draait het om",
        "text": [
          "De privésleutel van de ontvanger pakt de AES-sleutel uit; AES-GCM controleert de tag en ontsleutelt de 2 GB.",
          "Dit is <b>hybride encryptie</b>, het patroon achter PGP, S/MIME en \"envelope encryption\" in de cloud."
        ],
        "takeaway": "Public-key crypto verplaatst een klein geheim; een symmetrische AEAD verplaatst de data.",
        "subs": {
          "rcpt": "pakt sleutel uit → ontsleutelt 2 GB"
        },
        "flows": [
          "pakket"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wat versleutelt de publieke RSA-sleutel eigenlijk bij hybride encryptie?",
        "options": [
          "Het hele bestand, in stukken van 190 bytes",
          "Alleen een willekeurige symmetrische sleutel",
          "De hash van het bestand",
          "De AES-GCM-tag"
        ],
        "why": "RSA pakt de korte willekeurige data key in. De data zelf gaat door de snelle symmetrische AEAD."
      },
      {
        "q": "Je stuurt dezelfde backup van 2 GB naar drie ontvangers. Wat is de goedkoopste juiste aanpak?",
        "options": [
          "Versleutel de backup drie keer met drie AES-sleutels",
          "Versleutel hem één keer met één AES-sleutel, en pak die sleutel drie keer in, één keer per RSA-sleutel van een ontvanger",
          "Versleutel hem drie keer met RSA",
          "Stuur de AES-sleutel in plaintext mee met het bestand"
        ],
        "why": "De bulkencryptie gebeurt één keer. Elke ontvanger heeft alleen zijn eigen ingepakte kopie van 256 bytes van dezelfde data key nodig."
      }
    ]
  }
});
