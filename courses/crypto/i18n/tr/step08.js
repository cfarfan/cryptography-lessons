// Türkçe: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "rsa-keys": {
    "title": "Bir RSA anahtar çifti",
    "summary": "61 ve 53 gibi oyuncak asallarla Ben bir RSA anahtar çifti kurar, Ana 65'i 2790'a şifreler ve onu yalnızca özel üs geri çevirir.",
    "nodes": {
      "primes": {
        "label": "Gizli asallar",
        "sub": "p = 61, q = 53"
      },
      "pub": {
        "label": "Açık anahtar",
        "sub": "n = 3233, e = 17"
      },
      "priv": {
        "label": "Özel anahtar",
        "sub": "d = 2753"
      },
      "eve": {
        "label": "Eve",
        "sub": "n ve e'yi görür",
        "tag": "saldırgan"
      },
      "ana": {
        "label": "Ana",
        "sub": "mesaj m = 65"
      },
      "ct": {
        "label": "Şifreli metin",
        "sub": "c = 2790"
      },
      "ben": {
        "label": "Ben",
        "sub": "anahtarları üretir"
      }
    },
    "edges": {
      "pr-pub": "n = p·q",
      "pr-priv": "φ ile",
      "pub-ana": "yayımlandı",
      "ana-ct": "m¹⁷ mod n",
      "ct-ben": "c^d mod n"
    },
    "steps": [
      {
        "title": "İki gizli asalla başla",
        "text": [
          "Ben herkesin ona sır gönderebilmesini istiyor. İki rastgele <b>asal</b> seçer, p = 61 ve q = 53, ve kimseye söylemez.",
          "Bunlar matematik ekrana sığsın diye oyuncak boyutlardır. Gerçek RSA asallarının her biri 1.024 bit ya da daha fazladır."
        ],
        "metrics": [
          {
            "label": "p, q (oyuncak)",
            "value": "61, 53"
          },
          {
            "label": "Gerçek p, q",
            "value": "her biri 1.024+ bit"
          }
        ]
      },
      {
        "title": "Açık anahtar: n ve e",
        "text": [
          "Ben onları çarpar: n = 61 × 53 = 3233. Küçük bir üs e = 17 ile (n, e) çifti onun <b>açık anahtarıdır</b>.",
          "Onu her yere koyabilir. Çarpmak kolaydı; 3233'ten 61 ve 53'e geri gitmek zor olan yöndür."
        ],
        "metrics": [
          {
            "label": "n",
            "value": "3233"
          },
          {
            "label": "e",
            "value": "17"
          }
        ],
        "flows": [
          "61 × 53"
        ]
      },
      {
        "title": "Özel anahtar: d",
        "text": [
          "Ben φ = (p − 1)(q − 1) = 60 × 52 = 3120'yi, sonra e·d ≡ 1 (mod φ) olan d sayısını hesaplar: d = 2753.",
          "O d <b>özel anahtardır</b>. Onu hesaplamak φ'yi, φ de p ve q'yu gerektirir."
        ],
        "metrics": [
          {
            "label": "φ",
            "value": "3120"
          },
          {
            "label": "d",
            "value": "2753"
          }
        ],
        "flows": [
          "φ = 3120"
        ],
        "callout": "17 × 2753 = 46.801 = 15 × 3120 + 1"
      },
      {
        "title": "Ana açık anahtarla şifreler",
        "text": [
          "Ana (3233, 17)'yi alır ve mesajı m = 65'i şifreler: <code>c = m^e mod n</code> = 65<sup>17</sup> mod 3233 = 2790.",
          "Bu adımı herkes yapabilir. <b>Açık anahtarlı şifrelemenin</b> amacı da bu."
        ],
        "metrics": [
          {
            "label": "m",
            "value": "65"
          },
          {
            "label": "c",
            "value": "2790"
          }
        ],
        "flows": [
          "(3233, 17)",
          "65"
        ]
      },
      {
        "title": "Yalnızca Ben çözebilir",
        "text": [
          "Ben <code>m = c^d mod n</code> = 2790<sup>2753</sup> mod 3233 = 65 hesaplar. Mesaj geri geldi.",
          "Önce e'ye sonra d'ye yükseltmek kendini geri alır, çünkü e·d ≡ 1 (mod φ). Bu RSA'nın <b>trapdoor</b>'udur (tuzak kapı)."
        ],
        "takeaway": "(n, e) ile şifrele; d ile çöz. Aynı n, farklı üsler.",
        "subs": {
          "ben": "m = 65'i geri alır"
        },
        "flows": [
          "d",
          "2790"
        ]
      },
      {
        "title": "Güvenlik çarpanlara ayırmaya dayanır",
        "text": [
          "Eve n = 3233 ve e = 17'yi görür. n'yi 61 × 53 olarak <b>çarpanlarına ayırabilirse</b> φ'yi ve d'yi yeniden kurar. Oyuncak sayılarla bunu anında yapabilir.",
          "Gerçek n 2048 ile 4096 bit arasıdır (617 ile 1.234 basamak). Bilinen hiçbir yöntem onu işe yarar bir sürede çarpanlarına ayıramaz."
        ],
        "takeaway": "n'yi çarpanlarına ayıran özel anahtarı alır. Büyük n bunu erişilmez kılar.",
        "subs": {
          "eve": "3233 = 61 × 53 (oyuncak: kolay)"
        },
        "metrics": [
          {
            "label": "Oyuncak n",
            "value": "anında ayrıldı"
          },
          {
            "label": "Gerçek n",
            "value": "2048–4096 bit"
          }
        ],
        "flows": [
          "3233"
        ]
      }
    ],
    "quiz": [
      {
        "q": "p = 5, q = 11 ve e = 3 ile oyuncak RSA. n nedir, φ nedir?",
        "options": [
          "n = 55, φ = 40",
          "n = 16, φ = 40",
          "n = 55, φ = 54",
          "n = 40, φ = 55"
        ],
        "why": "n = p·q = 55. φ = (p − 1)(q − 1) = 4 × 10 = 40. O zaman d, 3'ün mod 40'taki tersidir, yani 27."
      },
      {
        "q": "Ben bunlardan hangisini güvenle yayımlayabilir?",
        "options": [
          "p ve q",
          "d",
          "φ",
          "n ve e"
        ],
        "why": "Açık anahtar (n, e)'dir. p, q, φ ya da d'nin her biri herkesin özel anahtarı hesaplamasını sağlar."
      }
    ]
  },
  "textbook-rsa": {
    "title": "Ders kitabı RSA'sı kırıktır",
    "summary": "Ham RSA ile şifrelenmiş bir \"evet\"/\"hayır\" oyu, iki cevabı da açık anahtarla şifreleyip karşılaştıran herkes tarafından okunur; OAEP'nin rastgeleliği bunu durdurur.",
    "nodes": {
      "pub": {
        "label": "Seçim açık anahtarı",
        "sub": "(n, e): herkes alabilir"
      },
      "voter": {
        "label": "Seçmen",
        "sub": "\"evet\" oyu verir"
      },
      "enc": {
        "label": "RSA şifrele",
        "sub": "c = m^e mod n, ham"
      },
      "box": {
        "label": "Oy sunucusu",
        "sub": "c'yi saklar"
      },
      "eve": {
        "label": "Eve",
        "sub": "yoldaki oyları görür",
        "tag": "saldırgan"
      },
      "table": {
        "label": "Eve'in tahmin tablosu",
        "sub": "\"evet\" → 5c1f… · \"hayır\" → 0e73…"
      }
    },
    "edges": {
      "e-eve": "kopya",
      "eve-t": "karşılaştır"
    },
    "steps": [
      {
        "title": "RSA ile gizli bir oy",
        "text": [
          "Bir online oylama her oyu seçimin RSA açık anahtarıyla doğrudan formülden şifreliyor: <code>c = m^e mod n</code>, padding yok.",
          "Bu <b>ders kitabı RSA</b>'sıdır (textbook RSA). Yalnızca iki olası mesaj var: \"evet\" ve \"hayır\"."
        ],
        "metrics": [
          {
            "label": "Olası oy",
            "value": "2"
          }
        ],
        "flows": [
          "(n, e)",
          "\"evet\"",
          "5c1f…"
        ]
      },
      {
        "title": "Aynı oy, aynı şifreli metin",
        "text": [
          "Formüle rastgele hiçbir şey girmiyor. Her \"evet\" her seferinde, her seçmen için tam olarak <code>5c1f…</code>'e şifrelenir.",
          "Ders kitabı RSA'sı <b>deterministiktir</b>."
        ],
        "flows": [
          "\"evet\"",
          "5c1f…"
        ],
        "callout": "\"evet\" → 5c1f…, tekrar tekrar"
      },
      {
        "title": "Eve her olası oyu şifreler",
        "text": [
          "Açık anahtar herkese açık, bu yüzden Eve \"evet\" ve \"hayır\"ı kendisi şifreler. İki şifreleme bütün <b>tahmin tablosunu</b> kurar.",
          "Özel anahtara hiç ihtiyacı yok."
        ],
        "metrics": [
          {
            "label": "Eve'in gereken şifrelemesi",
            "value": "2"
          }
        ],
        "flows": [
          "\"evet\", \"hayır\""
        ]
      },
      {
        "title": "Eşleştir, oy açığa çıksın",
        "text": [
          "Eve ağdan bir oyu kopyalar ve tabloda arar: <code>5c1f…</code> \"evet\"tir. Her oy aynı şekilde okunabilir.",
          "Olası mesaj sayısı azsa, deterministik bir şifre bir <b>arama tablosudur</b>."
        ],
        "takeaway": "Deterministik şifreleme + küçük bir mesaj kümesi = gizlilik yok.",
        "subs": {
          "table": "5c1f… = \"evet\" ✓"
        },
        "metrics": [
          {
            "label": "Okunan oy",
            "value": "hepsi"
          }
        ],
        "flows": [
          "5c1f…",
          "eşleşti: \"evet\""
        ]
      },
      {
        "title": "OAEP rastgelelik ekler",
        "text": [
          "<b>OAEP</b> padding'i RSA adımından önce mesaja taze rastgele baytlar karıştırır. Aynı \"evet\" artık her seferinde farklı bir şifreli metin verir.",
          "Eve'in tablosu hiçbir şeyle eşleşmez; OAEP başka kurcalama numaralarını da engeller."
        ],
        "takeaway": "Asla ham RSA kullanma. RSA-OAEP ile şifrele (ve RSA-PSS ile imzala).",
        "subs": {
          "enc": "RSA-OAEP: rastgele padding",
          "table": "91a4… → eşleşme yok"
        },
        "metrics": [
          {
            "label": "Aynı oy, aynı şifreli metin",
            "value": "asla"
          }
        ],
        "flows": [
          "\"evet\"",
          "91a4…",
          "91a4…",
          "eşleşme yok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir hastane her hastanın kan grubunu (8 olası değer) yayımlanmış bir anahtarla ham RSA kullanarak şifreliyor. Hepsini okumak ne kadar zor?",
        "options": [
          "Özel anahtar olmadan imkânsız",
          "Kolay: 8 değerin hepsini şifrele ve karşılaştır",
          "n'yi çarpanlarına ayırmak gerekir",
          "Yalnızca bir kuantum bilgisayarla mümkün"
        ],
        "why": "Ham RSA deterministiktir ve anahtar açıktır, yani 8 şifreleme eksiksiz bir arama tablosu verir."
      },
      {
        "q": "OAEP neyi değiştirir?",
        "options": [
          "Anahtarı uzatır",
          "Açık anahtarı gizler",
          "Her mesaja rastgele baytlar karıştırır, böylece şifreli metinler asla tekrar etmez",
          "RSA'yı AES ile değiştirir"
        ],
        "why": "OAEP, RSA işleminden önce uygulanan rastgele bir padding'dir. Aynı mesaj her seferinde farklı şifreli metin verir, böylece tahmin edip karşılaştırma başarısız olur."
      }
    ]
  },
  "hybrid-encryption": {
    "title": "Hibrit şifreleme",
    "summary": "2 GB'lık bir yedeği birinin RSA açık anahtarına göndermek için veriyi taze bir AES-GCM anahtarıyla şifrele ve RSA'yı yalnızca o 32 baytlık anahtarı sarmak için kullan.",
    "nodes": {
      "backup": {
        "label": "Yedek",
        "sub": "2 GB"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "hızlı, her boyut"
      },
      "key": {
        "label": "AES anahtarı",
        "sub": "32 rastgele bayt"
      },
      "rsa": {
        "label": "RSA-OAEP",
        "sub": "alıcının açık anahtarı"
      },
      "pkg": {
        "label": "Şifreli paket",
        "sub": "boş"
      },
      "rcpt": {
        "label": "Alıcı",
        "sub": "özel anahtar onda"
      }
    },
    "edges": {
      "b-r": "2 GB'ın hepsi?"
    },
    "steps": [
      {
        "title": "RSA 2 GB taşıyamaz",
        "text": [
          "2 GB'lık bir yedeği sana yalnızca bir RSA-2048 açık anahtarı vermiş bir ortağa göndermelisin. SHA-256'lı RSA-OAEP işlem başına en çok <b>190 bayt</b> taşır.",
          "Bu, her biri aynı baytlar üzerinde AES'ten binlerce kat yavaş olan 10 milyondan fazla RSA işlemi eder."
        ],
        "metrics": [
          {
            "label": "RSA-2048 OAEP sınırı",
            "value": "190 bayt"
          },
          {
            "label": "Gereken işlem",
            "value": "> 10 milyon"
          }
        ],
        "flows": [
          "2 GB"
        ]
      },
      {
        "title": "Taze bir AES anahtarı üret",
        "text": [
          "Bunun yerine yalnızca bu yedek için rastgele 256 bitlik bir AES anahtarı üret: güvenli bir rastgele üreteçten 32 bayt.",
          "Bu tek kullanımlık anahtar <b>veri anahtarıdır</b> (data key ya da session key)."
        ],
        "metrics": [
          {
            "label": "Veri anahtarı",
            "value": "32 bayt"
          }
        ]
      },
      {
        "title": "AES-GCM veriyi şifreler",
        "text": [
          "AES-256-GCM 2 GB'ın tamamını veri anahtarıyla şifreler ve 16 baytlık bir tag ekler. AES donanımıyla bu yaklaşık bir saniye sürer.",
          "Yükün çoğunu bu kısım taşır: büyük veri için <b>simetrik</b> hız."
        ],
        "subs": {
          "pkg": "2 GB şifreli metin + tag"
        },
        "flows": [
          "anahtar",
          "2 GB",
          "şifreli metin"
        ]
      },
      {
        "title": "RSA yalnızca anahtarı sarar",
        "text": [
          "Şimdi RSA-OAEP yalnızca 32 baytlık AES anahtarını alıcının açık anahtarıyla şifreler. 256 bayt çıkar: <b>sarılmış anahtar</b> (wrapped key).",
          "Tek bir RSA işlemi, 190 baytlık sınırın epey altında."
        ],
        "takeaway": "Anahtar için asimetrik, veri için simetrik.",
        "subs": {
          "pkg": "2 GB şifreli metin + 256 baytlık sarılmış anahtar"
        },
        "metrics": [
          {
            "label": "RSA işlemi",
            "value": "1"
          },
          {
            "label": "Ek yük",
            "value": "256 + 16 bayt"
          }
        ],
        "flows": [
          "32 B",
          "256 B"
        ]
      },
      {
        "title": "Alıcı tersine çevirir",
        "text": [
          "Alıcının özel anahtarı AES anahtarını açar; AES-GCM tag'i kontrol eder ve 2 GB'ı çözer.",
          "Bu <b>hibrit şifrelemedir</b>; PGP, S/MIME ve bulut \"envelope encryption\"ının arkasındaki desen."
        ],
        "takeaway": "Açık anahtarlı kripto küçük bir sırrı taşır; simetrik bir AEAD veriyi taşır.",
        "subs": {
          "rcpt": "anahtarı açar → 2 GB'ı çözer"
        },
        "flows": [
          "paket"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Hibrit şifrelemede RSA açık anahtarı gerçekte neyi şifreler?",
        "options": [
          "190 baytlık parçalar halinde tüm dosyayı",
          "Yalnızca rastgele bir simetrik anahtarı",
          "Dosyanın hash'ini",
          "AES-GCM tag'ini"
        ],
        "why": "RSA kısa, rastgele veri anahtarını sarar. Verinin kendisi hızlı simetrik AEAD'den geçer."
      },
      {
        "q": "Aynı 2 GB'lık yedeği üç alıcıya gönderiyorsun. En ucuz doğru yaklaşım hangisi?",
        "options": [
          "Yedeği üç AES anahtarıyla üç kez şifrele",
          "Bir AES anahtarıyla bir kez şifrele ve o anahtarı her alıcının RSA anahtarı için bir kez olmak üzere üç kez sar",
          "RSA ile üç kez şifrele",
          "AES anahtarını dosyayla birlikte düz metin olarak gönder"
        ],
        "why": "Toplu şifreleme bir kez yapılır. Her alıcının yalnızca aynı veri anahtarının kendi 256 baytlık sarılmış kopyasına ihtiyacı vardır."
      }
    ]
  }
});
