// Polski: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "passkeys": {
    "title": "Passkeys: logowanie podpisem",
    "summary": "Ana loguje się do bank.example telefonem: para kluczy osobna dla strony podpisuje świeże wyzwanie powiązane z originem, więc nie ma hasła do wyłudzenia ani wycieku.",
    "nodes": {
      "phone": {
        "label": "Telefon Any",
        "sub": "jeden klucz na stronę",
        "tag": "authenticator"
      },
      "priv": {
        "label": "Klucz prywatny",
        "sub": "bezpieczny sprzęt",
        "tag": "bank.example"
      },
      "bio": {
        "label": "Face ID",
        "sub": "sprawdzane w telefonie"
      },
      "browser": {
        "label": "Przeglądarka",
        "sub": "widzi prawdziwy origin"
      },
      "server": {
        "label": "bank.example",
        "sub": "weryfikuje podpisy",
        "tag": "relying party"
      },
      "db": {
        "label": "Baza użytkowników",
        "sub": "klucz publ. + ID poświadczenia"
      },
      "mal": {
        "label": "bank-example.co",
        "sub": "podróbka Mallory",
        "tag": "napastnik"
      },
      "atk": {
        "label": "Napastnik",
        "sub": "ma bazę z wycieku",
        "tag": "napastnik"
      }
    },
    "edges": {
      "s-d": "zapisz",
      "bio-p": "odblokuj",
      "m-b": "zalogować?"
    },
    "steps": [
      {
        "title": "Rejestracja: nowa para kluczy dla tej strony",
        "text": [
          "Ana dodaje passkey na bank.example. Jej telefon, <b>authenticator</b>, tworzy zupełnie nową parę kluczy tylko dla tej strony.",
          "Klucz prywatny zostaje w bezpiecznym sprzęcie telefonu. Bank, czyli relying party, zapisuje tylko klucz publiczny i ID poświadczenia."
        ],
        "metrics": [
          {
            "label": "Klucz publiczny (P-256)",
            "value": "65 B"
          },
          {
            "label": "Zapisane hasła",
            "value": "0"
          }
        ],
        "flows": [
          "klucz publiczny",
          "klucz publiczny",
          null
        ]
      },
      {
        "title": "Logowanie zaczyna się od świeżego wyzwania",
        "text": [
          "Następnego ranka Ana się loguje. Serwer wysyła <b>wyzwanie</b> (challenge): 32 losowe bajty, zrobione tylko na to logowanie.",
          "Odpowiedzi na nie nie da się później użyć ponownie, bo następne logowanie dostaje inne wyzwanie."
        ],
        "metrics": [
          {
            "label": "Wyzwanie",
            "value": "32 B"
          },
          {
            "label": "Użyte",
            "value": "raz"
          }
        ],
        "flows": [
          "wyzwanie",
          "wyzwanie"
        ],
        "callout": "wyzwanie: 7f3c 09e1 … a91e (32 B)"
      },
      {
        "title": "Face ID odblokowuje klucz, w telefonie",
        "text": [
          "Telefon prosi Anę, by na niego spojrzała. Ta <b>weryfikacja użytkownika</b> (Face ID, odcisk palca lub PIN urządzenia) odblokowuje klucz prywatny lokalnie.",
          "Skan twarzy nigdy nie opuszcza telefonu. Bank dowiaduje się tylko, że weryfikacja nastąpiła, a nie jak wygląda twarz Any."
        ],
        "metrics": [
          {
            "label": "Biometria wysłana do banku",
            "value": "brak"
          }
        ]
      },
      {
        "title": "Podpisz wyzwanie i origin",
        "text": [
          "Przeglądarka dodaje <b>origin</b>, który naprawdę wczytała: https://bank.example. Telefon podpisuje wyzwanie razem z nim, zwykle przez ES256 (ECDSA P-256); dozwolone jest też Ed25519.",
          "Serwer sprawdza podpis zapisanym kluczem publicznym. Weryfikuje się: Ana jest zalogowana."
        ],
        "takeaway": "Logowanie = podpisanie świeżego wyzwania, powiązanego z originem strony.",
        "subs": {
          "server": "Ana zalogowana"
        },
        "labels": {
          "s-d": "znajdź klucz"
        },
        "metrics": [
          {
            "label": "Podpis (ES256)",
            "value": "≈ 70 B"
          },
          {
            "label": "Logowanie",
            "value": "OK"
          }
        ],
        "flows": [
          "podpis",
          "podpis"
        ],
        "callout": "podpisuje: wyzwanie + origin bank.example"
      },
      {
        "title": "Phishing: nic do wpisania, nic do kradzieży",
        "text": [
          "Mallory wysyła Anę na bank-example.co, idealną kopię. Przeglądarka podaje ten prawdziwy origin, a telefon nie ma dla niego passkey, więc żadnego nie proponuje.",
          "Nawet przekazany dalej podpis wskazywałby zły origin, więc bank by go odrzucił. Passkeys są <b>odporne na phishing</b>."
        ],
        "subs": {
          "phone": "brak klucza dla tej strony"
        },
        "metrics": [
          {
            "label": "Klucze dla bank-example.co",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "origin: bank-example.co"
        ]
      },
      {
        "title": "Wyciek nie daje nic użytecznego",
        "text": [
          "Miesiące później tabela banku wycieka. Napastnik dostaje klucze publiczne i ID poświadczeń: żadnych <b>hashy haseł</b> do łamania, nic, czym da się zalogować.",
          "Synchronizowane passkeys (w pęku kluczy platformy) to szyfrowane end-to-end kopie tych samych kluczy prywatnych; bank nigdy ich nie widzi."
        ],
        "takeaway": "Passkey zamienia wspólny sekret na parę kluczy osobną dla każdej strony: serwer nie ma nic wartego kradzieży.",
        "subs": {
          "phone": "jeden klucz na stronę"
        },
        "metrics": [
          {
            "label": "Hashe do łamania",
            "value": "0"
          },
          {
            "label": "Możliwe logowania",
            "value": "0"
          }
        ],
        "flows": [
          "klucze publiczne"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana otwiera idealną kopię swojego banku pod bank-examp1e.com i stuka „Zaloguj się kluczem passkey”. Dlaczego napastnik nie dostanie się na jej konto?",
        "options": [
          "Face ID zauważa, że strona jest fałszywa",
          "Wyzwanie jest zaszyfrowane, więc kopia go nie przeczyta",
          "Przeglądarka podaje fałszywy origin, więc passkey banku nie zostaje użyty",
          "Kopia nie może wczytać certyfikatu banku"
        ],
        "why": "Passkey jest związany ze stroną, która go zarejestrowała, a origin podaje przeglądarka, nie strona. Podpis dla jednego originu jest bezużyteczny na innym."
      },
      {
        "q": "Sklepowi, który używa tylko passkeys, kradną tabelę użytkowników. Co dostaje złodziej?",
        "options": [
          "Klucze publiczne i ID poświadczeń, którymi nie da się zalogować",
          "Hashe haseł, które GPU złamie offline",
          "Klucze prywatne, zaszyfrowane PIN-em każdego użytkownika",
          "Dane Face ID, które działają na innych telefonach"
        ],
        "why": "Serwer przechowuje tylko klucze publiczne. Logowanie wymaga klucza prywatnego, który nigdy nie opuścił urządzeń użytkowników."
      }
    ]
  },
  "oauth-pkce": {
    "title": "OAuth: klucz, a nie twoje hasło",
    "summary": "Aplikacja do drukowania zdjęć dostaje ograniczony, krótko żyjący token do czytania zdjęć Any, nigdy nie widząc jej hasła, a PKCE czyni skradziony jednorazowy kod bezwartościowym.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "w przeglądarce"
      },
      "as": {
        "label": "photos.example",
        "sub": "logowanie + zgoda",
        "tag": "authorization server"
      },
      "app": {
        "label": "prints.example",
        "sub": "chce zdjęć Any",
        "tag": "klient"
      },
      "api": {
        "label": "API zdjęć",
        "sub": "2 400 zdjęć Any",
        "tag": "resource server"
      },
      "mal": {
        "label": "Mallory",
        "sub": "fałszywa aplikacja",
        "tag": "napastnik"
      },
      "ver": {
        "label": "code_verifier",
        "sub": "64 losowe znaki",
        "tag": "trzyma aplikacja"
      }
    },
    "edges": {
      "p-a": "przekierowanie",
      "a-s": "autoryzować?",
      "s-a": "przekierowanie",
      "a-p": "kod",
      "p-s": "kod",
      "s-p": "token",
      "p-r": "Bearer token",
      "r-p": "zdjęcia",
      "a-m": "skradziony kod",
      "m-s": "wymień"
    },
    "steps": [
      {
        "title": "Nie oddawaj hasła",
        "text": [
          "prints.example chce wydrukować zdjęcia Any z photos.example. Wpisanie hasła do zdjęć w aplikacji drukującej dałoby jej pełny dostęp na zawsze.",
          "Z OAuth aplikacja, zwana <b>klientem</b>, odsyła zamiast tego przeglądarkę Any do serwera autoryzacji photos.example."
        ],
        "metrics": [
          {
            "label": "Hasło widziane przez app",
            "value": "nigdy"
          }
        ],
        "callout": "client_id=prints · scope=photos.read"
      },
      {
        "title": "Ana loguje się i zatwierdza scope",
        "text": [
          "Ana loguje się na własnej stronie photos.example, więc aplikacja drukująca nic nie widzi. Potem zatwierdza <b>scope</b>: <code>photos.read</code>.",
          "Tylko tyle dostanie aplikacja: czytać zdjęcia, nie usuwać ich, nie zmieniać konta."
        ],
        "subs": {
          "as": "Ana zatwierdziła photos.read"
        },
        "metrics": [
          {
            "label": "Scope",
            "value": "photos.read"
          }
        ],
        "flows": [
          "Zezwól"
        ],
        "callout": "prints.example chce widzieć twoje zdjęcia. [Zezwól]"
      },
      {
        "title": "Powrót z kodem jednorazowym",
        "text": [
          "photos.example przekierowuje przeglądarkę z powrotem na prints.example z <b>kodem autoryzacji</b> w URL.",
          "Kod to jeszcze nie dostęp. Działa raz i wygasa w kilka minut, bo URL-e lądują w historii i logach."
        ],
        "metrics": [
          {
            "label": "Użycia kodu",
            "value": "1"
          },
          {
            "label": "Życie kodu",
            "value": "≤ 10 min"
          }
        ],
        "callout": "prints.example/cb?code=Q7xK…"
      },
      {
        "title": "Wymień kod na access token",
        "text": [
          "Aplikacja wysyła kod wprost do serwera autoryzacji przez TLS i dostaje <b>access token</b>: ważny 3600 s, tylko dla <code>photos.read</code>.",
          "Z tym tokenem woła API zdjęć, czyli resource server. Ana może go w każdej chwili unieważnić bez zmiany hasła."
        ],
        "takeaway": "Access token to ograniczony, wygasający klucz, a nie hasło użytkownika.",
        "subs": {
          "app": "może czytać zdjęcia, 1 h"
        },
        "labels": {
          "s-p": "access token"
        },
        "metrics": [
          {
            "label": "Token wygasa",
            "value": "3600 s"
          },
          {
            "label": "Może usuwać zdjęcia",
            "value": "nie"
          }
        ]
      },
      {
        "title": "Pułapka: Mallory łapie kod",
        "text": [
          "Na telefonie aplikacja drukująca nie ukryje client secret: każdy może ją rozpakować. Fałszywa aplikacja Mallory rejestruje ten sam callback i dostaje przekierowanie.",
          "Przez <b>przechwycenie kodu</b> wymienia go pierwsza i odchodzi z tokenem."
        ],
        "subs": {
          "as": "kod wygląda poprawnie"
        },
        "metrics": [
          {
            "label": "Tokeny Mallory",
            "value": "1"
          }
        ]
      },
      {
        "title": "PKCE: najpierw zobowiąż się do sekretu",
        "text": [
          "Poprawka: przed przekierowaniem aplikacja robi losowy <b>code_verifier</b> i go zachowuje. Wysyła tylko <code>code_challenge = BASE64URL(SHA-256(verifier))</code>, metoda S256.",
          "Challenge jedzie razem z żądaniem; serwer zapisuje go obok kodu."
        ],
        "subs": {
          "as": "zapisuje challenge"
        },
        "labels": {
          "p-a": "+ code_challenge",
          "a-s": "+ code_challenge"
        },
        "metrics": [
          {
            "label": "Verifier wysłany",
            "value": "jeszcze nie"
          }
        ],
        "callout": "zapisane: challenge E9Mel… (S256)"
      },
      {
        "title": "Wymienić może tylko prawdziwa aplikacja",
        "text": [
          "Przy wymianie aplikacja wysyła kod plus verifier. Serwer hashuje verifier i porównuje z zapisanym challenge: zgodne, token wydany.",
          "Mallory ma kod, ale nie verifier, a SHA-256 nie da się odwrócić: <b>invalid_grant</b>."
        ],
        "takeaway": "PKCE: verifier ma ten, kto zaczął przepływ, więc skradziony kod jest bezużyteczny.",
        "subs": {
          "as": "hash pasuje do challenge"
        },
        "labels": {
          "m-s": "tylko kod",
          "p-s": "kod + verifier"
        },
        "metrics": [
          {
            "label": "Tokeny Mallory",
            "value": "0"
          },
          {
            "label": "Metoda",
            "value": "S256"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Pozwalasz aplikacji na telewizorze czytać zdjęcia (scope photos.read). Miesiące później jej access token wycieka. Co może zrobić złodziej?",
        "options": [
          "Czytać twoje zdjęcia, dopóki token nie wygaśnie lub go nie unieważnisz",
          "Zalogować się do photos.example twoim hasłem",
          "Usunąć twoje zdjęcia, bo token jest związany z twoim kontem",
          "Nic, bo tokeny są szyfrowane dla tego jednego telewizora"
        ],
        "why": "Access token niesie tylko zatwierdzony scope i datę wygaśnięcia. Hasło nigdy nie opuściło photos.example, a bearer token może użyć każdy, kto go ma, więc krótki czas życia ma znaczenie."
      },
      {
        "q": "Aplikacja na telefon używa PKCE z S256. Złośliwa aplikacja przechwytuje przekierowanie i dostaje kod autoryzacji. Dlaczego nie dostanie tokenu?",
        "options": [
          "Kod jest zaszyfrowany kluczem publicznym prawdziwej aplikacji",
          "Nie może wysłać verifiera, którego SHA-256 pasuje do challenge",
          "Kod wygasa, zanim druga aplikacja zdąży go użyć",
          "Serwer przyjmuje kody tylko z tego samego adresu IP"
        ],
        "why": "Serwer zapisał challenge, czyli hash verifiera. Wymiana kodu wymaga samego verifiera, który miała tylko aplikacja, która zaczęła przepływ."
      }
    ]
  },
  "oidc-id-token": {
    "title": "OpenID Connect: ID token",
    "summary": "Ana używa „Zaloguj przez accounts.example” na shop.example: sklep dostaje podpisany JWT mówiący, kim ona jest, i ufa mu dopiero po sprawdzeniu podpisu i claimów.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "w przeglądarce"
      },
      "prov": {
        "label": "accounts.example",
        "sub": "podpisuje ID tokeny",
        "tag": "OpenID provider"
      },
      "jwks": {
        "label": "JWKS",
        "sub": "klucze publiczne, po kid"
      },
      "shop": {
        "label": "shop.example",
        "sub": "kto to jest?",
        "tag": "klient"
      },
      "mal": {
        "label": "Mallory",
        "sub": "fałszuje token",
        "tag": "napastnik"
      },
      "hdr": {
        "label": "Nagłówek",
        "sub": "eyJhbGci…"
      },
      "pay": {
        "label": "Payload",
        "sub": "eyJpc3Mi…"
      },
      "sig": {
        "label": "Podpis",
        "sub": "SflKxw…"
      }
    },
    "edges": {
      "s-a": "przekierowanie",
      "a-p": "logowanie",
      "p-s": "id_token",
      "j-s": "klucze publiczne",
      "j-g": "weryfikuj",
      "m-s": "fałszywka"
    },
    "groups": {
      "jwt": "ID token = nagłówek . payload . podpis"
    },
    "steps": [
      {
        "title": "OAuth mówi co, a nie kto",
        "text": [
          "Ana klika „Zaloguj przez accounts.example” na shop.example. Zwykły OAuth dałby sklepowi token do jakiegoś API, a nie wiarygodną odpowiedź na pytanie „kto to jest?”.",
          "<b>OpenID Connect</b> (OIDC) dodaje tę odpowiedź: sklep prosi o scope <code>openid</code>."
        ],
        "metrics": [
          {
            "label": "Hasło widziane przez sklep",
            "value": "nigdy"
          }
        ],
        "callout": "scope=openid email · nonce=n-0S6…"
      },
      {
        "title": "Wraca ID token",
        "text": [
          "Ana loguje się na accounts.example. Po tej samej wymianie kodu co w OAuth sklep dostaje access token plus <b>ID token</b>.",
          "To oświadczenie dostawcy: kto właśnie się zalogował, kiedy i do której aplikacji."
        ],
        "metrics": [
          {
            "label": "Otrzymane tokeny",
            "value": "2"
          }
        ]
      },
      {
        "title": "JWT: trzy części i dwie kropki",
        "text": [
          "ID token to <b>JWT</b>: header.payload.signature, każda część zakodowana base64url. Nagłówek podaje algorytm, RS256, i ID klucza.",
          "Zakodowane to nie zaszyfrowane: każdy, kto ma token, może zdekodować i przeczytać payload. Nigdy nie wkładaj tam sekretów."
        ],
        "subs": {
          "hdr": "alg RS256 · kid k1"
        },
        "metrics": [
          {
            "label": "Części",
            "value": "3"
          },
          {
            "label": "Payload zaszyfrowany",
            "value": "nie"
          }
        ],
        "callout": "dekoduj base64url → zwykły JSON"
      },
      {
        "title": "Claimy: kto, od kogo, dla kogo",
        "text": [
          "Payload zawiera <b>claimy</b>. iss: kto go wystawił. sub: stały ID Any u tego dostawcy (używaj go, nie maila). aud: aplikacja, dla której go zrobiono.",
          "exp: kiedy wygasa. nonce: losowa wartość, którą sklep wysłał na początku."
        ],
        "subs": {
          "pay": "iss · sub · aud · exp · nonce"
        },
        "metrics": [
          {
            "label": "exp",
            "value": "teraz + 3600 s"
          }
        ],
        "callout": "iss accounts.example · sub 24400320 · aud shop-123"
      },
      {
        "title": "Zweryfikuj podpis przez JWKS",
        "text": [
          "Sklep pobiera klucze publiczne dostawcy, <b>JWKS</b>, wybiera ten z kid k1 i weryfikuje podpis RS256, jak w kroku 10.",
          "Używa algorytmu, którego się spodziewa, a nie tego, który podaje nagłówek. Poprawny: accounts.example zrobił dokładnie ten token."
        ],
        "subs": {
          "sig": "RS256 · poprawny"
        },
        "metrics": [
          {
            "label": "Podpis",
            "value": "poprawny"
          },
          {
            "label": "Klucz",
            "value": "kid k1"
          }
        ]
      },
      {
        "title": "Potem sprawdź claimy",
        "text": [
          "Poprawny podpis dowodzi tylko, kto go napisał. Sklep sprawdza też: iss to accounts.example, aud to jego własny client ID, exp jest w przyszłości.",
          "A nonce zgadza się z wysłanym, więc starego tokenu nie da się <b>odtworzyć ponownie</b>. Wszystko przechodzi: Ana jest zalogowana."
        ],
        "takeaway": "Ufaj ID tokenowi dopiero, gdy podpis oraz iss, aud, exp i nonce się zgadzają.",
        "subs": {
          "shop": "Ana = sub 24400320"
        },
        "metrics": [
          {
            "label": "iss · aud · exp · nonce",
            "value": "4 / 4"
          }
        ]
      },
      {
        "title": "Klasyczne błędy",
        "text": [
          "Mallory wysyła token z <b>alg: none</b> i pustym podpisem. Sklep, który ufa nagłówkowi albo tylko dekoduje, wpuściłby ją jako kogokolwiek. Ten oczekuje RS256 i go odrzuca.",
          "Nigdy też nie traktuj access tokenu jako dowodu, kto się zalogował, ani nie pomijaj sprawdzenia aud."
        ],
        "takeaway": "Dekodowanie to nie weryfikacja: najpierw sprawdź podpis, algorytmem, którego oczekujesz.",
        "subs": {
          "shop": "odrzucony: bez podpisu"
        },
        "metrics": [
          {
            "label": "Fałszywe logowania",
            "value": "0"
          }
        ],
        "callout": "{\"alg\":\"none\"} . {\"sub\":\"24400320\"} . (pusty)"
      }
    ],
    "quiz": [
      {
        "q": "quiz.example też używa „Zaloguj przez accounts.example”. Jego właściciel odtwarza poprawnie podpisany ID token Any na shop.example. Które sprawdzenie to zatrzymuje?",
        "options": [
          "Sprawdzenie podpisu, bo token skopiowano",
          "Sprawdzenie aud: token wskazuje client ID quiz.example",
          "Sprawdzenie exp, bo skopiowany token zawsze jest wygasły",
          "Żadne: poprawnie podpisany token trzeba przyjąć"
        ],
        "why": "Podpis jest prawdziwy, a token może być nadal świeży. aud mówi, dla której aplikacji wydano token; token dla innej aplikacji trzeba odrzucić."
      },
      {
        "q": "Programista dekoduje ID token z base64url i ufa sub, dopóki exp jest w przyszłości. Co jest nie tak?",
        "options": [
          "sub zmienia się przy każdym logowaniu, więc nie identyfikuje Any",
          "exp może sprawdzać tylko dostawca, nigdy sama aplikacja",
          "Taki payload może napisać każdy; bez weryfikacji niczego nie dowodzi",
          "base64url nie przenosi bezpiecznie JSON, więc claimy giną"
        ],
        "why": "Dekodowanie nie wymaga klucza, więc każdy zbuduje payload z dowolnym sub i exp. Dopiero podpis, sprawdzony kluczem publicznym dostawcy, pokazuje, że naprawdę pochodzi od dostawcy."
      }
    ]
  },
  "video-drm": {
    "title": "DRM wideo: Widevine i szyfrowane media",
    "summary": "Ana ogląda film ze stream.example: jeden plik zaszyfrowany AES dla wszystkich i licencja, która przekazuje klucz CDM jej urządzenia, nigdy stronie WWW.",
    "nodes": {
      "pack": {
        "label": "Packager",
        "sub": "szyfruje raz",
        "tag": "stream.example"
      },
      "cdn": {
        "label": "CDN",
        "sub": "film.mp4, zaszyfrowany"
      },
      "player": {
        "label": "Odtwarzacz Any",
        "sub": "web app w przeglądarce",
        "tag": "JavaScript"
      },
      "lic": {
        "label": "Serwer licencji",
        "sub": "ma klucz treści",
        "tag": "stream.example"
      },
      "cdm": {
        "label": "Widevine CDM",
        "sub": "zamknięty moduł",
        "tag": "w przeglądarce / OS"
      },
      "disp": {
        "label": "Ekran",
        "sub": "Ana ogląda"
      },
      "mal": {
        "label": "Mallory",
        "sub": "chce kopii",
        "tag": "napastnik"
      }
    },
    "edges": {
      "p-c": "szyfrogram",
      "p-l": "klucz",
      "c-pl": "segmenty",
      "m-d": "klatki",
      "d-x": "kamera",
      "m-x": "klucz?"
    },
    "steps": [
      {
        "title": "Jeden plik, zaszyfrowany raz",
        "text": [
          "stream.example szyfruje film raz przez AES-128 z losowym kluczem treści, używając <b>Common Encryption</b> (CENC, ISO/IEC 23001-7): schemat <code>cenc</code> to AES-CTR, <code>cbcs</code> to AES-CBC na wzorze bloków.",
          "Wszyscy pobierają z CDN te same bajty. Plik podaje ID klucza, nigdy sam klucz."
        ],
        "metrics": [
          {
            "label": "Klucz treści",
            "value": "128 bitów"
          },
          {
            "label": "Zaszyfrowane kopie",
            "value": "1"
          }
        ],
        "callout": "schemat cenc · KID 3f2a…9c (16 B)"
      },
      {
        "title": "Play trafia na zamknięty plik",
        "text": [
          "Ana wciska play. Odtwarzacz pobiera 4-sekundowe segmenty i widzi, że są zaszyfrowane pod KID 3f2a…9c.",
          "Przez <b>Encrypted Media Extensions</b> (EME) przeglądarki, API W3C, strona przekazuje to ID klucza do CDM. Sama strona niczego nie odszyfrowuje."
        ],
        "metrics": [
          {
            "label": "Segment",
            "value": "4 s"
          }
        ],
        "flows": [
          null,
          "KID"
        ]
      },
      {
        "title": "CDM prosi o licencję",
        "text": [
          "<b>CDM</b> (Content Decryption Module), tu Widevine, to zamknięty moduł dostarczany z przeglądarką lub systemem. Buduje żądanie licencji dla tego ID klucza.",
          "Aplikacja tylko przekazuje ten nieprzejrzysty blob do serwera licencji; nie może go przeczytać ani zmienić."
        ],
        "metrics": [
          {
            "label": "Żądanie czytelne dla app",
            "value": "nie"
          }
        ],
        "flows": [
          "żądanie",
          "żądanie"
        ]
      },
      {
        "title": "Licencja opakowana dla tego urządzenia",
        "text": [
          "Serwer sprawdza subskrypcję Any, a potem zwraca <b>licencję</b>: klucz treści zaszyfrowany tak, by odpakować go mógł tylko jej CDM, plus zasady, np. datę wygaśnięcia.",
          "Aplikacja przekazuje ją przez <code>session.update()</code>. Miała licencję, ale nigdy użytecznego klucza."
        ],
        "takeaway": "Szyfruj raz dla wszystkich; każdemu urządzeniu wysyłaj tylko licencję, którą otworzy wyłącznie ono.",
        "subs": {
          "lic": "subskrypcja aktywna",
          "cdm": "ma klucz treści"
        },
        "metrics": [
          {
            "label": "Klucz widziany przez app",
            "value": "brak"
          }
        ],
        "flows": [
          "licencja",
          "licencja"
        ]
      },
      {
        "title": "L1: odszyfrowanie i dekodowanie w sprzęcie",
        "text": [
          "Na urządzeniu Widevine <b>L1</b> odszyfrowanie i dekodowanie dzieją się w zaufanym środowisku wykonawczym (TEE), a klatki idą prosto na ekran.",
          "Klucz i zdekodowane klatki nigdy nie trafiają do aplikacji ani zwykłego systemu. Tu serwisy streamują nawet w 4K."
        ],
        "subs": {
          "cdm": "L1 · wewnątrz TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Poziom ochrony",
            "value": "L1"
          },
          {
            "label": "Maks. jakość",
            "value": "4K"
          }
        ]
      },
      {
        "title": "L3: tylko programowo, niższy sufit",
        "text": [
          "Bez tego sprzętu, jak w wielu przeglądarkach na komputery, CDM działa jako <b>L3</b>: program w zwykłej pamięci, chroniony głównie zaciemnianiem kodu.",
          "Jego klucz łatwiej wydobyć, więc serwisy często ograniczają L3 do 480p–720p."
        ],
        "subs": {
          "cdm": "L3 · programowo",
          "disp": "720p"
        },
        "metrics": [
          {
            "label": "Poziom ochrony",
            "value": "L3"
          },
          {
            "label": "Maks. jakość",
            "value": "720p"
          }
        ]
      },
      {
        "title": "Uczciwe zakończenie: DRM podnosi koszt",
        "text": [
          "Mallory nadal może skierować kamerę na ekran, a klucze L3 już wcześniej wydobywano. DRM nie czyni kopiowania niemożliwym.",
          "<b>Podnosi koszt</b>: żadnego kopiuj-wklej pliku, klucze na urządzenie, a najlepsza jakość tylko na urządzeniach chronionych sprzętowo."
        ],
        "takeaway": "DRM = AES + dostarczenie klucza zaufanemu kodowi; spowalnia kopiowanie, ale go nie zatrzymuje.",
        "subs": {
          "cdm": "L1 · wewnątrz TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Kopiowanie",
            "value": "trudniejsze, nie niemożliwe"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Serwis ma 2 miliony subskrybentów. Ile zaszyfrowanych kopii jednego filmu przechowuje z CENC?",
        "options": [
          "Po jednej na subskrybenta, każda pod własnym kluczem",
          "Po jednej na typ urządzenia: TV, telefon i przeglądarka",
          "Jedną, wspólną dla wszystkich; każde urządzenie dostaje własną licencję",
          "Żadnej: CDN szyfruje każdy strumień w locie"
        ],
        "why": "Common Encryption szyfruje plik raz pod kluczem treści. Kontrola na użytkownika i urządzenie siedzi w licencji, która opakowuje ten klucz dla jednego CDM."
      },
      {
        "q": "Strona streamingowa używa EME z Widevine. Gdzie istnieje odszyfrowane wideo na urządzeniu L1?",
        "options": [
          "W JavaScripcie strony, który przekazuje klatki do elementu video",
          "Wewnątrz zaufanego środowiska, w drodze na ekran",
          "Na serwerze licencji, który streamuje odszyfrowane klatki",
          "W cache przeglądarki, odszyfrowane po pierwszym obejrzeniu"
        ],
        "why": "Aplikacja tylko przekazuje nieprzejrzyste żądania i licencje. Na L1 CDM odszyfrowuje i dekoduje wewnątrz TEE, więc ani klucz, ani klatki nie trafiają do strony ani systemu."
      }
    ]
  }
});
