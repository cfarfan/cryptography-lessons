// Deutsch: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "sign-verify": {
    "title": "Signieren mit privat, prüfen mit öffentlich",
    "summary": "Ein Hersteller signiert ein Software-Update; jeder Laptop prüft es mit dem Public Key des Herstellers, also fliegt ein Mirror auf, der ein Byte ändert.",
    "nodes": {
      "upd": {
        "label": "Update 2.4",
        "sub": "app-2.4.pkg · 80\u00a0MB"
      },
      "hash": {
        "label": "SHA-256",
        "sub": "32-Byte-Digest",
        "tag": "Hash"
      },
      "sign": {
        "label": "Signieren",
        "sub": "Private Key Hersteller",
        "tag": "Hersteller"
      },
      "mirror": {
        "label": "Download-Mirror",
        "sub": "von Dritten betrieben",
        "tag": "Mirror"
      },
      "laptop": {
        "label": "Laptop",
        "sub": "hat Public Key Herst."
      },
      "verify": {
        "label": "Prüfen",
        "sub": "Datei hashen, Sig prüfen",
        "tag": "Updater"
      }
    },
    "edges": {
      "u-m": "Datei",
      "s-m": "Signatur",
      "m-l": "Datei + Sig"
    },
    "steps": [
      {
        "title": "Updates reisen über Fremde",
        "text": [
          "Ein Hersteller liefert ein 80-MB-Update aus. Es erreicht Millionen Laptops über Download-Mirrors, die der Hersteller nicht betreibt.",
          "Jeder Laptop darf es nur installieren, wenn es <b>genau</b> das ist, was der Hersteller gebaut hat."
        ],
        "metrics": [
          {
            "label": "Update",
            "value": "80\u00a0MB"
          }
        ],
        "flows": [
          "Datei",
          "Datei"
        ]
      },
      {
        "title": "Zuerst die Datei hashen",
        "text": [
          "80\u00a0MB direkt zu signieren wäre langsam, also hasht der Hersteller sie zuerst mit SHA-256.",
          "Der 32-Byte-<b>Digest</b> steht für die ganze Datei: Ändere ein Byte, und der Digest ändert sich komplett."
        ],
        "metrics": [
          {
            "label": "Digest",
            "value": "32\u00a0B"
          }
        ],
        "flows": [
          "80\u00a0MB"
        ]
      },
      {
        "title": "Den Digest mit dem Private Key signieren",
        "text": [
          "Der Hersteller signiert den Digest mit seinem Private Key. Das Ergebnis ist eine <b>Signatur</b>: 64 Bytes mit Ed25519 oder ECDSA P-256.",
          "Nur der Private Key kann sie erzeugen. Die Signatur wird neben der Datei ausgeliefert."
        ],
        "metrics": [
          {
            "label": "Signatur",
            "value": "64\u00a0B"
          }
        ],
        "flows": [
          "Digest",
          "Sig"
        ]
      },
      {
        "title": "Jeder mit dem Public Key kann prüfen",
        "text": [
          "Im Laptop ist der Public Key des Herstellers fest eingebaut. Er hasht die empfangene Datei und prüft die Signatur gegen diesen Digest.",
          "Sie passen, also ist das Update <b>authentisch</b> und wird installiert."
        ],
        "takeaway": "Private Key signiert, Public Key prüft. Jeder kann prüfen; nur einer kann signieren.",
        "flows": [
          "Datei + Sig",
          "gültig"
        ]
      },
      {
        "title": "Ein geändertes Byte, und die Prüfung scheitert",
        "text": [
          "Ein gehackter Mirror schmuggelt Malware hinein und ändert die Datei. Der Digest des Laptops passt nicht mehr zum signierten, also scheitert die Prüfung, und das Update wird <b>abgelehnt</b>.",
          "Der Angreifer kann die neue Datei nicht signieren: Dafür bräuchte er den Private Key des Herstellers."
        ],
        "takeaway": "Eine Signatur bindet die exakten Bytes an den Schlüsselinhaber. Jede Änderung bricht sie.",
        "subs": {
          "mirror": "gehackt · 1 Byte anders",
          "verify": "ungültig · abgelehnt"
        },
        "metrics": [
          {
            "label": "Geänderte Bytes",
            "value": "1"
          },
          {
            "label": "Installiert",
            "value": "nein"
          }
        ],
        "flows": [
          "manipuliert",
          "ungültig"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Angreiferin auf dem Mirror tauscht Update und Signatur aus und signiert die Fälschung mit ihrem eigenen Private Key. Was macht der Laptop?",
        "options": [
          "Installiert es: Datei und Signatur passen zusammen",
          "Lehnt es ab: Die Signatur lässt sich mit dem eingebauten Public Key des Herstellers nicht verifizieren",
          "Installiert es, wenn der SHA-256-Hash im Download passt",
          "Fragt den Mirror, welcher Key signiert hat"
        ],
        "why": "Eine Signatur zählt nur, wenn sie sich mit einem Schlüssel verifizieren lässt, dem du schon vertraust. Der Laptop prüft gegen den Public Key des Herstellers, nicht gegen irgendeinen, der mit dem Download kommt."
      },
      {
        "q": "Ein Mirror veröffentlicht das Update des Herstellers mit passendem SHA-256-Hash daneben, aber ohne Signatur. Warum ist das schwächer?",
        "options": [
          "SHA-256 ist gebrochen",
          "Wer die Datei ändert, kann auch den veröffentlichten Hash ändern",
          "Hashes sind zu lang zum Vergleichen"
        ],
        "why": "Hinter einem bloßen Hash steht kein Schlüssel. Eine Signatur lässt sich nur mit dem Private Key erzeugen, also kann ein Angreifer sie nicht nachbauen."
      }
    ]
  },
  "ecdsa-nonce": {
    "title": "ECDSA-Nonce-Wiederverwendung verrät den Private Key",
    "summary": "Der Signaturserver eines Konsolenherstellers nutzte für jede Signatur dieselbe geheime Nonce; zwei Signaturen reichten, um den Private Key auszurechnen.",
    "nodes": {
      "signer": {
        "label": "Signaturserver",
        "sub": "Key d · Nonce k",
        "tag": "Konsolenhersteller"
      },
      "sig1": {
        "label": "Signatur 1",
        "sub": "Spiel A · (r, s₁)"
      },
      "sig2": {
        "label": "Signatur 2",
        "sub": "Spiel B · (r, s₂)"
      },
      "eve": {
        "label": "Angreifer",
        "sub": "sammelt öffentl. Sigs",
        "tag": "Angreifer"
      },
      "kn": {
        "label": "Nonce k",
        "sub": "Spiel: k = 17",
        "tag": "gewonnen"
      },
      "dn": {
        "label": "Private Key d",
        "sub": "Spiel: d = 42",
        "tag": "gewonnen"
      }
    },
    "edges": {
      "e-k": "subtrahieren",
      "k-d": "auflösen"
    },
    "steps": [
      {
        "title": "Jede ECDSA-Signatur braucht ein frisches Geheimnis",
        "text": [
          "Eine ECDSA-Signatur sind zwei Zahlen (r, s). r kommt aus dem Punkt k·G; s mischt k, den Hash h der Nachricht und den Private Key d: s = (h + r·d) / k.",
          "k ist die <b>Nonce</b>. Sie muss zufällig und geheim sein und darf nie zweimal genutzt werden."
        ],
        "metrics": [
          {
            "label": "Spielzahlen",
            "value": "mod 101"
          }
        ]
      },
      {
        "title": "Ein fehlerhafter Signierer nutzt k erneut",
        "text": [
          "Dieser Signaturserver nutzte für jede Signatur dasselbe k. Gleiches k heißt gleicher Punkt k·G, also taucht in jeder Signatur dasselbe r auf.",
          "Jeder kann das <b>wiederholte r</b> erkennen. Spielwerte: r = 23, s₁ = 99 (Spiel A), s₂ = 66 (Spiel B)."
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
        "title": "Signaturen sind öffentlich",
        "text": [
          "Die Signaturen stecken in jedem Spiel, und die Hashes von Spiel A und B sind leicht zu berechnen: Spiel h₁ = 10, h₂ = 55.",
          "Der Angreifer hat jetzt zwei Gleichungen mit denselben zwei Unbekannten, k und d. Das ist ein <b>lösbares System</b>."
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
        "title": "Subtrahieren ergibt k",
        "text": [
          "Zieh die beiden Gleichungen voneinander ab, und d fällt weg: s₁ − s₂ = (h₁ − h₂) / k.",
          "Also k = (h₁ − h₂) / (s₁ − s₂). Spiel: (10 − 55) / (99 − 66) mod 101 = 17. Die geheime <b>Nonce</b> ist raus."
        ],
        "flows": [
          "k = 17"
        ],
        "callout": "k = (h₁ − h₂) / (s₁ − s₂)"
      },
      {
        "title": "Dann der Private Key",
        "text": [
          "Mit bekanntem k stellst du eine der Signaturen um: d = (s·k − h) / r.",
          "Spiel: (99·17 − 10) / 23 mod 101 = 42. Das ist der <b>Private Key</b>. Der Angreifer kann jetzt alles als Konsolenhersteller signieren."
        ],
        "metrics": [
          {
            "label": "Nötige Signaturen",
            "value": "2"
          }
        ],
        "flows": [
          "d = 42"
        ],
        "callout": "d = (s₁·k − h₁) / r"
      },
      {
        "title": "Das ist einer Spielkonsole passiert",
        "text": [
          "2010 zeigten Forscher, dass der Code-Signing-Server einer Spielkonsole ein konstantes k nutzte. Sie gewannen den Schlüssel zurück, und jeder konnte Software signieren, die die Konsole ausführen würde.",
          "Selbst ein paar <b>verzerrte Bits</b> in k verraten d über viele Signaturen, per Gitterangriff."
        ],
        "takeaway": "ECDSA: Eine wiederholte Nonce legt den Private Key offen. k muss eindeutig und geheim sein.",
        "subs": {
          "signer": "Key d geleakt"
        }
      }
    ],
    "quiz": [
      {
        "q": "Du siehst zwei ECDSA-Signaturen desselben Schlüssels mit demselben r-Wert. Was sagt dir das?",
        "options": [
          "Nichts; r ist sowieso öffentlich",
          "Dieselbe Nonce k wurde wiederverwendet, also lässt sich der Private Key berechnen",
          "Die beiden Nachrichten waren identisch",
          "Die Signaturen sind ungültig"
        ],
        "why": "r hängt nur von k ab. Ein wiederholtes r heißt ein wiederholtes k, und zwei Signaturen mit demselben k ergeben zwei Gleichungen, die sich nach k und dann nach d auflösen lassen."
      },
      {
        "q": "Ein Team erzeugt k aus einem Zähler (1, 2, 3, …), damit es sich nie wiederholt. Ist das sicher?",
        "options": [
          "Ja, k wiederholt sich nie",
          "Nein, k muss auch geheim und unvorhersagbar sein; ein bekanntes k verrät d aus einer einzigen Signatur",
          "Nur wenn der Zähler bei einer großen Zahl beginnt"
        ],
        "why": "Mit bekanntem k ist d = (s·k − h)/r aus nur einer Signatur. Die Nonce muss eindeutig, geheim und gleichverteilt zufällig sein (oder deterministisch abgeleitet, wie bei RFC 6979 und EdDSA)."
      }
    ]
  },
  "ed25519": {
    "title": "Ed25519",
    "summary": "Du erzeugst einen SSH-Schlüssel mit ssh-keygen -t ed25519: Die Nonce kommt aus einem Hash statt aus einem Zufallsgenerator, Schlüssel haben 32 Bytes und Signaturen 64.",
    "nodes": {
      "priv": {
        "label": "Private Key",
        "sub": "32-Byte-Seed",
        "tag": "geheim"
      },
      "msg": {
        "label": "Login-Daten",
        "sub": "SSH-Session signieren"
      },
      "rng": {
        "label": "Zufallsgenerator",
        "sub": "ECDSA braucht ihn jedes Mal"
      },
      "nonce": {
        "label": "Nonce",
        "sub": "ECDSA: zufälliges k",
        "tag": "pro Signatur"
      },
      "sig": {
        "label": "Signatur",
        "sub": "R ‖ S · 64 Bytes"
      },
      "server": {
        "label": "SSH-Server",
        "sub": "authorized_keys"
      }
    },
    "edges": {
      "r-n": "zufälliges k",
      "n-s": "r"
    },
    "steps": [
      {
        "title": "ECDSA setzt auf den Zufallsgenerator",
        "text": [
          "ECDSA braucht für jede Signatur eine frische zufällige Nonce. Ein schwacher Generator (eine geklonte VM, eine fehlerhafte Bibliothek) kann den Schlüssel verraten.",
          "Du erzeugst einen SSH-Schlüssel und willst diese <b>Fehlerquelle</b> ganz beseitigen."
        ]
      },
      {
        "title": "EdDSA hasht sich zur Nonce",
        "text": [
          "Ed25519 berechnet die Nonce als SHA-512 aus einer geheimen Hälfte des gehashten Schlüssels plus der Nachricht. Beim Signieren kein Zufallsgenerator.",
          "Gleiche Nachricht, gleiche Nonce; andere Nachricht, andere Nonce. Diese <b>deterministische Nonce</b> kann sich nicht versehentlich wiederholen."
        ],
        "takeaway": "Kein Zufall beim Signieren, also keine Bugs durch schlechten Zufall.",
        "subs": {
          "nonce": "SHA-512(Key-Hälfte ‖ msg)",
          "rng": "nicht nötig"
        },
        "labels": {
          "r-n": "ungenutzt"
        },
        "flows": [
          "Key-Hälfte",
          "msg"
        ]
      },
      {
        "title": "Kleine Schlüssel, kleine Signaturen",
        "text": [
          "Die Nonce ergibt den Punkt R; die Signatur ist R plus eine Zahl S: insgesamt 64 Bytes.",
          "Der Public Key hat 32 Bytes. Ed25519 bietet etwa 128 Bit Sicherheit auf der Kurve <b>edwards25519</b>, demselben Körper wie X25519."
        ],
        "metrics": [
          {
            "label": "Public Key",
            "value": "32\u00a0B"
          },
          {
            "label": "Signatur",
            "value": "64\u00a0B"
          },
          {
            "label": "Sicherheit",
            "value": "~128 Bit"
          }
        ],
        "flows": [
          "R"
        ]
      },
      {
        "title": "SSH-Login mit ssh-ed25519",
        "text": [
          "<code>ssh-keygen -t ed25519</code> schreibt eine öffentliche Zeile wie <code>ssh-ed25519 AAAAC3Nz…</code>, die du in die <b>authorized_keys</b> des Servers einträgst.",
          "Beim Login signiert dein Laptop die Session-Daten; der Server prüft sie mit diesem 32-Byte-Schlüssel."
        ],
        "subs": {
          "server": "authorized_keys · OK"
        },
        "flows": [
          "Sig"
        ],
        "callout": "ssh-ed25519 AAAAC3Nz… du@laptop"
      },
      {
        "title": "Schnell und schwer falsch zu benutzen",
        "text": [
          "Ed25519 signiert und prüft schnell und wurde dafür gebaut, in <b>konstanter Zeit</b> zu laufen, also verrät das Timing den Schlüssel nicht.",
          "Für neue Signaturschlüssel ist es die Standardwahl in SSH und weit verbreitet beim Signieren von Paketen und Commits."
        ],
        "takeaway": "Ed25519: deterministische Nonces, 32-Byte-Schlüssel, 64-Byte-Signaturen."
      }
    ],
    "quiz": [
      {
        "q": "Du signierst dieselbe Nachricht zweimal mit demselben Ed25519-Schlüssel. Was bekommst du?",
        "options": [
          "Zwei verschiedene Signaturen, wegen einer zufälligen Nonce",
          "Beide Male dieselbe Signatur",
          "Einen Fehler: Nachrichten lassen sich nur einmal signieren"
        ],
        "why": "Die Nonce ist ein Hash aus Schlüssel und Nachricht, also ergeben dieselben Eingaben dieselbe Nonce und dieselbe Signatur."
      },
      {
        "q": "Eine Flotte von VMs wird aus einem Snapshot geklont, also starten ihre Zufallsgeneratoren im selben Zustand. Welche Signaturschlüssel sind am stärksten gefährdet?",
        "options": [
          "Ed25519-Schlüssel",
          "ECDSA-Schlüssel, die mit zufälligen Nonces signieren",
          "Beide gleich"
        ],
        "why": "Geklonte Generatoren können zwei Signaturen dasselbe k geben, und ECDSA verrät dann den Schlüssel. Ed25519 nutzt den Generator beim Signieren nicht."
      }
    ]
  }
});
