// Nederlands: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "dh-paint": {
    "title": "Diffie–Hellman met verf",
    "summary": "Ana en Ben spreken via café-wifi een geheime kleur af terwijl Eve elk blik verf ziet dat ze sturen: mengen is makkelijk, ontmengen niet.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "laptop in het café"
      },
      "wifi": {
        "label": "Café-wifi",
        "sub": "iedereen luistert mee",
        "tag": "netwerk"
      },
      "ben": {
        "label": "Ben",
        "sub": "laptop in het café"
      },
      "base": {
        "label": "Openbare basis",
        "sub": "geel · iedereen kent het"
      },
      "eve": {
        "label": "Eve",
        "sub": "kopieert elke mix",
        "tag": "aanvaller"
      }
    },
    "edges": {
      "w-e": "kopie"
    },
    "steps": [
      {
        "title": "Twee vreemden, één open netwerk",
        "text": [
          "Ana en Ben willen hun chat versleutelen, dus ze hebben dezelfde geheime sleutel nodig. Ze hebben elkaar nooit ontmoet, en alles wat ze sturen gaat over de café-wifi.",
          "Kunnen twee mensen een geheim afspreken terwijl iedereen meeluistert? Dat is <b>key exchange</b>."
        ],
        "metrics": [
          {
            "label": "Gedeeld geheim",
            "value": "nog geen"
          },
          {
            "label": "Privékanaal",
            "value": "geen"
          }
        ]
      },
      {
        "title": "Begin met een openbare kleur",
        "text": [
          "Zie geheimen als verf. Ze spreken samen, in het openbaar, een <b>basiskleur</b> af: geel.",
          "Er is nog niets verborgen. Iedereen in het café mag de basis kennen."
        ],
        "flows": [
          "geel",
          "geel"
        ]
      },
      {
        "title": "Elk mengt er een privékleur in",
        "text": [
          "Ana voegt een <b>privékleur</b> toe, rood, die ze nooit verstuurt. Ben voegt blauw toe. Ana heeft nu oranje, Ben groen.",
          "Mengen kost een seconde. Een mix terug scheiden in zijn kleuren is in de praktijk onmogelijk."
        ],
        "takeaway": "Makkelijk de ene kant op, moeilijk terug: die asymmetrie is de hele truc.",
        "subs": {
          "ana": "geheim rood · mix oranje",
          "ben": "geheim blauw · mix groen"
        }
      },
      {
        "title": "Wissel de mixen in het openbaar",
        "text": [
          "Ze sturen hun mixen over de wifi. Eve kopieert beide: ze heeft nu geel, oranje en groen.",
          "Dat is prima. De <b>openbare waarden</b> zijn bedoeld om gezien te worden."
        ],
        "subs": {
          "eve": "heeft geel, oranje, groen"
        },
        "flows": [
          "oranje",
          "oranje",
          "groen",
          "groen",
          "kopieert"
        ]
      },
      {
        "title": "Voeg je eigen geheim nog eens toe",
        "text": [
          "Ana giet haar rood in Bens groen. Ben giet zijn blauw in Ana's oranje.",
          "Beide blikken bevatten nu geel + rood + blauw: hetzelfde bruin. Dat bruin is hun <b>gedeelde geheim</b>."
        ],
        "takeaway": "Dezelfde drie kleuren, andere volgorde, zelfde resultaat.",
        "subs": {
          "ana": "groen + rood = bruin",
          "ben": "oranje + blauw = bruin"
        },
        "metrics": [
          {
            "label": "Gedeeld geheim",
            "value": "bruin"
          }
        ]
      },
      {
        "title": "Eve heeft elk blik behalve het juiste",
        "text": [
          "Eve kan oranje en groen mengen, maar daar zit twee keer geel in: de verkeerde tint. Om bruin te krijgen moet ze rood of blauw uit een mix halen, en dat kan ze niet.",
          "In echte Diffie–Hellman is verf getallen en is ontmengen een <b>moeilijk wiskundig probleem</b>."
        ],
        "takeaway": "Diffie–Hellman: publiceer mixen, houd de ingrediënten, kom allebei op één geheim uit.",
        "subs": {
          "eve": "oranje + groen = foute tint"
        },
        "metrics": [
          {
            "label": "Gedeeld geheim",
            "value": "bruin"
          },
          {
            "label": "Eve",
            "value": "vast"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Welk item mag Ana in de verfversie nooit over de wifi sturen?",
        "options": [
          "Het basisgeel",
          "Haar oranje mix",
          "Haar privérood",
          "Bens groene mix"
        ],
        "why": "De basis en de mixen zijn bewust openbaar. Alleen het privé-ingrediënt blijft thuis; dat is wat Eve nodig zou hebben."
      },
      {
        "q": "Waarom kan Eve niet gewoon de twee openbare mixen mengen om het geheim te krijgen?",
        "options": [
          "Het resultaat bevat de basis twee keer, dus het is de verkeerde waarde",
          "Mengen is te traag voor haar",
          "De wifi versleutelt de mixen",
          "Ze kent de basis niet"
        ],
        "why": "oranje + groen = geel + geel + rood + blauw. Het geheim heeft precies één basis nodig, dus ze zou moeten ontmengen, en dat is de moeilijke richting."
      }
    ]
  },
  "dh-numbers": {
    "title": "Diffie–Hellman met getallen",
    "summary": "De verf wordt modulaire machten: met speelgoedgetallen p = 23 en g = 5 komen Ana en Ben allebei op het geheim 2, en Eve staat voor een discrete logaritme.",
    "nodes": {
      "params": {
        "label": "Openbare instellingen",
        "sub": "p = 23 (priem) · g = 5"
      },
      "ana": {
        "label": "Ana",
        "sub": "privé a = 6"
      },
      "ben": {
        "label": "Ben",
        "sub": "privé b = 15"
      },
      "eve": {
        "label": "Eve",
        "sub": "kent p en g",
        "tag": "aanvaller"
      }
    },
    "edges": {
      "a-b": "A = 8",
      "b-a": "B = 19",
      "a-e": "afgeluisterd",
      "b-e": "afgeluisterd"
    },
    "steps": [
      {
        "title": "Openbare getallen, privégetallen",
        "text": [
          "Verf wordt rekenen. Iedereen kent een priemgetal <code>p = 23</code> en een basis <code>g = 5</code>. Dit zijn speelgoedgroottes, zodat je de wiskunde kunt nagaan.",
          "Ana kiest een <b>privé-exponent</b> <code>a = 6</code>; Ben kiest <code>b = 15</code>. Geen van beide wordt ooit verstuurd."
        ],
        "metrics": [
          {
            "label": "p (speelgoed)",
            "value": "23"
          },
          {
            "label": "Echte p",
            "value": "2048+ bits"
          }
        ],
        "flows": [
          "p, g",
          "p, g"
        ]
      },
      {
        "title": "Mengen: verhef g tot je geheim",
        "text": [
          "Ana berekent <code>A = g^a mod p</code>: 5<sup>6</sup> = 15.625, en 15.625 mod 23 = 8. Ben krijgt <code>B = 5^15 mod 23 = 19</code>.",
          "<b>mod p</b> houdt alleen de rest over, dus de getallen worden nooit groter dan p en de exponent blijft verborgen."
        ],
        "subs": {
          "ana": "a = 6 · A = 8",
          "ben": "b = 15 · B = 19"
        },
        "callout": [
          "5⁶ = 15.625 → mod 23 = 8",
          "5¹⁵ mod 23 = 19"
        ]
      },
      {
        "title": "Wissel A en B in het openbaar",
        "text": [
          "Ana stuurt 8, Ben stuurt 19. Eve noteert beide. Dit zijn de <b>publieke sleutels</b> van deze uitwisseling.",
          "Eve kent nu p, g, A en B: alles behalve a en b."
        ],
        "subs": {
          "eve": "kent 23, 5, 8, 19"
        },
        "flows": [
          null,
          null,
          "kopie",
          "kopie"
        ]
      },
      {
        "title": "Beide komen op hetzelfde getal uit",
        "text": [
          "Ana berekent <code>B^a = 19^6 mod 23 = 2</code>. Ben berekent <code>A^b = 8^15 mod 23 = 2</code>.",
          "Beide zijn gelijk aan <code>g^(a·b) mod p</code>, alleen in een andere volgorde. 2 is het <b>gedeelde geheim</b>; een hash ervan wordt de AES-sleutel."
        ],
        "takeaway": "(g^b)^a = (g^a)^b: hetzelfde geheim, aan elke kant berekend.",
        "subs": {
          "ana": "19⁶ mod 23 = 2",
          "ben": "8¹⁵ mod 23 = 2"
        },
        "metrics": [
          {
            "label": "Gedeeld geheim",
            "value": "2"
          },
          {
            "label": "Over de lijn gestuurd",
            "value": "nooit"
          }
        ]
      },
      {
        "title": "Eve moet een macht terugdraaien",
        "text": [
          "Om het geheim te krijgen heeft Eve a nodig: het getal waarvoor <code>5^a mod 23 = 8</code>. Dat vinden is het <b>discrete-logaritmeprobleem</b>.",
          "Met p = 23 probeert ze gewoon alle 22 exponenten. Speelgoedgetallen vallen meteen."
        ],
        "subs": {
          "eve": "vind a: 5^a mod 23 = 8"
        },
        "metrics": [
          {
            "label": "Pogingen bij p = 23",
            "value": "≤ 22"
          }
        ],
        "callout": "5, 2, 10, 4, 20, 8 ✓ → a = 6"
      },
      {
        "title": "Echte groottes maken het hopeloos",
        "text": [
          "Echte Diffie–Hellman gebruikt een priemgetal van <b>2048 bits</b> of groter: een getal van 617 cijfers. Zelfs de beste bekende algoritmes kunnen die logaritme niet in bruikbare tijd nemen.",
          "Elliptic-curve Diffie–Hellman (X25519) haalt dezelfde veiligheid met veel kleinere sleutels."
        ],
        "takeaway": "Diffie–Hellman is veilig omdat machtsverheffen mod p makkelijk is en het omgekeerde, de discrete log, niet.",
        "subs": {
          "eve": "p heeft 617 cijfers: vast"
        },
        "metrics": [
          {
            "label": "p (echt)",
            "value": "2048 bits"
          },
          {
            "label": "Veiligheid",
            "value": "≈ 112 bits"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Speelgoedrun: p = 23, g = 5, Ana's a = 2, Bens b = 3. Wat is A, de waarde die Ana stuurt?",
        "options": [
          "10",
          "2",
          "25",
          "8"
        ],
        "why": "A = g^a mod p = 5² mod 23 = 25 mod 23 = 2. De rest na deling door p is wat verstuurd wordt."
      },
      {
        "q": "Eve heeft p, g, A en B. Welk probleem moet ze oplossen om het gedeelde geheim te krijgen?",
        "options": [
          "p ontbinden in priemfactoren",
          "a vinden uit g^a mod p = A (discrete logaritme)",
          "Een hashfunctie omkeren",
          "De AES-sleutel direct raden"
        ],
        "why": "Met a (of b) kan ze het geheim berekenen. Een exponent terugvinden uit g^a mod p is het discrete-logprobleem, onhaalbaar bij 2048 bits."
      }
    ]
  },
  "mitm": {
    "title": "De man in the middle",
    "summary": "Op een nep-hotspot in een hotel draait Mallory één Diffie–Hellman-uitwisseling met Ana en een andere met Ben, en leest dan alles daartussen, tot Ben zijn helft ondertekent.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "stuurt A"
      },
      "mal": {
        "label": "Mallory",
        "sub": "beheert de hotspot",
        "tag": "aanvaller"
      },
      "ben": {
        "label": "Ben",
        "sub": "stuurt B"
      },
      "cert": {
        "label": "Bens certificaat",
        "sub": "staat in voor zijn sleutel"
      }
    },
    "edges": {
      "c-a": "verifieer"
    },
    "steps": [
      {
        "title": "Ana's helft gaat naar de verkeerde plek",
        "text": [
          "Ana maakt verbinding met de wifi \"Hotel_Guest\". Het is de laptop van Mallory. Ana start Diffie–Hellman met Ben en stuurt haar waarde A.",
          "Kale Diffie–Hellman is <b>niet geauthenticeerd</b>: niets in A of B zegt wie het stuurde."
        ],
        "metrics": [
          {
            "label": "Bewijs wie A stuurde",
            "value": "geen"
          }
        ],
        "flows": [
          "A"
        ]
      },
      {
        "title": "Mallory doet zich voor als Ana",
        "text": [
          "Mallory houdt A en stuurt Ben haar eigen waarde, M, alsof die van Ana komt.",
          "Ben kan M niet van een echte A onderscheiden: het zijn allebei gewoon getallen. Deze <b>verwisseling</b> is de kern van de aanval."
        ],
        "subs": {
          "ben": "denkt dat M van Ana is"
        },
        "flows": [
          "M (als Ana)"
        ]
      },
      {
        "title": "Mallory doet zich voor als Ben",
        "text": [
          "Ben antwoordt met B. Mallory houdt die en stuurt M naar Ana alsof het van Ben is.",
          "Elke kant rondt een <b>normaal ogende uitwisseling</b> af. Nergens verschijnt een fout."
        ],
        "subs": {
          "ana": "denkt dat M van Ben is"
        },
        "flows": [
          "B",
          "M (als Ben)"
        ]
      },
      {
        "title": "Twee sleutels, één in het midden",
        "text": [
          "Ana deelt sleutel K1 met Mallory; Ben deelt K2 met Mallory. Ana en Ben delen niets.",
          "Mallory heeft beide sleutels: zij is de <b>man in the middle</b>."
        ],
        "takeaway": "De wiskunde werkte perfect. Alleen met de verkeerde persoon.",
        "subs": {
          "ana": "sleutel K1 (met Mallory)",
          "ben": "sleutel K2 (met Mallory)",
          "mal": "heeft K1 en K2"
        },
        "metrics": [
          {
            "label": "Sleutels gemaakt",
            "value": "2"
          },
          {
            "label": "Gedeeld door Ana en Ben",
            "value": "0"
          }
        ]
      },
      {
        "title": "Ontsleutelen, lezen, opnieuw versleutelen, doorsturen",
        "text": [
          "Ana stuurt een bericht onder K1. Mallory ontsleutelt het, leest of wijzigt het, versleutelt het opnieuw onder K2 en stuurt het door.",
          "Beide kanten zien een werkende versleutelde chat. Deze stille <b>relay</b> kan uren doorgaan."
        ],
        "flows": [
          "K1-bericht",
          "K2-bericht"
        ],
        "callout": "\"Deurcode is 4417\": gelezen, dan doorgestuurd"
      },
      {
        "title": "De oplossing: Ben ondertekent zijn helft",
        "text": [
          "Ben ondertekent B met een langlevende privésleutel, en zijn <b>certificaat</b> vertelt Ana welke sleutel echt van hem is. Mallory kan M niet als Ben ondertekenen, dus Ana weigert hem.",
          "Handtekeningen en certificaten komen in stap 10 en 11."
        ],
        "takeaway": "Key exchange geeft geheimhouding; alleen authenticatie vertelt je met wie je het deelt.",
        "subs": {
          "ana": "weigert M: niet van Ben",
          "ben": "ondertekent B"
        },
        "metrics": [
          {
            "label": "Bewijs wie B stuurde",
            "value": "handtekening"
          }
        ],
        "flows": [
          "Bens sleutel",
          "M, foute handtekening"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een Diffie–Hellman-uitwisseling rondt aan beide kanten zonder fouten af. Wat bewijst dat?",
        "options": [
          "Niemand luisterde mee",
          "Elke kant deelt een sleutel met iemand, niet per se met elkaar",
          "De gedeelde sleutel is 2048 bits lang",
          "De verbinding is geauthenticeerd"
        ],
        "why": "Een man in the middle levert twee volkomen geldige uitwisselingen op. Zonder handtekeningen zegt succes niets over wie er aan de andere kant zit."
      },
      {
        "q": "Welke wijziging stopt de man in the middle?",
        "options": [
          "Gebruik een groter priemgetal p",
          "Doe de uitwisseling twee keer",
          "Hash het gedeelde geheim voor gebruik",
          "Onderteken de DH-waarden met een sleutel die de andere kant kan verifiëren"
        ],
        "why": "De aanval verwisselt openbare waarden. Een handtekening gekoppeld aan een bekende identiteit maakt een verwisselde waarde zichtbaar; grotere getallen of extra hashen niet."
      }
    ]
  }
});
