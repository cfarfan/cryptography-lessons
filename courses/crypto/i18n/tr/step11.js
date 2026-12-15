// Türkçe: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "certificates": {
    "title": "Sertifikalar ve güven zinciri",
    "summary": "bank.example'ı açan bir tarayıcı, imzalı sertifikalardan oluşan bir zinciri zaten güvendiği bir root'a kadar kontrol eder; sahte bir sertifika zinciri koparır.",
    "nodes": {
      "browser": {
        "label": "Tarayıcı",
        "sub": "bank.example'ı açıyor"
      },
      "leaf": {
        "label": "bank.example",
        "sub": "ad + açık anahtar",
        "tag": "leaf sertifika"
      },
      "forged": {
        "label": "bank.example",
        "sub": "saldırganın anahtarı",
        "tag": "sahte sertifika"
      },
      "inter": {
        "label": "Veren CA",
        "sub": "site sertifikalarını imzalar",
        "tag": "ara CA"
      },
      "root": {
        "label": "Root CA",
        "sub": "ara CA'ları imzalar",
        "tag": "root sertifika"
      },
      "store": {
        "label": "OS trust store",
        "sub": "~150 yerleşik root"
      }
    },
    "edges": {
      "l-b": "sunucudan",
      "l-i": "imzalayan",
      "i-r": "imzalayan",
      "r-s": "listede mi?",
      "f-s": "veren?"
    },
    "steps": [
      {
        "title": "Bu kimin açık anahtarı?",
        "text": [
          "bank.example'ı açarsın ve sunucu bir açık anahtar gönderir. Kafe Wi-Fi'ında bir saldırgan onun yerine kendi anahtarını gönderebilir.",
          "Bu yüzden anahtar bir <b>sertifika</b> içinde gelir: ad, açık anahtar ve tarihler, bir sertifika otoritesi (CA) tarafından imzalanmış."
        ],
        "flows": [
          "sertifika"
        ]
      },
      {
        "title": "Üzerindeki imzayı kontrol et",
        "text": [
          "Sertifika onu kimin imzaladığını söyler: bir <b>ara CA</b> (intermediate). Sunucu o CA'nın sertifikasını da gönderir.",
          "Tarayıcı leaf'in imzasını ara CA'nın açık anahtarıyla doğrular. Eşleşiyor."
        ],
        "flows": [
          "doğrula"
        ]
      },
      {
        "title": "Zaten güvendiğin bir root'a tırman",
        "text": [
          "Ara CA da bir root CA tarafından imzalanmıştı. Tarayıcı o imzayı da doğrular.",
          "Root'un sertifikası zaten OS trust store'da; ağdan alınmadı, sistemle birlikte kuruldu. O root <b>güven çapasıdır</b> (trust anchor)."
        ],
        "metrics": [
          {
            "label": "Zincir",
            "value": "3 sertifika"
          },
          {
            "label": "Güvenilen root",
            "value": "~150"
          }
        ],
        "flows": [
          "doğrula",
          "bulundu"
        ]
      },
      {
        "title": "Sonra ayrıntılar",
        "text": [
          "Geçerli bir <b>güven zinciri</b> yetmez. Ad bank.example ile eşleşmeli, bugün geçerlilik tarihleri içinde olmalı ve sertifika iptal edilmemiş olmalı.",
          "Hepsi geçer: tarayıcı handshake için bu açık anahtarı kullanır."
        ],
        "takeaway": "Her sertifikaya bir üstündeki kefil olur, ta ki zaten elinde olan bir root'a kadar.",
        "callout": "ad OK · 90 gün geçerli · iptal yok"
      },
      {
        "title": "Sahte bir sertifika başarısız olur",
        "text": [
          "Bir saldırgan bank.example için kendi anahtarıyla bir sertifika yapar ve onu kendi CA'sıyla imzalar.",
          "O veren hiçbir trust store'da yok, bu yüzden zincir asla <b>güvenilen bir root'a</b> ulaşmaz. Tarayıcı tam sayfa bir uyarıyla durur."
        ],
        "subs": {
          "browser": "bağlantı engellendi"
        },
        "metrics": [
          {
            "label": "Root'a zincir",
            "value": "yok"
          }
        ],
        "flows": [
          "sahte sertifika",
          "bulunamadı"
        ],
        "callout": "Bağlantınız gizli değil"
      }
    ],
    "quiz": [
      {
        "q": "Root CA'nın sertifikası neden ara CA'nınki gibi sunucu tarafından gönderilemez?",
        "options": [
          "Göndermek için çok büyük",
          "Sunucunun gönderdiği her şey bir saldırgandan gelebilir; çapa zaten cihazında olmalı",
          "Root'lar gizlidir",
          "Tarayıcılar üç sertifikayı desteklemez"
        ],
        "why": "Güven, saldırganın dokunamayacağı bir yerden başlamalı. Trust store OS ya da tarayıcıyla gelir, böylece zincir zaten elinde olan bir anahtarda biter."
      },
      {
        "q": "bank.example'ı açıyorsun ve güvenilen bir root'a zincirlenen, süresi dolmamış, geçerli bir shop.example sertifikası alıyorsun. Tarayıcı ne yapar?",
        "options": [
          "Kabul eder: zincir ve imzalar geçerli",
          "Reddeder: sertifikadaki ad siteyle eşleşmeli",
          "İki site aynı CA'yı kullanıyorsa kabul eder",
          "Root CA'ya çevrimiçi kefil olup olmadığını sorar"
        ],
        "why": "Başka bir site için gerçek bir sertifika bu site hakkında hiçbir şey kanıtlamaz. Tarayıcı imzaların, tarihlerin ve iptal durumunun yanında adı da kontrol eder; birinin başarısız olması bağlantıyı keser."
      }
    ]
  },
  "tls13-handshake": {
    "title": "TLS 1.3 handshake'i",
    "summary": "Bir tarayıcı shop.example'ı açar: ilk iki mesajda key share'ler, bir sertifika ve bir imza; ilk istek tek bir gidiş-dönüşten sonra yola çıkar.",
    "nodes": {
      "browser": {
        "label": "Tarayıcı",
        "sub": "shop.example'ı açıyor"
      },
      "server": {
        "label": "Web sunucusu",
        "sub": "shop.example"
      },
      "keys": {
        "label": "Aynı sır",
        "sub": "X25519 → HKDF → anahtarlar",
        "tag": "iki taraf"
      },
      "cert": {
        "label": "Sertifika",
        "sub": "shop.example, CA imzalı"
      }
    },
    "edges": {
      "c-s": "ClientHello",
      "s-c": "ServerHello"
    },
    "steps": [
      {
        "title": "ClientHello bir key share getirir",
        "text": [
          "Tarayıcı 50 ms uzaktaki shop.example'ı açar. İlk mesajı desteklediği şifreleri listeler ve şimdiden bir X25519 <b>key share</b> içerir: 32 baytlık bir açık nokta.",
          "Sunucunun X25519'u seçeceğini tahmin eder, böylece ek bir gidiş-dönüş gerekmez."
        ],
        "metrics": [
          {
            "label": "Gidiş-dönüş",
            "value": "50 ms"
          }
        ],
        "flows": [
          "hello + share"
        ]
      },
      {
        "title": "ServerHello: artık ikisi de bir sır paylaşıyor",
        "text": [
          "Sunucu AES-128-GCM'i seçer, kendi key share'iyle cevap verir ve iki taraf da aynı ECDHE sırrını hesaplar.",
          "HKDF onu <b>handshake anahtarlarına</b> çevirir. ServerHello'dan sonraki her şey şifrelidir."
        ],
        "flows": [
          "share",
          null,
          null
        ]
      },
      {
        "title": "Sunucu kim olduğunu kanıtlar",
        "text": [
          "Aynı uçuşta sunucu sertifikasını ve <b>CertificateVerify</b>'ı gönderir: o ana kadarki tüm handshake üzerinden, sertifikanın özel anahtarıyla atılmış bir imza.",
          "Bir Finished MAC'i dökümü mühürler."
        ],
        "labels": {
          "s-c": "şifreli"
        },
        "flows": [
          "sertifika",
          "sertifika + imza + Finished"
        ]
      },
      {
        "title": "Tek gidiş-dönüş, sonra istek",
        "text": [
          "Tarayıcı sertifika zincirini ve imzayı kontrol eder, sonra kendi Finished'ını ilk HTTP isteğiyle birlikte gönderir.",
          "Veri yalnızca <b>tek bir gidiş-dönüşten</b> sonra akar (TLS 1.2 iki tane isterdi)."
        ],
        "takeaway": "Key share'ler ilk iki mesajda yol alır, bu yüzden handshake tek bir gidiş-dönüşe mal olur.",
        "labels": {
          "c-s": "şifreli"
        },
        "metrics": [
          {
            "label": "TLS 1.3",
            "value": "1 RTT · 50 ms"
          },
          {
            "label": "TLS 1.2",
            "value": "2 RTT · 100 ms"
          }
        ],
        "flows": [
          "Finished + GET"
        ]
      },
      {
        "title": "AEAD trafiği, anahtarlar atıldı",
        "text": [
          "Sayfalar artık aynı sırdan gelen trafik anahtarlarıyla <b>AEAD</b> (AES-GCM ya da ChaCha20-Poly1305) altında akar.",
          "ECDHE sırları handshake'ten sonra silinir, bu yüzden sunucunun anahtarı sonradan sızsa bile kayıtlar güvende kalır."
        ],
        "subs": {
          "keys": "ECDHE sırları silindi"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "her zaman"
          }
        ],
        "flows": [
          "sayfa",
          "GET"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir TLS 1.3 istemcisi ilk HTTP isteğini neden yalnızca tek bir gidiş-dönüşten sonra gönderebilir?",
        "options": [
          "Sertifika kontrolünü atlar",
          "Key share'ini ClientHello'da gönderir, böylece ServerHello gelir gelmez anahtarlar hazırdır",
          "Sunucunun özel anahtarını yeniden kullanır",
          "İsteği şifresiz gönderir"
        ],
        "why": "Anahtar değişimi hello mesajlarına biner. Tek bir gidiş-dönüşten sonra iki tarafın da anahtarları vardır ve sunucu kimliğini kanıtlamıştır."
      },
      {
        "q": "CertificateVerify, sertifikanın tek başına kanıtlamadığı neyi kanıtlar?",
        "options": [
          "CA'nın güvenilir olduğunu",
          "Sunucunun sertifikanın özel anahtarını tam şu anda, bu handshake için elinde tuttuğunu",
          "Sitenin kötü niyetli olmadığını"
        ],
        "why": "Açık bir sertifikayı herkes kopyalayabilir. Bu handshake'in dökümünü eşleşen özel anahtarla yalnızca gerçek sunucu imzalayabilir."
      }
    ]
  },
  "totp": {
    "title": "Tek kullanımlık parolalar (TOTP)",
    "summary": "Bir authenticator uygulaması ve bir login sunucusu, birbirleriyle konuşmadan, paylaşılan bir sırdan ve saatten aynı 6 haneli kodu hesaplar.",
    "nodes": {
      "phone": {
        "label": "Authenticator",
        "sub": "telefonundaki uygulama"
      },
      "server": {
        "label": "Login sunucusu",
        "sub": "aynı sır onda"
      },
      "secret": {
        "label": "Paylaşılan sır",
        "sub": "20 rastgele bayt"
      },
      "clock": {
        "label": "Saat",
        "sub": "T = ⌊unix zamanı / 30⌋"
      }
    },
    "edges": {
      "qr": "QR kod, bir kez",
      "p-s": "yazılan kod",
      "c-p": "T",
      "c-s": "T"
    },
    "steps": [
      {
        "title": "Bir kez kur: bir sır paylaş",
        "text": [
          "2FA'yı açtığında sunucu rastgele 20 baytlık bir sır üretir ve onu bir QR kod olarak gösterir. Uygulaman onu tarar ve saklar.",
          "Artık iki tarafta da aynı <b>paylaşılan sır</b> var. Yola çıktığı tek an budur."
        ],
        "metrics": [
          {
            "label": "Sır",
            "value": "20 B"
          }
        ],
        "flows": [
          "sır"
        ]
      },
      {
        "title": "İkisi de saate bakar",
        "text": [
          "Her taraf şu anki Unix zamanını 30'a böler ve kalanı atar. O sayı <b>zaman adımıdır</b> (time step) T.",
          "1.765.000.000 s'de T hem telefonda hem sunucuda 58.833.333'tür."
        ],
        "flows": [
          "T",
          "T"
        ],
        "callout": "T = 58.833.333 (30 s geçerli)"
      },
      {
        "title": "HMAC, sonra 6 haneye kes",
        "text": [
          "Uygulama HMAC-SHA1(sır, T) hesaplar: 20 bayt. <b>Dynamic truncation</b>, son baytı ofset olarak kullanıp bu baytlardan 4'ünü seçer, onları bir sayıya çevirir ve son 6 hanesini tutar.",
          "Örnek sonuç: 492 039."
        ],
        "subs": {
          "phone": "492 039 gösterir"
        },
        "metrics": [
          {
            "label": "Kod",
            "value": "492 039"
          },
          {
            "label": "Hane",
            "value": "6"
          }
        ]
      },
      {
        "title": "Sunucu kendi başına kontrol eder",
        "text": [
          "492 039 yazarsın. Sunucu aynı HMAC'i kendi sır kopyası ve kendi saatiyle çalıştırır ve aynı kodu bulur: login OK.",
          "Telefon ve sunucu hiç konuşmadı. Sunucular <b>saat kayması</b> (clock drift) için genellikle iki yönde birer adım kabul eder."
        ],
        "takeaway": "Aynı sır + aynı saat = aynı kod, aralarında hiç mesaj olmadan.",
        "subs": {
          "server": "492 039 hesaplar · eşleşir"
        },
        "flows": [
          "492 039"
        ]
      },
      {
        "title": "30 saniye sonra kod ölür",
        "text": [
          "T 58.833.334'e geçer ve uygulama yeni bir kod gösterir. Eskisi artık eşleşmez ve iyi bir sunucu bir kodu iki kez kabul etmez.",
          "Çalınan bir kod günler değil saniyeler eder. Ama sahte bir login sayfası onu canlı olarak aktarabilir: TOTP <b>phishing'e dayanıklı</b> değildir."
        ],
        "takeaway": "TOTP = HMAC(sır, zaman penceresi), 6 haneye kesilmiş.",
        "subs": {
          "phone": "817 254 gösterir",
          "server": "eski kod reddedildi"
        },
        "metrics": [
          {
            "label": "Kod ömrü",
            "value": "30 s"
          }
        ],
        "flows": [
          "T + 1",
          "eski kod"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Telefonunun saati 4 dakika ileri. TOTP kodlarına ne olur?",
        "options": [
          "Hiçbir şey, kodlar yalnızca sırra bağlı",
          "Başarısız olurlar: telefon sunucudan 8 zaman adımı ileride",
          "Çalışırlar ama 5 haneyle"
        ],
        "why": "Zaman adımı HMAC girdisinin bir parçasıdır. Sunucular sekiz değil, yaklaşık bir adımlık (30 s) kaymayı tolere eder."
      },
      {
        "q": "Bir saldırgan, her kullanıcının TOTP sırrı dahil sunucunun veritabanını kopyalıyor. Ne yapabilir?",
        "options": [
          "Hiçbir şey: kodlar her 30 s'de değişir",
          "Her kullanıcı için her an geçerli kodlar üretebilir",
          "Yalnızca eski kodları okuyabilir"
        ],
        "why": "Sır artı saat yeterlidir. Parola hash'lerinin aksine TOTP sırları sunucunun kullanabileceği bir biçimde saklanmalıdır, bu yüzden güçlü korumaya ihtiyaç duyarlar."
      }
    ]
  }
});
