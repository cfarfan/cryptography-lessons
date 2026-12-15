// Deutsch: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "ecc-points": {
    "title": "Punkte auf einer Kurve",
    "summary": "Ein Private Key ist eine Zahl k, und der Public Key ist der Punkt k·G: leicht zu berechnen, praktisch nicht umkehrbar und etwa 12-mal kleiner als ein gleich starker RSA-Schlüssel.",
    "nodes": {
      "k": {
        "label": "Private Key k",
        "sub": "Spiel: k = 7",
        "tag": "geheim"
      },
      "g": {
        "label": "Basispunkt G",
        "sub": "Spiel: (15, 13)",
        "tag": "öffentlich"
      },
      "mul": {
        "label": "k·G rechnen",
        "sub": "G k-mal zu sich addieren",
        "tag": "Mathe"
      },
      "pub": {
        "label": "Public Key P",
        "sub": "Spiel: 7·G = (10, 15)",
        "tag": "öffentlich"
      },
      "eve": {
        "label": "Angreifer",
        "sub": "kennt G und P",
        "tag": "Angreifer"
      },
      "curve": {
        "label": "Spielkurve",
        "sub": "y² = x³ + 7, mod 17 · 18 Punkte"
      },
      "rsa": {
        "label": "RSA-3072-Key",
        "sub": "Modulus: 384 Bytes",
        "tag": "gleich stark"
      }
    },
    "edges": {
      "k-m": "k",
      "g-m": "G",
      "m-p": "k·G",
      "p-e": "P",
      "e-k": "k = ?"
    },
    "steps": [
      {
        "title": "Eine Kurve ist eine Menge von Punkten",
        "text": [
          "Eine <b>elliptische Kurve</b> sind alle Punkte (x, y), die eine Gleichung wie y² = x³ + 7 lösen, wobei alles modulo einer Primzahl gerechnet wird.",
          "Unsere Spielkurve nutzt die Primzahl 17 und hat nur 18 Punkte. Alle einigen sich auf einen öffentlichen Startpunkt, G = (15, 13)."
        ],
        "metrics": [
          {
            "label": "Spiel-Primzahl",
            "value": "17"
          },
          {
            "label": "Punkte",
            "value": "18"
          }
        ]
      },
      {
        "title": "Public Key = k mal G",
        "text": [
          "Zwei Punkte lassen sich zu einem dritten Punkt auf der Kurve addieren. G k-mal zu sich selbst addiert schreibt man k·G.",
          "Dein <b>Private Key</b> ist einfach die Zahl k. Dein Public Key ist der Punkt P = k·G. Mit dem Spiel-k = 7 ist P = (10, 15)."
        ],
        "takeaway": "Private Key: eine Zahl. Public Key: ein Punkt.",
        "flows": [
          "7",
          "G",
          "(10, 15)"
        ]
      },
      {
        "title": "Schnell: Double-and-Add",
        "text": [
          "Echte Schlüssel sind 256-Bit-Zahlen, etwa 10⁷⁷. G so oft zu addieren würde nie fertig.",
          "<b>Double-and-Add</b> verdoppelt G immer wieder (2G, 4G, 8G…) und addiert die, die zu den Bits von k passen. Das sind etwa 256 Verdopplungen plus etwa 128 Additionen (≈ 384 Punktschritte): deutlich unter einer Millisekunde."
        ],
        "subs": {
          "k": "eine 256-Bit-Zahl",
          "g": "durch Kurve festgelegt",
          "mul": "~256 Verdopplungen + Adds",
          "pub": "ein Punkt (x, y)"
        },
        "metrics": [
          {
            "label": "Punktschritte",
            "value": "~384"
          },
          {
            "label": "Zeit",
            "value": "< 1\u00a0ms"
          }
        ],
        "flows": [
          "256-Bit-k",
          "P"
        ],
        "callout": "Spiel: 7 = 4 + 2 + 1, also 7·G = 4G + 2G + G"
      },
      {
        "title": "Schwer: von P zurück zu k",
        "text": [
          "Ein Angreifer sieht G und P und will k. Das ist das Problem des <b>diskreten Logarithmus auf elliptischen Kurven</b>.",
          "Punkte springen ohne Muster über die Kurve, also gibt es keine Abkürzung. Der beste bekannte Angriff braucht auf einer 256-Bit-Kurve etwa 2¹²⁸ Schritte."
        ],
        "takeaway": "k → P ist schnell; P → k ist außer Reichweite. Diese Lücke ist der ganze Trick.",
        "metrics": [
          {
            "label": "Vorwärts",
            "value": "< 1\u00a0ms"
          },
          {
            "label": "Rückwärts",
            "value": "~2¹²⁸ Schritte"
          }
        ],
        "flows": [
          "P",
          "k?"
        ]
      },
      {
        "title": "Gleiche Stärke, viel kleinere Schlüssel",
        "text": [
          "Eine 256-Bit-Kurve bietet etwa <b>128 Bit Sicherheit</b>, ungefähr so viel wie RSA mit einem 3072-Bit-Modulus.",
          "Der Public Key auf der Kurve passt in etwa 32 Bytes; der RSA-Modulus braucht 384. Kleinere Schlüssel heißen kleinere Handshakes und Zertifikate."
        ],
        "takeaway": "ECC: Sicherheit auf RSA-Niveau mit Schlüsseln von etwa einem Zehntel der Größe.",
        "subs": {
          "pub": "etwa 32 Bytes"
        },
        "metrics": [
          {
            "label": "Kurven-Key",
            "value": "32\u00a0B"
          },
          {
            "label": "RSA-3072",
            "value": "384\u00a0B"
          },
          {
            "label": "Sicherheit",
            "value": "~128 Bit"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Du kennst G und jemandes Public Key P = k·G. Warum kannst du k nicht finden, indem du G zu sich addierst, bis du P erreichst?",
        "options": [
          "Punktaddition ist eine geheime Operation",
          "k liegt bei etwa 2²⁵⁶, du bräuchtest viel zu viele Additionen",
          "P ist mit AES verschlüsselt",
          "Die Kurve ändert sich jeden Tag"
        ],
        "why": "Die Kurve und G sind öffentlich. Der einzige Schutz ist die Größe: Schritt für Schritt von G nach P braucht etwa so viele Schritte wie k, und klügere Angriffe brauchen immer noch rund 2¹²⁸."
      },
      {
        "q": "Ein kleiner Sensor braucht etwa 128 Bit Sicherheit und hat wenig Platz für Schlüssel. Welcher Public Key ist am kleinsten?",
        "options": [
          "RSA-3072, 384 Bytes",
          "RSA-2048, 256 Bytes",
          "Ein 256-Bit-Kurvenschlüssel, etwa 32 Bytes"
        ],
        "why": "Eine 256-Bit-Kurve bietet ~128 Bit Sicherheit in etwa 32 Bytes. RSA-2048 ist nicht nur größer, sondern auch schwächer (~112 Bit)."
      }
    ]
  },
  "ecdh": {
    "title": "ECDH und X25519",
    "summary": "Zwei Handys tauschen offen 32-Byte-Punkte aus, und jedes multipliziert mit seinem eigenen Geheimnis: Beide landen auf demselben Punkt, Eve als Lauscherin nicht.",
    "nodes": {
      "alice": {
        "label": "Anas Handy",
        "sub": "geheim a"
      },
      "bob": {
        "label": "Bens Handy",
        "sub": "geheim b"
      },
      "eve": {
        "label": "Eve",
        "sub": "sieht G, A und B",
        "tag": "Angreifer"
      },
      "sa": {
        "label": "a·B",
        "sub": "Spiel: 3·(5G) = 15G",
        "tag": "Ana erhält"
      },
      "sb": {
        "label": "b·A",
        "sub": "Spiel: 5·(3G) = 15G",
        "tag": "Ben erhält"
      },
      "keys": {
        "label": "Session Keys",
        "sub": "HKDF(secret) → AES-Keys",
        "tag": "KDF"
      }
    },
    "edges": {
      "a-b": "A = a·G",
      "b-a": "B = b·G",
      "a-e": "Kopie",
      "b-e": "Kopie"
    },
    "steps": [
      {
        "title": "Jede Seite wählt eine geheime Zahl",
        "text": [
          "Ana und Ben wollen einen gemeinsamen Schlüssel, aber jede Nachricht zwischen ihnen geht durch das offene Internet.",
          "Jeder wählt ein zufälliges Geheimnis (a, b) und berechnet einen öffentlichen Punkt: A = a·G, B = b·G. Mit <b>X25519</b> ist jeder Public Key 32 Bytes groß. Spiel: a = 3, b = 5."
        ],
        "subs": {
          "alice": "geheim a · Spiel a = 3",
          "bob": "geheim b · Spiel b = 5"
        },
        "metrics": [
          {
            "label": "Public Key",
            "value": "32\u00a0B"
          },
          {
            "label": "Geheimnis",
            "value": "32\u00a0B"
          }
        ]
      },
      {
        "title": "Die öffentlichen Punkte offen tauschen",
        "text": [
          "Sie schicken sich A und B. Nichts Geheimes ist unterwegs.",
          "TLS 1.3 trägt A im ClientHello und B im ServerHello als <b>Key Share</b>; Signal macht dasselbe mit Prekeys."
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Beide landen auf demselben Punkt",
        "text": [
          "Ana multipliziert Bens Punkt mit ihrem Geheimnis: a·B. Ben rechnet b·A. Beides ist a·b·G, das <b>gemeinsame Geheimnis</b>.",
          "Spiel: 3·(5G) = 5·(3G) = 15G. Die Reihenfolge ist egal."
        ],
        "takeaway": "a·(b·G) = b·(a·G): dasselbe Geheimnis, nie gesendet.",
        "flows": [
          "×a",
          "×b"
        ]
      },
      {
        "title": "Eve steckt fest",
        "text": [
          "Eve hat G, A und B kopiert. Für a·b·G braucht sie a oder b, also müsste sie den diskreten Logarithmus der Kurve lösen.",
          "A und B zu addieren ergibt (a + b)·G, und das ist nutzlos. Diese Lücke ist das <b>Diffie–Hellman-Problem</b>."
        ],
        "flows": [
          "A",
          "B"
        ],
        "callout": "A + B = 8G, nicht 15G. Kein a, kein b."
      },
      {
        "title": "Das Geheimnis durch eine KDF schicken",
        "text": [
          "Eine Kurvenkoordinate besteht nicht aus gleichverteilten Zufallsbytes, also wird sie nie direkt ein Schlüssel.",
          "Jede Seite schickt sie durch eine <b>KDF</b> wie HKDF, gemischt mit dem Handshake-Transkript, und bekommt AES-Schlüssel. Beide erhalten identische Schlüssel."
        ],
        "metrics": [
          {
            "label": "Gemeinsames Geheimnis",
            "value": "32\u00a0B"
          },
          {
            "label": "Keys",
            "value": "AES-256"
          }
        ],
        "flows": [
          "32\u00a0B",
          "32\u00a0B"
        ]
      },
      {
        "title": "a und b wegwerfen",
        "text": [
          "Nach dem Handshake löschen beide Handys a und b. Nächste Session, neue.",
          "Selbst wenn später ein langfristiger Schlüssel leakt, bleibt aufgezeichneter Traffic verschlossen: <b>Forward Secrecy</b>."
        ],
        "takeaway": "Frische Kurvengeheimnisse pro Session, ein gemeinsamer Punkt, eine KDF obendrauf.",
        "subs": {
          "alice": "a gelöscht",
          "bob": "b gelöscht"
        },
        "metrics": [
          {
            "label": "Forward Secrecy",
            "value": "ja"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Eine Angreiferin zeichnet heute einen X25519-Handshake auf und stiehlt nächstes Jahr den Zertifikatsschlüssel des Servers. Kann sie die Aufzeichnung entschlüsseln?",
        "options": [
          "Ja, der Zertifikatsschlüssel entschlüsselt die Session",
          "Nein, das Session-Geheimnis kam aus den Einmalwerten a und b, die gelöscht wurden",
          "Ja, aber nur wenn die Session AES-128 nutzte"
        ],
        "why": "Bei ephemeralem ECDH signiert der Zertifikatsschlüssel nur; der Session Key kam aus a und b, die es nicht mehr gibt. Das ist Forward Secrecy."
      },
      {
        "q": "Warum schicken Ana und Ben den gemeinsamen Punkt durch HKDF, statt ihn direkt als AES-Schlüssel zu nutzen?",
        "options": [
          "Um ihn fürs Netzwerk kürzer zu machen",
          "Weil eine Kurvenkoordinate keine gleichverteilten Zufallsbytes sind und ein Geheimnis mehrere getrennte Schlüssel liefern soll",
          "Damit Eve den Punkt nicht sieht"
        ],
        "why": "Eine KDF macht aus einem strukturierten Geheimnis gleichverteilte, unabhängige Schlüssel (Client→Server, Server→Client und so weiter)."
      }
    ]
  },
  "ecies": {
    "title": "ECIES: an einen Public Key verschlüsseln",
    "summary": "Du verschlüsselst eine 2-MB-Datei für eine Kollegin, die offline ist: ein Einmal-Schlüsselpaar, ECDH mit ihrem Public Key, eine KDF und AES-GCM.",
    "nodes": {
      "bpub": {
        "label": "Key der Kollegin",
        "sub": "öffentlich B · 32\u00a0B",
        "tag": "öffentlich"
      },
      "eph": {
        "label": "Einmal-Paar",
        "sub": "geheim e · E = e·G",
        "tag": "ephemeral"
      },
      "file": {
        "label": "Deine Datei",
        "sub": "report.pdf · 2\u00a0MB"
      },
      "ecdh": {
        "label": "ECDH + KDF",
        "sub": "e·B → HKDF"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "verschl. + Tag",
        "tag": "Chiffre"
      },
      "pkg": {
        "label": "Was du schickst",
        "sub": "E + Ciphertext + Tag"
      },
      "bob": {
        "label": "Kollegin",
        "sub": "geheim b"
      }
    },
    "edges": {
      "b-x": "B",
      "e-x": "e",
      "x-a": "AES-Key",
      "f-a": "Klartext",
      "e-p": "E",
      "a-p": "versiegelt",
      "p-b": "senden"
    },
    "steps": [
      {
        "title": "Verschlüsseln für jemanden, der offline ist",
        "text": [
          "Du musst einen 2-MB-Bericht an eine Kollegin schicken, die schläft. Alles, was du hast, ist ihr Public Key B.",
          "Eine Operation „mit Kurvenschlüssel verschlüsseln“ gibt es nicht, also nutzt du <b>hybride Verschlüsselung</b>: Die Kurve einigt sich auf einen Schlüssel, AES verschlüsselt die Daten."
        ],
        "metrics": [
          {
            "label": "Datei",
            "value": "2\u00a0MB"
          },
          {
            "label": "Ihr Key",
            "value": "32\u00a0B"
          }
        ]
      },
      {
        "title": "Ein Einmal-Schlüsselpaar erzeugen",
        "text": [
          "Du erzeugst ein frisches zufälliges Geheimnis e und seinen Punkt E = e·G.",
          "Dieses <b>ephemerale</b> Schlüsselpaar existiert nur für diese eine Datei; die Kollegin muss weder antworten noch online sein."
        ]
      },
      {
        "title": "ECDH mit ihrem Public Key",
        "text": [
          "Multipliziere ihren öffentlichen Punkt mit deinem Einmalgeheimnis: e·B. Das ist einfaches ECDH, nur mit einer Seite offline.",
          "HKDF macht aus dem gemeinsamen Punkt einen 256-Bit-<b>AES-Schlüssel</b>."
        ],
        "flows": [
          "B",
          "e"
        ]
      },
      {
        "title": "AES-GCM verschlüsselt die Datei",
        "text": [
          "AES-256-GCM verschlüsselt die 2-MB-Datei mit diesem Schlüssel und fügt einen 16-Byte-<b>Authentication Tag</b> hinzu, der bricht, wenn sich ein Byte ändert.",
          "Der Ciphertext ist so groß wie die Datei."
        ],
        "metrics": [
          {
            "label": "Ciphertext",
            "value": "2\u00a0MB"
          },
          {
            "label": "Tag",
            "value": "16\u00a0B"
          }
        ],
        "flows": [
          "Key",
          "2\u00a0MB"
        ]
      },
      {
        "title": "E mit dem Ciphertext senden, e löschen",
        "text": [
          "Du schickst den einmaligen öffentlichen Punkt E, den Ciphertext und den Tag, dann löschst du e.",
          "Der Aufpreis ist winzig: 32 + 16 = 48 Bytes. E ist öffentlich, also darf es als <b>Header</b> im Klartext reisen."
        ],
        "subs": {
          "eph": "e gelöscht · E gesendet"
        },
        "metrics": [
          {
            "label": "Overhead",
            "value": "48\u00a0B"
          }
        ],
        "flows": [
          "E",
          "CT + Tag"
        ]
      },
      {
        "title": "Die Kollegin baut denselben Schlüssel nach",
        "text": [
          "Die Kollegin berechnet b·E. Da b·(e·G) = e·(b·G), ist es derselbe Punkt, also liefert HKDF denselben AES-Schlüssel.",
          "GCM prüft zuerst den Tag; ein einziges gekipptes Byte, und die <b>Entschlüsselung</b> verweigert."
        ],
        "takeaway": "ECIES = Einmal-ECDH + KDF + AES-GCM. Nur wer b hat, kann es öffnen.",
        "subs": {
          "bob": "b·E → derselbe Key"
        },
        "flows": [
          "Paket"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Was davon muss der Absender bei ECIES vorher haben?",
        "options": [
          "Den Private Key des Empfängers",
          "Nur den Public Key des Empfängers",
          "Ein mit dem Empfänger geteiltes Passwort",
          "Eine aktive Verbindung zum Empfänger"
        ],
        "why": "Der Absender erzeugt sein eigenes Einmal-Schlüsselpaar und macht ECDH gegen den Public Key des Empfängers. Vorab wird nichts Geheimes geteilt."
      },
      {
        "q": "Ein Tool verschlüsselt 1.000 Dateien für dieselbe Kollegin, nutzt aber für alle dasselbe ephemerale Geheimnis e. Was geht schief?",
        "options": [
          "Nichts, e wird nie gesendet",
          "Jede Datei bekommt denselben AES-Schlüssel, also öffnet ein geleakter Schlüssel alle",
          "Die Dateien werden größer"
        ],
        "why": "Gleiches e und gleiches B ergeben denselben gemeinsamen Punkt und denselben AES-Schlüssel (und riskieren Nonce-Wiederverwendung bei GCM). Das Paar muss pro Nachricht frisch sein."
      }
    ]
  }
});
