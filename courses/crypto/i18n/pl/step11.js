// Polski: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "certificates": {
    "title": "Certyfikaty i łańcuch zaufania",
    "summary": "Przeglądarka otwierająca bank.example sprawdza łańcuch podpisanych certyfikatów aż do roota, któremu już ufa, a sfałszowany certyfikat przerywa łańcuch.",
    "nodes": {
      "browser": {
        "label": "Przeglądarka",
        "sub": "otwiera bank.example"
      },
      "leaf": {
        "label": "bank.example",
        "sub": "nazwa + klucz publiczny",
        "tag": "cert. liścia"
      },
      "forged": {
        "label": "bank.example",
        "sub": "klucz napastnika",
        "tag": "fałszywy cert."
      },
      "inter": {
        "label": "CA wystawiające",
        "sub": "podpisuje certy stron",
        "tag": "pośredni"
      },
      "root": {
        "label": "Root CA",
        "sub": "podpisuje pośrednie",
        "tag": "cert. root"
      },
      "store": {
        "label": "Magazyn zaufania OS",
        "sub": "~150 wbudowanych rootów"
      }
    },
    "edges": {
      "l-b": "z serwera",
      "l-i": "podpisany przez",
      "i-r": "podpisany przez",
      "r-s": "na liście?",
      "f-s": "wystawca?"
    },
    "steps": [
      {
        "title": "Czyj to klucz publiczny?",
        "text": [
          "Otwierasz bank.example, a serwer wysyła klucz publiczny. Na Wi-Fi w kawiarni napastnik mógłby wysłać swój.",
          "Dlatego klucz przychodzi w <b>certyfikacie</b>: nazwa, klucz publiczny i daty, podpisane przez urząd certyfikacji (CA)."
        ],
        "flows": [
          "cert"
        ]
      },
      {
        "title": "Sprawdź podpis na nim",
        "text": [
          "Certyfikat mówi, kto go podpisał: <b>pośrednie CA</b>. Serwer wysyła też certyfikat tego CA.",
          "Przeglądarka weryfikuje podpis liścia kluczem publicznym pośredniego. Pasuje."
        ],
        "flows": [
          "weryfikuj"
        ]
      },
      {
        "title": "Wejdź do roota, któremu już ufasz",
        "text": [
          "Pośrednie zostało z kolei podpisane przez root CA. Przeglądarka weryfikuje i ten podpis.",
          "Certyfikat roota jest już w magazynie zaufania systemu, zainstalowany z systemem, a nie pobrany z sieci. Ten root to <b>kotwica zaufania</b>."
        ],
        "metrics": [
          {
            "label": "Łańcuch",
            "value": "3 certyfikaty"
          },
          {
            "label": "Zaufane rooty",
            "value": "~150"
          }
        ],
        "flows": [
          "weryfikuj",
          "znaleziony"
        ]
      },
      {
        "title": "Potem szczegóły",
        "text": [
          "Poprawny <b>łańcuch zaufania</b> nie wystarczy. Nazwa musi pasować do bank.example, dzisiejsza data musi mieścić się w okresie ważności, a certyfikat nie może być unieważniony.",
          "Wszystko przechodzi: przeglądarka używa tego klucza publicznego w handshake'u."
        ],
        "takeaway": "Za każdy certyfikat ręczy ten nad nim, aż do roota, którego już masz.",
        "callout": "nazwa OK · ważny 90 dni · nieunieważniony"
      },
      {
        "title": "Sfałszowany certyfikat zawodzi",
        "text": [
          "Napastnik robi certyfikat dla bank.example z własnym kluczem i podpisuje go własnym CA.",
          "Tego wystawcy nie ma w żadnym magazynie zaufania, więc łańcuch nigdy nie dochodzi do <b>zaufanego roota</b>. Przeglądarka zatrzymuje się z ostrzeżeniem na całą stronę."
        ],
        "subs": {
          "browser": "połączenie zablokowane"
        },
        "metrics": [
          {
            "label": "Łańcuch do roota",
            "value": "brak"
          }
        ],
        "flows": [
          "fałszywy cert",
          "nie znaleziono"
        ],
        "callout": "Twoje połączenie nie jest prywatne"
      }
    ],
    "quiz": [
      {
        "q": "Dlaczego certyfikatu root CA nie może po prostu wysłać serwer, jak pośredniego?",
        "options": [
          "Jest za duży, by go wysłać",
          "Wszystko, co wysyła serwer, może pochodzić od napastnika; kotwica musi już być na twoim urządzeniu",
          "Rooty są tajne",
          "Przeglądarki nie obsługują trzech certyfikatów"
        ],
        "why": "Zaufanie musi zaczynać się tam, gdzie napastnik nie sięga. Magazyn zaufania przychodzi z systemem lub przeglądarką, więc łańcuch kończy się na kluczu, który już masz."
      },
      {
        "q": "Otwierasz bank.example i dostajesz poprawny, ważny certyfikat dla shop.example, który prowadzi do zaufanego roota. Co robi przeglądarka?",
        "options": [
          "Akceptuje: łańcuch i podpisy są poprawne",
          "Odrzuca: nazwa w certyfikacie musi pasować do strony",
          "Akceptuje, jeśli obie strony mają to samo CA",
          "Pyta root CA online, czy za niego ręczy"
        ],
        "why": "Prawdziwy certyfikat innej strony nic nie dowodzi o tej. Przeglądarka sprawdza nazwę oraz podpisy, daty i unieważnienie; porażka któregokolwiek przerywa połączenie."
      }
    ]
  },
  "tls13-handshake": {
    "title": "Handshake TLS 1.3",
    "summary": "Przeglądarka otwiera shop.example: udziały kluczy w pierwszych dwóch wiadomościach, certyfikat i podpis, a pierwsze żądanie wychodzi po jednej wymianie tam i z powrotem.",
    "nodes": {
      "browser": {
        "label": "Przeglądarka",
        "sub": "otwiera shop.example"
      },
      "server": {
        "label": "Serwer WWW",
        "sub": "shop.example"
      },
      "keys": {
        "label": "Ten sam sekret",
        "sub": "X25519 → HKDF → klucze",
        "tag": "obie strony"
      },
      "cert": {
        "label": "Certyfikat",
        "sub": "shop.example, podpis CA"
      }
    },
    "edges": {
      "c-s": "ClientHello",
      "s-c": "ServerHello"
    },
    "steps": [
      {
        "title": "ClientHello przynosi key share",
        "text": [
          "Przeglądarka otwiera shop.example, oddalony o 50 ms. Jej pierwsza wiadomość wymienia obsługiwane szyfry i już zawiera <b>key share</b> X25519: 32-bajtowy punkt publiczny.",
          "Zgaduje, że serwer wybierze X25519, więc dodatkowa wymiana nie jest potrzebna."
        ],
        "metrics": [
          {
            "label": "Tam i z powrotem",
            "value": "50 ms"
          }
        ],
        "flows": [
          "hello + share"
        ]
      },
      {
        "title": "ServerHello: oboje mają już sekret",
        "text": [
          "Serwer wybiera AES-128-GCM, odpowiada własnym key share i obie strony liczą ten sam sekret ECDHE.",
          "HKDF zamienia go w <b>klucze handshake'u</b>. Wszystko po ServerHello jest szyfrowane."
        ],
        "flows": [
          "share",
          null,
          null
        ]
      },
      {
        "title": "Serwer dowodzi, kim jest",
        "text": [
          "W tej samej turze serwer wysyła certyfikat i <b>CertificateVerify</b>: podpis nad całym dotychczasowym handshake'iem, zrobiony kluczem prywatnym certyfikatu.",
          "MAC Finished pieczętuje zapis."
        ],
        "labels": {
          "s-c": "szyfrowane"
        },
        "flows": [
          "cert",
          "cert + podpis + Finished"
        ]
      },
      {
        "title": "Jedna wymiana, potem żądanie",
        "text": [
          "Przeglądarka sprawdza łańcuch certyfikatów i podpis, a potem wysyła własne Finished razem z pierwszym żądaniem HTTP.",
          "Dane płyną już po <b>jednej wymianie tam i z powrotem</b> (TLS 1.2 potrzebował dwóch)."
        ],
        "takeaway": "Key share jadą w pierwszych dwóch wiadomościach, więc handshake kosztuje jedną wymianę.",
        "labels": {
          "c-s": "szyfrowane"
        },
        "metrics": [
          {
            "label": "TLS 1.3",
            "value": "1 RTT · 50 ms"
          },
          {
            "label": "TLS 1.2",
            "value": "2 RTT · 100 ms"
          }
        ],
        "flows": [
          "Finished + GET"
        ]
      },
      {
        "title": "Ruch AEAD, klucze wyrzucone",
        "text": [
          "Strony płyną teraz pod <b>AEAD</b> (AES-GCM lub ChaCha20-Poly1305) z kluczami ruchu z tego samego sekretu.",
          "Sekrety ECDHE są usuwane po handshake'u, więc nagrania zostają bezpieczne, nawet jeśli klucz serwera wycieknie później."
        ],
        "subs": {
          "keys": "sekrety ECDHE usunięte"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "zawsze"
          }
        ],
        "flows": [
          "strona",
          "GET"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dlaczego klient TLS 1.3 może wysłać pierwsze żądanie HTTP już po jednej wymianie?",
        "options": [
          "Pomija sprawdzenie certyfikatu",
          "Wysyła key share w ClientHello, więc klucze istnieją, gdy tylko przyjdzie ServerHello",
          "Używa klucza prywatnego serwera",
          "Wysyła żądanie bez szyfrowania"
        ],
        "why": "Wymiana kluczy jedzie na wiadomościach hello. Po jednej wymianie obie strony mają klucze, a serwer dowiódł swojej tożsamości."
      },
      {
        "q": "Czego dowodzi CertificateVerify, czego nie dowodzi sam certyfikat?",
        "options": [
          "Że CA jest zaufane",
          "Że serwer ma klucz prywatny certyfikatu, teraz, w tym handshake'u",
          "Że strona nie jest złośliwa"
        ],
        "why": "Jawny certyfikat może skopiować każdy. Tylko prawdziwy serwer podpisze zapis tego handshake'u pasującym kluczem prywatnym."
      }
    ]
  },
  "totp": {
    "title": "Hasła jednorazowe (TOTP)",
    "summary": "Aplikacja uwierzytelniająca i serwer logowania liczą ten sam 6-cyfrowy kod ze wspólnego sekretu i zegara, nie rozmawiając ze sobą.",
    "nodes": {
      "phone": {
        "label": "Authenticator",
        "sub": "aplikacja w telefonie"
      },
      "server": {
        "label": "Serwer logowania",
        "sub": "ma ten sam sekret"
      },
      "secret": {
        "label": "Wspólny sekret",
        "sub": "20 losowych bajtów"
      },
      "clock": {
        "label": "Zegar",
        "sub": "T = ⌊czas unix / 30⌋"
      }
    },
    "edges": {
      "qr": "kod QR, raz",
      "p-s": "wpisany kod",
      "c-p": "T",
      "c-s": "T"
    },
    "steps": [
      {
        "title": "Konfiguracja raz: wspólny sekret",
        "text": [
          "Gdy włączasz 2FA, serwer tworzy losowy 20-bajtowy sekret i pokazuje go jako kod QR. Twoja aplikacja go skanuje i zapisuje.",
          "Teraz obie strony mają ten sam <b>wspólny sekret</b>. To jedyny raz, gdy podróżuje."
        ],
        "metrics": [
          {
            "label": "Sekret",
            "value": "20 B"
          }
        ],
        "flows": [
          "sekret"
        ]
      },
      {
        "title": "Oboje czytają zegar",
        "text": [
          "Każda strona dzieli bieżący czas Unix przez 30 i odrzuca resztę. Ta liczba to <b>krok czasu</b> T.",
          "Przy 1 765 000 000 s T = 58 833 333, tak samo w telefonie i na serwerze."
        ],
        "flows": [
          "T",
          "T"
        ],
        "callout": "T = 58 833 333 (ważne przez 30 s)"
      },
      {
        "title": "HMAC, potem przycięcie do 6 cyfr",
        "text": [
          "Aplikacja liczy HMAC-SHA1(sekret, T): 20 bajtów. <b>Dynamiczne obcięcie</b> wybiera 4 z tych bajtów, używając ostatniego bajtu jako przesunięcia, zamienia je w liczbę i zostawia ostatnie 6 cyfr.",
          "Przykładowy wynik: 492 039."
        ],
        "subs": {
          "phone": "pokazuje 492 039"
        },
        "metrics": [
          {
            "label": "Kod",
            "value": "492 039"
          },
          {
            "label": "Cyfry",
            "value": "6"
          }
        ]
      },
      {
        "title": "Serwer sprawdza sam",
        "text": [
          "Wpisujesz 492 039. Serwer liczy ten sam HMAC swoją kopią sekretu i własnym zegarem i dostaje ten sam kod: logowanie OK.",
          "Telefon i serwer nigdy ze sobą nie rozmawiały. Serwery zwykle akceptują jeden krok w każdą stronę ze względu na <b>rozjazd zegarów</b>."
        ],
        "takeaway": "Ten sam sekret + ten sam zegar = ten sam kod, bez żadnej wiadomości między nimi.",
        "subs": {
          "server": "liczy 492 039 · zgodny"
        },
        "flows": [
          "492 039"
        ]
      },
      {
        "title": "30 sekund później kod jest martwy",
        "text": [
          "T przeskakuje na 58 833 334 i aplikacja pokazuje nowy kod. Stary już nie pasuje, a dobry serwer nie przyjmie kodu dwa razy.",
          "Skradziony kod jest wart sekundy, nie dni. Ale fałszywa strona logowania wciąż może przekazać go na żywo: TOTP nie jest <b>odporny na phishing</b>."
        ],
        "takeaway": "TOTP = HMAC(sekret, okno czasu), obcięty do 6 cyfr.",
        "subs": {
          "phone": "pokazuje 817 254",
          "server": "stary kod odrzucony"
        },
        "metrics": [
          {
            "label": "Życie kodu",
            "value": "30 s"
          }
        ],
        "flows": [
          "T + 1",
          "stary kod"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Zegar twojego telefonu spieszy się o 4 minuty. Co dzieje się z kodami TOTP?",
        "options": [
          "Nic, kody zależą tylko od sekretu",
          "Nie działają: telefon jest 8 kroków czasu przed serwerem",
          "Działają, ale mają 5 cyfr"
        ],
        "why": "Krok czasu jest częścią wejścia HMAC. Serwery tolerują rozjazd około jednego kroku (30 s), a nie ośmiu."
      },
      {
        "q": "Napastnik kopiuje bazę serwera, łącznie z sekretem TOTP każdego użytkownika. Co może zrobić?",
        "options": [
          "Nic: kody zmieniają się co 30 s",
          "Generować poprawne kody dla dowolnego użytkownika w dowolnej chwili",
          "Tylko czytać stare kody"
        ],
        "why": "Sekret plus zegar to wszystko, czego trzeba. W przeciwieństwie do hashy haseł sekrety TOTP muszą być zapisane w formie, której serwer może użyć, więc wymagają mocnej ochrony."
      }
    ]
  }
});
