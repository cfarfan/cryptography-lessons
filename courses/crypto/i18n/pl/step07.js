// Polski: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "bit-flipping": {
    "title": "Zmiana bitów bez klucza",
    "summary": "Napastnik zamienia zaszyfrowany przelew 100 $ w 900 $, odwracając jeden bit szyfrogramu AES-CTR; przy AES-GCM łapie to tag.",
    "nodes": {
      "app": {
        "label": "Aplikacja banku",
        "sub": "wysyła amount=$100"
      },
      "mal": {
        "label": "Mallory",
        "sub": "w sieci",
        "tag": "napastnik"
      },
      "srv": {
        "label": "Serwer banku",
        "sub": "odszyfrowuje, płaci"
      },
      "note": {
        "label": "Bajt 8: \"1\" → \"9\"",
        "sub": "0x31 ⊕ 0x39 = 0x08: jeden bit"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Zaszyfrowany przelew",
        "text": [
          "Aplikacja banku wysyła <code>amount=$100</code> zaszyfrowane AES-CTR i nic więcej. Mallory w sieci nie może tego przeczytać.",
          "Szyfrowanie daje <b>poufność</b>. Czy zatrzymuje też zmiany?"
        ],
        "metrics": [
          {
            "label": "Przelew",
            "value": "100 $"
          },
          {
            "label": "Test integralności",
            "value": "brak"
          }
        ],
        "flows": [
          "szyfrogram"
        ]
      },
      {
        "title": "Ona wie, gdzie stoi kwota",
        "text": [
          "Format jest jawny: cyfry zaczynają się od bajtu 8. W CTR tekst jawny = szyfrogram ⊕ keystream, więc odwrócenie bitu szyfrogramu odwraca ten sam bit tekstu jawnego.",
          "Szyfr, który da się tak edytować, jest <b>malleable</b> (plastyczny)."
        ],
        "callout": "amount=$100 · bajt 8 to \"1\""
      },
      {
        "title": "Jeden XOR, bez klucza",
        "text": [
          "ASCII „1” to 0x31, a „9” to 0x39; różnią się tylko bitem 0x08. Mallory robi XOR bajtu 8 szyfrogramu z 0x08 i przekazuje wiadomość dalej.",
          "To <b>atak bit-flipping</b>: bez klucza, bez odszyfrowania."
        ],
        "flows": [
          "bajt 8 ⊕ 0x08"
        ]
      },
      {
        "title": "Serwer płaci 900 $",
        "text": [
          "Serwer odszyfrowuje i czyta <code>amount=$900</code>. Nic nie wygląda źle: bajty odszyfrowują się czysto.",
          "Bez testu <b>integralności</b> serwer nie odróżni zmienionej wiadomości od prawdziwej."
        ],
        "takeaway": "Samo szyfrowanie ukrywa dane; nie chroni ich przed zmianą.",
        "subs": {
          "srv": "zapłacił amount=$900"
        },
        "metrics": [
          {
            "label": "Wysłano",
            "value": "100 $"
          },
          {
            "label": "Zapłacono",
            "value": "900 $"
          }
        ],
        "flows": [
          "bajt 8 ⊕ 0x08"
        ]
      },
      {
        "title": "AES-GCM: tag to łapie",
        "text": [
          "Z AES-GCM aplikacja dodaje 16-bajtowy <b>tag uwierzytelniający</b>, liczony kluczem po szyfrogramie. Odwrócony bit Mallory nie pasuje już do tagu, a nowego ona zrobić nie umie.",
          "Serwer najpierw sprawdza tag i odrzuca wiadomość."
        ],
        "takeaway": "Używaj szyfrowania uwierzytelnionego (AEAD): każdy zmieniony bit oblewa test tagu.",
        "subs": {
          "app": "AES-GCM + tag 16 bajtów",
          "srv": "tag ✗ → odrzucone"
        },
        "metrics": [
          {
            "label": "Zapłacono",
            "value": "0 $"
          },
          {
            "label": "Tag",
            "value": "128 bitów"
          }
        ],
        "flows": [
          "dane + tag",
          "zmiana + stary tag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Aplikacja szyfruje JSON tylko AES-CTR. Napastnik wie, że pole \"admin\":false leży pod stałym przesunięciem. Co może zrobić?",
        "options": [
          "Nic bez klucza",
          "Odwrócić bity, by zmienić je na inną wartość tej samej długości",
          "Przeczytać cały JSON",
          "Odzyskać klucz z przesunięcia"
        ],
        "why": "CTR jest plastyczny: XOR szyfrogramu z (stare ⊕ nowe) zmienia tekst jawny przewidywalnie. Dlatego \"false\" mogłoby stać się \"true \" (ta sama długość) bez klucza."
      },
      {
        "q": "Dlaczego AES-GCM zatrzymuje zmianę 100 $ → 900 $?",
        "options": [
          "Używa innego keystreamu",
          "Ukrywa, gdzie jest kwota",
          "Odbiorca sprawdza tag z kluczem po szyfrogramie, zanim go użyje",
          "Szyfruje dwa razy"
        ],
        "why": "Tag zależy od każdego bitu szyfrogramu i od klucza. Napastnik nie policzy poprawnego tagu dla zmienionej wiadomości, więc zostaje ona odrzucona."
      }
    ]
  },
  "chacha20-poly1305": {
    "title": "ChaCha20-Poly1305",
    "summary": "Tani telefon bez sprzętowego AES otwiera połączenie TLS z ChaCha20-Poly1305: szybki programowy szyfr strumieniowy plus jednorazowy MAC, spakowane w jedno AEAD.",
    "nodes": {
      "phone": {
        "label": "Tani telefon",
        "sub": "bez instrukcji AES"
      },
      "cha": {
        "label": "ChaCha20",
        "sub": "20 rund dodaj, obróć, XOR",
        "tag": "szyfr strumieniowy"
      },
      "poly": {
        "label": "Poly1305",
        "sub": "jednorazowy MAC",
        "tag": "MAC"
      },
      "srv": {
        "label": "Serwer WWW",
        "sub": "TLS 1.3"
      }
    },
    "edges": {
      "p-c": "klucz, nonce, dane",
      "c-s": "szyfrogram",
      "c-p": "klucz jednorazowy",
      "p-s": "tag 16 bajtów"
    },
    "steps": [
      {
        "title": "Telefon bez sprzętowego AES",
        "text": [
          "Większość układów w laptopach i flagowcach ma <b>instrukcje AES</b>, więc AES-GCM jest prawie darmowy. Ten tani telefon ich nie ma.",
          "Programowy AES jest wolny, a szybkie wersje oparte na tablicach mogą zdradzać bity klucza przez czasy dostępu do cache."
        ],
        "metrics": [
          {
            "label": "Sprzętowy AES",
            "value": "nie"
          },
          {
            "label": "Potrzebuje",
            "value": "szybkie, bezpieczne AEAD"
          }
        ]
      },
      {
        "title": "ChaCha20 robi keystream",
        "text": [
          "<b>ChaCha20</b> to szyfr strumieniowy. Miesza 256-bitowy klucz, 96-bitowy nonce i licznik bloków w 20 rundach 32-bitowego dodawania, obrotu i XOR.",
          "Wychodzą 64-bajtowe bloki keystreamu, XOR-owane z danymi, jak w CTR."
        ],
        "metrics": [
          {
            "label": "Klucz",
            "value": "256 bitów"
          },
          {
            "label": "Nonce",
            "value": "96 bitów"
          }
        ]
      },
      {
        "title": "Poly1305 taguje tę jedną wiadomość",
        "text": [
          "Pierwszy blok ChaCha20 (licznik 0) nie służy do danych; staje się świeżym 32-bajtowym kluczem dla <b>Poly1305</b>.",
          "Poly1305 to jednorazowy MAC: zamienia nagłówek i szyfrogram w 16-bajtowy tag. Jego klucz nigdy się nie powtarza i właśnie to czyni go bezpiecznym."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "128 bitów"
          }
        ]
      },
      {
        "title": "Jedna paczka: szyfrowanie uwierzytelnione",
        "text": [
          "Serwer odtwarza klucz Poly1305, przelicza tag i porównuje. Jeden zmieniony bit gdziekolwiek i rekord jest odrzucany przed odszyfrowaniem.",
          "Szyfr plus MAC, połączone w ustalonej bezpiecznej kolejności, to <b>AEAD</b>."
        ],
        "takeaway": "ChaCha20-Poly1305 = szyfr strumieniowy + jednorazowy MAC, podane jako jedno AEAD.",
        "subs": {
          "srv": "tag ✓ → odszyfruj"
        }
      },
      {
        "title": "Dlaczego lubią go telefony i VPN-y",
        "text": [
          "Dodawanie, obrót i XOR są szybkie i w stałym czasie na każdym CPU, więc nie ma tablic ani wycieków czasu. Na układach bez sprzętowego AES wyraźnie wygrywa z programowym AES-GCM.",
          "Jest standardem w <b>TLS 1.3</b>, WireGuardzie i SSH. Ta sama zasada co w GCM: nigdy nie powtarzaj nonce pod jednym kluczem."
        ],
        "takeaway": "Ze sprzętowym AES: AES-GCM; bez niego: ChaCha20-Poly1305. Oba to AEAD.",
        "subs": {
          "phone": "wybiera ChaCha20"
        },
        "metrics": [
          {
            "label": "Klucz / nonce / tag",
            "value": "256 / 96 / 128 bitów"
          },
          {
            "label": "Wycieki czasu",
            "value": "brak z założenia"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Skąd Poly1305 bierze klucz dla każdej wiadomości?",
        "options": [
          "Używa wprost klucza ChaCha20",
          "Z pierwszego bloku keystreamu ChaCha20 dla tego nonce",
          "Z certyfikatu serwera",
          "Nie ma klucza"
        ],
        "why": "Blok 0 ChaCha20 pod nonce wiadomości daje świeży klucz jednorazowy. Poly1305 jest bezpieczny tylko wtedy, gdy każdy klucz użyto raz."
      },
      {
        "q": "Serwer obsługuje AES-256-GCM i ChaCha20-Poly1305. Co powinien wybrać słaby telefon bez instrukcji AES?",
        "options": [
          "AES-256-GCM: większe jest bezpieczniejsze",
          "ChaCha20-Poly1305: szybki i w stałym czasie programowo",
          "Żadnego: AES-CBC",
          "Ten z krótszym nonce"
        ],
        "why": "Oba to silne AEAD. Bez sprzętowego AES ChaCha20-Poly1305 jest szybszy i unika wycieków przez czasy cache, dlatego takie klienty TLS go wolą."
      }
    ]
  },
  "padding-oracle": {
    "title": "Padding oracle",
    "summary": "Serwer, który odpowiada na „zły padding” inaczej niż na „zła sesja”, pozwala napastnikowi odszyfrować ciasteczko AES-CBC bajt po bajcie, bez klucza.",
    "nodes": {
      "att": {
        "label": "Napastnik",
        "sub": "skopiował ciasteczko ofiary",
        "tag": "napastnik"
      },
      "srv": {
        "label": "Serwer WWW",
        "sub": "ciasteczko sesji AES-CBC"
      },
      "pad": {
        "label": "Padding PKCS#7",
        "sub": "brak 3 bajtów → 03 03 03"
      },
      "res": {
        "label": "Treść ciasteczka",
        "sub": "48 bajtów, wszystkie nieznane"
      }
    },
    "edges": {
      "a-r": "bajt po bajcie"
    },
    "steps": [
      {
        "title": "Zaszyfrowane ciasteczko",
        "text": [
          "Strona trzyma sesję w ciasteczku: 48 bajtów zaszyfrowanych AES-CBC plus IV (losowy blok startowy CBC). Napastnik skopiował ciasteczko ofiary, ale nie umie go przeczytać.",
          "Serwer odszyfruje każde wysłane mu ciasteczko. To czyni go darmową <b>usługą odszyfrowania</b>, jeśli za dużo mówi."
        ],
        "metrics": [
          {
            "label": "Ciasteczko",
            "value": "3 bloki · 48 bajtów"
          },
          {
            "label": "Znany klucz",
            "value": "nie"
          }
        ],
        "flows": [
          "ciasteczko"
        ]
      },
      {
        "title": "CBC potrzebuje paddingu",
        "text": [
          "CBC działa na pełnych 16-bajtowych blokach, więc ostatni blok jest wypełniany <b>paddingiem</b>: N brakujących bajtów staje się N kopiami bajtu N.",
          "Po odszyfrowaniu serwer sprawdza ten padding przed czymkolwiek innym."
        ],
        "flows": [
          "ostatni blok"
        ],
        "callout": "kończy 03 03 03 ✓ · kończy 03 07 03 ✗"
      },
      {
        "title": "Dwa różne błędy",
        "text": [
          "Zepsuty padding zwraca „błąd paddingu”. Poprawny padding ze śmieciami w środku zwraca „nieprawidłowa sesja”.",
          "Te dwie odpowiedzi zdradzają jeden fakt o odszyfrowanych bajtach. Serwer, który go zdradza, to <b>padding oracle</b>."
        ],
        "takeaway": "Każda widoczna różnica (komunikat, kod statusu, czas) może być wyrocznią.",
        "flows": [
          "zmienione ciastko",
          "błąd paddingu"
        ],
        "callout": "500 błąd paddingu  vs  403 zła sesja"
      },
      {
        "title": "Zgadnij jeden bajt, do 256 prób",
        "text": [
          "W CBC poprzedni blok szyfrogramu jest XOR-owany z następnym tekstem jawnym. Napastnik zmienia jego ostatni bajt, próbując od 0 do 255.",
          "Gdy odpowiedź zmienia się na „nieprawidłowa sesja”, ten bajt odszyfrował się do <code>01</code>: poprawny padding. Jeden XOR daje wtedy <b>prawdziwy bajt tekstu jawnego</b>."
        ],
        "subs": {
          "res": "47 nieznanych · 1 bajt znany"
        },
        "metrics": [
          {
            "label": "Żądania na ten bajt",
            "value": "≤ 256"
          }
        ],
        "flows": [
          "próba 0x00…0xff",
          "nieprawidłowa sesja",
          "1 bajt"
        ]
      },
      {
        "title": "Powtórz dla każdego bajtu",
        "text": [
          "Potem napastnik celuje w padding <code>02 02</code>, potem <code>03 03 03</code>, przesuwając się o bajt w lewo, blok po bloku.",
          "Całe ciasteczko pada w najwyżej 48 × 256 = 12 288 żądaniach: kilka minut <b>automatycznego</b> ruchu."
        ],
        "subs": {
          "res": "user=ana;role=admin;sid=8f1c…"
        },
        "metrics": [
          {
            "label": "Maks. żądań",
            "value": "12 288"
          },
          {
            "label": "Potrzebny klucz",
            "value": "nie"
          }
        ],
        "flows": [
          null,
          null,
          "następny bajt"
        ]
      },
      {
        "title": "Poprawka: najpierw sprawdź tag",
        "text": [
          "W AEAD, takim jak AES-GCM, nie ma paddingu, a tag sprawdza się przed odszyfrowaniem. Każde zmienione ciasteczko zawodzi tak samo, więc nie ma się czego dowiedzieć.",
          "Zwracaj też jeden <b>jednolity błąd</b> z tym samym czasem przy każdej porażce."
        ],
        "takeaway": "Uwierzytelnij przed odszyfrowaniem i zawsze zawodź tak samo.",
        "subs": {
          "srv": "AES-GCM: najpierw tag"
        },
        "metrics": [
          {
            "label": "Różne błędy",
            "value": "1"
          },
          {
            "label": "Wyciekłe bajty",
            "value": "0"
          }
        ],
        "flows": [
          "zmienione ciastko",
          "tag ✗ (zawsze)"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Serwer CBC zwraca HTTP 500 przy złym paddingu i HTTP 200 z „zaloguj się” przy złej sesji. Czy to padding oracle?",
        "options": [
          "Nie: żaden komunikat nie wspomina paddingu",
          "Tak: kody statusu się różnią, a to wszystko, czego trzeba napastnikowi",
          "Tylko jeśli napastnik zna klucz",
          "Nie: HTTPS ukrywa kod statusu"
        ],
        "why": "Wyrocznią jest każda widoczna różnica między „padding błędny” a „padding poprawny”. Liczą się różne kody, komunikaty czy czasy odpowiedzi."
      },
      {
        "q": "Ile najwyżej żądań trzeba, by odszyfrować 32-bajtowe ciasteczko CBC przez padding oracle?",
        "options": [
          "32",
          "256",
          "8 192",
          "2¹²⁸"
        ],
        "why": "Do 256 prób na bajt: 32 × 256 = 8 192. Bajt po bajcie zamienia niemożliwe szukanie w małe."
      }
    ]
  }
});
