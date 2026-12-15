// Deutsch: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "aes-blocks": {
    "title": "AES verschlüsselt 16-Byte-Blöcke",
    "summary": "Ein 1-MB-Bericht wird zu 65.536 Blöcken à 16 Bytes; AES macht unter dem Schlüssel aus jedem einen anderen 16-Byte-Block, in 10, 12 oder 14 Runden.",
    "nodes": {
      "file": {
        "label": "Report.pdf",
        "sub": "1\u00a0MB = 1.048.576 Bytes"
      },
      "p1": {
        "label": "P1",
        "tag": "16 Bytes"
      },
      "p2": {
        "label": "P2"
      },
      "p3": {
        "label": "P3"
      },
      "pd": {
        "label": "…"
      },
      "pn": {
        "label": "P65.536"
      },
      "key": {
        "label": "Key",
        "sub": "128 Bit"
      },
      "aes": {
        "label": "AES",
        "sub": "16 Bytes rein, 16 raus",
        "tag": "Blockchiffre"
      },
      "rounds": {
        "label": "Eine AES-Runde",
        "sub": "SubBytes → ShiftRows → MixColumns → AddRoundKey"
      },
      "c1": {
        "label": "C1"
      },
      "c2": {
        "label": "C2"
      },
      "c3": {
        "label": "C3"
      },
      "cd": {
        "label": "…"
      },
      "cn": {
        "label": "C65.536"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Eine 1-MB-Datei, eine 16-Byte-Maschine",
        "text": [
          "Du sollst einen 1-MB-Bericht mit AES verschlüsseln. AES sieht nie eine Datei: Es nimmt immer genau 16 Bytes (128 Bit) auf einmal.",
          "Dieses feste Stück ist die <b>Blockgröße</b>."
        ],
        "metrics": [
          {
            "label": "Datei",
            "value": "1.048.576 Bytes"
          },
          {
            "label": "AES-Block",
            "value": "16 Bytes"
          }
        ]
      },
      {
        "title": "Die Datei in Blöcke schneiden",
        "text": [
          "Teile die Datei in 16-Byte-<b>Blöcke</b>: 1.048.576 ÷ 16 = 65.536 Stück.",
          "Eine Datei, deren Größe kein Vielfaches von 16 ist, bekommt Padding oder einen Modus, der keins braucht."
        ],
        "metrics": [
          {
            "label": "Blöcke",
            "value": "65.536"
          }
        ],
        "flows": [
          "teilen"
        ]
      },
      {
        "title": "Ein Block rein, ein Block raus",
        "text": [
          "Block P1 und der Schlüssel gehen in AES; heraus kommt Block C1, wieder genau 16 Bytes.",
          "Eine <b>Blockchiffre</b> ist ein Mischen aller 2<sup>128</sup> möglichen Blöcke mit Schlüssel: Jeder Schlüssel wählt ein umkehrbares Mischen, also macht derselbe Schlüssel aus C1 wieder P1."
        ],
        "takeaway": "Gleiche Größe rein und raus; nur der Schlüssel kann es umkehren.",
        "flows": [
          "P1",
          "Key",
          "C1"
        ],
        "callout": "C1 = 3f a9 07 c2 … (16 Bytes)"
      },
      {
        "title": "Innen: dieselbe Runde, wiederholt",
        "text": [
          "AES verwürfelt einen Block in <b>Runden</b>: Bytes ersetzen, Zeilen verschieben, Spalten mischen, einen Rundenschlüssel addieren. Ein längerer Schlüssel bekommt mehr Runden.",
          "Der Block bleibt bei jeder Schlüssellänge 16 Bytes; nur Schlüssel und Rundenzahl ändern sich."
        ],
        "subs": {
          "key": "128, 192 oder 256 Bit",
          "aes": "AES-128: 10 Runden"
        },
        "metrics": [
          {
            "label": "AES-128",
            "value": "10 Runden"
          },
          {
            "label": "AES-192",
            "value": "12 Runden"
          },
          {
            "label": "AES-256",
            "value": "14 Runden"
          }
        ],
        "flows": [
          "Rundenschlüssel"
        ]
      },
      {
        "title": "Jetzt 65.536-mal",
        "text": [
          "Jeder Block geht durch dasselbe AES mit demselben Schlüssel. Mit AES-Befehlen in der CPU dauert das ganze Megabyte etwa eine Millisekunde oder weniger.",
          "Wie die Blöcke verbunden werden, regelt ein <b>Betriebsmodus</b>: die nächsten Lektionen."
        ],
        "takeaway": "AES ist eine 16-Byte-Maschine; ein Modus macht daraus eine Dateichiffre.",
        "metrics": [
          {
            "label": "AES-Aufrufe",
            "value": "65.536"
          },
          {
            "label": "Ausgabe",
            "value": "1.048.576 Bytes"
          }
        ],
        "flows": [
          "P2",
          "P3",
          "P65.536",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Du wechselst von AES-128 zu AES-256. Was ändert sich?",
        "options": [
          "Der Block wächst auf 32 Bytes",
          "Der Schlüssel wächst auf 256 Bit, und die Runden steigen von 10 auf 14",
          "Der Ciphertext wird doppelt so lang",
          "Nichts: Die Namen sind Marketing"
        ],
        "why": "AES nutzt immer 16-Byte-Blöcke. Die Zahl im Namen ist die Schlüssellänge, die auch die Rundenzahl festlegt: 10, 12 oder 14."
      },
      {
        "q": "Wie viele 16-Byte-AES-Blöcke hat eine Nachricht mit 64\u00a0KB (65.536 Bytes)?",
        "options": [
          "4.096",
          "65.536",
          "1.024",
          "16"
        ],
        "why": "Teile die Größe durch die Blockgröße: 65.536 ÷ 16 = 4.096 Blöcke."
      }
    ]
  },
  "ecb-leaks": {
    "title": "ECB verrät Muster",
    "summary": "Ein winziges Smiley-Icon, Block für Block im ECB-Modus verschlüsselt, zeigt immer noch sein Lächeln; CTR macht daraus Rauschen.",
    "nodes": {
      "l00": {
        "label": "00"
      },
      "e00": {
        "label": "c4"
      },
      "t00": {
        "label": "9b"
      },
      "l01": {
        "label": "FF"
      },
      "e01": {
        "label": "7e"
      },
      "t01": {
        "label": "41"
      },
      "l02": {
        "label": "00"
      },
      "e02": {
        "label": "c4"
      },
      "t02": {
        "label": "e7"
      },
      "l03": {
        "label": "FF"
      },
      "e03": {
        "label": "7e"
      },
      "t03": {
        "label": "0d"
      },
      "l04": {
        "label": "00"
      },
      "e04": {
        "label": "c4"
      },
      "t04": {
        "label": "5a"
      },
      "l10": {
        "label": "00"
      },
      "e10": {
        "label": "c4"
      },
      "t10": {
        "label": "c3"
      },
      "l11": {
        "label": "FF"
      },
      "e11": {
        "label": "7e"
      },
      "t11": {
        "label": "28"
      },
      "l12": {
        "label": "00"
      },
      "e12": {
        "label": "c4"
      },
      "t12": {
        "label": "f6"
      },
      "l13": {
        "label": "FF"
      },
      "e13": {
        "label": "7e"
      },
      "t13": {
        "label": "73"
      },
      "l14": {
        "label": "00"
      },
      "e14": {
        "label": "c4"
      },
      "t14": {
        "label": "b0"
      },
      "l20": {
        "label": "00"
      },
      "e20": {
        "label": "c4"
      },
      "t20": {
        "label": "1e"
      },
      "l21": {
        "label": "00"
      },
      "e21": {
        "label": "c4"
      },
      "t21": {
        "label": "8c"
      },
      "l22": {
        "label": "00"
      },
      "e22": {
        "label": "c4"
      },
      "t22": {
        "label": "64"
      },
      "l23": {
        "label": "00"
      },
      "e23": {
        "label": "c4"
      },
      "t23": {
        "label": "d9"
      },
      "l24": {
        "label": "00"
      },
      "e24": {
        "label": "c4"
      },
      "t24": {
        "label": "37"
      },
      "l30": {
        "label": "FF"
      },
      "e30": {
        "label": "7e"
      },
      "t30": {
        "label": "a2"
      },
      "l31": {
        "label": "00"
      },
      "e31": {
        "label": "c4"
      },
      "t31": {
        "label": "5f"
      },
      "l32": {
        "label": "00"
      },
      "e32": {
        "label": "c4"
      },
      "t32": {
        "label": "06"
      },
      "l33": {
        "label": "00"
      },
      "e33": {
        "label": "c4"
      },
      "t33": {
        "label": "eb"
      },
      "l34": {
        "label": "FF"
      },
      "e34": {
        "label": "7e"
      },
      "t34": {
        "label": "91"
      },
      "l40": {
        "label": "00"
      },
      "e40": {
        "label": "c4"
      },
      "t40": {
        "label": "4c"
      },
      "l41": {
        "label": "FF"
      },
      "e41": {
        "label": "7e"
      },
      "t41": {
        "label": "b8"
      },
      "l42": {
        "label": "FF"
      },
      "e42": {
        "label": "7e"
      },
      "t42": {
        "label": "2d"
      },
      "l43": {
        "label": "FF"
      },
      "e43": {
        "label": "7e"
      },
      "t43": {
        "label": "70"
      },
      "l44": {
        "label": "00"
      },
      "e44": {
        "label": "c4"
      },
      "t44": {
        "label": "f3"
      },
      "enc": {
        "label": "AES",
        "sub": "ECB-Modus"
      }
    },
    "edges": {},
    "groups": {
      "gl": "Klartext: 25 Blöcke",
      "ge": "ECB-Ciphertext",
      "gt": "CTR-Ciphertext"
    },
    "steps": [
      {
        "title": "Ein Icon aus Blöcken",
        "text": [
          "Hier ist ein winziges 5×5-Icon. Jede Zelle steht für einen 16-Byte-Block: Hintergrundblöcke bestehen nur aus <code>00</code>-Bytes, Tintenblöcke nur aus <code>FF</code>.",
          "Das Bild hat also nur zwei verschiedene Blöcke. Diese <b>Wiederholung</b> ist in echten Dateien normal."
        ],
        "metrics": [
          {
            "label": "Blöcke",
            "value": "25"
          },
          {
            "label": "Verschiedene Blöcke",
            "value": "2"
          }
        ]
      },
      {
        "title": "ECB: jeder Block für sich",
        "text": [
          "Der einfachste Modus, <b>ECB</b> (Electronic Codebook), verschlüsselt jeden Block einzeln mit demselben Schlüssel.",
          "Jeder <code>00</code>-Block wird zu <code>c4…</code> und jeder <code>FF</code>-Block zu <code>7e…</code>. Gleiche Eingabe, gleiche Ausgabe, jedes Mal."
        ],
        "flows": [
          "00…",
          "c4…"
        ]
      },
      {
        "title": "Das Lächeln übersteht die Verschlüsselung",
        "text": [
          "Niemand kann <code>7e…</code> ohne Schlüssel lesen. Aber jeder sieht, wo die gleichen Blöcke liegen, und der Umriss ist das <b>Leak</b>.",
          "Dasselbe passiert mit wiederholten Datensätzen in einer Datenbank oder festen Headern in einer Datei."
        ],
        "takeaway": "ECB versteckt die Bytes, aber nicht, welche Blöcke gleich sind.",
        "metrics": [
          {
            "label": "Verschiedene Ciphertext-Blöcke",
            "value": "2"
          },
          {
            "label": "Lächeln sichtbar",
            "value": "ja"
          }
        ]
      },
      {
        "title": "CTR: jede Position bekommt ihren Wert",
        "text": [
          "Im <b>CTR</b>-Modus wird jeder Block mit einem anderen Zählerwert gemischt, bevor er zu Ciphertext wird (CBC verkettet stattdessen den vorherigen Block).",
          "Die 16 gleichen Hintergrundblöcke werden jetzt zu 16 unabhängigen Ciphertexten. Das Lächeln ist weg."
        ],
        "subs": {
          "enc": "CTR-Modus"
        },
        "metrics": [
          {
            "label": "Verschiedene Ciphertext-Blöcke",
            "value": "25"
          },
          {
            "label": "Lächeln sichtbar",
            "value": "nein"
          }
        ],
        "flows": [
          "00…",
          "1e…"
        ]
      },
      {
        "title": "Regel: nie ECB nutzen",
        "text": [
          "Bibliotheken bieten ECB immer noch an, oft als Standard, wenn kein Modus angegeben ist. Wähle einen <b>authentifizierten Modus</b> wie AES-GCM, der auf CTR aufbaut."
        ],
        "takeaway": "Gleiche Klartextblöcke dürfen keine gleichen Ciphertext-Blöcke ergeben.",
        "metrics": [
          {
            "label": "ECB",
            "value": "meiden"
          },
          {
            "label": "GCM",
            "value": "nutzen"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Tabelle speichert das Land jedes Kunden, verschlüsselt mit AES-ECB unter einem Schlüssel. Was kann ein Angreifer mit der Tabelle erfahren?",
        "options": [
          "Nichts: AES ist sicher",
          "Welche Kunden dasselbe Land haben, und wie viele pro Land",
          "Den Schlüssel",
          "Nur die Zahl der Zeilen"
        ],
        "why": "ECB bildet gleiche Klartextblöcke auf gleiche Ciphertext-Blöcke ab, also erscheinen gleiche Länder als gleiche Ciphertexte und lassen sich zählen."
      },
      {
        "q": "Warum versteckt der CTR-Modus das Lächeln?",
        "options": [
          "Er nutzt einen längeren Schlüssel",
          "Er komprimiert das Bild zuerst",
          "Jede Blockposition bekommt einen anderen Zähler, also werden gleiche Blöcke unterschiedlich verschlüsselt",
          "Er überspringt die Hintergrundblöcke"
        ],
        "why": "Der Zähler macht jede Position einzigartig. Gleiche Klartextblöcke an verschiedenen Positionen ergeben keinen gleichen Ciphertext mehr."
      }
    ]
  },
  "ctr-mode": {
    "title": "CTR-Modus: ein Keystream",
    "summary": "CTR verschlüsselt einen Zähler zu einem Keystream und XORt ihn mit den Daten, also kann ein Player zu Minute 40 eines verschlüsselten Films springen, ohne die ersten 40 Minuten anzufassen.",
    "nodes": {
      "ctr": {
        "label": "Zählerblock",
        "sub": "Nonce ‖ 0"
      },
      "aes": {
        "label": "AES",
        "sub": "derselbe Key"
      },
      "ks": {
        "label": "Keystream",
        "sub": "Block 0 · 16 Bytes"
      },
      "pt": {
        "label": "Filmdaten",
        "sub": "Klartextblock 0"
      },
      "xor": {
        "label": "XOR",
        "sub": "Bit für Bit"
      },
      "ct": {
        "label": "Ciphertext",
        "sub": "Block 0"
      },
      "player": {
        "label": "Videoplayer",
        "sub": "springe zu 40:00"
      }
    },
    "edges": {
      "pl-c": "springen"
    },
    "steps": [
      {
        "title": "Einen Zähler verschlüsseln, nicht den Film",
        "text": [
          "Ein Streamingdienst speichert einen 90-Minuten-Film, 1,35\u00a0GB, mit AES verschlüsselt. Im <b>CTR-Modus</b> sieht AES den Film nie.",
          "Stattdessen verschlüsselt es einen Zählerblock: eine für diesen Film eindeutige Nonce, gefolgt von einer Blocknummer ab 0."
        ],
        "metrics": [
          {
            "label": "Film",
            "value": "90 Min. · 1,35\u00a0GB"
          }
        ],
        "flows": [
          "Nonce ‖ 0"
        ]
      },
      {
        "title": "Die Ausgabe ist ein Keystream",
        "text": [
          "AES macht aus dem Zählerblock 16 zufällig aussehende Bytes. Ohne Schlüssel kann sie niemand vorhersagen.",
          "Diese Bytes sind der <b>Keystream</b>: ein One-Time-Pad auf Abruf."
        ],
        "flows": [
          "Nonce ‖ 0",
          "Keystream"
        ],
        "callout": "7f 0c 9e 31 … (16 Bytes)"
      },
      {
        "title": "Keystream mit den Daten XORen",
        "text": [
          "Ciphertext = Filmblock <b>XOR</b> Keystream. XOR kippt jedes Datenbit dort, wo der Keystream eine 1 hat.",
          "Entschlüsseln ist dieselbe Operation: Ciphertext mit demselben Keystream XORen, und der Film ist zurück."
        ],
        "takeaway": "CTR macht aus einer Blockchiffre eine Stromchiffre.",
        "flows": [
          "Keystream",
          "Filmbytes",
          "Ciphertext"
        ],
        "callout": "Daten 0110 ⊕ Keystream 1100 = 1010"
      },
      {
        "title": "Blöcke warten nicht aufeinander",
        "text": [
          "Block 1 nutzt Zähler 1, Block 2 Zähler 2 und so weiter. Kein Block hängt von einem anderen ab, also können acht CPU-Kerne gleichzeitig Keystream erzeugen.",
          "CTR ist <b>parallel</b>, und die Daten brauchen kein Padding."
        ],
        "subs": {
          "ctr": "Nonce ‖ 0, 1, 2, …",
          "ks": "Blöcke 0, 1, 2, …"
        },
        "metrics": [
          {
            "label": "Filmblöcke",
            "value": "84.375.000"
          },
          {
            "label": "Reihenfolge nötig",
            "value": "keine"
          }
        ],
        "flows": [
          "1, 2, 3…",
          null
        ]
      },
      {
        "title": "Direkt zu Minute 40 springen",
        "text": [
          "Der Zuschauer springt zu 40:00. Bei 15\u00a0MB pro Minute ist das Byte 600.000.000, also Block 37.500.000.",
          "Der Player setzt den Zähler auf 37.500.000 und entschlüsselt ab dort. Die ersten 40 Minuten werden nie angefasst. CTR ist <b>seekable</b>."
        ],
        "takeaway": "Jeder Block ist direkt erreichbar: einfach seinen Zähler berechnen. Die Nonce darf sich nie wiederholen, wie die nächste Lektion zeigt.",
        "subs": {
          "ctr": "Nonce ‖ 37.500.000",
          "ks": "Block 37.500.000",
          "pt": "verschl. Block 37.500.000",
          "xor": "ergibt Film bei 40:00"
        },
        "metrics": [
          {
            "label": "Übersprungene Blöcke",
            "value": "37.500.000"
          },
          {
            "label": "Vorher entschlüsselt",
            "value": "0 Bytes"
          }
        ],
        "flows": [
          "40:00",
          "Nonce ‖ 37.500.000",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Was geht im CTR-Modus tatsächlich durch die AES-Blockchiffre?",
        "options": [
          "Die Klartextblöcke",
          "Der Ciphertext des vorherigen Blocks",
          "Blöcke aus Nonce ‖ Zähler",
          "Der Schlüssel selbst"
        ],
        "why": "CTR verschlüsselt Zählerblöcke zu Keystream; die Daten treffen die AES-Ausgabe nur über XOR."
      },
      {
        "q": "Ein verschlüsseltes 1,6-GB-Log nutzt CTR. Du brauchst die Bytes 800.000.000 bis 800.000.015. Welchen Block entschlüsselst du?",
        "options": [
          "Block 50.000.000, direkt",
          "Alle Blöcke von 0 bis 50.000.000",
          "Block 800.000.000",
          "Du musst die ganze Datei entschlüsseln"
        ],
        "why": "800.000.000 ÷ 16 = 50.000.000. Setz den Zähler dorthin und erzeuge einen Block Keystream; CTR braucht nichts davor."
      }
    ]
  },
  "nonce-reuse": {
    "title": "Nie eine Nonce wiederverwenden",
    "summary": "Eine Chat-App schickt zwei Nachrichten mit demselben Schlüssel und derselben Nonce; XOR der Ciphertexte hebt den Keystream auf, und eine erratene Nachricht verrät die andere.",
    "nodes": {
      "p1": {
        "label": "Nachricht 1",
        "sub": "„Hallo, Ben!“"
      },
      "ks": {
        "label": "Keystream K",
        "sub": "AES-CTR(Key, Nonce 7)"
      },
      "p2": {
        "label": "Nachricht 2",
        "sub": "„PIN ist 4417“"
      },
      "c1": {
        "label": "Ciphertext 1",
        "sub": "C1 = P1 ⊕ K"
      },
      "eve": {
        "label": "Eve",
        "sub": "zeichnet Traffic auf",
        "tag": "Angreifer"
      },
      "c2": {
        "label": "Ciphertext 2",
        "sub": "C2 = P2 ⊕ K"
      },
      "res": {
        "label": "C1 ⊕ C2",
        "sub": "= P1 ⊕ P2 (K fällt weg)"
      }
    },
    "edges": {
      "p1-c1": "⊕ K",
      "p2-c2": "⊕ K"
    },
    "steps": [
      {
        "title": "Nachricht 1 geht raus",
        "text": [
          "Eine Chat-App verschlüsselt mit AES-CTR. Nachricht 1, „Hallo, Ben!“, wird mit dem Keystream K aus Schlüssel und <b>Nonce</b> 7 geXORt.",
          "Eine Nonce ist eine „Number used once“. Hier setzt ein Bug sie nach jedem Neustart der App auf 7 zurück."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7"
          }
        ],
        "flows": [
          "K",
          "P1"
        ]
      },
      {
        "title": "Die App startet neu; wieder dieselbe Nonce",
        "text": [
          "Nachricht 2, „PIN ist 4417“, wird mit demselben Schlüssel und Nonce 7 verschlüsselt. Gleiche Eingaben für AES, also <b>derselbe Keystream</b> K.",
          "Jeder Ciphertext allein ist weiterhin unlesbar."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7 (wieder)"
          }
        ],
        "flows": [
          "gleiches K",
          "P2"
        ]
      },
      {
        "title": "Eve zeichnet beide Ciphertexte auf",
        "text": [
          "Eve sitzt im Netzwerk und speichert C1 und C2. Sie hat keinen Schlüssel, und jeder sieht aus wie Zufallsbytes.",
          "Aber sie bemerkt dieselbe Nonce in beiden Paket-Headern: eine <b>Nonce-Wiederverwendung</b>."
        ],
        "subs": {
          "eve": "hat C1, C2, 2× Nonce 7"
        },
        "flows": [
          "C1",
          "C2"
        ]
      },
      {
        "title": "Beide XORen, und der Schlüssel verschwindet",
        "text": [
          "Eve XORt C1 mit C2. Da K ⊕ K = 0, hebt sich der Keystream komplett auf.",
          "Übrig bleibt <b>P1 ⊕ P2</b>: die beiden Klartexte vermischt, ganz ohne Schlüssel."
        ],
        "takeaway": "Ein wiederverwendeter Keystream entfernt die Verschlüsselung zwischen den beiden Nachrichten.",
        "flows": [
          "C1 ⊕ C2"
        ],
        "callout": "(P1⊕K) ⊕ (P2⊕K) = P1 ⊕ P2"
      },
      {
        "title": "Ein Treffer öffnet die andere",
        "text": [
          "Nachricht 1 ist die Standardbegrüßung der App, also rät Eve „Hallo, Ben!“. Das in P1 ⊕ P2 hineingeXORt ergibt P2: „PIN ist 4417“.",
          "Das ist ein <b>Known-Plaintext</b>-Angriff; selbst teilweise Treffer verraten die passenden Stellen."
        ],
        "subs": {
          "res": "⊕ „Hallo, Ben!“ = „PIN ist 4417“"
        },
        "metrics": [
          {
            "label": "Key gewonnen",
            "value": "nein"
          },
          {
            "label": "Nachricht 2 gelesen",
            "value": "ja"
          }
        ]
      },
      {
        "title": "Die Lösung: frische Nonce pro Nachricht",
        "text": [
          "Nutze unter einem Schlüssel pro Nachricht eine <b>eindeutige Nonce</b>: einen Zähler, der Neustarts überlebt, oder Zufall. Die Nonce von AES-GCM hat 96 Bit; mit zufälligen Nonces ist nach 2<sup>32</sup> Nachrichten pro Schlüssel Schluss.",
          "XChaCha20, eine ChaCha20-Variante (Schritt 7), hat eine 192-Bit-Nonce, also sind zufällige sicher."
        ],
        "takeaway": "Gleicher Schlüssel + gleiche Nonce = gleicher Keystream. Lass das Paar nie wiederkehren.",
        "subs": {
          "ks": "Nonce 7, dann 8, 9, …",
          "c1": "C1 = P1 ⊕ K7",
          "c2": "C2 = P2 ⊕ K8"
        },
        "metrics": [
          {
            "label": "GCM-Nonce",
            "value": "96 Bit"
          },
          {
            "label": "Limit Zufalls-Nonce",
            "value": "2³² Nachr./Key"
          }
        ],
        "flows": [
          "K7",
          "K8"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Zwei Dateien wurden mit AES-CTR unter demselben Schlüssel und derselben Nonce verschlüsselt. Du kennst Datei A. Was erfährst du über Datei B?",
        "options": [
          "Nichts ohne den Schlüssel",
          "Nur ihre Länge",
          "Ganz B, soweit A reicht",
          "Den Schlüssel selbst"
        ],
        "why": "C_A ⊕ C_B = A ⊕ B. XORe das bekannte A hinein, und du bekommst B für jedes Byte, wo A existiert. Der Schlüssel bleibt versteckt, wird aber nicht mehr gebraucht."
      },
      {
        "q": "Welches Nonce-Schema ist für AES-GCM unter einem Schlüssel sicher?",
        "options": [
          "Ein Zähler auf der Festplatte, der Neustarts überlebt",
          "Die aktuelle Zeit in Sekunden",
          "Immer 0, da der Schlüssel geheim ist",
          "Die Länge der Nachricht"
        ],
        "why": "Die Nonce muss nur pro Schlüssel eindeutig sein. Ein persistenter Zähler garantiert das; Zeitstempel wiederholen sich innerhalb einer Sekunde, und Konstanten wiederholen sich jedes Mal."
      }
    ]
  }
});
