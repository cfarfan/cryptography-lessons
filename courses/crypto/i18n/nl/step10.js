// Nederlands: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "sign-verify": {
    "title": "Onderteken met privé, verifieer met publiek",
    "summary": "Een leverancier ondertekent een software-update; elke laptop controleert die met de publieke sleutel van de leverancier, dus een mirror die één byte verandert, wordt betrapt.",
    "nodes": {
      "upd": {
        "label": "Update 2.4",
        "sub": "app-2.4.pkg · 80 MB"
      },
      "hash": {
        "label": "SHA-256",
        "sub": "digest van 32 bytes",
        "tag": "hash"
      },
      "sign": {
        "label": "Onderteken",
        "sub": "privésleutel leverancier",
        "tag": "leverancier"
      },
      "mirror": {
        "label": "Downloadmirror",
        "sub": "beheerd door derden",
        "tag": "mirror"
      },
      "laptop": {
        "label": "Laptop",
        "sub": "heeft publieke sleutel"
      },
      "verify": {
        "label": "Verifieer",
        "sub": "hash bestand, check sig",
        "tag": "updater"
      }
    },
    "edges": {
      "u-m": "bestand",
      "s-m": "handtekening",
      "m-l": "bestand + sig"
    },
    "steps": [
      {
        "title": "Updates reizen via vreemden",
        "text": [
          "Een leverancier brengt een update van 80 MB uit. Die bereikt miljoenen laptops via downloadmirrors die de leverancier niet beheert.",
          "Elke laptop mag hem alleen installeren als hij <b>precies</b> is wat de leverancier bouwde."
        ],
        "metrics": [
          {
            "label": "Update",
            "value": "80 MB"
          }
        ],
        "flows": [
          "bestand",
          "bestand"
        ]
      },
      {
        "title": "Hash eerst het bestand",
        "text": [
          "80 MB direct ondertekenen zou traag zijn, dus de leverancier hasht het eerst met SHA-256.",
          "De <b>digest</b> van 32 bytes staat voor het hele bestand: verander één byte en de digest verandert volledig."
        ],
        "metrics": [
          {
            "label": "Digest",
            "value": "32 B"
          }
        ],
        "flows": [
          "80 MB"
        ]
      },
      {
        "title": "Onderteken de digest met de privésleutel",
        "text": [
          "De leverancier ondertekent de digest met zijn privésleutel. Het resultaat is een <b>handtekening</b>: 64 bytes met Ed25519 of ECDSA P-256.",
          "Alleen de privésleutel kan hem maken. De handtekening gaat mee naast het bestand."
        ],
        "metrics": [
          {
            "label": "Handtekening",
            "value": "64 B"
          }
        ],
        "flows": [
          "digest",
          "sig"
        ]
      },
      {
        "title": "Iedereen met de publieke sleutel kan verifiëren",
        "text": [
          "De publieke sleutel van de leverancier zit ingebouwd in de laptop. Die hasht het ontvangen bestand en controleert de handtekening tegen die digest.",
          "Ze kloppen, dus de update is <b>authentiek</b> en wordt geïnstalleerd."
        ],
        "takeaway": "De privésleutel ondertekent, de publieke verifieert. Iedereen kan controleren; maar één kan ondertekenen.",
        "flows": [
          "bestand + sig",
          "geldig"
        ]
      },
      {
        "title": "Eén byte anders, en de verificatie faalt",
        "text": [
          "Een gehackte mirror smokkelt malware erin en verandert het bestand. De digest van de laptop past niet meer bij de ondertekende, dus de check faalt en de update wordt <b>geweigerd</b>.",
          "De aanvaller kan het nieuwe bestand niet ondertekenen: daarvoor is de privésleutel van de leverancier nodig."
        ],
        "takeaway": "Een handtekening bindt de exacte bytes aan de sleutelhouder. Elke wijziging breekt hem.",
        "subs": {
          "mirror": "gehackt · 1 byte anders",
          "verify": "ongeldig · geweigerd"
        },
        "metrics": [
          {
            "label": "Bytes gewijzigd",
            "value": "1"
          },
          {
            "label": "Geïnstalleerd",
            "value": "nee"
          }
        ],
        "flows": [
          "gemanipuleerd",
          "ongeldig"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een aanvaller op de mirror verwisselt zowel de update als de handtekening, en ondertekent de nep-update met haar eigen privésleutel. Wat doet de laptop?",
        "options": [
          "Installeren: het bestand en de handtekening kloppen",
          "Weigeren: de handtekening klopt niet met de publieke sleutel van de leverancier in de laptop",
          "Installeren als de SHA-256-hash in de download klopt",
          "De mirror vragen welke sleutel ondertekende"
        ],
        "why": "Een handtekening telt alleen als hij klopt met een sleutel die je al vertrouwt. De laptop controleert met de publieke sleutel van de leverancier, niet met een sleutel die met de download meekomt."
      },
      {
        "q": "Een mirror publiceert de update van de leverancier met een passende SHA-256-hash ernaast, maar zonder handtekening. Waarom is dat zwakker?",
        "options": [
          "SHA-256 is gebroken",
          "Wie het bestand verandert, kan ook de gepubliceerde hash veranderen",
          "Hashes zijn te lang om te vergelijken"
        ],
        "why": "Achter een losse hash zit geen sleutel. Een handtekening kan alleen met de privésleutel gemaakt worden, dus een aanvaller kan hem niet namaken."
      }
    ]
  },
  "ecdsa-nonce": {
    "title": "ECDSA-nonce-hergebruik lekt de privésleutel",
    "summary": "De ondertekenserver van een consolemaker gebruikte voor elke handtekening dezelfde geheime nonce; twee handtekeningen waren genoeg om de privésleutel uit te rekenen.",
    "nodes": {
      "signer": {
        "label": "Ondertekenserver",
        "sub": "sleutel d · nonce k",
        "tag": "consolemaker"
      },
      "sig1": {
        "label": "Handtekening 1",
        "sub": "game A · (r, s₁)"
      },
      "sig2": {
        "label": "Handtekening 2",
        "sub": "game B · (r, s₂)"
      },
      "eve": {
        "label": "Aanvaller",
        "sub": "verzamelt publieke sigs",
        "tag": "aanvaller"
      },
      "kn": {
        "label": "Nonce k",
        "sub": "speelgoed: k = 17",
        "tag": "achterhaald"
      },
      "dn": {
        "label": "Privésleutel d",
        "sub": "speelgoed: d = 42",
        "tag": "achterhaald"
      }
    },
    "edges": {
      "e-k": "aftrekken",
      "k-d": "oplossen"
    },
    "steps": [
      {
        "title": "Elke ECDSA-handtekening heeft een vers geheim nodig",
        "text": [
          "Een ECDSA-handtekening is twee getallen (r, s). r komt van het punt k·G; s mengt k, de berichthash h en de privésleutel d: s = (h + r·d) / k.",
          "k is de <b>nonce</b>. Die moet willekeurig en geheim zijn en mag nooit twee keer gebruikt worden."
        ],
        "metrics": [
          {
            "label": "Speelgoedgetallen",
            "value": "mod 101"
          }
        ]
      },
      {
        "title": "Een buggy ondertekenaar hergebruikt k",
        "text": [
          "Deze ondertekenserver gebruikte dezelfde k voor elke handtekening. Zelfde k betekent zelfde punt k·G, dus dezelfde r verschijnt in elke handtekening.",
          "Iedereen kan de <b>herhaalde r</b> zien. Speelgoedwaarden: r = 23, s₁ = 99 (game A), s₂ = 66 (game B)."
        ],
        "subs": {
          "sig1": "A · r = 23, s₁ = 99",
          "sig2": "B · r = 23, s₂ = 66"
        },
        "flows": [
          "r = 23",
          "r = 23"
        ]
      },
      {
        "title": "Handtekeningen zijn openbaar",
        "text": [
          "De handtekeningen zitten in elke game, en de hashes van game A en B zijn makkelijk te berekenen: speelgoed h₁ = 10, h₂ = 55.",
          "De aanvaller heeft nu twee vergelijkingen met dezelfde twee onbekenden, k en d. Dat is een <b>oplosbaar stelsel</b>."
        ],
        "subs": {
          "eve": "h₁ = 10, h₂ = 55"
        },
        "flows": [
          "r, s₁, h₁",
          "r, s₂, h₂"
        ]
      },
      {
        "title": "Trek af om k te krijgen",
        "text": [
          "Trek de twee vergelijkingen van elkaar af en d valt weg: s₁ − s₂ = (h₁ − h₂) / k.",
          "Dus k = (h₁ − h₂) / (s₁ − s₂). Speelgoed: (10 − 55) / (99 − 66) mod 101 = 17. De geheime <b>nonce</b> ligt op straat."
        ],
        "flows": [
          "k = 17"
        ],
        "callout": "k = (h₁ − h₂) / (s₁ − s₂)"
      },
      {
        "title": "Dan de privésleutel",
        "text": [
          "Met k bekend herschik je een van beide handtekeningen: d = (s·k − h) / r.",
          "Speelgoed: (99·17 − 10) / 23 mod 101 = 42. Dat is de <b>privésleutel</b>. De aanvaller kan nu alles ondertekenen als de consolemaker."
        ],
        "metrics": [
          {
            "label": "Handtekeningen nodig",
            "value": "2"
          }
        ],
        "flows": [
          "d = 42"
        ],
        "callout": "d = (s₁·k − h₁) / r"
      },
      {
        "title": "Dit overkwam een spelconsole",
        "text": [
          "In 2010 lieten onderzoekers zien dat de code-signing-server van een spelconsole een constante k gebruikte. Ze achterhaalden de sleutel, en iedereen kon software ondertekenen die de console zou draaien.",
          "Zelfs een paar <b>scheve bits</b> in k lekken d over veel handtekeningen, via lattice-aanvallen."
        ],
        "takeaway": "ECDSA: één herhaalde nonce legt de privésleutel bloot. k moet uniek en geheim zijn.",
        "subs": {
          "signer": "sleutel d gelekt"
        }
      }
    ],
    "quiz": [
      {
        "q": "Je ziet twee ECDSA-handtekeningen van dezelfde sleutel met dezelfde r-waarde. Wat zegt dat?",
        "options": [
          "Niets; r is toch openbaar",
          "Dezelfde nonce k is hergebruikt, dus de privésleutel kan berekend worden",
          "De twee berichten waren identiek",
          "De handtekeningen zijn ongeldig"
        ],
        "why": "r hangt alleen af van k. Een herhaalde r betekent een herhaalde k, en twee handtekeningen met dezelfde k geven twee vergelijkingen die k en daarna d oplossen."
      },
      {
        "q": "Een team maakt k met een teller (1, 2, 3, …) zodat hij nooit herhaalt. Is dat veilig?",
        "options": [
          "Ja, k herhaalt nooit",
          "Nee, k moet ook geheim en onvoorspelbaar zijn; een bekende k onthult d uit één handtekening",
          "Alleen als de teller bij een groot getal begint"
        ],
        "why": "Met k bekend geldt d = (s·k − h)/r uit maar één handtekening. De nonce moet uniek, geheim en uniform willekeurig zijn (of deterministisch afgeleid, zoals RFC 6979 en EdDSA doen)."
      }
    ]
  },
  "ed25519": {
    "title": "Ed25519",
    "summary": "Je maakt een SSH-sleutel met ssh-keygen -t ed25519: de nonce komt uit een hash in plaats van een random generator, sleutels zijn 32 bytes en handtekeningen 64.",
    "nodes": {
      "priv": {
        "label": "Privésleutel",
        "sub": "seed van 32 bytes",
        "tag": "geheim"
      },
      "msg": {
        "label": "Logindata",
        "sub": "te ondertekenen SSH-sessie"
      },
      "rng": {
        "label": "Random generator",
        "sub": "ECDSA heeft hem elke keer nodig"
      },
      "nonce": {
        "label": "Nonce",
        "sub": "ECDSA: willekeurige k",
        "tag": "per handtekening"
      },
      "sig": {
        "label": "Handtekening",
        "sub": "R ‖ S · 64 bytes"
      },
      "server": {
        "label": "SSH-server",
        "sub": "authorized_keys"
      }
    },
    "edges": {
      "r-n": "willekeurige k",
      "n-s": "r"
    },
    "steps": [
      {
        "title": "ECDSA gokt op de random generator",
        "text": [
          "ECDSA heeft voor elke handtekening een verse willekeurige nonce nodig. Een zwakke generator (een gekloonde VM, een buggy library) kan de sleutel lekken.",
          "Je maakt een SSH-sleutel en wilt die <b>faalwijze</b> helemaal weghalen."
        ]
      },
      {
        "title": "EdDSA hasht zich naar de nonce",
        "text": [
          "Ed25519 berekent de nonce als SHA-512 van een geheime helft van de gehashte sleutel plus het bericht. Geen random generator bij het ondertekenen.",
          "Zelfde bericht, zelfde nonce; ander bericht, andere nonce. Deze <b>deterministische nonce</b> kan niet per ongeluk herhalen."
        ],
        "takeaway": "Geen toeval bij het ondertekenen, dus geen bugs door slecht toeval.",
        "subs": {
          "nonce": "SHA-512(sleutelhelft ‖ msg)",
          "rng": "niet nodig"
        },
        "labels": {
          "r-n": "niet gebruikt"
        },
        "flows": [
          "sleutelhelft",
          "msg"
        ]
      },
      {
        "title": "Kleine sleutels, kleine handtekeningen",
        "text": [
          "De nonce geeft het punt R; de handtekening is R plus een getal S: 64 bytes in totaal.",
          "De publieke sleutel is 32 bytes. Ed25519 biedt ongeveer 128-bit veiligheid op de <b>edwards25519</b>-curve, hetzelfde veld als X25519."
        ],
        "metrics": [
          {
            "label": "Publieke sleutel",
            "value": "32 B"
          },
          {
            "label": "Handtekening",
            "value": "64 B"
          },
          {
            "label": "Veiligheid",
            "value": "~128-bit"
          }
        ],
        "flows": [
          "R"
        ]
      },
      {
        "title": "SSH-login met ssh-ed25519",
        "text": [
          "<code>ssh-keygen -t ed25519</code> schrijft een publieke regel zoals <code>ssh-ed25519 AAAAC3Nz…</code> die je toevoegt aan de <b>authorized_keys</b> van de server.",
          "Bij het inloggen ondertekent je laptop de sessiedata; de server controleert dat met die sleutel van 32 bytes."
        ],
        "subs": {
          "server": "authorized_keys · OK"
        },
        "flows": [
          "sig"
        ],
        "callout": "ssh-ed25519 AAAAC3Nz… you@laptop"
      },
      {
        "title": "Snel en moeilijk verkeerd te gebruiken",
        "text": [
          "Ed25519 ondertekent en verifieert snel en is ontworpen om in <b>constante tijd</b> te draaien, dus timing lekt de sleutel niet.",
          "Voor nieuwe ondertekensleutels is het de standaardkeuze in SSH, en het wordt veel gebruikt voor het ondertekenen van packages en commits."
        ],
        "takeaway": "Ed25519: deterministische nonces, sleutels van 32 bytes, handtekeningen van 64 bytes."
      }
    ],
    "quiz": [
      {
        "q": "Je ondertekent hetzelfde bericht twee keer met dezelfde Ed25519-sleutel. Wat krijg je?",
        "options": [
          "Twee verschillende handtekeningen, door een willekeurige nonce",
          "Twee keer dezelfde handtekening",
          "Een fout: berichten kunnen maar één keer ondertekend worden"
        ],
        "why": "De nonce is een hash van de sleutel en het bericht, dus dezelfde inputs geven dezelfde nonce en dezelfde handtekening."
      },
      {
        "q": "Een vloot VM's is gekloond van één snapshot, dus hun random generators starten in dezelfde state. Welke ondertekensleutels lopen het meeste risico?",
        "options": [
          "Ed25519-sleutels",
          "ECDSA-sleutels die met willekeurige nonces ondertekenen",
          "Beide evenveel"
        ],
        "why": "Gekloonde generators kunnen twee handtekeningen dezelfde k geven, en dan lekt ECDSA de sleutel. Ed25519 gebruikt de generator niet bij het ondertekenen."
      }
    ]
  }
});
