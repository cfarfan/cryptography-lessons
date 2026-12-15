// Deutsch: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "quantum-threat": {
    "title": "Was ein Quantencomputer bricht",
    "summary": "2025 aufgezeichneter Traffic könnte Jahre später geöffnet werden: Shors Algorithmus bricht den Schlüsselaustausch, Grover kratzt AES-256 kaum an.",
    "nodes": {
      "conn": {
        "label": "TLS-Session",
        "sub": "X25519 + AES-256-GCM",
        "tag": "2025"
      },
      "eve": {
        "label": "Rekorder",
        "sub": "speichert verschl. Traffic",
        "tag": "Angreifer"
      },
      "qc": {
        "label": "Quantencomputer",
        "sub": "groß, fehlerkorrigiert",
        "tag": "Zukunft"
      },
      "kx": {
        "label": "X25519-Austausch",
        "sub": "RSA und ECC ebenso",
        "tag": "Public Key"
      },
      "aes": {
        "label": "AES-256",
        "sub": "symmetrische Chiffre",
        "tag": "symmetrisch"
      },
      "plain": {
        "label": "Klartext",
        "sub": "Mails, Akten, Chats"
      }
    },
    "edges": {
      "c-e": "Kopie",
      "e-q": "Aufzeichnung",
      "q-k": "Shor",
      "q-a": "Grover",
      "k-p": "Session Key"
    },
    "steps": [
      {
        "title": "Heute sicher",
        "text": [
          "Die TLS-Session eines Klinikportals nutzt X25519, um sich auf einen Schlüssel zu einigen, und AES-256-GCM für die Daten.",
          "Eins davon auf einem normalen Computer zu brechen braucht rund 2¹²⁸ Schritte oder mehr: weit jenseits jedes <b>klassischen</b> Angreifers."
        ],
        "metrics": [
          {
            "label": "Klassischer Angriff",
            "value": "≥ 2¹²⁸ Schritte"
          }
        ]
      },
      {
        "title": "Jetzt ernten",
        "text": [
          "Ein Angreifer kann den Traffic nicht lesen, also zeichnet er ihn einfach auf. Speicher ist billig und geduldig.",
          "Das ist <b>Harvest now, decrypt later</b>: Die Aufzeichnung von 2025 wartet auf ein besseres Werkzeug."
        ],
        "subs": {
          "eve": "2025 aufgezeichnet"
        },
        "flows": [
          "Ciphertext"
        ]
      },
      {
        "title": "Shor bricht den Schlüsselaustausch",
        "text": [
          "Ein großer Quantencomputer mit <b>Shors Algorithmus</b> löst Faktorisierung und diskrete Logarithmen effizient, auch auf elliptischen Kurven.",
          "RSA, X25519, ECDSA: Jedes Public-Key-Verfahren aus diesem Kurs fällt. Der aufgezeichnete Schlüsselaustausch gibt sein Geheimnis preis."
        ],
        "subs": {
          "kx": "von Shor gebrochen"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "gebrochen"
          }
        ],
        "flows": [
          "Aufzeichnung",
          "Shor"
        ]
      },
      {
        "title": "Grover halbiert AES nur",
        "text": [
          "<b>Grovers Algorithmus</b> beschleunigt Brute Force, aber nur um eine Quadratwurzel. Ein 256-Bit-Schlüssel braucht immer noch etwa 2¹²⁸ Quantenschritte.",
          "AES-256 und SHA-256 bleiben sicher. AES-128 fällt auf dem Papier auf 2⁶⁴, ein Grund, 256-Bit-Schlüssel zu bevorzugen."
        ],
        "takeaway": "Quantencomputer brechen Public-Key-Mathematik; symmetrische Krypto braucht nur größere Schlüssel.",
        "subs": {
          "aes": "noch ~2¹²⁸ Schritte"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "gebrochen"
          },
          {
            "label": "AES-256",
            "value": "~2¹²⁸ übrig"
          }
        ],
        "flows": [
          "Grover"
        ]
      },
      {
        "title": "Später entschlüsseln",
        "text": [
          "Dass AES stark ist, hilft nicht: Der AES-Schlüssel kam aus dem gebrochenen Austausch, also leitet der Angreifer ihn einfach ab und liest den Traffic von 2025.",
          "Daten, die 10+ Jahre geheim bleiben müssen, sind <b>schon heute</b> gefährdet, also muss der Schlüsselaustausch zuerst auf Post-Quanten umstellen."
        ],
        "takeaway": "Aufgezeichneter Traffic ist nur so sicher wie sein Schlüsselaustausch. Repariere zuerst den Schlüsselaustausch.",
        "subs": {
          "plain": "Traffic 2025, lesbar"
        },
        "flows": [
          "AES-Key"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Was davon bedroht ein großer Quantencomputer am stärksten?",
        "options": [
          "AES-256-Dateiverschlüsselung",
          "SHA-256-Hashes",
          "Einen letztes Jahr aufgezeichneten ECDH-Schlüsselaustausch",
          "Ein zufälliges Passwort mit 30 Zeichen"
        ],
        "why": "Shors Algorithmus bricht die Mathematik von elliptischen Kurven und RSA vollständig. Grover zieht bei Brute Force nur die Quadratwurzel, also behalten symmetrische 256-Bit-Schlüssel und Hashes viel Reserve."
      },
      {
        "q": "Quantencomputer, die groß genug für Shor sind, gibt es noch nicht. Warum jetzt auf Post-Quanten-Schlüsselaustausch umstellen?",
        "options": [
          "Weil AES zuerst bricht",
          "Weil heute aufgezeichneter Traffic entschlüsselt werden kann, sobald es sie gibt",
          "Weil klassische Computer Shor schon ausführen können"
        ],
        "why": "Harvest now, decrypt later: Alles, was über die Ankunft einer solchen Maschine hinaus geheim bleiben muss, ist schon jetzt offengelegt, wenn es aufgezeichnet wurde."
      }
    ]
  },
  "ml-kem": {
    "title": "ML-KEM und hybrider Schlüsselaustausch",
    "summary": "Browser schicken jetzt einen X25519-Share und einen ML-KEM-768-Schlüssel im selben ClientHello, also müsste ein Angreifer beide brechen.",
    "nodes": {
      "browser": {
        "label": "Browser",
        "sub": "ClientHello"
      },
      "server": {
        "label": "Webserver",
        "sub": "ServerHello"
      },
      "kem": {
        "label": "ML-KEM-768",
        "sub": "gitterbasiertes KEM",
        "tag": "FIPS 203"
      },
      "comb": {
        "label": "Kombinieren",
        "sub": "beide Geheimnisse → HKDF",
        "tag": "hybrid"
      }
    },
    "edges": {
      "c-s": "Encaps.-Key",
      "s-c": "Ciphertext"
    },
    "steps": [
      {
        "title": "Ein neuer Standard: ML-KEM",
        "text": [
          "Im August 2024 veröffentlichte das NIST FIPS 203: <b>ML-KEM</b>, einen Schlüsselaustausch auf Basis von Gitterproblemen, die kein bekannter Quantenalgorithmus effizient löst.",
          "ML-KEM-768, die mittlere Größe, nutzen die Browser."
        ],
        "metrics": [
          {
            "label": "Standard",
            "value": "FIPS 203"
          },
          {
            "label": "Jahr",
            "value": "2024"
          }
        ]
      },
      {
        "title": "So funktioniert ein KEM",
        "text": [
          "Der Browser schickt einen Encapsulation Key. Der Server wählt ein zufälliges Geheimnis und schließt es mit diesem Schlüssel in einen Ciphertext ein; nur der Browser kann es aufschließen.",
          "Das ist ein <b>Key Encapsulation Mechanism</b>: Beide haben am Ende dasselbe 32-Byte-Geheimnis."
        ],
        "subs": {
          "browser": "decapsuliert → 32\u00a0B",
          "server": "encapsuliert → 32\u00a0B"
        },
        "flows": [
          "Key",
          "Ciphertext"
        ]
      },
      {
        "title": "Der Preis: Größe",
        "text": [
          "Ein ML-KEM-768-Encapsulation-Key hat 1.184 Bytes, der Ciphertext 1.088. X25519 schickt in jede Richtung 32 Bytes.",
          "Der Handshake wächst um über 2\u00a0KB, und das ClientHello passt vielleicht nicht mehr in ein Paket. Das Rechnen ist schnell; die Kosten sind <b>Bandbreite</b>."
        ],
        "labels": {
          "c-s": "1.184\u00a0B",
          "s-c": "1.088\u00a0B"
        },
        "metrics": [
          {
            "label": "ML-KEM-Key",
            "value": "1.184\u00a0B"
          },
          {
            "label": "Ciphertext",
            "value": "1.088\u00a0B"
          },
          {
            "label": "X25519",
            "value": "32\u00a0B"
          }
        ],
        "flows": [
          "1.184\u00a0B",
          "1.088\u00a0B"
        ]
      },
      {
        "title": "Hybrid: beides schicken",
        "text": [
          "Browser nutzen <b>X25519MLKEM768</b>: einen Key Share, der einen ML-KEM-Schlüssel und einen X25519-Punkt enthält (1.216 Bytes), beantwortet mit 1.120.",
          "Jede Seite bekommt zwei Geheimnisse und gibt beide in HKDF."
        ],
        "labels": {
          "c-s": "1.216\u00a0B",
          "s-c": "1.120\u00a0B"
        },
        "flows": [
          "ML-KEM + X25519",
          "CT + X25519",
          null,
          null
        ]
      },
      {
        "title": "Beide brechen, oder nichts bekommen",
        "text": [
          "Ein Quantencomputer bricht X25519, aber nicht ML-KEM. Eine überraschende Schwäche im jungen ML-KEM lässt X25519 immer noch stehen.",
          "Der Session Key bleibt sicher, solange nicht <b>beide</b> fallen. Große Browser haben das ab 2024 standardmäßig eingeschaltet."
        ],
        "takeaway": "Hybrider Schlüsselaustausch: neue Mathematik für die Zukunft, bewährte Mathematik als Sicherheitsnetz.",
        "subs": {
          "comb": "sicher, außer beide brechen"
        },
        "metrics": [
          {
            "label": "Quanten-Angreifer",
            "value": "blockiert"
          },
          {
            "label": "ML-KEM-Schwäche",
            "value": "abgedeckt"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Warum kombinieren Browser X25519 mit ML-KEM, statt nur auf ML-KEM umzusteigen?",
        "options": [
          "ML-KEM ist zu langsam zu berechnen",
          "Falls ML-KEM eine Schwäche hat, schützt X25519 die Session weiterhin",
          "X25519 ist quantensicher",
          "TLS verlangt zwei Schlüsselaustausche"
        ],
        "why": "Hybrid heißt: Ein Angreifer muss beide brechen. X25519 ist gegen klassische Angriffe gut untersucht; ML-KEM deckt den Quantenangriff ab."
      },
      {
        "q": "Wie viel größer ist der hybride Client-Key-Share ungefähr als reines X25519?",
        "options": [
          "Etwa 2×",
          "Etwa 10×",
          "Etwa 38×",
          "Gleich groß"
        ],
        "why": "Allein der ML-KEM-768-Encapsulation-Key hat 1.184 Bytes; dazu der 32-Byte-X25519-Punkt, und der Share hat 1.216 Bytes: 38-mal die 32 Bytes von X25519 allein."
      }
    ]
  }
});
