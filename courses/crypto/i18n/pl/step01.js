// Polski: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hash-fingerprint": {
    "title": "Hash to odcisk palca",
    "summary": "Pobierasz 4 GB obraz ISO Linuksa i porównujesz go z opublikowanym SHA-256: 32 bajty, które zmieniają się całkowicie, gdy w pliku zmieni się choćby jeden bit.",
    "nodes": {
      "iso": {
        "label": "linux.iso",
        "sub": "pobrane 4 GB"
      },
      "bad": {
        "label": "Uszkodzona kopia",
        "sub": "jeden bit zmieniony"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "funkcja hashująca",
        "tag": "hash"
      },
      "dig": {
        "label": "Twój skrót",
        "sub": "32 bajty"
      },
      "pub": {
        "label": "Opublikowany hash",
        "sub": "strona wydania, HTTPS"
      }
    },
    "edges": {
      "i-s": "czyta 4 GB",
      "s-d": "skrót",
      "p-d": "porównaj",
      "b-s": "czyta 4 GB",
      "d-i": "odwrócić?"
    },
    "steps": [
      {
        "title": "Czy ten plik 4 GB jest prawdziwy?",
        "text": [
          "Pobierasz z mirrora 4 GB instalator Linuksa. Kilka bitów mogło się uszkodzić albo mirror mógł podać zmanipulowany plik.",
          "<b>Funkcja hashująca</b>, taka jak SHA-256, czyta każdy bajt i zwraca krótki skrót: odcisk palca pliku."
        ],
        "metrics": [
          {
            "label": "Wejście",
            "value": "4 GB"
          },
          {
            "label": "Skrót",
            "value": "32 bajty"
          }
        ],
        "flows": [
          "4 GB",
          "e3b7…41fa"
        ]
      },
      {
        "title": "To samo wejście, ten sam skrót, stały rozmiar",
        "text": [
          "Zhashuj ten sam plik jeszcze raz, a dostaniesz dokładnie te same 64 znaki hex. Hashowanie jest <b>deterministyczne</b>.",
          "Plik 1-bajtowy i plik 4 GB dają po 256 bitów. Rozmiar skrótu nigdy nie zależy od wejścia."
        ],
        "subs": {
          "dig": "256 bitów · e3b7…41fa"
        },
        "flows": [
          "te same 4 GB",
          "e3b7…41fa"
        ],
        "callout": "Raz: e3b7…41fa · Dwa: e3b7…41fa"
      },
      {
        "title": "Porównaj z opublikowanym hashem",
        "text": [
          "Projekt publikuje SHA-256 każdego wydania na własnej stronie. Porównujesz z nim swój skrót.",
          "Wszystkie 64 znaki się zgadzają, więc twój plik jest bit w bit wydaniem. To sprawdzenie to weryfikacja <b>integralności</b>."
        ],
        "takeaway": "Równe skróty oznaczają w praktyce równe pliki.",
        "metrics": [
          {
            "label": "Zgodność",
            "value": "64 / 64 hex"
          }
        ],
        "flows": [
          "e3b7…41fa"
        ]
      },
      {
        "title": "Zmień jeden bit, zmienisz pół skrótu",
        "text": [
          "Teraz zhashuj kopię z jednym zmienionym bitem na 32 miliardy. Nowy skrót wygląda na zupełnie niepowiązany.",
          "Zmienia się około połowy z 256 bitów wyniku. To <b>efekt lawiny</b>: nie ma skrótu „prawie pasującego”."
        ],
        "subs": {
          "dig": "256 bitów · 07c2…b19e"
        },
        "metrics": [
          {
            "label": "Zmienione bity wejścia",
            "value": "1 z 3,2×10¹⁰"
          },
          {
            "label": "Zmienione bity skrótu",
            "value": "≈ 128 z 256"
          }
        ],
        "flows": [
          "1 bit inny",
          "07c2…b19e"
        ]
      },
      {
        "title": "Nie da się tego cofnąć",
        "text": [
          "Czy ktoś odbuduje plik 4 GB z jego 32-bajtowego skrótu? Nie: hash jest jednokierunkowy.",
          "Znalezienie jakiegokolwiek wejścia dla danego skrótu wymaga około 2²⁵⁶ prób. To <b>odporność na przeciwobraz</b>."
        ],
        "takeaway": "Hash: to samo wejście, ten sam skrót o stałym rozmiarze; drobna zmiana, całkiem nowy skrót; bez drogi powrotnej.",
        "subs": {
          "dig": "256 bitów · e3b7…41fa"
        },
        "metrics": [
          {
            "label": "Odwrócenie skrótu",
            "value": "≈ 2²⁵⁶ prób"
          }
        ],
        "flows": [
          "odwrócić?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Hashujesz SHA-256 plik 10-bajtowy i plik 10 GB. Jak długie są oba skróty?",
        "options": [
          "10 bajtów i około 10 GB",
          "Oba po 32 bajty (256 bitów)",
          "Oba po 64 bajty",
          "To zależy od treści"
        ],
        "why": "Funkcja hashująca zawsze daje wynik o stałym rozmiarze. SHA-256 daje 256 bitów, pokazywanych jako 64 znaki hex."
      },
      {
        "q": "Skróty dwóch pobranych plików różnią się tylko ostatnim znakiem hex. Co to mówi?",
        "options": [
          "Pliki są prawie identyczne",
          "Pliki się różnią; nic więcej ze skrótów nie wyczytasz",
          "Różni się tylko ostatni bajt pliku"
        ],
        "why": "Przez efekt lawiny podobne skróty nie oznaczają podobnych plików. Każda różnica w skrócie znaczy tylko, że wejścia są różne."
      }
    ]
  },
  "hash-collisions": {
    "title": "Kolizje i granica urodzinowa",
    "summary": "W pokoju z 23 osobami wspólne urodziny to rzut monetą. Ta sama matematyka sprawia, że n-bitowy hash opiera się kolizjom tylko przez około 2^(n/2) prób.",
    "nodes": {
      "room": {
        "label": "Impreza na 23",
        "sub": "365 możliwych urodzin"
      },
      "pairs": {
        "label": "Pary",
        "sub": "23 × 22 / 2 = 253"
      },
      "match": {
        "label": "Wspólne urodziny",
        "sub": "szansa: ?"
      },
      "hash": {
        "label": "Hash n-bitowy",
        "sub": "2ⁿ możliwych skrótów",
        "tag": "hash"
      },
      "atk": {
        "label": "Polowanie na kolizję",
        "sub": "hashuj losowe wejścia",
        "tag": "napastnik"
      },
      "real": {
        "label": "Prawdziwe hashe",
        "sub": "MD5 · 128 bitów"
      }
    },
    "edges": {
      "r-p": "porównaj wszystko",
      "p-m": "jakieś równe?",
      "r-m": "zgadnij"
    },
    "steps": [
      {
        "title": "23 osoby, 365 dni urodzin",
        "text": [
          "Na imprezie z 23 gośćmi: jaka jest szansa, że dwoje ma urodziny tego samego dnia? Większość zgaduje około 6%, bo 23 to mało przy 365.",
          "Prawdziwa odpowiedź zaskakuje i jest kluczem do <b>paradoksu urodzin</b>."
        ],
        "metrics": [
          {
            "label": "Goście",
            "value": "23"
          },
          {
            "label": "Dni",
            "value": "365"
          }
        ],
        "flows": [
          "6%?"
        ]
      },
      {
        "title": "Chodzi o pary, nie o ludzi",
        "text": [
          "Dopasować może się dowolna dwójka, a 23 gości tworzy 253 <b>pary</b>. Każda para ma szansę 1 na 365.",
          "Przy tylu szansach prawdopodobieństwo co najmniej jednej zgodności sięga 50,7%. W przybliżeniu: zgodności pojawiają się po około √365 ≈ 19 osobach."
        ],
        "subs": {
          "match": "szansa: 50,7%"
        },
        "metrics": [
          {
            "label": "Pary",
            "value": "253"
          },
          {
            "label": "P(zgodność)",
            "value": "50,7%"
          }
        ],
        "flows": [
          "253 pary",
          "trafienie!"
        ]
      },
      {
        "title": "Hashe też mają urodziny",
        "text": [
          "<b>Kolizja</b> to dwa różne wejścia z tym samym skrótem. Napastnik hashuje losowe wejścia i czeka, aż jakieś dwa się zgodzą.",
          "Dla n-bitowego hasha trwa to około 2<sup>n/2</sup> prób, pierwiastek z 2ⁿ, tak jak √365 przy urodzinach."
        ],
        "takeaway": "Hash n-bitowy daje tylko około n/2 bitów odporności na kolizje.",
        "metrics": [
          {
            "label": "Trafić dany skrót",
            "value": "≈ 2ⁿ"
          },
          {
            "label": "Znaleźć dowolną parę",
            "value": "≈ 2^(n/2)"
          }
        ],
        "flows": [
          "skrót"
        ]
      },
      {
        "title": "MD5: 128 bitów, złamany",
        "text": [
          "MD5 ma 128-bitowe skróty, więc nawet idealny projekt dałby tylko 2⁶⁴ odporności na kolizje.",
          "Co gorsza, w 2004 badacze znaleźli drogi na skróty. Dziś laptop znajduje kolizje MD5 w kilka sekund. MD5 jest <b>złamany</b> do wszystkiego, co dotyczy bezpieczeństwa."
        ],
        "metrics": [
          {
            "label": "Granica MD5",
            "value": "2⁶⁴"
          },
          {
            "label": "Prawdziwy atak",
            "value": "sekundy"
          }
        ],
        "flows": [
          "sekundy"
        ]
      },
      {
        "title": "SHA-1: 160 bitów, SHAttered",
        "text": [
          "SHA-1 ma 160-bitowe skróty: granica 2⁸⁰. W 2017 atak <b>SHAttered</b> zbudował dwa różne pliki PDF z tym samym SHA-1.",
          "Kosztował około 2⁶³ obliczeń SHA-1, ogrom, ale osiągalny dla sprzętu skali Google. Przeglądarki i tak już wycofywały certyfikaty SHA-1."
        ],
        "subs": {
          "real": "SHA-1 · 160 bitów"
        },
        "metrics": [
          {
            "label": "Granica SHA-1",
            "value": "2⁸⁰"
          },
          {
            "label": "SHAttered (2017)",
            "value": "≈ 2⁶³"
          }
        ],
        "flows": [
          "≈ 2⁶³ pracy"
        ]
      },
      {
        "title": "SHA-256: 2¹²⁸ i trzyma",
        "text": [
          "SHA-256 ma 256-bitowe skróty, więc kolizja wymaga około 2¹²⁸ prób, tyle samo co brute force 128-bitowego klucza.",
          "Nie znamy żadnej drogi na skróty. Używaj <b>SHA-256</b>, SHA-3 lub BLAKE2 wszędzie tam, gdzie kolizje mają znaczenie: certyfikaty, podpisy, ID plików."
        ],
        "takeaway": "Chcesz 128 bitów odporności na kolizje? Potrzebujesz 256-bitowego hasha.",
        "subs": {
          "hash": "256 bitów · 2²⁵⁶ skrótów",
          "real": "SHA-256 · 256 bitów"
        },
        "metrics": [
          {
            "label": "Granica SHA-256",
            "value": "2¹²⁸"
          },
          {
            "label": "Znany atak",
            "value": "brak"
          }
        ],
        "flows": [
          "skrót",
          "trzeba 2¹²⁸"
        ]
      }
    ],
    "quiz": [
      {
        "q": "System używa 64-bitowego hasha jako unikalnego ID wgranych plików. Po ilu mniej więcej plikach kolizja staje się prawdopodobna?",
        "options": [
          "Po około 2⁶⁴ plikach",
          "Po około 2³² plikach, czyli ok. 4 miliardach",
          "Po około 64 plikach",
          "Nigdy: 64 bity to dużo"
        ],
        "why": "Według granicy urodzinowej kolizje stają się prawdopodobne po około 2^(n/2) elementach: 2³² dla hasha 64-bitowego."
      },
      {
        "q": "Dlaczego MD5 i SHA-1 uważa się za złamane, a SHA-256 nie?",
        "options": [
          "Liczy się je wolniej",
          "Istnieją dla nich praktyczne ataki kolizyjne; dla SHA-256 żaden nie jest znany",
          "Ich skróty da się odwrócić do pierwotnego wejścia"
        ],
        "why": "Badacze zbudowali prawdziwe kolidujące wejścia dla MD5 (2004) i SHA-1 (SHAttered, 2017). Dla SHA-256 nie znamy drogi na skróty poniżej granicy urodzinowej 2¹²⁸."
      }
    ]
  },
  "proof-of-work": {
    "title": "Proof of work",
    "summary": "Górnik musi znaleźć nonce, którego skrót SHA-256 zaczyna się od 0000: średnio około 65 536 prób, a każdy sprawdzi odpowiedź jednym hashem.",
    "nodes": {
      "blk": {
        "label": "Dane bloku",
        "sub": "transakcje + nonce 0"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "jeden hash na próbę",
        "tag": "hash"
      },
      "chk": {
        "label": "Zaczyna się 0000?",
        "sub": "cel",
        "tag": "test"
      },
      "ver": {
        "label": "Dowolny węzeł",
        "sub": "sprawdza odpowiedź"
      }
    },
    "edges": {
      "b-s": "dane + nonce",
      "s-c": "skrót",
      "c-b": "nie: nonce + 1"
    },
    "steps": [
      {
        "title": "Zagadka do rozwiązania tylko brute force",
        "text": [
          "Górnik chce opublikować blok. Reguła: SHA-256 bloku, łącznie z licznikiem zwanym <b>nonce</b>, musi zaczynać się od czterech zer hex.",
          "Przy nonce 0 skrót zaczyna się od 8c1f. To za mało."
        ],
        "metrics": [
          {
            "label": "Cel",
            "value": "0000…"
          },
          {
            "label": "Próby",
            "value": "1"
          }
        ],
        "flows": [
          "nonce 0",
          "8c1f…"
        ]
      },
      {
        "title": "Próbuj, przegraj, dodaj jeden, powtórz",
        "text": [
          "Hashe są nieprzewidywalne, więc <b>nie ma drogi na skróty</b>: górnik zwiększa nonce i hashuje znowu.",
          "Każda cyfra hex jest zerem z szansą 1 na 16, więc cztery zera zdarzają się raz na 16⁴ prób."
        ],
        "subs": {
          "blk": "transakcje + nonce 1, 2, 3…"
        },
        "metrics": [
          {
            "label": "Szansa na próbę",
            "value": "1 / 65 536"
          },
          {
            "label": "Próby",
            "value": "3"
          }
        ],
        "flows": [
          "nonce 1",
          "3a07…",
          "nonce + 1"
        ]
      },
      {
        "title": "Około 65 536 prób później",
        "text": [
          "Średnio trwa to 16⁴ = 65 536 prób. W tym przykładzie nonce 71 284 daje skrót zaczynający się od 0000a91c.",
          "Ten nonce to <b>proof of work</b>: dowód, że ktoś wydał prawdziwą moc obliczeniową."
        ],
        "subs": {
          "blk": "transakcje + nonce 71 284"
        },
        "metrics": [
          {
            "label": "Średnio prób",
            "value": "65 536"
          },
          {
            "label": "Ten przebieg",
            "value": "71 285"
          }
        ],
        "flows": [
          "nonce 71 284",
          "0000a91c…"
        ],
        "callout": "0000a91c… znaleziony (przykład)"
      },
      {
        "title": "Jedno zero więcej: 16× więcej pracy",
        "text": [
          "Podnieś cel do pięciu zer, a średnia rośnie do 16⁵ ≈ 1 miliona prób; sześć zer to około 16,8 miliona.",
          "To pokrętło to <b>trudność</b>. Bitcoin podkręca ją tak, by cała sieć potrzebowała około 10 minut na blok."
        ],
        "subs": {
          "chk": "cel: 5 zer"
        },
        "labels": {
          "c-b": "nie: szukaj dalej"
        },
        "metrics": [
          {
            "label": "4 zera",
            "value": "65 536"
          },
          {
            "label": "5 zer",
            "value": "1 048 576"
          },
          {
            "label": "6 zer",
            "value": "16,8 mln"
          }
        ],
        "flows": [
          "0000f3…",
          "za mało"
        ]
      },
      {
        "title": "Sprawdzenie kosztuje jeden hash",
        "text": [
          "Każdy może zweryfikować pracę: raz zhashuj blok z opublikowanym nonce i spójrz na pierwsze cyfry.",
          "Trudno znaleźć, łatwo sprawdzić: ta <b>asymetria</b> czyni proof of work użytecznym przeciw spamowi i w blockchainach."
        ],
        "takeaway": "Proof of work: drogo znaleźć, jeden hash do weryfikacji; każde dodatkowe zero hex to 16× więcej pracy.",
        "subs": {
          "chk": "cel: 4 zera",
          "ver": "1 hash: poprawny"
        },
        "metrics": [
          {
            "label": "Górnik",
            "value": "≈ 65 536 hashy"
          },
          {
            "label": "Weryfikator",
            "value": "1 hash"
          }
        ],
        "flows": [
          "nonce 71 284"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Zagadka wymaga skrótu zaczynającego się od 3 zer hex. Ile prób trzeba średnio?",
        "options": [
          "3",
          "48",
          "4 096",
          "65 536"
        ],
        "why": "Każda cyfra hex jest zerem z prawdopodobieństwem 1/16, więc trzy zera wymagają około 16³ = 4 096 prób."
      },
      {
        "q": "Dlaczego weryfikator może tak tanio sprawdzić proof of work?",
        "options": [
          "Używa GPU górnika",
          "Hashuje blok tylko raz z podanym nonce",
          "Ufa podpisowi górnika",
          "Sprawdza losową próbkę prób"
        ],
        "why": "Znalezienie nonce wymaga wielu prób, ale sprawdzenie to jeden hash bloku z tym nonce."
      }
    ]
  }
});
