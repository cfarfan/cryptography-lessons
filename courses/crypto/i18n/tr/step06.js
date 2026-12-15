// Türkçe: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "aes-blocks": {
    "title": "AES 16 baytlık blokları şifreler",
    "summary": "1 MB'lık bir rapor 16 baytlık 65.536 bloğa dönüşür; AES her birini anahtarla 10, 12 ya da 14 turda başka bir 16 baytlık bloğa çevirir.",
    "nodes": {
      "file": {
        "label": "Report.pdf",
        "sub": "1 MB = 1.048.576 bayt"
      },
      "p1": {
        "label": "P1",
        "tag": "16 bayt"
      },
      "p2": {
        "label": "P2"
      },
      "p3": {
        "label": "P3"
      },
      "pd": {
        "label": "…"
      },
      "pn": {
        "label": "P65.536"
      },
      "key": {
        "label": "Anahtar",
        "sub": "128 bit"
      },
      "aes": {
        "label": "AES",
        "sub": "16 bayt girer, 16 çıkar",
        "tag": "blok şifre"
      },
      "rounds": {
        "label": "Bir AES turu",
        "sub": "SubBytes → ShiftRows → MixColumns → AddRoundKey"
      },
      "c1": {
        "label": "C1"
      },
      "c2": {
        "label": "C2"
      },
      "c3": {
        "label": "C3"
      },
      "cd": {
        "label": "…"
      },
      "cn": {
        "label": "C65.536"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "1 MB'lık bir dosya, 16 baytlık bir makine",
        "text": [
          "1 MB'lık bir raporu AES ile şifrelemen gerekiyor. AES hiçbir zaman bir dosya görmez: her seferinde tam olarak 16 bayt (128 bit) alır.",
          "Bu sabit parça <b>blok boyutudur</b>."
        ],
        "metrics": [
          {
            "label": "Dosya",
            "value": "1.048.576 bayt"
          },
          {
            "label": "AES bloğu",
            "value": "16 bayt"
          }
        ]
      },
      {
        "title": "Dosyayı bloklara böl",
        "text": [
          "Dosyayı 16 baytlık <b>bloklara</b> böl: 1.048.576 ÷ 16 = 65.536 tane.",
          "Boyutu 16'nın katı olmayan bir dosyaya padding eklenir ya da padding gerektirmeyen bir mod kullanılır."
        ],
        "metrics": [
          {
            "label": "Blok",
            "value": "65.536"
          }
        ],
        "flows": [
          "böl"
        ]
      },
      {
        "title": "Bir blok girer, bir blok çıkar",
        "text": [
          "P1 bloğu ve anahtar AES'e girer; C1 bloğu çıkar, yine tam 16 bayt.",
          "Bir <b>blok şifre</b> (block cipher), olası 2<sup>128</sup> bloğun hepsinin anahtarlı bir karıştırmasıdır: her anahtar geri alınabilir bir karıştırma seçer, böylece aynı anahtar C1'i yeniden P1'e çevirir."
        ],
        "takeaway": "Giren ve çıkan aynı boyutta; onu yalnızca anahtar geri alabilir.",
        "flows": [
          "P1",
          "anahtar",
          "C1"
        ],
        "callout": "C1 = 3f a9 07 c2 … (16 bayt)"
      },
      {
        "title": "İçeride: aynı tur, tekrar tekrar",
        "text": [
          "AES bir bloğu <b>turlar</b> halinde karıştırır: baytları değiştir, satırları kaydır, sütunları karıştır, bir tur anahtarı ekle. Daha uzun bir anahtar daha çok tur alır.",
          "Blok her anahtar boyutunda 16 bayt kalır; yalnızca anahtar ve tur sayısı değişir."
        ],
        "subs": {
          "key": "128, 192 ya da 256 bit",
          "aes": "AES-128: 10 tur"
        },
        "metrics": [
          {
            "label": "AES-128",
            "value": "10 tur"
          },
          {
            "label": "AES-192",
            "value": "12 tur"
          },
          {
            "label": "AES-256",
            "value": "14 tur"
          }
        ],
        "flows": [
          "tur anahtarları"
        ]
      },
      {
        "title": "Şimdi bunu 65.536 kez yap",
        "text": [
          "Her blok aynı anahtarla aynı AES'ten geçer. CPU'daki AES komutlarıyla bütün megabayt yaklaşık bir milisaniye ya da daha az sürer.",
          "Blokların birbirine nasıl bağlanacağı bir <b>çalışma modunun</b> (mode of operation) işidir: sonraki dersler."
        ],
        "takeaway": "AES 16 baytlık bir makinedir; bir mod onu dosya şifresine çevirir.",
        "metrics": [
          {
            "label": "AES çağrısı",
            "value": "65.536"
          },
          {
            "label": "Çıktı",
            "value": "1.048.576 bayt"
          }
        ],
        "flows": [
          "P2",
          "P3",
          "P65.536",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "AES-128'den AES-256'ya geçiyorsun. Ne değişir?",
        "options": [
          "Blok 32 bayta büyür",
          "Anahtar 256 bite büyür ve turlar 10'dan 14'e çıkar",
          "Şifreli metin iki kat uzar",
          "Hiçbir şey: adlar pazarlama"
        ],
        "why": "AES her zaman 16 baytlık bloklar kullanır. Addaki sayı anahtar boyutudur ve tur sayısını da belirler: 10, 12 ya da 14."
      },
      {
        "q": "64 KB'lık (65.536 bayt) bir mesajda kaç tane 16 baytlık AES bloğu vardır?",
        "options": [
          "4.096",
          "65.536",
          "1.024",
          "16"
        ],
        "why": "Boyutu blok boyutuna böl: 65.536 ÷ 16 = 4.096 blok."
      }
    ]
  },
  "ecb-leaks": {
    "title": "ECB desenleri sızdırır",
    "summary": "ECB modunda blok blok şifrelenen minik bir gülen yüz ikonu gülümsemesini hâlâ gösterir; CTR onu gürültüye çevirir.",
    "nodes": {
      "l00": {
        "label": "00"
      },
      "e00": {
        "label": "c4"
      },
      "t00": {
        "label": "9b"
      },
      "l01": {
        "label": "FF"
      },
      "e01": {
        "label": "7e"
      },
      "t01": {
        "label": "41"
      },
      "l02": {
        "label": "00"
      },
      "e02": {
        "label": "c4"
      },
      "t02": {
        "label": "e7"
      },
      "l03": {
        "label": "FF"
      },
      "e03": {
        "label": "7e"
      },
      "t03": {
        "label": "0d"
      },
      "l04": {
        "label": "00"
      },
      "e04": {
        "label": "c4"
      },
      "t04": {
        "label": "5a"
      },
      "l10": {
        "label": "00"
      },
      "e10": {
        "label": "c4"
      },
      "t10": {
        "label": "c3"
      },
      "l11": {
        "label": "FF"
      },
      "e11": {
        "label": "7e"
      },
      "t11": {
        "label": "28"
      },
      "l12": {
        "label": "00"
      },
      "e12": {
        "label": "c4"
      },
      "t12": {
        "label": "f6"
      },
      "l13": {
        "label": "FF"
      },
      "e13": {
        "label": "7e"
      },
      "t13": {
        "label": "73"
      },
      "l14": {
        "label": "00"
      },
      "e14": {
        "label": "c4"
      },
      "t14": {
        "label": "b0"
      },
      "l20": {
        "label": "00"
      },
      "e20": {
        "label": "c4"
      },
      "t20": {
        "label": "1e"
      },
      "l21": {
        "label": "00"
      },
      "e21": {
        "label": "c4"
      },
      "t21": {
        "label": "8c"
      },
      "l22": {
        "label": "00"
      },
      "e22": {
        "label": "c4"
      },
      "t22": {
        "label": "64"
      },
      "l23": {
        "label": "00"
      },
      "e23": {
        "label": "c4"
      },
      "t23": {
        "label": "d9"
      },
      "l24": {
        "label": "00"
      },
      "e24": {
        "label": "c4"
      },
      "t24": {
        "label": "37"
      },
      "l30": {
        "label": "FF"
      },
      "e30": {
        "label": "7e"
      },
      "t30": {
        "label": "a2"
      },
      "l31": {
        "label": "00"
      },
      "e31": {
        "label": "c4"
      },
      "t31": {
        "label": "5f"
      },
      "l32": {
        "label": "00"
      },
      "e32": {
        "label": "c4"
      },
      "t32": {
        "label": "06"
      },
      "l33": {
        "label": "00"
      },
      "e33": {
        "label": "c4"
      },
      "t33": {
        "label": "eb"
      },
      "l34": {
        "label": "FF"
      },
      "e34": {
        "label": "7e"
      },
      "t34": {
        "label": "91"
      },
      "l40": {
        "label": "00"
      },
      "e40": {
        "label": "c4"
      },
      "t40": {
        "label": "4c"
      },
      "l41": {
        "label": "FF"
      },
      "e41": {
        "label": "7e"
      },
      "t41": {
        "label": "b8"
      },
      "l42": {
        "label": "FF"
      },
      "e42": {
        "label": "7e"
      },
      "t42": {
        "label": "2d"
      },
      "l43": {
        "label": "FF"
      },
      "e43": {
        "label": "7e"
      },
      "t43": {
        "label": "70"
      },
      "l44": {
        "label": "00"
      },
      "e44": {
        "label": "c4"
      },
      "t44": {
        "label": "f3"
      },
      "enc": {
        "label": "AES",
        "sub": "ECB modu"
      }
    },
    "edges": {},
    "groups": {
      "gl": "Düz metin: 25 blok",
      "ge": "ECB şifreli metni",
      "gt": "CTR şifreli metni"
    },
    "steps": [
      {
        "title": "Bloklardan yapılmış bir ikon",
        "text": [
          "İşte minik bir 5×5 ikon. Her hücre bir 16 baytlık bloğu temsil eder: arka plan blokları tamamen <code>00</code> baytlardır, mürekkep blokları tamamen <code>FF</code>.",
          "Yani görüntüde yalnızca iki farklı blok var. Bu <b>tekrar</b> gerçek dosyalarda normaldir."
        ],
        "metrics": [
          {
            "label": "Blok",
            "value": "25"
          },
          {
            "label": "Farklı blok",
            "value": "2"
          }
        ]
      },
      {
        "title": "ECB: her blok kendi başına",
        "text": [
          "En basit mod olan <b>ECB</b> (electronic codebook), her bloğu aynı anahtarla ayrı ayrı şifreler.",
          "Her <code>00</code> bloğu <code>c4…</code>, her <code>FF</code> bloğu <code>7e…</code> olur. Aynı girdi, aynı çıktı, her seferinde."
        ],
        "flows": [
          "00…",
          "c4…"
        ]
      },
      {
        "title": "Gülümseme şifrelemeden sağ çıkar",
        "text": [
          "<code>7e…</code>'yi anahtar olmadan kimse okuyamaz. Ama eşit blokların nerede olduğunu herkes görebilir ve o dış hat <b>sızıntıdır</b>.",
          "Aynısı bir veritabanındaki tekrarlanan kayıtlarda ya da bir dosyadaki sabit header'larda da olur."
        ],
        "takeaway": "ECB baytları gizler ama hangi blokların eşit olduğunu gizlemez.",
        "metrics": [
          {
            "label": "Farklı şifreli blok",
            "value": "2"
          },
          {
            "label": "Gülümseme görünür",
            "value": "evet"
          }
        ]
      },
      {
        "title": "CTR: her konum kendi değerini alır",
        "text": [
          "<b>CTR</b> modunda her blok şifreli metne dönüşmeden önce farklı bir sayaç değeriyle karıştırılır (CBC ise bunun yerine önceki bloğu zincire katar).",
          "16 eşit arka plan bloğu artık birbiriyle alakasız 16 şifreli metne dönüşür. Gülümseme gitti."
        ],
        "subs": {
          "enc": "CTR modu"
        },
        "metrics": [
          {
            "label": "Farklı şifreli blok",
            "value": "25"
          },
          {
            "label": "Gülümseme görünür",
            "value": "hayır"
          }
        ],
        "flows": [
          "00…",
          "1e…"
        ]
      },
      {
        "title": "Kural: asla ECB kullanma",
        "text": [
          "Kütüphaneler hâlâ ECB sunar, çoğu zaman da mod verilmediğinde varsayılan olarak. CTR üzerine kurulu AES-GCM gibi <b>kimlik doğrulamalı bir mod</b> seç."
        ],
        "takeaway": "Eşit düz metin blokları eşit şifreli bloklar vermemeli.",
        "metrics": [
          {
            "label": "ECB",
            "value": "kaçın"
          },
          {
            "label": "GCM",
            "value": "kullan"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir tablo her müşterinin ülkesini tek bir anahtarla AES-ECB ile şifreleyip saklıyor. Tabloyu ele geçiren bir saldırgan ne öğrenebilir?",
        "options": [
          "Hiçbir şey: AES güvenli",
          "Hangi müşterilerin aynı ülkeden olduğunu ve her ülkede kaç kişi olduğunu",
          "Şifreleme anahtarını",
          "Yalnızca satır sayısını"
        ],
        "why": "ECB eşit düz metin bloklarını eşit şifreli bloklara eşler, bu yüzden eşit ülkeler eşit şifreli metinler olarak görünür ve sayılabilir."
      },
      {
        "q": "CTR modu gülümsemeyi neden gizler?",
        "options": [
          "Daha uzun bir anahtar kullanır",
          "Önce görüntüyü sıkıştırır",
          "Her blok konumu farklı bir sayaç alır, böylece eşit bloklar farklı şifrelenir",
          "Arka plan bloklarını atlar"
        ],
        "why": "Sayaç her konumu benzersiz yapar. Farklı konumlardaki eşit düz metin blokları artık eşit şifreli metin üretmez."
      }
    ]
  },
  "ctr-mode": {
    "title": "CTR modu: bir keystream",
    "summary": "CTR bir sayacı şifreleyerek bir keystream üretir ve onu veriyle XOR'lar; böylece bir oynatıcı, ilk 40 dakikaya dokunmadan şifreli bir filmin 40. dakikasına atlayabilir.",
    "nodes": {
      "ctr": {
        "label": "Sayaç bloğu",
        "sub": "nonce ‖ 0"
      },
      "aes": {
        "label": "AES",
        "sub": "aynı anahtar"
      },
      "ks": {
        "label": "Keystream",
        "sub": "blok 0 · 16 bayt"
      },
      "pt": {
        "label": "Film verisi",
        "sub": "düz metin blok 0"
      },
      "xor": {
        "label": "XOR",
        "sub": "bit bit"
      },
      "ct": {
        "label": "Şifreli metin",
        "sub": "blok 0"
      },
      "player": {
        "label": "Video oynatıcı",
        "sub": "40:00'a atla"
      }
    },
    "edges": {
      "pl-c": "atla"
    },
    "steps": [
      {
        "title": "Filmi değil, bir sayacı şifrele",
        "text": [
          "Bir yayın servisi 90 dakikalık, 1,35 GB'lık bir filmi AES ile şifreli saklıyor. <b>CTR modunda</b> AES filmi hiç görmez.",
          "Onun yerine bir sayaç bloğunu şifreler: bu filme özgü bir nonce, ardından 0'dan başlayan bir blok numarası."
        ],
        "metrics": [
          {
            "label": "Film",
            "value": "90 dk · 1,35 GB"
          }
        ],
        "flows": [
          "nonce ‖ 0"
        ]
      },
      {
        "title": "Çıktı bir keystream'dir",
        "text": [
          "AES sayaç bloğunu rastgele görünen 16 bayta çevirir. Anahtarı olmayan kimse onları tahmin edemez.",
          "Bu baytlar <b>keystream</b>'dir: talep üzerine üretilen bir one-time pad."
        ],
        "flows": [
          "nonce ‖ 0",
          "keystream"
        ],
        "callout": "7f 0c 9e 31 … (16 bayt)"
      },
      {
        "title": "Keystream'i veriyle XOR'la",
        "text": [
          "Şifreli metin = film bloğu <b>XOR</b> keystream. XOR, keystream'in 1 olduğu her yerde veri bitini çevirir.",
          "Çözmek aynı işlemdir: şifreli metni aynı keystream ile XOR'la, film geri gelir."
        ],
        "takeaway": "CTR bir blok şifreyi bir akış şifresine (stream cipher) çevirir.",
        "flows": [
          "keystream",
          "film baytları",
          "şifreli metin"
        ],
        "callout": "veri 0110 ⊕ keystream 1100 = 1010"
      },
      {
        "title": "Bloklar birbirini beklemez",
        "text": [
          "Blok 1 sayaç 1'i, blok 2 sayaç 2'yi kullanır ve böyle devam eder. Hiçbir blok diğerine bağlı değil, bu yüzden sekiz CPU çekirdeği aynı anda keystream üretebilir.",
          "CTR <b>paraleldir</b> ve veri padding gerektirmez."
        ],
        "subs": {
          "ctr": "nonce ‖ 0, 1, 2, …",
          "ks": "blok 0, 1, 2, …"
        },
        "metrics": [
          {
            "label": "Film blokları",
            "value": "84.375.000"
          },
          {
            "label": "Gereken sıra",
            "value": "yok"
          }
        ],
        "flows": [
          "1, 2, 3…",
          null
        ]
      },
      {
        "title": "Doğrudan 40. dakikaya atla",
        "text": [
          "İzleyici 40:00'a atlar. Dakikada 15 MB ile bu 600.000.000. bayttır, yani 37.500.000. blok.",
          "Oynatıcı sayacı 37.500.000'e ayarlar ve oradan çözer. İlk 40 dakikaya hiç dokunulmaz. CTR <b>atlanabilir</b> (seekable)."
        ],
        "takeaway": "Her bloğa doğrudan ulaşılabilir: sayacını hesaplaman yeter. Sonraki derste göreceğin gibi nonce asla tekrar etmemeli.",
        "subs": {
          "ctr": "nonce ‖ 37.500.000",
          "ks": "blok 37.500.000",
          "pt": "şifreli blok 37.500.000",
          "xor": "40:00'daki filmi verir"
        },
        "metrics": [
          {
            "label": "Atlanan blok",
            "value": "37.500.000"
          },
          {
            "label": "Önce çözülen",
            "value": "0 bayt"
          }
        ],
        "flows": [
          "40:00",
          "nonce ‖ 37.500.000",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "CTR modunda AES blok şifresinden gerçekte ne geçer?",
        "options": [
          "Düz metin blokları",
          "Önceki bloğun şifreli metni",
          "Nonce ‖ sayaç blokları",
          "Anahtarın kendisi"
        ],
        "why": "CTR keystream üretmek için sayaç bloklarını şifreler; veri AES'in çıktısıyla yalnızca XOR üzerinden buluşur."
      },
      {
        "q": "1,6 GB'lık şifreli bir log CTR kullanıyor. 800.000.000 ile 800.000.015 arasındaki baytlara ihtiyacın var. Hangi bloğu çözersin?",
        "options": [
          "Doğrudan 50.000.000. bloğu",
          "0'dan 50.000.000'e kadar tüm blokları",
          "800.000.000. bloğu",
          "Tüm dosyayı çözmelisin"
        ],
        "why": "800.000.000 ÷ 16 = 50.000.000. Sayacı oraya ayarla ve bir blokluk keystream üret; CTR'nin ondan önceki hiçbir şeye ihtiyacı yok."
      }
    ]
  },
  "nonce-reuse": {
    "title": "Bir nonce'u asla tekrar kullanma",
    "summary": "Bir sohbet uygulaması iki mesajı aynı anahtar ve nonce ile gönderir; şifreli metinleri XOR'lamak keystream'i yok eder ve tahmin edilen bir mesaj diğerini açığa çıkarır.",
    "nodes": {
      "p1": {
        "label": "Mesaj 1",
        "sub": "\"Selam, Ben!\""
      },
      "ks": {
        "label": "Keystream K",
        "sub": "AES-CTR(key, nonce 7)"
      },
      "p2": {
        "label": "Mesaj 2",
        "sub": "\"PIN'im 4417\""
      },
      "c1": {
        "label": "Şifreli metin 1",
        "sub": "C1 = P1 ⊕ K"
      },
      "eve": {
        "label": "Eve",
        "sub": "trafiği kaydeder",
        "tag": "saldırgan"
      },
      "c2": {
        "label": "Şifreli metin 2",
        "sub": "C2 = P2 ⊕ K"
      },
      "res": {
        "label": "C1 ⊕ C2",
        "sub": "= P1 ⊕ P2 (K yok olur)"
      }
    },
    "edges": {
      "p1-c1": "⊕ K",
      "p2-c2": "⊕ K"
    },
    "steps": [
      {
        "title": "Mesaj 1 gönderilir",
        "text": [
          "Bir sohbet uygulaması AES-CTR ile şifreliyor. Mesaj 1, \"Selam, Ben!\", anahtar ve <b>nonce</b> 7'den üretilen keystream K ile XOR'lanır.",
          "Nonce, \"bir kez kullanılan sayı\"dır (number used once). Burada bir bug onu her uygulama yeniden başlatmasından sonra 7'ye sıfırlıyor."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7"
          }
        ],
        "flows": [
          "K",
          "P1"
        ]
      },
      {
        "title": "Uygulama yeniden başlar; yine aynı nonce",
        "text": [
          "Mesaj 2, \"PIN'im 4417\", aynı anahtar ve nonce 7 ile şifrelenir. AES'e aynı girdiler, yani <b>aynı keystream</b> K.",
          "Her şifreli metin tek başına hâlâ okunamaz."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7 (yine)"
          }
        ],
        "flows": [
          "aynı K",
          "P2"
        ]
      },
      {
        "title": "Eve iki şifreli metni de kaydeder",
        "text": [
          "Eve ağda oturur ve C1 ile C2'yi kaydeder. Anahtarı yok ve ikisi de rastgele baytlara benziyor.",
          "Ama iki paket header'ında da aynı nonce'u fark eder: bir <b>nonce tekrarı</b> (nonce reuse)."
        ],
        "subs": {
          "eve": "C1, C2 ve iki kez nonce 7"
        },
        "flows": [
          "C1",
          "C2"
        ]
      },
      {
        "title": "İkisini XOR'la, anahtar kaybolur",
        "text": [
          "Eve C1'i C2 ile XOR'lar. K ⊕ K = 0 olduğundan keystream tamamen yok olur.",
          "Geriye kalan <b>P1 ⊕ P2</b>'dir: iki düz metin birbirine karışmış, içinde hiç anahtar yok."
        ],
        "takeaway": "Bir keystream'i tekrar kullanmak iki mesaj arasındaki şifrelemeyi kaldırır.",
        "flows": [
          "C1 ⊕ C2"
        ],
        "callout": "(P1⊕K) ⊕ (P2⊕K) = P1 ⊕ P2"
      },
      {
        "title": "Bir tahmin diğerini açar",
        "text": [
          "Mesaj 1 uygulamanın standart selamıdır, bu yüzden Eve \"Selam, Ben!\" diye tahmin eder. Onu P1 ⊕ P2 ile XOR'la, P2 çıkar: \"PIN'im 4417\".",
          "Bu bir <b>known-plaintext</b> (bilinen düz metin) saldırısıdır; kısmi tahminler bile eşleşen kısımları açığa çıkarır."
        ],
        "subs": {
          "res": "⊕ \"Selam, Ben!\" = \"PIN'im 4417\""
        },
        "metrics": [
          {
            "label": "Anahtar bulundu",
            "value": "hayır"
          },
          {
            "label": "Mesaj 2 okundu",
            "value": "evet"
          }
        ]
      },
      {
        "title": "Çözüm: her mesajda taze bir nonce",
        "text": [
          "Bir anahtar altında her mesaj için <b>benzersiz bir nonce</b> kullan: yeniden başlatmalarda saklanan bir sayaç ya da rastgele. AES-GCM'in nonce'u 96 bittir; rastgele nonce'larla anahtar başına 2<sup>32</sup> mesajdan sonra dur.",
          "ChaCha20'nin bir çeşidi olan XChaCha20'nin (7. adım) nonce'u 192 bittir, bu yüzden rastgele nonce'lar güvenlidir."
        ],
        "takeaway": "Aynı anahtar + aynı nonce = aynı keystream. Bu çiftin asla tekrar etmesine izin verme.",
        "subs": {
          "ks": "nonce 7, sonra 8, 9, …",
          "c1": "C1 = P1 ⊕ K7",
          "c2": "C2 = P2 ⊕ K8"
        },
        "metrics": [
          {
            "label": "GCM nonce",
            "value": "96 bit"
          },
          {
            "label": "Rastgele nonce sınırı",
            "value": "2³² mesaj/anahtar"
          }
        ],
        "flows": [
          "K7",
          "K8"
        ]
      }
    ],
    "quiz": [
      {
        "q": "İki dosya aynı anahtar ve nonce ile AES-CTR kullanılarak şifrelendi. A dosyasını biliyorsun. B dosyası hakkında ne öğrenebilirsin?",
        "options": [
          "Anahtar olmadan hiçbir şey",
          "Yalnızca uzunluğunu",
          "A'nın kapsadığı her yerde B'nin tamamını",
          "Anahtarın kendisini"
        ],
        "why": "C_A ⊕ C_B = A ⊕ B. Bilinen A'yı XOR'la, A'nın olduğu her bayt için B'yi elde edersin. Anahtar gizli kalır ama artık ona gerek yoktur."
      },
      {
        "q": "Tek bir anahtar altında AES-GCM için hangi nonce düzeni güvenlidir?",
        "options": [
          "Yeniden başlatmalardan sağ çıkması için diskte saklanan bir sayaç",
          "Saniye cinsinden şu anki zaman",
          "Anahtar gizli olduğu için her zaman 0",
          "Mesajın uzunluğu"
        ],
        "why": "Nonce'un yalnızca anahtar başına benzersiz olması gerekir. Kalıcı bir sayaç bunu garanti eder; zaman damgaları aynı saniye içinde, sabitler ise her seferinde tekrar eder."
      }
    ]
  }
});
