// Nederlands: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "crypto-promises": {
    "title": "Slot, vingerafdruk, zegel",
    "summary": "Ana mailt Ben via café-wifi een factuur van $500. Eve leest hem, Mallory past hem aan, en elk cryptomiddel stopt een andere aanval.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "factuur: $500"
      },
      "wifi": {
        "label": "Café-wifi",
        "sub": "iedereen in de buurt",
        "tag": "netwerk"
      },
      "ben": {
        "label": "Ben",
        "sub": "betaalt facturen"
      },
      "eve": {
        "label": "Eve",
        "sub": "leest verkeer",
        "tag": "aanvaller"
      },
      "mal": {
        "label": "Mallory",
        "sub": "wijzigt verkeer",
        "tag": "aanvaller"
      },
      "tools": {
        "label": "Gereedschap",
        "sub": "(leeg)"
      }
    },
    "edges": {
      "a-w": "factuur",
      "w-b": "factuur",
      "w-e": "kopie",
      "m-w": "wijzig"
    },
    "steps": [
      {
        "title": "Een factuur over een open netwerk",
        "text": [
          "Ana stuurt Ben een factuur: betaal $500 op haar bankrekening. Die gaat over café-wifi, waar iedereen in de buurt de pakketten kan zien of veranderen.",
          "Cryptografie doet een paar losse <b>beloftes</b>. Laten we kijken welke aanval elke belofte stopt."
        ],
        "metrics": [
          {
            "label": "Factuur",
            "value": "$500"
          }
        ],
        "flows": [
          "$500",
          "$500"
        ]
      },
      {
        "title": "Eve leest alles",
        "text": [
          "Eve luistert alleen. Ze kopieert de factuur en kent nu Ana's bankrekening en wie haar klanten zijn.",
          "De gebroken belofte is <b>vertrouwelijkheid</b>: alleen Ana en Ben zouden het moeten kunnen lezen."
        ],
        "metrics": [
          {
            "label": "Vertrouwelijkheid",
            "value": "gebroken"
          }
        ],
        "flows": [
          "$500",
          "kopie"
        ],
        "callout": "Betaal $500 op IBAN DE89 3704…"
      },
      {
        "title": "Mallory verandert het bedrag",
        "text": [
          "Mallory is erger: ze zit in het midden en maakt van $500 $5.000, met haar eigen rekeningnummer.",
          "Ben merkt het niet. De gebroken belofte is <b>integriteit</b>: het bericht komt precies zo aan als het verstuurd is."
        ],
        "metrics": [
          {
            "label": "Integriteit",
            "value": "gebroken"
          },
          {
            "label": "Ben betaalt",
            "value": "$5.000"
          }
        ],
        "flows": [
          "$500",
          "wijzig",
          "$5.000"
        ]
      },
      {
        "title": "Het slot: encryptie",
        "text": [
          "Ana en Ben delen een geheime sleutel. Ana versleutelt de factuur ermee: <b>encryptie</b>. Eve kopieert nu alleen ruis.",
          "Let op: een slot verbergt de inhoud, maar bewijst op zich niet dat niemand ermee geknoeid heeft."
        ],
        "subs": {
          "ana": "versleutelt met sleutel",
          "eve": "ziet alleen ruis",
          "tools": "slot: geheim"
        },
        "metrics": [
          {
            "label": "Vertrouwelijkheid",
            "value": "behouden"
          }
        ],
        "flows": [
          "9f3a…",
          "9f3a…"
        ],
        "callout": "9f3a 1c77 e0b2 … (ruis)"
      },
      {
        "title": "De vingerafdruk: een hash",
        "text": [
          "Ana voegt een <b>hash</b> van de factuur toe, een korte vingerafdruk. Elke wijziging aan de factuur verandert hem.",
          "Maar iedereen kan een hash berekenen. Mallory past het bedrag aan, berekent een nieuwe vingerafdruk, en Bens controle slaagt nog steeds."
        ],
        "subs": {
          "tools": "slot: geheim · hash: wijziging"
        },
        "metrics": [
          {
            "label": "Per ongeluk gewijzigd",
            "value": "gezien"
          },
          {
            "label": "Mallory",
            "value": "niet gestopt"
          }
        ],
        "flows": [
          "$5.000 + nieuwe hash",
          "check slaagt"
        ]
      },
      {
        "title": "Het zegel: een MAC of handtekening",
        "text": [
          "Een zegel is een vingerafdruk die alleen de sleutelhouder kan maken. Een <b>MAC</b> mengt de gedeelde sleutel in de tag; een digitale handtekening gebruikt Ana's privésleutel.",
          "Mallory kan het zegel voor $5.000 niet opnieuw berekenen, dus Ben weigert de wijziging."
        ],
        "takeaway": "Alleen een zegel met sleutel stopt een aanvaller die kan wijzigen en herberekenen.",
        "subs": {
          "ben": "weigert fout zegel",
          "mal": "wijziging geweigerd",
          "tools": "slot: geheim · hash: wijziging · zegel: afzender"
        },
        "metrics": [
          {
            "label": "Integriteit",
            "value": "behouden"
          },
          {
            "label": "Authenticiteit",
            "value": "behouden"
          }
        ],
        "flows": [
          "$5.000, oud zegel",
          "zegel faalt"
        ]
      },
      {
        "title": "Elk middel houdt één belofte",
        "text": [
          "Echte systemen zoals HTTPS combineren alle drie: versleutelen voor geheimhouding, verzegelen voor integriteit en herkomst.",
          "Vraag bij het kiezen van een middel eerst <b>welke belofte</b> je nodig hebt. De meeste cryptobugs komen van een slot gebruiken waar een zegel nodig was, of andersom."
        ],
        "takeaway": "Het slot verbergt, de vingerafdruk ziet wijzigingen, het zegel bewijst wie het stuurde.",
        "subs": {
          "ben": "betaalt $500"
        },
        "metrics": [
          {
            "label": "Geheim",
            "value": "slot"
          },
          {
            "label": "Integriteit",
            "value": "zegel"
          },
          {
            "label": "Herkomst",
            "value": "zegel"
          }
        ],
        "flows": [
          "op slot + verzegeld",
          "$500"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een bedrijf versleutelt zijn backups maar voegt nooit een MAC of handtekening toe. Welke aanval wordt NIET voorkomen?",
        "options": [
          "Iemand die de backupbestanden leest",
          "Iemand die de backupbestanden stilletjes wijzigt",
          "Iemand die de inhoud raadt uit de ciphertext"
        ],
        "why": "Encryptie geeft geheimhouding. Wijzigingen opmerken vraagt integriteitsbescherming: een MAC, een handtekening of een authenticated cipher."
      },
      {
        "q": "Een downloadpagina toont een SHA-256-hash naast het bestand, beide vanaf dezelfde gehackte server. Wat bewijst de hash?",
        "options": [
          "Dat het bestand het origineel is",
          "Niets nuttigs: de aanvaller kan beide vervangen",
          "Dat de server echt is"
        ],
        "why": "Een hash heeft geen sleutel, dus wie het bestand kan veranderen, kan ook een passende hash publiceren. Herkomst bewijzen vraagt een zegel: een MAC of een handtekening."
      }
    ]
  },
  "kerckhoffs": {
    "title": "Geheime sleutel, openbaar ontwerp",
    "summary": "Een aanvaller heeft de volledige AES-specificatie en de ciphertext; alleen de 128-bit sleutel ontbreekt, en elke sleutel proberen zou zo'n 10¹⁹ jaar duren.",
    "nodes": {
      "design": {
        "label": "AES-ontwerp",
        "sub": "gepubliceerd, getoetst",
        "tag": "openbaar"
      },
      "key": {
        "label": "Geheime sleutel",
        "sub": "128 willekeurige bits",
        "tag": "geheim"
      },
      "enc": {
        "label": "Versleutel",
        "sub": "AES-128",
        "tag": "cipher"
      },
      "ct": {
        "label": "Ciphertext",
        "sub": "openlijk verstuurd"
      },
      "atk": {
        "label": "Aanvaller",
        "sub": "kent AES, niet de sleutel",
        "tag": "aanvaller"
      },
      "rig": {
        "label": "Kraakmachine",
        "sub": "10¹² sleutels / seconde",
        "tag": "aanvaller"
      }
    },
    "edges": {
      "d-e": "algoritme",
      "k-e": "sleutel",
      "e-c": "ciphertext",
      "d-a": "leest spec",
      "r-c": "probeer sleutel"
    },
    "steps": [
      {
        "title": "Twee inputs: het ontwerp en de sleutel",
        "text": [
          "Een cipher als AES heeft twee delen: het algoritme, dat openbaar is, en een sleutel, die alleen jij kent.",
          "<b>Het principe van Kerckhoffs</b>: een systeem moet veilig blijven, ook als alles behalve de sleutel openbaar is."
        ],
        "metrics": [
          {
            "label": "Openbaar",
            "value": "algoritme"
          },
          {
            "label": "Geheim",
            "value": "alleen sleutel"
          }
        ],
        "flows": [
          "AES",
          "sleutel",
          "9f3a…"
        ]
      },
      {
        "title": "Ga ervan uit dat de aanvaller het ontwerp kent",
        "text": [
          "De aanvaller leest de AES-spec, downloadt open-source code en vangt de ciphertext op. Dat is prima.",
          "Het algoritme verbergen, <b>security through obscurity</b>, faalt zodra iemand het reverse-engineert, en een geheim ontwerp krijgt nooit publieke toetsing."
        ],
        "flows": [
          "spec"
        ],
        "callout": "Ik heb de spec, de code en de ciphertext. Geen sleutel."
      },
      {
        "title": "Wat overblijft: de sleutel raden",
        "text": [
          "Zonder fout in AES is de enige aanval <b>brute force</b>: probeer sleutels één voor één tot de ciphertext iets zinnigs oplevert.",
          "Deze machine probeert elke seconde een biljoen (10¹²) sleutels."
        ],
        "metrics": [
          {
            "label": "Mogelijke sleutels",
            "value": "2¹²⁸ ≈ 3,4×10³⁸"
          },
          {
            "label": "Snelheid",
            "value": "10¹² / s"
          }
        ],
        "flows": [
          "sleutel #1",
          "sleutel #2",
          "sleutel #3"
        ]
      },
      {
        "title": "10¹⁹ jaar",
        "text": [
          "3,4×10³⁸ sleutels met 10¹² per seconde is zo'n 3,4×10²⁶ seconden: ongeveer <b>10¹⁹ jaar</b> om ze allemaal te proberen.",
          "Het heelal is ongeveer 1,4×10¹⁰ jaar oud. Een miljard van zulke machines hebben nog steeds tien miljard jaar nodig."
        ],
        "takeaway": "Een 128-bit sleutel is niet te brute-forcen. Aanvallers zoeken andere zwakke plekken.",
        "metrics": [
          {
            "label": "Alles proberen",
            "value": "≈ 10¹⁹ jaar"
          },
          {
            "label": "Leeftijd heelal",
            "value": "1,4×10¹⁰ jaar"
          }
        ],
        "flows": [
          "nog aan het raden"
        ]
      },
      {
        "title": "Een 40-bit sleutel valt in een seconde",
        "text": [
          "In de jaren 90 beperkten Amerikaanse exportregels sommige producten tot 40-bit sleutels, zogenaamde <b>export-grade</b> crypto.",
          "2⁴⁰ is ongeveer 1,1×10¹² sleutels: deze machine probeert ze allemaal in ongeveer één seconde."
        ],
        "subs": {
          "key": "40 bits (export-grade)"
        },
        "metrics": [
          {
            "label": "Mogelijke sleutels",
            "value": "2⁴⁰ ≈ 1,1×10¹²"
          },
          {
            "label": "Alles proberen",
            "value": "≈ 1 seconde"
          }
        ],
        "flows": [
          "gevonden"
        ]
      },
      {
        "title": "Elk bit verdubbelt het werk",
        "text": [
          "Van 40 naar 128 bits maakt de aanval niet 3 keer zo zwaar: het maakt hem 2⁸⁸ keer zo zwaar, omdat elk extra bit het aantal sleutels <b>verdubbelt</b>.",
          "Houd dus het ontwerp openbaar, de sleutel geheim, en de sleutel lang."
        ],
        "takeaway": "Openbaar algoritme, geheime sleutel, lange sleutel.",
        "subs": {
          "key": "128 willekeurige bits"
        },
        "metrics": [
          {
            "label": "40 → 128 bits",
            "value": "2⁸⁸ × meer werk"
          }
        ],
        "flows": [
          "128-bit sleutel",
          "9f3a…"
        ]
      }
    ],
    "quiz": [
      {
        "q": "DES gebruikt 56-bit sleutels. Hoe lang duurt het ongeveer om ze allemaal te proberen met 10¹² sleutels per seconde?",
        "options": [
          "Ongeveer 20 uur",
          "Ongeveer 2.000 jaar",
          "Ongeveer 10¹⁹ jaar",
          "Ongeveer één seconde"
        ],
        "why": "2⁵⁶ ≈ 7,2×10¹⁶ sleutels ÷ 10¹² per seconde ≈ 72.000 seconden, ongeveer 20 uur. Daarom is DES met pensioen gestuurd."
      },
      {
        "q": "Een leverancier zegt: \"Onze cipher is eigen en geheim, dus veiliger dan AES.\" Wat is het beste antwoord?",
        "options": [
          "Eens: aanvallers kunnen niet aanvallen wat ze niet zien",
          "Een geheim ontwerp lekt uiteindelijk en is nooit publiek getoetst; alleen de sleutel hoort geheim te zijn",
          "Alleen als de sleutel langer is dan 128 bits"
        ],
        "why": "Het principe van Kerckhoffs: ga ervan uit dat de aanvaller het algoritme kent. Openbare, goed bestudeerde ciphers worden juist vertrouwd omdat veel experts ze niet konden breken."
      }
    ]
  }
});
