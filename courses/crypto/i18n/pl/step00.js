// Polski: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "crypto-promises": {
    "title": "Kłódka, odcisk, pieczęć",
    "summary": "Ana wysyła Benowi mailem fakturę na 500 $ przez Wi-Fi w kawiarni. Eve ją czyta, Mallory ją zmienia, a każde narzędzie kryptograficzne zatrzymuje inny atak.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "faktura: 500 $"
      },
      "wifi": {
        "label": "Wi-Fi kawiarni",
        "sub": "każdy w pobliżu",
        "tag": "sieć"
      },
      "ben": {
        "label": "Ben",
        "sub": "płaci faktury"
      },
      "eve": {
        "label": "Eve",
        "sub": "czyta ruch",
        "tag": "napastnik"
      },
      "mal": {
        "label": "Mallory",
        "sub": "zmienia ruch",
        "tag": "napastnik"
      },
      "tools": {
        "label": "Narzędzia",
        "sub": "(pusto)"
      }
    },
    "edges": {
      "a-w": "faktura",
      "w-b": "faktura",
      "w-e": "kopia",
      "m-w": "zmiana"
    },
    "steps": [
      {
        "title": "Faktura przechodzi przez otwartą sieć",
        "text": [
          "Ana wysyła Benowi fakturę: zapłać 500 $ na jej konto. Idzie ona przez Wi-Fi w kawiarni, gdzie każdy w pobliżu może zobaczyć lub zmienić pakiety.",
          "Kryptografia składa kilka osobnych <b>obietnic</b>. Zobaczmy, jaki atak zatrzymuje każda z nich."
        ],
        "metrics": [
          {
            "label": "Faktura",
            "value": "500 $"
          }
        ],
        "flows": [
          "500 $",
          "500 $"
        ]
      },
      {
        "title": "Eve czyta wszystko",
        "text": [
          "Eve tylko słucha. Kopiuje fakturę i zna już konto Any oraz jej klientów.",
          "Złamana obietnica to <b>poufność</b>: przeczytać to powinni tylko Ana i Ben."
        ],
        "metrics": [
          {
            "label": "Poufność",
            "value": "złamana"
          }
        ],
        "flows": [
          "500 $",
          "kopia"
        ],
        "callout": "Zapłać 500 $ na IBAN DE89 3704…"
      },
      {
        "title": "Mallory zmienia kwotę",
        "text": [
          "Mallory jest gorsza: siedzi pośrodku i przepisuje 500 $ na 5 000 $, z własnym numerem konta.",
          "Ben tego nie zauważy. Złamana obietnica to <b>integralność</b>: wiadomość dociera dokładnie taka, jak ją wysłano."
        ],
        "metrics": [
          {
            "label": "Integralność",
            "value": "złamana"
          },
          {
            "label": "Ben płaci",
            "value": "5 000 $"
          }
        ],
        "flows": [
          "500 $",
          "zmiana",
          "5 000 $"
        ]
      },
      {
        "title": "Kłódka: szyfrowanie",
        "text": [
          "Ana i Ben dzielą tajny klucz. Ana miesza nim fakturę: to <b>szyfrowanie</b>. Eve kopiuje teraz tylko szum.",
          "Uwaga: kłódka ukrywa treść, ale sama nie dowodzi, że nikt przy niej nie majstrował."
        ],
        "subs": {
          "ana": "szyfruje kluczem",
          "eve": "widzi tylko szum",
          "tools": "kłódka: tajność"
        },
        "metrics": [
          {
            "label": "Poufność",
            "value": "zachowana"
          }
        ],
        "flows": [
          "9f3a…",
          "9f3a…"
        ],
        "callout": "9f3a 1c77 e0b2 … (szum)"
      },
      {
        "title": "Odcisk palca: hash",
        "text": [
          "Ana dołącza <b>hash</b> faktury, krótki odcisk palca. Każda zmiana faktury go zmienia.",
          "Ale hash może policzyć każdy. Mallory zmienia kwotę, liczy nowy odcisk i sprawdzenie Bena dalej przechodzi."
        ],
        "subs": {
          "tools": "kłódka: tajność · hash: zmiany"
        },
        "metrics": [
          {
            "label": "Przypadkowa zmiana",
            "value": "wykryta"
          },
          {
            "label": "Mallory",
            "value": "nie zatrzymana"
          }
        ],
        "flows": [
          "5 000 $ + nowy hash",
          "sprawdzenie OK"
        ]
      },
      {
        "title": "Pieczęć: MAC lub podpis",
        "text": [
          "Pieczęć to odcisk, który może zrobić tylko posiadacz klucza. <b>MAC</b> miesza wspólny klucz z tagiem; podpis cyfrowy używa klucza prywatnego Any.",
          "Mallory nie przeliczy pieczęci dla 5 000 $, więc Ben odrzuca zmianę."
        ],
        "takeaway": "Tylko pieczęć z kluczem zatrzyma napastnika, który umie zmienić i przeliczyć.",
        "subs": {
          "ben": "odrzuca złą pieczęć",
          "mal": "zmiany odrzucone",
          "tools": "kłódka: tajność · hash: zmiany · pieczęć: nadawca"
        },
        "metrics": [
          {
            "label": "Integralność",
            "value": "zachowana"
          },
          {
            "label": "Autentyczność",
            "value": "zachowana"
          }
        ],
        "flows": [
          "5 000 $, stara pieczęć",
          "zła pieczęć"
        ]
      },
      {
        "title": "Każde narzędzie dotrzymuje jednej obietnicy",
        "text": [
          "Prawdziwe systemy, jak HTTPS, łączą wszystkie trzy: szyfrują dla tajności, pieczętują dla integralności i pochodzenia.",
          "Wybierając narzędzie, najpierw zapytaj, <b>której obietnicy</b> potrzebujesz. Większość błędów kryptograficznych to kłódka tam, gdzie trzeba było pieczęci, albo odwrotnie."
        ],
        "takeaway": "Kłódka ukrywa, odcisk wykrywa zmianę, pieczęć dowodzi, kto wysłał.",
        "subs": {
          "ben": "płaci 500 $"
        },
        "metrics": [
          {
            "label": "Tajność",
            "value": "kłódka"
          },
          {
            "label": "Integralność",
            "value": "pieczęć"
          },
          {
            "label": "Pochodzenie",
            "value": "pieczęć"
          }
        ],
        "flows": [
          "kłódka + pieczęć",
          "500 $"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Firma szyfruje kopie zapasowe, ale nigdy nie dodaje MAC ani podpisu. Przed którym atakiem NIE jest chroniona?",
        "options": [
          "Ktoś czyta pliki kopii",
          "Ktoś po cichu zmienia pliki kopii",
          "Ktoś zgaduje treść plików z szyfrogramu"
        ],
        "why": "Szyfrowanie daje tajność. Wykrywanie zmian wymaga ochrony integralności: MAC, podpisu albo szyfru uwierzytelnionego."
      },
      {
        "q": "Strona pobierania podaje hash SHA-256 obok pliku, oba z tego samego zhakowanego serwera. Czego dowodzi hash?",
        "options": [
          "Że plik jest oryginalny",
          "Niczego przydatnego: napastnik może podmienić oba",
          "Że serwer jest autentyczny"
        ],
        "why": "Hash nie ma klucza, więc kto może zmienić plik, może też opublikować pasujący hash. Dowód pochodzenia wymaga pieczęci: MAC lub podpisu."
      }
    ]
  },
  "kerckhoffs": {
    "title": "Tajny klucz, jawny projekt",
    "summary": "Napastnik ma pełną specyfikację AES i szyfrogram; brakuje mu tylko 128-bitowego klucza, a sprawdzenie wszystkich kluczy zajęłoby około 10¹⁹ lat.",
    "nodes": {
      "design": {
        "label": "Projekt AES",
        "sub": "jawny, sprawdzony",
        "tag": "jawne"
      },
      "key": {
        "label": "Tajny klucz",
        "sub": "128 losowych bitów",
        "tag": "tajne"
      },
      "enc": {
        "label": "Szyfruj",
        "sub": "AES-128",
        "tag": "szyfr"
      },
      "ct": {
        "label": "Szyfrogram",
        "sub": "wysłany jawnie"
      },
      "atk": {
        "label": "Napastnik",
        "sub": "zna AES, nie klucz",
        "tag": "napastnik"
      },
      "rig": {
        "label": "Maszyna do łamania",
        "sub": "10¹² kluczy / s",
        "tag": "napastnik"
      }
    },
    "edges": {
      "d-e": "algorytm",
      "k-e": "klucz",
      "e-c": "szyfrogram",
      "d-a": "czyta spec",
      "r-c": "próbuj klucz"
    },
    "steps": [
      {
        "title": "Dwa wejścia: projekt i klucz",
        "text": [
          "Szyfr taki jak AES ma dwie części: algorytm, który jest jawny, i klucz, który znasz tylko ty.",
          "<b>Zasada Kerckhoffsa</b>: system powinien być bezpieczny, nawet jeśli wszystko oprócz klucza jest jawne."
        ],
        "metrics": [
          {
            "label": "Jawne",
            "value": "algorytm"
          },
          {
            "label": "Tajne",
            "value": "tylko klucz"
          }
        ],
        "flows": [
          "AES",
          "klucz",
          "9f3a…"
        ]
      },
      {
        "title": "Załóż, że napastnik zna projekt",
        "text": [
          "Napastnik czyta specyfikację AES, pobiera otwarty kod i przechwytuje szyfrogram. To nie szkodzi.",
          "Ukrywanie algorytmu, czyli <b>security through obscurity</b>, zawodzi, gdy tylko ktoś go odtworzy, a tajny projekt nigdy nie przechodzi publicznej weryfikacji."
        ],
        "flows": [
          "spec"
        ],
        "callout": "Mam specyfikację, kod i szyfrogram. Bez klucza."
      },
      {
        "title": "Zostaje tylko zgadywanie klucza",
        "text": [
          "Bez luki w AES jedynym atakiem jest <b>brute force</b>: próbuj kluczy po kolei, aż szyfrogram odszyfruje się do czegoś sensownego.",
          "Ta maszyna sprawdza bilion (10¹²) kluczy na sekundę."
        ],
        "metrics": [
          {
            "label": "Możliwe klucze",
            "value": "2¹²⁸ ≈ 3,4×10³⁸"
          },
          {
            "label": "Szybkość",
            "value": "10¹² / s"
          }
        ],
        "flows": [
          "klucz #1",
          "klucz #2",
          "klucz #3"
        ]
      },
      {
        "title": "10¹⁹ lat",
        "text": [
          "3,4×10³⁸ kluczy po 10¹² na sekundę to około 3,4×10²⁶ sekund: mniej więcej <b>10¹⁹ lat</b> na sprawdzenie wszystkich.",
          "Wszechświat ma około 1,4×10¹⁰ lat. Miliard takich maszyn nadal potrzebuje dziesięciu miliardów lat."
        ],
        "takeaway": "128-bitowego klucza nie da się złamać brute force. Napastnicy szukają innych słabości.",
        "metrics": [
          {
            "label": "Czas na wszystkie",
            "value": "≈ 10¹⁹ lat"
          },
          {
            "label": "Wiek wszechświata",
            "value": "1,4×10¹⁰ lat"
          }
        ],
        "flows": [
          "dalej zgaduje"
        ]
      },
      {
        "title": "40-bitowy klucz pada w sekundę",
        "text": [
          "W latach 90. amerykańskie przepisy eksportowe ograniczały niektóre produkty do 40-bitowych kluczy, tzw. kryptografii <b>export-grade</b>.",
          "2⁴⁰ to około 1,1×10¹² kluczy: ta sama maszyna sprawdza je wszystkie w około sekundę."
        ],
        "subs": {
          "key": "40 bitów (export grade)"
        },
        "metrics": [
          {
            "label": "Możliwe klucze",
            "value": "2⁴⁰ ≈ 1,1×10¹²"
          },
          {
            "label": "Czas na wszystkie",
            "value": "≈ 1 sekunda"
          }
        ],
        "flows": [
          "znalazł"
        ]
      },
      {
        "title": "Każdy bit podwaja pracę",
        "text": [
          "Przejście z 40 na 128 bitów nie czyni ataku 3 razy trudniejszym: czyni go 2⁸⁸ razy trudniejszym, bo każdy dodatkowy bit <b>podwaja</b> liczbę kluczy.",
          "Więc projekt trzymaj jawny, klucz tajny, a klucz długi."
        ],
        "takeaway": "Jawny algorytm, tajny klucz, długi klucz.",
        "subs": {
          "key": "128 losowych bitów"
        },
        "metrics": [
          {
            "label": "40 → 128 bitów",
            "value": "2⁸⁸ × więcej pracy"
          }
        ],
        "flows": [
          "klucz 128-bit",
          "9f3a…"
        ]
      }
    ],
    "quiz": [
      {
        "q": "DES używa 56-bitowych kluczy. Przy 10¹² kluczy na sekundę ile mniej więcej trwa sprawdzenie wszystkich?",
        "options": [
          "Około 20 godzin",
          "Około 2 000 lat",
          "Około 10¹⁹ lat",
          "Około sekundy"
        ],
        "why": "2⁵⁶ ≈ 7,2×10¹⁶ kluczy ÷ 10¹² na sekundę ≈ 72 000 sekund, około 20 godzin. Dlatego DES wycofano."
      },
      {
        "q": "Dostawca mówi: „Nasz szyfr jest własnościowy i tajny, więc bezpieczniejszy niż AES”. Jaka jest najlepsza odpowiedź?",
        "options": [
          "Zgoda: napastnik nie zaatakuje tego, czego nie widzi",
          "Tajny projekt w końcu wycieka i nigdy nie był publicznie sprawdzony; tajny powinien być tylko klucz",
          "Tylko jeśli jego klucz jest dłuższy niż 128 bitów"
        ],
        "why": "Zasada Kerckhoffsa: zakładaj, że napastnik zna algorytm. Jawnym, dobrze zbadanym szyfrom ufa się właśnie dlatego, że wielu ekspertów nie zdołało ich złamać."
      }
    ]
  }
});
