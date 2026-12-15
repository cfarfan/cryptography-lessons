// Nederlands: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "csprng": {
    "title": "Veilig toeval vs Math.random",
    "summary": "Een site maakt tokens voor wachtwoordherstel met Math.random. Een aanvaller vraagt er een paar aan voor zijn eigen account, achterhaalt de state van de generator en voorspelt de token van het slachtoffer.",
    "nodes": {
      "atk": {
        "label": "Aanvaller",
        "sub": "heeft ook een account",
        "tag": "aanvaller"
      },
      "vic": {
        "label": "Ana",
        "sub": "krijgt herstelmails"
      },
      "app": {
        "label": "Herstelservice",
        "sub": "token = Math.random()"
      },
      "prng": {
        "label": "PRNG-state",
        "sub": "128 bits, een formule",
        "tag": "gewone PRNG"
      },
      "os": {
        "label": "OS-CSPRNG",
        "sub": "hardware-entropie",
        "tag": "veilig"
      },
      "sol": {
        "label": "State-solver",
        "sub": "kent het algoritme"
      }
    },
    "edges": {
      "p-a": "next()",
      "o-a": "32 bytes",
      "a-v": "mail token",
      "x-a": "herstel",
      "a-x": "token",
      "x-s": "3 tokens"
    },
    "steps": [
      {
        "title": "Tokens die willekeurig lijken",
        "text": [
          "Wachtwoord vergeten? De site mailt een herstellink met een token die met Math.random() is gemaakt. Hij lijkt willekeurig: k3f9q2xw….",
          "Maar Math.random is een <b>PRNG</b>: een vaste formule die een kleine interne state omzet in het volgende getal. Gebouwd voor games en simulaties, niet voor geheimen."
        ],
        "flows": [
          "next()",
          "k3f9q2xw…"
        ]
      },
      {
        "title": "De aanvaller verzamelt een paar tokens",
        "text": [
          "De aanvaller klikt drie keer op \"wachtwoord vergeten\" voor zijn eigen account en krijgt drie tokens.",
          "Elke token is een stukje <b>output</b> van de generator, en outputs hangen direct af van de verborgen state."
        ],
        "metrics": [
          {
            "label": "Tokens gezien",
            "value": "3"
          }
        ],
        "flows": [
          "herstel mij",
          "next()",
          "token 1, 2, 3"
        ]
      },
      {
        "title": "Los de verborgen state op",
        "text": [
          "Het algoritme is openbaar (V8 gebruikt xorshift128+). Een solver vindt de ene 128-bit state die die drie tokens oplevert. Dit is <b>state recovery</b>.",
          "Vanaf nu kan de aanvaller elke toekomstige output berekenen."
        ],
        "metrics": [
          {
            "label": "Verborgen state",
            "value": "achterhaald"
          }
        ],
        "flows": [
          "3 tokens",
          "state gevonden"
        ]
      },
      {
        "title": "Voorspel Ana's token",
        "text": [
          "De aanvaller vraagt een herstel aan voor Ana's account. De site mailt haar de volgende output, die de aanvaller al berekend heeft.",
          "Hij opent de herstellink voordat Ana de mail leest. Dat is een <b>account takeover</b>."
        ],
        "metrics": [
          {
            "label": "Ana's account",
            "value": "overgenomen"
          }
        ],
        "flows": [
          "herstel ana",
          "p8d1m0zr…",
          "p8d1m0zr…"
        ],
        "callout": "Voorspelde volgende token: p8d1m0zr…"
      },
      {
        "title": "Gebruik de CSPRNG van het OS",
        "text": [
          "Een <b>CSPRNG</b> (cryptografisch veilige PRNG) wordt door het besturingssysteem gevoed met hardwareruis en is zo ontworpen dat eerdere outputs niets over toekomstige verraden.",
          "Gebruik crypto.randomBytes in Node.js, secrets in Python, SecureRandom in Java. De solver komt nergens."
        ],
        "takeaway": "Alles wat geheim is (sleutels, tokens, salts, nonces) komt uit de CSPRNG van het OS.",
        "subs": {
          "app": "token = 32 CSPRNG-bytes"
        },
        "metrics": [
          {
            "label": "Voorspellen",
            "value": "onhaalbaar"
          }
        ],
        "flows": [
          "32 bytes",
          "token",
          "geen patroon"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wat is de juiste bron voor een sessie-ID in Python?",
        "options": [
          "random.randint met de huidige tijd als seed",
          "secrets.token_urlsafe(32)",
          "uuid1(), die de tijdstempel en het MAC-adres bevat",
          "hash(username + time)"
        ],
        "why": "De module secrets leest de CSPRNG van het OS. De module random, tijdstempels en uuid1 zijn voorspelbaar voor een aanvaller."
      },
      {
        "q": "Een PRNG zoals Math.random seeden met een geheime seed van 64 bits lost het probleem op. Waar?",
        "options": [
          "Waar: een geheime seed maakt outputs onvoorspelbaar",
          "Niet waar: de outputs verraden nog steeds de state, en de formule is niet ontworpen om die te verbergen"
        ],
        "why": "Een gewone PRNG lekt zijn state via zijn outputs, hoe hij ook geseed is. Een CSPRNG is zo ontworpen dat outputs de state niet verraden."
      }
    ]
  },
  "entropy": {
    "title": "Entropie is gokken tellen",
    "summary": "Een willekeurig wachtwoord van 8 kleine letters heeft zo'n 38 bits entropie, vier willekeurige woorden uit een lijst van 7.776 woorden zo'n 52, en een willekeurige sleutel 128: elk bit verdubbelt het aantal gokken.",
    "nodes": {
      "pw": {
        "label": "8 kleine letters",
        "sub": "qmzvtrkb"
      },
      "dw": {
        "label": "4 willekeurige woorden",
        "sub": "otter-lamp-ninth-grove"
      },
      "key": {
        "label": "128-bit sleutel",
        "sub": "willekeurige bytes"
      },
      "coin": {
        "label": "Eén bit",
        "sub": "2 opties · 10 bits = 1.024"
      },
      "rig": {
        "label": "Gokmachine",
        "sub": "10¹⁰ gokken / s",
        "tag": "aanvaller"
      }
    },
    "edges": {
      "r-p": "2³⁸ pogingen",
      "r-d": "2⁵² pogingen",
      "r-k": "2¹²⁸ pogingen"
    },
    "steps": [
      {
        "title": "Een bit is een muntworp",
        "text": [
          "Eén willekeurige muntworp heeft twee even waarschijnlijke uitkomsten: één bit. Tien worpen geven 2¹⁰ = 1.024 uitkomsten.",
          "<b>Entropie</b> telt in bits hoeveel even waarschijnlijke waarden een geheim kan hebben. Elk extra bit verdubbelt de gokken die een aanvaller nodig heeft."
        ],
        "metrics": [
          {
            "label": "1 bit",
            "value": "2"
          },
          {
            "label": "10 bits",
            "value": "1.024"
          },
          {
            "label": "20 bits",
            "value": "≈ 1 miljoen"
          }
        ]
      },
      {
        "title": "8 willekeurige kleine letters: 38 bits",
        "text": [
          "Elke letter heeft 26 opties, dus 8 letters geven 26⁸ ≈ 2×10¹¹ wachtwoorden. Dat is ongeveer 2³⁸: <b>38 bits</b>.",
          "Tegen een snelle hash met 10¹⁰ gokken per seconde kost alles proberen ongeveer 21 seconden."
        ],
        "metrics": [
          {
            "label": "Entropie",
            "value": "≈ 38 bits"
          },
          {
            "label": "Alles proberen",
            "value": "≈ 21 s"
          }
        ],
        "flows": [
          "gok"
        ]
      },
      {
        "title": "4 willekeurige woorden: 52 bits",
        "text": [
          "Gooi dobbelstenen om 4 woorden te kiezen uit een lijst van 7.776 woorden (de <b>diceware</b>-methode). Elk woord voegt log₂ 7.776 ≈ 12,9 bits toe; vier geven er zo'n 52.",
          "Zelfde machine: ongeveer 4 dagen. Achter een trage hash zoals bcrypt veel langer. En het is makkelijk te onthouden."
        ],
        "metrics": [
          {
            "label": "Entropie",
            "value": "≈ 52 bits"
          },
          {
            "label": "Alles proberen",
            "value": "≈ 4 dagen"
          }
        ],
        "flows": [
          "gok"
        ]
      },
      {
        "title": "Een willekeurige sleutel van 128 bits",
        "text": [
          "Een sleutel van 16 willekeurige bytes uit de CSPRNG heeft <b>128 bits</b>: 2¹²⁸ ≈ 3,4×10³⁸ waarden.",
          "Met 10¹⁰ gokken per seconde is dat zo'n 10²¹ jaar. Machines hebben sleutels nodig; mensen passphrases."
        ],
        "metrics": [
          {
            "label": "Entropie",
            "value": "128 bits"
          },
          {
            "label": "Alles proberen",
            "value": "≈ 10²¹ jaar"
          }
        ],
        "flows": [
          "gok"
        ]
      },
      {
        "title": "Alleen toeval telt",
        "text": [
          "Deze getallen kloppen alleen als het geheim <b>willekeurig</b> gekozen is. \"Sunshine1\" is ook 9 tekens, maar mensen kiezen het, dus het staat bovenaan elke goklijst.",
          "Entropie meet hoe het geheim gekozen is, niet hoe het eruitziet."
        ],
        "takeaway": "Entropie = log₂(even waarschijnlijke keuzes). Elk bit verdubbelt het werk van de aanvaller.",
        "subs": {
          "pw": "Sunshine1: door mens gekozen"
        },
        "metrics": [
          {
            "label": "+1 bit",
            "value": "2× gokken"
          },
          {
            "label": "+10 bits",
            "value": "≈ 1.000× gokken"
          }
        ],
        "flows": [
          "Sunshine1?",
          "gok",
          "gok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een pincode heeft 6 willekeurige cijfers. Hoeveel bits entropie is dat ongeveer?",
        "options": [
          "6 bits",
          "Ongeveer 20 bits",
          "Ongeveer 60 bits",
          "128 bits"
        ],
        "why": "10⁶ = 1.000.000 waarden, en 2²⁰ ≈ 1.048.576, dus ongeveer 20 bits. Weinig, en daarom hebben pincodes een limiet op pogingen nodig."
      },
      {
        "q": "Een wachtwoordgenerator kiest 5 willekeurige woorden uit een lijst van 7.776 woorden. Hoeveel bits is dat ongeveer?",
        "options": [
          "Ongeveer 39",
          "Ongeveer 52",
          "Ongeveer 65",
          "Ongeveer 128"
        ],
        "why": "Elk woord voegt log₂ 7.776 ≈ 12,9 bits toe, dus 5 woorden geven ongeveer 65 bits: 7.776 keer meer gokken dan 4 woorden."
      }
    ]
  }
});
