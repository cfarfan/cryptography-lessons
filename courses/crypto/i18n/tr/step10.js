// Türkçe: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "sign-verify": {
    "title": "Özel anahtarla imzala, açık anahtarla doğrula",
    "summary": "Bir yazılım şirketi bir güncellemeyi imzalar; her laptop onu şirketin açık anahtarıyla kontrol eder, böylece tek bir baytı değiştiren bir mirror yakalanır.",
    "nodes": {
      "upd": {
        "label": "Güncelleme 2.4",
        "sub": "app-2.4.pkg · 80 MB"
      },
      "hash": {
        "label": "SHA-256",
        "sub": "32 baytlık digest",
        "tag": "hash"
      },
      "sign": {
        "label": "İmzala",
        "sub": "şirketin özel anahtarı",
        "tag": "şirket"
      },
      "mirror": {
        "label": "İndirme mirror'ı",
        "sub": "üçüncü taraf işletir",
        "tag": "mirror"
      },
      "laptop": {
        "label": "Laptop",
        "sub": "şirketin açık anahtarı onda"
      },
      "verify": {
        "label": "Doğrula",
        "sub": "dosyayı hash'le, imzaya bak",
        "tag": "updater"
      }
    },
    "edges": {
      "u-m": "dosya",
      "s-m": "imza",
      "m-l": "dosya + imza"
    },
    "steps": [
      {
        "title": "Güncellemeler yabancıların elinden geçer",
        "text": [
          "Bir şirket 80 MB'lık bir güncelleme yayımlar. Güncelleme milyonlarca laptop'a şirketin işletmediği indirme mirror'ları üzerinden ulaşır.",
          "Her laptop onu yalnızca şirketin ürettiğinin <b>birebir aynısıysa</b> kurmalıdır."
        ],
        "metrics": [
          {
            "label": "Güncelleme",
            "value": "80 MB"
          }
        ],
        "flows": [
          "dosya",
          "dosya"
        ]
      },
      {
        "title": "Önce dosyanın hash'ini al",
        "text": [
          "80 MB'ı doğrudan imzalamak yavaş olurdu, bu yüzden şirket önce onu SHA-256 ile hash'ler.",
          "32 baytlık <b>digest</b> tüm dosyanın yerine geçer: herhangi bir baytı değiştir, digest tamamen değişir."
        ],
        "metrics": [
          {
            "label": "Digest",
            "value": "32 B"
          }
        ],
        "flows": [
          "80 MB"
        ]
      },
      {
        "title": "Digest'i özel anahtarla imzala",
        "text": [
          "Şirket digest'i özel anahtarıyla imzalar. Sonuç bir <b>imzadır</b>: Ed25519 ya da ECDSA P-256 ile 64 bayt.",
          "Onu yalnızca özel anahtar üretebilir. İmza dosyanın yanında gönderilir."
        ],
        "metrics": [
          {
            "label": "İmza",
            "value": "64 B"
          }
        ],
        "flows": [
          "digest",
          "imza"
        ]
      },
      {
        "title": "Açık anahtarı olan herkes doğrulayabilir",
        "text": [
          "Laptop, şirketin açık anahtarı içine gömülü olarak geldi. Aldığı dosyanın hash'ini alır ve imzayı bu digest'e karşı kontrol eder.",
          "Eşleşiyorlar, yani güncelleme <b>gerçektir</b> ve kurulur."
        ],
        "takeaway": "Özel anahtar imzalar, açık anahtar doğrular. Herkes kontrol edebilir; yalnızca biri imzalayabilir.",
        "flows": [
          "dosya + imza",
          "geçerli"
        ]
      },
      {
        "title": "Tek bir bayt değişir, doğrulama başarısız olur",
        "text": [
          "Hacklenmiş bir mirror araya kötü amaçlı yazılım sokar ve dosyayı değiştirir. Laptop'un digest'i artık imzalanan digest'le eşleşmez, kontrol başarısız olur ve güncelleme <b>reddedilir</b>.",
          "Saldırgan yeni dosyayı imzalayamaz: bunun için şirketin özel anahtarı gerekir."
        ],
        "takeaway": "İmza birebir baytları anahtar sahibine bağlar. Her değişiklik onu bozar.",
        "subs": {
          "mirror": "hacklendi · 1 bayt farklı",
          "verify": "geçersiz · reddedildi"
        },
        "metrics": [
          {
            "label": "Değişen bayt",
            "value": "1"
          },
          {
            "label": "Kuruldu",
            "value": "hayır"
          }
        ],
        "flows": [
          "kurcalanmış",
          "geçersiz"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Mirror'daki bir saldırgan hem güncellemeyi hem imzasını değiştiriyor ve sahte dosyayı kendi özel anahtarıyla imzalıyor. Laptop ne yapar?",
        "options": [
          "Kurar: dosya ve imzası eşleşiyor",
          "Reddeder: imza, laptop'a gömülü şirket açık anahtarıyla doğrulanmıyor",
          "İndirmedeki SHA-256 hash'i eşleşirse kurar",
          "Mirror'a hangi anahtarın imzaladığını sorar"
        ],
        "why": "Bir imza yalnızca zaten güvendiğin bir anahtarla doğrulanıyorsa geçerlidir. Laptop, indirmeyle gelen herhangi bir anahtara değil, şirketin açık anahtarına göre kontrol eder."
      },
      {
        "q": "Bir mirror şirketin güncellemesini yanında eşleşen bir SHA-256 hash'iyle yayımlıyor ama imza yok. Bu neden daha zayıf?",
        "options": [
          "SHA-256 kırık",
          "Dosyayı değiştiren, yayımlanan hash'i de değiştirebilir",
          "Hash'ler karşılaştırmak için çok uzun"
        ],
        "why": "Çıplak bir hash'in arkasında anahtar yoktur. İmza ise yalnızca özel anahtarla üretilebilir, bu yüzden saldırgan onu yeniden oluşturamaz."
      }
    ]
  },
  "ecdsa-nonce": {
    "title": "ECDSA nonce tekrarı özel anahtarı sızdırır",
    "summary": "Bir konsol üreticisinin imza sunucusu her imza için aynı gizli nonce'u kullandı; özel anahtarı çözmek için iki imza yetti.",
    "nodes": {
      "signer": {
        "label": "İmza sunucusu",
        "sub": "anahtar d · nonce k",
        "tag": "konsol üreticisi"
      },
      "sig1": {
        "label": "İmza 1",
        "sub": "oyun A · (r, s₁)"
      },
      "sig2": {
        "label": "İmza 2",
        "sub": "oyun B · (r, s₂)"
      },
      "eve": {
        "label": "Saldırgan",
        "sub": "açık imzaları toplar",
        "tag": "saldırgan"
      },
      "kn": {
        "label": "Nonce k",
        "sub": "oyuncak: k = 17",
        "tag": "bulundu"
      },
      "dn": {
        "label": "Özel anahtar d",
        "sub": "oyuncak: d = 42",
        "tag": "bulundu"
      }
    },
    "edges": {
      "e-k": "çıkar",
      "k-d": "çöz"
    },
    "steps": [
      {
        "title": "Her ECDSA imzası taze bir sır ister",
        "text": [
          "Bir ECDSA imzası iki sayıdır: (r, s). r, k·G noktasından gelir; s ise k'yi, mesaj hash'i h'yi ve özel anahtar d'yi karıştırır: s = (h + r·d) / k.",
          "k <b>nonce</b>'tur. Rastgele, gizli olmalı ve asla iki kez kullanılmamalıdır."
        ],
        "metrics": [
          {
            "label": "Oyuncak sayılar",
            "value": "mod 101"
          }
        ]
      },
      {
        "title": "Hatalı bir imzalayıcı k'yi tekrar kullanır",
        "text": [
          "Bu imza sunucusu her imza için aynı k'yi kullandı. Aynı k aynı k·G noktası demektir, yani her imzada aynı r görünür.",
          "<b>Tekrarlanan r</b>'yi herkes fark edebilir. Oyuncak değerler: r = 23, s₁ = 99 (oyun A), s₂ = 66 (oyun B)."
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
        "title": "İmzalar herkese açık",
        "text": [
          "İmzalar her oyunun içinde gelir ve A ile B oyunlarının hash'lerini hesaplamak kolaydır: oyuncak h₁ = 10, h₂ = 55.",
          "Saldırganın artık aynı iki bilinmeyenli, k ve d, iki denklemi var. Bu <b>çözülebilir bir sistemdir</b>."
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
        "title": "k'yi bulmak için çıkar",
        "text": [
          "İki denklemi birbirinden çıkar, d yok olur: s₁ − s₂ = (h₁ − h₂) / k.",
          "Yani k = (h₁ − h₂) / (s₁ − s₂). Oyuncak: (10 − 55) / (99 − 66) mod 101 = 17. Gizli <b>nonce</b> açığa çıktı."
        ],
        "flows": [
          "k = 17"
        ],
        "callout": "k = (h₁ − h₂) / (s₁ − s₂)"
      },
      {
        "title": "Sonra özel anahtar",
        "text": [
          "k bilinince imzalardan birini yeniden düzenle: d = (s·k − h) / r.",
          "Oyuncak: (99·17 − 10) / 23 mod 101 = 42. Bu <b>özel anahtardır</b>. Saldırgan artık konsol üreticisi adına her şeyi imzalayabilir."
        ],
        "metrics": [
          {
            "label": "Gereken imza",
            "value": "2"
          }
        ],
        "flows": [
          "d = 42"
        ],
        "callout": "d = (s₁·k − h₁) / r"
      },
      {
        "title": "Bu bir oyun konsolunun başına geldi",
        "text": [
          "2010'da araştırmacılar bir oyun konsolunun kod imzalama sunucusunun sabit bir k kullandığını gösterdi. Anahtarı ele geçirdiler ve artık herkes konsolun çalıştıracağı yazılımları imzalayabiliyordu.",
          "k'deki birkaç <b>yanlı bit</b> (biased bits) bile çok sayıda imza üzerinden, lattice saldırılarıyla d'yi sızdırır."
        ],
        "takeaway": "ECDSA: tek bir tekrarlanan nonce özel anahtarı açığa çıkarır. k benzersiz ve gizli olmalı.",
        "subs": {
          "signer": "anahtar d sızdı"
        }
      }
    ],
    "quiz": [
      {
        "q": "Aynı anahtardan aynı r değerine sahip iki ECDSA imzası görüyorsun. Bu sana ne söyler?",
        "options": [
          "Hiçbir şey; r zaten açık",
          "Aynı nonce k tekrar kullanılmış, yani özel anahtar hesaplanabilir",
          "İki mesaj aynıydı",
          "İmzalar geçersiz"
        ],
        "why": "r yalnızca k'ye bağlıdır. Tekrarlanan bir r tekrarlanan bir k demektir; aynı k'li iki imza da k'yi, sonra d'yi çözen iki denklem verir."
      },
      {
        "q": "Bir ekip k'yi hiç tekrar etmesin diye bir sayaçtan (1, 2, 3, …) üretiyor. Bu güvenli mi?",
        "options": [
          "Evet, k asla tekrar etmez",
          "Hayır, k aynı zamanda gizli ve öngörülemez olmalı; bilinen bir k, tek bir imzadan d'yi açığa çıkarır",
          "Yalnızca sayaç büyük bir sayıdan başlıyorsa"
        ],
        "why": "k bilinirse tek bir imzadan d = (s·k − h)/r. Nonce benzersiz, gizli ve düzgün rastgele olmalı (ya da RFC 6979 ve EdDSA'nın yaptığı gibi deterministik olarak türetilmeli)."
      }
    ]
  },
  "ed25519": {
    "title": "Ed25519",
    "summary": "ssh-keygen -t ed25519 ile bir SSH anahtarı oluşturursun: nonce rastgele bir üreteçten değil bir hash'ten gelir, anahtarlar 32 bayt, imzalar 64 bayttır.",
    "nodes": {
      "priv": {
        "label": "Özel anahtar",
        "sub": "32 baytlık seed",
        "tag": "gizli"
      },
      "msg": {
        "label": "Login verisi",
        "sub": "imzalanacak SSH oturumu"
      },
      "rng": {
        "label": "Rastgele üreteç",
        "sub": "ECDSA her seferinde ister"
      },
      "nonce": {
        "label": "Nonce",
        "sub": "ECDSA: rastgele k",
        "tag": "imza başına"
      },
      "sig": {
        "label": "İmza",
        "sub": "R ‖ S · 64 bayt"
      },
      "server": {
        "label": "SSH sunucusu",
        "sub": "authorized_keys"
      }
    },
    "edges": {
      "r-n": "rastgele k",
      "n-s": "r"
    },
    "steps": [
      {
        "title": "ECDSA rastgele üretece güvenir",
        "text": [
          "ECDSA her imza için taze, rastgele bir nonce ister. Zayıf bir üreteç (klonlanmış bir VM, hatalı bir kütüphane) anahtarı sızdırabilir.",
          "Bir SSH anahtarı oluşturuyorsun ve bu <b>hata modunu</b> tamamen ortadan kaldırmak istiyorsun."
        ]
      },
      {
        "title": "EdDSA nonce'a hash'leyerek ulaşır",
        "text": [
          "Ed25519 nonce'u, hash'lenmiş anahtarın gizli bir yarısı artı mesajın SHA-512'si olarak hesaplar. İmza anında rastgele üreteç yok.",
          "Aynı mesaj, aynı nonce; farklı mesaj, farklı nonce. Bu <b>deterministik nonce</b> kazara tekrar edemez."
        ],
        "takeaway": "İmzalarken rastgelelik yok, yani kötü rastgelelik bug'ı da yok.",
        "subs": {
          "nonce": "SHA-512(anahtar yarısı ‖ msg)",
          "rng": "gerekmez"
        },
        "labels": {
          "r-n": "kullanılmaz"
        },
        "flows": [
          "anahtar yarısı",
          "msg"
        ]
      },
      {
        "title": "Küçük anahtarlar, küçük imzalar",
        "text": [
          "Nonce R noktasını verir; imza R artı bir S sayısıdır: toplam 64 bayt.",
          "Açık anahtar 32 bayttır. Ed25519, X25519 ile aynı cisim üzerindeki <b>edwards25519</b> eğrisinde yaklaşık 128 bitlik güvenlik sunar."
        ],
        "metrics": [
          {
            "label": "Açık anahtar",
            "value": "32 B"
          },
          {
            "label": "İmza",
            "value": "64 B"
          },
          {
            "label": "Güvenlik",
            "value": "~128 bit"
          }
        ],
        "flows": [
          "R"
        ]
      },
      {
        "title": "ssh-ed25519 ile SSH login",
        "text": [
          "<code>ssh-keygen -t ed25519</code>, sunucunun <b>authorized_keys</b> dosyasına eklediğin <code>ssh-ed25519 AAAAC3Nz…</code> gibi bir açık satır yazar.",
          "Login'de laptop'un oturum verisini imzalar; sunucu onu o 32 baytlık anahtarla kontrol eder."
        ],
        "subs": {
          "server": "authorized_keys · OK"
        },
        "flows": [
          "imza"
        ],
        "callout": "ssh-ed25519 AAAAC3Nz… sen@laptop"
      },
      {
        "title": "Hızlı ve yanlış kullanması zor",
        "text": [
          "Ed25519 hızlı imzalar ve doğrular, ayrıca <b>sabit zamanda</b> çalışacak şekilde tasarlandı, yani zamanlama anahtarı sızdırmaz.",
          "Yeni imza anahtarları için SSH'ta varsayılan seçimdir ve paket ile commit imzalamada yaygın olarak kullanılır."
        ],
        "takeaway": "Ed25519: deterministik nonce'lar, 32 baytlık anahtarlar, 64 baytlık imzalar."
      }
    ],
    "quiz": [
      {
        "q": "Aynı mesajı aynı Ed25519 anahtarıyla iki kez imzalıyorsun. Ne elde edersin?",
        "options": [
          "Rastgele bir nonce yüzünden iki farklı imza",
          "İki seferde de aynı imza",
          "Bir hata: mesajlar yalnızca bir kez imzalanabilir"
        ],
        "why": "Nonce, anahtarın ve mesajın bir hash'idir; aynı girdiler aynı nonce'u ve aynı imzayı verir."
      },
      {
        "q": "Bir VM filosu tek bir snapshot'tan klonlanıyor, yani rastgele üreteçleri aynı durumda başlıyor. Hangi imza anahtarları en çok risk altında?",
        "options": [
          "Ed25519 anahtarları",
          "Rastgele nonce'larla imzalayan ECDSA anahtarları",
          "İkisi eşit"
        ],
        "why": "Klonlanmış üreteçler iki imzaya aynı k'yi verebilir, ECDSA da o zaman anahtarı sızdırır. Ed25519 imzalarken üreteci kullanmaz."
      }
    ]
  }
});
