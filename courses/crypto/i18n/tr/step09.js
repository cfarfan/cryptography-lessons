// Türkçe: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "ecc-points": {
    "title": "Bir eğri üzerindeki noktalar",
    "summary": "Özel anahtar bir k sayısıdır ve açık anahtar k·G noktasıdır: hesaplaması kolay, geri alması pratikte imkânsız ve aynı güçteki bir RSA anahtarından yaklaşık 12 kat küçük.",
    "nodes": {
      "k": {
        "label": "Özel anahtar k",
        "sub": "oyuncak: k = 7",
        "tag": "gizli"
      },
      "g": {
        "label": "Taban nokta G",
        "sub": "oyuncak: (15, 13)",
        "tag": "açık"
      },
      "mul": {
        "label": "k·G çarp",
        "sub": "G'yi kendine k kez ekle",
        "tag": "matematik"
      },
      "pub": {
        "label": "Açık anahtar P",
        "sub": "oyuncak: 7·G = (10, 15)",
        "tag": "açık"
      },
      "eve": {
        "label": "Saldırgan",
        "sub": "G ve P'yi bilir",
        "tag": "saldırgan"
      },
      "curve": {
        "label": "Oyuncak eğri",
        "sub": "y² = x³ + 7, mod 17 · 18 nokta"
      },
      "rsa": {
        "label": "RSA-3072 anahtarı",
        "sub": "modulus: 384 bayt",
        "tag": "aynı güç"
      }
    },
    "edges": {
      "k-m": "k",
      "g-m": "G",
      "m-p": "k·G",
      "p-e": "P",
      "e-k": "k = ?"
    },
    "steps": [
      {
        "title": "Bir eğri, noktalardan oluşan bir kümedir",
        "text": [
          "Bir <b>eliptik eğri</b>, y² = x³ + 7 gibi bir denklemi sağlayan tüm (x, y) noktalarıdır; bütün hesaplar bir asala göre mod alınarak yapılır.",
          "Oyuncak eğrimiz 17 asalını kullanır ve yalnızca 18 noktası vardır. Herkes tek bir açık başlangıç noktasında anlaşır: G = (15, 13)."
        ],
        "metrics": [
          {
            "label": "Oyuncak asal",
            "value": "17"
          },
          {
            "label": "Nokta",
            "value": "18"
          }
        ]
      },
      {
        "title": "Açık anahtar = k kere G",
        "text": [
          "İki nokta toplanarak eğri üzerinde üçüncü bir nokta elde edilebilir. G'yi kendine k kez eklemek k·G diye yazılır.",
          "<b>Özel anahtarın</b> sadece k sayısıdır. Açık anahtarın P = k·G noktasıdır. Oyuncak k = 7 ile P = (10, 15)."
        ],
        "takeaway": "Özel anahtar: bir sayı. Açık anahtar: bir nokta.",
        "flows": [
          "7",
          "G",
          "(10, 15)"
        ]
      },
      {
        "title": "Hızlı: double-and-add",
        "text": [
          "Gerçek anahtarlar 256 bitlik sayılardır, yaklaşık 10⁷⁷. G'yi bu kadar kez eklemek asla bitmezdi.",
          "<b>Double-and-add</b> G'yi tekrar tekrar ikiye katlar (2G, 4G, 8G…) ve k'nin bitlerine karşılık gelenleri toplar. Bu yaklaşık 256 ikiye katlama artı yaklaşık 128 toplama eder (≈ 384 nokta adımı): bir milisaniyenin epey altında."
        ],
        "subs": {
          "k": "256 bitlik bir sayı",
          "g": "eğriyle sabit",
          "mul": "~256 katlama + toplama",
          "pub": "bir nokta (x, y)"
        },
        "metrics": [
          {
            "label": "Nokta adımı",
            "value": "~384"
          },
          {
            "label": "Süre",
            "value": "< 1 ms"
          }
        ],
        "flows": [
          "256 bit k",
          "P"
        ],
        "callout": "oyuncak: 7 = 4 + 2 + 1, yani 7·G = 4G + 2G + G"
      },
      {
        "title": "Zor: P'den k'ye geri gitmek",
        "text": [
          "Bir saldırgan G ve P'yi görür ve k'yi ister. Bu <b>eliptik eğri ayrık logaritma</b> problemidir.",
          "Noktalar eğri üzerinde desensiz zıplar, yani kestirme yoktur. Bilinen en iyi saldırı 256 bitlik bir eğride yaklaşık 2¹²⁸ adım ister."
        ],
        "takeaway": "k → P hızlıdır; P → k erişilemez. Bütün numara bu açıklıkta.",
        "metrics": [
          {
            "label": "İleri",
            "value": "< 1 ms"
          },
          {
            "label": "Geri",
            "value": "~2¹²⁸ adım"
          }
        ],
        "flows": [
          "P",
          "k?"
        ]
      },
      {
        "title": "Aynı güç, çok daha küçük anahtarlar",
        "text": [
          "256 bitlik bir eğri yaklaşık <b>128 bitlik güvenlik</b> verir; kabaca 3072 bitlik modulus'lu RSA ile aynı.",
          "Eğrinin açık anahtarı yaklaşık 32 bayta sığar; RSA modulus'u 384 ister. Küçük anahtarlar daha küçük handshake'ler ve sertifikalar demektir."
        ],
        "takeaway": "ECC: RSA düzeyinde güvenlik, yaklaşık onda bir boyutta anahtarlarla.",
        "subs": {
          "pub": "yaklaşık 32 bayt"
        },
        "metrics": [
          {
            "label": "Eğri anahtarı",
            "value": "32 B"
          },
          {
            "label": "RSA-3072",
            "value": "384 B"
          },
          {
            "label": "Güvenlik",
            "value": "~128 bit"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "G'yi ve birinin açık anahtarı P = k·G'yi biliyorsun. P'ye ulaşana kadar G'yi kendine ekleyerek neden k'yi bulamazsın?",
        "options": [
          "Nokta toplama gizli bir işlemdir",
          "k yaklaşık 2²⁵⁶'dır, yani çok fazla toplama gerekir",
          "P AES ile şifrelidir",
          "Eğri her gün değişir"
        ],
        "why": "Eğri ve G açıktır. Tek koruma boyuttur: G'den P'ye adım adım yürümek yaklaşık k kadar adım sürer, daha akıllı saldırılar da yine 2¹²⁸ civarı ister."
      },
      {
        "q": "Küçük bir sensör yaklaşık 128 bitlik güvenliğe ihtiyaç duyuyor ve anahtarlar için az yeri var. Hangi açık anahtar en küçük?",
        "options": [
          "RSA-3072, 384 bayt",
          "RSA-2048, 256 bayt",
          "256 bitlik bir eğri anahtarı, yaklaşık 32 bayt"
        ],
        "why": "256 bitlik bir eğri yaklaşık 32 baytta ~128 bitlik güvenlik verir. RSA-2048 yalnızca daha büyük değil, daha da zayıftır (~112 bit)."
      }
    ]
  },
  "ecdh": {
    "title": "ECDH ve X25519",
    "summary": "İki telefon 32 baytlık açık noktalarını açıkta değiş tokuş eder ve her biri kendi sırrıyla çarpar: ikisi de aynı noktaya varır, dinleyen Eve ise varamaz.",
    "nodes": {
      "alice": {
        "label": "Ana'nın telefonu",
        "sub": "gizli a"
      },
      "bob": {
        "label": "Ben'in telefonu",
        "sub": "gizli b"
      },
      "eve": {
        "label": "Eve",
        "sub": "G, A ve B'yi görür",
        "tag": "saldırgan"
      },
      "sa": {
        "label": "a·B",
        "sub": "oyuncak: 3·(5G) = 15G",
        "tag": "Ana'nın sonucu"
      },
      "sb": {
        "label": "b·A",
        "sub": "oyuncak: 5·(3G) = 15G",
        "tag": "Ben'in sonucu"
      },
      "keys": {
        "label": "Oturum anahtarları",
        "sub": "HKDF(sır) → AES anahtarları",
        "tag": "KDF"
      }
    },
    "edges": {
      "a-b": "A = a·G",
      "b-a": "B = b·G",
      "a-e": "kopya",
      "b-e": "kopya"
    },
    "steps": [
      {
        "title": "Her taraf gizli bir sayı seçer",
        "text": [
          "Ana ve Ben ortak bir anahtar istiyor ama aralarındaki her mesaj açık internetten geçiyor.",
          "Her biri rastgele bir sır (a, b) seçer ve bir açık nokta hesaplar: A = a·G, B = b·G. <b>X25519</b> ile her açık anahtar 32 bayttır. Oyuncak: a = 3, b = 5."
        ],
        "subs": {
          "alice": "gizli a · oyuncak a = 3",
          "bob": "gizli b · oyuncak b = 5"
        },
        "metrics": [
          {
            "label": "Açık anahtar",
            "value": "32 B"
          },
          {
            "label": "Sır",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Açık noktaları açıkta değiş",
        "text": [
          "A ve B'yi birbirlerine gönderirler. Gizli hiçbir şey yola çıkmaz.",
          "TLS 1.3, A'yı ClientHello'da, B'yi ServerHello'da bir <b>key share</b> olarak taşır; Signal da aynısını prekey'lerle yapar."
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "İkisi de aynı noktaya varır",
        "text": [
          "Ana, Ben'in noktasını kendi sırrıyla çarpar: a·B. Ben b·A yapar. İkisi de a·b·G'ye, yani <b>ortak sırra</b> eşittir.",
          "Oyuncak: 3·(5G) = 5·(3G) = 15G. Sıra önemli değil."
        ],
        "takeaway": "a·(b·G) = b·(a·G): aynı sır, hiç gönderilmeden.",
        "flows": [
          "×a",
          "×b"
        ]
      },
      {
        "title": "Eve çaresiz",
        "text": [
          "Eve G, A ve B'yi kopyaladı. a·b·G'yi elde etmek için a'ya ya da b'ye ihtiyacı var, bu da eğrinin ayrık logaritmasını çözmek demek.",
          "A ile B'yi toplamak (a + b)·G verir, bu işe yaramaz. Bu açıklık <b>Diffie–Hellman problemidir</b>."
        ],
        "flows": [
          "A",
          "B"
        ],
        "callout": "A + B = 8G, 15G değil. a yok, b yok."
      },
      {
        "title": "Sırrı bir KDF'den geçir",
        "text": [
          "Bir eğri koordinatı düzgün dağılmış rastgele baytlar değildir, bu yüzden asla doğrudan anahtar olmaz.",
          "Her taraf onu handshake dökümüyle karıştırarak HKDF gibi bir <b>KDF</b>'den geçirir ve AES anahtarları elde eder. İkisi de birebir aynı anahtarları alır."
        ],
        "metrics": [
          {
            "label": "Ortak sır",
            "value": "32 B"
          },
          {
            "label": "Anahtarlar",
            "value": "AES-256"
          }
        ],
        "flows": [
          "32 B",
          "32 B"
        ]
      },
      {
        "title": "a ve b'yi at",
        "text": [
          "Handshake'ten sonra iki telefon da a ve b'yi siler. Sonraki oturumda yenileri gelir.",
          "Uzun ömürlü bir anahtar sonradan sızsa bile kaydedilmiş trafik kilitli kalır: <b>forward secrecy</b>."
        ],
        "takeaway": "Her oturum için taze eğri sırları, tek bir ortak nokta, üstüne bir KDF.",
        "subs": {
          "alice": "a silindi",
          "bob": "b silindi"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "evet"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir saldırgan bugün bir X25519 handshake'ini kaydediyor ve gelecek yıl sunucunun sertifika anahtarını çalıyor. Kaydı çözebilir mi?",
        "options": [
          "Evet, sertifika anahtarı oturumu çözer",
          "Hayır, oturum sırrı silinmiş tek kullanımlık a ve b'den geldi",
          "Evet, ama yalnızca oturum AES-128 kullandıysa"
        ],
        "why": "Ephemeral ECDH'de sertifika anahtarı yalnızca imzalar; oturum anahtarı artık var olmayan a ve b'den geldi. Bu forward secrecy'dir."
      },
      {
        "q": "Ana ve Ben ortak noktayı doğrudan AES anahtarı olarak kullanmak yerine neden HKDF'den geçirir?",
        "options": [
          "Ağ için kısaltmak amacıyla",
          "Çünkü bir eğri koordinatı düzgün rastgele baytlar değildir ve bir sır birkaç ayrı anahtar vermelidir",
          "Eve noktayı göremesin diye"
        ],
        "why": "Bir KDF yapılı bir sırrı düzgün, bağımsız anahtarlara çevirir (istemci→sunucu, sunucu→istemci vb.)."
      }
    ]
  },
  "ecies": {
    "title": "ECIES: bir açık anahtara şifrele",
    "summary": "2 MB'lık bir dosyayı çevrimdışı bir iş arkadaşına şifrelersin: tek kullanımlık bir anahtar çifti, onun açık anahtarıyla ECDH, bir KDF ve AES-GCM.",
    "nodes": {
      "bpub": {
        "label": "Arkadaşın anahtarı",
        "sub": "açık B · 32 B",
        "tag": "açık"
      },
      "eph": {
        "label": "Tek seferlik çift",
        "sub": "gizli e · E = e·G",
        "tag": "ephemeral"
      },
      "file": {
        "label": "Senin dosyan",
        "sub": "report.pdf · 2 MB"
      },
      "ecdh": {
        "label": "ECDH + KDF",
        "sub": "e·B → HKDF"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "şifrele + tag",
        "tag": "şifre"
      },
      "pkg": {
        "label": "Gönderdiğin",
        "sub": "E + şifreli metin + tag"
      },
      "bob": {
        "label": "İş arkadaşı",
        "sub": "gizli b"
      }
    },
    "edges": {
      "b-x": "B",
      "e-x": "e",
      "x-a": "AES anahtarı",
      "f-a": "düz metin",
      "e-p": "E",
      "a-p": "mühürlü",
      "p-b": "gönder"
    },
    "steps": [
      {
        "title": "Çevrimdışı biri için şifrele",
        "text": [
          "Uyuyan bir iş arkadaşına 2 MB'lık bir rapor göndermelisin. Elinde yalnızca onun açık anahtarı B var.",
          "\"Eğri anahtarıyla şifrele\" diye bir işlem yok, bu yüzden <b>hibrit şifreleme</b> kullanırsın: eğri bir anahtarda anlaşır, AES veriyi şifreler."
        ],
        "metrics": [
          {
            "label": "Dosya",
            "value": "2 MB"
          },
          {
            "label": "Onun anahtarı",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Tek kullanımlık bir anahtar çifti üret",
        "text": [
          "Taze, rastgele bir e sırrı ve onun E = e·G noktasını üretirsin.",
          "Bu <b>ephemeral anahtar</b> çifti yalnızca bu dosya için var; iş arkadaşının cevap vermesine ya da çevrimiçi olmasına gerek yok."
        ]
      },
      {
        "title": "Onun açık anahtarıyla ECDH",
        "text": [
          "Onun açık noktasını kendi tek kullanımlık sırrınla çarp: e·B. Bu düz ECDH'tir, sadece bir taraf çevrimdışı.",
          "HKDF ortak noktayı 256 bitlik bir <b>AES anahtarına</b> çevirir."
        ],
        "flows": [
          "B",
          "e"
        ]
      },
      {
        "title": "AES-GCM dosyayı şifreler",
        "text": [
          "AES-256-GCM 2 MB'lık dosyayı o anahtarla şifreler ve herhangi bir bayt değişirse bozulan 16 baytlık bir <b>authentication tag</b> ekler.",
          "Şifreli metin dosyayla aynı boyuttadır."
        ],
        "metrics": [
          {
            "label": "Şifreli metin",
            "value": "2 MB"
          },
          {
            "label": "Tag",
            "value": "16 B"
          }
        ],
        "flows": [
          "anahtar",
          "2 MB"
        ]
      },
      {
        "title": "E'yi şifreli metinle gönder, e'yi sil",
        "text": [
          "Tek kullanımlık açık nokta E'yi, şifreli metni ve tag'i gönderirsin, sonra e'yi silersin.",
          "Ek maliyet küçücük: 32 + 16 = 48 bayt. E açıktır, bu yüzden <b>header</b> olarak açıkta yol alabilir."
        ],
        "subs": {
          "eph": "e silindi · E gönderildi"
        },
        "metrics": [
          {
            "label": "Ek yük",
            "value": "48 B"
          }
        ],
        "flows": [
          "E",
          "ct + tag"
        ]
      },
      {
        "title": "İş arkadaşı aynı anahtarı yeniden kurar",
        "text": [
          "İş arkadaşı b·E hesaplar. b·(e·G) = e·(b·G) olduğundan bu aynı noktadır, yani HKDF aynı AES anahtarını verir.",
          "GCM önce tag'i kontrol eder; tek bir bayt bile değişmişse <b>çözme</b> reddedilir."
        ],
        "takeaway": "ECIES = tek kullanımlık ECDH + KDF + AES-GCM. Onu yalnızca b'nin sahibi açabilir.",
        "subs": {
          "bob": "b·E → aynı anahtar"
        },
        "flows": [
          "paket"
        ]
      }
    ],
    "quiz": [
      {
        "q": "ECIES'te gönderenin önceden hangisine sahip olması gerekir?",
        "options": [
          "Alıcının özel anahtarına",
          "Yalnızca alıcının açık anahtarına",
          "Alıcıyla paylaşılan bir parolaya",
          "Alıcıyla canlı bir bağlantıya"
        ],
        "why": "Gönderen kendi tek kullanımlık anahtar çiftini üretir ve alıcının açık anahtarına karşı ECDH yapar. Önceden gizli hiçbir şey paylaşılmaz."
      },
      {
        "q": "Bir araç aynı iş arkadaşına 1.000 dosya şifreliyor ama hepsi için tek bir ephemeral sır e'yi yeniden kullanıyor. Ne ters gider?",
        "options": [
          "Hiçbir şey, e asla gönderilmez",
          "Her dosya aynı AES anahtarını alır, yani sızan tek bir anahtar hepsini açar",
          "Dosyalar büyür"
        ],
        "why": "Aynı e ve aynı B aynı ortak noktayı ve aynı AES anahtarını verir (ve GCM nonce tekrarı riski doğurur). Çift her mesaj için taze olmalı."
      }
    ]
  }
});
