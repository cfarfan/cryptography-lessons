// Nederlands: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hash-fingerprint": {
    "title": "Een hash is een vingerafdruk",
    "summary": "Je downloadt een Linux-ISO van 4 GB en vergelijkt die met de gepubliceerde SHA-256: 32 bytes die volledig veranderen als één bit van het bestand verandert.",
    "nodes": {
      "iso": {
        "label": "linux.iso",
        "sub": "download van 4 GB"
      },
      "bad": {
        "label": "Beschadigde kopie",
        "sub": "één bit omgedraaid"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "hashfunctie",
        "tag": "hash"
      },
      "dig": {
        "label": "Jouw digest",
        "sub": "32 bytes"
      },
      "pub": {
        "label": "Gepubliceerde hash",
        "sub": "releasepagina, HTTPS"
      }
    },
    "edges": {
      "i-s": "lees 4 GB",
      "s-d": "digest",
      "p-d": "vergelijk",
      "b-s": "lees 4 GB",
      "d-i": "terug?"
    },
    "steps": [
      {
        "title": "Is dit bestand van 4 GB het echte?",
        "text": [
          "Je downloadt een Linux-installer van 4 GB van een mirror. Een paar bits kunnen beschadigd zijn, of de mirror kan een gemanipuleerd bestand serveren.",
          "Een <b>hashfunctie</b> zoals SHA-256 leest elke byte en geeft een korte digest: een vingerafdruk van het bestand."
        ],
        "metrics": [
          {
            "label": "Input",
            "value": "4 GB"
          },
          {
            "label": "Digest",
            "value": "32 bytes"
          }
        ],
        "flows": [
          "4 GB",
          "e3b7…41fa"
        ]
      },
      {
        "title": "Zelfde input, zelfde digest, vaste lengte",
        "text": [
          "Hash hetzelfde bestand opnieuw en je krijgt precies dezelfde 64 hextekens. Hashen is <b>deterministisch</b>.",
          "Een bestand van 1 byte en een van 4 GB geven allebei 256 bits. De lengte van de digest hangt nooit af van de input."
        ],
        "subs": {
          "dig": "256 bits · e3b7…41fa"
        },
        "flows": [
          "zelfde 4 GB",
          "e3b7…41fa"
        ],
        "callout": "Run 1: e3b7…41fa · Run 2: e3b7…41fa"
      },
      {
        "title": "Vergelijk met de gepubliceerde hash",
        "text": [
          "Het project publiceert de SHA-256 van elke release op zijn eigen site. Jij vergelijkt je digest daarmee.",
          "Alle 64 tekens kloppen, dus je bestand is bit voor bit de release. Die check is <b>integriteits</b>controle."
        ],
        "takeaway": "Gelijke digests betekenen in de praktijk gelijke bestanden.",
        "metrics": [
          {
            "label": "Match",
            "value": "64 / 64 hex"
          }
        ],
        "flows": [
          "e3b7…41fa"
        ]
      },
      {
        "title": "Eén bit om, halve digest anders",
        "text": [
          "Hash nu een kopie waarin één bit van de 32 miljard is omgedraaid. De nieuwe digest lijkt er totaal niet op.",
          "Ongeveer de helft van de 256 outputbits verandert. Dit is het <b>lawine-effect</b>: een \"bijna kloppende\" digest bestaat niet."
        ],
        "subs": {
          "dig": "256 bits · 07c2…b19e"
        },
        "metrics": [
          {
            "label": "Inputbits anders",
            "value": "1 van 3,2×10¹⁰"
          },
          {
            "label": "Digestbits anders",
            "value": "≈ 128 van 256"
          }
        ],
        "flows": [
          "1 bit anders",
          "07c2…b19e"
        ]
      },
      {
        "title": "Je kunt hem niet terugdraaien",
        "text": [
          "Kan iemand het bestand van 4 GB herbouwen uit zijn digest van 32 bytes? Nee: een hash is eenrichtingsverkeer.",
          "Een willekeurige input vinden voor een gegeven digest kost ongeveer 2²⁵⁶ pogingen. Dat is <b>preimage resistance</b>."
        ],
        "takeaway": "Een hash: zelfde input, zelfde digest van vaste lengte; kleine wijziging, totaal nieuwe digest; geen weg terug.",
        "subs": {
          "dig": "256 bits · e3b7…41fa"
        },
        "metrics": [
          {
            "label": "Digest omkeren",
            "value": "≈ 2²⁵⁶ pogingen"
          }
        ],
        "flows": [
          "terug?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Je hasht een bestand van 10 bytes en een van 10 GB met SHA-256. Hoe lang zijn de twee digests?",
        "options": [
          "10 bytes en ongeveer 10 GB",
          "Allebei 32 bytes (256 bits)",
          "Allebei 64 bytes",
          "Dat hangt af van de inhoud"
        ],
        "why": "Een hashfunctie geeft altijd output van vaste lengte. SHA-256 geeft 256 bits, getoond als 64 hextekens."
      },
      {
        "q": "Twee downloads hebben digests die alleen in het laatste hexteken verschillen. Wat zegt dat?",
        "options": [
          "De bestanden zijn bijna gelijk",
          "De bestanden verschillen; meer valt er niet uit de digests af te lezen",
          "Alleen de laatste byte van het bestand verschilt"
        ],
        "why": "Door het lawine-effect betekenen gelijkende digests geen gelijkende bestanden. Elk verschil in de digest betekent alleen dat de inputs verschillen."
      }
    ]
  },
  "hash-collisions": {
    "title": "Botsingen en de birthday bound",
    "summary": "In een zaal met 23 mensen is een gedeelde verjaardag kop of munt. Dezelfde wiskunde betekent dat een n-bit hash maar ongeveer 2^(n/2) pogingen bestand is tegen botsingen.",
    "nodes": {
      "room": {
        "label": "Feest van 23",
        "sub": "365 mogelijke verjaardagen"
      },
      "pairs": {
        "label": "Paren",
        "sub": "23 × 22 / 2 = 253"
      },
      "match": {
        "label": "Zelfde verjaardag",
        "sub": "kans: ?"
      },
      "hash": {
        "label": "n-bit hash",
        "sub": "2ⁿ mogelijke digests",
        "tag": "hash"
      },
      "atk": {
        "label": "Botsingsjacht",
        "sub": "hash willekeurige inputs",
        "tag": "aanvaller"
      },
      "real": {
        "label": "Echte hashes",
        "sub": "MD5 · 128 bits"
      }
    },
    "edges": {
      "r-p": "vergelijk alles",
      "p-m": "een gelijk?",
      "r-m": "gok"
    },
    "steps": [
      {
        "title": "23 mensen, 365 verjaardagen",
        "text": [
          "Op een feest met 23 gasten: hoe groot is de kans dat twee gasten op dezelfde dag jarig zijn? De meeste mensen gokken rond 6%, want 23 is weinig naast 365.",
          "Het echte antwoord verrast, en het is de sleutel tot de <b>verjaardagsparadox</b>."
        ],
        "metrics": [
          {
            "label": "Gasten",
            "value": "23"
          },
          {
            "label": "Dagen",
            "value": "365"
          }
        ],
        "flows": [
          "6%?"
        ]
      },
      {
        "title": "Het gaat om paren, niet om mensen",
        "text": [
          "Elke twee gasten kunnen matchen, en 23 gasten vormen 253 <b>paren</b>. Elk paar heeft een kans van 1 op 365.",
          "Met zoveel kansen loopt de kans op minstens één match op tot 50,7%. Grofweg: matches verschijnen na ongeveer √365 ≈ 19 mensen."
        ],
        "subs": {
          "match": "kans: 50,7%"
        },
        "metrics": [
          {
            "label": "Paren",
            "value": "253"
          },
          {
            "label": "P(match)",
            "value": "50,7%"
          }
        ],
        "flows": [
          "253 paren",
          "match!"
        ]
      },
      {
        "title": "Hashes hebben ook verjaardagen",
        "text": [
          "Een <b>botsing</b> (collision) zijn twee verschillende inputs met dezelfde digest. Een aanvaller hasht willekeurige inputs en wacht tot er twee gelijk zijn.",
          "Voor een n-bit hash kost dat ongeveer 2<sup>n/2</sup> pogingen, de wortel van 2ⁿ, net als √365 bij verjaardagen."
        ],
        "takeaway": "Een n-bit hash geeft maar ongeveer n/2 bits weerstand tegen botsingen.",
        "metrics": [
          {
            "label": "Eén gegeven digest",
            "value": "≈ 2ⁿ"
          },
          {
            "label": "Een willekeurig paar",
            "value": "≈ 2^(n/2)"
          }
        ],
        "flows": [
          "digest"
        ]
      },
      {
        "title": "MD5: 128 bits, gebroken",
        "text": [
          "MD5 heeft digests van 128 bits, dus zelfs een perfect ontwerp zou maar 2⁶⁴ weerstand tegen botsingen geven.",
          "Erger nog: onderzoekers vonden in 2004 shortcuts. Vandaag vindt een laptop MD5-botsingen in seconden. MD5 is <b>gebroken</b> voor alles wat met beveiliging te maken heeft."
        ],
        "metrics": [
          {
            "label": "MD5-grens",
            "value": "2⁶⁴"
          },
          {
            "label": "Echte aanval",
            "value": "seconden"
          }
        ],
        "flows": [
          "seconden"
        ]
      },
      {
        "title": "SHA-1: 160 bits, SHAttered",
        "text": [
          "SHA-1 heeft digests van 160 bits: een grens van 2⁸⁰. In 2017 maakte de <b>SHAttered</b>-aanval twee verschillende pdf's met dezelfde SHA-1.",
          "Het kostte ongeveer 2⁶³ SHA-1-berekeningen: enorm, maar betaalbaar met hardware op Google-schaal. Browsers waren SHA-1-certificaten al aan het uitfaseren."
        ],
        "subs": {
          "real": "SHA-1 · 160 bits"
        },
        "metrics": [
          {
            "label": "SHA-1-grens",
            "value": "2⁸⁰"
          },
          {
            "label": "SHAttered (2017)",
            "value": "≈ 2⁶³"
          }
        ],
        "flows": [
          "≈ 2⁶³ werk"
        ]
      },
      {
        "title": "SHA-256: 2¹²⁸ en houdt stand",
        "text": [
          "SHA-256 heeft digests van 256 bits, dus een botsing kost ongeveer 2¹²⁸ pogingen, evenveel als een 128-bit sleutel brute-forcen.",
          "Er is geen shortcut bekend. Gebruik <b>SHA-256</b>, SHA-3 of BLAKE2 overal waar botsingen ertoe doen: certificaten, handtekeningen, bestands-ID's."
        ],
        "takeaway": "Wil je 128 bits veiligheid tegen botsingen? Dan heb je een 256-bit hash nodig.",
        "subs": {
          "hash": "256 bits · 2²⁵⁶ digests",
          "real": "SHA-256 · 256 bits"
        },
        "metrics": [
          {
            "label": "SHA-256-grens",
            "value": "2¹²⁸"
          },
          {
            "label": "Bekende aanval",
            "value": "geen"
          }
        ],
        "flows": [
          "digest",
          "2¹²⁸ nodig"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een systeem gebruikt een 64-bit hash als unieke ID voor geüploade bestanden. Na hoeveel bestanden wordt een botsing ongeveer waarschijnlijk?",
        "options": [
          "Ongeveer 2⁶⁴ bestanden",
          "Ongeveer 2³² bestanden, zo'n 4 miljard",
          "Ongeveer 64 bestanden",
          "Nooit: 64 bits is ruim genoeg"
        ],
        "why": "Volgens de birthday bound worden botsingen waarschijnlijk na ongeveer 2^(n/2) items: 2³² voor een 64-bit hash."
      },
      {
        "q": "Waarom gelden MD5 en SHA-1 als gebroken, en SHA-256 niet?",
        "options": [
          "Ze zijn trager om te berekenen",
          "Er bestaan praktische botsingsaanvallen op; voor SHA-256 is er geen bekend",
          "Hun digests kunnen worden teruggerekend naar de originele input"
        ],
        "why": "Onderzoekers maakten echte botsende inputs voor MD5 (2004) en SHA-1 (SHAttered, 2017). Voor SHA-256 is geen shortcut bekend onder zijn birthday bound van 2¹²⁸."
      }
    ]
  },
  "proof-of-work": {
    "title": "Proof of work",
    "summary": "Een miner moet een nonce vinden waarvan de SHA-256-digest begint met 0000: gemiddeld zo'n 65.536 pogingen, terwijl iedereen het antwoord met één hash kan controleren.",
    "nodes": {
      "blk": {
        "label": "Blokdata",
        "sub": "transacties + nonce 0"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "één hash per poging",
        "tag": "hash"
      },
      "chk": {
        "label": "Begint met 0000?",
        "sub": "het doel",
        "tag": "check"
      },
      "ver": {
        "label": "Elke node",
        "sub": "controleert het antwoord"
      }
    },
    "edges": {
      "b-s": "data + nonce",
      "s-c": "digest",
      "c-b": "nee: nonce + 1"
    },
    "steps": [
      {
        "title": "Een puzzel die alleen brute force oplost",
        "text": [
          "Een miner wil een blok publiceren. De regel: de SHA-256 van het blok, inclusief een teller die de <b>nonce</b> heet, moet beginnen met vier hexnullen.",
          "Met nonce 0 begint de digest met 8c1f. Niet goed genoeg."
        ],
        "metrics": [
          {
            "label": "Doel",
            "value": "0000…"
          },
          {
            "label": "Pogingen",
            "value": "1"
          }
        ],
        "flows": [
          "nonce 0",
          "8c1f…"
        ]
      },
      {
        "title": "Probeer, faal, tel één op, herhaal",
        "text": [
          "Hashes zijn onvoorspelbaar, dus er is <b>geen shortcut</b>: de miner verhoogt de nonce en hasht opnieuw.",
          "Elk hexcijfer is 0 met een kans van 1 op 16, dus vier nullen komen eens per 16⁴ pogingen voor."
        ],
        "subs": {
          "blk": "transacties + nonce 1, 2, 3…"
        },
        "metrics": [
          {
            "label": "Kans per poging",
            "value": "1 / 65.536"
          },
          {
            "label": "Pogingen",
            "value": "3"
          }
        ],
        "flows": [
          "nonce 1",
          "3a07…",
          "nonce + 1"
        ]
      },
      {
        "title": "Zo'n 65.536 pogingen later",
        "text": [
          "Gemiddeld kost het 16⁴ = 65.536 pogingen. In deze speelgoedrun geeft nonce 71.284 een digest die begint met 0000a91c.",
          "Die nonce is het <b>proof of work</b>: bewijs dat iemand echt rekenwerk heeft gedaan."
        ],
        "subs": {
          "blk": "transacties + nonce 71.284"
        },
        "metrics": [
          {
            "label": "Gem. pogingen",
            "value": "65.536"
          },
          {
            "label": "Deze run",
            "value": "71.285"
          }
        ],
        "flows": [
          "nonce 71.284",
          "0000a91c…"
        ],
        "callout": "0000a91c… gevonden (speelgoedrun)"
      },
      {
        "title": "Eén nul meer: 16× het werk",
        "text": [
          "Verhoog het doel naar vijf nullen en het gemiddelde wordt 16⁵ ≈ 1 miljoen pogingen; zes nullen, zo'n 16,8 miljoen.",
          "Deze knop is de <b>difficulty</b>. Bitcoin draait hem zo hoog dat het hele netwerk ongeveer 10 minuten per blok nodig heeft."
        ],
        "subs": {
          "chk": "doel: 5 nullen"
        },
        "labels": {
          "c-b": "nee: ga door"
        },
        "metrics": [
          {
            "label": "4 nullen",
            "value": "65.536"
          },
          {
            "label": "5 nullen",
            "value": "1.048.576"
          },
          {
            "label": "6 nullen",
            "value": "16,8 mln"
          }
        ],
        "flows": [
          "0000f3…",
          "niet genoeg"
        ]
      },
      {
        "title": "Controleren kost één hash",
        "text": [
          "Iedereen kan het werk verifiëren: hash het blok één keer met de gepubliceerde nonce en kijk naar de eerste cijfers.",
          "Moeilijk te vinden, triviaal te controleren: die <b>asymmetrie</b> maakt proof of work nuttig tegen spam en in blockchains."
        ],
        "takeaway": "Proof of work: duur om te vinden, één hash om te verifiëren; elke extra hexnul is 16× meer werk.",
        "subs": {
          "chk": "doel: 4 nullen",
          "ver": "1 hash: geldig"
        },
        "metrics": [
          {
            "label": "Miner",
            "value": "≈ 65.536 hashes"
          },
          {
            "label": "Verifier",
            "value": "1 hash"
          }
        ],
        "flows": [
          "nonce 71.284"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een puzzel vraagt een digest die begint met 3 hexnullen. Hoeveel pogingen kost dat gemiddeld ongeveer?",
        "options": [
          "3",
          "48",
          "4.096",
          "65.536"
        ],
        "why": "Elk hexcijfer is 0 met kans 1/16, dus drie nullen kosten ongeveer 16³ = 4.096 pogingen."
      },
      {
        "q": "Waarom kan een verifier een proof of work zo goedkoop controleren?",
        "options": [
          "Hij hergebruikt de GPU van de miner",
          "Hij hasht het blok maar één keer met de gegeven nonce",
          "Hij vertrouwt de handtekening van de miner",
          "Hij controleert een steekproef van de pogingen"
        ],
        "why": "De nonce vinden kost veel pogingen, maar controleren kost één hash van het blok met die nonce."
      }
    ]
  }
});
