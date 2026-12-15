// Polski: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hmac": {
    "title": "HMAC: hash z kluczem",
    "summary": "Operator płatności podpisuje każdy webhook przez HMAC-SHA256 ze wspólnym sekretem, więc twój serwer może odrzucić podrobione wiadomości „zamówienie opłacone”.",
    "nodes": {
      "prov": {
        "label": "Operator płatności",
        "sub": "wysyła webhooki"
      },
      "shop": {
        "label": "Twój serwer",
        "sub": "POST /webhook"
      },
      "key": {
        "label": "Sekret webhooka",
        "sub": "whsec_… dany raz",
        "tag": "tajne"
      },
      "atk": {
        "label": "Napastnik",
        "sub": "zna twój URL",
        "tag": "napastnik"
      }
    },
    "edges": {
      "p-s": "opłacone",
      "a-s": "fałszywy webhook"
    },
    "steps": [
      {
        "title": "„Zamówienie 1042 opłacone”",
        "text": [
          "Gdy klient płaci 80 $, operator wywołuje twój serwer: <b>webhook</b> mówi, że zamówienie 1042 jest opłacone. Twój serwer wysyła wtedy towar.",
          "Ale ten URL jest publiczny. Skąd wiesz, że wiadomość przyszła od operatora?"
        ],
        "metrics": [
          {
            "label": "Zamówienie",
            "value": "1042"
          },
          {
            "label": "Kwota",
            "value": "80 $"
          }
        ],
        "flows": [
          "1042 opłacone 80 $"
        ]
      },
      {
        "title": "Zwykły hash niczego nie dowodzi",
        "text": [
          "Załóżmy, że nagłówek niesie SHA-256 treści. Napastnik pisze „zamówienie 1043 opłacone”, hashuje to i wysyła oba.",
          "Twoje sprawdzenie przechodzi, bo hash <b>nie ma sekretu</b>: każdy policzy go dla dowolnej wiadomości."
        ],
        "metrics": [
          {
            "label": "Test hasha",
            "value": "przechodzi"
          },
          {
            "label": "Towar wysłany",
            "value": "za darmo"
          }
        ],
        "flows": [
          "1043 opłacone + sha256"
        ]
      },
      {
        "title": "Dodaj wspólny sekret",
        "text": [
          "Gdy konfigurujesz webhooki, operator daje ci sekret, który znacie tylko wy dwaj.",
          "Każdy webhook niesie teraz <b>HMAC</b>-SHA256(sekret, treść): 32-bajtowy tag, który zmienia się całkowicie, gdy zmieni się sekret lub dowolny bajt treści."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "32 bajty"
          }
        ],
        "flows": [
          "sekret",
          "sekret",
          "treść + tag"
        ],
        "callout": "X-Signature: 5d1e…c09a"
      },
      {
        "title": "Przelicz i porównaj",
        "text": [
          "Twój serwer liczy HMAC-SHA256 otrzymanej treści własną kopią sekretu.",
          "Ten sam tag co w nagłówku: treść przyszła od posiadacza sekretu i nie była zmieniana. Taki tag to <b>MAC</b>, kod uwierzytelniający wiadomość."
        ],
        "takeaway": "Tag HMAC = dowód, że nadawca zna wspólny klucz.",
        "subs": {
          "shop": "tag pasuje: wysyłka"
        },
        "flows": [
          "1042 opłacone 80 $"
        ]
      },
      {
        "title": "Fałszerstwo zawodzi",
        "text": [
          "Napastnik znów wysyła „zamówienie 1043 opłacone”, teraz ze zmyślonym tagiem. Bez sekretu szansa na odgadnięcie właściwego 256-bitowego tagu to około <b>2⁻²⁵⁶</b>.",
          "Tagi się różnią, więc serwer odpowiada 401 i nic nie wysyła."
        ],
        "takeaway": "Hash: zrobi go każdy. HMAC: tylko posiadacze klucza.",
        "subs": {
          "shop": "tag nie pasuje: 401"
        },
        "metrics": [
          {
            "label": "Fałszywe webhooki",
            "value": "odrzucone"
          },
          {
            "label": "Prawdziwe webhooki",
            "value": "przyjęte"
          }
        ],
        "flows": [
          "1043 + zgadnięty tag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Wewnętrzna usługa podpisuje wiadomości HMAC. Strona trzecia chce później udowodnić, że wiadomość napisała usługa, a nie odbiorca. Czy HMAC to daje?",
        "options": [
          "Tak, tag dowodzi, że napisała ją usługa",
          "Nie: obie strony mają ten sam klucz, więc tag mogła zrobić każda z nich",
          "Tak, jeśli zamiast SHA-256 użyje się SHA-512"
        ],
        "why": "MAC dowodzi pochodzenia tylko między posiadaczami klucza. Dowód dla osób z zewnątrz wymaga podpisu cyfrowego, gdzie klucz prywatny ma tylko nadawca."
      },
      {
        "q": "Która wartość nagłówka zatrzymuje fałszywe webhooki?",
        "options": [
          "SHA-256(treść)",
          "HMAC-SHA256(sekret, treść)",
          "Nazwa operatora w nagłówku „From”",
          "Losowy ID żądania"
        ],
        "why": "Pochodzenia może dowieść tylko wartość zależna od sekretu, którego napastnik nie ma. Wszystko inne da się skopiować lub przeliczyć."
      }
    ]
  },
  "length-extension": {
    "title": "Dlaczego nie hash(klucz + wiadomość)",
    "summary": "API podpisuje „amount=10” przez SHA-256(klucz ‖ wiadomość). Napastnik, który nigdy nie widzi klucza, dokleja „&admin=true” i i tak liczy poprawny tag.",
    "nodes": {
      "cli": {
        "label": "Klient",
        "sub": "podpisane żądanie"
      },
      "api": {
        "label": "Serwer API",
        "sub": "tag = sha256(key‖msg)"
      },
      "atk": {
        "label": "Napastnik",
        "sub": "bez klucza",
        "tag": "napastnik"
      },
      "st": {
        "label": "Stan SHA-256",
        "sub": "skrót = ostatni stan",
        "tag": "wnętrze"
      }
    },
    "edges": {
      "c-a": "msg + tag",
      "c-x": "podgląda",
      "x-s": "wznów",
      "s-a": "podrobione"
    },
    "steps": [
      {
        "title": "Domowy MAC",
        "text": [
          "API sprawdza żądania przez tag = SHA-256(klucz ‖ wiadomość), z kluczem doklejonym z przodu. Wygląda bezpiecznie: bez klucza nikt nie policzy tagu.",
          "To <b>secret-prefix MAC</b> i jest on złamany."
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "sha256(klucz ‖ \"amount=10\") = 9b74…"
      },
      {
        "title": "Napastnik widzi jedno podpisane żądanie",
        "text": [
          "Napastnik zdobywa <b>jedną wiadomość i jej tag</b>: z własnego konta, z logu albo z proxy. Klucz zostaje tajny.",
          "To wszystko, czego potrzebuje, przez to, jak zbudowane jest SHA-256."
        ],
        "metrics": [
          {
            "label": "Napastnik zna",
            "value": "msg + tag"
          },
          {
            "label": "Klucz",
            "value": "nieznany"
          }
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "msg \"amount=10\", tag 9b74…, klucz ???"
      },
      {
        "title": "Skrót to stan maszyny",
        "text": [
          "SHA-256 pochłania wejście blokami po 64 bajty, przenosząc 256-bitowy stan z bloku do bloku. Ta konstrukcja nazywa się <b>Merkle–Damgård</b>.",
          "Końcowy skrót to po prostu ten stan. Tag 9b74… mówi więc napastnikowi, gdzie hashowanie się zatrzymało."
        ],
        "flows": [
          "wczytaj 9b74…"
        ]
      },
      {
        "title": "Hashuj dalej: poprawny fałszywy tag",
        "text": [
          "Napastnik wznawia od tego stanu i hashuje kolejne bajty: padding SHA-256, potem „&admin=true”. Wynik to poprawny tag dla dłuższej wiadomości.",
          "To <b>length extension</b> wymaga tylko zgadnięcia długości klucza, a kilka prób to załatwia."
        ],
        "subs": {
          "api": "tag OK: admin!"
        },
        "metrics": [
          {
            "label": "Potrzebny klucz",
            "value": "nie"
          },
          {
            "label": "Fałszywy tag",
            "value": "przyjęty"
          }
        ],
        "flows": [
          "…&admin=true · c41e…"
        ]
      },
      {
        "title": "To się stało: Flickr, 2009",
        "text": [
          "API Flickra podpisywało wywołania hashem MD5 z sekret ‖ parametry. W 2009 badacze Duong i Rizzo podrobili podpisane wywołania dokładnie tym atakiem.",
          "MD5, SHA-1, SHA-256 i SHA-512 są <b>podatne</b>, gdy używa się ich w ten sposób."
        ],
        "metrics": [
          {
            "label": "API Flickra",
            "value": "2009"
          }
        ],
        "flows": [
          "wznów",
          "fałszywe wywołanie"
        ]
      },
      {
        "title": "Poprawka: użyj HMAC",
        "text": [
          "<b>HMAC</b> hashuje dwa razy: wewnętrzny hash klucza i wiadomości, potem zewnętrzny hash znowu z kluczem. Tag to zewnętrzny skrót, który nie zdradza nic użytecznego o stanie wewnętrznym.",
          "W środku to samo SHA-256, ale ataki przez rozszerzenie zawodzą."
        ],
        "takeaway": "Nigdy nie buduj MAC jako hash(klucz ‖ msg). Używaj HMAC.",
        "subs": {
          "api": "HMAC-SHA256: odrzucone"
        },
        "metrics": [
          {
            "label": "Fałszywy tag",
            "value": "odrzucony"
          }
        ],
        "flows": [
          "fałszywe wywołanie"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kolega proponuje tag = SHA-256(sekret + userId) dla ciasteczek logowania. Jaki jest główny problem?",
        "options": [
          "SHA-256 jest za wolne na ciasteczka",
          "Napastnik może rozszerzyć dane i policzyć poprawny tag bez sekretu",
          "Tag jest za krótki",
          "Żaden, jeśli sekret jest długi"
        ],
        "why": "Hashowanie z sekretem na początku przy hashu Merkle–Damgård pozwala na length extension niezależnie od długości sekretu. Standardową poprawką jest HMAC-SHA256."
      }
    ]
  },
  "constant-time-compare": {
    "title": "Porównuj tagi w stałym czasie",
    "summary": "Serwer sprawdza tagi HMAC porównaniem z wczesnym wyjściem, a czas odpowiedzi mówi napastnikowi, ile bajtów było dobrych, bajt po bajcie.",
    "nodes": {
      "atk": {
        "label": "Napastnik",
        "sub": "wysyła zgadnięte tagi",
        "tag": "napastnik"
      },
      "srv": {
        "label": "Test tagu",
        "sub": "stop na 1. różnicy"
      },
      "clk": {
        "label": "Stoper",
        "sub": "średnia z tysięcy prób"
      },
      "tag": {
        "label": "Odzyskany tag",
        "sub": "?? ?? ?? … (32 bajty)"
      }
    },
    "edges": {
      "a-s": "zgadnij",
      "s-a": "401",
      "a-c": "zmierz"
    },
    "steps": [
      {
        "title": "Zwykłe „==” kończy wcześnie",
        "text": [
          "Serwer sprawdza tag HMAC fałszywego żądania zwykłym porównaniem. Idzie przez 32 bajty od lewej i wraca przy pierwszej różnicy: to <b>wczesne wyjście</b>.",
          "Odpowiedź zawsze poprawna. Ale nie zawsze w tym samym czasie."
        ],
        "flows": [
          "00 00 00…",
          "401"
        ],
        "callout": "bajt 1: 00 ≠ a7 → stop"
      },
      {
        "title": "Czas zdradza, jak daleko doszło",
        "text": [
          "Jeśli pierwszy bajt jest dobry, pętla robi jeden krok więcej. Różnica jest maleńka, nanosekundy, ale uśredniona z tysięcy żądań przebija się przez szum sieci.",
          "Informacja wyciekająca przez czas to <b>timing side channel</b>."
        ],
        "metrics": [
          {
            "label": "1. bajt zły",
            "value": "szybciej"
          },
          {
            "label": "1. bajt dobry",
            "value": "trochę wolniej"
          }
        ],
        "flows": [
          "zgadnij",
          "401",
          "Δt"
        ]
      },
      {
        "title": "Bajt 1: wypróbuj wszystkie 256 wartości",
        "text": [
          "Napastnik wysyła 256 wersji tagu, zmieniając tylko pierwszy bajt, każdą wiele razy. Najwolniejsza, a7, jest poprawna.",
          "Poznał jeden bajt <b>bez klucza</b>."
        ],
        "subs": {
          "tag": "a7 ?? ?? … (32 bajty)"
        },
        "metrics": [
          {
            "label": "Próby na bajt 1",
            "value": "256"
          }
        ],
        "flows": [
          "a5",
          "a6",
          "a7",
          "a7 najwolniej"
        ]
      },
      {
        "title": "Potem następny bajt i kolejny",
        "text": [
          "Z ustalonym a7 bajt 2 znajduje się tak samo: 3f. Potem bajt 3 i tak dalej.",
          "To około 32 × 256 = 8 192 prób (razy powtórzenia, by pokonać szum) zamiast 2²⁵⁶. Atak działa <b>bajt po bajcie</b>."
        ],
        "subs": {
          "tag": "a7 3f 9c 02 … (32 bajty)"
        },
        "metrics": [
          {
            "label": "Bajt po bajcie",
            "value": "≈ 8 192 prób"
          },
          {
            "label": "Zgadywanie na ślepo",
            "value": "2²⁵⁶"
          }
        ],
        "flows": [
          "a7 3f ??",
          "401 (wolniej)"
        ]
      },
      {
        "title": "Poprawka: zawsze sprawdzaj każdy bajt",
        "text": [
          "<b>Porównanie w stałym czasie</b> patrzy na wszystkie 32 bajty bez względu na to, gdzie się różnią, więc zły tag zawsze zajmuje tyle samo czasu.",
          "Użyj funkcji z biblioteki: hmac.compare_digest w Pythonie, crypto.timingSafeEqual w Node.js, MessageDigest.isEqual w Javie."
        ],
        "takeaway": "Sprawdzaj MAC porównaniem w stałym czasie, nigdy przez ==.",
        "subs": {
          "srv": "sprawdza 32 bajty",
          "tag": "?? ?? ?? … (32 bajty)"
        },
        "metrics": [
          {
            "label": "Wyciek czasu",
            "value": "brak"
          }
        ],
        "flows": [
          "zgadnij",
          "401",
          "Δt = 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Twój kod Node.js robi `if (receivedTag === expectedTag)`, by sprawdzić HMAC. Co zmienić?",
        "options": [
          "Nic: === jest dokładne",
          "Użyć crypto.timingSafeEqual na obu buforach",
          "Przejść z HMAC-SHA256 na HMAC-SHA512",
          "Dodać losowe opóźnienie przed każdą odpowiedzią"
        ],
        "why": "=== może zatrzymać się na pierwszym różnym znaku i zdradzić czas. Porównanie w stałym czasie usuwa wyciek; losowe opóźnienia dodają tylko szum, który uśrednianie usuwa."
      }
    ]
  }
});
