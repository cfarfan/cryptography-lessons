// Polski: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "dh-paint": {
    "title": "Diffie–Hellman na farbach",
    "summary": "Ana i Ben uzgadniają tajny kolor przez Wi-Fi w kawiarni, a Eve widzi każdą puszkę farby, którą wysyłają: mieszać łatwo, rozmieszać się nie da.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "laptop w kawiarni"
      },
      "wifi": {
        "label": "Wi-Fi kawiarni",
        "sub": "każdy może słuchać",
        "tag": "sieć"
      },
      "ben": {
        "label": "Ben",
        "sub": "laptop w kawiarni"
      },
      "base": {
        "label": "Jawna baza",
        "sub": "żółty · znany wszystkim"
      },
      "eve": {
        "label": "Eve",
        "sub": "kopiuje każdą mieszankę",
        "tag": "napastnik"
      }
    },
    "edges": {
      "w-e": "kopia"
    },
    "steps": [
      {
        "title": "Dwoje obcych, jedna otwarta sieć",
        "text": [
          "Ana i Ben chcą szyfrować czat, więc potrzebują tego samego tajnego klucza. Nigdy się nie spotkali, a wszystko, co wysyłają, idzie przez Wi-Fi kawiarni.",
          "Czy dwie osoby mogą uzgodnić sekret, gdy wszyscy słuchają? To jest <b>wymiana kluczy</b>."
        ],
        "metrics": [
          {
            "label": "Wspólny sekret",
            "value": "jeszcze brak"
          },
          {
            "label": "Prywatny kanał",
            "value": "brak"
          }
        ]
      },
      {
        "title": "Zacznij od jawnego koloru",
        "text": [
          "Pomyśl o sekretach jak o farbie. Oboje uzgadniają publicznie <b>kolor bazowy</b>: żółty.",
          "Nic nie jest jeszcze ukryte. Każdy w kawiarni może znać bazę."
        ],
        "flows": [
          "żółty",
          "żółty"
        ]
      },
      {
        "title": "Każde dodaje prywatny kolor",
        "text": [
          "Ana dodaje <b>prywatny kolor</b>, czerwony, którego nigdy nie wysyła. Ben dodaje niebieski. Ana ma teraz pomarańczowy, Ben zielony.",
          "Mieszanie trwa sekundę. Rozdzielenie mieszanki z powrotem na kolory jest praktycznie niemożliwe."
        ],
        "takeaway": "Łatwo w jedną stronę, trudno cofnąć: ta asymetria to cały trik.",
        "subs": {
          "ana": "tajny czerwony · pomarańczowy",
          "ben": "tajny niebieski · zielony"
        }
      },
      {
        "title": "Wymień mieszanki publicznie",
        "text": [
          "Wysyłają mieszanki przez Wi-Fi. Eve kopiuje obie: ma teraz żółty, pomarańczowy i zielony.",
          "To nie szkodzi. <b>Wartości publiczne</b> mają być widoczne."
        ],
        "subs": {
          "eve": "ma żółty, pomarańcz., zielony"
        },
        "flows": [
          "pomarańczowy",
          "pomarańczowy",
          "zielony",
          "zielony",
          "kopiuje"
        ]
      },
      {
        "title": "Dodaj swój sekret jeszcze raz",
        "text": [
          "Ana wlewa swój czerwony do zielonego Bena. Ben wlewa swój niebieski do pomarańczowego Any.",
          "Obie puszki mają teraz żółty + czerwony + niebieski: ten sam brąz. Ten brąz to ich <b>wspólny sekret</b>."
        ],
        "takeaway": "Te same trzy kolory, inna kolejność, ten sam wynik.",
        "subs": {
          "ana": "zielony + czerwony = brąz",
          "ben": "pomarańcz. + niebieski = brąz"
        },
        "metrics": [
          {
            "label": "Wspólny sekret",
            "value": "brąz"
          }
        ]
      },
      {
        "title": "Eve ma każdą puszkę oprócz właściwej",
        "text": [
          "Eve mogłaby zmieszać pomarańczowy z zielonym, ale tam są dwa żółte: zły odcień. By dostać brąz, musiałaby wyciągnąć czerwony lub niebieski z mieszanki, a tego nie umie.",
          "W prawdziwym Diffie–Hellmanie farby to liczby, a rozmieszanie to <b>trudny problem matematyczny</b>."
        ],
        "takeaway": "Diffie–Hellman: publikuj mieszanki, zachowaj składniki, oboje dochodzicie do jednego sekretu.",
        "subs": {
          "eve": "pomarańcz. + zielony = zły odcień"
        },
        "metrics": [
          {
            "label": "Wspólny sekret",
            "value": "brąz"
          },
          {
            "label": "Eve",
            "value": "utknęła"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Którego elementu Ana nigdy nie może wysłać przez Wi-Fi w wersji z farbami?",
        "options": [
          "Bazowego żółtego",
          "Swojej pomarańczowej mieszanki",
          "Swojego prywatnego czerwonego",
          "Zielonej mieszanki Bena"
        ],
        "why": "Baza i mieszanki są jawne z założenia. W domu zostaje tylko prywatny składnik; to jego potrzebowałaby Eve."
      },
      {
        "q": "Dlaczego Eve nie może po prostu zmieszać dwóch jawnych mieszanek, by dostać sekret?",
        "options": [
          "Wynik zawiera bazę dwa razy, więc to zła wartość",
          "Mieszanie jest dla niej za wolne",
          "Wi-Fi szyfruje mieszanki",
          "Nie zna bazy"
        ],
        "why": "pomarańczowy + zielony = żółty + żółty + czerwony + niebieski. Sekret wymaga dokładnie jednej bazy, więc musiałaby rozmieszać, a to trudny kierunek."
      }
    ]
  },
  "dh-numbers": {
    "title": "Diffie–Hellman na liczbach",
    "summary": "Farba staje się potęgami modulo: z małymi liczbami p = 23 i g = 5 Ana i Ben dochodzą do sekretu 2, a Eve staje przed logarytmem dyskretnym.",
    "nodes": {
      "params": {
        "label": "Jawne ustawienia",
        "sub": "p = 23 (pierwsza) · g = 5"
      },
      "ana": {
        "label": "Ana",
        "sub": "prywatne a = 6"
      },
      "ben": {
        "label": "Ben",
        "sub": "prywatne b = 15"
      },
      "eve": {
        "label": "Eve",
        "sub": "zna p i g",
        "tag": "napastnik"
      }
    },
    "edges": {
      "a-b": "A = 8",
      "b-a": "B = 19",
      "a-e": "podsłuchane",
      "b-e": "podsłuchane"
    },
    "steps": [
      {
        "title": "Liczby jawne, liczby prywatne",
        "text": [
          "Farba zamienia się w arytmetykę. Wszyscy znają liczbę pierwszą <code>p = 23</code> i bazę <code>g = 5</code>. To zabawkowe rozmiary, żebyś mógł sprawdzić rachunki.",
          "Ana wybiera <b>prywatny wykładnik</b> <code>a = 6</code>; Ben wybiera <code>b = 15</code>. Żaden nie jest nigdy wysyłany."
        ],
        "metrics": [
          {
            "label": "p (zabawkowe)",
            "value": "23"
          },
          {
            "label": "Prawdziwe p",
            "value": "2048+ bitów"
          }
        ],
        "flows": [
          "p, g",
          "p, g"
        ]
      },
      {
        "title": "Mieszanie: podnieś g do swojego sekretu",
        "text": [
          "Ana liczy <code>A = g^a mod p</code>: 5<sup>6</sup> = 15 625, a 15 625 mod 23 = 8. Ben dostaje <code>B = 5^15 mod 23 = 19</code>.",
          "<b>mod p</b> zostawia tylko resztę z dzielenia, więc liczby nigdy nie przekraczają p, a wykładnik jest ukryty."
        ],
        "subs": {
          "ana": "a = 6 · A = 8",
          "ben": "b = 15 · B = 19"
        },
        "callout": [
          "5⁶ = 15 625 → mod 23 = 8",
          "5¹⁵ mod 23 = 19"
        ]
      },
      {
        "title": "Wymień A i B jawnie",
        "text": [
          "Ana wysyła 8, Ben wysyła 19. Eve zapisuje obie. To <b>klucze publiczne</b> tej wymiany.",
          "Eve zna teraz p, g, A i B: wszystko oprócz a i b."
        ],
        "subs": {
          "eve": "zna 23, 5, 8, 19"
        },
        "flows": [
          null,
          null,
          "kopia",
          "kopia"
        ]
      },
      {
        "title": "Oboje lądują na tej samej liczbie",
        "text": [
          "Ana liczy <code>B^a = 19^6 mod 23 = 2</code>. Ben liczy <code>A^b = 8^15 mod 23 = 2</code>.",
          "Obie to <code>g^(a·b) mod p</code>, tylko w innej kolejności. 2 to <b>wspólny sekret</b>; jego hash staje się kluczem AES."
        ],
        "takeaway": "(g^b)^a = (g^a)^b: ten sam sekret, policzony po każdej stronie.",
        "subs": {
          "ana": "19⁶ mod 23 = 2",
          "ben": "8¹⁵ mod 23 = 2"
        },
        "metrics": [
          {
            "label": "Wspólny sekret",
            "value": "2"
          },
          {
            "label": "Wysłany przez sieć",
            "value": "nigdy"
          }
        ]
      },
      {
        "title": "Eve musi cofnąć potęgę",
        "text": [
          "Żeby zdobyć sekret, Eve potrzebuje a: liczby, dla której <code>5^a mod 23 = 8</code>. Szukanie jej to problem <b>logarytmu dyskretnego</b>.",
          "Przy p = 23 po prostu sprawdza wszystkie 22 wykładniki. Zabawkowe liczby padają od razu."
        ],
        "subs": {
          "eve": "znajdź a: 5^a mod 23 = 8"
        },
        "metrics": [
          {
            "label": "Próby przy p = 23",
            "value": "≤ 22"
          }
        ],
        "callout": "5, 2, 10, 4, 20, 8 ✓ → a = 6"
      },
      {
        "title": "Prawdziwe rozmiary odbierają nadzieję",
        "text": [
          "Prawdziwy Diffie–Hellman używa liczby pierwszej o <b>2048 bitach</b> lub większej: liczby 617-cyfrowej. Nawet najlepsze znane algorytmy nie policzą tego logarytmu w żadnym sensownym czasie.",
          "Diffie–Hellman na krzywych eliptycznych (X25519) daje to samo bezpieczeństwo przy dużo mniejszych kluczach."
        ],
        "takeaway": "Diffie–Hellman jest bezpieczny, bo potęgowanie mod p jest łatwe, a odwrotność, logarytm dyskretny, nie.",
        "subs": {
          "eve": "p ma 617 cyfr: utknęła"
        },
        "metrics": [
          {
            "label": "p (prawdziwe)",
            "value": "2048 bitów"
          },
          {
            "label": "Bezpieczeństwo",
            "value": "≈ 112 bitów"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Przykład: p = 23, g = 5, a Any = 2, b Bena = 3. Ile wynosi A, wartość wysyłana przez Anę?",
        "options": [
          "10",
          "2",
          "25",
          "8"
        ],
        "why": "A = g^a mod p = 5² mod 23 = 25 mod 23 = 2. Wysyłana jest reszta z dzielenia przez p."
      },
      {
        "q": "Eve ma p, g, A i B. Jaki problem musi rozwiązać, by zdobyć wspólny sekret?",
        "options": [
          "Rozłożyć p na czynniki pierwsze",
          "Znaleźć a z g^a mod p = A (logarytm dyskretny)",
          "Odwrócić funkcję hashującą",
          "Zgadnąć wprost klucz AES"
        ],
        "why": "Znając a (lub b), policzy sekret. Odzyskanie wykładnika z g^a mod p to problem logarytmu dyskretnego, niewykonalny przy 2048 bitach."
      }
    ]
  },
  "mitm": {
    "title": "Man in the middle",
    "summary": "W fałszywym hotspocie hotelowym Mallory prowadzi jedną wymianę Diffie–Hellman z Aną i drugą z Benem, a potem czyta wszystko pomiędzy, dopóki Ben nie podpisze swojej połowy.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "wysyła A"
      },
      "mal": {
        "label": "Mallory",
        "sub": "prowadzi hotspot",
        "tag": "napastnik"
      },
      "ben": {
        "label": "Ben",
        "sub": "wysyła B"
      },
      "cert": {
        "label": "Certyfikat Bena",
        "sub": "ręczy za jego klucz podpisu"
      }
    },
    "edges": {
      "c-a": "weryfikuj"
    },
    "steps": [
      {
        "title": "Połowa Any trafia w złe miejsce",
        "text": [
          "Ana łączy się z Wi-Fi „Hotel_Guest”. To laptop Mallory. Ana zaczyna Diffie–Hellman z Benem i wysyła swoją wartość A.",
          "Zwykły Diffie–Hellman jest <b>nieuwierzytelniony</b>: ani A, ani B nie mówią, kto je wysłał."
        ],
        "metrics": [
          {
            "label": "Dowód nadawcy A",
            "value": "brak"
          }
        ],
        "flows": [
          "A"
        ]
      },
      {
        "title": "Mallory udaje Anę",
        "text": [
          "Mallory zatrzymuje A i wysyła Benowi własną wartość M, jakby pochodziła od Any.",
          "Ben nie ma jak odróżnić M od prawdziwego A: to tylko liczby. Ta <b>podmiana</b> to sedno ataku."
        ],
        "subs": {
          "ben": "myśli, że M jest od Any"
        },
        "flows": [
          "M (jako Ana)"
        ]
      },
      {
        "title": "Mallory udaje Bena",
        "text": [
          "Ben odpowiada B. Mallory je zatrzymuje i wysyła Anie M, jakby było od Bena.",
          "Każda strona kończy <b>normalnie wyglądającą wymianę</b>. Nigdzie nie pojawia się błąd."
        ],
        "subs": {
          "ana": "myśli, że M jest od Bena"
        },
        "flows": [
          "B",
          "M (jako Ben)"
        ]
      },
      {
        "title": "Dwa klucze, jedna osoba pośrodku",
        "text": [
          "Ana dzieli klucz K1 z Mallory; Ben dzieli K2 z Mallory. Ana i Ben nie dzielą niczego.",
          "Mallory ma oba klucze: jest <b>man in the middle</b>."
        ],
        "takeaway": "Matematyka zadziałała idealnie. Tylko z niewłaściwą osobą.",
        "subs": {
          "ana": "klucz K1 (z Mallory)",
          "ben": "klucz K2 (z Mallory)",
          "mal": "ma K1 i K2"
        },
        "metrics": [
          {
            "label": "Powstałe klucze",
            "value": "2"
          },
          {
            "label": "Wspólne Any i Bena",
            "value": "0"
          }
        ]
      },
      {
        "title": "Odszyfruj, przeczytaj, zaszyfruj, przekaż",
        "text": [
          "Ana wysyła wiadomość pod K1. Mallory ją odszyfrowuje, czyta lub zmienia, szyfruje ponownie pod K2 i przekazuje dalej.",
          "Obie strony widzą działający szyfrowany czat. Ten cichy <b>przekaźnik</b> może działać godzinami."
        ],
        "flows": [
          "wiadomość K1",
          "wiadomość K2"
        ],
        "callout": "„Kod do drzwi to 4417”: przeczytane i przekazane"
      },
      {
        "title": "Poprawka: Ben podpisuje swoją połowę",
        "text": [
          "Ben podpisuje B długoterminowym kluczem prywatnym, a jego <b>certyfikat</b> mówi Anie, który klucz naprawdę jest jego. Mallory nie podpisze M jako Ben, więc Ana je odrzuca.",
          "Podpisy i certyfikaty pojawią się w krokach 10 i 11."
        ],
        "takeaway": "Wymiana kluczy daje tajność; tylko uwierzytelnienie mówi ci, z kim ją dzielisz.",
        "subs": {
          "ana": "odrzuca M: nie podpisał Ben",
          "ben": "podpisuje B"
        },
        "metrics": [
          {
            "label": "Dowód nadawcy B",
            "value": "podpis"
          }
        ],
        "flows": [
          "klucz Bena",
          "M, zły podpis"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wymiana Diffie–Hellman kończy się bez błędów po obu stronach. Czego to dowodzi?",
        "options": [
          "Nikt nie słuchał",
          "Każda strona dzieli klucz z kimś, niekoniecznie ze sobą nawzajem",
          "Wspólny klucz ma 2048 bitów",
          "Połączenie jest uwierzytelnione"
        ],
        "why": "Man in the middle tworzy dwie całkowicie poprawne wymiany. Bez podpisów sukces nic nie mówi o tym, kto jest po drugiej stronie."
      },
      {
        "q": "Która zmiana zatrzymuje man in the middle?",
        "options": [
          "Większa liczba pierwsza p",
          "Dwukrotne przeprowadzenie wymiany",
          "Zhashowanie wspólnego sekretu przed użyciem",
          "Podpisanie wartości DH kluczem, który druga strona może zweryfikować"
        ],
        "why": "Atak podmienia wartości publiczne. Podpis powiązany ze znaną tożsamością pozwala wykryć podmienioną wartość; większe liczby czy dodatkowe hashowanie nie."
      }
    ]
  }
});
