// Nederlands: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hmac": {
    "title": "HMAC: een hash met een sleutel",
    "summary": "Een betaalprovider ondertekent elke webhook met HMAC-SHA256 en een gedeeld geheim, zodat je server vervalste \"bestelling betaald\"-berichten kan weigeren.",
    "nodes": {
      "prov": {
        "label": "Betaalprovider",
        "sub": "stuurt webhooks"
      },
      "shop": {
        "label": "Jouw server",
        "sub": "POST /webhook"
      },
      "key": {
        "label": "Webhook-secret",
        "sub": "whsec_… één keer gedeeld",
        "tag": "geheim"
      },
      "atk": {
        "label": "Aanvaller",
        "sub": "kent je URL",
        "tag": "aanvaller"
      }
    },
    "edges": {
      "p-s": "bestelling betaald",
      "a-s": "neppe webhook"
    },
    "steps": [
      {
        "title": "\"Bestelling 1042 is betaald\"",
        "text": [
          "Als een klant $80 betaalt, roept de provider je server aan: een <b>webhook</b> die zegt dat bestelling 1042 betaald is. Je server verstuurt dan de spullen.",
          "Maar die URL is openbaar. Hoe weet je dat het bericht van de provider kwam?"
        ],
        "metrics": [
          {
            "label": "Bestelling",
            "value": "1042"
          },
          {
            "label": "Bedrag",
            "value": "$80"
          }
        ],
        "flows": [
          "1042 betaald $80"
        ]
      },
      {
        "title": "Een gewone hash bewijst niets",
        "text": [
          "Stel dat de header de SHA-256 van de body bevat. De aanvaller schrijft \"bestelling 1043 betaald\", hasht het en stuurt beide.",
          "Je check slaagt, want een hash heeft <b>geen geheim</b>: iedereen kan hem voor elk bericht berekenen."
        ],
        "metrics": [
          {
            "label": "Hashcheck",
            "value": "slaagt"
          },
          {
            "label": "Spullen verstuurd",
            "value": "gratis"
          }
        ],
        "flows": [
          "1043 betaald + sha256"
        ]
      },
      {
        "title": "Meng er een gedeeld geheim in",
        "text": [
          "Als je webhooks instelt, geeft de provider je een geheim dat alleen jullie twee kennen.",
          "Elke webhook draagt nu <b>HMAC</b>-SHA256(secret, body): een tag van 32 bytes die volledig verandert als het geheim of één byte van de body verandert."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "32 bytes"
          }
        ],
        "flows": [
          "secret",
          "secret",
          "body + tag"
        ],
        "callout": "X-Signature: 5d1e…c09a"
      },
      {
        "title": "Herbereken en vergelijk",
        "text": [
          "Je server berekent de HMAC-SHA256 van de ontvangen body met zijn eigen kopie van het geheim.",
          "Zelfde tag als in de header: de body kwam van iemand met het geheim en is niet veranderd. Die tag is een <b>MAC</b>, een message authentication code."
        ],
        "takeaway": "HMAC-tag = bewijs dat de afzender de gedeelde sleutel kent.",
        "subs": {
          "shop": "tag klopt: versturen"
        },
        "flows": [
          "1042 betaald $80"
        ]
      },
      {
        "title": "De vervalsing faalt",
        "text": [
          "De aanvaller stuurt weer \"bestelling 1043 betaald\", nu met een verzonnen tag. Zonder het geheim is de kans om de juiste 256-bit tag te raden ongeveer <b>2⁻²⁵⁶</b>.",
          "De tags verschillen, dus je server antwoordt 401 en verstuurt niets."
        ],
        "takeaway": "Een hash kan iedereen maken. Een HMAC alleen wie de sleutel heeft.",
        "subs": {
          "shop": "tag fout: 401"
        },
        "metrics": [
          {
            "label": "Valse webhooks",
            "value": "geweigerd"
          },
          {
            "label": "Echte webhooks",
            "value": "geaccepteerd"
          }
        ],
        "flows": [
          "1043 + geraden tag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een interne service ondertekent berichten met HMAC. Een derde partij wil later bewijzen dat de service, niet de ontvanger, een bericht schreef. Geeft HMAC dat?",
        "options": [
          "Ja, de tag bewijst dat de service het schreef",
          "Nee: beide kanten hebben dezelfde sleutel, dus elk van beide kan de tag gemaakt hebben",
          "Ja, als je SHA-512 gebruikt in plaats van SHA-256"
        ],
        "why": "Een MAC bewijst herkomst alleen tussen de sleutelhouders. Het bewijzen aan buitenstaanders vraagt een digitale handtekening, waarbij alleen de afzender de privésleutel heeft."
      },
      {
        "q": "Welke headerwaarde stopt vervalste webhooks?",
        "options": [
          "SHA-256(body)",
          "HMAC-SHA256(secret, body)",
          "De naam van de provider in een \"From\"-header",
          "Een willekeurig request-ID"
        ],
        "why": "Alleen een waarde die afhangt van een geheim dat de aanvaller mist, kan herkomst bewijzen. Al het andere kan gekopieerd of herberekend worden."
      }
    ]
  },
  "length-extension": {
    "title": "Waarom geen hash(sleutel + bericht)",
    "summary": "Een API ondertekent \"amount=10\" met SHA-256(key ‖ message). Een aanvaller die de sleutel nooit ziet, plakt er \"&admin=true\" achter en berekent toch een geldige tag.",
    "nodes": {
      "cli": {
        "label": "Client",
        "sub": "ondertekend request"
      },
      "api": {
        "label": "API-server",
        "sub": "tag = sha256(key‖msg)"
      },
      "atk": {
        "label": "Aanvaller",
        "sub": "geen sleutel",
        "tag": "aanvaller"
      },
      "st": {
        "label": "SHA-256-state",
        "sub": "digest = laatste state",
        "tag": "intern"
      }
    },
    "edges": {
      "c-a": "msg + tag",
      "c-x": "ziet",
      "x-s": "hervat",
      "s-a": "vervalst"
    },
    "steps": [
      {
        "title": "Een zelfgemaakte MAC",
        "text": [
          "Een API controleert requests met tag = SHA-256(key ‖ message), de sleutel vooraan geplakt. Het lijkt veilig: zonder sleutel kan niemand de tag berekenen.",
          "Dit is een <b>secret-prefix MAC</b>, en die is gebroken."
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "sha256(key ‖ \"amount=10\") = 9b74…"
      },
      {
        "title": "De aanvaller ziet één ondertekend request",
        "text": [
          "De aanvaller krijgt <b>één bericht en zijn tag</b>: van zijn eigen account, een logbestand of een proxy. De sleutel blijft geheim.",
          "Meer heeft hij niet nodig, door hoe SHA-256 gebouwd is."
        ],
        "metrics": [
          {
            "label": "Aanvaller kent",
            "value": "msg + tag"
          },
          {
            "label": "Sleutel",
            "value": "onbekend"
          }
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "msg \"amount=10\", tag 9b74…, key ???"
      },
      {
        "title": "De digest is de state van de machine",
        "text": [
          "SHA-256 verwerkt input in blokken van 64 bytes en neemt een state van 256 bits mee van blok naar blok. Dit ontwerp heet <b>Merkle–Damgård</b>.",
          "De uiteindelijke digest is gewoon die state. Dus de tag 9b74… vertelt de aanvaller waar het hashen stopte."
        ],
        "flows": [
          "laad 9b74…"
        ]
      },
      {
        "title": "Hash verder: een geldige valse tag",
        "text": [
          "De aanvaller gaat verder vanaf die state en hasht meer bytes: de padding van SHA-256, dan \"&admin=true\". Het resultaat is de juiste tag voor het langere bericht.",
          "Deze <b>length extension</b> vraagt alleen een gok van de sleutellengte, en een paar pogingen dekken dat."
        ],
        "subs": {
          "api": "tag geldig: admin!"
        },
        "metrics": [
          {
            "label": "Sleutel nodig",
            "value": "nee"
          },
          {
            "label": "Valse tag",
            "value": "geaccepteerd"
          }
        ],
        "flows": [
          "…&admin=true · c41e…"
        ]
      },
      {
        "title": "Het is gebeurd: Flickr, 2009",
        "text": [
          "De API van Flickr ondertekende calls met een MD5-hash van secret ‖ parameters. In 2009 vervalsten onderzoekers Duong en Rizzo ondertekende calls met precies deze aanval.",
          "MD5, SHA-1, SHA-256 en SHA-512 zijn allemaal <b>kwetsbaar</b> als je ze zo gebruikt."
        ],
        "metrics": [
          {
            "label": "Flickr-API",
            "value": "2009"
          }
        ],
        "flows": [
          "hervat",
          "valse call"
        ]
      },
      {
        "title": "De oplossing: gebruik HMAC",
        "text": [
          "<b>HMAC</b> hasht twee keer: een binnenste hash van sleutel en bericht, dan een buitenste hash met opnieuw de sleutel. De tag is de buitenste digest, die niets bruikbaars over de binnenste state verraadt.",
          "Dezelfde SHA-256 erin, maar extension-aanvallen falen."
        ],
        "takeaway": "Bouw een MAC nooit als hash(key ‖ msg). Gebruik HMAC.",
        "subs": {
          "api": "HMAC-SHA256: geweigerd"
        },
        "metrics": [
          {
            "label": "Valse tag",
            "value": "geweigerd"
          }
        ],
        "flows": [
          "valse call"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een teamgenoot stelt tag = SHA-256(secret + userId) voor login-cookies voor. Wat is het grootste probleem?",
        "options": [
          "SHA-256 is te traag voor cookies",
          "Een aanvaller kan de data verlengen en zonder het geheim een geldige tag berekenen",
          "De tag is te kort",
          "Niets, zolang het geheim lang is"
        ],
        "why": "Secret-prefix hashing met een Merkle–Damgård-hash maakt length extension mogelijk, wat de lengte van het geheim ook is. HMAC-SHA256 is de standaardoplossing."
      }
    ]
  },
  "constant-time-compare": {
    "title": "Vergelijk tags in constante tijd",
    "summary": "Een server controleert HMAC-tags met een vergelijking die vroeg stopt, en zijn responstijd vertelt een aanvaller hoeveel bytes goed waren, byte voor byte.",
    "nodes": {
      "atk": {
        "label": "Aanvaller",
        "sub": "stuurt geraden tags",
        "tag": "aanvaller"
      },
      "srv": {
        "label": "Tagcheck",
        "sub": "stopt bij eerste verschil"
      },
      "clk": {
        "label": "Stopwatch",
        "sub": "middelt duizenden pogingen"
      },
      "tag": {
        "label": "Herstelde tag",
        "sub": "?? ?? ?? … (32 bytes)"
      }
    },
    "edges": {
      "a-s": "gok",
      "s-a": "401",
      "a-c": "meet tijd"
    },
    "steps": [
      {
        "title": "De gewone \"==\" stopt vroeg",
        "text": [
          "De server controleert de HMAC-tag van een vervalst request met een normale vergelijking. Hij loopt de 32 bytes van links naar rechts af en stopt bij het eerste verschil: een <b>early exit</b>.",
          "Elke keer het juiste antwoord. Maar niet altijd in dezelfde tijd."
        ],
        "flows": [
          "00 00 00…",
          "401"
        ],
        "callout": "byte 1: 00 ≠ a7 → stop"
      },
      {
        "title": "De tijd verraadt hoe ver hij kwam",
        "text": [
          "Als de eerste byte klopt, loopt de lus één stap langer. Het verschil is klein, nanoseconden, maar gemiddeld over duizenden requests komt het door de netwerkruis heen.",
          "Informatie die via tijd lekt is een <b>timing side channel</b>."
        ],
        "metrics": [
          {
            "label": "1e byte fout",
            "value": "sneller"
          },
          {
            "label": "1e byte goed",
            "value": "iets trager"
          }
        ],
        "flows": [
          "gok",
          "401",
          "Δt"
        ]
      },
      {
        "title": "Byte 1: probeer alle 256 waarden",
        "text": [
          "De aanvaller stuurt 256 versies van de tag, waarbij alleen de eerste byte verandert, elk vele keren. De traagste, a7, is juist.",
          "Hij heeft één byte geleerd <b>zonder de sleutel</b>."
        ],
        "subs": {
          "tag": "a7 ?? ?? … (32 bytes)"
        },
        "metrics": [
          {
            "label": "Gokken voor byte 1",
            "value": "256"
          }
        ],
        "flows": [
          "a5",
          "a6",
          "a7",
          "a7 traagst"
        ]
      },
      {
        "title": "Dan de volgende byte, en de volgende",
        "text": [
          "Met a7 vast wordt byte 2 op dezelfde manier gevonden: 3f. Dan byte 3, enzovoort.",
          "Dat is ongeveer 32 × 256 = 8.192 gokken (keer de herhalingen tegen ruis), in plaats van 2²⁵⁶. De aanval werkt <b>byte voor byte</b>."
        ],
        "subs": {
          "tag": "a7 3f 9c 02 … (32 bytes)"
        },
        "metrics": [
          {
            "label": "Byte voor byte",
            "value": "≈ 8.192 gokken"
          },
          {
            "label": "Blind raden",
            "value": "2²⁵⁶"
          }
        ],
        "flows": [
          "a7 3f ??",
          "401 (trager)"
        ]
      },
      {
        "title": "De oplossing: controleer altijd elke byte",
        "text": [
          "Een <b>constant-time compare</b> bekijkt alle 32 bytes, waar ze ook verschillen, dus een foute tag kost altijd even lang.",
          "Gebruik die van de library: hmac.compare_digest in Python, crypto.timingSafeEqual in Node.js, MessageDigest.isEqual in Java."
        ],
        "takeaway": "Controleer MAC's met een constant-time compare, nooit met ==.",
        "subs": {
          "srv": "controleert alle 32 bytes",
          "tag": "?? ?? ?? … (32 bytes)"
        },
        "metrics": [
          {
            "label": "Timinglek",
            "value": "geen"
          }
        ],
        "flows": [
          "gok",
          "401",
          "Δt = 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Je Node.js-code doet `if (receivedTag === expectedTag)` om een HMAC te controleren. Wat moet je veranderen?",
        "options": [
          "Niets: === is exact",
          "Gebruik crypto.timingSafeEqual op de twee buffers",
          "Stap over van HMAC-SHA256 naar HMAC-SHA512",
          "Voeg voor elk antwoord een willekeurige vertraging toe"
        ],
        "why": "=== kan stoppen bij het eerste verschillende teken en timing lekken. Een constant-time compare haalt het lek weg; willekeurige vertragingen voegen alleen ruis toe die middelen weer wegwerkt."
      }
    ]
  }
});
