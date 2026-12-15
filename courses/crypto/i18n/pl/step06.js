// Polski: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "aes-blocks": {
    "title": "AES szyfruje bloki po 16 bajtów",
    "summary": "Raport 1 MB staje się 65 536 blokami po 16 bajtów; AES zamienia każdy w inny 16-bajtowy blok pod kluczem, w 10, 12 lub 14 rundach.",
    "nodes": {
      "file": {
        "label": "Report.pdf",
        "sub": "1 MB = 1 048 576 bajtów"
      },
      "p1": {
        "label": "P1",
        "tag": "16 bajtów"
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
        "label": "P65 536"
      },
      "key": {
        "label": "Klucz",
        "sub": "128 bitów"
      },
      "aes": {
        "label": "AES",
        "sub": "16 bajtów na wejściu i wyjściu",
        "tag": "szyfr blokowy"
      },
      "rounds": {
        "label": "Jedna runda AES",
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
        "label": "C65 536"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Plik 1 MB, maszyna na 16 bajtów",
        "text": [
          "Musisz zaszyfrować AES-em raport 1 MB. AES nigdy nie widzi pliku: przyjmuje zawsze dokładnie 16 bajtów (128 bitów) naraz.",
          "Ten stały kawałek to <b>rozmiar bloku</b>."
        ],
        "metrics": [
          {
            "label": "Plik",
            "value": "1 048 576 bajtów"
          },
          {
            "label": "Blok AES",
            "value": "16 bajtów"
          }
        ]
      },
      {
        "title": "Potnij plik na bloki",
        "text": [
          "Podziel plik na 16-bajtowe <b>bloki</b>: 1 048 576 ÷ 16 = 65 536 bloków.",
          "Plik, którego rozmiar nie jest wielokrotnością 16, dostaje padding albo tryb, który go nie potrzebuje."
        ],
        "metrics": [
          {
            "label": "Bloki",
            "value": "65 536"
          }
        ],
        "flows": [
          "podział"
        ]
      },
      {
        "title": "Jeden blok wchodzi, jeden wychodzi",
        "text": [
          "Blok P1 i klucz wchodzą do AES; wychodzi blok C1, znowu dokładnie 16 bajtów.",
          "<b>Szyfr blokowy</b> to tasowanie z kluczem wszystkich 2<sup>128</sup> możliwych bloków: każdy klucz wybiera jedno odwracalne tasowanie, więc ten sam klucz zamienia C1 z powrotem w P1."
        ],
        "takeaway": "Ten sam rozmiar na wejściu i wyjściu; cofnąć to może tylko klucz.",
        "flows": [
          "P1",
          "klucz",
          "C1"
        ],
        "callout": "C1 = 3f a9 07 c2 … (16 bajtów)"
      },
      {
        "title": "W środku: ta sama runda, powtarzana",
        "text": [
          "AES miesza blok w <b>rundach</b>: podmień bajty, przesuń wiersze, wymieszaj kolumny, dodaj klucz rundy. Dłuższy klucz dostaje więcej rund.",
          "Blok ma 16 bajtów przy każdym rozmiarze klucza; zmieniają się tylko klucz i liczba rund."
        ],
        "subs": {
          "key": "128, 192 lub 256 bitów",
          "aes": "AES-128: 10 rund"
        },
        "metrics": [
          {
            "label": "AES-128",
            "value": "10 rund"
          },
          {
            "label": "AES-192",
            "value": "12 rund"
          },
          {
            "label": "AES-256",
            "value": "14 rund"
          }
        ],
        "flows": [
          "klucze rund"
        ]
      },
      {
        "title": "Teraz zrób to 65 536 razy",
        "text": [
          "Każdy blok przechodzi przez ten sam AES z tym samym kluczem. Z instrukcjami AES w procesorze cały megabajt zajmuje około milisekundy lub mniej.",
          "Jak bloki są ze sobą powiązane, decyduje <b>tryb pracy</b>: o tym kolejne lekcje."
        ],
        "takeaway": "AES to maszyna na 16 bajtów; tryb robi z niej szyfr plików.",
        "metrics": [
          {
            "label": "Wywołania AES",
            "value": "65 536"
          },
          {
            "label": "Wynik",
            "value": "1 048 576 bajtów"
          }
        ],
        "flows": [
          "P2",
          "P3",
          "P65 536",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Przechodzisz z AES-128 na AES-256. Co się zmienia?",
        "options": [
          "Blok rośnie do 32 bajtów",
          "Klucz rośnie do 256 bitów, a rund jest 14 zamiast 10",
          "Szyfrogram robi się dwa razy dłuższy",
          "Nic: nazwy to marketing"
        ],
        "why": "AES zawsze używa bloków 16-bajtowych. Liczba w nazwie to rozmiar klucza, który ustala też liczbę rund: 10, 12 lub 14."
      },
      {
        "q": "Ile 16-bajtowych bloków AES ma wiadomość 64 KB (65 536 bajtów)?",
        "options": [
          "4 096",
          "65 536",
          "1 024",
          "16"
        ],
        "why": "Podziel rozmiar przez rozmiar bloku: 65 536 ÷ 16 = 4 096 bloków."
      }
    ]
  },
  "ecb-leaks": {
    "title": "ECB zdradza wzorce",
    "summary": "Mała ikonka uśmiechu zaszyfrowana blok po bloku w trybie ECB nadal pokazuje uśmiech; CTR zamienia ją w szum.",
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
        "sub": "tryb ECB"
      }
    },
    "edges": {},
    "groups": {
      "gl": "Tekst jawny: 25 bloków",
      "ge": "Szyfrogram ECB",
      "gt": "Szyfrogram CTR"
    },
    "steps": [
      {
        "title": "Ikona z bloków",
        "text": [
          "Oto mała ikona 5×5. Każda komórka to jeden 16-bajtowy blok: bloki tła to same bajty <code>00</code>, bloki rysunku same <code>FF</code>.",
          "Obraz ma więc tylko dwa różne bloki. Takie <b>powtórzenia</b> są w prawdziwych plikach normalne."
        ],
        "metrics": [
          {
            "label": "Bloki",
            "value": "25"
          },
          {
            "label": "Różne bloki",
            "value": "2"
          }
        ]
      },
      {
        "title": "ECB: każdy blok osobno",
        "text": [
          "Najprostszy tryb, <b>ECB</b> (electronic codebook), szyfruje każdy blok osobno tym samym kluczem.",
          "Każdy blok <code>00</code> staje się <code>c4…</code>, a każdy blok <code>FF</code> staje się <code>7e…</code>. To samo wejście, to samo wyjście, za każdym razem."
        ],
        "flows": [
          "00…",
          "c4…"
        ]
      },
      {
        "title": "Uśmiech przetrwał szyfrowanie",
        "text": [
          "Nikt nie przeczyta <code>7e…</code> bez klucza. Ale każdy widzi, gdzie są równe bloki, a kontur to <b>wyciek</b>.",
          "To samo dzieje się z powtarzanymi rekordami w bazie czy stałymi nagłówkami w pliku."
        ],
        "takeaway": "ECB ukrywa bajty, ale nie to, które bloki są równe.",
        "metrics": [
          {
            "label": "Różne bloki szyfrogramu",
            "value": "2"
          },
          {
            "label": "Uśmiech widać",
            "value": "tak"
          }
        ]
      },
      {
        "title": "CTR: każda pozycja ma własną wartość",
        "text": [
          "W trybie <b>CTR</b> każdy blok jest mieszany z inną wartością licznika, zanim stanie się szyfrogramem (CBC zamiast tego wplata poprzedni blok).",
          "16 równych bloków tła daje teraz 16 niepowiązanych szyfrogramów. Uśmiech zniknął."
        ],
        "subs": {
          "enc": "tryb CTR"
        },
        "metrics": [
          {
            "label": "Różne bloki szyfrogramu",
            "value": "25"
          },
          {
            "label": "Uśmiech widać",
            "value": "nie"
          }
        ],
        "flows": [
          "00…",
          "1e…"
        ]
      },
      {
        "title": "Zasada: nigdy nie używaj ECB",
        "text": [
          "Biblioteki nadal oferują ECB, często jako domyślny, gdy nie podasz trybu. Wybierz <b>tryb uwierzytelniony</b>, taki jak AES-GCM, zbudowany na CTR."
        ],
        "takeaway": "Równe bloki tekstu jawnego nie mogą dawać równych bloków szyfrogramu.",
        "metrics": [
          {
            "label": "ECB",
            "value": "unikaj"
          },
          {
            "label": "GCM",
            "value": "używaj"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Tabela trzyma kraj każdego klienta, zaszyfrowany AES-ECB jednym kluczem. Czego dowie się napastnik z tabelą?",
        "options": [
          "Niczego: AES jest bezpieczny",
          "Którzy klienci mają ten sam kraj i ilu jest w każdym kraju",
          "Klucza szyfrowania",
          "Tylko liczby wierszy"
        ],
        "why": "ECB zamienia równe bloki tekstu jawnego w równe bloki szyfrogramu, więc równe kraje widać jako równe szyfrogramy i można je policzyć."
      },
      {
        "q": "Dlaczego tryb CTR ukrywa uśmiech?",
        "options": [
          "Używa dłuższego klucza",
          "Najpierw kompresuje obraz",
          "Każda pozycja bloku dostaje inny licznik, więc równe bloki szyfrują się inaczej",
          "Pomija bloki tła"
        ],
        "why": "Licznik czyni każdą pozycję unikalną. Równe bloki tekstu jawnego na różnych pozycjach nie dają już równego szyfrogramu."
      }
    ]
  },
  "ctr-mode": {
    "title": "Tryb CTR: keystream",
    "summary": "CTR szyfruje licznik, by zrobić keystream, i XOR-uje go z danymi, więc odtwarzacz może skoczyć do 40. minuty zaszyfrowanego filmu, nie dotykając pierwszych 40 minut.",
    "nodes": {
      "ctr": {
        "label": "Blok licznika",
        "sub": "nonce ‖ 0"
      },
      "aes": {
        "label": "AES",
        "sub": "ten sam klucz"
      },
      "ks": {
        "label": "Keystream",
        "sub": "blok 0 · 16 bajtów"
      },
      "pt": {
        "label": "Dane filmu",
        "sub": "blok jawny 0"
      },
      "xor": {
        "label": "XOR",
        "sub": "bit po bicie"
      },
      "ct": {
        "label": "Szyfrogram",
        "sub": "blok 0"
      },
      "player": {
        "label": "Odtwarzacz",
        "sub": "skok do 40:00"
      }
    },
    "edges": {
      "pl-c": "przewiń"
    },
    "steps": [
      {
        "title": "Szyfruj licznik, nie film",
        "text": [
          "Serwis streamingowy trzyma 90-minutowy film, 1,35 GB, zaszyfrowany AES. W <b>trybie CTR</b> AES nigdy nie widzi filmu.",
          "Szyfruje za to blok licznika: nonce unikalny dla tego filmu, a po nim numer bloku od 0."
        ],
        "metrics": [
          {
            "label": "Film",
            "value": "90 min · 1,35 GB"
          }
        ],
        "flows": [
          "nonce ‖ 0"
        ]
      },
      {
        "title": "Wynik to keystream",
        "text": [
          "AES zamienia blok licznika w 16 losowo wyglądających bajtów. Nikt bez klucza ich nie przewidzi.",
          "Te bajty to <b>keystream</b>: jednorazowy klucz robiony na żądanie."
        ],
        "flows": [
          "nonce ‖ 0",
          "keystream"
        ],
        "callout": "7f 0c 9e 31 … (16 bajtów)"
      },
      {
        "title": "XOR keystreamu z danymi",
        "text": [
          "Szyfrogram = blok filmu <b>XOR</b> keystream. XOR odwraca każdy bit danych tam, gdzie keystream ma 1.",
          "Odszyfrowanie to ta sama operacja: XOR szyfrogramu z tym samym keystreamem i film wraca."
        ],
        "takeaway": "CTR zamienia szyfr blokowy w szyfr strumieniowy.",
        "flows": [
          "keystream",
          "bajty filmu",
          "szyfrogram"
        ],
        "callout": "dane 0110 ⊕ keystream 1100 = 1010"
      },
      {
        "title": "Bloki nie czekają na siebie",
        "text": [
          "Blok 1 używa licznika 1, blok 2 licznika 2 i tak dalej. Żaden blok nie zależy od innego, więc osiem rdzeni CPU może naraz robić keystream.",
          "CTR jest <b>równoległy</b>, a dane nie potrzebują paddingu."
        ],
        "subs": {
          "ctr": "nonce ‖ 0, 1, 2, …",
          "ks": "bloki 0, 1, 2, …"
        },
        "metrics": [
          {
            "label": "Bloki filmu",
            "value": "84 375 000"
          },
          {
            "label": "Wymagana kolejność",
            "value": "brak"
          }
        ],
        "flows": [
          "1, 2, 3…",
          null
        ]
      },
      {
        "title": "Skocz od razu do 40. minuty",
        "text": [
          "Widz przewija do 40:00. Przy 15 MB na minutę to bajt 600 000 000, czyli blok 37 500 000.",
          "Odtwarzacz ustawia licznik na 37 500 000 i odszyfrowuje od tego miejsca. Pierwszych 40 minut nikt nie dotyka. CTR pozwala na <b>swobodny dostęp</b>."
        ],
        "takeaway": "Do każdego bloku dojdziesz wprost: wystarczy policzyć jego licznik. Nonce nie może się nigdy powtórzyć, jak pokaże następna lekcja.",
        "subs": {
          "ctr": "nonce ‖ 37 500 000",
          "ks": "blok 37 500 000",
          "pt": "szyfr. blok 37 500 000",
          "xor": "daje film od 40:00"
        },
        "metrics": [
          {
            "label": "Pominięte bloki",
            "value": "37 500 000"
          },
          {
            "label": "Odszyfrowane wcześniej",
            "value": "0 bajtów"
          }
        ],
        "flows": [
          "40:00",
          "nonce ‖ 37 500 000",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Co w trybie CTR faktycznie przechodzi przez szyfr blokowy AES?",
        "options": [
          "Bloki tekstu jawnego",
          "Szyfrogram poprzedniego bloku",
          "Bloki nonce ‖ licznik",
          "Sam klucz"
        ],
        "why": "CTR szyfruje bloki licznika, by zrobić keystream; dane spotykają wyjście AES tylko przez XOR."
      },
      {
        "q": "Zaszyfrowany log 1,6 GB używa CTR. Potrzebujesz bajtów od 800 000 000 do 800 000 015. Który blok odszyfrowujesz?",
        "options": [
          "Blok 50 000 000, bezpośrednio",
          "Wszystkie bloki od 0 do 50 000 000",
          "Blok 800 000 000",
          "Musisz odszyfrować cały plik"
        ],
        "why": "800 000 000 ÷ 16 = 50 000 000. Ustaw tam licznik i zrób jeden blok keystreamu; CTR nie potrzebuje niczego wcześniej."
      }
    ]
  },
  "nonce-reuse": {
    "title": "Nigdy nie używaj nonce dwa razy",
    "summary": "Aplikacja czatu wysyła dwie wiadomości z tym samym kluczem i nonce; XOR szyfrogramów kasuje keystream, a jedna zgadnięta wiadomość odsłania drugą.",
    "nodes": {
      "p1": {
        "label": "Wiadomość 1",
        "sub": "\"Cześć, Ben!\""
      },
      "ks": {
        "label": "Keystream K",
        "sub": "AES-CTR(klucz, nonce 7)"
      },
      "p2": {
        "label": "Wiadomość 2",
        "sub": "\"PIN to 4417\""
      },
      "c1": {
        "label": "Szyfrogram 1",
        "sub": "C1 = P1 ⊕ K"
      },
      "eve": {
        "label": "Eve",
        "sub": "nagrywa ruch",
        "tag": "napastnik"
      },
      "c2": {
        "label": "Szyfrogram 2",
        "sub": "C2 = P2 ⊕ K"
      },
      "res": {
        "label": "C1 ⊕ C2",
        "sub": "= P1 ⊕ P2 (K znika)"
      }
    },
    "edges": {
      "p1-c1": "⊕ K",
      "p2-c2": "⊕ K"
    },
    "steps": [
      {
        "title": "Wiadomość 1 wychodzi",
        "text": [
          "Aplikacja czatu szyfruje AES-CTR. Wiadomość 1, „Cześć, Ben!”, jest XOR-owana z keystreamem K zrobionym z klucza i <b>nonce</b> 7.",
          "Nonce to „number used once”, liczba użyta raz. Tu błąd resetuje go do 7 po każdym restarcie aplikacji."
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
        "title": "Aplikacja startuje od nowa; znowu ten sam nonce",
        "text": [
          "Wiadomość 2, „PIN to 4417”, jest szyfrowana tym samym kluczem i nonce 7. Te same wejścia AES, więc <b>ten sam keystream</b> K.",
          "Każdy szyfrogram osobno nadal jest nieczytelny."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7 (znowu)"
          }
        ],
        "flows": [
          "ten sam K",
          "P2"
        ]
      },
      {
        "title": "Eve nagrywa oba szyfrogramy",
        "text": [
          "Eve siedzi w sieci i zapisuje C1 i C2. Nie ma klucza, a każdy wygląda jak losowe bajty.",
          "Ale zauważa ten sam nonce w nagłówkach obu pakietów: to <b>ponowne użycie nonce</b>."
        ],
        "subs": {
          "eve": "ma C1, C2, dwa razy nonce 7"
        },
        "flows": [
          "C1",
          "C2"
        ]
      },
      {
        "title": "XOR obu, a klucz znika",
        "text": [
          "Eve robi XOR C1 z C2. Skoro K ⊕ K = 0, keystream całkowicie się znosi.",
          "Zostaje <b>P1 ⊕ P2</b>: dwa teksty jawne zmieszane razem, bez żadnego udziału klucza."
        ],
        "takeaway": "Powtórzony keystream usuwa szyfrowanie między dwiema wiadomościami.",
        "flows": [
          "C1 ⊕ C2"
        ],
        "callout": "(P1⊕K) ⊕ (P2⊕K) = P1 ⊕ P2"
      },
      {
        "title": "Jedno zgadnięcie otwiera drugą",
        "text": [
          "Wiadomość 1 to standardowe powitanie aplikacji, więc Eve zgaduje „Cześć, Ben!”. XOR tego z P1 ⊕ P2 daje P2: „PIN to 4417”.",
          "To atak <b>known-plaintext</b>; nawet częściowe zgadnięcia odsłaniają pasujące fragmenty."
        ],
        "subs": {
          "res": "⊕ \"Cześć, Ben!\" = \"PIN to 4417\""
        },
        "metrics": [
          {
            "label": "Klucz odzyskany",
            "value": "nie"
          },
          {
            "label": "Wiadomość 2 odczytana",
            "value": "tak"
          }
        ]
      },
      {
        "title": "Poprawka: świeży nonce dla każdej wiadomości",
        "text": [
          "Używaj <b>unikalnego nonce</b> dla każdej wiadomości pod jednym kluczem: licznika zapisywanego między restartami albo losowego. Nonce AES-GCM ma 96 bitów; przy losowych nonce zatrzymaj się po 2<sup>32</sup> wiadomościach na klucz.",
          "XChaCha20, wariant ChaCha20 (krok 7), ma 192-bitowy nonce, więc losowe są bezpieczne."
        ],
        "takeaway": "Ten sam klucz + ten sam nonce = ten sam keystream. Nigdy nie pozwól tej parze się powtórzyć.",
        "subs": {
          "ks": "nonce 7, potem 8, 9, …",
          "c1": "C1 = P1 ⊕ K7",
          "c2": "C2 = P2 ⊕ K8"
        },
        "metrics": [
          {
            "label": "Nonce GCM",
            "value": "96 bitów"
          },
          {
            "label": "Limit losowych nonce",
            "value": "2³² wiad./klucz"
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
        "q": "Dwa pliki zaszyfrowano AES-CTR tym samym kluczem i nonce. Znasz plik A. Czego dowiesz się o pliku B?",
        "options": [
          "Niczego bez klucza",
          "Tylko jego długości",
          "Całego B tam, gdzie pokrywa go A",
          "Samego klucza"
        ],
        "why": "C_A ⊕ C_B = A ⊕ B. Dodaj XOR-em znane A, a dostaniesz B dla każdego bajtu, gdzie istnieje A. Klucz zostaje ukryty, ale nie jest już potrzebny."
      },
      {
        "q": "Który schemat nonce jest bezpieczny dla AES-GCM pod jednym kluczem?",
        "options": [
          "Licznik zapisany na dysku, by przetrwał restarty",
          "Bieżący czas w sekundach",
          "Zawsze 0, bo klucz jest tajny",
          "Długość wiadomości"
        ],
        "why": "Nonce musi być tylko unikalny dla klucza. Trwały licznik to gwarantuje; znaczniki czasu powtarzają się w obrębie sekundy, a stałe za każdym razem."
      }
    ]
  }
});
