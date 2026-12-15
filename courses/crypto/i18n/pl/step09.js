// Polski: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "ecc-points": {
    "title": "Punkty na krzywej",
    "summary": "Klucz prywatny to liczba k, a klucz publiczny to punkt k·G: łatwo policzyć, praktycznie nie da się cofnąć, a klucz jest około 12 razy mniejszy niż klucz RSA o tej samej sile.",
    "nodes": {
      "k": {
        "label": "Klucz prywatny k",
        "sub": "przykład: k = 7",
        "tag": "tajne"
      },
      "g": {
        "label": "Punkt bazowy G",
        "sub": "przykład: (15, 13)",
        "tag": "jawne"
      },
      "mul": {
        "label": "Mnożenie k·G",
        "sub": "dodaj G do siebie k razy",
        "tag": "matematyka"
      },
      "pub": {
        "label": "Klucz publiczny P",
        "sub": "przykład: 7·G = (10, 15)",
        "tag": "jawne"
      },
      "eve": {
        "label": "Napastnik",
        "sub": "zna G i P",
        "tag": "napastnik"
      },
      "curve": {
        "label": "Krzywa zabawkowa",
        "sub": "y² = x³ + 7, mod 17 · 18 punktów"
      },
      "rsa": {
        "label": "Klucz RSA-3072",
        "sub": "moduł: 384 bajty",
        "tag": "ta sama siła"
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
        "title": "Krzywa to zbiór punktów",
        "text": [
          "<b>Krzywa eliptyczna</b> to wszystkie punkty (x, y) spełniające równanie takie jak y² = x³ + 7, z całą matematyką modulo liczba pierwsza.",
          "Nasza zabawkowa krzywa używa liczby pierwszej 17 i ma tylko 18 punktów. Wszyscy uzgadniają jeden jawny punkt startowy, G = (15, 13)."
        ],
        "metrics": [
          {
            "label": "Liczba pierwsza",
            "value": "17"
          },
          {
            "label": "Punkty",
            "value": "18"
          }
        ]
      },
      {
        "title": "Klucz publiczny = k razy G",
        "text": [
          "Dwa punkty można dodać i dostać trzeci punkt na krzywej. Dodanie G do siebie k razy zapisuje się jako k·G.",
          "Twój <b>klucz prywatny</b> to po prostu liczba k. Twój klucz publiczny to punkt P = k·G. Dla zabawkowego k = 7: P = (10, 15)."
        ],
        "takeaway": "Klucz prywatny: liczba. Klucz publiczny: punkt.",
        "flows": [
          "7",
          "G",
          "(10, 15)"
        ]
      },
      {
        "title": "Szybko: double-and-add",
        "text": [
          "Prawdziwe klucze to liczby 256-bitowe, około 10⁷⁷. Dodawanie G tyle razy nigdy by się nie skończyło.",
          "<b>Double-and-add</b> podwaja G raz za razem (2G, 4G, 8G…) i dodaje te, które pasują do bitów k. To około 256 podwojeń plus około 128 dodawań (≈ 384 kroki na punktach): dużo poniżej milisekundy."
        ],
        "subs": {
          "k": "liczba 256-bitowa",
          "g": "ustalony przez krzywą",
          "mul": "~256 podwojeń + dodawania",
          "pub": "punkt (x, y)"
        },
        "metrics": [
          {
            "label": "Kroki na punktach",
            "value": "~384"
          },
          {
            "label": "Czas",
            "value": "< 1 ms"
          }
        ],
        "flows": [
          "256-bitowe k",
          "P"
        ],
        "callout": "przykład: 7 = 4 + 2 + 1, więc 7·G = 4G + 2G + G"
      },
      {
        "title": "Trudno: powrót z P do k",
        "text": [
          "Napastnik widzi G i P i chce k. To problem <b>logarytmu dyskretnego na krzywej eliptycznej</b>.",
          "Punkty skaczą po krzywej bez wzorca, więc nie ma drogi na skróty. Najlepszy znany atak wymaga około 2¹²⁸ kroków na krzywej 256-bitowej."
        ],
        "takeaway": "k → P jest szybkie; P → k jest poza zasięgiem. Ta różnica to cały trik.",
        "metrics": [
          {
            "label": "W przód",
            "value": "< 1 ms"
          },
          {
            "label": "Wstecz",
            "value": "~2¹²⁸ kroków"
          }
        ],
        "flows": [
          "P",
          "k?"
        ]
      },
      {
        "title": "Ta sama siła, dużo mniejsze klucze",
        "text": [
          "Krzywa 256-bitowa daje około <b>128 bitów bezpieczeństwa</b>, mniej więcej tyle co RSA z 3072-bitowym modułem.",
          "Klucz publiczny na krzywej mieści się w około 32 bajtach; moduł RSA potrzebuje 384. Mniejsze klucze to mniejsze handshake'i i certyfikaty."
        ],
        "takeaway": "ECC: bezpieczeństwo jak w RSA przy kluczach o około jedną dziesiątą mniejszych.",
        "subs": {
          "pub": "około 32 bajtów"
        },
        "metrics": [
          {
            "label": "Klucz krzywej",
            "value": "32 B"
          },
          {
            "label": "RSA-3072",
            "value": "384 B"
          },
          {
            "label": "Bezpieczeństwo",
            "value": "~128 bitów"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Znasz G i czyjś klucz publiczny P = k·G. Dlaczego nie znajdziesz k, dodając G do siebie, aż dojdziesz do P?",
        "options": [
          "Dodawanie punktów to tajna operacja",
          "k jest rzędu 2²⁵⁶, więc potrzebowałbyś o wiele za dużo dodawań",
          "P jest zaszyfrowane AES",
          "Krzywa zmienia się codziennie"
        ],
        "why": "Krzywa i G są jawne. Jedyną ochroną jest rozmiar: przejście od G do P krok po kroku zajmuje mniej więcej k kroków, a sprytniejsze ataki nadal potrzebują około 2¹²⁸."
      },
      {
        "q": "Mały czujnik potrzebuje około 128 bitów bezpieczeństwa i ma mało miejsca na klucze. Który klucz publiczny jest najmniejszy?",
        "options": [
          "RSA-3072, 384 bajty",
          "RSA-2048, 256 bajtów",
          "Klucz na krzywej 256-bitowej, około 32 bajtów"
        ],
        "why": "Krzywa 256-bitowa daje ~128 bitów bezpieczeństwa w około 32 bajtach. RSA-2048 jest nie tylko większe, ale i słabsze (~112 bitów)."
      }
    ]
  },
  "ecdh": {
    "title": "ECDH i X25519",
    "summary": "Dwa telefony wymieniają jawnie 32-bajtowe punkty publiczne i każdy mnoży przez własny sekret: oba lądują w tym samym punkcie, a podsłuchująca Eve nie.",
    "nodes": {
      "alice": {
        "label": "Telefon Any",
        "sub": "sekret a"
      },
      "bob": {
        "label": "Telefon Bena",
        "sub": "sekret b"
      },
      "eve": {
        "label": "Eve",
        "sub": "widzi G, A i B",
        "tag": "napastnik"
      },
      "sa": {
        "label": "a·B",
        "sub": "przykład: 3·(5G) = 15G",
        "tag": "Ana dostaje"
      },
      "sb": {
        "label": "b·A",
        "sub": "przykład: 5·(3G) = 15G",
        "tag": "Ben dostaje"
      },
      "keys": {
        "label": "Klucze sesji",
        "sub": "HKDF(sekret) → klucze AES",
        "tag": "KDF"
      }
    },
    "edges": {
      "a-b": "A = a·G",
      "b-a": "B = b·G",
      "a-e": "kopia",
      "b-e": "kopia"
    },
    "steps": [
      {
        "title": "Każda strona wybiera tajną liczbę",
        "text": [
          "Ana i Ben chcą wspólnego klucza, ale każda wiadomość między nimi idzie przez otwarty internet.",
          "Każde wybiera losowy sekret (a, b) i liczy punkt publiczny: A = a·G, B = b·G. Przy <b>X25519</b> każdy klucz publiczny ma 32 bajty. Przykład: a = 3, b = 5."
        ],
        "subs": {
          "alice": "sekret a · przykład a = 3",
          "bob": "sekret b · przykład b = 5"
        },
        "metrics": [
          {
            "label": "Klucz publiczny",
            "value": "32 B"
          },
          {
            "label": "Sekret",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Wymień punkty publiczne jawnie",
        "text": [
          "Wysyłają sobie A i B. Nic tajnego nie podróżuje.",
          "TLS 1.3 niesie A w ClientHello, a B w ServerHello jako <b>key share</b>; Signal robi to samo z prekeys."
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Oboje lądują w tym samym punkcie",
        "text": [
          "Ana mnoży punkt Bena przez swój sekret: a·B. Ben liczy b·A. Oba to a·b·G, <b>wspólny sekret</b>.",
          "Przykład: 3·(5G) = 5·(3G) = 15G. Kolejność nie ma znaczenia."
        ],
        "takeaway": "a·(b·G) = b·(a·G): ten sam sekret, nigdy nie wysłany.",
        "flows": [
          "×a",
          "×b"
        ]
      },
      {
        "title": "Eve utknęła",
        "text": [
          "Eve skopiowała G, A i B. Żeby dostać a·b·G, potrzebuje a lub b, czyli musi rozwiązać logarytm dyskretny na krzywej.",
          "Dodanie A i B daje (a + b)·G, co jest bezużyteczne. Ta luka to <b>problem Diffiego–Hellmana</b>."
        ],
        "flows": [
          "A",
          "B"
        ],
        "callout": "A + B = 8G, nie 15G. Bez a, bez b."
      },
      {
        "title": "Przepuść sekret przez KDF",
        "text": [
          "Współrzędna punktu na krzywej to nie są równomiernie losowe bajty, więc nigdy nie staje się wprost kluczem.",
          "Każda strona przepuszcza ją przez <b>KDF</b>, np. HKDF, zmieszany z zapisem handshake'u, by dostać klucze AES. Obie dostają identyczne klucze."
        ],
        "metrics": [
          {
            "label": "Wspólny sekret",
            "value": "32 B"
          },
          {
            "label": "Klucze",
            "value": "AES-256"
          }
        ],
        "flows": [
          "32 B",
          "32 B"
        ]
      },
      {
        "title": "Wyrzuć a i b",
        "text": [
          "Po handshake'u oba telefony usuwają a i b. Następna sesja, nowe.",
          "Nawet jeśli później wycieknie klucz długoterminowy, nagrany ruch zostaje zamknięty: to <b>forward secrecy</b>."
        ],
        "takeaway": "Świeże sekrety na krzywej w każdej sesji, jeden wspólny punkt, KDF na wierzchu.",
        "subs": {
          "alice": "a usunięte",
          "bob": "b usunięte"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "tak"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Napastniczka nagrywa dziś handshake X25519, a za rok kradnie klucz certyfikatu serwera. Czy odszyfruje nagranie?",
        "options": [
          "Tak, klucz certyfikatu odszyfrowuje sesję",
          "Nie, sekret sesji pochodził z jednorazowych a i b, które usunięto",
          "Tak, ale tylko jeśli sesja używała AES-128"
        ],
        "why": "Przy efemerycznym ECDH klucz certyfikatu tylko podpisuje; klucz sesji pochodził z a i b, które już nie istnieją. To jest forward secrecy."
      },
      {
        "q": "Dlaczego Ana i Ben przepuszczają wspólny punkt przez HKDF zamiast użyć go wprost jako klucza AES?",
        "options": [
          "Żeby był krótszy dla sieci",
          "Bo współrzędna na krzywej to nie równomiernie losowe bajty, a z jednego sekretu ma powstać kilka osobnych kluczy",
          "Żeby Eve nie widziała punktu"
        ],
        "why": "KDF zamienia sekret o strukturze w równomierne, niezależne klucze (klient→serwer, serwer→klient i tak dalej)."
      }
    ]
  },
  "ecies": {
    "title": "ECIES: szyfrowanie do klucza publicznego",
    "summary": "Szyfrujesz plik 2 MB dla kolegi, który jest offline: jednorazowa para kluczy, ECDH z jego kluczem publicznym, KDF i AES-GCM.",
    "nodes": {
      "bpub": {
        "label": "Klucz kolegi",
        "sub": "publiczny B · 32 B",
        "tag": "jawne"
      },
      "eph": {
        "label": "Para jednorazowa",
        "sub": "sekret e · E = e·G",
        "tag": "efemeryczna"
      },
      "file": {
        "label": "Twój plik",
        "sub": "report.pdf · 2 MB"
      },
      "ecdh": {
        "label": "ECDH + KDF",
        "sub": "e·B → HKDF"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "szyfrowanie + tag",
        "tag": "szyfr"
      },
      "pkg": {
        "label": "Co wysyłasz",
        "sub": "E + szyfrogram + tag"
      },
      "bob": {
        "label": "Kolega",
        "sub": "sekret b"
      }
    },
    "edges": {
      "b-x": "B",
      "e-x": "e",
      "x-a": "klucz AES",
      "f-a": "tekst jawny",
      "e-p": "E",
      "a-p": "zapieczętowane",
      "p-b": "wyślij"
    },
    "steps": [
      {
        "title": "Szyfruj dla kogoś, kto jest offline",
        "text": [
          "Musisz wysłać raport 2 MB koledze, który śpi. Masz tylko jego klucz publiczny B.",
          "Nie ma operacji „szyfruj kluczem krzywej”, więc używasz <b>szyfrowania hybrydowego</b>: krzywa uzgadnia klucz, AES szyfruje dane."
        ],
        "metrics": [
          {
            "label": "Plik",
            "value": "2 MB"
          },
          {
            "label": "Jego klucz",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Zrób jednorazową parę kluczy",
        "text": [
          "Generujesz świeży losowy sekret e i jego punkt E = e·G.",
          "Ta para <b>kluczy efemerycznych</b> istnieje tylko dla tego jednego pliku; kolega nie musi odpowiadać ani być online."
        ]
      },
      {
        "title": "ECDH z jego kluczem publicznym",
        "text": [
          "Pomnóż jego punkt publiczny przez swój jednorazowy sekret: e·B. To zwykłe ECDH, tylko z jedną stroną offline.",
          "HKDF zamienia wspólny punkt w 256-bitowy <b>klucz AES</b>."
        ],
        "flows": [
          "B",
          "e"
        ]
      },
      {
        "title": "AES-GCM szyfruje plik",
        "text": [
          "AES-256-GCM szyfruje plik 2 MB tym kluczem i dodaje 16-bajtowy <b>tag uwierzytelniający</b>, który pęka, gdy zmieni się dowolny bajt.",
          "Szyfrogram ma ten sam rozmiar co plik."
        ],
        "metrics": [
          {
            "label": "Szyfrogram",
            "value": "2 MB"
          },
          {
            "label": "Tag",
            "value": "16 B"
          }
        ],
        "flows": [
          "klucz",
          "2 MB"
        ]
      },
      {
        "title": "Wyślij E z szyfrogramem, usuń e",
        "text": [
          "Wysyłasz jednorazowy punkt publiczny E, szyfrogram i tag, a potem usuwasz e.",
          "Dodatkowy koszt jest maleńki: 32 + 16 = 48 bajtów. E jest jawne, więc może jechać otwarcie jako <b>nagłówek</b>."
        ],
        "subs": {
          "eph": "e usunięte · E wysłane"
        },
        "metrics": [
          {
            "label": "Narzut",
            "value": "48 B"
          }
        ],
        "flows": [
          "E",
          "ct + tag"
        ]
      },
      {
        "title": "Kolega odtwarza ten sam klucz",
        "text": [
          "Kolega liczy b·E. Skoro b·(e·G) = e·(b·G), to ten sam punkt, więc HKDF daje ten sam klucz AES.",
          "GCM najpierw sprawdza tag; jeden zmieniony bajt i <b>odszyfrowanie</b> odmawia."
        ],
        "takeaway": "ECIES = jednorazowe ECDH + KDF + AES-GCM. Otworzy to tylko posiadacz b.",
        "subs": {
          "bob": "b·E → ten sam klucz"
        },
        "flows": [
          "paczka"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Co w ECIES nadawca musi mieć wcześniej?",
        "options": [
          "Klucz prywatny odbiorcy",
          "Tylko klucz publiczny odbiorcy",
          "Hasło wspólne z odbiorcą",
          "Połączenie na żywo z odbiorcą"
        ],
        "why": "Nadawca robi własną jednorazową parę kluczy i wykonuje ECDH z kluczem publicznym odbiorcy. Nic tajnego nie jest dzielone z góry."
      },
      {
        "q": "Narzędzie szyfruje 1000 plików dla tego samego kolegi, ale używa jednego sekretu efemerycznego e dla wszystkich. Co idzie źle?",
        "options": [
          "Nic, e nigdy nie jest wysyłane",
          "Każdy plik dostaje ten sam klucz AES, więc jeden wyciekły klucz otwiera wszystkie",
          "Pliki robią się większe"
        ],
        "why": "To samo e i to samo B dają ten sam wspólny punkt i ten sam klucz AES (i ryzyko powtórzenia nonce w GCM). Para musi być świeża dla każdej wiadomości."
      }
    ]
  }
});
