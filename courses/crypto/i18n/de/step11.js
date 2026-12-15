// Deutsch: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "certificates": {
    "title": "Zertifikate und die Vertrauenskette",
    "summary": "Ein Browser, der bank.example öffnet, prüft eine Kette signierter Zertifikate bis zu einer Root, der er schon vertraut, und ein gefälschtes Zertifikat bricht die Kette.",
    "nodes": {
      "browser": {
        "label": "Browser",
        "sub": "öffnet bank.example"
      },
      "leaf": {
        "label": "bank.example",
        "sub": "Name + Public Key",
        "tag": "Leaf-Zertifikat"
      },
      "forged": {
        "label": "bank.example",
        "sub": "Key des Angreifers",
        "tag": "Fälschung"
      },
      "inter": {
        "label": "Ausstellende CA",
        "sub": "signiert Site-Zertifikate",
        "tag": "Intermediate"
      },
      "root": {
        "label": "Root-CA",
        "sub": "signiert Intermediates",
        "tag": "Root-Zertifikat"
      },
      "store": {
        "label": "OS-Trust-Store",
        "sub": "~150 eingebaute Roots"
      }
    },
    "edges": {
      "l-b": "vom Server",
      "l-i": "signiert von",
      "i-r": "signiert von",
      "r-s": "gelistet?",
      "f-s": "Aussteller?"
    },
    "steps": [
      {
        "title": "Wessen Public Key ist das?",
        "text": [
          "Du öffnest bank.example, und der Server schickt einen Public Key. Im Café-WLAN könnte ein Angreifer stattdessen seinen eigenen schicken.",
          "Deshalb kommt der Schlüssel in einem <b>Zertifikat</b>: Name, Public Key und Daten, signiert von einer Zertifizierungsstelle (CA)."
        ],
        "flows": [
          "Zert."
        ]
      },
      {
        "title": "Die Signatur darauf prüfen",
        "text": [
          "Das Zertifikat sagt, wer es signiert hat: eine <b>Intermediate-CA</b>. Der Server schickt auch deren Zertifikat mit.",
          "Der Browser prüft die Signatur des Leaf-Zertifikats mit dem Public Key der Intermediate. Sie passt."
        ],
        "flows": [
          "prüfen"
        ]
      },
      {
        "title": "Hoch zu einer Root, der du schon vertraust",
        "text": [
          "Die Intermediate wurde wiederum von einer Root-CA signiert. Der Browser prüft auch diese Signatur.",
          "Das Root-Zertifikat liegt schon im Trust Store des OS, mit dem System installiert, nicht aus dem Netz geholt. Diese Root ist der <b>Vertrauensanker</b>."
        ],
        "metrics": [
          {
            "label": "Kette",
            "value": "3 Zertifikate"
          },
          {
            "label": "Vertraute Roots",
            "value": "~150"
          }
        ],
        "flows": [
          "prüfen",
          "gefunden"
        ]
      },
      {
        "title": "Dann die Details",
        "text": [
          "Eine gültige <b>Vertrauenskette</b> reicht nicht. Der Name muss zu bank.example passen, heute muss innerhalb der Gültigkeit liegen, und das Zertifikat darf nicht widerrufen sein.",
          "Alles passt: Der Browser nutzt diesen Public Key für den Handshake."
        ],
        "takeaway": "Für jedes Zertifikat bürgt das darüber, bis zu einer Root, die du schon hast.",
        "callout": "Name OK · 90 Tage gültig · nicht widerrufen"
      },
      {
        "title": "Ein gefälschtes Zertifikat scheitert",
        "text": [
          "Ein Angreifer erstellt ein Zertifikat für bank.example mit seinem eigenen Schlüssel und signiert es mit seiner eigenen CA.",
          "Dieser Aussteller steht in keinem Trust Store, also erreicht die Kette nie eine <b>vertraute Root</b>. Der Browser stoppt mit einer ganzseitigen Warnung."
        ],
        "subs": {
          "browser": "Verbindung blockiert"
        },
        "metrics": [
          {
            "label": "Kette zur Root",
            "value": "keine"
          }
        ],
        "flows": [
          "falsches Zert.",
          "nicht gefunden"
        ],
        "callout": "Dies ist keine sichere Verbindung"
      }
    ],
    "quiz": [
      {
        "q": "Warum kann der Server das Root-Zertifikat nicht einfach mitschicken, wie die Intermediate?",
        "options": [
          "Es ist zu groß zum Senden",
          "Alles, was der Server schickt, könnte von einem Angreifer kommen; der Anker muss schon auf deinem Gerät sein",
          "Roots sind geheim",
          "Browser unterstützen keine drei Zertifikate"
        ],
        "why": "Vertrauen muss an einer Stelle beginnen, die der Angreifer nicht erreicht. Der Trust Store kommt mit OS oder Browser, also endet die Kette bei einem Schlüssel, den du schon hast."
      },
      {
        "q": "Du öffnest bank.example und bekommst ein gültiges, nicht abgelaufenes Zertifikat für shop.example, das zu einer vertrauten Root führt. Was macht der Browser?",
        "options": [
          "Akzeptiert es: Kette und Signaturen sind gültig",
          "Lehnt es ab: Der Name im Zertifikat muss zur Website passen",
          "Akzeptiert es, wenn beide Sites dieselbe CA nutzen",
          "Fragt die Root-CA online, ob sie dafür bürgt"
        ],
        "why": "Ein echtes Zertifikat für eine andere Website beweist nichts über diese. Der Browser prüft den Namen ebenso wie Signaturen, Daten und Widerruf; scheitert eins davon, bricht die Verbindung ab."
      }
    ]
  },
  "tls13-handshake": {
    "title": "Der TLS-1.3-Handshake",
    "summary": "Ein Browser öffnet shop.example: Key Shares in den ersten zwei Nachrichten, ein Zertifikat und eine Signatur, und der erste Request geht nach einem Round Trip raus.",
    "nodes": {
      "browser": {
        "label": "Browser",
        "sub": "öffnet shop.example"
      },
      "server": {
        "label": "Webserver",
        "sub": "shop.example"
      },
      "keys": {
        "label": "Gleiches Geheimnis",
        "sub": "X25519 → HKDF → Keys",
        "tag": "beide Seiten"
      },
      "cert": {
        "label": "Zertifikat",
        "sub": "shop.example, CA-signiert"
      }
    },
    "edges": {
      "c-s": "ClientHello",
      "s-c": "ServerHello"
    },
    "steps": [
      {
        "title": "ClientHello bringt einen Key Share mit",
        "text": [
          "Der Browser öffnet shop.example, 50\u00a0ms entfernt. Seine erste Nachricht listet die unterstützten Chiffren und enthält schon einen X25519-<b>Key Share</b>: einen 32-Byte-Punkt.",
          "Er tippt darauf, dass der Server X25519 wählt, also braucht es keinen zusätzlichen Round Trip."
        ],
        "metrics": [
          {
            "label": "Round Trip",
            "value": "50\u00a0ms"
          }
        ],
        "flows": [
          "Hello + Share"
        ]
      },
      {
        "title": "ServerHello: Beide teilen jetzt ein Geheimnis",
        "text": [
          "Der Server wählt AES-128-GCM, antwortet mit seinem eigenen Key Share, und beide Seiten berechnen dasselbe ECDHE-Geheimnis.",
          "HKDF macht daraus <b>Handshake-Keys</b>. Alles nach dem ServerHello ist verschlüsselt."
        ],
        "flows": [
          "Share",
          null,
          null
        ]
      },
      {
        "title": "Der Server beweist, wer er ist",
        "text": [
          "Im selben Flug schickt der Server sein Zertifikat und <b>CertificateVerify</b>: eine Signatur über den bisherigen Handshake, erstellt mit dem Private Key des Zertifikats.",
          "Ein Finished-MAC versiegelt das Transkript."
        ],
        "labels": {
          "s-c": "verschlüsselt"
        },
        "flows": [
          "Zert.",
          "Zert. + Sig + Finished"
        ]
      },
      {
        "title": "Ein Round Trip, dann der Request",
        "text": [
          "Der Browser prüft Zertifikatskette und Signatur und schickt dann sein eigenes Finished zusammen mit dem ersten HTTP-Request.",
          "Daten fließen nach nur <b>einem Round Trip</b> (TLS 1.2 brauchte zwei)."
        ],
        "takeaway": "Key Shares reisen in den ersten zwei Nachrichten mit, also kostet der Handshake einen Round Trip.",
        "labels": {
          "c-s": "verschlüsselt"
        },
        "metrics": [
          {
            "label": "TLS 1.3",
            "value": "1 RTT · 50\u00a0ms"
          },
          {
            "label": "TLS 1.2",
            "value": "2 RTT · 100\u00a0ms"
          }
        ],
        "flows": [
          "Finished + GET"
        ]
      },
      {
        "title": "AEAD-Traffic, Keys weggeworfen",
        "text": [
          "Seiten fließen jetzt unter <b>AEAD</b> (AES-GCM oder ChaCha20-Poly1305) mit Traffic-Keys aus demselben Geheimnis.",
          "Die ECDHE-Geheimnisse werden nach dem Handshake gelöscht, also bleiben Aufzeichnungen sicher, selbst wenn der Schlüssel des Servers später leakt."
        ],
        "subs": {
          "keys": "ECDHE-Geheimnisse gelöscht"
        },
        "metrics": [
          {
            "label": "Forward Secrecy",
            "value": "immer"
          }
        ],
        "flows": [
          "Seite",
          "GET"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Warum kann ein TLS-1.3-Client seinen ersten HTTP-Request schon nach einem Round Trip schicken?",
        "options": [
          "Er überspringt die Zertifikatsprüfung",
          "Er schickt seinen Key Share im ClientHello, also gibt es Keys, sobald das ServerHello ankommt",
          "Er nutzt den Private Key des Servers mit",
          "Er schickt den Request unverschlüsselt"
        ],
        "why": "Der Schlüsselaustausch reist auf den Hello-Nachrichten mit. Nach einem Round Trip haben beide Seiten Keys, und der Server hat seine Identität bewiesen."
      },
      {
        "q": "Was beweist CertificateVerify, das das Zertifikat allein nicht beweist?",
        "options": [
          "Dass der CA vertraut wird",
          "Dass der Server jetzt, für diesen Handshake, den Private Key zum Zertifikat hat",
          "Dass die Website nicht bösartig ist"
        ],
        "why": "Ein öffentliches Zertifikat kann jeder kopieren. Nur der echte Server kann das Transkript dieses Handshakes mit dem passenden Private Key signieren."
      }
    ]
  },
  "totp": {
    "title": "Einmalpasswörter (TOTP)",
    "summary": "Eine Authenticator-App und ein Login-Server berechnen aus einem gemeinsamen Secret und der Uhr denselben 6-stelligen Code, ohne miteinander zu reden.",
    "nodes": {
      "phone": {
        "label": "Authenticator",
        "sub": "deine Handy-App"
      },
      "server": {
        "label": "Login-Server",
        "sub": "hat dasselbe Secret"
      },
      "secret": {
        "label": "Gemeinsames Secret",
        "sub": "20 Zufallsbytes"
      },
      "clock": {
        "label": "Uhr",
        "sub": "T = ⌊Unix-Zeit / 30⌋"
      }
    },
    "edges": {
      "qr": "QR-Code, einmal",
      "p-s": "getippter Code",
      "c-p": "T",
      "c-s": "T"
    },
    "steps": [
      {
        "title": "Einmal einrichten: ein Secret teilen",
        "text": [
          "Wenn du 2FA einschaltest, erzeugt der Server ein zufälliges 20-Byte-Secret und zeigt es als QR-Code. Deine App scannt und speichert es.",
          "Jetzt haben beide Seiten dasselbe <b>gemeinsame Secret</b>. Nur dieses eine Mal ist es unterwegs."
        ],
        "metrics": [
          {
            "label": "Secret",
            "value": "20\u00a0B"
          }
        ],
        "flows": [
          "Secret"
        ]
      },
      {
        "title": "Beide lesen die Uhr",
        "text": [
          "Jede Seite teilt die aktuelle Unix-Zeit durch 30 und lässt den Rest weg. Diese Zahl ist der <b>Zeitschritt</b> T.",
          "Bei 1.765.000.000\u00a0s ist T = 58.833.333, auf dem Handy wie auf dem Server."
        ],
        "flows": [
          "T",
          "T"
        ],
        "callout": "T = 58.833.333 (gültig für 30\u00a0s)"
      },
      {
        "title": "HMAC, dann auf 6 Ziffern kürzen",
        "text": [
          "Die App berechnet HMAC-SHA1(secret, T): 20 Bytes. <b>Dynamic Truncation</b> wählt mit dem letzten Byte als Offset 4 dieser Bytes, macht daraus eine Zahl und behält die letzten 6 Ziffern.",
          "Beispielergebnis: 492\u00a0039."
        ],
        "subs": {
          "phone": "zeigt 492\u00a0039"
        },
        "metrics": [
          {
            "label": "Code",
            "value": "492\u00a0039"
          },
          {
            "label": "Ziffern",
            "value": "6"
          }
        ]
      },
      {
        "title": "Der Server prüft selbst",
        "text": [
          "Du tippst 492\u00a0039. Der Server rechnet denselben HMAC mit seiner Kopie des Secrets und seiner eigenen Uhr und bekommt denselben Code: Login OK.",
          "Handy und Server haben nie geredet. Server akzeptieren meist einen Schritt in jede Richtung wegen <b>Uhrabweichung</b>."
        ],
        "takeaway": "Gleiches Secret + gleiche Uhr = gleicher Code, ohne Nachricht dazwischen.",
        "subs": {
          "server": "berechnet 492\u00a0039 · passt"
        },
        "flows": [
          "492\u00a0039"
        ]
      },
      {
        "title": "30 Sekunden später ist der Code tot",
        "text": [
          "T springt auf 58.833.334, und die App zeigt einen neuen Code. Der alte passt nicht mehr, und ein guter Server akzeptiert keinen Code zweimal.",
          "Ein gestohlener Code ist Sekunden wert, nicht Tage. Aber eine falsche Login-Seite kann ihn live weiterreichen: TOTP ist nicht <b>phishing-sicher</b>."
        ],
        "takeaway": "TOTP = HMAC(secret, Zeitfenster), gekürzt auf 6 Ziffern.",
        "subs": {
          "phone": "zeigt 817\u00a0254",
          "server": "alter Code abgelehnt"
        },
        "metrics": [
          {
            "label": "Code-Lebensdauer",
            "value": "30\u00a0s"
          }
        ],
        "flows": [
          "T + 1",
          "alter Code"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Die Uhr deines Handys geht 4 Minuten vor. Was passiert mit deinen TOTP-Codes?",
        "options": [
          "Nichts, die Codes hängen nur vom Secret ab",
          "Sie scheitern: Das Handy ist dem Server 8 Zeitschritte voraus",
          "Sie funktionieren, aber mit 5 Ziffern"
        ],
        "why": "Der Zeitschritt ist Teil der HMAC-Eingabe. Server tolerieren etwa einen Schritt (30\u00a0s) Abweichung, nicht acht."
      },
      {
        "q": "Ein Angreifer kopiert die Datenbank des Servers, inklusive des TOTP-Secrets jedes Nutzers. Was kann er tun?",
        "options": [
          "Nichts: Die Codes ändern sich alle 30\u00a0s",
          "Für jeden Nutzer jederzeit gültige Codes erzeugen",
          "Nur alte Codes lesen"
        ],
        "why": "Secret plus Uhr ist alles, was es braucht. Anders als Passwort-Hashes müssen TOTP-Secrets in einer Form gespeichert sein, die der Server nutzen kann, also brauchen sie starken Schutz."
      }
    ]
  }
});
