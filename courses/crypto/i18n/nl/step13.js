// Nederlands: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "quantum-threat": {
    "title": "Wat een quantumcomputer breekt",
    "summary": "Verkeer dat in 2025 is opgenomen, kan jaren later geopend worden: het algoritme van Shor breekt de key exchange, terwijl Grover AES-256 nauwelijks deukt.",
    "nodes": {
      "conn": {
        "label": "TLS-sessie",
        "sub": "X25519 + AES-256-GCM",
        "tag": "2025"
      },
      "eve": {
        "label": "Opnemer",
        "sub": "bewaart versleuteld verkeer",
        "tag": "aanvaller"
      },
      "qc": {
        "label": "Quantumcomputer",
        "sub": "groot, met foutcorrectie",
        "tag": "toekomst"
      },
      "kx": {
        "label": "X25519-uitwisseling",
        "sub": "RSA en ECC net zo",
        "tag": "publieke sleutel"
      },
      "aes": {
        "label": "AES-256",
        "sub": "symmetrische cipher",
        "tag": "symmetrisch"
      },
      "plain": {
        "label": "Plaintext",
        "sub": "e-mails, dossiers, chats"
      }
    },
    "edges": {
      "c-e": "kopie",
      "e-q": "opname",
      "q-k": "Shor",
      "q-a": "Grover",
      "k-p": "sessiesleutel"
    },
    "steps": [
      {
        "title": "Vandaag veilig",
        "text": [
          "De TLS-sessie van een ziekenhuisportaal gebruikt X25519 om een sleutel af te spreken en AES-256-GCM voor de data.",
          "Een van beide breken op een normale computer kost zo'n 2¹²⁸ stappen of meer: ver buiten bereik van elke <b>klassieke</b> aanvaller."
        ],
        "metrics": [
          {
            "label": "Klassieke aanval",
            "value": "≥ 2¹²⁸ stappen"
          }
        ]
      },
      {
        "title": "Nu oogsten",
        "text": [
          "Een aanvaller kan het verkeer niet lezen, dus hij neemt het gewoon op. Opslag is goedkoop en geduldig.",
          "Dit is <b>harvest now, decrypt later</b>: de opname uit 2025 wacht op beter gereedschap."
        ],
        "subs": {
          "eve": "opgenomen in 2025"
        },
        "flows": [
          "ciphertext"
        ]
      },
      {
        "title": "Shor breekt de key exchange",
        "text": [
          "Een grote quantumcomputer met het <b>algoritme van Shor</b> lost ontbinden en discrete logaritmes efficiënt op, ook op elliptische curves.",
          "RSA, X25519, ECDSA: elk public-key-schema uit deze cursus valt. De opgenomen key exchange geeft zijn geheim prijs."
        ],
        "subs": {
          "kx": "gebroken door Shor"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "gebroken"
          }
        ],
        "flows": [
          "opname",
          "Shor"
        ]
      },
      {
        "title": "Grover halveert AES alleen",
        "text": [
          "Het <b>algoritme van Grover</b> versnelt brute force, maar alleen met een wortel. Een sleutel van 256 bits heeft nog steeds zo'n 2¹²⁸ quantumstappen nodig.",
          "AES-256 en SHA-256 blijven veilig. AES-128 zakt op papier naar 2⁶⁴, een reden om sleutels van 256 bits te verkiezen."
        ],
        "takeaway": "Quantum breekt de wiskunde van publieke sleutels; symmetrische crypto heeft alleen grotere sleutels nodig.",
        "subs": {
          "aes": "nog ~2¹²⁸ stappen"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "gebroken"
          },
          {
            "label": "AES-256",
            "value": "~2¹²⁸ over"
          }
        ],
        "flows": [
          "Grover"
        ]
      },
      {
        "title": "Later ontsleutelen",
        "text": [
          "Dat AES sterk is helpt niet: de AES-sleutel kwam uit de gebroken uitwisseling, dus de aanvaller leidt hem gewoon af en leest het verkeer van 2025.",
          "Data die 10+ jaar geheim moet blijven, loopt <b>vandaag</b> risico, dus key exchange moet als eerste naar post-quantum."
        ],
        "takeaway": "Opgenomen verkeer is maar zo veilig als zijn key exchange. Repareer eerst de key exchange.",
        "subs": {
          "plain": "verkeer 2025, leesbaar"
        },
        "flows": [
          "AES-sleutel"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wat bedreigt een grote quantumcomputer het meest?",
        "options": [
          "Bestandsencryptie met AES-256",
          "SHA-256-hashes",
          "Een ECDH-key exchange die vorig jaar is opgenomen",
          "Een willekeurig wachtwoord van 30 tekens"
        ],
        "why": "Het algoritme van Shor breekt de wiskunde van elliptische curves en RSA volledig. Grover trekt alleen de wortel uit brute force, dus symmetrische sleutels en hashes van 256 bits houden een grote marge."
      },
      {
        "q": "Quantumcomputers die groot genoeg zijn voor Shor bestaan nog niet. Waarom nu al overstappen op post-quantum key exchange?",
        "options": [
          "Omdat AES als eerste breekt",
          "Omdat verkeer dat vandaag is opgenomen, ontsleuteld kan worden zodra ze wel bestaan",
          "Omdat klassieke computers Shor al kunnen draaien"
        ],
        "why": "Harvest now, decrypt later: alles wat geheim moet blijven tot na de komst van zo'n machine, ligt al bloot als het is opgenomen."
      }
    ]
  },
  "ml-kem": {
    "title": "ML-KEM en hybride key exchange",
    "summary": "Browsers sturen nu een X25519-share en een ML-KEM-768-sleutel in dezelfde ClientHello, zodat een aanvaller beide zou moeten breken.",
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
        "sub": "KEM op basis van lattices",
        "tag": "FIPS 203"
      },
      "comb": {
        "label": "Combineer",
        "sub": "beide geheimen → HKDF",
        "tag": "hybride"
      }
    },
    "edges": {
      "c-s": "encaps.-sleutel",
      "s-c": "ciphertext"
    },
    "steps": [
      {
        "title": "Een nieuwe standaard: ML-KEM",
        "text": [
          "In augustus 2024 publiceerde NIST FIPS 203: <b>ML-KEM</b>, een key exchange gebouwd op lattice-problemen die geen bekend quantumalgoritme efficiënt oplost.",
          "ML-KEM-768, de middelste maat, is wat browsers gebruiken."
        ],
        "metrics": [
          {
            "label": "Standaard",
            "value": "FIPS 203"
          },
          {
            "label": "Jaar",
            "value": "2024"
          }
        ]
      },
      {
        "title": "Hoe een KEM werkt",
        "text": [
          "De browser stuurt een encapsulation key. De server kiest een willekeurig geheim en sluit het met die sleutel op in een ciphertext; alleen de browser kan het openen.",
          "Dit is een <b>key encapsulation mechanism</b>: beide eindigen met hetzelfde geheim van 32 bytes."
        ],
        "subs": {
          "browser": "decapsuleert → 32 B",
          "server": "encapsuleert → 32 B"
        },
        "flows": [
          "sleutel",
          "ciphertext"
        ]
      },
      {
        "title": "De prijs: grootte",
        "text": [
          "Een ML-KEM-768-encapsulation key is 1.184 bytes en de ciphertext 1.088. X25519 stuurt 32 bytes per richting.",
          "De handshake groeit met meer dan 2 KB, en de ClientHello past misschien niet meer in één pakket. Rekenen gaat snel; de kosten zitten in <b>bandbreedte</b>."
        ],
        "labels": {
          "c-s": "1.184 B",
          "s-c": "1.088 B"
        },
        "metrics": [
          {
            "label": "ML-KEM-sleutel",
            "value": "1.184 B"
          },
          {
            "label": "Ciphertext",
            "value": "1.088 B"
          },
          {
            "label": "X25519",
            "value": "32 B"
          }
        ],
        "flows": [
          "1.184 B",
          "1.088 B"
        ]
      },
      {
        "title": "Hybride: stuur beide",
        "text": [
          "Browsers gebruiken <b>X25519MLKEM768</b>: één key share met zowel een ML-KEM-sleutel als een X25519-punt (1.216 bytes), beantwoord met 1.120.",
          "Elke kant krijgt twee geheimen en stopt beide in HKDF."
        ],
        "labels": {
          "c-s": "1.216 B",
          "s-c": "1.120 B"
        },
        "flows": [
          "ML-KEM + X25519",
          "ct + X25519",
          null,
          null
        ]
      },
      {
        "title": "Breek beide, of je krijgt niets",
        "text": [
          "Een quantumcomputer breekt X25519 maar niet ML-KEM. Een onverwachte fout in het jonge ML-KEM laat X25519 nog overeind.",
          "De sessiesleutel blijft veilig tenzij <b>beide</b> vallen. Grote browsers zetten dit vanaf 2024 standaard aan."
        ],
        "takeaway": "Hybride key exchange: nieuwe wiskunde voor de toekomst, beproefde wiskunde als vangnet.",
        "subs": {
          "comb": "veilig tenzij beide breken"
        },
        "metrics": [
          {
            "label": "Quantumaanvaller",
            "value": "geblokkeerd"
          },
          {
            "label": "Fout in ML-KEM",
            "value": "gedekt"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Waarom combineren browsers X25519 met ML-KEM in plaats van alleen op ML-KEM over te stappen?",
        "options": [
          "ML-KEM is te traag om te berekenen",
          "Als ML-KEM een fout blijkt te hebben, beschermt X25519 de sessie nog",
          "X25519 is quantumveilig",
          "TLS vereist twee key exchanges"
        ],
        "why": "Hybride betekent dat een aanvaller beide moet breken. X25519 is goed bestudeerd tegen klassieke aanvallen; ML-KEM dekt de quantumaanval."
      },
      {
        "q": "Hoeveel groter is de hybride key share van de client ongeveer dan kale X25519?",
        "options": [
          "Ongeveer 2×",
          "Ongeveer 10×",
          "Ongeveer 38×",
          "Even groot"
        ],
        "why": "Alleen de ML-KEM-768-encapsulation key is al 1.184 bytes; tel het X25519-punt van 32 bytes erbij en de share is 1.216 bytes: 38 keer de 32 bytes van alleen X25519."
      }
    ]
  }
});
