// Nederlands: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "password-storage": {
    "title": "Sla trage hashes op, geen wachtwoorden",
    "summary": "Een database met 1 miljoen gebruikers lekt. Als plaintext ligt elk wachtwoord op straat; als SHA-256 test een GPU miljarden gokken per seconde; als bcrypt gaat kraken tergend langzaam.",
    "nodes": {
      "atk": {
        "label": "Aanvaller",
        "sub": "gelekte DB · 1 GPU",
        "tag": "aanvaller"
      },
      "plain": {
        "label": "Plaintext",
        "sub": "sunshine1",
        "tag": "opgeslagen als"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "4b1a…e07c",
        "tag": "opgeslagen als"
      },
      "bc": {
        "label": "bcrypt, cost 12",
        "sub": "$2b$12$…",
        "tag": "opgeslagen als"
      }
    },
    "edges": {
      "a-p": "gewoon lezen"
    },
    "steps": [
      {
        "title": "1 miljoen rijen lekken",
        "text": [
          "De gebruikerstabel van een webshop wordt gestolen: 1 miljoen e-mailadressen met wachtwoorden. Wat er in de wachtwoordkolom staat, bepaalt hoe erg dit is.",
          "Als <b>plaintext</b> valt er niets te kraken. Elk wachtwoord ligt meteen op straat, en veel worden hergebruikt voor e-mail en bankrekeningen."
        ],
        "metrics": [
          {
            "label": "Gebruikers",
            "value": "1.000.000"
          },
          {
            "label": "Gelekt",
            "value": "100%"
          }
        ],
        "flows": [
          "1 mln wachtwoorden"
        ]
      },
      {
        "title": "Een snelle hash remt ze maar een beetje",
        "text": [
          "Als SHA-256 ziet de kolom er versleuteld uit. Maar de aanvaller kan waarschijnlijke wachtwoorden hashen en vergelijken.",
          "SHA-256 is een <b>snelle hash</b>: één moderne GPU berekent er zo'n 10 miljard per seconde. Een lijst van 1 miljard veelgebruikte wachtwoorden kost ongeveer 0,1 s per gebruiker."
        ],
        "metrics": [
          {
            "label": "GPU-snelheid (ca.)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "1 miljard gokken",
            "value": "≈ 0,1 s"
          }
        ],
        "flows": [
          "gok"
        ]
      },
      {
        "title": "Expres een trage hash",
        "text": [
          "bcrypt is gebouwd om traag te zijn, en zijn <b>cost factor</b> bepaalt hoe traag. Bij cost 12 kost één hash ongeveer 0,25 s op een server-CPU.",
          "Dezelfde GPU haalt nu nog maar zo'n duizend gokken per seconde. Alle getallen hier zijn ruw; ze hangen af van de hardware."
        ],
        "metrics": [
          {
            "label": "SHA-256 (ca.)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "bcrypt 12 (ca.)",
            "value": "≈ 10³ / s"
          }
        ],
        "flows": [
          "gok"
        ]
      },
      {
        "title": "Reken het uit",
        "text": [
          "Met bcrypt kosten 1 miljard gokken ongeveer 11 dagen voor één gebruiker. Voor alle 1 miljoen gebruikers zo'n 30.000 GPU-jaren.",
          "Zwakke wachtwoorden als 123456 vallen nog steeds, want die staan bovenaan de lijst. Maar het <b>grootste deel</b> van de tabel blijft buiten bereik."
        ],
        "subs": {
          "sha": "hele tabel: ≈ 1 dag",
          "bc": "hele tabel: ≈ 30.000 GPU-jaren"
        },
        "metrics": [
          {
            "label": "Per gebruiker, bcrypt",
            "value": "≈ 11 dagen"
          },
          {
            "label": "Alle gebruikers",
            "value": "≈ 30.000 GPU-jaren"
          }
        ],
        "flows": [
          "gekraakt",
          "nog bezig"
        ]
      },
      {
        "title": "Jij betaalt één keer, zij per gok",
        "text": [
          "Een echte login kost je server één bcrypt-hash: 0,25 s, één keer. De aanvaller betaalt die prijs voor elke gok.",
          "Als hardware sneller wordt, verhoog je de <b>cost</b>: elke +1 verdubbelt het werk."
        ],
        "takeaway": "Sla wachtwoorden op met een trage, instelbare hash, nooit als plaintext of met een snelle hash.",
        "metrics": [
          {
            "label": "Jouw login",
            "value": "≈ 0,25 s"
          },
          {
            "label": "Cost 12 → 13",
            "value": "2× werk"
          }
        ],
        "flows": [
          "direct",
          "snel",
          "traag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een team slaat SHA-512(wachtwoord) op en zegt \"SHA-512 is sterker dan SHA-256, dus we zitten goed\". Wat is het echte probleem?",
        "options": [
          "SHA-512 kan worden omgekeerd",
          "Elke gewone hash is snel, dus gokken blijft goedkoop; gebruik bcrypt, scrypt of Argon2id",
          "SHA-512-digests zijn te lang om op te slaan",
          "Niets: SHA-512 is prima voor wachtwoorden"
        ],
        "why": "Wachtwoorden kraken is gokken, niet omkeren. Met een snelle hash testen aanvallers miljarden gokken per seconde; een trage wachtwoordhash maakt elke gok duur."
      },
      {
        "q": "bcrypt met cost 12 kost 0,25 s. Hardware wordt twee keer zo snel. Wat doe je?",
        "options": [
          "Overstappen op SHA-256",
          "De cost verhogen naar 13 om het werk weer te verdubbelen",
          "De cost verlagen naar 11 om logins snel te houden"
        ],
        "why": "De cost factor is exponentieel: +1 verdubbelt het werk, waardoor de tijd per hash weer terug is waar hij was."
      }
    ]
  },
  "salt": {
    "title": "Salt maakt vooraf berekende tabellen nutteloos",
    "summary": "Drie gebruikers kozen allemaal \"sunshine1\". Zonder salt zijn hun hashes gelijk en kraakt een vooraf berekende tabel ze in één keer; met elk een willekeurige salt is elke hash uniek.",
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
        "sub": "elk 16 willekeurige bytes"
      },
      "h": {
        "label": "Hash",
        "sub": "hash(password)",
        "tag": "hash"
      },
      "db": {
        "label": "Gebruikerstabel",
        "sub": "a1f9… · a1f9… · a1f9…"
      },
      "rt": {
        "label": "Opzoektabel",
        "sub": "vooraf berekende hashes",
        "tag": "aanvaller"
      }
    },
    "edges": {
      "r-d": "opzoeken"
    },
    "steps": [
      {
        "title": "Zelfde wachtwoord, zelfde hash",
        "text": [
          "Ana, Ben en Chen kozen allemaal sunshine1. De site slaat hash(password) op, zonder iets toe te voegen: een <b>unsalted</b> hash.",
          "Hashen is deterministisch, dus alle drie de rijen bevatten dezelfde waarde."
        ],
        "metrics": [
          {
            "label": "Verschillende hashes",
            "value": "1 voor 3 gebruikers"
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
        "title": "Gelijke rijen lekken informatie",
        "text": [
          "Een aanvaller met de tabel ziet dat drie gebruikers een wachtwoord delen, en dat het waarschijnlijk een veelgebruikt wachtwoord is.",
          "Kraak één rij en je hebt ze alle drie. Gelijke hashes maken van één gok veel <b>matches</b>."
        ],
        "metrics": [
          {
            "label": "Gokken nodig",
            "value": "1"
          },
          {
            "label": "Accounts gekraakt",
            "value": "3"
          }
        ],
        "callout": "a1f9… staat er 3 keer: één keer kraken, 3× winst"
      },
      {
        "title": "Eén keer hashen, voor altijd kraken",
        "text": [
          "Erger nog: de aanvaller hoeft helemaal niet te hashen. Hij heeft lang geleden de hashes van miljarden veelgebruikte wachtwoorden één keer berekend.",
          "Kraken is nu opzoeken. Vooraf berekende tabellen, zoals <b>rainbow tables</b>, werken tegen elke unsalted database die die hash gebruikt."
        ],
        "metrics": [
          {
            "label": "Werk per database",
            "value": "≈ 0"
          }
        ],
        "flows": [
          "a1f9… = sunshine1"
        ]
      },
      {
        "title": "Voeg per gebruiker een willekeurige salt toe",
        "text": [
          "Genereer bij het aanmelden voor elke gebruiker 16 willekeurige bytes: een <b>salt</b>. Sla hash(salt ‖ password) op en bewaar de salt in dezelfde rij; hij is niet geheim.",
          "Nu hebben de drie hashes niets meer gemeen."
        ],
        "subs": {
          "h": "hash(salt ‖ password)",
          "db": "7c02… · e95b… · 30da…"
        },
        "metrics": [
          {
            "label": "Verschillende hashes",
            "value": "3 voor 3 gebruikers"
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
        "title": "De tabellen zijn nu nutteloos",
        "text": [
          "Een vooraf berekende tabel zou opnieuw gebouwd moeten worden voor elke mogelijke salt: 2¹²⁸ stuks. De aanvaller moet voor elke gebruiker <b>opnieuw beginnen</b>.",
          "Salt maakt één gok niet trager, dus combineer hem met een trage hash. bcrypt, scrypt en Argon2 voegen de salt voor je toe."
        ],
        "takeaway": "Een unieke willekeurige salt per gebruiker, plus een trage hash.",
        "metrics": [
          {
            "label": "Vooraf berekende tabellen",
            "value": "nutteloos"
          },
          {
            "label": "Werk",
            "value": "× elke gebruiker"
          }
        ],
        "flows": [
          "geen match"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een developer gebruikt één vaste salt voor alle gebruikers, opgeslagen in het configbestand. Wat is er nog mis?",
        "options": [
          "Niets: salt is salt",
          "Gebruikers met hetzelfde wachtwoord krijgen nog steeds dezelfde hash, en één tabel voor die salt kraakt iedereen",
          "De salt moet geheim blijven, niet in de config",
          "Vaste salts maken hashen trager"
        ],
        "why": "Salt helpt alleen als hij per gebruiker uniek is. Eén gedeelde salt betekent alleen dat de aanvaller één nieuwe tabel bouwt en die voor de hele database hergebruikt."
      },
      {
        "q": "Waar sla je de salt van elke gebruiker op?",
        "options": [
          "In een aparte, geheime kluis",
          "Naast de hash, in dezelfde rij",
          "Nergens: genereer hem bij elke login opnieuw"
        ],
        "why": "De salt is geen geheim; je hebt hem nodig om de hash bij het inloggen opnieuw te berekenen. Zijn taak is uniek zijn, niet verborgen."
      }
    ]
  },
  "memory-hard-kdf": {
    "title": "Memory-hard KDF's: scrypt en Argon2",
    "summary": "Argon2id met 64 MB en 3 passes kost zo'n 0,5 s per login, en een GPU van 24 GB kan maar een paar honderd gokken tegelijk draaien in plaats van duizenden.",
    "nodes": {
      "login": {
        "label": "Jouw login",
        "sub": "één gebruiker, één poging"
      },
      "argon": {
        "label": "Argon2id",
        "sub": "64 MB · 3 passes",
        "tag": "KDF"
      },
      "mem": {
        "label": "Geheugen",
        "sub": "gevuld, dan herlezen"
      },
      "gpu": {
        "label": "Kraak-GPU",
        "sub": "16.384 cores · 24 GB",
        "tag": "aanvaller"
      },
      "slots": {
        "label": "Lopende gokken",
        "sub": "≈ 16.000 tegelijk"
      }
    },
    "edges": {
      "g-s": "parallel"
    },
    "steps": [
      {
        "title": "GPU's winnen door duizenden tegelijk te doen",
        "text": [
          "Een GPU heeft duizenden kleine cores. Hashes die weinig geheugen nodig hebben, zoals SHA-256 of zelfs bcrypt (zo'n 4 KB), kunnen op de meeste daarvan tegelijk draaien.",
          "Dat <b>parallellisme</b> is het echte voordeel van de aanvaller tegenover jouw ene server-CPU."
        ],
        "metrics": [
          {
            "label": "GPU-cores",
            "value": "16.384"
          }
        ],
        "flows": [
          "gok"
        ]
      },
      {
        "title": "Laat elke gok veel geheugen nodig hebben",
        "text": [
          "Een <b>memory-hard</b> functie dwingt elke berekening om een groot blok RAM te vullen en in onvoorspelbare volgorde terug te lezen. scrypt en Argon2 werken zo.",
          "Minder geheugen gebruiken kan alleen door veel opnieuw te berekenen, en dat kost meer tijd."
        ],
        "metrics": [
          {
            "label": "Geheugen per gok",
            "value": "64 MB"
          },
          {
            "label": "Passes",
            "value": "3"
          }
        ],
        "flows": [
          "sunshine1",
          "schrijf 64 MB",
          "lees terug"
        ]
      },
      {
        "title": "Goedkoop genoeg voor je server",
        "text": [
          "Met 64 MB en 3 passes kost één login ongeveer 0,5 s op een server, daarna wordt het geheugen vrijgegeven. Deze <b>parameters</b> staan in de hashstring, zodat je ze later kunt verhogen."
        ],
        "metrics": [
          {
            "label": "Logintijd (ca.)",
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
        "title": "De GPU heeft te weinig geheugen, niet te weinig cores",
        "text": [
          "De aanvaller moet elke gok ook 64 MB geven. Een GPU van 24 GB past 24 GB ÷ 64 MB = 384 gokken tegelijk.",
          "De meeste van zijn 16.384 cores staan stil. Geheugen is <b>de bottleneck</b>, en geheugen is duur om op te schalen, zelfs in speciale chips."
        ],
        "subs": {
          "slots": "≈ 384 tegelijk"
        },
        "metrics": [
          {
            "label": "Eerst",
            "value": "≈ 16.000 tegelijk"
          },
          {
            "label": "Argon2id 64 MB",
            "value": "≈ 384 tegelijk"
          }
        ],
        "flows": [
          "gok"
        ]
      },
      {
        "title": "Wat gebruik je",
        "text": [
          "Kies <b>Argon2id</b> voor nieuwe systemen; 64 MB met 3 passes is een van de instellingen die RFC 9106 aanraadt. scrypt is een goede tweede keus, dan bcrypt.",
          "PBKDF2 is alleen time-hard; gebruik het als een standaard zoals FIPS het eist, met een hoog aantal iteraties."
        ],
        "takeaway": "Alleen traag is niet genoeg tegen GPU's: laat elke gok ook geheugen nodig hebben.",
        "flows": [
          "64 MB",
          "gok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Je stelt Argon2id in met 256 MB per hash. Een kraak-GPU heeft 24 GB. Hoeveel gokken kan hij ongeveer tegelijk draaien?",
        "options": [
          "Ongeveer 16.000",
          "Ongeveer 96",
          "Ongeveer 384",
          "Ongeveer 24"
        ],
        "why": "24 GB ÷ 256 MB ≈ 96. Hoe meer geheugen elke gok nodig heeft, hoe minder er tegelijk op de kaart passen."
      },
      {
        "q": "Waarom is bcrypt zwakker dan Argon2id tegen GPU's, zelfs bij een vergelijkbare tijd per hash?",
        "options": [
          "bcrypt heeft geen salt",
          "bcrypt heeft maar een paar KB geheugen nodig, dus veel gokken draaien parallel",
          "bcrypt geeft kortere hashes"
        ],
        "why": "bcrypt is traag, maar klein in geheugen. Met Argon2id kies je een grote geheugenkost, en dat beperkt hoeveel gokken tegelijk draaien."
      }
    ]
  }
});
