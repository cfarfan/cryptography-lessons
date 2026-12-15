// Polski: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "quantum-threat": {
    "title": "Co łamie komputer kwantowy",
    "summary": "Ruch nagrany w 2025 może zostać otwarty lata później: algorytm Shora łamie wymianę kluczy, a Grover ledwo drapie AES-256.",
    "nodes": {
      "conn": {
        "label": "Sesja TLS",
        "sub": "X25519 + AES-256-GCM",
        "tag": "2025"
      },
      "eve": {
        "label": "Nagrywający",
        "sub": "zapisuje szyfrowany ruch",
        "tag": "napastnik"
      },
      "qc": {
        "label": "Komputer kwantowy",
        "sub": "duży, z korekcją błędów",
        "tag": "przyszłość"
      },
      "kx": {
        "label": "Wymiana X25519",
        "sub": "RSA i ECC tak samo",
        "tag": "klucz publiczny"
      },
      "aes": {
        "label": "AES-256",
        "sub": "szyfr symetryczny",
        "tag": "symetryczny"
      },
      "plain": {
        "label": "Tekst jawny",
        "sub": "maile, kartoteki, czaty"
      }
    },
    "edges": {
      "c-e": "kopia",
      "e-q": "nagranie",
      "q-k": "Shor",
      "q-a": "Grover",
      "k-p": "klucz sesji"
    },
    "steps": [
      {
        "title": "Dziś bezpieczne",
        "text": [
          "Sesja TLS portalu szpitala używa X25519 do uzgodnienia klucza i AES-256-GCM do danych.",
          "Złamanie któregokolwiek na zwykłym komputerze wymaga około 2¹²⁸ kroków lub więcej: daleko poza zasięgiem każdego <b>klasycznego</b> napastnika."
        ],
        "metrics": [
          {
            "label": "Atak klasyczny",
            "value": "≥ 2¹²⁸ kroków"
          }
        ]
      },
      {
        "title": "Zbieraj teraz",
        "text": [
          "Napastnik nie umie przeczytać ruchu, więc po prostu go nagrywa. Pamięć jest tania i cierpliwa.",
          "To <b>harvest now, decrypt later</b>: nagranie z 2025 czeka na lepsze narzędzie."
        ],
        "subs": {
          "eve": "nagrane w 2025"
        },
        "flows": [
          "szyfrogram"
        ]
      },
      {
        "title": "Shor łamie wymianę kluczy",
        "text": [
          "Duży komputer kwantowy z <b>algorytmem Shora</b> wydajnie rozwiązuje faktoryzację i logarytmy dyskretne, także na krzywych eliptycznych.",
          "RSA, X25519, ECDSA: pada każdy dotychczasowy schemat klucza publicznego z tego kursu. Nagrana wymiana kluczy oddaje swój sekret."
        ],
        "subs": {
          "kx": "złamane przez Shora"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "złamane"
          }
        ],
        "flows": [
          "nagranie",
          "Shor"
        ]
      },
      {
        "title": "Grover tylko połowi AES",
        "text": [
          "<b>Algorytm Grovera</b> przyspiesza brute force, ale tylko do pierwiastka kwadratowego. Klucz 256-bitowy nadal wymaga około 2¹²⁸ kroków kwantowych.",
          "AES-256 i SHA-256 zostają bezpieczne. AES-128 spada na papierze do 2⁶⁴, co jest jednym z powodów, by woleć klucze 256-bitowe."
        ],
        "takeaway": "Kwanty łamią matematykę klucza publicznego; kryptografia symetryczna potrzebuje tylko większych kluczy.",
        "subs": {
          "aes": "wciąż ~2¹²⁸ kroków"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "złamane"
          },
          {
            "label": "AES-256",
            "value": "zostaje ~2¹²⁸"
          }
        ],
        "flows": [
          "Grover"
        ]
      },
      {
        "title": "Odszyfruj później",
        "text": [
          "Siła AES nie pomaga: klucz AES pochodził ze złamanej wymiany, więc napastnik po prostu go wylicza i czyta ruch z 2025.",
          "Dane, które muszą zostać tajne przez 10+ lat, są zagrożone <b>już dziś</b>, więc wymiana kluczy musi pierwsza przejść na post-quantum."
        ],
        "takeaway": "Nagrany ruch jest tak bezpieczny jak jego wymiana kluczy. Najpierw napraw wymianę kluczy.",
        "subs": {
          "plain": "ruch z 2025, czytelny"
        },
        "flows": [
          "klucz AES"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Czemu z tego duży komputer kwantowy zagraża najbardziej?",
        "options": [
          "Szyfrowaniu plików AES-256",
          "Hashom SHA-256",
          "Wymianie kluczy ECDH nagranej w zeszłym roku",
          "Losowemu hasłu z 30 znaków"
        ],
        "why": "Algorytm Shora wprost łamie matematykę krzywych eliptycznych i RSA. Grover tylko pierwiastkuje brute force, więc 256-bitowe klucze symetryczne i hashe zachowują duży zapas."
      },
      {
        "q": "Komputery kwantowe zdolne uruchomić Shora jeszcze nie istnieją. Po co przechodzić na post-quantum wymianę kluczy już teraz?",
        "options": [
          "Bo AES złamie się pierwszy",
          "Bo ruch nagrany dziś da się odszyfrować, gdy już powstaną",
          "Bo klasyczne komputery już potrafią uruchomić Shora"
        ],
        "why": "Harvest now, decrypt later: wszystko, co musi zostać tajne dłużej, niż potrwa pojawienie się takiej maszyny, jest już odsłonięte, jeśli je nagrano."
      }
    ]
  },
  "ml-kem": {
    "title": "ML-KEM i hybrydowa wymiana kluczy",
    "summary": "Przeglądarki wysyłają teraz udział X25519 i klucz ML-KEM-768 w tym samym ClientHello, więc napastnik musiałby złamać oba.",
    "nodes": {
      "browser": {
        "label": "Przeglądarka",
        "sub": "ClientHello"
      },
      "server": {
        "label": "Serwer WWW",
        "sub": "ServerHello"
      },
      "kem": {
        "label": "ML-KEM-768",
        "sub": "KEM oparty na kratach",
        "tag": "FIPS 203"
      },
      "comb": {
        "label": "Połącz",
        "sub": "oba sekrety → HKDF",
        "tag": "hybryda"
      }
    },
    "edges": {
      "c-s": "klucz enkaps.",
      "s-c": "szyfrogram"
    },
    "steps": [
      {
        "title": "Nowy standard: ML-KEM",
        "text": [
          "W sierpniu 2024 NIST opublikował FIPS 203: <b>ML-KEM</b>, wymianę kluczy opartą na problemach kratowych, których żaden znany algorytm kwantowy nie rozwiązuje wydajnie.",
          "ML-KEM-768, środkowy rozmiar, to ten, którego używają przeglądarki."
        ],
        "metrics": [
          {
            "label": "Standard",
            "value": "FIPS 203"
          },
          {
            "label": "Rok",
            "value": "2024"
          }
        ]
      },
      {
        "title": "Jak działa KEM",
        "text": [
          "Przeglądarka wysyła klucz enkapsulacji. Serwer wybiera losowy sekret i zamyka go tym kluczem w szyfrogramie; otworzyć go może tylko przeglądarka.",
          "To <b>mechanizm enkapsulacji klucza</b> (KEM): obie strony kończą z tym samym 32-bajtowym sekretem."
        ],
        "subs": {
          "browser": "dekapsuluje → 32 B",
          "server": "enkapsuluje → 32 B"
        },
        "flows": [
          "klucz",
          "szyfrogram"
        ]
      },
      {
        "title": "Cena: rozmiar",
        "text": [
          "Klucz enkapsulacji ML-KEM-768 ma 1184 bajty, a szyfrogram 1088. X25519 wysyła po 32 bajty w każdą stronę.",
          "Handshake rośnie o ponad 2 KB, a ClientHello może już nie zmieścić się w jednym pakiecie. Obliczenia są szybkie; kosztem jest <b>przepustowość</b>."
        ],
        "labels": {
          "c-s": "1184 B",
          "s-c": "1088 B"
        },
        "metrics": [
          {
            "label": "Klucz ML-KEM",
            "value": "1184 B"
          },
          {
            "label": "Szyfrogram",
            "value": "1088 B"
          },
          {
            "label": "X25519",
            "value": "32 B"
          }
        ],
        "flows": [
          "1184 B",
          "1088 B"
        ]
      },
      {
        "title": "Hybryda: wyślij oba",
        "text": [
          "Przeglądarki używają <b>X25519MLKEM768</b>: jeden key share z kluczem ML-KEM i punktem X25519 (1216 bajtów), na który odpowiedź ma 1120.",
          "Każda strona dostaje dwa sekrety i podaje oba do HKDF."
        ],
        "labels": {
          "c-s": "1216 B",
          "s-c": "1120 B"
        },
        "flows": [
          "ML-KEM + X25519",
          "ct + X25519",
          null,
          null
        ]
      },
      {
        "title": "Złam oba albo nic nie masz",
        "text": [
          "Komputer kwantowy łamie X25519, ale nie ML-KEM. Niespodziewana luka w młodym ML-KEM nadal zostawia X25519.",
          "Klucz sesji jest bezpieczny, dopóki nie padną <b>oba</b>. Główne przeglądarki włączyły to domyślnie od 2024."
        ],
        "takeaway": "Hybrydowa wymiana kluczy: nowa matematyka na przyszłość, sprawdzona matematyka jako siatka bezpieczeństwa.",
        "subs": {
          "comb": "bezpieczne, póki oba stoją"
        },
        "metrics": [
          {
            "label": "Napastnik kwantowy",
            "value": "zablokowany"
          },
          {
            "label": "Luka w ML-KEM",
            "value": "pokryta"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dlaczego przeglądarki łączą X25519 z ML-KEM zamiast przejść na samo ML-KEM?",
        "options": [
          "ML-KEM liczy się za wolno",
          "Jeśli ML-KEM okaże się mieć lukę, X25519 nadal chroni sesję",
          "X25519 jest odporne na kwanty",
          "TLS wymaga dwóch wymian kluczy"
        ],
        "why": "Hybryda oznacza, że napastnik musi złamać oba. X25519 jest dobrze zbadane wobec ataków klasycznych; ML-KEM pokrywa atak kwantowy."
      },
      {
        "q": "O ile mniej więcej większy jest hybrydowy key share klienta od samego X25519?",
        "options": [
          "Około 2×",
          "Około 10×",
          "Około 38×",
          "Ten sam rozmiar"
        ],
        "why": "Sam klucz enkapsulacji ML-KEM-768 ma 1184 bajty; dodaj 32-bajtowy punkt X25519 i udział ma 1216 bajtów: 38 razy więcej niż 32 bajty samego X25519."
      }
    ]
  }
});
