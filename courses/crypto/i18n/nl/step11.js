// Nederlands: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "certificates": {
    "title": "Certificaten en de chain of trust",
    "summary": "Een browser die bank.example opent, controleert een keten van ondertekende certificaten tot een root die hij al vertrouwt, en een vervalst certificaat breekt de keten.",
    "nodes": {
      "browser": {
        "label": "Browser",
        "sub": "opent bank.example"
      },
      "leaf": {
        "label": "bank.example",
        "sub": "naam + publieke sleutel",
        "tag": "leaf-cert"
      },
      "forged": {
        "label": "bank.example",
        "sub": "sleutel aanvaller",
        "tag": "vals cert"
      },
      "inter": {
        "label": "Uitgevende CA",
        "sub": "ondertekent sitecerts",
        "tag": "intermediate"
      },
      "root": {
        "label": "Root-CA",
        "sub": "ondertekent intermediates",
        "tag": "root-cert"
      },
      "store": {
        "label": "Trust store OS",
        "sub": "~150 ingebouwde roots"
      }
    },
    "edges": {
      "l-b": "van server",
      "l-i": "ondertekend door",
      "i-r": "ondertekend door",
      "r-s": "in lijst?",
      "f-s": "uitgever?"
    },
    "steps": [
      {
        "title": "Van wie is deze publieke sleutel?",
        "text": [
          "Je opent bank.example en de server stuurt een publieke sleutel. Op café-wifi kan een aanvaller in plaats daarvan zijn eigen sleutel sturen.",
          "Dus komt de sleutel in een <b>certificaat</b>: de naam, de publieke sleutel en data, ondertekend door een certificate authority (CA)."
        ],
        "flows": [
          "cert"
        ]
      },
      {
        "title": "Controleer de handtekening erop",
        "text": [
          "Het certificaat zegt wie het ondertekende: een <b>intermediate CA</b>. De server stuurt het certificaat van die CA ook mee.",
          "De browser verifieert de handtekening van het leaf-certificaat met de publieke sleutel van de intermediate. Die klopt."
        ],
        "flows": [
          "verifieer"
        ]
      },
      {
        "title": "Klim naar een root die je al vertrouwt",
        "text": [
          "De intermediate is op zijn beurt ondertekend door een root-CA. De browser verifieert ook die handtekening.",
          "Het certificaat van de root staat al in de trust store van het OS, meegeïnstalleerd met het systeem, niet van het netwerk gehaald. Die root is het <b>trust anchor</b>."
        ],
        "metrics": [
          {
            "label": "Keten",
            "value": "3 certs"
          },
          {
            "label": "Vertrouwde roots",
            "value": "~150"
          }
        ],
        "flows": [
          "verifieer",
          "gevonden"
        ]
      },
      {
        "title": "Dan de details",
        "text": [
          "Een geldige <b>chain of trust</b> is niet genoeg. De naam moet bank.example zijn, vandaag moet binnen de geldigheidsdata vallen, en het certificaat mag niet ingetrokken zijn.",
          "Alles klopt: de browser gebruikt deze publieke sleutel voor de handshake."
        ],
        "takeaway": "Elk certificaat wordt gedekt door het certificaat erboven, tot een root die je al hebt.",
        "callout": "naam OK · 90 dagen geldig · niet ingetrokken"
      },
      {
        "title": "Een vals certificaat faalt",
        "text": [
          "Een aanvaller maakt een certificaat voor bank.example met zijn eigen sleutel en ondertekent het met zijn eigen CA.",
          "Die uitgever staat in geen enkele trust store, dus de keten bereikt nooit een <b>vertrouwde root</b>. De browser stopt met een waarschuwing over de hele pagina."
        ],
        "subs": {
          "browser": "verbinding geblokkeerd"
        },
        "metrics": [
          {
            "label": "Keten naar root",
            "value": "geen"
          }
        ],
        "flows": [
          "vals cert",
          "niet gevonden"
        ],
        "callout": "Je verbinding is niet privé"
      }
    ],
    "quiz": [
      {
        "q": "Waarom kan de server het certificaat van de root-CA niet gewoon meesturen, zoals de intermediate?",
        "options": [
          "Het is te groot om te versturen",
          "Alles wat de server stuurt, kan van een aanvaller komen; het anker moet al op je apparaat staan",
          "Roots zijn geheim",
          "Browsers ondersteunen geen drie certificaten"
        ],
        "why": "Vertrouwen moet beginnen op een plek waar de aanvaller niet bij kan. De trust store komt mee met het OS of de browser, dus de keten eindigt bij een sleutel die je al hebt."
      },
      {
        "q": "Je opent bank.example en krijgt een geldig, niet-verlopen certificaat voor shop.example dat naar een vertrouwde root leidt. Wat doet de browser?",
        "options": [
          "Accepteren: de keten en handtekeningen zijn geldig",
          "Weigeren: de naam in het certificaat moet bij de site passen",
          "Accepteren als beide sites dezelfde CA gebruiken",
          "De root-CA online vragen of hij ervoor instaat"
        ],
        "why": "Een echt certificaat voor een andere site bewijst niets over deze. De browser controleert de naam, en ook de handtekeningen, de data en intrekking; faalt er één, dan breekt de verbinding."
      }
    ]
  },
  "tls13-handshake": {
    "title": "De TLS 1.3-handshake",
    "summary": "Een browser opent shop.example: key shares in de eerste twee berichten, een certificaat en een handtekening, en het eerste request gaat na één round trip de deur uit.",
    "nodes": {
      "browser": {
        "label": "Browser",
        "sub": "opent shop.example"
      },
      "server": {
        "label": "Webserver",
        "sub": "shop.example"
      },
      "keys": {
        "label": "Zelfde geheim",
        "sub": "X25519 → HKDF → sleutels",
        "tag": "beide kanten"
      },
      "cert": {
        "label": "Certificaat",
        "sub": "shop.example, door CA ondertekend"
      }
    },
    "edges": {
      "c-s": "ClientHello",
      "s-c": "ServerHello"
    },
    "steps": [
      {
        "title": "ClientHello brengt een key share mee",
        "text": [
          "De browser opent shop.example, 50 ms verderop. Zijn eerste bericht noemt de ciphers die hij ondersteunt en bevat al een X25519-<b>key share</b>: een publiek punt van 32 bytes.",
          "Hij gokt dat de server X25519 kiest, zodat er geen extra round trip nodig is."
        ],
        "metrics": [
          {
            "label": "Round trip",
            "value": "50 ms"
          }
        ],
        "flows": [
          "hello + share"
        ]
      },
      {
        "title": "ServerHello: nu delen beide een geheim",
        "text": [
          "De server kiest AES-128-GCM, antwoordt met zijn eigen key share, en beide kanten berekenen hetzelfde ECDHE-geheim.",
          "HKDF maakt er <b>handshakesleutels</b> van. Alles na de ServerHello is versleuteld."
        ],
        "flows": [
          "share",
          null,
          null
        ]
      },
      {
        "title": "De server bewijst wie hij is",
        "text": [
          "In dezelfde vlucht stuurt de server zijn certificaat en <b>CertificateVerify</b>: een handtekening over de hele handshake tot nu toe, gemaakt met de privésleutel van het certificaat.",
          "Een Finished-MAC verzegelt het transcript."
        ],
        "labels": {
          "s-c": "versleuteld"
        },
        "flows": [
          "cert",
          "cert + sig + Finished"
        ]
      },
      {
        "title": "Eén round trip, dan het request",
        "text": [
          "De browser controleert de certificaatketen en de handtekening, en stuurt dan zijn eigen Finished samen met het eerste HTTP-request.",
          "Data stroomt na maar <b>één round trip</b> (TLS 1.2 had er twee nodig)."
        ],
        "takeaway": "Key shares reizen mee in de eerste twee berichten, dus de handshake kost één round trip.",
        "labels": {
          "c-s": "versleuteld"
        },
        "metrics": [
          {
            "label": "TLS 1.3",
            "value": "1 RTT · 50 ms"
          },
          {
            "label": "TLS 1.2",
            "value": "2 RTT · 100 ms"
          }
        ],
        "flows": [
          "Finished + GET"
        ]
      },
      {
        "title": "AEAD-verkeer, sleutels weggegooid",
        "text": [
          "Pagina's stromen nu onder <b>AEAD</b> (AES-GCM of ChaCha20-Poly1305) met verkeerssleutels uit hetzelfde geheim.",
          "De ECDHE-geheimen worden na de handshake gewist, dus opnames blijven veilig, ook als de sleutel van de server later lekt."
        ],
        "subs": {
          "keys": "ECDHE-geheimen gewist"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "altijd"
          }
        ],
        "flows": [
          "pagina",
          "GET"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Waarom kan een TLS 1.3-client zijn eerste HTTP-request al na één round trip sturen?",
        "options": [
          "Hij slaat de certificaatcheck over",
          "Hij stuurt zijn key share in de ClientHello, dus er zijn sleutels zodra de ServerHello binnenkomt",
          "Hij hergebruikt de privésleutel van de server",
          "Hij stuurt het request onversleuteld"
        ],
        "why": "De key exchange liftt mee op de hello-berichten. Na één round trip hebben beide kanten sleutels en heeft de server zijn identiteit bewezen."
      },
      {
        "q": "Wat bewijst CertificateVerify dat het certificaat alleen niet bewijst?",
        "options": [
          "Dat de CA vertrouwd is",
          "Dat de server de privésleutel van het certificaat heeft, nu, voor deze handshake",
          "Dat de site niet kwaadaardig is"
        ],
        "why": "Iedereen kan een openbaar certificaat kopiëren. Alleen de echte server kan het transcript van deze handshake ondertekenen met de bijbehorende privésleutel."
      }
    ]
  },
  "totp": {
    "title": "Eenmalige wachtwoorden (TOTP)",
    "summary": "Een authenticator-app en een loginserver berekenen dezelfde 6-cijferige code uit een gedeeld geheim en de klok, zonder met elkaar te praten.",
    "nodes": {
      "phone": {
        "label": "Authenticator",
        "sub": "app op je telefoon"
      },
      "server": {
        "label": "Loginserver",
        "sub": "heeft hetzelfde geheim"
      },
      "secret": {
        "label": "Gedeeld geheim",
        "sub": "20 willekeurige bytes"
      },
      "clock": {
        "label": "Klok",
        "sub": "T = ⌊unix time / 30⌋"
      }
    },
    "edges": {
      "qr": "QR-code, één keer",
      "p-s": "getypte code",
      "c-p": "T",
      "c-s": "T"
    },
    "steps": [
      {
        "title": "Eén keer instellen: deel een geheim",
        "text": [
          "Als je 2FA aanzet, maakt de server een willekeurig geheim van 20 bytes en toont het als QR-code. Je app scant en bewaart het.",
          "Nu hebben beide kanten hetzelfde <b>gedeelde geheim</b>. Dit is de enige keer dat het reist."
        ],
        "metrics": [
          {
            "label": "Geheim",
            "value": "20 B"
          }
        ],
        "flows": [
          "geheim"
        ]
      },
      {
        "title": "Beide lezen de klok",
        "text": [
          "Elke kant deelt de huidige Unix-tijd door 30 en laat de rest vallen. Dat getal is de <b>tijdstap</b> T.",
          "Bij 1.765.000.000 s is T = 58.833.333, op de telefoon en op de server."
        ],
        "flows": [
          "T",
          "T"
        ],
        "callout": "T = 58.833.333 (30 s geldig)"
      },
      {
        "title": "HMAC, dan inkorten tot 6 cijfers",
        "text": [
          "De app berekent HMAC-SHA1(secret, T): 20 bytes. <b>Dynamic truncation</b> kiest 4 van die bytes met de laatste byte als offset, maakt er een getal van en houdt de laatste 6 cijfers.",
          "Voorbeeldresultaat: 492 039."
        ],
        "subs": {
          "phone": "toont 492 039"
        },
        "metrics": [
          {
            "label": "Code",
            "value": "492 039"
          },
          {
            "label": "Cijfers",
            "value": "6"
          }
        ]
      },
      {
        "title": "De server controleert zelf",
        "text": [
          "Je typt 492 039. De server draait dezelfde HMAC met zijn kopie van het geheim en zijn eigen klok, en krijgt dezelfde code: login OK.",
          "Telefoon en server hebben nooit gepraat. Servers accepteren meestal één stap ernaast vanwege <b>klokafwijking</b>."
        ],
        "takeaway": "Zelfde geheim + zelfde klok = zelfde code, zonder bericht ertussen.",
        "subs": {
          "server": "berekent 492 039 · match"
        },
        "flows": [
          "492 039"
        ]
      },
      {
        "title": "30 seconden later is de code dood",
        "text": [
          "T tikt naar 58.833.334 en de app toont een nieuwe code. De oude past niet meer, en een goede server accepteert een code nooit twee keer.",
          "Een gestolen code is seconden waard, geen dagen. Maar een nep-loginpagina kan hem nog live doorgeven: TOTP is niet <b>phishingbestendig</b>."
        ],
        "takeaway": "TOTP = HMAC(secret, tijdvenster), ingekort tot 6 cijfers.",
        "subs": {
          "phone": "toont 817 254",
          "server": "oude code geweigerd"
        },
        "metrics": [
          {
            "label": "Levensduur code",
            "value": "30 s"
          }
        ],
        "flows": [
          "T + 1",
          "oude code"
        ]
      }
    ],
    "quiz": [
      {
        "q": "De klok van je telefoon loopt 4 minuten voor. Wat gebeurt er met je TOTP-codes?",
        "options": [
          "Niets, de codes hangen alleen af van het geheim",
          "Ze falen: de telefoon loopt 8 tijdstappen voor op de server",
          "Ze werken, maar met 5 cijfers"
        ],
        "why": "De tijdstap is deel van de HMAC-input. Servers tolereren ongeveer één stap (30 s) afwijking, geen acht."
      },
      {
        "q": "Een aanvaller kopieert de database van de server, inclusief het TOTP-geheim van elke gebruiker. Wat kan hij doen?",
        "options": [
          "Niets: codes veranderen elke 30 s",
          "Op elk moment geldige codes maken voor elke gebruiker",
          "Alleen oude codes lezen"
        ],
        "why": "Het geheim plus de klok is alles wat nodig is. Anders dan wachtwoordhashes moeten TOTP-geheimen worden opgeslagen in een vorm die de server kan gebruiken, dus ze hebben sterke bescherming nodig."
      }
    ]
  }
});
