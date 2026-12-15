// Polski: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "rsa-keys": {
    "title": "Para kluczy RSA",
    "summary": "Z zabawkowymi liczbami pierwszymi 61 i 53 Ben buduje parę kluczy RSA, Ana szyfruje 65 do 2790, a z powrotem zamienia to tylko prywatny wykładnik.",
    "nodes": {
      "primes": {
        "label": "Tajne liczby pierwsze",
        "sub": "p = 61, q = 53"
      },
      "pub": {
        "label": "Klucz publiczny",
        "sub": "n = 3233, e = 17"
      },
      "priv": {
        "label": "Klucz prywatny",
        "sub": "d = 2753"
      },
      "eve": {
        "label": "Eve",
        "sub": "widzi n i e",
        "tag": "napastnik"
      },
      "ana": {
        "label": "Ana",
        "sub": "wiadomość m = 65"
      },
      "ct": {
        "label": "Szyfrogram",
        "sub": "c = 2790"
      },
      "ben": {
        "label": "Ben",
        "sub": "tworzy klucze"
      }
    },
    "edges": {
      "pr-pub": "n = p·q",
      "pr-priv": "przez φ",
      "pub-ana": "opublikowany",
      "ana-ct": "m¹⁷ mod n",
      "ct-ben": "c^d mod n"
    },
    "steps": [
      {
        "title": "Zacznij od dwóch tajnych liczb pierwszych",
        "text": [
          "Ben chce, by każdy mógł mu wysyłać sekrety. Wybiera dwie losowe <b>liczby pierwsze</b>, p = 61 i q = 53, i nikomu ich nie mówi.",
          "To zabawkowe rozmiary, żeby rachunki zmieściły się na ekranie. Prawdziwe liczby pierwsze RSA mają po 1024 bity lub więcej."
        ],
        "metrics": [
          {
            "label": "p, q (zabawkowe)",
            "value": "61, 53"
          },
          {
            "label": "Prawdziwe p, q",
            "value": "po 1024+ bity"
          }
        ]
      },
      {
        "title": "Klucz publiczny: n i e",
        "text": [
          "Ben je mnoży: n = 61 × 53 = 3233. Z małym wykładnikiem e = 17 para (n, e) to jego <b>klucz publiczny</b>.",
          "Może go wrzucić gdziekolwiek. Mnożenie było łatwe; powrót z 3233 do 61 i 53 to trudny kierunek."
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
          "61 × 53"
        ]
      },
      {
        "title": "Klucz prywatny: d",
        "text": [
          "Ben liczy φ = (p − 1)(q − 1) = 60 × 52 = 3120, a potem liczbę d, dla której e·d ≡ 1 (mod φ): d = 2753.",
          "To d jest <b>kluczem prywatnym</b>. Policzenie go wymaga φ, a φ wymaga p i q."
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
        "callout": "17 × 2753 = 46 801 = 15 × 3120 + 1"
      },
      {
        "title": "Ana szyfruje kluczem publicznym",
        "text": [
          "Ana pobiera (3233, 17) i szyfruje wiadomość m = 65: <code>c = m^e mod n</code> = 65<sup>17</sup> mod 3233 = 2790.",
          "Ten krok może wykonać każdy. Na tym polega <b>szyfrowanie kluczem publicznym</b>."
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
        "title": "Tylko Ben może odszyfrować",
        "text": [
          "Ben liczy <code>m = c^d mod n</code> = 2790<sup>2753</sup> mod 3233 = 65. Wiadomość wróciła.",
          "Podniesienie do e, a potem do d, znosi się, bo e·d ≡ 1 (mod φ). To <b>zapadka</b> (trapdoor) RSA."
        ],
        "takeaway": "Szyfruj przez (n, e); odszyfruj przez d. To samo n, różne wykładniki.",
        "subs": {
          "ben": "odzyskuje m = 65"
        },
        "flows": [
          "d",
          "2790"
        ]
      },
      {
        "title": "Bezpieczeństwo opiera się na faktoryzacji",
        "text": [
          "Eve widzi n = 3233 i e = 17. Jeśli zdoła <b>rozłożyć</b> n na 61 × 53, odtworzy φ i d. Przy zabawkowych liczbach zrobi to od razu.",
          "Prawdziwe n ma od 2048 do 4096 bitów (od 617 do 1234 cyfr). Żadna znana metoda nie rozłoży go w sensownym czasie."
        ],
        "takeaway": "Kto rozłoży n, ma klucz prywatny. Duże n trzyma to poza zasięgiem.",
        "subs": {
          "eve": "3233 = 61 × 53 (łatwe)"
        },
        "metrics": [
          {
            "label": "Zabawkowe n",
            "value": "rozłożone od razu"
          },
          {
            "label": "Prawdziwe n",
            "value": "2048–4096 bitów"
          }
        ],
        "flows": [
          "3233"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Zabawkowe RSA z p = 5, q = 11 i e = 3. Ile wynosi n, a ile φ?",
        "options": [
          "n = 55, φ = 40",
          "n = 16, φ = 40",
          "n = 55, φ = 54",
          "n = 40, φ = 55"
        ],
        "why": "n = p·q = 55. φ = (p − 1)(q − 1) = 4 × 10 = 40. Wtedy d to odwrotność 3 mod 40, czyli 27."
      },
      {
        "q": "Co z tego Ben może bezpiecznie opublikować?",
        "options": [
          "p i q",
          "d",
          "φ",
          "n i e"
        ],
        "why": "Klucz publiczny to (n, e). Każde z p, q, φ czy d pozwala każdemu policzyć klucz prywatny."
      }
    ]
  },
  "textbook-rsa": {
    "title": "Podręcznikowe RSA jest złamane",
    "summary": "Głos „tak”/„nie” zaszyfrowany surowym RSA odczyta każdy, kto zaszyfruje obie odpowiedzi kluczem publicznym i porówna; losowość OAEP to zatrzymuje.",
    "nodes": {
      "pub": {
        "label": "Klucz publiczny wyborów",
        "sub": "(n, e): każdy może go mieć"
      },
      "voter": {
        "label": "Wyborca",
        "sub": "głosuje „tak”"
      },
      "enc": {
        "label": "Szyfrowanie RSA",
        "sub": "c = m^e mod n, surowe"
      },
      "box": {
        "label": "Serwer głosów",
        "sub": "zapisuje c"
      },
      "eve": {
        "label": "Eve",
        "sub": "widzi głosy w drodze",
        "tag": "napastnik"
      },
      "table": {
        "label": "Tabela zgadywania Eve",
        "sub": "„tak” → 5c1f… · „nie” → 0e73…"
      }
    },
    "edges": {
      "e-eve": "kopia",
      "eve-t": "porównaj"
    },
    "steps": [
      {
        "title": "Tajne głosowanie z RSA",
        "text": [
          "Głosowanie online szyfruje każdy głos kluczem publicznym RSA wyborów, wprost ze wzoru: <code>c = m^e mod n</code>, bez paddingu.",
          "To <b>podręcznikowe RSA</b> (textbook RSA). Możliwe są tylko dwie wiadomości: „tak” i „nie”."
        ],
        "metrics": [
          {
            "label": "Możliwe głosy",
            "value": "2"
          }
        ],
        "flows": [
          "(n, e)",
          "„tak”",
          "5c1f…"
        ]
      },
      {
        "title": "Ten sam głos, ten sam szyfrogram",
        "text": [
          "Do wzoru nie wchodzi nic losowego. Każde „tak” szyfruje się dokładnie do <code>5c1f…</code>, za każdym razem, u każdego wyborcy.",
          "Podręcznikowe RSA jest <b>deterministyczne</b>."
        ],
        "flows": [
          "„tak”",
          "5c1f…"
        ],
        "callout": "„tak” → 5c1f…, raz za razem"
      },
      {
        "title": "Eve szyfruje każdy możliwy głos",
        "text": [
          "Klucz publiczny jest jawny, więc Eve sama szyfruje „tak” i „nie”. Dwa szyfrowania budują całą jej <b>tabelę zgadywania</b>.",
          "Klucz prywatny nigdy nie jest jej potrzebny."
        ],
        "metrics": [
          {
            "label": "Szyfrowania Eve",
            "value": "2"
          }
        ],
        "flows": [
          "„tak”, „nie”"
        ]
      },
      {
        "title": "Trafienie i głos jest jawny",
        "text": [
          "Eve kopiuje głos z sieci i szuka go w tabeli: <code>5c1f…</code> to „tak”. Każdy głos da się odczytać tak samo.",
          "Przy niewielu możliwych wiadomościach szyfr deterministyczny to <b>tabela wyszukiwania</b>."
        ],
        "takeaway": "Szyfrowanie deterministyczne + mały zbiór wiadomości = brak tajności.",
        "subs": {
          "table": "5c1f… = „tak” ✓"
        },
        "metrics": [
          {
            "label": "Odczytane głosy",
            "value": "wszystkie"
          }
        ],
        "flows": [
          "5c1f…",
          "trafienie: „tak”"
        ]
      },
      {
        "title": "OAEP dodaje losowość",
        "text": [
          "Padding <b>OAEP</b> miesza świeże losowe bajty z wiadomością przed krokiem RSA. To samo „tak” daje teraz za każdym razem inny szyfrogram.",
          "Tabela Eve nic nie trafia, a OAEP blokuje też inne sztuczki z manipulacją."
        ],
        "takeaway": "Nigdy nie używaj surowego RSA. Szyfruj RSA-OAEP (a podpisuj RSA-PSS).",
        "subs": {
          "enc": "RSA-OAEP: losowy padding",
          "table": "91a4… → brak trafienia"
        },
        "metrics": [
          {
            "label": "Ten sam głos, ten sam szyfrogram",
            "value": "nigdy"
          }
        ],
        "flows": [
          "„tak”",
          "91a4…",
          "91a4…",
          "brak trafienia"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Szpital szyfruje grupę krwi każdego pacjenta (8 możliwych wartości) surowym RSA pod opublikowanym kluczem. Jak trudno je wszystkie odczytać?",
        "options": [
          "Niemożliwe bez klucza prywatnego",
          "Łatwo: zaszyfruj wszystkie 8 wartości i porównaj",
          "Wymaga to rozłożenia n",
          "Możliwe tylko z komputerem kwantowym"
        ],
        "why": "Surowe RSA jest deterministyczne, a klucz jest jawny, więc 8 szyfrowań daje pełną tabelę wyszukiwania."
      },
      {
        "q": "Co zmienia OAEP?",
        "options": [
          "Wydłuża klucz",
          "Ukrywa klucz publiczny",
          "Miesza losowe bajty z każdą wiadomością, więc szyfrogramy nigdy się nie powtarzają",
          "Zastępuje RSA przez AES"
        ],
        "why": "OAEP to losowy padding stosowany przed operacją RSA. Ta sama wiadomość, za każdym razem inny szyfrogram, więc zgadnij-i-porównaj zawodzi."
      }
    ]
  },
  "hybrid-encryption": {
    "title": "Szyfrowanie hybrydowe",
    "summary": "Żeby wysłać 2 GB kopii zapasowej na czyjś klucz publiczny RSA, zaszyfruj dane świeżym kluczem AES-GCM, a RSA użyj tylko do opakowania tego 32-bajtowego klucza.",
    "nodes": {
      "backup": {
        "label": "Kopia zapasowa",
        "sub": "2 GB"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "szybki, dowolny rozmiar"
      },
      "key": {
        "label": "Klucz AES",
        "sub": "32 losowe bajty"
      },
      "rsa": {
        "label": "RSA-OAEP",
        "sub": "klucz publiczny odbiorcy"
      },
      "pkg": {
        "label": "Zaszyfrowana paczka",
        "sub": "pusta"
      },
      "rcpt": {
        "label": "Odbiorca",
        "sub": "ma klucz prywatny"
      }
    },
    "edges": {
      "b-r": "całe 2 GB?"
    },
    "steps": [
      {
        "title": "RSA nie uniesie 2 GB",
        "text": [
          "Musisz wysłać 2 GB kopii partnerowi, który dał ci tylko klucz publiczny RSA-2048. RSA-OAEP z SHA-256 mieści najwyżej <b>190 bajtów</b> na operację.",
          "To ponad 10 milionów operacji RSA, każda tysiące razy wolniejsza niż AES na tych samych bajtach."
        ],
        "metrics": [
          {
            "label": "Limit RSA-2048 OAEP",
            "value": "190 bajtów"
          },
          {
            "label": "Potrzebne operacje",
            "value": "> 10 milionów"
          }
        ],
        "flows": [
          "2 GB"
        ]
      },
      {
        "title": "Zrób świeży klucz AES",
        "text": [
          "Zamiast tego wygeneruj losowy 256-bitowy klucz AES tylko dla tej kopii: 32 bajty z bezpiecznego generatora losowego.",
          "Ten jednorazowy klucz to <b>klucz danych</b> (albo klucz sesji)."
        ],
        "metrics": [
          {
            "label": "Klucz danych",
            "value": "32 bajty"
          }
        ]
      },
      {
        "title": "AES-GCM szyfruje dane",
        "text": [
          "AES-256-GCM szyfruje całe 2 GB kluczem danych i dodaje 16-bajtowy tag. Ze sprzętowym AES trwa to około sekundy.",
          "Ta część niesie większość: szybkość <b>symetryczna</b> dla dużych danych."
        ],
        "subs": {
          "pkg": "2 GB szyfrogramu + tag"
        },
        "flows": [
          "klucz",
          "2 GB",
          "szyfrogram"
        ]
      },
      {
        "title": "RSA opakowuje tylko klucz",
        "text": [
          "Teraz RSA-OAEP szyfruje kluczem publicznym odbiorcy tylko 32-bajtowy klucz AES. Wychodzi 256 bajtów: <b>opakowany klucz</b>.",
          "Jedna operacja RSA, wyraźnie poniżej limitu 190 bajtów."
        ],
        "takeaway": "Asymetryczne dla klucza, symetryczne dla danych.",
        "subs": {
          "pkg": "2 GB szyfrogramu + klucz 256 B"
        },
        "metrics": [
          {
            "label": "Operacje RSA",
            "value": "1"
          },
          {
            "label": "Narzut",
            "value": "256 + 16 bajtów"
          }
        ],
        "flows": [
          "32 B",
          "256 B"
        ]
      },
      {
        "title": "Odbiorca odwraca proces",
        "text": [
          "Klucz prywatny odbiorcy odpakowuje klucz AES; AES-GCM sprawdza tag i odszyfrowuje 2 GB.",
          "To <b>szyfrowanie hybrydowe</b>, wzorzec stojący za PGP, S/MIME i chmurowym „envelope encryption”."
        ],
        "takeaway": "Kryptografia klucza publicznego przenosi mały sekret; symetryczne AEAD przenosi dane.",
        "subs": {
          "rcpt": "odpakowuje klucz → 2 GB"
        },
        "flows": [
          "paczka"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Co tak naprawdę szyfruje klucz publiczny RSA w szyfrowaniu hybrydowym?",
        "options": [
          "Cały plik, w kawałkach po 190 bajtów",
          "Tylko losowy klucz symetryczny",
          "Hash pliku",
          "Tag AES-GCM"
        ],
        "why": "RSA opakowuje krótki losowy klucz danych. Same dane idą przez szybkie symetryczne AEAD."
      },
      {
        "q": "Wysyłasz tę samą kopię 2 GB trzem odbiorcom. Jakie jest najtańsze poprawne podejście?",
        "options": [
          "Zaszyfrować kopię trzy razy trzema kluczami AES",
          "Zaszyfrować ją raz jednym kluczem AES i opakować ten klucz trzy razy, raz kluczem RSA każdego odbiorcy",
          "Zaszyfrować ją trzy razy RSA",
          "Wysłać klucz AES jawnie razem z plikiem"
        ],
        "why": "Główne szyfrowanie robi się raz. Każdy odbiorca potrzebuje tylko własnej 256-bajtowej opakowanej kopii tego samego klucza danych."
      }
    ]
  }
});
