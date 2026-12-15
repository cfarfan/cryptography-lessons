// Deutsch: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "passkeys": {
    "title": "Passkeys: Anmelden mit einer Signatur",
    "summary": "Ana meldet sich mit ihrem Handy bei bank.example an: Ein Schlüsselpaar pro Website signiert eine frische, an den Origin gebundene Challenge, also gibt es kein Passwort, das gephisht oder geleakt werden kann.",
    "nodes": {
      "phone": {
        "label": "Anas Handy",
        "sub": "ein Key pro Website",
        "tag": "Authenticator"
      },
      "priv": {
        "label": "Private Key",
        "sub": "sichere Hardware",
        "tag": "bank.example"
      },
      "bio": {
        "label": "Face ID",
        "sub": "auf dem Handy geprüft"
      },
      "browser": {
        "label": "Browser",
        "sub": "sieht den echten Origin"
      },
      "server": {
        "label": "bank.example",
        "sub": "prüft Signaturen",
        "tag": "Relying Party"
      },
      "db": {
        "label": "Nutzerdatenbank",
        "sub": "Public Key + Credential-ID"
      },
      "mal": {
        "label": "bank-example.co",
        "sub": "Mallorys Kopie",
        "tag": "Angreifer"
      },
      "atk": {
        "label": "Angreifer",
        "sub": "hat die geleakte DB",
        "tag": "Angreifer"
      }
    },
    "edges": {
      "s-d": "speichern",
      "bio-p": "entsperren",
      "m-b": "anmelden?"
    },
    "steps": [
      {
        "title": "Registrieren: ein neues Schlüsselpaar für diese Website",
        "text": [
          "Ana legt auf bank.example einen Passkey an. Ihr Handy, der <b>Authenticator</b>, erzeugt nur für diese Website ein brandneues Schlüsselpaar.",
          "Der Private Key bleibt in der sicheren Hardware des Handys. Die Bank, die Relying Party, speichert nur den Public Key und eine Credential-ID."
        ],
        "metrics": [
          {
            "label": "Public Key (P-256)",
            "value": "65\u00a0B"
          },
          {
            "label": "Gespeicherte Passwörter",
            "value": "0"
          }
        ],
        "flows": [
          "Public Key",
          "Public Key",
          null
        ]
      },
      {
        "title": "Die Anmeldung beginnt mit einer frischen Challenge",
        "text": [
          "Am nächsten Morgen meldet sich Ana an. Der Server schickt eine <b>Challenge</b>: 32 Zufallsbytes, nur für diese Anmeldung erzeugt.",
          "Was auch immer darauf antwortet, lässt sich später nicht wiederverwenden, denn die nächste Anmeldung bekommt eine andere Challenge."
        ],
        "metrics": [
          {
            "label": "Challenge",
            "value": "32\u00a0B"
          },
          {
            "label": "Genutzt",
            "value": "einmal"
          }
        ],
        "flows": [
          "Challenge",
          "Challenge"
        ],
        "callout": "Challenge: 7f3c 09e1 … a91e (32\u00a0B)"
      },
      {
        "title": "Face ID entsperrt den Schlüssel, auf dem Handy",
        "text": [
          "Das Handy bittet Ana, es anzusehen. Diese <b>Nutzerverifizierung</b> (Face ID, Fingerabdruck oder Geräte-PIN) entsperrt den Private Key lokal.",
          "Der Gesichtsscan verlässt das Handy nie. Die Bank erfährt nur, dass die Verifizierung stattfand, nicht wie Anas Gesicht aussieht."
        ],
        "metrics": [
          {
            "label": "Biometrie an die Bank",
            "value": "keine"
          }
        ]
      },
      {
        "title": "Challenge und Origin signieren",
        "text": [
          "Der Browser fügt den <b>Origin</b> hinzu, den er wirklich geladen hat, https://bank.example. Das Handy signiert die Challenge zusammen damit, meist mit ES256 (ECDSA P-256); Ed25519 ist auch erlaubt.",
          "Der Server prüft die Signatur mit dem gespeicherten Public Key. Sie stimmt: Ana ist drin."
        ],
        "takeaway": "Anmelden = eine frische Challenge signieren, gebunden an den Origin der Website.",
        "subs": {
          "server": "Ana angemeldet"
        },
        "labels": {
          "s-d": "Key nachschlagen"
        },
        "metrics": [
          {
            "label": "Signatur (ES256)",
            "value": "≈ 70\u00a0B"
          },
          {
            "label": "Anmeldung",
            "value": "OK"
          }
        ],
        "flows": [
          "Signatur",
          "Signatur"
        ],
        "callout": "signiert: Challenge + Origin bank.example"
      },
      {
        "title": "Phishing: nichts zu tippen, nichts zu stehlen",
        "text": [
          "Mallory lockt Ana auf bank-example.co, eine perfekte Kopie. Der Browser meldet diesen echten Origin, und das Handy hat dafür keinen Passkey, also wird keiner angeboten.",
          "Selbst eine weitergereichte Signatur würde den falschen Origin nennen, also würde die Bank sie ablehnen. Passkeys sind <b>phishing-resistent</b>."
        ],
        "subs": {
          "phone": "kein Key für diese Site"
        },
        "metrics": [
          {
            "label": "Keys für bank-example.co",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "Origin: bank-example.co"
        ]
      },
      {
        "title": "Ein Leak verrät nichts Brauchbares",
        "text": [
          "Monate später leakt die Tabelle der Bank. Der Angreifer bekommt Public Keys und Credential-IDs: keine <b>Passwort-Hashes</b> zum Knacken, nichts, womit er sich anmelden kann.",
          "Synchronisierte Passkeys (im Schlüsselbund der Plattform) sind Ende-zu-Ende-verschlüsselte Kopien derselben Private Keys; die Bank sieht sie nie."
        ],
        "takeaway": "Ein Passkey ersetzt ein gemeinsames Geheimnis durch ein Schlüsselpaar pro Website: Der Server hat nichts, was sich zu stehlen lohnt.",
        "subs": {
          "phone": "ein Key pro Website"
        },
        "metrics": [
          {
            "label": "Hashes zum Knacken",
            "value": "0"
          },
          {
            "label": "Mögliche Logins",
            "value": "0"
          }
        ],
        "flows": [
          "Public Keys"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana öffnet eine perfekte Kopie ihrer Bank unter bank-examp1e.com und tippt auf „Mit Passkey anmelden“. Warum kommt der Angreifer nicht in ihr Konto?",
        "options": [
          "Face ID erkennt, dass die Seite gefälscht ist",
          "Die Challenge ist verschlüsselt, also kann die Kopie sie nicht lesen",
          "Der Browser meldet den falschen Origin, also wird ihr Bank-Passkey nicht genutzt",
          "Die Kopie kann das Zertifikat der Bank nicht laden"
        ],
        "why": "Ein Passkey ist an die Website gebunden, die ihn registriert hat, und den Origin meldet der Browser, nicht die Seite. Eine Signatur für einen Origin ist auf einem anderen nutzlos."
      },
      {
        "q": "Einem Shop, der nur Passkeys nutzt, wird die Nutzertabelle gestohlen. Was bekommt der Dieb?",
        "options": [
          "Public Keys und Credential-IDs, mit denen man sich nicht anmelden kann",
          "Passwort-Hashes, die eine GPU offline knacken kann",
          "Private Keys, verschlüsselt mit der PIN jedes Nutzers",
          "Face-ID-Daten, die auf anderen Handys funktionieren"
        ],
        "why": "Der Server speichert nur Public Keys. Anmelden braucht den Private Key, und der hat die Geräte der Nutzer nie verlassen."
      }
    ]
  },
  "oauth-pkce": {
    "title": "OAuth: ein Schlüssel, nicht dein Passwort",
    "summary": "Eine Fotodruck-App bekommt ein begrenztes, kurzlebiges Token, um Anas Fotos zu lesen, ohne je ihr Passwort zu sehen, und PKCE macht einen gestohlenen Einmalcode wertlos.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "in ihrem Browser"
      },
      "as": {
        "label": "photos.example",
        "sub": "Anmeldung + Zustimmung",
        "tag": "Authorization Server"
      },
      "app": {
        "label": "prints.example",
        "sub": "will Anas Fotos",
        "tag": "Client"
      },
      "api": {
        "label": "Photos-API",
        "sub": "Anas 2.400 Fotos",
        "tag": "Resource Server"
      },
      "mal": {
        "label": "Mallory",
        "sub": "Fake-App auf dem Handy",
        "tag": "Angreifer"
      },
      "ver": {
        "label": "code_verifier",
        "sub": "64 Zufallszeichen",
        "tag": "bleibt in der App"
      }
    },
    "edges": {
      "p-a": "Redirect",
      "a-s": "autorisieren?",
      "s-a": "Redirect",
      "a-p": "Code",
      "p-s": "Code",
      "s-p": "Token",
      "p-r": "Bearer-Token",
      "r-p": "Fotos",
      "a-m": "gestohlener Code",
      "m-s": "einlösen"
    },
    "steps": [
      {
        "title": "Gib dein Passwort nicht her",
        "text": [
          "prints.example will Anas Fotos von photos.example drucken. Ihr Foto-Passwort in die Druck-App zu tippen gäbe ihr vollen Zugriff, für immer.",
          "Mit OAuth schickt die App, der <b>Client</b>, Anas Browser stattdessen zum Authorization Server von photos.example."
        ],
        "metrics": [
          {
            "label": "Passwort für App sichtbar",
            "value": "nie"
          }
        ],
        "callout": "client_id=prints · scope=photos.read"
      },
      {
        "title": "Ana meldet sich an und erlaubt einen Scope",
        "text": [
          "Ana meldet sich auf der eigenen Seite von photos.example an, also sieht die Druck-App nichts. Dann erlaubt sie einen <b>Scope</b>: <code>photos.read</code>.",
          "Mehr bekommt die App nicht: Fotos lesen, nicht löschen, nicht ihr Konto ändern."
        ],
        "subs": {
          "as": "Ana erlaubte photos.read"
        },
        "metrics": [
          {
            "label": "Scope",
            "value": "photos.read"
          }
        ],
        "flows": [
          "Erlauben"
        ],
        "callout": "prints.example will deine Fotos sehen. [Erlauben]"
      },
      {
        "title": "Zurück mit einem Einmalcode",
        "text": [
          "photos.example leitet den Browser mit einem <b>Authorization Code</b> in der URL zurück zu prints.example.",
          "Der Code ist noch kein Zugriff. Er funktioniert einmal und läuft binnen Minuten ab, weil URLs im Verlauf und in Logs landen."
        ],
        "metrics": [
          {
            "label": "Code-Nutzungen",
            "value": "1"
          },
          {
            "label": "Code-Lebensdauer",
            "value": "≤ 10 Min."
          }
        ],
        "callout": "prints.example/cb?code=Q7xK…"
      },
      {
        "title": "Den Code gegen ein Access Token tauschen",
        "text": [
          "Die App schickt den Code per TLS direkt an den Authorization Server und bekommt ein <b>Access Token</b>: gültig für 3.600\u00a0s, nur für <code>photos.read</code>.",
          "Damit ruft sie die Photos-API auf, den Resource Server. Ana kann es jederzeit widerrufen, ohne ihr Passwort zu ändern."
        ],
        "takeaway": "Ein Access Token ist ein begrenzter, ablaufender Schlüssel, nicht das Passwort des Nutzers.",
        "subs": {
          "app": "darf Fotos lesen, 1\u00a0h"
        },
        "labels": {
          "s-p": "Access Token"
        },
        "metrics": [
          {
            "label": "Token läuft ab",
            "value": "3.600\u00a0s"
          },
          {
            "label": "Darf Fotos löschen",
            "value": "nein"
          }
        ]
      },
      {
        "title": "Die Falle: Mallory schnappt sich den Code",
        "text": [
          "Auf einem Handy kann die Druck-App kein Client Secret verstecken: Jeder kann sie entpacken. Mallorys Fake-App registriert denselben Callback und bekommt den Redirect.",
          "Mit <b>Code Interception</b> löst sie den Code zuerst ein und zieht mit einem Token ab."
        ],
        "subs": {
          "as": "Code sieht gültig aus"
        },
        "metrics": [
          {
            "label": "Tokens für Mallory",
            "value": "1"
          }
        ]
      },
      {
        "title": "PKCE: zuerst auf ein Geheimnis festlegen",
        "text": [
          "Lösung: Vor dem Redirect erzeugt die App einen zufälligen <b>code_verifier</b> und behält ihn. Sie schickt nur <code>code_challenge = BASE64URL(SHA-256(verifier))</code>, Methode S256.",
          "Die Challenge reist mit dem Request; der Server speichert sie neben dem Code."
        ],
        "subs": {
          "as": "speichert die Challenge"
        },
        "labels": {
          "p-a": "+ code_challenge",
          "a-s": "+ code_challenge"
        },
        "metrics": [
          {
            "label": "Verifier gesendet",
            "value": "noch nicht"
          }
        ],
        "callout": "gespeichert: Challenge E9Mel… (S256)"
      },
      {
        "title": "Nur die echte App kann einlösen",
        "text": [
          "Beim Tausch schickt die App den Code plus den Verifier. Der Server hasht den Verifier und vergleicht mit der gespeicherten Challenge: passt, Token ausgestellt.",
          "Mallory hat den Code, aber nicht den Verifier, und SHA-256 lässt sich nicht rückwärts rechnen: <b>invalid_grant</b>."
        ],
        "takeaway": "PKCE: Wer den Flow gestartet hat, hat den Verifier, also ist ein gestohlener Code nutzlos.",
        "subs": {
          "as": "Hash passt zur Challenge"
        },
        "labels": {
          "m-s": "nur Code",
          "p-s": "Code + Verifier"
        },
        "metrics": [
          {
            "label": "Tokens für Mallory",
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
        "q": "Du lässt eine TV-App deine Fotos lesen (Scope photos.read). Monate später leakt ihr Access Token. Was kann der Dieb tun?",
        "options": [
          "Deine Fotos lesen, bis das Token abläuft oder du es widerrufst",
          "Sich mit deinem Passwort bei photos.example anmelden",
          "Deine Fotos löschen, da das Token an dein Konto gebunden ist",
          "Nichts, denn Tokens sind für genau diesen einen TV verschlüsselt"
        ],
        "why": "Ein Access Token trägt nur den erlaubten Scope und ein Ablaufdatum. Das Passwort hat photos.example nie verlassen, und jeder, der ein Bearer-Token hat, kann es nutzen, also zählen kurze Laufzeiten."
      },
      {
        "q": "Eine Handy-App nutzt PKCE mit S256. Eine bösartige App fängt den Redirect ab und bekommt den Authorization Code. Warum bekommt sie kein Token?",
        "options": [
          "Der Code ist mit dem Public Key der echten App verschlüsselt",
          "Sie kann den Verifier nicht schicken, dessen SHA-256 zur Challenge passt",
          "Der Code läuft ab, bevor eine zweite App ihn nutzen kann",
          "Der Server akzeptiert nur Codes von derselben IP-Adresse"
        ],
        "why": "Der Server hat die Challenge gespeichert, einen Hash des Verifiers. Um den Code einzulösen, braucht man den Verifier selbst, und den hatte nur die App, die den Flow gestartet hat."
      }
    ]
  },
  "oidc-id-token": {
    "title": "OpenID Connect: das ID Token",
    "summary": "Ana nutzt „Mit accounts.example anmelden“ auf shop.example: Der Shop bekommt ein signiertes JWT, das sagt, wer sie ist, und vertraut ihm erst nach Prüfung von Signatur und Claims.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "in ihrem Browser"
      },
      "prov": {
        "label": "accounts.example",
        "sub": "signiert ID Tokens",
        "tag": "OpenID Provider"
      },
      "jwks": {
        "label": "JWKS",
        "sub": "Public Keys, nach kid"
      },
      "shop": {
        "label": "shop.example",
        "sub": "wer ist das?",
        "tag": "Client"
      },
      "mal": {
        "label": "Mallory",
        "sub": "fälscht ein Token",
        "tag": "Angreifer"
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
        "label": "Signatur",
        "sub": "SflKxw…"
      }
    },
    "edges": {
      "s-a": "Redirect",
      "a-p": "anmelden",
      "p-s": "id_token",
      "j-s": "Public Keys",
      "j-g": "prüfen",
      "m-s": "Fälschung"
    },
    "groups": {
      "jwt": "ID Token = Header . Payload . Signatur"
    },
    "steps": [
      {
        "title": "OAuth sagt was, nicht wer",
        "text": [
          "Ana klickt auf shop.example auf „Mit accounts.example anmelden“. Reines OAuth gäbe dem Shop ein Token für irgendeine API, keine verlässliche Antwort auf „Wer ist das?“.",
          "<b>OpenID Connect</b> (OIDC) liefert diese Antwort: Der Shop fragt nach dem Scope <code>openid</code>."
        ],
        "metrics": [
          {
            "label": "Passwort für Shop sichtbar",
            "value": "nie"
          }
        ],
        "callout": "scope=openid email · nonce=n-0S6…"
      },
      {
        "title": "Zurück kommt ein ID Token",
        "text": [
          "Ana meldet sich bei accounts.example an. Nach demselben Code-Tausch wie bei OAuth bekommt der Shop ein Access Token plus ein <b>ID Token</b>.",
          "Es ist die Aussage des Providers: wer sich gerade angemeldet hat, wann und für welche App."
        ],
        "metrics": [
          {
            "label": "Erhaltene Tokens",
            "value": "2"
          }
        ]
      },
      {
        "title": "Ein JWT: drei Teile und zwei Punkte",
        "text": [
          "Das ID Token ist ein <b>JWT</b>: header.payload.signature, jeder Teil base64url-codiert. Der Header nennt den Algorithmus, RS256, und die Key-ID.",
          "Codiert ist nicht verschlüsselt: Jeder mit dem Token kann die Payload decodieren und lesen. Pack nie Geheimnisse hinein."
        ],
        "subs": {
          "hdr": "alg RS256 · kid k1"
        },
        "metrics": [
          {
            "label": "Teile",
            "value": "3"
          },
          {
            "label": "Payload verschlüsselt",
            "value": "nein"
          }
        ],
        "callout": "base64url-decodieren → einfaches JSON"
      },
      {
        "title": "Claims: wer, von wem, für wen",
        "text": [
          "Die Payload enthält <b>Claims</b>. iss: wer es ausgestellt hat. sub: Anas feste ID bei diesem Provider (nimm die, nicht ihre E-Mail). aud: die App, für die es erstellt wurde.",
          "exp: wann es abläuft. nonce: der Zufallswert, den der Shop am Anfang geschickt hat."
        ],
        "subs": {
          "pay": "iss · sub · aud · exp · nonce"
        },
        "metrics": [
          {
            "label": "exp",
            "value": "jetzt + 3.600\u00a0s"
          }
        ],
        "callout": "iss accounts.example · sub 24400320 · aud shop-123"
      },
      {
        "title": "Die Signatur mit dem JWKS prüfen",
        "text": [
          "Der Shop holt die Public Keys des Providers, das <b>JWKS</b>, wählt den mit kid k1 und prüft die RS256-Signatur, wie in Schritt 10.",
          "Er nutzt den Algorithmus, den er erwartet, nicht den, den der Header behauptet. Gültig: accounts.example hat genau dieses Token erstellt."
        ],
        "subs": {
          "sig": "RS256 · gültig"
        },
        "metrics": [
          {
            "label": "Signatur",
            "value": "gültig"
          },
          {
            "label": "Key",
            "value": "kid k1"
          }
        ]
      },
      {
        "title": "Dann die Claims prüfen",
        "text": [
          "Eine gültige Signatur beweist nur, wer es geschrieben hat. Der Shop prüft auch: iss ist accounts.example, aud ist seine eigene Client-ID, exp liegt in der Zukunft.",
          "Und nonce passt zu dem, was er geschickt hat, also lässt sich kein altes Token <b>wiederverwenden</b>. Alles passt: Ana ist angemeldet."
        ],
        "takeaway": "Vertrau einem ID Token erst, wenn Signatur sowie iss, aud, exp und nonce alle stimmen.",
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
        "title": "Die klassischen Fehler",
        "text": [
          "Mallory schickt ein Token mit <b>alg: none</b> und leerer Signatur. Ein Shop, der dem Header vertraut oder nur decodiert, würde sie als beliebigen Nutzer reinlassen. Dieser erwartet RS256 und lehnt ab.",
          "Behandle außerdem nie ein Access Token als Beweis, wer sich angemeldet hat, und lass nie die aud-Prüfung weg."
        ],
        "takeaway": "Decodieren ist nicht prüfen: Prüf zuerst die Signatur, mit dem Algorithmus, den du erwartest.",
        "subs": {
          "shop": "abgelehnt: unsigniert"
        },
        "metrics": [
          {
            "label": "Gefälschte Logins",
            "value": "0"
          }
        ],
        "callout": "{\"alg\":\"none\"} . {\"sub\":\"24400320\"} . (leer)"
      }
    ],
    "quiz": [
      {
        "q": "quiz.example nutzt auch „Mit accounts.example anmelden“. Sein Betreiber spielt Anas gültig signiertes ID Token bei shop.example ein. Welche Prüfung stoppt das?",
        "options": [
          "Die Signaturprüfung, weil das Token kopiert wurde",
          "Die aud-Prüfung: Das Token nennt die Client-ID von quiz.example",
          "Die exp-Prüfung, da ein kopiertes Token immer abgelaufen ist",
          "Keine: Ein gültig signiertes Token muss akzeptiert werden"
        ],
        "why": "Die Signatur ist echt, und das Token kann noch frisch sein. aud sagt, für welche App das Token ausgestellt wurde; ein Token für eine andere App muss abgelehnt werden."
      },
      {
        "q": "Ein Entwickler decodiert das ID Token per base64url und vertraut sub, solange exp in der Zukunft liegt. Was ist falsch?",
        "options": [
          "sub ändert sich bei jeder Anmeldung, also identifiziert es Ana nicht",
          "Nur der Provider darf exp prüfen, nie die App selbst",
          "Diese Payload kann jeder schreiben; ungeprüft beweist sie nichts",
          "base64url kann JSON nicht sicher transportieren, also gehen Claims verloren"
        ],
        "why": "Decodieren braucht keinen Schlüssel, also kann jeder eine Payload mit beliebigem sub und exp bauen. Nur die Signatur, geprüft mit dem Public Key des Providers, zeigt, dass sie wirklich vom Provider kommt."
      }
    ]
  },
  "video-drm": {
    "title": "Video-DRM: Widevine und verschlüsselte Medien",
    "summary": "Ana streamt einen Film von stream.example: eine AES-verschlüsselte Datei für alle und eine Lizenz, die den Schlüssel an das CDM ihres Geräts gibt, nie an die Webseite.",
    "nodes": {
      "pack": {
        "label": "Packager",
        "sub": "verschlüsselt einmal",
        "tag": "stream.example"
      },
      "cdn": {
        "label": "CDN",
        "sub": "film.mp4, verschlüsselt"
      },
      "player": {
        "label": "Anas Player",
        "sub": "Web-App im Browser",
        "tag": "JavaScript"
      },
      "lic": {
        "label": "Lizenzserver",
        "sub": "hat den Content Key",
        "tag": "stream.example"
      },
      "cdm": {
        "label": "Widevine-CDM",
        "sub": "geschlossenes Modul",
        "tag": "in Browser / OS"
      },
      "disp": {
        "label": "Bildschirm",
        "sub": "Ana schaut"
      },
      "mal": {
        "label": "Mallory",
        "sub": "will eine Kopie",
        "tag": "Angreifer"
      }
    },
    "edges": {
      "p-c": "Ciphertext",
      "p-l": "Key",
      "c-pl": "Segmente",
      "m-d": "Frames",
      "d-x": "Kamera",
      "m-x": "Key?"
    },
    "steps": [
      {
        "title": "Eine Datei, einmal verschlüsselt",
        "text": [
          "stream.example verschlüsselt den Film einmal mit AES-128 und einem zufälligen Content Key, per <b>Common Encryption</b> (CENC, ISO/IEC 23001-7): Schema <code>cenc</code> ist AES-CTR, <code>cbcs</code> ist AES-CBC auf einem Muster von Blöcken.",
          "Alle laden dieselben Bytes vom CDN. Die Datei nennt eine Key-ID, nie den Schlüssel."
        ],
        "metrics": [
          {
            "label": "Content Key",
            "value": "128 Bit"
          },
          {
            "label": "Verschl. Kopien",
            "value": "1"
          }
        ],
        "callout": "Schema cenc · KID 3f2a…9c (16\u00a0B)"
      },
      {
        "title": "Play trifft auf eine verschlossene Datei",
        "text": [
          "Ana drückt auf Play. Die Player-App lädt 4-Sekunden-Segmente und sieht, dass sie unter KID 3f2a…9c verschlüsselt sind.",
          "Über die <b>Encrypted Media Extensions</b> (EME) des Browsers, eine W3C-API, gibt die Seite diese Key-ID an ein CDM weiter. Die Seite selbst entschlüsselt nie etwas."
        ],
        "metrics": [
          {
            "label": "Segment",
            "value": "4\u00a0s"
          }
        ],
        "flows": [
          null,
          "KID"
        ]
      },
      {
        "title": "Das CDM fragt nach einer Lizenz",
        "text": [
          "Das <b>CDM</b> (Content Decryption Module), hier Widevine, ist ein geschlossenes Modul, das mit Browser oder OS kommt. Es baut einen Lizenz-Request für diese Key-ID.",
          "Die App reicht diesen undurchsichtigen Blob nur an den Lizenzserver weiter; sie kann ihn weder lesen noch ändern."
        ],
        "metrics": [
          {
            "label": "Request für App lesbar",
            "value": "nein"
          }
        ],
        "flows": [
          "Request",
          "Request"
        ]
      },
      {
        "title": "Eine Lizenz, verpackt für dieses Gerät",
        "text": [
          "Der Server prüft Anas Abo und liefert dann eine <b>Lizenz</b>: den Content Key, so verschlüsselt, dass nur ihr CDM ihn auspacken kann, plus Regeln wie ein Ablaufdatum.",
          "Die App reicht sie mit <code>session.update()</code> hinein. Sie hielt die Lizenz, aber nie den nutzbaren Schlüssel."
        ],
        "takeaway": "Einmal für alle verschlüsseln; jedem Gerät nur eine Lizenz schicken, die nur es öffnen kann.",
        "subs": {
          "lic": "Abo aktiv",
          "cdm": "hat den Content Key"
        },
        "metrics": [
          {
            "label": "Key für App sichtbar",
            "value": "keiner"
          }
        ],
        "flows": [
          "Lizenz",
          "Lizenz"
        ]
      },
      {
        "title": "L1: Entschlüsseln und Decodieren in Hardware",
        "text": [
          "Auf einem Widevine-<b>L1</b>-Gerät passieren Entschlüsseln und Decodieren in einer Trusted Execution Environment, und die Frames gehen direkt auf den Bildschirm.",
          "Schlüssel und decodierte Frames erreichen nie die App oder das normale OS. Dienste streamen hier bis 4K."
        ],
        "subs": {
          "cdm": "L1 · in einer TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Sicherheitsstufe",
            "value": "L1"
          },
          {
            "label": "Max. Qualität",
            "value": "4K"
          }
        ]
      },
      {
        "title": "L3: nur Software, niedrigere Grenze",
        "text": [
          "Ohne diese Hardware, wie in vielen Desktop-Browsern, läuft das CDM als <b>L3</b>: Software im normalen Speicher, hauptsächlich durch Verschleierung geschützt.",
          "Sein Schlüssel ist leichter herauszuholen, also begrenzen Dienste L3 oft auf 480p bis 720p."
        ],
        "subs": {
          "cdm": "L3 · Software",
          "disp": "720p"
        },
        "metrics": [
          {
            "label": "Sicherheitsstufe",
            "value": "L3"
          },
          {
            "label": "Max. Qualität",
            "value": "720p"
          }
        ]
      },
      {
        "title": "Ehrliches Ende: DRM erhöht die Kosten",
        "text": [
          "Mallory kann immer noch eine Kamera auf den Bildschirm richten, und L3-Schlüssel wurden schon extrahiert. DRM macht Kopieren nicht unmöglich.",
          "Es <b>erhöht die Kosten</b>: kein Copy-and-paste der Datei, Schlüssel pro Gerät und die beste Qualität nur auf hardwaregeschützten Geräten."
        ],
        "takeaway": "DRM = AES + Schlüsselübergabe an vertrauenswürdigen Code; es bremst Kopieren, stoppt es aber nicht.",
        "subs": {
          "cdm": "L1 · in einer TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Kopieren",
            "value": "schwerer, nicht unmöglich"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Dienst hat 2 Millionen Abonnenten. Wie viele verschlüsselte Kopien eines Films speichert er mit CENC?",
        "options": [
          "Eine pro Abonnent, jede unter eigenem Schlüssel",
          "Eine pro Gerätetyp: TV, Handy und Browser",
          "Eine, von allen geteilt; jedes Gerät bekommt seine eigene Lizenz",
          "Keine: Das CDN verschlüsselt jeden Stream live"
        ],
        "why": "Common Encryption verschlüsselt die Datei einmal unter einem Content Key. Die Kontrolle pro Nutzer und Gerät steckt in der Lizenz, die diesen Schlüssel für ein CDM verpackt."
      },
      {
        "q": "Eine Streaming-Webseite nutzt EME mit Widevine. Wo existiert das entschlüsselte Video auf einem L1-Gerät?",
        "options": [
          "Im JavaScript der Seite, das die Frames an das video-Element gibt",
          "In der vertrauenswürdigen Umgebung, auf dem Weg zum Bildschirm",
          "Auf dem Lizenzserver, der entschlüsselte Frames streamt",
          "Im Browser-Cache, nach dem ersten Ansehen entschlüsselt"
        ],
        "why": "Die App reicht nur undurchsichtige Requests und Lizenzen weiter. Bei L1 entschlüsselt und decodiert das CDM in einer TEE, also erreichen weder Schlüssel noch Frames die Seite oder das OS."
      }
    ]
  }
});
