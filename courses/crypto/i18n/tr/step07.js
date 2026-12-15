// Türkçe: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "bit-flipping": {
    "title": "Anahtar olmadan bit çevirmek",
    "summary": "Bir saldırgan AES-CTR şifreli metninin tek bir bitini çevirerek şifreli bir $100 transferini $900'a çevirir; AES-GCM ile tag bunu yakalar.",
    "nodes": {
      "app": {
        "label": "Banka uygulaması",
        "sub": "amount=$100 gönderir"
      },
      "mal": {
        "label": "Mallory",
        "sub": "ağın üzerinde",
        "tag": "saldırgan"
      },
      "srv": {
        "label": "Banka sunucusu",
        "sub": "çözer, sonra öder"
      },
      "note": {
        "label": "Bayt 8: \"1\" → \"9\"",
        "sub": "0x31 ⊕ 0x39 = 0x08: tek bit çevir"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Şifreli bir transfer",
        "text": [
          "Bir banka uygulaması <code>amount=$100</code>'ü yalnızca AES-CTR ile şifreleyip gönderir, başka hiçbir şey yok. Ağdaki Mallory onu okuyamaz.",
          "Şifreleme <b>gizlilik</b> sağlar. Değişiklikleri de durdurur mu?"
        ],
        "metrics": [
          {
            "label": "Transfer",
            "value": "$100"
          },
          {
            "label": "Bütünlük kontrolü",
            "value": "yok"
          }
        ],
        "flows": [
          "şifreli metin"
        ]
      },
      {
        "title": "Tutarın nerede durduğunu biliyor",
        "text": [
          "Format herkese açık: rakamlar 8. bayttan başlar. CTR'de düz metin = şifreli metin ⊕ keystream, yani şifreli metindeki bir biti çevirmek düz metindeki aynı biti çevirir.",
          "Bu şekilde değiştirilebilen bir şifre <b>malleable</b>'dır (şekil verilebilir)."
        ],
        "callout": "amount=$100 · bayt 8 \"1\""
      },
      {
        "title": "Tek bir XOR, anahtara gerek yok",
        "text": [
          "ASCII'de \"1\" 0x31, \"9\" 0x39'dur; yalnızca 0x08 bitinde farklıdırlar. Mallory şifreli metnin 8. baytını 0x08 ile XOR'lar ve mesajı iletir.",
          "Bu bir <b>bit-flipping saldırısıdır</b>: anahtar yok, çözme yok."
        ],
        "flows": [
          "bayt 8 ⊕ 0x08"
        ]
      },
      {
        "title": "Sunucu $900 öder",
        "text": [
          "Sunucu çözer ve <code>amount=$900</code> okur. Hiçbir şey yanlış görünmez: baytlar sorunsuz çözülür.",
          "Bir <b>bütünlük</b> kontrolü olmadan sunucu değiştirilmiş bir mesajı gerçeğinden ayıramaz."
        ],
        "takeaway": "Şifreleme tek başına veriyi gizler; onu değişikliklere karşı korumaz.",
        "subs": {
          "srv": "amount=$900 ödendi"
        },
        "metrics": [
          {
            "label": "Gönderilen",
            "value": "$100"
          },
          {
            "label": "Ödenen",
            "value": "$900"
          }
        ],
        "flows": [
          "bayt 8 ⊕ 0x08"
        ]
      },
      {
        "title": "AES-GCM: tag yakalar",
        "text": [
          "AES-GCM ile uygulama, şifreli metin üzerinden anahtarla hesaplanan 16 baytlık bir <b>authentication tag</b> ekler. Mallory'nin çevirdiği bit artık tag'le uyuşmaz ve yeni bir tane üretemez.",
          "Sunucu önce tag'i kontrol eder ve mesajı reddeder."
        ],
        "takeaway": "Kimlik doğrulamalı şifreleme (AEAD) kullan: değişen her bit tag kontrolünde kalır.",
        "subs": {
          "app": "AES-GCM + 16 baytlık tag",
          "srv": "tag ✗ → reddedildi"
        },
        "metrics": [
          {
            "label": "Ödenen",
            "value": "$0"
          },
          {
            "label": "Tag",
            "value": "128 bit"
          }
        ],
        "flows": [
          "veri + tag",
          "değişmiş + eski tag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir uygulama JSON'u yalnızca AES-CTR ile şifreliyor. Saldırgan \"admin\":false alanının sabit bir ofsette durduğunu biliyor. Ne yapabilir?",
        "options": [
          "Anahtar olmadan hiçbir şey",
          "Bitleri çevirip onu aynı uzunlukta başka bir değere değiştirebilir",
          "Tüm JSON'u okuyabilir",
          "Anahtarı ofsetten çıkarabilir"
        ],
        "why": "CTR malleable'dır: şifreli metni (eski ⊕ yeni) ile XOR'lamak düz metni öngörülebilir şekilde değiştirir. Bu yüzden \"false\", anahtar olmadan \"true \" (aynı uzunluk) olabilir."
      },
      {
        "q": "AES-GCM $100 → $900 değişikliğini neden durdurur?",
        "options": [
          "Farklı bir keystream kullanır",
          "Tutarın nerede olduğunu gizler",
          "Alıcı, şifreli metni kullanmadan önce onun üzerindeki anahtarlı bir tag'i kontrol eder",
          "İki kez şifreler"
        ],
        "why": "Tag şifreli metnin her bitine ve anahtara bağlıdır. Saldırgan değiştirilmiş mesaj için geçerli bir tag hesaplayamaz, bu yüzden mesaj reddedilir."
      }
    ]
  },
  "chacha20-poly1305": {
    "title": "ChaCha20-Poly1305",
    "summary": "AES donanımı olmayan ucuz bir telefon ChaCha20-Poly1305 ile bir TLS bağlantısı açar: hızlı bir yazılım akış şifresi artı tek kullanımlık bir MAC, tek bir AEAD olarak paketlenmiş.",
    "nodes": {
      "phone": {
        "label": "Ucuz telefon",
        "sub": "AES komutları yok"
      },
      "cha": {
        "label": "ChaCha20",
        "sub": "20 tur topla, döndür, XOR",
        "tag": "akış şifresi"
      },
      "poly": {
        "label": "Poly1305",
        "sub": "tek kullanımlık MAC",
        "tag": "MAC"
      },
      "srv": {
        "label": "Web sunucusu",
        "sub": "TLS 1.3"
      }
    },
    "edges": {
      "p-c": "anahtar, nonce, veri",
      "c-s": "şifreli metin",
      "c-p": "tek seferlik anahtar",
      "p-s": "16 baytlık tag"
    },
    "steps": [
      {
        "title": "AES donanımı olmayan bir telefon",
        "text": [
          "Dizüstü ve amiral gemisi çiplerinin çoğunda <b>AES komutları</b> vardır, bu yüzden AES-GCM neredeyse bedavadır. Bu ucuz telefonda hiç yok.",
          "Yazılımda AES yavaştır ve hızlı, tablo tabanlı sürümler cache zamanlaması yoluyla anahtar bitlerini sızdırabilir."
        ],
        "metrics": [
          {
            "label": "AES donanımı",
            "value": "yok"
          },
          {
            "label": "İhtiyaç",
            "value": "hızlı, güvenli AEAD"
          }
        ]
      },
      {
        "title": "ChaCha20 keystream'i üretir",
        "text": [
          "<b>ChaCha20</b> bir akış şifresidir. 256 bitlik bir anahtarı, 96 bitlik bir nonce'u ve bir blok sayacını 20 tur 32 bitlik toplama, döndürme ve XOR ile karıştırır.",
          "Çıkan 64 baytlık keystream blokları, CTR'deki gibi veriyle XOR'lanır."
        ],
        "metrics": [
          {
            "label": "Anahtar",
            "value": "256 bit"
          },
          {
            "label": "Nonce",
            "value": "96 bit"
          }
        ]
      },
      {
        "title": "Poly1305 yalnızca bu mesajı tag'ler",
        "text": [
          "ChaCha20'nin ilk bloğu (sayaç 0) veri için kullanılmaz; <b>Poly1305</b> için taze, 32 baytlık bir anahtar olur.",
          "Poly1305 tek kullanımlık bir MAC'tir: header'ı ve şifreli metni 16 baytlık bir tag'e çevirir. Anahtarı asla tekrar kullanılmaz; onu güvenli yapan da budur."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "128 bit"
          }
        ]
      },
      {
        "title": "Tek paket: kimlik doğrulamalı şifreleme",
        "text": [
          "Sunucu Poly1305 anahtarını yeniden kurar, tag'i yeniden hesaplar ve karşılaştırır. Herhangi bir yerde tek bir bit değişmişse kayıt çözülmeden önce atılır.",
          "Sabit ve güvenli bir sırayla birleştirilmiş şifre artı MAC bir <b>AEAD</b>'dir."
        ],
        "takeaway": "ChaCha20-Poly1305 = akış şifresi + tek kullanımlık MAC, tek bir AEAD olarak.",
        "subs": {
          "srv": "tag ✓ → çöz"
        }
      },
      {
        "title": "Telefonlar ve VPN'ler neden sever",
        "text": [
          "Toplama, döndürme ve XOR her CPU'da hızlı ve sabit zamanlıdır; tablo yok, zaman sızıntısı yok. AES donanımı olmayan çiplerde yazılım AES-GCM'i açık farkla geçer.",
          "<b>TLS 1.3</b>, WireGuard ve SSH'ta standarttır. GCM'deki kural geçerli: bir anahtar altında nonce'u asla tekrarlama."
        ],
        "takeaway": "AES donanımı varsa AES-GCM; yoksa ChaCha20-Poly1305. İkisi de AEAD'dir.",
        "subs": {
          "phone": "ChaCha20'yi seçer"
        },
        "metrics": [
          {
            "label": "Anahtar / nonce / tag",
            "value": "256 / 96 / 128 bit"
          },
          {
            "label": "Zaman sızıntısı",
            "value": "tasarım gereği yok"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Poly1305 her mesaj için anahtarını nereden alır?",
        "options": [
          "ChaCha20 anahtarını doğrudan yeniden kullanır",
          "O nonce için ilk ChaCha20 keystream bloğundan",
          "Sunucunun sertifikasından",
          "Anahtarı yoktur"
        ],
        "why": "Mesajın nonce'u altında ChaCha20'nin 0. bloğu taze, tek kullanımlık bir anahtar verir. Poly1305 yalnızca her anahtar bir kez kullanılırsa güvenlidir."
      },
      {
        "q": "Bir sunucu AES-256-GCM ve ChaCha20-Poly1305'i destekliyor. AES komutları olmayan düşük seviye bir telefon hangisini tercih etmeli?",
        "options": [
          "AES-256-GCM: büyük olan daha güvenli",
          "ChaCha20-Poly1305: yazılımda hızlı ve sabit zamanlı",
          "Hiçbirini: AES-CBC kullan",
          "Nonce'u daha kısa olanı"
        ],
        "why": "İkisi de güçlü AEAD'lerdir. Donanım AES'i olmadan ChaCha20-Poly1305 daha hızlıdır ve cache zamanlama sızıntılarından kaçınır; bu tür TLS istemcilerinin onu tercih etmesinin sebebi budur."
      }
    ]
  },
  "padding-oracle": {
    "title": "Padding oracle",
    "summary": "\"Kötü padding\"e \"kötü oturum\"dan farklı cevap veren bir sunucu, bir saldırganın AES-CBC cookie'sini anahtar olmadan bayt bayt çözmesine izin verir.",
    "nodes": {
      "att": {
        "label": "Saldırgan",
        "sub": "kurbanın cookie'sini kopyaladı",
        "tag": "saldırgan"
      },
      "srv": {
        "label": "Web sunucusu",
        "sub": "AES-CBC oturum cookie'si"
      },
      "pad": {
        "label": "PKCS#7 padding",
        "sub": "3 bayt eksik → 03 03 03"
      },
      "res": {
        "label": "Cookie düz metni",
        "sub": "48 bayt, hepsi bilinmiyor"
      }
    },
    "edges": {
      "a-r": "bayt bayt"
    },
    "steps": [
      {
        "title": "Şifreli bir cookie",
        "text": [
          "Bir site oturumu bir cookie'de tutar: AES-CBC ile şifrelenmiş 48 bayt, artı bir IV (CBC'nin rastgele başlangıç bloğu). Saldırgan bir kurbanın cookie'sini kopyaladı ama okuyamıyor.",
          "Sunucu kendisine gönderilen her cookie'yi çözer. Fazla konuşursa bu onu bedava bir <b>çözme servisi</b> yapar."
        ],
        "metrics": [
          {
            "label": "Cookie",
            "value": "3 blok · 48 bayt"
          },
          {
            "label": "Anahtar biliniyor",
            "value": "hayır"
          }
        ],
        "flows": [
          "cookie"
        ]
      },
      {
        "title": "CBC padding ister",
        "text": [
          "CBC tam 16 baytlık bloklarla çalışır, bu yüzden son blok <b>padding</b> ile doldurulur: eksik N bayt, N baytının N kopyası olur.",
          "Sunucu çözdükten sonra her şeyden önce bu padding'i kontrol eder."
        ],
        "flows": [
          "son blok"
        ],
        "callout": "03 03 03 ile biter ✓ · 03 07 03 ile biter ✗"
      },
      {
        "title": "İki farklı hata",
        "text": [
          "Bozuk padding \"padding hatası\" döndürür. İçi çöp ama padding'i geçerli olan \"geçersiz oturum\" döndürür.",
          "Bu iki cevap çözülen baytlar hakkında bir gerçeği sızdırır. Bunu sızdıran bir sunucu bir <b>padding oracle</b>'dır."
        ],
        "takeaway": "Gözlemlenebilir her fark (mesaj, durum kodu, zamanlama) oracle olabilir.",
        "flows": [
          "değiştirilmiş cookie",
          "padding hatası"
        ],
        "callout": "500 padding hatası  vs  403 geçersiz oturum"
      },
      {
        "title": "Bir baytı tahmin et, en çok 256 deneme",
        "text": [
          "CBC'de önceki şifreli blok bir sonraki düz metne XOR'lanır. Saldırgan onun son baytını 0'dan 255'e deneyerek değiştirir.",
          "Cevap \"geçersiz oturum\"a döndüğünde o bayt <code>01</code>'e çözülmüştür: geçerli padding. Tek bir XOR da <b>gerçek düz metin baytını</b> verir."
        ],
        "subs": {
          "res": "47 bilinmiyor · 1 bayt bulundu"
        },
        "metrics": [
          {
            "label": "Bu bayt için istek",
            "value": "≤ 256"
          }
        ],
        "flows": [
          "tahmin 0x00…0xff",
          "geçersiz oturum",
          "1 bayt"
        ]
      },
      {
        "title": "Her bayt için tekrarla",
        "text": [
          "Sonra saldırgan <code>02 02</code> padding'ini, ardından <code>03 03 03</code>'ü hedefler; her seferinde bir bayt sola, blok blok ilerler.",
          "Tüm cookie en çok 48 × 256 = 12.288 istekte düşer: dakikalar süren <b>otomatik</b> trafik."
        ],
        "subs": {
          "res": "user=ana;role=admin;sid=8f1c…"
        },
        "metrics": [
          {
            "label": "En çok istek",
            "value": "12.288"
          },
          {
            "label": "Anahtar gerekli",
            "value": "hayır"
          }
        ],
        "flows": [
          null,
          null,
          "sonraki bayt"
        ]
      },
      {
        "title": "Çözüm: önce bir tag kontrol et",
        "text": [
          "AES-GCM gibi bir AEAD'de padding yoktur ve tag çözmeden önce kontrol edilir. Kurcalanmış her cookie aynı şekilde başarısız olur, yani öğrenilecek bir şey kalmaz.",
          "Ayrıca her hata için aynı zamanlamayla tek bir <b>tek tip hata</b> döndür."
        ],
        "takeaway": "Çözmeden önce kimliği doğrula ve her seferinde aynı şekilde başarısız ol.",
        "subs": {
          "srv": "AES-GCM: önce tag kontrolü"
        },
        "metrics": [
          {
            "label": "Farklı hata",
            "value": "1"
          },
          {
            "label": "Sızan bayt",
            "value": "0"
          }
        ],
        "flows": [
          "değiştirilmiş cookie",
          "tag ✗ (her zaman)"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir CBC sunucusu kötü padding için HTTP 500, kötü oturum için \"lütfen giriş yapın\" ile HTTP 200 döndürüyor. Bu bir padding oracle mı?",
        "options": [
          "Hayır: iki mesaj da padding'den bahsetmiyor",
          "Evet: durum kodları farklı, saldırganın ihtiyacı da bu kadar",
          "Yalnızca saldırgan anahtarı biliyorsa",
          "Hayır: HTTPS durum kodunu gizler"
        ],
        "why": "Oracle, \"padding geçersiz\" ile \"padding geçerli\" arasındaki gözlemlenebilir her farktır. Farklı kodlar, mesajlar ya da yanıt süreleri hepsi sayılır."
      },
      {
        "q": "32 baytlık bir CBC cookie'sini padding oracle ile çözmek en fazla kabaca kaç istek sürer?",
        "options": [
          "32",
          "256",
          "8.192",
          "2¹²⁸"
        ],
        "why": "Bayt başına en çok 256 tahmin: 32 × 256 = 8.192. Bayt bayt ilerlemek imkânsız bir aramayı küçük bir aramaya çevirir."
      }
    ]
  }
});
