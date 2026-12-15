// Nederlands: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "passkeys": {
    "title": "Passkeys: inloggen met een handtekening",
    "summary": "Ana logt met haar telefoon in op bank.example: een sleutelpaar per site ondertekent een verse challenge die aan de origin vastzit, dus er is geen wachtwoord om te phishen of te lekken.",
    "nodes": {
      "phone": {
        "label": "Ana's telefoon",
        "sub": "één sleutel per site",
        "tag": "authenticator"
      },
      "priv": {
        "label": "Privésleutel",
        "sub": "beveiligde hardware",
        "tag": "bank.example"
      },
      "bio": {
        "label": "Face ID",
        "sub": "gecheckt op de telefoon"
      },
      "browser": {
        "label": "Browser",
        "sub": "ziet de echte origin"
      },
      "server": {
        "label": "bank.example",
        "sub": "verifieert handtekeningen",
        "tag": "relying party"
      },
      "db": {
        "label": "Gebruikersdatabase",
        "sub": "publieke sleutel + credential-ID"
      },
      "mal": {
        "label": "bank-example.co",
        "sub": "namaak van Mallory",
        "tag": "aanvaller"
      },
      "atk": {
        "label": "Aanvaller",
        "sub": "heeft de gelekte DB",
        "tag": "aanvaller"
      }
    },
    "edges": {
      "s-d": "opslaan",
      "bio-p": "ontgrendel",
      "m-b": "inloggen?"
    },
    "steps": [
      {
        "title": "Registreren: een nieuw sleutelpaar voor deze site",
        "text": [
          "Ana voegt een passkey toe op bank.example. Haar telefoon, de <b>authenticator</b>, maakt een gloednieuw sleutelpaar alleen voor deze site.",
          "De privésleutel blijft in de beveiligde hardware van de telefoon. De bank, de relying party, bewaart alleen de publieke sleutel en een credential-ID."
        ],
        "metrics": [
          {
            "label": "Publieke sleutel (P-256)",
            "value": "65 B"
          },
          {
            "label": "Opgeslagen wachtwoorden",
            "value": "0"
          }
        ],
        "flows": [
          "publieke sleutel",
          "publieke sleutel",
          null
        ]
      },
      {
        "title": "Inloggen begint met een verse challenge",
        "text": [
          "De volgende ochtend logt Ana in. De server stuurt een <b>challenge</b>: 32 willekeurige bytes, alleen voor deze login gemaakt.",
          "Wat er ook op antwoordt, kan later niet hergebruikt worden, want de volgende login krijgt een andere challenge."
        ],
        "metrics": [
          {
            "label": "Challenge",
            "value": "32 B"
          },
          {
            "label": "Gebruikt",
            "value": "één keer"
          }
        ],
        "flows": [
          "challenge",
          "challenge"
        ],
        "callout": "challenge: 7f3c 09e1 … a91e (32 B)"
      },
      {
        "title": "Face ID ontgrendelt de sleutel, op de telefoon",
        "text": [
          "De telefoon vraagt Ana ernaar te kijken. Deze <b>user verification</b> (Face ID, vingerafdruk of pincode van het apparaat) ontgrendelt de privésleutel lokaal.",
          "De gezichtsscan verlaat de telefoon nooit. De bank hoort alleen dat de verificatie gebeurd is, niet hoe Ana's gezicht eruitziet."
        ],
        "metrics": [
          {
            "label": "Biometrie naar bank",
            "value": "geen"
          }
        ]
      },
      {
        "title": "Onderteken de challenge en de origin",
        "text": [
          "De browser voegt de <b>origin</b> toe die hij echt geladen heeft, https://bank.example. De telefoon ondertekent de challenge samen daarmee, meestal met ES256 (ECDSA P-256); Ed25519 mag ook.",
          "De server controleert de handtekening met de opgeslagen publieke sleutel. Die klopt: Ana is binnen."
        ],
        "takeaway": "Inloggen = een verse challenge ondertekenen, gekoppeld aan de origin van de site.",
        "subs": {
          "server": "Ana ingelogd"
        },
        "labels": {
          "s-d": "zoek sleutel op"
        },
        "metrics": [
          {
            "label": "Handtekening (ES256)",
            "value": "≈ 70 B"
          },
          {
            "label": "Inloggen",
            "value": "OK"
          }
        ],
        "flows": [
          "handtekening",
          "handtekening"
        ],
        "callout": "ondertekent: challenge + origin bank.example"
      },
      {
        "title": "Phishing: niets te typen, niets te stelen",
        "text": [
          "Mallory stuurt Ana naar bank-example.co, een perfecte kopie. De browser meldt die echte origin, en de telefoon heeft daar geen passkey voor, dus er wordt er geen aangeboden.",
          "Zelfs een doorgestuurde handtekening zou de verkeerde origin noemen, dus de bank zou hem weigeren. Passkeys zijn <b>phishingbestendig</b>."
        ],
        "subs": {
          "phone": "geen sleutel voor deze site"
        },
        "metrics": [
          {
            "label": "Sleutels voor bank-example.co",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "origin: bank-example.co"
        ]
      },
      {
        "title": "Een lek levert niets bruikbaars op",
        "text": [
          "Maanden later lekt de tabel van de bank. De aanvaller krijgt publieke sleutels en credential-ID's: geen <b>wachtwoordhashes</b> om te kraken, niets om mee in te loggen.",
          "Gesynchroniseerde passkeys (in de sleutelhanger van het platform) zijn end-to-end versleutelde kopieën van dezelfde privésleutels; de bank ziet ze nooit."
        ],
        "takeaway": "Een passkey ruilt een gedeeld geheim in voor een sleutelpaar per site: de server heeft niets dat het stelen waard is.",
        "subs": {
          "phone": "één sleutel per site"
        },
        "metrics": [
          {
            "label": "Hashes om te kraken",
            "value": "0"
          },
          {
            "label": "Mogelijke logins",
            "value": "0"
          }
        ],
        "flows": [
          "publieke sleutels"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana opent een perfecte kopie van haar bank op bank-examp1e.com en tikt op \"Inloggen met een passkey\". Waarom komt de aanvaller niet in haar account?",
        "options": [
          "Face ID ziet dat de pagina nep is",
          "De challenge is versleuteld, dus de kopie kan hem niet lezen",
          "De browser meldt de valse origin, dus haar bank-passkey wordt niet gebruikt",
          "De kopie kan het certificaat van de bank niet laden"
        ],
        "why": "Een passkey zit vast aan de site die hem registreerde, en de browser, niet de pagina, meldt de origin. Een handtekening voor de ene origin is nutteloos op een andere."
      },
      {
        "q": "Van een webshop die alleen passkeys gebruikt, wordt de gebruikerstabel gestolen. Wat krijgt de dief?",
        "options": [
          "Publieke sleutels en credential-ID's, waarmee je niet kunt inloggen",
          "Wachtwoordhashes die een GPU offline kan kraken",
          "Privésleutels, versleuteld met de pincode van elke gebruiker",
          "Face ID-data die op andere telefoons werkt"
        ],
        "why": "De server bewaart alleen publieke sleutels. Inloggen vraagt de privésleutel, en die heeft de apparaten van de gebruikers nooit verlaten."
      }
    ]
  },
  "oauth-pkce": {
    "title": "OAuth: een sleutel, niet je wachtwoord",
    "summary": "Een fotoprint-app krijgt een beperkte, kortlevende token om Ana's foto's te lezen zonder ooit haar wachtwoord te zien, en PKCE maakt een gestolen eenmalige code waardeloos.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "in haar browser"
      },
      "as": {
        "label": "photos.example",
        "sub": "inloggen + toestemming",
        "tag": "authorization server"
      },
      "app": {
        "label": "prints.example",
        "sub": "wil Ana's foto's",
        "tag": "client"
      },
      "api": {
        "label": "Foto-API",
        "sub": "Ana's 2.400 foto's",
        "tag": "resource server"
      },
      "mal": {
        "label": "Mallory",
        "sub": "nep-app op de telefoon",
        "tag": "aanvaller"
      },
      "ver": {
        "label": "code_verifier",
        "sub": "64 willekeurige tekens",
        "tag": "bewaard door de app"
      }
    },
    "edges": {
      "p-a": "redirect",
      "a-s": "autoriseren?",
      "s-a": "redirect",
      "a-p": "code",
      "p-s": "code",
      "s-p": "token",
      "p-r": "Bearer token",
      "r-p": "foto's",
      "a-m": "gestolen code",
      "m-s": "inwisselen"
    },
    "steps": [
      {
        "title": "Geef je wachtwoord niet weg",
        "text": [
          "prints.example wil Ana's foto's van photos.example afdrukken. Haar fotowachtwoord in de print-app typen zou die volledige toegang geven, voor altijd.",
          "Met OAuth stuurt de app, de <b>client</b>, Ana's browser in plaats daarvan naar de authorization server van photos.example."
        ],
        "metrics": [
          {
            "label": "Wachtwoord gezien door app",
            "value": "nooit"
          }
        ],
        "callout": "client_id=prints · scope=photos.read"
      },
      {
        "title": "Ana logt in en keurt een scope goed",
        "text": [
          "Ana logt in op de eigen pagina van photos.example, dus de print-app ziet niets. Dan keurt ze een <b>scope</b> goed: <code>photos.read</code>.",
          "Meer krijgt de app niet: haar foto's lezen, niet verwijderen, haar account niet wijzigen."
        ],
        "subs": {
          "as": "Ana keurde photos.read goed"
        },
        "metrics": [
          {
            "label": "Scope",
            "value": "photos.read"
          }
        ],
        "flows": [
          "Toestaan"
        ],
        "callout": "prints.example wil je foto's bekijken. [Toestaan]"
      },
      {
        "title": "Terug met een eenmalige code",
        "text": [
          "photos.example stuurt de browser terug naar prints.example met een <b>authorization code</b> in de URL.",
          "De code is nog geen toegang. Hij werkt één keer en verloopt binnen minuten, want URL's komen in de geschiedenis en in logs terecht."
        ],
        "metrics": [
          {
            "label": "Gebruik van code",
            "value": "1"
          },
          {
            "label": "Levensduur code",
            "value": "≤ 10 min"
          }
        ],
        "callout": "prints.example/cb?code=Q7xK…"
      },
      {
        "title": "Ruil de code in voor een access token",
        "text": [
          "De app stuurt de code via TLS direct naar de authorization server en krijgt een <b>access token</b>: geldig voor 3.600 s, alleen voor <code>photos.read</code>.",
          "Hij roept de Foto-API, de resource server, aan met die token. Ana kan hem op elk moment intrekken zonder haar wachtwoord te veranderen."
        ],
        "takeaway": "Een access token is een beperkte sleutel die verloopt, niet het wachtwoord van de gebruiker.",
        "subs": {
          "app": "kan foto's lezen, 1 u"
        },
        "labels": {
          "s-p": "access token"
        },
        "metrics": [
          {
            "label": "Token verloopt",
            "value": "3.600 s"
          },
          {
            "label": "Kan foto's wissen",
            "value": "nee"
          }
        ]
      },
      {
        "title": "De valkuil: Mallory pakt de code",
        "text": [
          "Op een telefoon kan de print-app geen client secret verbergen: iedereen kan hem uitpakken. Mallory's nep-app registreert dezelfde callback en krijgt de redirect.",
          "Met <b>code interception</b> wisselt zij de code als eerste in en gaat er met een token vandoor."
        ],
        "subs": {
          "as": "code lijkt geldig"
        },
        "metrics": [
          {
            "label": "Tokens voor Mallory",
            "value": "1"
          }
        ]
      },
      {
        "title": "PKCE: leg je eerst vast op een geheim",
        "text": [
          "Oplossing: vóór de redirect maakt de app een willekeurige <b>code_verifier</b> en houdt die bij zich. Hij stuurt alleen <code>code_challenge = BASE64URL(SHA-256(verifier))</code>, methode S256.",
          "De challenge gaat mee met het request; de server bewaart hem naast de code."
        ],
        "subs": {
          "as": "bewaart de challenge"
        },
        "labels": {
          "p-a": "+ code_challenge",
          "a-s": "+ code_challenge"
        },
        "metrics": [
          {
            "label": "Verifier verstuurd",
            "value": "nog niet"
          }
        ],
        "callout": "opgeslagen: challenge E9Mel… (S256)"
      },
      {
        "title": "Alleen de echte app kan inwisselen",
        "text": [
          "Bij het inruilen stuurt de app de code plus de verifier. De server hasht de verifier en vergelijkt met de opgeslagen challenge: match, token uitgegeven.",
          "Mallory heeft de code maar niet de verifier, en SHA-256 kun je niet terugdraaien: <b>invalid_grant</b>."
        ],
        "takeaway": "PKCE: wie de flow startte, heeft de verifier, dus een gestolen code is nutteloos.",
        "subs": {
          "as": "hash past bij challenge"
        },
        "labels": {
          "m-s": "alleen code",
          "p-s": "code + verifier"
        },
        "metrics": [
          {
            "label": "Tokens voor Mallory",
            "value": "0"
          },
          {
            "label": "Methode",
            "value": "S256"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Je laat een tv-app je foto's lezen (scope photos.read). Maanden later lekt de access token. Wat kan de dief doen?",
        "options": [
          "Je foto's lezen tot de token verloopt of jij hem intrekt",
          "Inloggen op photos.example met jouw wachtwoord",
          "Je foto's wissen, omdat de token aan je account vastzit",
          "Niets, want tokens zijn versleuteld voor die ene tv"
        ],
        "why": "Een access token draagt alleen de scope die je goedkeurde en een vervaldatum. Het wachtwoord heeft photos.example nooit verlaten, en iedereen met een bearer token kan hem gebruiken, dus korte levensduren zijn belangrijk."
      },
      {
        "q": "Een telefoonapp gebruikt PKCE met S256. Een kwaadaardige app onderschept de redirect en krijgt de authorization code. Waarom krijgt die geen token?",
        "options": [
          "De code is versleuteld met de publieke sleutel van de echte app",
          "Hij kan de verifier niet sturen waarvan de SHA-256 bij de challenge past",
          "De code verloopt voordat een tweede app hem kan gebruiken",
          "De server accepteert alleen codes van hetzelfde IP-adres"
        ],
        "why": "De server bewaarde de challenge, een hash van de verifier. De code inwisselen vraagt de verifier zelf, en die had alleen de app die de flow startte."
      }
    ]
  },
  "oidc-id-token": {
    "title": "OpenID Connect: de ID token",
    "summary": "Ana gebruikt \"Inloggen met accounts.example\" op shop.example: de shop krijgt een ondertekende JWT die zegt wie ze is, en vertrouwt die pas na controle van de handtekening en de claims.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "in haar browser"
      },
      "prov": {
        "label": "accounts.example",
        "sub": "ondertekent ID tokens",
        "tag": "OpenID provider"
      },
      "jwks": {
        "label": "JWKS",
        "sub": "publieke sleutels, per kid"
      },
      "shop": {
        "label": "shop.example",
        "sub": "wie is dit?",
        "tag": "client"
      },
      "mal": {
        "label": "Mallory",
        "sub": "vervalst een token",
        "tag": "aanvaller"
      },
      "hdr": {
        "label": "Header",
        "sub": "eyJhbGci…"
      },
      "pay": {
        "label": "Payload",
        "sub": "eyJpc3Mi…"
      },
      "sig": {
        "label": "Handtekening",
        "sub": "SflKxw…"
      }
    },
    "edges": {
      "s-a": "redirect",
      "a-p": "inloggen",
      "p-s": "id_token",
      "j-s": "publieke sleutels",
      "j-g": "verifieer",
      "m-s": "nep"
    },
    "groups": {
      "jwt": "ID token = header . payload . handtekening"
    },
    "steps": [
      {
        "title": "OAuth zegt wat, niet wie",
        "text": [
          "Ana klikt op \"Inloggen met accounts.example\" op shop.example. Kale OAuth zou de shop een token voor een of andere API geven, geen betrouwbaar antwoord op \"wie is dit?\".",
          "<b>OpenID Connect</b> (OIDC) voegt dat antwoord toe: de shop vraagt scope <code>openid</code>."
        ],
        "metrics": [
          {
            "label": "Wachtwoord gezien door shop",
            "value": "nooit"
          }
        ],
        "callout": "scope=openid email · nonce=n-0S6…"
      },
      {
        "title": "Er komt een ID token terug",
        "text": [
          "Ana logt in bij accounts.example. Na dezelfde code-ruil als bij OAuth krijgt de shop een access token plus een <b>ID token</b>.",
          "Het is de verklaring van de provider: wie er net inlogde, wanneer, en voor welke app."
        ],
        "metrics": [
          {
            "label": "Tokens ontvangen",
            "value": "2"
          }
        ]
      },
      {
        "title": "Een JWT: drie delen en twee punten",
        "text": [
          "De ID token is een <b>JWT</b>: header.payload.signature, elk deel base64url-gecodeerd. De header noemt het algoritme, RS256, en de sleutel-ID.",
          "Gecodeerd is niet versleuteld: iedereen met de token kan de payload decoderen en lezen. Zet er nooit geheimen in."
        ],
        "subs": {
          "hdr": "alg RS256 · kid k1"
        },
        "metrics": [
          {
            "label": "Delen",
            "value": "3"
          },
          {
            "label": "Payload versleuteld",
            "value": "nee"
          }
        ],
        "callout": "base64url-decode → gewone JSON"
      },
      {
        "title": "Claims: wie, van wie, voor wie",
        "text": [
          "De payload bevat <b>claims</b>. iss: wie hem uitgaf. sub: Ana's vaste ID bij deze provider (gebruik die, niet haar e-mail). aud: de app waarvoor hij gemaakt is.",
          "exp: wanneer hij verloopt. nonce: de willekeurige waarde die de shop aan het begin stuurde."
        ],
        "subs": {
          "pay": "iss · sub · aud · exp · nonce"
        },
        "metrics": [
          {
            "label": "exp",
            "value": "nu + 3.600 s"
          }
        ],
        "callout": "iss accounts.example · sub 24400320 · aud shop-123"
      },
      {
        "title": "Verifieer de handtekening met de JWKS",
        "text": [
          "De shop haalt de publieke sleutels van de provider op, de <b>JWKS</b>, kiest die met kid k1, en verifieert de RS256-handtekening, zoals in stap 10.",
          "Hij gebruikt het algoritme dat hij verwacht, niet wat de header beweert. Geldig: accounts.example maakte precies deze token."
        ],
        "subs": {
          "sig": "RS256 · geldig"
        },
        "metrics": [
          {
            "label": "Handtekening",
            "value": "geldig"
          },
          {
            "label": "Sleutel",
            "value": "kid k1"
          }
        ]
      },
      {
        "title": "Controleer dan de claims",
        "text": [
          "Een geldige handtekening bewijst alleen wie hem schreef. De shop controleert ook: iss is accounts.example, aud is zijn eigen client-ID, exp ligt in de toekomst.",
          "En nonce klopt met wat hij stuurde, dus een oude token kan niet <b>opnieuw afgespeeld</b> worden. Alles klopt: Ana is ingelogd."
        ],
        "takeaway": "Vertrouw een ID token pas als de handtekening en iss, aud, exp en nonce allemaal kloppen.",
        "subs": {
          "shop": "Ana = sub 24400320"
        },
        "metrics": [
          {
            "label": "iss · aud · exp · nonce",
            "value": "4 / 4"
          }
        ]
      },
      {
        "title": "De klassieke fouten",
        "text": [
          "Mallory stuurt een token met <b>alg: none</b> en een lege handtekening. Een shop die de header vertrouwt, of alleen decodeert, zou haar als iedereen binnenlaten. Deze verwacht RS256 en weigert hem.",
          "Behandel ook nooit een access token als bewijs van wie er inlogde, en sla de aud-check nooit over."
        ],
        "takeaway": "Decoderen is niet verifiëren: controleer eerst de handtekening, met het algoritme dat je verwacht.",
        "subs": {
          "shop": "geweigerd: niet ondertekend"
        },
        "metrics": [
          {
            "label": "Valse logins",
            "value": "0"
          }
        ],
        "callout": "{\"alg\":\"none\"} . {\"sub\":\"24400320\"} . (leeg)"
      }
    ],
    "quiz": [
      {
        "q": "quiz.example gebruikt ook \"Inloggen met accounts.example\". De eigenaar speelt Ana's geldig ondertekende ID token opnieuw af naar shop.example. Welke check stopt dat?",
        "options": [
          "De handtekeningcheck, omdat de token gekopieerd is",
          "De aud-check: de token noemt de client-ID van quiz.example",
          "De exp-check, want een gekopieerde token is altijd verlopen",
          "Geen: een geldig ondertekende token moet geaccepteerd worden"
        ],
        "why": "De handtekening is echt, en de token kan nog vers zijn. aud zegt voor welke app de token is uitgegeven; een token voor een andere app moet geweigerd worden."
      },
      {
        "q": "Een developer base64url-decodeert de ID token en vertrouwt sub zolang exp nog in de toekomst ligt. Wat is er mis?",
        "options": [
          "sub verandert bij elke login, dus het kan Ana niet identificeren",
          "Alleen de provider mag exp controleren, nooit de app zelf",
          "Iedereen kan die payload schrijven; onverifieerd bewijst hij niets",
          "base64url kan JSON niet veilig dragen, dus claims raken kwijt"
        ],
        "why": "Decoderen vraagt geen sleutel, dus iedereen kan een payload bouwen met elke sub en exp. Alleen de handtekening, gecontroleerd met de publieke sleutel van de provider, laat zien dat hij echt van de provider kwam."
      }
    ]
  },
  "video-drm": {
    "title": "Video-DRM: Widevine en versleutelde media",
    "summary": "Ana streamt een film van stream.example: één met AES versleuteld bestand voor iedereen, en een licentie die de sleutel aan de CDM van haar apparaat geeft, nooit aan de webpagina.",
    "nodes": {
      "pack": {
        "label": "Packager",
        "sub": "versleutelt één keer",
        "tag": "stream.example"
      },
      "cdn": {
        "label": "CDN",
        "sub": "film.mp4, versleuteld"
      },
      "player": {
        "label": "Ana's speler",
        "sub": "webapp in de browser",
        "tag": "JavaScript"
      },
      "lic": {
        "label": "Licentieserver",
        "sub": "heeft de content key",
        "tag": "stream.example"
      },
      "cdm": {
        "label": "Widevine CDM",
        "sub": "gesloten module",
        "tag": "in browser / OS"
      },
      "disp": {
        "label": "Scherm",
        "sub": "Ana kijkt"
      },
      "mal": {
        "label": "Mallory",
        "sub": "wil een kopie",
        "tag": "aanvaller"
      }
    },
    "edges": {
      "p-c": "ciphertext",
      "p-l": "sleutel",
      "c-pl": "segmenten",
      "m-d": "frames",
      "d-x": "camera",
      "m-x": "sleutel?"
    },
    "steps": [
      {
        "title": "Eén bestand, één keer versleuteld",
        "text": [
          "stream.example versleutelt de film één keer met AES-128 en een willekeurige content key, met <b>Common Encryption</b> (CENC, ISO/IEC 23001-7): schema <code>cenc</code> is AES-CTR, <code>cbcs</code> is AES-CBC op een patroon van blokken.",
          "Iedereen downloadt dezelfde bytes van het CDN. Het bestand noemt een sleutel-ID, nooit de sleutel."
        ],
        "metrics": [
          {
            "label": "Content key",
            "value": "128 bits"
          },
          {
            "label": "Versleutelde kopieën",
            "value": "1"
          }
        ],
        "callout": "scheme cenc · KID 3f2a…9c (16 B)"
      },
      {
        "title": "Play stuit op een vergrendeld bestand",
        "text": [
          "Ana drukt op play. De speler-app downloadt segmenten van 4 seconden en ziet dat ze versleuteld zijn onder KID 3f2a…9c.",
          "Via de <b>Encrypted Media Extensions</b> (EME) van de browser, een W3C-API, geeft de pagina die sleutel-ID aan een CDM. De pagina zelf ontsleutelt nooit iets."
        ],
        "metrics": [
          {
            "label": "Segment",
            "value": "4 s"
          }
        ],
        "flows": [
          null,
          "KID"
        ]
      },
      {
        "title": "De CDM vraagt een licentie",
        "text": [
          "De <b>CDM</b> (Content Decryption Module), hier Widevine, is een gesloten module die met de browser of het OS meekomt. Hij bouwt een licentieverzoek voor die sleutel-ID.",
          "De app geeft deze ondoorzichtige blob alleen door aan de licentieserver; hij kan hem niet lezen of veranderen."
        ],
        "metrics": [
          {
            "label": "Verzoek leesbaar voor app",
            "value": "nee"
          }
        ],
        "flows": [
          "verzoek",
          "verzoek"
        ]
      },
      {
        "title": "Een licentie, ingepakt voor dit apparaat",
        "text": [
          "De server controleert Ana's abonnement en geeft dan een <b>licentie</b> terug: de content key, zo versleuteld dat alleen haar CDM hem kan uitpakken, plus regels zoals een vervaldatum.",
          "De app geeft hem door met <code>session.update()</code>. Hij had de licentie, maar nooit de bruikbare sleutel."
        ],
        "takeaway": "Versleutel één keer voor iedereen; stuur elk apparaat alleen een licentie die alleen dat apparaat kan openen.",
        "subs": {
          "lic": "abonnement actief",
          "cdm": "heeft de content key"
        },
        "metrics": [
          {
            "label": "Sleutel gezien door app",
            "value": "geen"
          }
        ],
        "flows": [
          "licentie",
          "licentie"
        ]
      },
      {
        "title": "L1: ontsleutelen en decoderen in hardware",
        "text": [
          "Op een Widevine-<b>L1</b>-apparaat gebeuren ontsleutelen en decoderen in een trusted execution environment, en frames gaan direct naar het scherm.",
          "De sleutel en de gedecodeerde frames bereiken nooit de app of het gewone OS. Diensten streamen hier tot 4K."
        ],
        "subs": {
          "cdm": "L1 · in een TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Beveiligingsniveau",
            "value": "L1"
          },
          {
            "label": "Max. kwaliteit",
            "value": "4K"
          }
        ]
      },
      {
        "title": "L3: alleen software, lager plafond",
        "text": [
          "Zonder die hardware, zoals in veel desktopbrowsers, draait de CDM als <b>L3</b>: software in gewoon geheugen, vooral beschermd door obfuscatie.",
          "De sleutel is daar makkelijker uit te graven, dus diensten beperken L3 vaak tot 480p à 720p."
        ],
        "subs": {
          "cdm": "L3 · software",
          "disp": "720p"
        },
        "metrics": [
          {
            "label": "Beveiligingsniveau",
            "value": "L3"
          },
          {
            "label": "Max. kwaliteit",
            "value": "720p"
          }
        ]
      },
      {
        "title": "Eerlijk einde: DRM maakt het duurder",
        "text": [
          "Mallory kan nog steeds een camera op het scherm richten, en L3-sleutels zijn al eerder buitgemaakt. DRM maakt kopiëren niet onmogelijk.",
          "Het <b>verhoogt de kosten</b>: geen bestand kopiëren en plakken, sleutels per apparaat, en de beste kwaliteit alleen op apparaten met hardwarebeveiliging."
        ],
        "takeaway": "DRM = AES + sleutellevering aan vertrouwde code; het vertraagt kopiëren, het stopt het niet.",
        "subs": {
          "cdm": "L1 · in een TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Kopiëren",
            "value": "lastiger, niet onmogelijk"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Een dienst heeft 2 miljoen abonnees. Hoeveel versleutelde kopieën van één film bewaart hij met CENC?",
        "options": [
          "Eén per abonnee, elk onder een eigen sleutel",
          "Eén per apparaattype: tv, telefoon en browser",
          "Eén, gedeeld door iedereen; elk apparaat krijgt een eigen licentie",
          "Geen: het CDN versleutelt elke stream on the fly"
        ],
        "why": "Common Encryption versleutelt het bestand één keer onder een content key. Controle per gebruiker en per apparaat zit in de licentie, die die sleutel inpakt voor één CDM."
      },
      {
        "q": "Een streamingpagina gebruikt EME met Widevine. Waar bestaat de ontsleutelde video op een L1-apparaat?",
        "options": [
          "In de JavaScript van de pagina, die frames aan het video-element doorgeeft",
          "In de vertrouwde omgeving, op weg naar het scherm",
          "Op de licentieserver, die ontsleutelde frames streamt",
          "In de browsercache, ontsleuteld na de eerste keer kijken"
        ],
        "why": "De app geeft alleen ondoorzichtige verzoeken en licenties door. Op L1 ontsleutelt en decodeert de CDM in een TEE, dus noch de sleutel noch de frames bereiken de pagina of het OS."
      }
    ]
  }
});
