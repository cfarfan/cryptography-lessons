// Polski: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "sign-verify": {
    "title": "Podpisz prywatnym, sprawdź publicznym",
    "summary": "Producent podpisuje aktualizację oprogramowania; każdy laptop sprawdza ją kluczem publicznym producenta, więc mirror, który zmieni jeden bajt, zostaje złapany.",
    "nodes": {
      "upd": {
        "label": "Aktualizacja 2.4",
        "sub": "app-2.4.pkg · 80 MB"
      },
      "hash": {
        "label": "SHA-256",
        "sub": "skrót 32 bajty",
        "tag": "hash"
      },
      "sign": {
        "label": "Podpisz",
        "sub": "klucz prywatny producenta",
        "tag": "producent"
      },
      "mirror": {
        "label": "Mirror pobierania",
        "sub": "prowadzony przez obcych",
        "tag": "mirror"
      },
      "laptop": {
        "label": "Laptop",
        "sub": "ma klucz publ. producenta"
      },
      "verify": {
        "label": "Weryfikuj",
        "sub": "hash pliku, test podpisu",
        "tag": "updater"
      }
    },
    "edges": {
      "u-m": "plik",
      "s-m": "podpis",
      "m-l": "plik + podpis"
    },
    "steps": [
      {
        "title": "Aktualizacje idą przez obcych",
        "text": [
          "Producent wydaje aktualizację 80 MB. Trafia do milionów laptopów przez mirrory, których producent nie prowadzi.",
          "Każdy laptop powinien ją zainstalować tylko wtedy, gdy jest <b>dokładnie</b> tym, co zbudował producent."
        ],
        "metrics": [
          {
            "label": "Aktualizacja",
            "value": "80 MB"
          }
        ],
        "flows": [
          "plik",
          "plik"
        ]
      },
      {
        "title": "Najpierw zhashuj plik",
        "text": [
          "Podpisanie wprost 80 MB byłoby wolne, więc producent najpierw hashuje plik SHA-256.",
          "32-bajtowy <b>skrót</b> zastępuje cały plik: zmień dowolny bajt, a skrót zmieni się całkowicie."
        ],
        "metrics": [
          {
            "label": "Skrót",
            "value": "32 B"
          }
        ],
        "flows": [
          "80 MB"
        ]
      },
      {
        "title": "Podpisz skrót kluczem prywatnym",
        "text": [
          "Producent podpisuje skrót swoim kluczem prywatnym. Wynik to <b>podpis</b>: 64 bajty przy Ed25519 lub ECDSA P-256.",
          "Zrobić go może tylko klucz prywatny. Podpis jedzie obok pliku."
        ],
        "metrics": [
          {
            "label": "Podpis",
            "value": "64 B"
          }
        ],
        "flows": [
          "skrót",
          "podpis"
        ]
      },
      {
        "title": "Każdy z kluczem publicznym może sprawdzić",
        "text": [
          "Laptop ma wbudowany klucz publiczny producenta. Hashuje otrzymany plik i sprawdza podpis względem tego skrótu.",
          "Pasują, więc aktualizacja jest <b>autentyczna</b> i się instaluje."
        ],
        "takeaway": "Klucz prywatny podpisuje, publiczny weryfikuje. Sprawdzić może każdy; podpisać tylko jeden.",
        "flows": [
          "plik + podpis",
          "poprawny"
        ]
      },
      {
        "title": "Jeden zmieniony bajt i weryfikacja pada",
        "text": [
          "Zhakowany mirror wsuwa malware, zmieniając plik. Skrót laptopa nie pasuje już do podpisanego, więc test pada, a aktualizacja zostaje <b>odrzucona</b>.",
          "Napastnik nie podpisze nowego pliku: do tego trzeba klucza prywatnego producenta."
        ],
        "takeaway": "Podpis wiąże dokładne bajty z posiadaczem klucza. Każda zmiana go psuje.",
        "subs": {
          "mirror": "zhakowany · 1 bajt inny",
          "verify": "błędny · odrzucony"
        },
        "metrics": [
          {
            "label": "Zmienione bajty",
            "value": "1"
          },
          {
            "label": "Zainstalowano",
            "value": "nie"
          }
        ],
        "flows": [
          "zmieniony",
          "błędny"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Napastniczka na mirrorze podmienia i aktualizację, i jej podpis, podpisując fałszywkę własnym kluczem prywatnym. Co robi laptop?",
        "options": [
          "Instaluje ją: plik i podpis pasują",
          "Odrzuca ją: podpis nie weryfikuje się kluczem publicznym producenta wbudowanym w laptop",
          "Instaluje ją, jeśli zgadza się hash SHA-256 w pobranym pliku",
          "Pyta mirror, który klucz ją podpisał"
        ],
        "why": "Podpis liczy się tylko wtedy, gdy weryfikuje się kluczem, któremu już ufasz. Laptop sprawdza kluczem publicznym producenta, a nie jakimkolwiek kluczem, który przyjdzie z pobraniem."
      },
      {
        "q": "Mirror publikuje aktualizację producenta z pasującym hashem SHA-256 obok, ale bez podpisu. Dlaczego to słabsze?",
        "options": [
          "SHA-256 jest złamane",
          "Kto zmieni plik, może też zmienić opublikowany hash",
          "Hashe są za długie, by je porównać"
        ],
        "why": "Za gołym hashem nie stoi żaden klucz. Podpis da się zrobić tylko kluczem prywatnym, więc napastnik go nie odtworzy."
      }
    ]
  },
  "ecdsa-nonce": {
    "title": "Powtórzony nonce ECDSA zdradza klucz prywatny",
    "summary": "Serwer podpisów producenta konsol używał tego samego tajnego nonce dla każdego podpisu; dwa podpisy wystarczyły, by wyliczyć klucz prywatny.",
    "nodes": {
      "signer": {
        "label": "Serwer podpisów",
        "sub": "klucz d · nonce k",
        "tag": "producent konsol"
      },
      "sig1": {
        "label": "Podpis 1",
        "sub": "gra A · (r, s₁)"
      },
      "sig2": {
        "label": "Podpis 2",
        "sub": "gra B · (r, s₂)"
      },
      "eve": {
        "label": "Napastnik",
        "sub": "zbiera jawne podpisy",
        "tag": "napastnik"
      },
      "kn": {
        "label": "Nonce k",
        "sub": "przykład: k = 17",
        "tag": "odzyskany"
      },
      "dn": {
        "label": "Klucz prywatny d",
        "sub": "przykład: d = 42",
        "tag": "odzyskany"
      }
    },
    "edges": {
      "e-k": "odejmij",
      "k-d": "rozwiąż"
    },
    "steps": [
      {
        "title": "Każdy podpis ECDSA wymaga świeżego sekretu",
        "text": [
          "Podpis ECDSA to dwie liczby (r, s). r pochodzi z punktu k·G; s miesza k, hash wiadomości h i klucz prywatny d: s = (h + r·d) / k.",
          "k to <b>nonce</b>. Musi być losowy, tajny i nigdy nie użyty dwa razy."
        ],
        "metrics": [
          {
            "label": "Małe liczby",
            "value": "mod 101"
          }
        ]
      },
      {
        "title": "Wadliwy serwer powtarza k",
        "text": [
          "Ten serwer podpisów używał tego samego k dla każdego podpisu. To samo k to ten sam punkt k·G, więc w każdym podpisie pojawia się to samo r.",
          "Każdy może zauważyć <b>powtórzone r</b>. Przykładowe wartości: r = 23, s₁ = 99 (gra A), s₂ = 66 (gra B)."
        ],
        "subs": {
          "sig1": "A · r = 23, s₁ = 99",
          "sig2": "B · r = 23, s₂ = 66"
        },
        "flows": [
          "r = 23",
          "r = 23"
        ]
      },
      {
        "title": "Podpisy są jawne",
        "text": [
          "Podpisy są w każdej grze, a hashe gier A i B łatwo policzyć: przykładowo h₁ = 10, h₂ = 55.",
          "Napastnik ma teraz dwa równania z tymi samymi dwiema niewiadomymi, k i d. To <b>rozwiązywalny układ</b>."
        ],
        "subs": {
          "eve": "h₁ = 10, h₂ = 55"
        },
        "flows": [
          "r, s₁, h₁",
          "r, s₂, h₂"
        ]
      },
      {
        "title": "Odejmij, by dostać k",
        "text": [
          "Odejmij oba równania, a d się skróci: s₁ − s₂ = (h₁ − h₂) / k.",
          "Więc k = (h₁ − h₂) / (s₁ − s₂). Przykład: (10 − 55) / (99 − 66) mod 101 = 17. Tajny <b>nonce</b> wyszedł na jaw."
        ],
        "flows": [
          "k = 17"
        ],
        "callout": "k = (h₁ − h₂) / (s₁ − s₂)"
      },
      {
        "title": "Potem klucz prywatny",
        "text": [
          "Znając k, przekształć dowolny podpis: d = (s·k − h) / r.",
          "Przykład: (99·17 − 10) / 23 mod 101 = 42. To <b>klucz prywatny</b>. Napastnik może teraz podpisać cokolwiek jako producent konsol."
        ],
        "metrics": [
          {
            "label": "Potrzebne podpisy",
            "value": "2"
          }
        ],
        "flows": [
          "d = 42"
        ],
        "callout": "d = (s₁·k − h₁) / r"
      },
      {
        "title": "To spotkało konsolę do gier",
        "text": [
          "W 2010 badacze pokazali, że serwer podpisywania kodu pewnej konsoli używał stałego k. Odzyskali klucz i każdy mógł podpisać oprogramowanie, które konsola uruchomi.",
          "Nawet kilka <b>stronniczych bitów</b> w k zdradza d po wielu podpisach, przez ataki kratowe."
        ],
        "takeaway": "ECDSA: jeden powtórzony nonce odsłania klucz prywatny. k musi być unikalne i tajne.",
        "subs": {
          "signer": "klucz d wyciekł"
        }
      }
    ],
    "quiz": [
      {
        "q": "Widzisz dwa podpisy ECDSA z tego samego klucza z tą samą wartością r. Co to mówi?",
        "options": [
          "Nic; r i tak jest jawne",
          "Ten sam nonce k użyto ponownie, więc klucz prywatny da się policzyć",
          "Obie wiadomości były identyczne",
          "Podpisy są nieprawidłowe"
        ],
        "why": "r zależy tylko od k. Powtórzone r to powtórzone k, a dwa podpisy z tym samym k dają dwa równania, z których wychodzi k, a potem d."
      },
      {
        "q": "Zespół generuje k z licznika (1, 2, 3, …), więc nigdy się nie powtarza. Czy to bezpieczne?",
        "options": [
          "Tak, k nigdy się nie powtarza",
          "Nie, k musi też być tajne i nieprzewidywalne; znane k odsłania d z jednego podpisu",
          "Tylko jeśli licznik zaczyna od dużej liczby"
        ],
        "why": "Znając k, d = (s·k − h)/r z jednego podpisu. Nonce musi być unikalny, tajny i równomiernie losowy (albo wyliczany deterministycznie, jak w RFC 6979 i EdDSA)."
      }
    ]
  },
  "ed25519": {
    "title": "Ed25519",
    "summary": "Tworzysz klucz SSH przez ssh-keygen -t ed25519: nonce pochodzi z hasha zamiast z generatora losowego, klucze mają 32 bajty, a podpisy 64.",
    "nodes": {
      "priv": {
        "label": "Klucz prywatny",
        "sub": "ziarno 32 bajty",
        "tag": "tajne"
      },
      "msg": {
        "label": "Dane logowania",
        "sub": "sesja SSH do podpisu"
      },
      "rng": {
        "label": "Generator losowy",
        "sub": "ECDSA go potrzebuje"
      },
      "nonce": {
        "label": "Nonce",
        "sub": "ECDSA: losowe k",
        "tag": "na podpis"
      },
      "sig": {
        "label": "Podpis",
        "sub": "R ‖ S · 64 bajty"
      },
      "server": {
        "label": "Serwer SSH",
        "sub": "authorized_keys"
      }
    },
    "edges": {
      "r-n": "losowe k",
      "n-s": "r"
    },
    "steps": [
      {
        "title": "ECDSA stawia na generator losowy",
        "text": [
          "ECDSA potrzebuje świeżego losowego nonce przy każdym podpisie. Słaby generator (sklonowana maszyna wirtualna, wadliwa biblioteka) może zdradzić klucz.",
          "Tworzysz klucz SSH i chcesz całkiem pozbyć się tego <b>sposobu porażki</b>."
        ]
      },
      {
        "title": "EdDSA dochodzi do nonce hashem",
        "text": [
          "Ed25519 liczy nonce jako SHA-512 z tajnej połowy zhashowanego klucza plus wiadomości. Przy podpisywaniu nie ma generatora losowego.",
          "Ta sama wiadomość, ten sam nonce; inna wiadomość, inny nonce. Ten <b>deterministyczny nonce</b> nie powtórzy się przypadkiem."
        ],
        "takeaway": "Brak losowości przy podpisie, więc brak błędów złej losowości.",
        "subs": {
          "nonce": "SHA-512(pół klucza ‖ msg)",
          "rng": "niepotrzebny"
        },
        "labels": {
          "r-n": "nieużywane"
        },
        "flows": [
          "pół klucza",
          "msg"
        ]
      },
      {
        "title": "Małe klucze, małe podpisy",
        "text": [
          "Nonce daje punkt R; podpis to R plus liczba S: razem 64 bajty.",
          "Klucz publiczny ma 32 bajty. Ed25519 daje około 128 bitów bezpieczeństwa na krzywej <b>edwards25519</b>, nad tym samym ciałem co X25519."
        ],
        "metrics": [
          {
            "label": "Klucz publiczny",
            "value": "32 B"
          },
          {
            "label": "Podpis",
            "value": "64 B"
          },
          {
            "label": "Bezpieczeństwo",
            "value": "~128 bitów"
          }
        ],
        "flows": [
          "R"
        ]
      },
      {
        "title": "Logowanie SSH przez ssh-ed25519",
        "text": [
          "<code>ssh-keygen -t ed25519</code> zapisuje linię publiczną typu <code>ssh-ed25519 AAAAC3Nz…</code>, którą dodajesz do <b>authorized_keys</b> na serwerze.",
          "Przy logowaniu twój laptop podpisuje dane sesji; serwer sprawdza je tym 32-bajtowym kluczem."
        ],
        "subs": {
          "server": "authorized_keys · OK"
        },
        "flows": [
          "podpis"
        ],
        "callout": "ssh-ed25519 AAAAC3Nz… ty@laptop"
      },
      {
        "title": "Szybki i trudny do złego użycia",
        "text": [
          "Ed25519 szybko podpisuje i weryfikuje, a zaprojektowano go do działania w <b>stałym czasie</b>, więc czas nie zdradza klucza.",
          "Dla nowych kluczy podpisu to domyślny wybór w SSH, szeroko używany też do podpisywania paczek i commitów."
        ],
        "takeaway": "Ed25519: deterministyczne nonce, klucze 32 bajty, podpisy 64 bajty."
      }
    ],
    "quiz": [
      {
        "q": "Podpisujesz tę samą wiadomość dwa razy tym samym kluczem Ed25519. Co dostajesz?",
        "options": [
          "Dwa różne podpisy, przez losowy nonce",
          "Za każdym razem ten sam podpis",
          "Błąd: wiadomość można podpisać tylko raz"
        ],
        "why": "Nonce to hash klucza i wiadomości, więc te same wejścia dają ten sam nonce i ten sam podpis."
      },
      {
        "q": "Flota maszyn wirtualnych jest sklonowana z jednego snapshotu, więc ich generatory losowe startują w tym samym stanie. Które klucze podpisu są najbardziej zagrożone?",
        "options": [
          "Klucze Ed25519",
          "Klucze ECDSA podpisujące z losowymi nonce",
          "Oba tak samo"
        ],
        "why": "Sklonowane generatory mogą dać dwóm podpisom to samo k, a wtedy ECDSA zdradza klucz. Ed25519 nie używa generatora przy podpisie."
      }
    ]
  }
});
