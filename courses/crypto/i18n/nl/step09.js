// Nederlands: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "ecc-points": {
    "title": "Punten op een curve",
    "summary": "Een privésleutel is een getal k en de publieke sleutel is het punt k·G: makkelijk te berekenen, in de praktijk onmogelijk terug te draaien, en ongeveer 12 keer kleiner dan een even sterke RSA-sleutel.",
    "nodes": {
      "k": {
        "label": "Privésleutel k",
        "sub": "speelgoed: k = 7",
        "tag": "geheim"
      },
      "g": {
        "label": "Basispunt G",
        "sub": "speelgoed: (15, 13)",
        "tag": "openbaar"
      },
      "mul": {
        "label": "Vermenigvuldig k·G",
        "sub": "tel G k keer bij zichzelf op",
        "tag": "wiskunde"
      },
      "pub": {
        "label": "Publieke sleutel P",
        "sub": "speelgoed: 7·G = (10, 15)",
        "tag": "openbaar"
      },
      "eve": {
        "label": "Aanvaller",
        "sub": "kent G en P",
        "tag": "aanvaller"
      },
      "curve": {
        "label": "Speelgoedcurve",
        "sub": "y² = x³ + 7, mod 17 · 18 punten"
      },
      "rsa": {
        "label": "RSA-3072-sleutel",
        "sub": "modulus: 384 bytes",
        "tag": "even sterk"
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
        "title": "Een curve is een verzameling punten",
        "text": [
          "Een <b>elliptische curve</b> is elk punt (x, y) dat een vergelijking als y² = x³ + 7 oplost, waarbij alle rekenwerk modulo een priemgetal gebeurt.",
          "Onze speelgoedcurve gebruikt het priemgetal 17 en heeft maar 18 punten. Iedereen spreekt één openbaar startpunt af: G = (15, 13)."
        ],
        "metrics": [
          {
            "label": "Speelgoedpriem",
            "value": "17"
          },
          {
            "label": "Punten",
            "value": "18"
          }
        ]
      },
      {
        "title": "Publieke sleutel = k keer G",
        "text": [
          "Twee punten kun je optellen tot een derde punt op de curve. G k keer bij zichzelf optellen schrijf je als k·G.",
          "Je <b>privésleutel</b> is gewoon het getal k. Je publieke sleutel is het punt P = k·G. Met de speelgoed-k = 7 is P = (10, 15)."
        ],
        "takeaway": "Privésleutel: een getal. Publieke sleutel: een punt.",
        "flows": [
          "7",
          "G",
          "(10, 15)"
        ]
      },
      {
        "title": "Snel: double-and-add",
        "text": [
          "Echte sleutels zijn getallen van 256 bits, ongeveer 10⁷⁷. G zo vaak optellen zou nooit klaar zijn.",
          "<b>Double-and-add</b> verdubbelt G steeds opnieuw (2G, 4G, 8G…) en telt de punten op die bij de bits van k passen. Dat zijn ongeveer 256 verdubbelingen plus ongeveer 128 optellingen (≈ 384 puntstappen): ruim onder een milliseconde."
        ],
        "subs": {
          "k": "een getal van 256 bits",
          "g": "vastgelegd door de curve",
          "mul": "~256 verdubbelingen + optellingen",
          "pub": "een punt (x, y)"
        },
        "metrics": [
          {
            "label": "Puntstappen",
            "value": "~384"
          },
          {
            "label": "Tijd",
            "value": "< 1 ms"
          }
        ],
        "flows": [
          "256-bit k",
          "P"
        ],
        "callout": "speelgoed: 7 = 4 + 2 + 1, dus 7·G = 4G + 2G + G"
      },
      {
        "title": "Moeilijk: van P terug naar k",
        "text": [
          "Een aanvaller ziet G en P en wil k. Dat is het <b>elliptic-curve discrete log</b>-probleem.",
          "Punten springen zonder patroon over de curve, dus er is geen shortcut. De beste bekende aanval kost ongeveer 2¹²⁸ stappen op een curve van 256 bits."
        ],
        "takeaway": "k → P is snel; P → k is onbereikbaar. Dat verschil is de hele truc.",
        "metrics": [
          {
            "label": "Vooruit",
            "value": "< 1 ms"
          },
          {
            "label": "Terug",
            "value": "~2¹²⁸ stappen"
          }
        ],
        "flows": [
          "P",
          "k?"
        ]
      },
      {
        "title": "Even sterk, veel kleinere sleutels",
        "text": [
          "Een curve van 256 bits geeft ongeveer <b>128-bit veiligheid</b>, ongeveer gelijk aan RSA met een modulus van 3072 bits.",
          "De publieke curvesleutel past in ongeveer 32 bytes; de RSA-modulus heeft er 384 nodig. Kleinere sleutels betekenen kleinere handshakes en certificaten."
        ],
        "takeaway": "ECC: veiligheid op RSA-niveau met sleutels van ongeveer een tiende van de grootte.",
        "subs": {
          "pub": "ongeveer 32 bytes"
        },
        "metrics": [
          {
            "label": "Curvesleutel",
            "value": "32 B"
          },
          {
            "label": "RSA-3072",
            "value": "384 B"
          },
          {
            "label": "Veiligheid",
            "value": "~128-bit"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Je kent G en iemands publieke sleutel P = k·G. Waarom kun je k niet vinden door G bij zichzelf op te tellen tot je bij P bent?",
        "options": [
          "Punten optellen is een geheime bewerking",
          "k is ongeveer 2²⁵⁶, dus je zou veel te veel optellingen nodig hebben",
          "P is versleuteld met AES",
          "De curve verandert elke dag"
        ],
        "why": "De curve en G zijn openbaar. De enige bescherming is grootte: stap voor stap van G naar P lopen kost ongeveer zoveel stappen als k, en slimmere aanvallen hebben nog steeds rond 2¹²⁸ nodig."
      },
      {
        "q": "Een kleine sensor heeft ongeveer 128-bit veiligheid nodig en weinig ruimte voor sleutels. Welke publieke sleutel is het kleinst?",
        "options": [
          "RSA-3072, 384 bytes",
          "RSA-2048, 256 bytes",
          "Een curvesleutel van 256 bits, ongeveer 32 bytes"
        ],
        "why": "Een curve van 256 bits geeft ~128-bit veiligheid in ongeveer 32 bytes. RSA-2048 is niet alleen groter maar ook zwakker (~112-bit)."
      }
    ]
  },
  "ecdh": {
    "title": "ECDH en X25519",
    "summary": "Twee telefoons wisselen in het openbaar publieke punten van 32 bytes uit en vermenigvuldigen elk met hun eigen geheim: beide komen op hetzelfde punt uit, terwijl Eve, die meeluistert, dat niet kan.",
    "nodes": {
      "alice": {
        "label": "Ana's telefoon",
        "sub": "geheim a"
      },
      "bob": {
        "label": "Bens telefoon",
        "sub": "geheim b"
      },
      "eve": {
        "label": "Eve",
        "sub": "ziet G, A en B",
        "tag": "aanvaller"
      },
      "sa": {
        "label": "a·B",
        "sub": "speelgoed: 3·(5G) = 15G",
        "tag": "Ana krijgt"
      },
      "sb": {
        "label": "b·A",
        "sub": "speelgoed: 5·(3G) = 15G",
        "tag": "Ben krijgt"
      },
      "keys": {
        "label": "Sessiesleutels",
        "sub": "HKDF(geheim) → AES-sleutels",
        "tag": "KDF"
      }
    },
    "edges": {
      "a-b": "A = a·G",
      "b-a": "B = b·G",
      "a-e": "kopie",
      "b-e": "kopie"
    },
    "steps": [
      {
        "title": "Elke kant kiest een geheim getal",
        "text": [
          "Ana en Ben willen een gedeelde sleutel, maar elk bericht tussen hen gaat over het open internet.",
          "Elk kiest een willekeurig geheim (a, b) en berekent een publiek punt: A = a·G, B = b·G. Met <b>X25519</b> is elke publieke sleutel 32 bytes. Speelgoed: a = 3, b = 5."
        ],
        "subs": {
          "alice": "geheim a · speelgoed a = 3",
          "bob": "geheim b · speelgoed b = 5"
        },
        "metrics": [
          {
            "label": "Publieke sleutel",
            "value": "32 B"
          },
          {
            "label": "Geheim",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Wissel de publieke punten in het openbaar",
        "text": [
          "Ze sturen A en B naar elkaar. Er reist niets geheims.",
          "TLS 1.3 stuurt A in de ClientHello en B in de ServerHello als <b>key share</b>; Signal doet hetzelfde met prekeys."
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Beide komen op hetzelfde punt uit",
        "text": [
          "Ana vermenigvuldigt Bens punt met haar geheim: a·B. Ben doet b·A. Beide zijn gelijk aan a·b·G, het <b>gedeelde geheim</b>.",
          "Speelgoed: 3·(5G) = 5·(3G) = 15G. De volgorde maakt niet uit."
        ],
        "takeaway": "a·(b·G) = b·(a·G): hetzelfde geheim, nooit verstuurd.",
        "flows": [
          "×a",
          "×b"
        ]
      },
      {
        "title": "Eve zit vast",
        "text": [
          "Eve kopieerde G, A en B. Om a·b·G te krijgen heeft ze a of b nodig, en dat betekent de discrete log van de curve oplossen.",
          "A en B optellen geeft (a + b)·G, en daar heb je niets aan. Dat verschil is het <b>Diffie–Hellman-probleem</b>."
        ],
        "flows": [
          "A",
          "B"
        ],
        "callout": "A + B = 8G, niet 15G. Geen a, geen b."
      },
      {
        "title": "Haal het geheim door een KDF",
        "text": [
          "Een curvecoördinaat is geen uniform willekeurige reeks bytes, dus die wordt nooit direct een sleutel.",
          "Elke kant haalt hem door een <b>KDF</b> zoals HKDF, gemengd met het transcript van de handshake, om AES-sleutels te krijgen. Beide krijgen identieke sleutels."
        ],
        "metrics": [
          {
            "label": "Gedeeld geheim",
            "value": "32 B"
          },
          {
            "label": "Sleutels",
            "value": "AES-256"
          }
        ],
        "flows": [
          "32 B",
          "32 B"
        ]
      },
      {
        "title": "Gooi a en b weg",
        "text": [
          "Na de handshake wissen beide telefoons a en b. Volgende sessie, nieuwe.",
          "Zelfs als een langlevende sleutel later lekt, blijft opgenomen verkeer op slot: <b>forward secrecy</b>."
        ],
        "takeaway": "Verse curvegeheimen per sessie, één gedeeld punt, een KDF erbovenop.",
        "subs": {
          "alice": "a gewist",
          "bob": "b gewist"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "ja"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een aanvaller neemt vandaag een X25519-handshake op en steelt volgend jaar de certificaatsleutel van de server. Kan ze de opname ontsleutelen?",
        "options": [
          "Ja, de certificaatsleutel ontsleutelt de sessie",
          "Nee, het sessiegeheim kwam van eenmalige a en b die gewist zijn",
          "Ja, maar alleen als de sessie AES-128 gebruikte"
        ],
        "why": "Met ephemeral ECDH ondertekent de certificaatsleutel alleen; de sessiesleutel kwam van a en b, die niet meer bestaan. Dat is forward secrecy."
      },
      {
        "q": "Waarom halen Ana en Ben het gedeelde punt door HKDF in plaats van het direct als AES-sleutel te gebruiken?",
        "options": [
          "Om het korter te maken voor het netwerk",
          "Omdat een curvecoördinaat geen uniform willekeurige bytes is, en één geheim meerdere aparte sleutels moet opleveren",
          "Zodat Eve het punt niet kan zien"
        ],
        "why": "Een KDF maakt van een gestructureerd geheim uniforme, onafhankelijke sleutels (client→server, server→client, enzovoort)."
      }
    ]
  },
  "ecies": {
    "title": "ECIES: versleutelen naar een publieke sleutel",
    "summary": "Je versleutelt een bestand van 2 MB voor een collega die offline is: een eenmalig sleutelpaar, ECDH met zijn publieke sleutel, een KDF en AES-GCM.",
    "nodes": {
      "bpub": {
        "label": "Sleutel collega",
        "sub": "publiek B · 32 B",
        "tag": "openbaar"
      },
      "eph": {
        "label": "Eenmalig paar",
        "sub": "geheim e · E = e·G",
        "tag": "ephemeral"
      },
      "file": {
        "label": "Jouw bestand",
        "sub": "report.pdf · 2 MB"
      },
      "ecdh": {
        "label": "ECDH + KDF",
        "sub": "e·B → HKDF"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "versleutel + tag",
        "tag": "cipher"
      },
      "pkg": {
        "label": "Wat je verstuurt",
        "sub": "E + ciphertext + tag"
      },
      "bob": {
        "label": "Collega",
        "sub": "geheim b"
      }
    },
    "edges": {
      "b-x": "B",
      "e-x": "e",
      "x-a": "AES-sleutel",
      "f-a": "plaintext",
      "e-p": "E",
      "a-p": "verzegeld",
      "p-b": "verstuur"
    },
    "steps": [
      {
        "title": "Versleutelen voor iemand die offline is",
        "text": [
          "Je moet een rapport van 2 MB sturen naar een collega die slaapt. Je hebt alleen zijn publieke sleutel B.",
          "Er bestaat geen bewerking \"versleutel met een curvesleutel\", dus je gebruikt <b>hybride encryptie</b>: de curve spreekt een sleutel af, AES versleutelt de data."
        ],
        "metrics": [
          {
            "label": "Bestand",
            "value": "2 MB"
          },
          {
            "label": "Zijn sleutel",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Maak een eenmalig sleutelpaar",
        "text": [
          "Je genereert een vers willekeurig geheim e en zijn punt E = e·G.",
          "Dit <b>ephemeral</b> sleutelpaar bestaat alleen voor dit ene bestand; de collega hoeft niet te antwoorden en niet online te zijn."
        ]
      },
      {
        "title": "ECDH met zijn publieke sleutel",
        "text": [
          "Vermenigvuldig zijn publieke punt met jouw eenmalige geheim: e·B. Dat is gewone ECDH, alleen met één kant offline.",
          "HKDF maakt van het gedeelde punt een <b>AES-sleutel</b> van 256 bits."
        ],
        "flows": [
          "B",
          "e"
        ]
      },
      {
        "title": "AES-GCM versleutelt het bestand",
        "text": [
          "AES-256-GCM versleutelt het bestand van 2 MB met die sleutel en voegt een <b>authentication tag</b> van 16 bytes toe die breekt als er één byte verandert.",
          "De ciphertext is even groot als het bestand."
        ],
        "metrics": [
          {
            "label": "Ciphertext",
            "value": "2 MB"
          },
          {
            "label": "Tag",
            "value": "16 B"
          }
        ],
        "flows": [
          "sleutel",
          "2 MB"
        ]
      },
      {
        "title": "Stuur E met de ciphertext, wis e",
        "text": [
          "Je stuurt het eenmalige publieke punt E, de ciphertext en de tag, en wist dan e.",
          "De extra kosten zijn klein: 32 + 16 = 48 bytes. E is openbaar, dus het kan onversleuteld mee als <b>header</b>."
        ],
        "subs": {
          "eph": "e gewist · E verstuurd"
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
        "title": "De collega bouwt dezelfde sleutel na",
        "text": [
          "De collega berekent b·E. Omdat b·(e·G) = e·(b·G), is het hetzelfde punt, dus HKDF geeft dezelfde AES-sleutel.",
          "GCM controleert eerst de tag; één omgedraaide byte en de <b>ontsleuteling</b> weigert."
        ],
        "takeaway": "ECIES = eenmalige ECDH + KDF + AES-GCM. Alleen wie b heeft, kan het openen.",
        "subs": {
          "bob": "b·E → zelfde sleutel"
        },
        "flows": [
          "pakket"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wat moet de afzender bij ECIES vooraf hebben?",
        "options": [
          "De privésleutel van de ontvanger",
          "Alleen de publieke sleutel van de ontvanger",
          "Een wachtwoord dat gedeeld is met de ontvanger",
          "Een live verbinding met de ontvanger"
        ],
        "why": "De afzender maakt zijn eigen eenmalige sleutelpaar en doet ECDH met de publieke sleutel van de ontvanger. Er wordt vooraf niets geheims gedeeld."
      },
      {
        "q": "Een tool versleutelt 1.000 bestanden voor dezelfde collega, maar hergebruikt één ephemeral geheim e voor allemaal. Wat gaat er mis?",
        "options": [
          "Niets, e wordt nooit verstuurd",
          "Elk bestand krijgt dezelfde AES-sleutel, dus één gelekte sleutel opent ze allemaal",
          "De bestanden worden groter"
        ],
        "why": "Dezelfde e en dezelfde B geven hetzelfde gedeelde punt en dezelfde AES-sleutel (en riskeren GCM-nonce-hergebruik). Het paar moet per bericht vers zijn."
      }
    ]
  }
});
