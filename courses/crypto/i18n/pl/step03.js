// Polski: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "password-storage": {
    "title": "Trzymaj wolne hashe, nie hasła",
    "summary": "Wycieka baza 1 miliona użytkowników. Zapisane jawnie hasła są odsłonięte od razu; jako SHA-256 GPU sprawdza miliardy prób na sekundę; jako bcrypt łamanie się wlecze.",
    "nodes": {
      "atk": {
        "label": "Napastnik",
        "sub": "baza z wycieku · 1 GPU",
        "tag": "napastnik"
      },
      "plain": {
        "label": "Tekst jawny",
        "sub": "sunshine1",
        "tag": "zapis"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "4b1a…e07c",
        "tag": "zapis"
      },
      "bc": {
        "label": "bcrypt, koszt 12",
        "sub": "$2b$12$…",
        "tag": "zapis"
      }
    },
    "edges": {
      "a-p": "po prostu czyta"
    },
    "steps": [
      {
        "title": "Wycieka milion wierszy",
        "text": [
          "Ktoś kradnie tabelę użytkowników sklepu: milion maili z hasłami. To, co jest w kolumnie hasła, decyduje, jak źle jest.",
          "Przy <b>tekście jawnym</b> nie ma czego łamać. Każde hasło jest odsłonięte od razu, a wiele z nich działa też do poczty i banku."
        ],
        "metrics": [
          {
            "label": "Użytkownicy",
            "value": "1 000 000"
          },
          {
            "label": "Odsłonięte",
            "value": "100%"
          }
        ],
        "flows": [
          "1 mln haseł"
        ]
      },
      {
        "title": "Szybki hash spowalnia ich tylko trochę",
        "text": [
          "Zapisana jako SHA-256 kolumna wygląda na pomieszaną. Ale napastnik może hashować prawdopodobne hasła i porównywać.",
          "SHA-256 to <b>szybki hash</b>: jedno nowoczesne GPU liczy około 10 miliardów na sekundę. Lista miliarda popularnych haseł zajmuje około 0,1 s na użytkownika."
        ],
        "metrics": [
          {
            "label": "Szybkość GPU (ok.)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "Miliard prób",
            "value": "≈ 0,1 s"
          }
        ],
        "flows": [
          "próba"
        ]
      },
      {
        "title": "Celowo wolny hash",
        "text": [
          "bcrypt zbudowano tak, by był wolny, a jego <b>współczynnik kosztu</b> ustala, jak bardzo. Przy koszcie 12 jeden hash zajmuje około 0,25 s na serwerowym CPU.",
          "To samo GPU daje radę już tylko około tysiąca prób na sekundę. Wszystkie liczby są tu przybliżone; zależą od sprzętu."
        ],
        "metrics": [
          {
            "label": "SHA-256 (ok.)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "bcrypt 12 (ok.)",
            "value": "≈ 10³ / s"
          }
        ],
        "flows": [
          "próba"
        ]
      },
      {
        "title": "Policz to",
        "text": [
          "Z bcrypt miliard prób zajmuje około 11 dni na jednego użytkownika. Dla całego miliona użytkowników to około 30 000 lat pracy GPU.",
          "Słabe hasła jak 123456 i tak padną, bo są na początku listy. Ale <b>większość</b> tabeli zostaje poza zasięgiem."
        ],
        "subs": {
          "sha": "cała tabela: ≈ 1 dzień",
          "bc": "cała tabela: ≈ 30 000 lat GPU"
        },
        "metrics": [
          {
            "label": "Na osobę, bcrypt",
            "value": "≈ 11 dni"
          },
          {
            "label": "Wszyscy",
            "value": "≈ 30 000 lat GPU"
          }
        ],
        "flows": [
          "złamane",
          "dalej trwa"
        ]
      },
      {
        "title": "Ty płacisz raz, oni za każdą próbę",
        "text": [
          "Prawdziwe logowanie kosztuje twój serwer jeden hash bcrypt: 0,25 s, raz. Napastnik płaci tę cenę za każdą pojedynczą próbę.",
          "Gdy sprzęt przyspiesza, podnieś <b>koszt</b>: każde +1 podwaja pracę."
        ],
        "takeaway": "Trzymaj hasła z wolnym, regulowanym hashem, nigdy jawnie ani z szybkim hashem.",
        "metrics": [
          {
            "label": "Twoje logowanie",
            "value": "≈ 0,25 s"
          },
          {
            "label": "Koszt 12 → 13",
            "value": "2× pracy"
          }
        ],
        "flows": [
          "od razu",
          "szybko",
          "wolno"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Zespół trzyma SHA-512(hasło) i mówi: „SHA-512 jest silniejsze niż SHA-256, więc jesteśmy bezpieczni”. Na czym polega prawdziwy problem?",
        "options": [
          "SHA-512 da się odwrócić",
          "Każdy hash ogólnego przeznaczenia jest szybki, więc próby zostają tanie; użyj bcrypt, scrypt lub Argon2id",
          "Skróty SHA-512 są za długie, by je przechowywać",
          "Żaden: SHA-512 nadaje się do haseł"
        ],
        "why": "Łamanie haseł to zgadywanie, nie odwracanie. Szybki hash pozwala sprawdzać miliardy prób na sekundę; wolny hash haseł czyni każdą próbę drogą."
      },
      {
        "q": "bcrypt z kosztem 12 trwa 0,25 s. Sprzęt staje się dwa razy szybszy. Co robisz?",
        "options": [
          "Przechodzę na SHA-256",
          "Podnoszę koszt do 13, by znów podwoić pracę",
          "Obniżam koszt do 11, by logowanie było szybkie"
        ],
        "why": "Współczynnik kosztu jest wykładniczy: +1 podwaja pracę, co przywraca dawny czas na hash."
      }
    ]
  },
  "salt": {
    "title": "Salt zabija gotowe tablice",
    "summary": "Troje użytkowników wybrało „sunshine1”. Bez salt ich hashe są identyczne i gotowa tablica łamie je od razu; z losowym salt dla każdego każdy hash jest unikalny.",
    "nodes": {
      "u1": {
        "label": "Ana",
        "sub": "sunshine1"
      },
      "u2": {
        "label": "Ben",
        "sub": "sunshine1"
      },
      "u3": {
        "label": "Chen",
        "sub": "sunshine1"
      },
      "salt": {
        "label": "Salt",
        "sub": "po 16 losowych bajtów"
      },
      "h": {
        "label": "Hash",
        "sub": "hash(hasło)",
        "tag": "hash"
      },
      "db": {
        "label": "Tabela users",
        "sub": "a1f9… · a1f9… · a1f9…"
      },
      "rt": {
        "label": "Tablica wyszukiwania",
        "sub": "gotowe hashe",
        "tag": "napastnik"
      }
    },
    "edges": {
      "r-d": "wyszukaj"
    },
    "steps": [
      {
        "title": "To samo hasło, ten sam hash",
        "text": [
          "Ana, Ben i Chen wybrali sunshine1. Strona zapisuje hash(hasło) bez żadnych dodatków: hash <b>bez salt</b>.",
          "Hashowanie jest deterministyczne, więc wszystkie trzy wiersze mają tę samą wartość."
        ],
        "metrics": [
          {
            "label": "Różne hashe",
            "value": "1 na 3 osoby"
          }
        ],
        "flows": [
          "sunshine1",
          "sunshine1",
          "sunshine1",
          "a1f9…"
        ]
      },
      {
        "title": "Równe wiersze zdradzają informacje",
        "text": [
          "Napastnik z tabelą widzi, że troje użytkowników ma to samo hasło i że to pewnie popularne hasło.",
          "Złam jeden wiersz, a masz wszystkie trzy. Identyczne hashe zamieniają jedną próbę w wiele <b>trafień</b>."
        ],
        "metrics": [
          {
            "label": "Potrzebne próby",
            "value": "1"
          },
          {
            "label": "Złamane konta",
            "value": "3"
          }
        ],
        "callout": "a1f9… występuje 3 razy: łamiesz raz, wygrywasz 3×"
      },
      {
        "title": "Zhashuj raz, łam zawsze",
        "text": [
          "Co gorsza, napastnik w ogóle nie musi hashować. Policzył hashe miliardów popularnych haseł raz, dawno temu.",
          "Łamanie to teraz wyszukiwanie. Gotowe tablice, jak <b>rainbow tables</b>, działają na każdą bazę bez salt z tym hashem."
        ],
        "metrics": [
          {
            "label": "Praca na bazę",
            "value": "≈ 0"
          }
        ],
        "flows": [
          "a1f9… = sunshine1"
        ]
      },
      {
        "title": "Dodaj losowy salt dla każdego",
        "text": [
          "Przy rejestracji wygeneruj 16 losowych bajtów dla każdego użytkownika: to <b>salt</b>. Zapisz hash(salt ‖ hasło), a salt trzymaj w tym samym wierszu; nie jest tajny.",
          "Teraz trzy hashe nie mają nic wspólnego."
        ],
        "subs": {
          "h": "hash(salt ‖ hasło)",
          "db": "7c02… · e95b… · 30da…"
        },
        "metrics": [
          {
            "label": "Różne hashe",
            "value": "3 na 3 osoby"
          }
        ],
        "flows": [
          "salt",
          "7c02…",
          "e95b…",
          "30da…"
        ]
      },
      {
        "title": "Tablice są teraz bezużyteczne",
        "text": [
          "Gotową tablicę trzeba by zbudować od nowa dla każdego możliwego salt: jest ich 2¹²⁸. Napastnik musi <b>zaczynać od zera</b> przy każdym użytkowniku.",
          "Salt nie spowalnia pojedynczej próby, więc łącz go z wolnym hashem. bcrypt, scrypt i Argon2 dodają salt za ciebie."
        ],
        "takeaway": "Unikalny losowy salt dla każdego, plus wolny hash.",
        "metrics": [
          {
            "label": "Gotowe tablice",
            "value": "bezużyteczne"
          },
          {
            "label": "Praca",
            "value": "× każda osoba"
          }
        ],
        "flows": [
          "brak trafienia"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Programista używa jednego stałego salt dla wszystkich, zapisanego w pliku konfiguracji. Co nadal jest źle?",
        "options": [
          "Nic: salt to salt",
          "Użytkownicy z tym samym hasłem nadal mają ten sam hash, a jedna tablica dla tego salt łamie wszystkich",
          "Salt musi być tajny, nie w konfiguracji",
          "Stały salt spowalnia hashowanie"
        ],
        "why": "Salt pomaga tylko, gdy jest unikalny dla każdego użytkownika. Jeden wspólny salt oznacza tylko, że napastnik buduje jedną nową tablicę i używa jej dla całej bazy."
      },
      {
        "q": "Gdzie trzymać salt każdego użytkownika?",
        "options": [
          "W osobnym, tajnym sejfie",
          "Obok hasha, w tym samym wierszu",
          "Nigdzie: generuj go od nowa przy każdym logowaniu"
        ],
        "why": "Salt nie jest tajny; potrzebujesz go, by przeliczyć hash przy logowaniu. Ma być unikalny, nie ukryty."
      }
    ]
  },
  "memory-hard-kdf": {
    "title": "KDF memory-hard: scrypt i Argon2",
    "summary": "Argon2id z 64 MB i 3 przebiegami zajmuje około 0,5 s na logowanie, a GPU z 24 GB może naraz liczyć tylko kilkaset prób zamiast tysięcy.",
    "nodes": {
      "login": {
        "label": "Twoje logowanie",
        "sub": "jedna osoba, jedna próba"
      },
      "argon": {
        "label": "Argon2id",
        "sub": "64 MB · 3 przebiegi",
        "tag": "KDF"
      },
      "mem": {
        "label": "Pamięć",
        "sub": "zapisana, potem czytana"
      },
      "gpu": {
        "label": "GPU do łamania",
        "sub": "16 384 rdzeni · 24 GB",
        "tag": "napastnik"
      },
      "slots": {
        "label": "Próby w locie",
        "sub": "≈ 16 000 naraz"
      }
    },
    "edges": {
      "g-s": "równolegle"
    },
    "steps": [
      {
        "title": "GPU wygrywa, robiąc tysiące naraz",
        "text": [
          "GPU ma tysiące małych rdzeni. Hashe, które potrzebują mało pamięci, jak SHA-256 czy nawet bcrypt (około 4 KB), mogą działać na większości z nich jednocześnie.",
          "Ta <b>równoległość</b> to prawdziwa przewaga napastnika nad twoim pojedynczym CPU serwera."
        ],
        "metrics": [
          {
            "label": "Rdzenie GPU",
            "value": "16 384"
          }
        ],
        "flows": [
          "próba"
        ]
      },
      {
        "title": "Niech każda próba wymaga dużo pamięci",
        "text": [
          "Funkcja <b>memory-hard</b> zmusza każde obliczenie do zapełnienia dużego bloku RAM i odczytania go w nieprzewidywalnej kolejności. Tak działają scrypt i Argon2.",
          "Mniej pamięci da się użyć tylko kosztem wielu przeliczeń, co zabiera więcej czasu."
        ],
        "metrics": [
          {
            "label": "Pamięć na próbę",
            "value": "64 MB"
          },
          {
            "label": "Przebiegi",
            "value": "3"
          }
        ],
        "flows": [
          "sunshine1",
          "zapisz 64 MB",
          "odczytaj"
        ]
      },
      {
        "title": "Dość tanie dla twojego serwera",
        "text": [
          "Przy 64 MB i 3 przebiegach jedno logowanie trwa na serwerze około 0,5 s, potem pamięć jest zwalniana. Te <b>parametry</b> są zapisane w ciągu hasha, więc możesz je później podnieść."
        ],
        "metrics": [
          {
            "label": "Czas logowania (ok.)",
            "value": "≈ 0,5 s"
          }
        ],
        "flows": [
          "login",
          "64 MB"
        ],
        "callout": "$argon2id$v=19$m=65536,t=3,p=4$…"
      },
      {
        "title": "GPU kończy się pamięć, nie rdzenie",
        "text": [
          "Napastnik też musi dać każdej próbie 64 MB. GPU z 24 GB mieści 24 GB ÷ 64 MB = 384 próby naraz.",
          "Większość z 16 384 rdzeni stoi bezczynnie. Pamięć to <b>wąskie gardło</b>, a jej skalowanie jest drogie, nawet w specjalnych układach."
        ],
        "subs": {
          "slots": "≈ 384 naraz"
        },
        "metrics": [
          {
            "label": "Przedtem",
            "value": "≈ 16 000 naraz"
          },
          {
            "label": "Argon2id 64 MB",
            "value": "≈ 384 naraz"
          }
        ],
        "flows": [
          "próba"
        ]
      },
      {
        "title": "Czego użyć",
        "text": [
          "W nowych systemach wybierz <b>Argon2id</b>; 64 MB z 3 przebiegami to jedno z ustawień zalecanych w RFC 9106. scrypt to dobry drugi wybór, potem bcrypt.",
          "PBKDF2 jest tylko time-hard; używaj go, gdy wymaga tego standard, np. FIPS, z dużą liczbą iteracji."
        ],
        "takeaway": "Samo spowolnienie nie wystarczy na GPU: każda próba musi też wymagać pamięci.",
        "flows": [
          "64 MB",
          "próba"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ustawiasz Argon2id na 256 MB na hash. GPU do łamania ma 24 GB. Ile mniej więcej prób może liczyć naraz?",
        "options": [
          "Około 16 000",
          "Około 96",
          "Około 384",
          "Około 24"
        ],
        "why": "24 GB ÷ 256 MB ≈ 96. Im więcej pamięci wymaga każda próba, tym mniej zmieści się na karcie naraz."
      },
      {
        "q": "Dlaczego bcrypt jest słabszy od Argon2id wobec GPU, nawet przy podobnym czasie na hash?",
        "options": [
          "bcrypt nie ma salt",
          "bcrypt potrzebuje tylko kilku KB pamięci, więc wiele prób działa równolegle",
          "bcrypt daje krótsze hashe"
        ],
        "why": "bcrypt jest wolny, ale mały w pamięci. Argon2id pozwala wybrać duży koszt pamięci, co ogranicza liczbę prób naraz."
      }
    ]
  }
});
