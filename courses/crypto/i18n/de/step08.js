// Deutsch: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "rsa-keys": {
    "title": "Ein RSA-Schlüsselpaar",
    "summary": "Mit den Spiel-Primzahlen 61 und 53 baut Ben ein RSA-Schlüsselpaar, Ana verschlüsselt 65 zu 2790, und nur der private Exponent macht daraus wieder 65.",
    "nodes": {
      "primes": {
        "label": "Geheime Primzahlen",
        "sub": "p = 61, q = 53"
      },
      "pub": {
        "label": "Public Key",
        "sub": "n = 3233, e = 17"
      },
      "priv": {
        "label": "Private Key",
        "sub": "d = 2753"
      },
      "eve": {
        "label": "Eve",
        "sub": "sieht n und e",
        "tag": "Angreifer"
      },
      "ana": {
        "label": "Ana",
        "sub": "Nachricht m = 65"
      },
      "ct": {
        "label": "Ciphertext",
        "sub": "c = 2790"
      },
      "ben": {
        "label": "Ben",
        "sub": "erzeugt die Keys"
      }
    },
    "edges": {
      "pr-pub": "n = p·q",
      "pr-priv": "über φ",
      "pub-ana": "veröffentlicht",
      "ana-ct": "m¹⁷ mod n",
      "ct-ben": "c^d mod n"
    },
    "steps": [
      {
        "title": "Start mit zwei geheimen Primzahlen",
        "text": [
          "Ben will, dass ihm jeder Geheimnisse schicken kann. Er wählt zwei zufällige <b>Primzahlen</b>, p = 61 und q = 53, und verrät sie niemandem.",
          "Das sind Spielgrößen, damit die Rechnung auf den Bildschirm passt. Echte RSA-Primzahlen haben je 1.024 Bit oder mehr."
        ],
        "metrics": [
          {
            "label": "p, q (Spiel)",
            "value": "61, 53"
          },
          {
            "label": "Echte p, q",
            "value": "je 1.024+ Bit"
          }
        ]
      },
      {
        "title": "Der Public Key: n und e",
        "text": [
          "Ben multipliziert sie: n = 61 × 53 = 3233. Mit einem kleinen Exponenten e = 17 ist das Paar (n, e) sein <b>Public Key</b>.",
          "Er kann ihn überall veröffentlichen. Multiplizieren war leicht; von 3233 zurück zu 61 und 53 ist die schwere Richtung."
        ],
        "metrics": [
          {
            "label": "n",
            "value": "3233"
          },
          {
            "label": "e",
            "value": "17"
          }
        ],
        "flows": [
          "61 × 53"
        ]
      },
      {
        "title": "Der Private Key: d",
        "text": [
          "Ben berechnet φ = (p − 1)(q − 1) = 60 × 52 = 3120, dann die Zahl d mit e·d ≡ 1 (mod φ): d = 2753.",
          "Dieses d ist der <b>Private Key</b>. Um es zu berechnen, braucht man φ, und φ braucht p und q."
        ],
        "metrics": [
          {
            "label": "φ",
            "value": "3120"
          },
          {
            "label": "d",
            "value": "2753"
          }
        ],
        "flows": [
          "φ = 3120"
        ],
        "callout": "17 × 2753 = 46.801 = 15 × 3120 + 1"
      },
      {
        "title": "Ana verschlüsselt mit dem Public Key",
        "text": [
          "Ana holt (3233, 17) und verschlüsselt ihre Nachricht m = 65: <code>c = m^e mod n</code> = 65<sup>17</sup> mod 3233 = 2790.",
          "Diesen Schritt kann jeder machen. Genau darum geht es bei <b>Public-Key-Verschlüsselung</b>."
        ],
        "metrics": [
          {
            "label": "m",
            "value": "65"
          },
          {
            "label": "c",
            "value": "2790"
          }
        ],
        "flows": [
          "(3233, 17)",
          "65"
        ]
      },
      {
        "title": "Nur Ben kann entschlüsseln",
        "text": [
          "Ben berechnet <code>m = c^d mod n</code> = 2790<sup>2753</sup> mod 3233 = 65. Die Nachricht ist zurück.",
          "Erst hoch e, dann hoch d hebt sich auf, weil e·d ≡ 1 (mod φ). Das ist die RSA-<b>Falltür</b>."
        ],
        "takeaway": "Verschlüsseln mit (n, e); entschlüsseln mit d. Dasselbe n, verschiedene Exponenten.",
        "subs": {
          "ben": "erhält m = 65 zurück"
        },
        "flows": [
          "d",
          "2790"
        ]
      },
      {
        "title": "Die Sicherheit beruht aufs Faktorisieren",
        "text": [
          "Eve sieht n = 3233 und e = 17. Kann sie n in 61 × 53 <b>faktorisieren</b>, baut sie φ und d nach. Bei Spielzahlen geht das sofort.",
          "Echtes n hat 2048 bis 4096 Bit (617 bis 1.234 Stellen). Keine bekannte Methode faktorisiert das in brauchbarer Zeit."
        ],
        "takeaway": "Wer n faktorisiert, bekommt den Private Key. Ein großes n hält das außer Reichweite.",
        "subs": {
          "eve": "3233 = 61 × 53 (Spiel: leicht)"
        },
        "metrics": [
          {
            "label": "Spiel-n",
            "value": "sofort faktorisiert"
          },
          {
            "label": "Echtes n",
            "value": "2048–4096 Bit"
          }
        ],
        "flows": [
          "3233"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Spiel-RSA mit p = 5, q = 11 und e = 3. Was ist n, und was ist φ?",
        "options": [
          "n = 55, φ = 40",
          "n = 16, φ = 40",
          "n = 55, φ = 54",
          "n = 40, φ = 55"
        ],
        "why": "n = p·q = 55. φ = (p − 1)(q − 1) = 4 × 10 = 40. Dann ist d das Inverse von 3 mod 40, also 27."
      },
      {
        "q": "Was davon darf Ben gefahrlos veröffentlichen?",
        "options": [
          "p und q",
          "d",
          "φ",
          "n und e"
        ],
        "why": "Der Public Key ist (n, e). Mit p, q, φ oder d kann jeder den Private Key berechnen."
      }
    ]
  },
  "textbook-rsa": {
    "title": "Textbook-RSA ist kaputt",
    "summary": "Eine „Ja“/„Nein“-Stimme, mit rohem RSA verschlüsselt, liest jeder, der beide Antworten mit dem Public Key verschlüsselt und vergleicht; die Zufälligkeit von OAEP stoppt das.",
    "nodes": {
      "pub": {
        "label": "Wahl-Public-Key",
        "sub": "(n, e): für alle verfügbar"
      },
      "voter": {
        "label": "Wähler",
        "sub": "stimmt „Ja“"
      },
      "enc": {
        "label": "RSA-Verschlüsselung",
        "sub": "c = m^e mod n, roh"
      },
      "box": {
        "label": "Wahlserver",
        "sub": "speichert c"
      },
      "eve": {
        "label": "Eve",
        "sub": "sieht Stimmen unterwegs",
        "tag": "Angreifer"
      },
      "table": {
        "label": "Eves Ratetabelle",
        "sub": "„Ja“ → 5c1f… · „Nein“ → 0e73…"
      }
    },
    "edges": {
      "e-eve": "Kopie",
      "eve-t": "vergleichen"
    },
    "steps": [
      {
        "title": "Eine geheime Wahl mit RSA",
        "text": [
          "Eine Online-Wahl verschlüsselt jeden Stimmzettel mit dem RSA-Public-Key der Wahl, direkt nach Formel: <code>c = m^e mod n</code>, ohne Padding.",
          "Das ist <b>Textbook-RSA</b>. Es gibt nur zwei mögliche Nachrichten: „Ja“ und „Nein“."
        ],
        "metrics": [
          {
            "label": "Mögliche Stimmen",
            "value": "2"
          }
        ],
        "flows": [
          "(n, e)",
          "„Ja“",
          "5c1f…"
        ]
      },
      {
        "title": "Gleiche Stimme, gleicher Ciphertext",
        "text": [
          "In die Formel geht nichts Zufälliges ein. Jedes „Ja“ wird zu genau <code>5c1f…</code>, jedes Mal, bei jedem Wähler.",
          "Textbook-RSA ist <b>deterministisch</b>."
        ],
        "flows": [
          "„Ja“",
          "5c1f…"
        ],
        "callout": "„Ja“ → 5c1f…, immer wieder"
      },
      {
        "title": "Eve verschlüsselt jede mögliche Stimme",
        "text": [
          "Der Public Key ist öffentlich, also verschlüsselt Eve „Ja“ und „Nein“ selbst. Zwei Verschlüsselungen ergeben ihre ganze <b>Ratetabelle</b>.",
          "Den Private Key braucht sie nie."
        ],
        "metrics": [
          {
            "label": "Nötige Verschlüsselungen",
            "value": "2"
          }
        ],
        "flows": [
          "„Ja“, „Nein“"
        ]
      },
      {
        "title": "Treffer, und die Stimme ist raus",
        "text": [
          "Eve kopiert einen Stimmzettel aus dem Netzwerk und schlägt ihn nach: <code>5c1f…</code> ist „Ja“. Jeder Stimmzettel ist so lesbar.",
          "Bei wenigen möglichen Nachrichten ist eine deterministische Chiffre eine <b>Lookup-Tabelle</b>."
        ],
        "takeaway": "Deterministische Verschlüsselung + wenige mögliche Nachrichten = keine Geheimhaltung.",
        "subs": {
          "table": "5c1f… = „Ja“ ✓"
        },
        "metrics": [
          {
            "label": "Gelesene Stimmen",
            "value": "alle"
          }
        ],
        "flows": [
          "5c1f…",
          "Treffer: „Ja“"
        ]
      },
      {
        "title": "OAEP bringt Zufall hinein",
        "text": [
          "<b>OAEP</b>-Padding mischt vor dem RSA-Schritt frische Zufallsbytes in die Nachricht. Dasselbe „Ja“ ergibt jetzt jedes Mal einen anderen Ciphertext.",
          "Eves Tabelle trifft nichts mehr, und OAEP blockt auch andere Manipulationstricks."
        ],
        "takeaway": "Nutze nie rohes RSA. Verschlüssle mit RSA-OAEP (und signiere mit RSA-PSS).",
        "subs": {
          "enc": "RSA-OAEP: Zufalls-Padding",
          "table": "91a4… → kein Treffer"
        },
        "metrics": [
          {
            "label": "Gleiche Stimme, gleicher Ciphertext",
            "value": "nie"
          }
        ],
        "flows": [
          "„Ja“",
          "91a4…",
          "91a4…",
          "kein Treffer"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein Krankenhaus verschlüsselt die Blutgruppe jedes Patienten (8 mögliche Werte) mit rohem RSA unter einem veröffentlichten Schlüssel. Wie schwer ist es, alle zu lesen?",
        "options": [
          "Unmöglich ohne den Private Key",
          "Leicht: alle 8 Werte verschlüsseln und vergleichen",
          "Es braucht die Faktorisierung von n",
          "Nur mit einem Quantencomputer möglich"
        ],
        "why": "Rohes RSA ist deterministisch und der Schlüssel öffentlich, also ergeben 8 Verschlüsselungen eine vollständige Lookup-Tabelle."
      },
      {
        "q": "Was ändert OAEP?",
        "options": [
          "Es macht den Schlüssel länger",
          "Es versteckt den Public Key",
          "Es mischt Zufallsbytes in jede Nachricht, also wiederholen sich Ciphertexte nie",
          "Es ersetzt RSA durch AES"
        ],
        "why": "OAEP ist zufälliges Padding vor der RSA-Operation. Gleiche Nachricht, jedes Mal anderer Ciphertext, also scheitert Raten und Vergleichen."
      }
    ]
  },
  "hybrid-encryption": {
    "title": "Hybride Verschlüsselung",
    "summary": "Um ein 2-GB-Backup an jemandes RSA-Public-Key zu schicken, verschlüssle die Daten mit einem frischen AES-GCM-Schlüssel und nutze RSA nur, um diesen 32-Byte-Schlüssel einzupacken.",
    "nodes": {
      "backup": {
        "label": "Backup",
        "sub": "2\u00a0GB"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "schnell, jede Größe"
      },
      "key": {
        "label": "AES-Key",
        "sub": "32 Zufallsbytes"
      },
      "rsa": {
        "label": "RSA-OAEP",
        "sub": "Public Key des Empfängers"
      },
      "pkg": {
        "label": "Verschlüsseltes Paket",
        "sub": "leer"
      },
      "rcpt": {
        "label": "Empfänger",
        "sub": "hat den Private Key"
      }
    },
    "edges": {
      "b-r": "alle 2\u00a0GB?"
    },
    "steps": [
      {
        "title": "RSA kann keine 2\u00a0GB tragen",
        "text": [
          "Du sollst ein 2-GB-Backup an einen Partner schicken, der dir nur einen RSA-2048-Public-Key gegeben hat. RSA-OAEP mit SHA-256 fasst höchstens <b>190 Bytes</b> pro Operation.",
          "Das wären über 10 Millionen RSA-Operationen, jede Tausende Male langsamer als AES auf denselben Bytes."
        ],
        "metrics": [
          {
            "label": "Limit RSA-2048 OAEP",
            "value": "190 Bytes"
          },
          {
            "label": "Nötige Operationen",
            "value": "> 10 Millionen"
          }
        ],
        "flows": [
          "2\u00a0GB"
        ]
      },
      {
        "title": "Einen frischen AES-Schlüssel erzeugen",
        "text": [
          "Erzeuge stattdessen nur für dieses Backup einen zufälligen 256-Bit-AES-Schlüssel: 32 Bytes aus einem sicheren Zufallsgenerator.",
          "Dieser Einmalschlüssel ist der <b>Data Key</b> (oder Session Key)."
        ],
        "metrics": [
          {
            "label": "Data Key",
            "value": "32 Bytes"
          }
        ]
      },
      {
        "title": "AES-GCM verschlüsselt die Daten",
        "text": [
          "AES-256-GCM verschlüsselt die vollen 2\u00a0GB mit dem Data Key und hängt einen 16-Byte-Tag an. Mit AES-Hardware dauert das etwa eine Sekunde.",
          "Dieser Teil trägt die Masse: <b>symmetrisches</b> Tempo für die großen Daten."
        ],
        "subs": {
          "pkg": "2\u00a0GB Ciphertext + Tag"
        },
        "flows": [
          "Key",
          "2\u00a0GB",
          "Ciphertext"
        ]
      },
      {
        "title": "RSA packt nur den Schlüssel ein",
        "text": [
          "Jetzt verschlüsselt RSA-OAEP nur den 32-Byte-AES-Schlüssel mit dem Public Key des Empfängers. Heraus kommen 256 Bytes: der <b>eingepackte Schlüssel</b>.",
          "Eine RSA-Operation, deutlich unter dem Limit von 190 Bytes."
        ],
        "takeaway": "Asymmetrisch für den Schlüssel, symmetrisch für die Daten.",
        "subs": {
          "pkg": "2\u00a0GB Ciphertext + 256-Byte-Key-Paket"
        },
        "metrics": [
          {
            "label": "RSA-Operationen",
            "value": "1"
          },
          {
            "label": "Overhead",
            "value": "256 + 16 Bytes"
          }
        ],
        "flows": [
          "32\u00a0B",
          "256\u00a0B"
        ]
      },
      {
        "title": "Der Empfänger dreht es um",
        "text": [
          "Der Private Key des Empfängers packt den AES-Schlüssel aus; AES-GCM prüft den Tag und entschlüsselt die 2\u00a0GB.",
          "Das ist <b>hybride Verschlüsselung</b>, das Muster hinter PGP, S/MIME und „Envelope Encryption“ in der Cloud."
        ],
        "takeaway": "Public-Key-Krypto bewegt ein kleines Geheimnis; ein symmetrisches AEAD bewegt die Daten.",
        "subs": {
          "rcpt": "packt Key aus → entschl. 2\u00a0GB"
        },
        "flows": [
          "Paket"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Was verschlüsselt der RSA-Public-Key bei hybrider Verschlüsselung tatsächlich?",
        "options": [
          "Die ganze Datei, in 190-Byte-Stücken",
          "Nur einen zufälligen symmetrischen Schlüssel",
          "Den Hash der Datei",
          "Den AES-GCM-Tag"
        ],
        "why": "RSA packt den kurzen zufälligen Data Key ein. Die Daten selbst laufen durch das schnelle symmetrische AEAD."
      },
      {
        "q": "Du schickst dasselbe 2-GB-Backup an drei Empfänger. Was ist der günstigste korrekte Weg?",
        "options": [
          "Das Backup dreimal mit drei AES-Schlüsseln verschlüsseln",
          "Es einmal mit einem AES-Schlüssel verschlüsseln und diesen dreimal einpacken, einmal pro RSA-Key eines Empfängers",
          "Es dreimal mit RSA verschlüsseln",
          "Den AES-Schlüssel im Klartext mit der Datei schicken"
        ],
        "why": "Die Massenverschlüsselung passiert einmal. Jeder Empfänger braucht nur seine eigene 256-Byte-eingepackte Kopie desselben Data Keys."
      }
    ]
  }
});
