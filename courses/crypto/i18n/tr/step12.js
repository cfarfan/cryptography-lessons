// Türkçe: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "passkeys": {
    "title": "Passkey'ler: imzayla oturum aç",
    "summary": "Ana telefonuyla bank.example'a giriş yapar: siteye özel bir anahtar çifti, origin'e bağlı taze bir challenge'ı imzalar; böylece phishing'le çalınacak ya da sızacak bir parola yoktur.",
    "nodes": {
      "phone": {
        "label": "Ana'nın telefonu",
        "sub": "her site için bir anahtar",
        "tag": "authenticator"
      },
      "priv": {
        "label": "Özel anahtar",
        "sub": "güvenli donanım",
        "tag": "bank.example"
      },
      "bio": {
        "label": "Face ID",
        "sub": "telefonda kontrol edilir"
      },
      "browser": {
        "label": "Tarayıcı",
        "sub": "gerçek origin'i görür"
      },
      "server": {
        "label": "bank.example",
        "sub": "imzaları doğrular",
        "tag": "relying party"
      },
      "db": {
        "label": "Kullanıcı veritabanı",
        "sub": "açık anahtar + credential ID"
      },
      "mal": {
        "label": "bank-example.co",
        "sub": "Mallory'nin taklidi",
        "tag": "saldırgan"
      },
      "atk": {
        "label": "Saldırgan",
        "sub": "sızan DB onda",
        "tag": "saldırgan"
      }
    },
    "edges": {
      "s-d": "sakla",
      "bio-p": "kilidi aç",
      "m-b": "giriş?"
    },
    "steps": [
      {
        "title": "Kayıt: bu site için yeni bir anahtar çifti",
        "text": [
          "Ana bank.example'a bir passkey ekler. Telefonu, yani <b>authenticator</b>, yalnızca bu site için yepyeni bir anahtar çifti üretir.",
          "Özel anahtar telefonun güvenli donanımında kalır. Banka, yani relying party, yalnızca açık anahtarı ve bir credential ID saklar."
        ],
        "metrics": [
          {
            "label": "Açık anahtar (P-256)",
            "value": "65 B"
          },
          {
            "label": "Saklanan parola",
            "value": "0"
          }
        ],
        "flows": [
          "açık anahtar",
          "açık anahtar",
          null
        ]
      },
      {
        "title": "Giriş taze bir challenge ile başlar",
        "text": [
          "Ertesi sabah Ana giriş yapar. Sunucu bir <b>challenge</b> gönderir: yalnızca bu giriş için üretilmiş 32 rastgele bayt.",
          "Ona ne cevap verilirse sonra yeniden kullanılamaz, çünkü bir sonraki giriş farklı bir challenge alır."
        ],
        "metrics": [
          {
            "label": "Challenge",
            "value": "32 B"
          },
          {
            "label": "Kullanım",
            "value": "bir kez"
          }
        ],
        "flows": [
          "challenge",
          "challenge"
        ],
        "callout": "challenge: 7f3c 09e1 … a91e (32 B)"
      },
      {
        "title": "Face ID anahtarın kilidini telefonda açar",
        "text": [
          "Telefon Ana'dan ona bakmasını ister. Bu <b>kullanıcı doğrulaması</b> (Face ID, parmak izi ya da cihaz PIN'i) özel anahtarın kilidini yerel olarak açar.",
          "Yüz taraması telefondan hiç çıkmaz. Banka yalnızca doğrulamanın yapıldığını öğrenir, Ana'nın yüzünün neye benzediğini değil."
        ],
        "metrics": [
          {
            "label": "Bankaya giden biyometri",
            "value": "yok"
          }
        ]
      },
      {
        "title": "Challenge'ı ve origin'i imzala",
        "text": [
          "Tarayıcı gerçekten yüklediği <b>origin</b>'i ekler: https://bank.example. Telefon challenge'ı bununla birlikte imzalar, genellikle ES256 (ECDSA P-256) ile; Ed25519'a da izin verilir.",
          "Sunucu imzayı saklanan açık anahtarla kontrol eder. Doğrulanır: Ana içeride."
        ],
        "takeaway": "Giriş yapmak = sitenin origin'ine bağlı taze bir challenge'ı imzalamak.",
        "subs": {
          "server": "Ana giriş yaptı"
        },
        "labels": {
          "s-d": "anahtarı bul"
        },
        "metrics": [
          {
            "label": "İmza (ES256)",
            "value": "≈ 70 B"
          },
          {
            "label": "Giriş",
            "value": "OK"
          }
        ],
        "flows": [
          "imza",
          "imza"
        ],
        "callout": "imzalar: challenge + origin bank.example"
      },
      {
        "title": "Phishing: yazacak bir şey yok, çalınacak bir şey yok",
        "text": [
          "Mallory, Ana'yı kusursuz bir kopya olan bank-example.co'ya yollar. Tarayıcı bu gerçek origin'i bildirir ve telefonda onun için passkey yoktur, yani hiçbiri önerilmez.",
          "Aktarılmış bir imza bile yanlış origin'i adlandırırdı, banka da onu reddederdi. Passkey'ler <b>phishing'e dayanıklıdır</b>."
        ],
        "subs": {
          "phone": "bu site için anahtar yok"
        },
        "metrics": [
          {
            "label": "bank-example.co anahtarı",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "origin: bank-example.co"
        ]
      },
      {
        "title": "Bir sızıntı işe yarar hiçbir şey vermez",
        "text": [
          "Aylar sonra bankanın tablosu sızar. Saldırgan açık anahtarları ve credential ID'leri alır: kırılacak <b>parola hash'i</b> yok, giriş yapacak bir şey yok.",
          "Senkronize passkey'ler (platformun anahtar zincirinde) aynı özel anahtarların uçtan uca şifreli kopyalarıdır; banka onları hiç görmez."
        ],
        "takeaway": "Bir passkey paylaşılan bir sırrın yerine siteye özel bir anahtar çifti koyar: sunucuda çalınmaya değer hiçbir şey yoktur.",
        "subs": {
          "phone": "her site için bir anahtar"
        },
        "metrics": [
          {
            "label": "Kırılacak hash",
            "value": "0"
          },
          {
            "label": "Olası giriş",
            "value": "0"
          }
        ],
        "flows": [
          "açık anahtarlar"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana bankasının kusursuz bir kopyasını bank-examp1e.com'da açıyor ve \"Passkey ile giriş yap\"a dokunuyor. Saldırgan neden hesabına giremez?",
        "options": [
          "Face ID sayfanın sahte olduğunu fark eder",
          "Challenge şifrelidir, kopya onu okuyamaz",
          "Tarayıcı sahte origin'i bildirir, bu yüzden banka passkey'i kullanılmaz",
          "Kopya bankanın sertifikasını yükleyemez"
        ],
        "why": "Bir passkey onu kaydeden siteye bağlıdır ve origin'i sayfa değil tarayıcı bildirir. Bir origin için atılmış imza başka birinde işe yaramaz."
      },
      {
        "q": "Yalnızca passkey kullanan bir mağazanın kullanıcı tablosu çalınıyor. Hırsız ne elde eder?",
        "options": [
          "Giriş yapamayan açık anahtarlar ve credential ID'ler",
          "Bir GPU'nun çevrimdışı kırabileceği parola hash'leri",
          "Her kullanıcının PIN'iyle şifrelenmiş özel anahtarlar",
          "Başka telefonlarda çalışan Face ID verileri"
        ],
        "why": "Sunucu yalnızca açık anahtarları saklar. Giriş yapmak, kullanıcıların cihazlarından hiç çıkmamış özel anahtarı gerektirir."
      }
    ]
  },
  "oauth-pkce": {
    "title": "OAuth: parolan değil, bir anahtar",
    "summary": "Bir fotoğraf baskı uygulaması, Ana'nın parolasını hiç görmeden fotoğraflarını okumak için sınırlı, kısa ömürlü bir token alır; PKCE de çalınan tek kullanımlık bir kodu değersiz kılar.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "tarayıcısında"
      },
      "as": {
        "label": "photos.example",
        "sub": "giriş + onay",
        "tag": "authorization server"
      },
      "app": {
        "label": "prints.example",
        "sub": "Ana'nın fotoğraflarını ister",
        "tag": "client"
      },
      "api": {
        "label": "Photos API",
        "sub": "Ana'nın 2.400 fotoğrafı",
        "tag": "resource server"
      },
      "mal": {
        "label": "Mallory",
        "sub": "telefonda sahte uygulama",
        "tag": "saldırgan"
      },
      "ver": {
        "label": "code_verifier",
        "sub": "64 rastgele karakter",
        "tag": "uygulamada kalır"
      }
    },
    "edges": {
      "p-a": "yönlendir",
      "a-s": "yetki?",
      "s-a": "yönlendir",
      "a-p": "kod",
      "p-s": "kod",
      "s-p": "token",
      "p-r": "Bearer token",
      "r-p": "fotoğraflar",
      "a-m": "çalınan kod",
      "m-s": "kullan"
    },
    "steps": [
      {
        "title": "Parolanı verme",
        "text": [
          "prints.example, Ana'nın photos.example'daki fotoğraflarını basmak istiyor. Fotoğraf parolasını baskı uygulamasına yazmak ona sonsuza dek tam erişim verirdi.",
          "OAuth ile, <b>client</b> denen uygulama bunun yerine Ana'nın tarayıcısını photos.example'ın authorization server'ına gönderir."
        ],
        "metrics": [
          {
            "label": "Uygulamanın gördüğü parola",
            "value": "asla"
          }
        ],
        "callout": "client_id=prints · scope=photos.read"
      },
      {
        "title": "Ana giriş yapar ve bir scope'u onaylar",
        "text": [
          "Ana photos.example'ın kendi sayfasında giriş yapar, yani baskı uygulaması hiçbir şey görmez. Sonra bir <b>scope</b>'u onaylar: <code>photos.read</code>.",
          "Uygulamanın alacağı tek şey bu: fotoğraflarını okumak; silmek değil, hesabını değiştirmek değil."
        ],
        "subs": {
          "as": "Ana photos.read'i onayladı"
        },
        "metrics": [
          {
            "label": "Scope",
            "value": "photos.read"
          }
        ],
        "flows": [
          "İzin ver"
        ],
        "callout": "prints.example fotoğraflarını görmek istiyor. [İzin ver]"
      },
      {
        "title": "Tek kullanımlık bir kodla geri dön",
        "text": [
          "photos.example tarayıcıyı URL'de bir <b>authorization code</b> ile prints.example'a geri yönlendirir.",
          "Kod henüz erişim değildir. Bir kez çalışır ve dakikalar içinde süresi dolar, çünkü URL'ler geçmişe ve loglara düşer."
        ],
        "metrics": [
          {
            "label": "Kod kullanımı",
            "value": "1"
          },
          {
            "label": "Kod ömrü",
            "value": "≤ 10 dk"
          }
        ],
        "callout": "prints.example/cb?code=Q7xK…"
      },
      {
        "title": "Kodu bir access token ile değiştir",
        "text": [
          "Uygulama kodu TLS üzerinden doğrudan authorization server'a gönderir ve bir <b>access token</b> alır: 3.600 s geçerli, yalnızca <code>photos.read</code> için.",
          "Bu token'la resource server olan Photos API'yi çağırır. Ana onu parolasını değiştirmeden istediği an iptal edebilir."
        ],
        "takeaway": "Access token, kullanıcının parolası değil, sınırlı ve süresi dolan bir anahtardır.",
        "subs": {
          "app": "fotoğrafları okur, 1 sa"
        },
        "labels": {
          "s-p": "access token"
        },
        "metrics": [
          {
            "label": "Token süresi",
            "value": "3.600 s"
          },
          {
            "label": "Fotoğraf silebilir",
            "value": "hayır"
          }
        ]
      },
      {
        "title": "Tuzak: Mallory kodu kapar",
        "text": [
          "Telefonda baskı uygulaması bir client secret'ı gizleyemez: herkes onu açıp içine bakabilir. Mallory'nin sahte uygulaması aynı callback'i kaydeder ve yönlendirmeyi alır.",
          "<b>Code interception</b> ile kodu önce o kullanır ve bir token'la çekip gider."
        ],
        "subs": {
          "as": "kod geçerli görünüyor"
        },
        "metrics": [
          {
            "label": "Mallory'nin token'ı",
            "value": "1"
          }
        ]
      },
      {
        "title": "PKCE: önce bir sırra bağlan",
        "text": [
          "Çözüm: yönlendirmeden önce uygulama rastgele bir <b>code_verifier</b> üretir ve saklar. Yalnızca <code>code_challenge = BASE64URL(SHA-256(verifier))</code> gönderir, yöntem S256.",
          "Challenge istekle birlikte gider; sunucu onu kodun yanında saklar."
        ],
        "subs": {
          "as": "challenge'ı saklar"
        },
        "labels": {
          "p-a": "+ code_challenge",
          "a-s": "+ code_challenge"
        },
        "metrics": [
          {
            "label": "Verifier gönderildi",
            "value": "henüz değil"
          }
        ],
        "callout": "saklandı: challenge E9Mel… (S256)"
      },
      {
        "title": "Yalnızca gerçek uygulama kullanabilir",
        "text": [
          "Değişimde uygulama kodu ve verifier'ı gönderir. Sunucu verifier'ın hash'ini alır ve saklanan challenge ile karşılaştırır: eşleşti, token verildi.",
          "Mallory'de kod var ama verifier yok, SHA-256 da geriye çalıştırılamaz: <b>invalid_grant</b>."
        ],
        "takeaway": "PKCE: akışı kim başlattıysa verifier ondadır, bu yüzden çalınan bir kod işe yaramaz.",
        "subs": {
          "as": "hash challenge ile eşleşir"
        },
        "labels": {
          "m-s": "yalnızca kod",
          "p-s": "kod + verifier"
        },
        "metrics": [
          {
            "label": "Mallory'nin token'ı",
            "value": "0"
          },
          {
            "label": "Yöntem",
            "value": "S256"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir TV uygulamasının fotoğraflarını okumasına izin veriyorsun (scope photos.read). Aylar sonra access token'ı sızıyor. Hırsız ne yapabilir?",
        "options": [
          "Token'ın süresi dolana ya da sen iptal edene kadar fotoğraflarını okuyabilir",
          "photos.example'a parolanla giriş yapabilir",
          "Token hesabına bağlı olduğu için fotoğraflarını silebilir",
          "Hiçbir şey, çünkü token'lar o tek TV için şifrelidir"
        ],
        "why": "Access token yalnızca onayladığın scope'u ve bir son kullanma süresini taşır. Parola photos.example'dan hiç çıkmadı ve bearer token'ı elinde tutan herkes onu kullanabilir; bu yüzden kısa ömür önemlidir."
      },
      {
        "q": "Bir telefon uygulaması S256 ile PKCE kullanıyor. Kötü amaçlı bir uygulama yönlendirmeyi yakalayıp authorization code'u alıyor. Neden token alamaz?",
        "options": [
          "Kod gerçek uygulamanın açık anahtarıyla şifrelidir",
          "SHA-256'sı challenge ile eşleşen verifier'ı gönderemez",
          "Kodun süresi ikinci bir uygulama kullanmadan dolar",
          "Sunucu yalnızca aynı IP adresinden gelen kodları kabul eder"
        ],
        "why": "Sunucu challenge'ı, yani verifier'ın bir hash'ini sakladı. Kodu kullanmak verifier'ın kendisini gerektirir; o da yalnızca akışı başlatan uygulamada oldu."
      }
    ]
  },
  "oidc-id-token": {
    "title": "OpenID Connect: ID token",
    "summary": "Ana shop.example'da \"accounts.example ile giriş yap\"ı kullanır: mağaza kim olduğunu söyleyen imzalı bir JWT alır ve ona ancak imzayı ve claim'leri kontrol ettikten sonra güvenir.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "tarayıcısında"
      },
      "prov": {
        "label": "accounts.example",
        "sub": "ID token'ları imzalar",
        "tag": "OpenID provider"
      },
      "jwks": {
        "label": "JWKS",
        "sub": "kid'e göre açık anahtarlar"
      },
      "shop": {
        "label": "shop.example",
        "sub": "bu kim?",
        "tag": "client"
      },
      "mal": {
        "label": "Mallory",
        "sub": "token uydurur",
        "tag": "saldırgan"
      },
      "hdr": {
        "label": "Header",
        "sub": "eyJhbGci…"
      },
      "pay": {
        "label": "Payload",
        "sub": "eyJpc3Mi…"
      },
      "sig": {
        "label": "İmza",
        "sub": "SflKxw…"
      }
    },
    "edges": {
      "s-a": "yönlendir",
      "a-p": "giriş",
      "p-s": "id_token",
      "j-s": "açık anahtarlar",
      "j-g": "doğrula",
      "m-s": "sahte"
    },
    "groups": {
      "jwt": "ID token = header . payload . imza"
    },
    "steps": [
      {
        "title": "OAuth neyi söyler, kimi değil",
        "text": [
          "Ana shop.example'da \"accounts.example ile giriş yap\"a tıklar. Düz OAuth mağazaya bir API için token verirdi, \"bu kim?\" sorusuna güvenilir bir cevap değil.",
          "<b>OpenID Connect</b> (OIDC) bu cevabı ekler: mağaza <code>openid</code> scope'unu ister."
        ],
        "metrics": [
          {
            "label": "Mağazanın gördüğü parola",
            "value": "asla"
          }
        ],
        "callout": "scope=openid email · nonce=n-0S6…"
      },
      {
        "title": "Geriye bir ID token gelir",
        "text": [
          "Ana accounts.example'da giriş yapar. OAuth'takiyle aynı kod değişiminden sonra mağaza bir access token artı bir <b>ID token</b> alır.",
          "Bu, sağlayıcının beyanıdır: az önce kim, ne zaman ve hangi uygulama için giriş yaptı."
        ],
        "metrics": [
          {
            "label": "Alınan token",
            "value": "2"
          }
        ]
      },
      {
        "title": "Bir JWT: üç parça ve iki nokta",
        "text": [
          "ID token bir <b>JWT</b>'dir: header.payload.signature, her parça base64url ile kodlanmış. Header algoritmayı, RS256'yı ve anahtar ID'sini söyler.",
          "Kodlanmış, şifrelenmiş demek değildir: token'ı elinde tutan herkes payload'ı çözüp okuyabilir. İçine asla sır koyma."
        ],
        "subs": {
          "hdr": "alg RS256 · kid k1"
        },
        "metrics": [
          {
            "label": "Parça",
            "value": "3"
          },
          {
            "label": "Payload şifreli",
            "value": "hayır"
          }
        ],
        "callout": "base64url çöz → düz JSON"
      },
      {
        "title": "Claim'ler: kim, kimden, kim için",
        "text": [
          "Payload <b>claim</b>'leri tutar. iss: onu kim verdi. sub: Ana'nın bu sağlayıcıdaki sabit ID'si (e-postasını değil bunu kullan). aud: hangi uygulama için üretildiği.",
          "exp: ne zaman süresinin dolduğu. nonce: mağazanın başta gönderdiği rastgele değer."
        ],
        "subs": {
          "pay": "iss · sub · aud · exp · nonce"
        },
        "metrics": [
          {
            "label": "exp",
            "value": "şimdi + 3.600 s"
          }
        ],
        "callout": "iss accounts.example · sub 24400320 · aud shop-123"
      },
      {
        "title": "İmzayı JWKS ile doğrula",
        "text": [
          "Mağaza sağlayıcının açık anahtarlarını, yani <b>JWKS</b>'i alır, kid'i k1 olanı seçer ve RS256 imzasını 10. adımdaki gibi doğrular.",
          "Header ne iddia ederse etsin, beklediği algoritmayı kullanır. Geçerli: bu token'ı birebir accounts.example üretti."
        ],
        "subs": {
          "sig": "RS256 · geçerli"
        },
        "metrics": [
          {
            "label": "İmza",
            "value": "geçerli"
          },
          {
            "label": "Anahtar",
            "value": "kid k1"
          }
        ]
      },
      {
        "title": "Sonra claim'leri kontrol et",
        "text": [
          "Geçerli bir imza yalnızca onu kimin yazdığını kanıtlar. Mağaza ayrıca kontrol eder: iss accounts.example mı, aud kendi client ID'si mi, exp gelecekte mi.",
          "Ve nonce gönderdiğiyle eşleşiyor mu; böylece eski bir token <b>tekrar oynatılamaz</b> (replay). Hepsi geçer: Ana giriş yaptı."
        ],
        "takeaway": "Bir ID token'a ancak imza ve iss, aud, exp, nonce'un hepsi tuttuktan sonra güven.",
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
        "title": "Klasik hatalar",
        "text": [
          "Mallory <b>alg: none</b> ve boş bir imzayla bir token gönderir. Header'a güvenen ya da yalnızca çözen bir mağaza onu herhangi biri olarak içeri alırdı. Bu mağaza RS256 bekler ve reddeder.",
          "Ayrıca bir access token'ı asla kimin giriş yaptığının kanıtı sayma ve aud kontrolünü atlama."
        ],
        "takeaway": "Çözmek doğrulamak değildir: önce imzayı, beklediğin algoritmayla kontrol et.",
        "subs": {
          "shop": "reddedildi: imzasız"
        },
        "metrics": [
          {
            "label": "Sahte giriş",
            "value": "0"
          }
        ],
        "callout": "{\"alg\":\"none\"} . {\"sub\":\"24400320\"} . (boş)"
      }
    ],
    "quiz": [
      {
        "q": "quiz.example de \"accounts.example ile giriş yap\" kullanıyor. Sahibi, Ana'nın geçerli olarak imzalanmış ID token'ını shop.example'a tekrar oynatıyor. Hangi kontrol bunu durdurur?",
        "options": [
          "İmza kontrolü, çünkü token kopyalandı",
          "aud kontrolü: token quiz.example'ın client ID'sini taşıyor",
          "exp kontrolü, çünkü kopyalanmış bir token'ın süresi hep dolmuştur",
          "Hiçbiri: geçerli imzalı bir token kabul edilmeli"
        ],
        "why": "İmza gerçektir ve token hâlâ taze olabilir. aud, token'ın hangi uygulamaya verildiğini söyler; başka bir uygulama için verilmiş bir token reddedilmelidir."
      },
      {
        "q": "Bir geliştirici ID token'ı base64url ile çözüyor ve exp hâlâ gelecekte olduğu sürece sub'a güveniyor. Yanlış olan ne?",
        "options": [
          "sub her girişte değişir, yani Ana'yı tanımlayamaz",
          "exp'i yalnızca sağlayıcı kontrol edebilir, uygulamanın kendisi asla",
          "O payload'ı herkes yazabilir; doğrulanmadan hiçbir şey kanıtlamaz",
          "base64url JSON'u güvenle taşıyamaz, claim'ler kaybolur"
        ],
        "why": "Çözmek anahtar gerektirmez, yani herkes istediği sub ve exp ile bir payload kurabilir. Gerçekten sağlayıcıdan geldiğini yalnızca sağlayıcının açık anahtarıyla kontrol edilen imza gösterir."
      }
    ]
  },
  "video-drm": {
    "title": "Video DRM: Widevine ve şifreli medya",
    "summary": "Ana stream.example'dan bir film izler: herkes için AES ile şifrelenmiş tek bir dosya ve anahtarı web sayfasına değil, cihazının CDM'ine veren bir lisans.",
    "nodes": {
      "pack": {
        "label": "Packager",
        "sub": "bir kez şifreler",
        "tag": "stream.example"
      },
      "cdn": {
        "label": "CDN",
        "sub": "film.mp4, şifreli"
      },
      "player": {
        "label": "Ana'nın oynatıcısı",
        "sub": "tarayıcıda web app",
        "tag": "JavaScript"
      },
      "lic": {
        "label": "Lisans sunucusu",
        "sub": "içerik anahtarı onda",
        "tag": "stream.example"
      },
      "cdm": {
        "label": "Widevine CDM",
        "sub": "kapalı modül",
        "tag": "tarayıcı / OS içinde"
      },
      "disp": {
        "label": "Ekran",
        "sub": "Ana izler"
      },
      "mal": {
        "label": "Mallory",
        "sub": "bir kopya ister",
        "tag": "saldırgan"
      }
    },
    "edges": {
      "p-c": "şifreli metin",
      "p-l": "anahtar",
      "c-pl": "segmentler",
      "m-d": "kareler",
      "d-x": "kamera",
      "m-x": "anahtar?"
    },
    "steps": [
      {
        "title": "Tek dosya, bir kez şifrelenir",
        "text": [
          "stream.example filmi AES-128 ve rastgele bir içerik anahtarıyla bir kez şifreler; <b>Common Encryption</b> (CENC, ISO/IEC 23001-7) kullanır: <code>cenc</code> şeması AES-CTR'dir, <code>cbcs</code> bir blok deseni üzerinde AES-CBC'dir.",
          "Herkes CDN'den aynı baytları indirir. Dosya bir key ID'yi adlandırır, asla anahtarı değil."
        ],
        "metrics": [
          {
            "label": "İçerik anahtarı",
            "value": "128 bit"
          },
          {
            "label": "Şifreli kopya",
            "value": "1"
          }
        ],
        "callout": "şema cenc · KID 3f2a…9c (16 B)"
      },
      {
        "title": "Oynat, kilitli bir dosyaya çarpar",
        "text": [
          "Ana oynat'a basar. Oynatıcı uygulaması 4 saniyelik segmentleri indirir ve KID 3f2a…9c altında şifreli olduklarını görür.",
          "Tarayıcının bir W3C API'si olan <b>Encrypted Media Extensions</b> (EME) üzerinden sayfa bu key ID'yi bir CDM'e verir. Sayfanın kendisi hiçbir şeyi çözmez."
        ],
        "metrics": [
          {
            "label": "Segment",
            "value": "4 s"
          }
        ],
        "flows": [
          null,
          "KID"
        ]
      },
      {
        "title": "CDM bir lisans ister",
        "text": [
          "<b>CDM</b> (Content Decryption Module), burada Widevine, tarayıcı ya da OS ile gelen kapalı bir modüldür. O key ID için bir lisans isteği oluşturur.",
          "Uygulama bu opak blob'u yalnızca lisans sunucusuna aktarır; onu okuyamaz ya da değiştiremez."
        ],
        "metrics": [
          {
            "label": "İstek uygulamaca okunur",
            "value": "hayır"
          }
        ],
        "flows": [
          "istek",
          "istek"
        ]
      },
      {
        "title": "Bu cihaz için sarılmış bir lisans",
        "text": [
          "Sunucu Ana'nın aboneliğini kontrol eder, sonra bir <b>lisans</b> döndürür: yalnızca onun CDM'inin açabileceği şekilde şifrelenmiş içerik anahtarı, artı son kullanma tarihi gibi kurallar.",
          "Uygulama onu <code>session.update()</code> ile içeri verir. Lisans elindeydi ama kullanılabilir anahtar hiçbir zaman."
        ],
        "takeaway": "Herkes için bir kez şifrele; her cihaza yalnızca kendisinin açabileceği bir lisans gönder.",
        "subs": {
          "lic": "abonelik aktif",
          "cdm": "içerik anahtarı onda"
        },
        "metrics": [
          {
            "label": "Uygulamanın gördüğü anahtar",
            "value": "yok"
          }
        ],
        "flows": [
          "lisans",
          "lisans"
        ]
      },
      {
        "title": "L1: donanımda çöz ve decode et",
        "text": [
          "Widevine <b>L1</b> cihazında çözme ve decode etme güvenilir bir çalışma ortamının (TEE) içinde olur ve kareler doğrudan ekrana gider.",
          "Anahtar ve decode edilmiş kareler asla uygulamaya ya da normal OS'e ulaşmaz. Servisler burada 4K'ya kadar yayın yapar."
        ],
        "subs": {
          "cdm": "L1 · bir TEE içinde",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Güvenlik seviyesi",
            "value": "L1"
          },
          {
            "label": "En yüksek kalite",
            "value": "4K"
          }
        ]
      },
      {
        "title": "L3: yalnızca yazılım, daha düşük tavan",
        "text": [
          "Bu donanım olmadan, birçok masaüstü tarayıcıda olduğu gibi, CDM <b>L3</b> olarak çalışır: sıradan bellekte, esas olarak obfuscation ile korunan yazılım.",
          "Anahtarını çıkarmak daha kolaydır, bu yüzden servisler L3'ü çoğu zaman 480p ile 720p arasında sınırlar."
        ],
        "subs": {
          "cdm": "L3 · yazılım",
          "disp": "720p"
        },
        "metrics": [
          {
            "label": "Güvenlik seviyesi",
            "value": "L3"
          },
          {
            "label": "En yüksek kalite",
            "value": "720p"
          }
        ]
      },
      {
        "title": "Dürüst son: DRM maliyeti artırır",
        "text": [
          "Mallory yine de ekrana bir kamera tutabilir ve L3 anahtarları daha önce çıkarıldı. DRM kopyalamayı imkânsız kılmaz.",
          "<b>Maliyeti artırır</b>: dosyayı kopyala-yapıştır yok, cihaz başına anahtarlar ve en iyi kalite yalnızca donanımla korunan cihazlarda."
        ],
        "takeaway": "DRM = AES + güvenilir koda anahtar teslimi; kopyalamayı yavaşlatır, durdurmaz.",
        "subs": {
          "cdm": "L1 · bir TEE içinde",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Kopyalama",
            "value": "daha zor, imkânsız değil"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir servisin 2 milyon abonesi var. CENC ile bir filmin kaç şifreli kopyasını saklar?",
        "options": [
          "Her abone için bir tane, her biri kendi anahtarıyla",
          "Her cihaz türü için bir tane: TV, telefon ve tarayıcı",
          "Herkesin paylaştığı bir tane; her cihaz kendi lisansını alır",
          "Hiç: CDN her yayını anında şifreler"
        ],
        "why": "Common Encryption dosyayı bir içerik anahtarıyla bir kez şifreler. Kullanıcı ve cihaz başına kontrol, o anahtarı tek bir CDM için saran lisanstadır."
      },
      {
        "q": "Bir yayın web sayfası Widevine ile EME kullanıyor. Bir L1 cihazında çözülmüş video nerede bulunur?",
        "options": [
          "Kareleri video elementine aktaran sayfanın JavaScript'inde",
          "Güvenilir ortamın içinde, ekrana giderken",
          "Çözülmüş kareleri yayınlayan lisans sunucusunda",
          "İlk izlemeden sonra çözülmüş halde tarayıcı cache'inde"
        ],
        "why": "Uygulama yalnızca opak istekleri ve lisansları aktarır. L1'de CDM bir TEE içinde çözer ve decode eder, böylece ne anahtar ne de kareler sayfaya ya da OS'e ulaşır."
      }
    ]
  }
});
