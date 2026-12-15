// Deutsch: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "bit-flipping": {
    "title": "Bits kippen ohne Schlüssel",
    "summary": "Ein Angreifer macht aus einer verschlüsselten 100-$-Überweisung 900\u00a0$, indem er ein Bit im AES-CTR-Ciphertext kippt; mit AES-GCM fängt der Tag das ab.",
    "nodes": {
      "app": {
        "label": "Banking-App",
        "sub": "sendet amount=$100"
      },
      "mal": {
        "label": "Mallory",
        "sub": "im Netzwerk",
        "tag": "Angreifer"
      },
      "srv": {
        "label": "Bankserver",
        "sub": "entschlüsselt, zahlt"
      },
      "note": {
        "label": "Byte 8: „1“ → „9“",
        "sub": "0x31 ⊕ 0x39 = 0x08: ein Bit kippen"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Eine verschlüsselte Überweisung",
        "text": [
          "Eine Banking-App sendet <code>amount=$100</code>, verschlüsselt mit AES-CTR und sonst nichts. Mallory im Netzwerk kann es nicht lesen.",
          "Verschlüsselung bringt <b>Vertraulichkeit</b>. Stoppt sie auch Änderungen?"
        ],
        "metrics": [
          {
            "label": "Überweisung",
            "value": "100\u00a0$"
          },
          {
            "label": "Integritätsprüfung",
            "value": "keine"
          }
        ],
        "flows": [
          "Ciphertext"
        ]
      },
      {
        "title": "Sie weiß, wo der Betrag steht",
        "text": [
          "Das Format ist öffentlich: Die Ziffern beginnen bei Byte 8. Bei CTR gilt Klartext = Ciphertext ⊕ Keystream, also kippt ein gekipptes Ciphertext-Bit dasselbe Klartext-Bit.",
          "Eine Chiffre, die sich so bearbeiten lässt, ist <b>formbar</b> (malleable)."
        ],
        "callout": "amount=$100 · Byte 8 ist „1“"
      },
      {
        "title": "Ein XOR, kein Schlüssel nötig",
        "text": [
          "ASCII „1“ ist 0x31 und „9“ ist 0x39; sie unterscheiden sich nur im Bit 0x08. Mallory XORt Ciphertext-Byte 8 mit 0x08 und leitet die Nachricht weiter.",
          "Das ist ein <b>Bit-Flipping-Angriff</b>: kein Schlüssel, keine Entschlüsselung."
        ],
        "flows": [
          "Byte 8 ⊕ 0x08"
        ]
      },
      {
        "title": "Der Server zahlt 900\u00a0$",
        "text": [
          "Der Server entschlüsselt und liest <code>amount=$900</code>. Nichts wirkt falsch: Die Bytes entschlüsseln sauber.",
          "Ohne <b>Integritäts</b>prüfung kann der Server eine bearbeitete Nachricht nicht von einer echten unterscheiden."
        ],
        "takeaway": "Verschlüsselung allein versteckt Daten; sie schützt sie nicht vor Änderungen.",
        "subs": {
          "srv": "zahlte amount=$900"
        },
        "metrics": [
          {
            "label": "Gesendet",
            "value": "100\u00a0$"
          },
          {
            "label": "Gezahlt",
            "value": "900\u00a0$"
          }
        ],
        "flows": [
          "Byte 8 ⊕ 0x08"
        ]
      },
      {
        "title": "AES-GCM: Der Tag fängt es ab",
        "text": [
          "Mit AES-GCM fügt die App einen 16-Byte-<b>Authentication Tag</b> hinzu, mit dem Schlüssel über den Ciphertext berechnet. Mallorys gekipptes Bit passt nicht mehr zum Tag, und einen neuen kann sie nicht erzeugen.",
          "Der Server prüft zuerst den Tag und lehnt die Nachricht ab."
        ],
        "takeaway": "Nimm authentifizierte Verschlüsselung (AEAD): Jedes geänderte Bit lässt die Tag-Prüfung scheitern.",
        "subs": {
          "app": "AES-GCM + 16-Byte-Tag",
          "srv": "Tag ✗ → abgelehnt"
        },
        "metrics": [
          {
            "label": "Gezahlt",
            "value": "0\u00a0$"
          },
          {
            "label": "Tag",
            "value": "128 Bit"
          }
        ],
        "flows": [
          "Daten + Tag",
          "geändert + alter Tag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine App verschlüsselt JSON nur mit AES-CTR. Ein Angreifer weiß, dass das Feld \"admin\":false an einem festen Offset steht. Was kann er tun?",
        "options": [
          "Nichts ohne den Schlüssel",
          "Bits kippen, um es in einen anderen Wert gleicher Länge zu ändern",
          "Das ganze JSON lesen",
          "Den Schlüssel aus dem Offset gewinnen"
        ],
        "why": "CTR ist formbar: Den Ciphertext mit (alt ⊕ neu) zu XORen ändert den Klartext vorhersagbar. Deshalb könnte ohne Schlüssel aus \"false\" ein \"true \" werden (gleiche Länge)."
      },
      {
        "q": "Warum stoppt AES-GCM die Änderung von 100\u00a0$ auf 900\u00a0$?",
        "options": [
          "Es nutzt einen anderen Keystream",
          "Es versteckt, wo der Betrag steht",
          "Der Empfänger prüft einen Tag mit Schlüssel über den Ciphertext, bevor er ihn nutzt",
          "Es verschlüsselt zweimal"
        ],
        "why": "Der Tag hängt von jedem Ciphertext-Bit und vom Schlüssel ab. Der Angreifer kann für die geänderte Nachricht keinen gültigen Tag berechnen, also wird sie abgelehnt."
      }
    ]
  },
  "chacha20-poly1305": {
    "title": "ChaCha20-Poly1305",
    "summary": "Ein günstiges Handy ohne AES-Hardware öffnet eine TLS-Verbindung mit ChaCha20-Poly1305: eine schnelle Software-Stromchiffre plus ein Einmal-MAC, verpackt als ein AEAD.",
    "nodes": {
      "phone": {
        "label": "Günstiges Handy",
        "sub": "keine AES-Befehle"
      },
      "cha": {
        "label": "ChaCha20",
        "sub": "20 Runden Add, Rotate, XOR",
        "tag": "Stromchiffre"
      },
      "poly": {
        "label": "Poly1305",
        "sub": "Einmal-MAC",
        "tag": "MAC"
      },
      "srv": {
        "label": "Webserver",
        "sub": "TLS 1.3"
      }
    },
    "edges": {
      "p-c": "Key, Nonce, Daten",
      "c-s": "Ciphertext",
      "c-p": "Einmal-Key",
      "p-s": "16-Byte-Tag"
    },
    "steps": [
      {
        "title": "Ein Handy ohne AES-Hardware",
        "text": [
          "Die meisten Laptop- und Flaggschiff-Chips haben <b>AES-Befehle</b>, also ist AES-GCM fast gratis. Dieses günstige Handy hat keine.",
          "In Software ist AES langsam, und die schnellen tabellenbasierten Versionen können über Cache-Timing Schlüsselbits verraten."
        ],
        "metrics": [
          {
            "label": "AES-Hardware",
            "value": "nein"
          },
          {
            "label": "Braucht",
            "value": "schnelles, sicheres AEAD"
          }
        ]
      },
      {
        "title": "ChaCha20 erzeugt den Keystream",
        "text": [
          "<b>ChaCha20</b> ist eine Stromchiffre. Sie mischt einen 256-Bit-Schlüssel, eine 96-Bit-Nonce und einen Blockzähler mit 20 Runden aus 32-Bit-Addition, Rotation und XOR.",
          "Heraus kommen 64-Byte-Keystream-Blöcke, die wie bei CTR mit den Daten geXORt werden."
        ],
        "metrics": [
          {
            "label": "Key",
            "value": "256 Bit"
          },
          {
            "label": "Nonce",
            "value": "96 Bit"
          }
        ]
      },
      {
        "title": "Poly1305 taggt genau diese Nachricht",
        "text": [
          "Der erste Block von ChaCha20 (Zähler 0) wird nicht für Daten genutzt; er wird ein frischer 32-Byte-Schlüssel für <b>Poly1305</b>.",
          "Poly1305 ist ein Einmal-MAC: Er macht aus Header und Ciphertext einen 16-Byte-Tag. Sein Schlüssel wird nie wiederverwendet, und genau das macht ihn sicher."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "128 Bit"
          }
        ]
      },
      {
        "title": "Ein Paket: authentifizierte Verschlüsselung",
        "text": [
          "Der Server baut den Poly1305-Schlüssel nach, berechnet den Tag neu und vergleicht. Ein einziges geändertes Bit irgendwo, und der Record wird vor dem Entschlüsseln verworfen.",
          "Chiffre plus MAC, in fester sicherer Reihenfolge kombiniert, ist ein <b>AEAD</b>."
        ],
        "takeaway": "ChaCha20-Poly1305 = Stromchiffre + Einmal-MAC, verkauft als ein AEAD.",
        "subs": {
          "srv": "Tag ✓ → entschlüsseln"
        }
      },
      {
        "title": "Warum Handys und VPNs es mögen",
        "text": [
          "Add, Rotate und XOR sind auf jeder CPU schnell und laufen in konstanter Zeit, also keine Tabellen und keine Timing-Leaks. Auf Chips ohne AES-Hardware schlägt es Software-AES-GCM deutlich.",
          "Es ist Standard in <b>TLS 1.3</b>, WireGuard und SSH. Dieselbe Regel wie bei GCM: Nie eine Nonce unter einem Schlüssel wiederholen."
        ],
        "takeaway": "Mit AES-Hardware AES-GCM; ohne ChaCha20-Poly1305. Beide sind AEADs.",
        "subs": {
          "phone": "wählt ChaCha20"
        },
        "metrics": [
          {
            "label": "Key / Nonce / Tag",
            "value": "256 / 96 / 128 Bit"
          },
          {
            "label": "Timing-Leaks",
            "value": "keine, by Design"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Woher bekommt Poly1305 seinen Schlüssel für jede Nachricht?",
        "options": [
          "Es nutzt direkt den ChaCha20-Schlüssel",
          "Aus dem ersten ChaCha20-Keystream-Block für diese Nonce",
          "Aus dem Zertifikat des Servers",
          "Es hat keinen Schlüssel"
        ],
        "why": "Block 0 von ChaCha20 unter der Nonce der Nachricht liefert einen frischen Einmalschlüssel. Poly1305 ist nur sicher, wenn jeder Schlüssel einmal genutzt wird."
      },
      {
        "q": "Ein Server unterstützt AES-256-GCM und ChaCha20-Poly1305. Was sollte ein einfaches Handy ohne AES-Befehle bevorzugen?",
        "options": [
          "AES-256-GCM: größer ist sicherer",
          "ChaCha20-Poly1305: schnell und in Software in konstanter Zeit",
          "Keins von beiden: AES-CBC nehmen",
          "Das mit der kürzeren Nonce"
        ],
        "why": "Beide sind starke AEADs. Ohne Hardware-AES ist ChaCha20-Poly1305 schneller und vermeidet Cache-Timing-Leaks, deshalb bevorzugen solche TLS-Clients es."
      }
    ]
  },
  "padding-oracle": {
    "title": "Das Padding-Orakel",
    "summary": "Ein Server, der auf „falsches Padding“ anders antwortet als auf „falsche Session“, lässt einen Angreifer ein AES-CBC-Cookie Byte für Byte entschlüsseln, ohne Schlüssel.",
    "nodes": {
      "att": {
        "label": "Angreifer",
        "sub": "hat ein Opfer-Cookie kopiert",
        "tag": "Angreifer"
      },
      "srv": {
        "label": "Webserver",
        "sub": "AES-CBC-Session-Cookie"
      },
      "pad": {
        "label": "PKCS#7-Padding",
        "sub": "3 Bytes fehlen → 03 03 03"
      },
      "res": {
        "label": "Cookie-Klartext",
        "sub": "48 Bytes, alle unbekannt"
      }
    },
    "edges": {
      "a-r": "Byte für Byte"
    },
    "steps": [
      {
        "title": "Ein verschlüsseltes Cookie",
        "text": [
          "Eine Website hält die Session in einem Cookie: 48 Bytes, mit AES-CBC verschlüsselt, plus ein IV (der zufällige Startblock von CBC). Der Angreifer hat das Cookie eines Opfers kopiert, kann es aber nicht lesen.",
          "Der Server entschlüsselt jedes Cookie, das man ihm schickt. Damit ist er ein kostenloser <b>Entschlüsselungsdienst</b>, wenn er zu viel redet."
        ],
        "metrics": [
          {
            "label": "Cookie",
            "value": "3 Blöcke · 48 Bytes"
          },
          {
            "label": "Key bekannt",
            "value": "nein"
          }
        ],
        "flows": [
          "Cookie"
        ]
      },
      {
        "title": "CBC braucht Padding",
        "text": [
          "CBC arbeitet mit vollen 16-Byte-Blöcken, also wird der letzte Block mit <b>Padding</b> aufgefüllt: N fehlende Bytes werden zu N Kopien des Bytes N.",
          "Nach dem Entschlüsseln prüft der Server zuerst dieses Padding."
        ],
        "flows": [
          "letzter Block"
        ],
        "callout": "endet 03 03 03 ✓ · endet 03 07 03 ✗"
      },
      {
        "title": "Zwei verschiedene Fehler",
        "text": [
          "Kaputtes Padding liefert „padding error“. Gültiges Padding mit Müll darin liefert „invalid session“.",
          "Diese zwei Antworten verraten eine Tatsache über die entschlüsselten Bytes. Ein Server, der sie verrät, ist ein <b>Padding-Orakel</b>."
        ],
        "takeaway": "Jeder beobachtbare Unterschied (Meldung, Statuscode, Timing) kann das Orakel sein.",
        "flows": [
          "verändertes Cookie",
          "padding error"
        ],
        "callout": "500 padding error  vs.  403 invalid session"
      },
      {
        "title": "Ein Byte raten, bis zu 256 Versuche",
        "text": [
          "Bei CBC wird der vorherige Ciphertext-Block in den nächsten Klartext geXORt. Der Angreifer ändert dessen letztes Byte und probiert 0 bis 255.",
          "Wenn die Antwort auf „invalid session“ umspringt, wurde dieses Byte zu <code>01</code> entschlüsselt: gültiges Padding. Ein XOR liefert dann das <b>echte Klartext-Byte</b>."
        ],
        "subs": {
          "res": "47 unbekannt · 1 Byte gefunden"
        },
        "metrics": [
          {
            "label": "Requests für dieses Byte",
            "value": "≤ 256"
          }
        ],
        "flows": [
          "rate 0x00…0xff",
          "invalid session",
          "1 Byte"
        ]
      },
      {
        "title": "Für jedes Byte wiederholen",
        "text": [
          "Als Nächstes zielt der Angreifer auf Padding <code>02 02</code>, dann <code>03 03 03</code>, jedes Mal ein Byte weiter nach links, Block für Block.",
          "Das ganze Cookie fällt in höchstens 48 × 256 = 12.288 Requests: Minuten <b>automatisierten</b> Traffics."
        ],
        "subs": {
          "res": "user=ana;role=admin;sid=8f1c…"
        },
        "metrics": [
          {
            "label": "Max. Requests",
            "value": "12.288"
          },
          {
            "label": "Key nötig",
            "value": "nein"
          }
        ],
        "flows": [
          null,
          null,
          "nächstes Byte"
        ]
      },
      {
        "title": "Die Lösung: zuerst einen Tag prüfen",
        "text": [
          "Mit einem AEAD wie AES-GCM gibt es kein Padding, und der Tag wird vor dem Entschlüsseln geprüft. Jedes manipulierte Cookie scheitert gleich, also gibt es nichts zu lernen.",
          "Gib außerdem für jeden Fehler einen <b>einheitlichen Fehler</b> mit gleichem Timing zurück."
        ],
        "takeaway": "Authentifizieren vor dem Entschlüsseln, und jedes Mal gleich scheitern.",
        "subs": {
          "srv": "AES-GCM: Tag zuerst geprüft"
        },
        "metrics": [
          {
            "label": "Verschiedene Fehler",
            "value": "1"
          },
          {
            "label": "Verratene Bytes",
            "value": "0"
          }
        ],
        "flows": [
          "verändertes Cookie",
          "Tag ✗ (immer)"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ein CBC-Server liefert HTTP 500 bei falschem Padding und HTTP 200 mit „bitte einloggen“ bei falscher Session. Ist das ein Padding-Orakel?",
        "options": [
          "Nein: Keine der Meldungen erwähnt Padding",
          "Ja: Die Statuscodes unterscheiden sich, mehr braucht der Angreifer nicht",
          "Nur wenn der Angreifer den Schlüssel kennt",
          "Nein: HTTPS versteckt den Statuscode"
        ],
        "why": "Das Orakel ist jeder beobachtbare Unterschied zwischen „Padding ungültig“ und „Padding gültig“. Verschiedene Codes, Meldungen oder Antwortzeiten zählen alle."
      },
      {
        "q": "Wie viele Requests braucht es höchstens ungefähr, um ein 32-Byte-CBC-Cookie über ein Padding-Orakel zu entschlüsseln?",
        "options": [
          "32",
          "256",
          "8.192",
          "2¹²⁸"
        ],
        "why": "Bis zu 256 Versuche pro Byte: 32 × 256 = 8.192. Byte für Byte macht aus einer unmöglichen Suche eine kleine."
      }
    ]
  }
});
