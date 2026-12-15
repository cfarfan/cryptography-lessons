// Polski: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "csprng": {
    "title": "Bezpieczna losowość kontra Math.random",
    "summary": "Strona robi tokeny resetu hasła przez Math.random. Napastnik prosi o kilka dla własnego konta, odtwarza stan generatora i przewiduje token ofiary.",
    "nodes": {
      "atk": {
        "label": "Napastnik",
        "sub": "też ma konto",
        "tag": "napastnik"
      },
      "vic": {
        "label": "Ana",
        "sub": "dostaje maile resetu"
      },
      "app": {
        "label": "Usługa resetu",
        "sub": "token = Math.random()"
      },
      "prng": {
        "label": "Stan PRNG",
        "sub": "128 bitów, wzór",
        "tag": "zwykły PRNG"
      },
      "os": {
        "label": "CSPRNG systemu",
        "sub": "entropia sprzętowa",
        "tag": "bezpieczny"
      },
      "sol": {
        "label": "Solver stanu",
        "sub": "zna algorytm"
      }
    },
    "edges": {
      "p-a": "next()",
      "o-a": "32 bajty",
      "a-v": "token mailem",
      "x-a": "reset",
      "a-x": "token",
      "x-s": "3 tokeny"
    },
    "steps": [
      {
        "title": "Tokeny, które wyglądają losowo",
        "text": [
          "Nie pamiętasz hasła? Strona wysyła mailem link resetu z tokenem zbudowanym z Math.random(). Wygląda losowo: k3f9q2xw….",
          "Ale Math.random to <b>PRNG</b>: stały wzór, który zamienia mały wewnętrzny stan w kolejną liczbę. Zrobiono go do gier i symulacji, nie do sekretów."
        ],
        "flows": [
          "next()",
          "k3f9q2xw…"
        ]
      },
      {
        "title": "Napastnik zbiera kilka tokenów",
        "text": [
          "Napastnik trzy razy klika „nie pamiętam hasła” na własnym koncie i dostaje trzy tokeny.",
          "Każdy token to kawałek <b>wyjścia</b> generatora, a wyjścia zależą wprost od ukrytego stanu."
        ],
        "metrics": [
          {
            "label": "Widziane tokeny",
            "value": "3"
          }
        ],
        "flows": [
          "resetuj mnie",
          "next()",
          "token 1, 2, 3"
        ]
      },
      {
        "title": "Wylicz ukryty stan",
        "text": [
          "Algorytm jest jawny (V8 używa xorshift128+). Solver znajduje jedyny 128-bitowy stan, który daje te trzy tokeny. To <b>odtworzenie stanu</b>.",
          "Od teraz napastnik może policzyć każde przyszłe wyjście."
        ],
        "metrics": [
          {
            "label": "Ukryty stan",
            "value": "odtworzony"
          }
        ],
        "flows": [
          "3 tokeny",
          "stan znaleziony"
        ]
      },
      {
        "title": "Przewidź token Any",
        "text": [
          "Napastnik prosi o reset konta Any. Strona wysyła jej kolejne wyjście, które napastnik już policzył.",
          "Otwiera link resetu, zanim Ana przeczyta maila. To <b>przejęcie konta</b>."
        ],
        "metrics": [
          {
            "label": "Konto Any",
            "value": "przejęte"
          }
        ],
        "flows": [
          "reset ana",
          "p8d1m0zr…",
          "p8d1m0zr…"
        ],
        "callout": "Przewidziany token: p8d1m0zr…"
      },
      {
        "title": "Użyj CSPRNG systemu",
        "text": [
          "<b>CSPRNG</b> (kryptograficznie bezpieczny PRNG) jest zasilany przez system operacyjny szumem sprzętowym i zaprojektowany tak, by dawne wyjścia nic nie mówiły o przyszłych.",
          "Używaj crypto.randomBytes w Node.js, secrets w Pythonie, SecureRandom w Javie. Solver nic nie wskóra."
        ],
        "takeaway": "Wszystko tajne (klucze, tokeny, salty, nonce) pochodzi z CSPRNG systemu.",
        "subs": {
          "app": "token = 32 bajty CSPRNG"
        },
        "metrics": [
          {
            "label": "Przewidzenie",
            "value": "niewykonalne"
          }
        ],
        "flows": [
          "32 bajty",
          "token",
          "bez wzorca"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Które źródło jest właściwe dla ID sesji w Pythonie?",
        "options": [
          "random.randint z ziarnem z bieżącego czasu",
          "secrets.token_urlsafe(32)",
          "uuid1(), który zawiera znacznik czasu i adres MAC",
          "hash(username + time)"
        ],
        "why": "Moduł secrets czyta CSPRNG systemu. Moduł random, znaczniki czasu i uuid1 są dla napastnika przewidywalne."
      },
      {
        "q": "Zasilenie PRNG w stylu Math.random tajnym 64-bitowym ziarnem rozwiązuje problem. Prawda?",
        "options": [
          "Prawda: tajne ziarno czyni wyjścia nieprzewidywalnymi",
          "Fałsz: jego wyjścia nadal zdradzają stan, a wzór nie jest zaprojektowany, by go ukrywać"
        ],
        "why": "Zwykły PRNG zdradza swój stan przez wyjścia bez względu na to, jak go zasilono. CSPRNG jest zaprojektowany tak, by wyjścia nie odsłaniały stanu."
      }
    ]
  },
  "entropy": {
    "title": "Entropia to liczenie prób",
    "summary": "Losowe hasło z 8 małych liter ma około 38 bitów entropii, cztery losowe słowa z listy 7 776 słów około 52, a losowy klucz 128: każdy bit podwaja liczbę prób.",
    "nodes": {
      "pw": {
        "label": "8 małych liter",
        "sub": "qmzvtrkb"
      },
      "dw": {
        "label": "4 losowe słowa",
        "sub": "otter-lamp-ninth-grove"
      },
      "key": {
        "label": "Klucz 128-bitowy",
        "sub": "losowe bajty"
      },
      "coin": {
        "label": "Jeden bit",
        "sub": "2 opcje · 10 bitów = 1 024"
      },
      "rig": {
        "label": "Maszyna do zgadywania",
        "sub": "10¹⁰ prób / s",
        "tag": "napastnik"
      }
    },
    "edges": {
      "r-p": "2³⁸ prób",
      "r-d": "2⁵² prób",
      "r-k": "2¹²⁸ prób"
    },
    "steps": [
      {
        "title": "Bit to rzut monetą",
        "text": [
          "Jeden losowy rzut monetą ma dwa równie prawdopodobne wyniki: jeden bit. Dziesięć rzutów daje 2¹⁰ = 1 024 wyniki.",
          "<b>Entropia</b> liczy w bitach, iloma równie prawdopodobnymi wartościami może być sekret. Każdy dodatkowy bit podwaja liczbę prób potrzebnych napastnikowi."
        ],
        "metrics": [
          {
            "label": "1 bit",
            "value": "2"
          },
          {
            "label": "10 bitów",
            "value": "1 024"
          },
          {
            "label": "20 bitów",
            "value": "≈ 1 milion"
          }
        ]
      },
      {
        "title": "8 losowych małych liter: 38 bitów",
        "text": [
          "Każda litera ma 26 opcji, więc 8 liter daje 26⁸ ≈ 2×10¹¹ haseł. To około 2³⁸: <b>38 bitów</b>.",
          "Przy szybkim hashu i 10¹⁰ prób na sekundę sprawdzenie wszystkich trwa około 21 sekund."
        ],
        "metrics": [
          {
            "label": "Entropia",
            "value": "≈ 38 bitów"
          },
          {
            "label": "Czas na wszystkie",
            "value": "≈ 21 s"
          }
        ],
        "flows": [
          "próba"
        ]
      },
      {
        "title": "4 losowe słowa: 52 bity",
        "text": [
          "Rzuć kośćmi, by wybrać 4 słowa z listy 7 776 słów (metoda <b>diceware</b>). Każde słowo dodaje log₂ 7 776 ≈ 12,9 bitu; cztery dają około 52.",
          "Ta sama maszyna: około 4 dni. Za wolnym hashem jak bcrypt dużo dłużej. I łatwo to zapamiętać."
        ],
        "metrics": [
          {
            "label": "Entropia",
            "value": "≈ 52 bity"
          },
          {
            "label": "Czas na wszystkie",
            "value": "≈ 4 dni"
          }
        ],
        "flows": [
          "próba"
        ]
      },
      {
        "title": "Losowy klucz 128-bitowy",
        "text": [
          "Klucz z 16 losowych bajtów z CSPRNG ma <b>128 bitów</b>: 2¹²⁸ ≈ 3,4×10³⁸ wartości.",
          "Przy 10¹⁰ prób na sekundę to około 10²¹ lat. Maszyny potrzebują kluczy; ludzie potrzebują fraz."
        ],
        "metrics": [
          {
            "label": "Entropia",
            "value": "128 bitów"
          },
          {
            "label": "Czas na wszystkie",
            "value": "≈ 10²¹ lat"
          }
        ],
        "flows": [
          "próba"
        ]
      },
      {
        "title": "Liczy się tylko losowość",
        "text": [
          "Te liczby są prawdziwe tylko wtedy, gdy sekret wybrano <b>losowo</b>. „Sunshine1” też ma 9 znaków, ale wybierają je ludzie, więc jest blisko szczytu każdej listy prób.",
          "Entropia mierzy, jak sekret wybrano, a nie jak wygląda."
        ],
        "takeaway": "Entropia = log₂(równie prawdopodobnych opcji). Każdy bit podwaja pracę napastnika.",
        "subs": {
          "pw": "Sunshine1: wybór człowieka"
        },
        "metrics": [
          {
            "label": "+1 bit",
            "value": "2× prób"
          },
          {
            "label": "+10 bitów",
            "value": "≈ 1 000× prób"
          }
        ],
        "flows": [
          "Sunshine1?",
          "próba",
          "próba"
        ]
      }
    ],
    "quiz": [
      {
        "q": "PIN ma 6 losowych cyfr. Ile to mniej więcej bitów entropii?",
        "options": [
          "6 bitów",
          "Około 20 bitów",
          "Około 60 bitów",
          "128 bitów"
        ],
        "why": "10⁶ = 1 000 000 wartości, a 2²⁰ ≈ 1 048 576, więc około 20 bitów. Mało, dlatego PIN-y potrzebują limitu prób."
      },
      {
        "q": "Generator haseł wybiera 5 losowych słów z listy 7 776 słów. Ile to mniej więcej bitów?",
        "options": [
          "Około 39",
          "Około 52",
          "Około 65",
          "Około 128"
        ],
        "why": "Każde słowo dodaje log₂ 7 776 ≈ 12,9 bitu, więc 5 słów daje około 65 bitów: 7 776 razy więcej prób niż 4 słowa."
      }
    ]
  }
});
