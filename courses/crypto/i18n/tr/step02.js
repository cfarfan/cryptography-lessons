// Türkçe: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hmac": {
    "title": "HMAC: anahtarlı bir hash",
    "summary": "Bir ödeme sağlayıcısı her webhook'u HMAC-SHA256 ve paylaşılan bir sırla imzalar, böylece sunucun sahte \"sipariş ödendi\" mesajlarını reddedebilir.",
    "nodes": {
      "prov": {
        "label": "Ödeme sağlayıcısı",
        "sub": "webhook gönderir"
      },
      "shop": {
        "label": "Senin sunucun",
        "sub": "POST /webhook"
      },
      "key": {
        "label": "Webhook sırrı",
        "sub": "whsec_… bir kez paylaşılır",
        "tag": "gizli"
      },
      "atk": {
        "label": "Saldırgan",
        "sub": "URL'ini bilir",
        "tag": "saldırgan"
      }
    },
    "edges": {
      "p-s": "sipariş ödendi",
      "a-s": "sahte webhook"
    },
    "steps": [
      {
        "title": "\"Sipariş 1042 ödendi\"",
        "text": [
          "Bir müşteri $80 ödediğinde sağlayıcı sunucunu çağırır: 1042 numaralı siparişin ödendiğini söyleyen bir <b>webhook</b>. Sunucun da ürünleri kargolar.",
          "Ama o URL herkese açık. Mesajın sağlayıcıdan geldiğini nereden bileceksin?"
        ],
        "metrics": [
          {
            "label": "Sipariş",
            "value": "1042"
          },
          {
            "label": "Tutar",
            "value": "$80"
          }
        ],
        "flows": [
          "1042 ödendi $80"
        ]
      },
      {
        "title": "Düz bir hash hiçbir şey kanıtlamaz",
        "text": [
          "Header'da gövdenin SHA-256'sı olduğunu varsay. Saldırgan \"sipariş 1043 ödendi\" yazar, hash'ini alır ve ikisini birlikte gönderir.",
          "Kontrolün geçer, çünkü hash'in <b>sırrı yoktur</b>: herkes onu herhangi bir mesaj için hesaplayabilir."
        ],
        "metrics": [
          {
            "label": "Hash kontrolü",
            "value": "geçer"
          },
          {
            "label": "Kargolanan ürün",
            "value": "bedava"
          }
        ],
        "flows": [
          "1043 ödendi + sha256"
        ]
      },
      {
        "title": "Paylaşılan bir sır kat",
        "text": [
          "Webhook'ları kurarken sağlayıcı sana yalnızca ikinizin bildiği bir sır verir.",
          "Artık her webhook <b>HMAC</b>-SHA256(sır, gövde) taşır: sır ya da gövdenin herhangi bir baytı değişirse tamamen değişen 32 baytlık bir tag."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "32 bayt"
          }
        ],
        "flows": [
          "sır",
          "sır",
          "gövde + tag"
        ],
        "callout": "X-Signature: 5d1e…c09a"
      },
      {
        "title": "Yeniden hesapla ve karşılaştır",
        "text": [
          "Sunucun, gelen gövdenin HMAC-SHA256'sını kendi sır kopyasıyla hesaplar.",
          "Header'dakiyle aynı tag: gövde bir sır sahibinden geldi ve değiştirilmedi. O tag bir <b>MAC</b>'tir, yani message authentication code (mesaj doğrulama kodu)."
        ],
        "takeaway": "HMAC tag'i = gönderenin paylaşılan anahtarı bildiğinin kanıtı.",
        "subs": {
          "shop": "tag eşleşir: kargola"
        },
        "flows": [
          "1042 ödendi $80"
        ]
      },
      {
        "title": "Sahtecilik başarısız olur",
        "text": [
          "Saldırgan \"sipariş 1043 ödendi\"yi yine gönderir, bu sefer uydurma bir tag'le. Sır olmadan doğru 256 bitlik tag'i tahmin etme şansı yaklaşık <b>2⁻²⁵⁶</b>'dır.",
          "Tag'ler farklı, bu yüzden sunucun 401 döner ve hiçbir şey kargolamaz."
        ],
        "takeaway": "Hash: herkes üretebilir. HMAC: yalnızca anahtar sahipleri.",
        "subs": {
          "shop": "tag uyuşmaz: 401"
        },
        "metrics": [
          {
            "label": "Sahte webhook'lar",
            "value": "reddedildi"
          },
          {
            "label": "Gerçek webhook'lar",
            "value": "kabul edildi"
          }
        ],
        "flows": [
          "1043 + tahmini tag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir iç servis mesajları HMAC ile imzalıyor. Üçüncü bir taraf daha sonra bir mesajı alıcının değil servisin yazdığını kanıtlamak istiyor. HMAC bunu sağlar mı?",
        "options": [
          "Evet, tag onu servisin yazdığını kanıtlar",
          "Hayır: iki taraf da aynı anahtarı tutar, yani tag'i ikisi de üretmiş olabilir",
          "Evet, SHA-256 yerine SHA-512 kullanılırsa"
        ],
        "why": "Bir MAC kaynağı yalnızca anahtar sahipleri arasında kanıtlar. Bunu dışarıdakilere kanıtlamak, özel anahtarın yalnızca gönderende olduğu bir dijital imza ister."
      },
      {
        "q": "Hangi header değeri sahte webhook'ları durdurur?",
        "options": [
          "SHA-256(gövde)",
          "HMAC-SHA256(sır, gövde)",
          "Bir \"From\" header'ında sağlayıcının adı",
          "Rastgele bir istek ID'si"
        ],
        "why": "Kaynağı yalnızca saldırganın sahip olmadığı bir sırra bağlı bir değer kanıtlayabilir. Geri kalan her şey kopyalanabilir ya da yeniden hesaplanabilir."
      }
    ]
  },
  "length-extension": {
    "title": "Neden hash(anahtar + mesaj) olmaz",
    "summary": "Bir API \"amount=10\"u SHA-256(anahtar ‖ mesaj) ile imzalar. Anahtarı hiç görmeyen bir saldırgan \"&admin=true\" ekler ve yine de geçerli bir tag hesaplar.",
    "nodes": {
      "cli": {
        "label": "İstemci",
        "sub": "imzalı istek"
      },
      "api": {
        "label": "API sunucusu",
        "sub": "tag = sha256(key‖msg)"
      },
      "atk": {
        "label": "Saldırgan",
        "sub": "anahtar yok",
        "tag": "saldırgan"
      },
      "st": {
        "label": "SHA-256 durumu",
        "sub": "digest = son durum",
        "tag": "iç yapı"
      }
    },
    "edges": {
      "c-a": "mesaj + tag",
      "c-x": "izler",
      "x-s": "devam et",
      "s-a": "sahte"
    },
    "steps": [
      {
        "title": "Ev yapımı bir MAC",
        "text": [
          "Bir API istekleri tag = SHA-256(anahtar ‖ mesaj) ile kontrol eder; anahtar başa yapıştırılmıştır. Güvenli görünür: anahtar olmadan kimse tag'i hesaplayamaz.",
          "Buna <b>secret-prefix MAC</b> denir ve kırıktır."
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "sha256(anahtar ‖ \"amount=10\") = 9b74…"
      },
      {
        "title": "Saldırgan imzalı bir isteği görür",
        "text": [
          "Saldırgan <b>bir mesajı ve onun tag'ini</b> ele geçirir: kendi hesabından, bir log dosyasından ya da bir proxy'den. Anahtar gizli kalır.",
          "SHA-256'nın nasıl kurulduğu yüzünden ihtiyacı olan tek şey budur."
        ],
        "metrics": [
          {
            "label": "Saldırgan bilir",
            "value": "mesaj + tag"
          },
          {
            "label": "Anahtar",
            "value": "bilinmiyor"
          }
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "mesaj \"amount=10\", tag 9b74…, anahtar ???"
      },
      {
        "title": "Digest, makinenin durumudur",
        "text": [
          "SHA-256 girdiyi 64 baytlık bloklar halinde yer ve bloktan bloğa 256 bitlik bir durum taşır. Bu tasarıma <b>Merkle–Damgård</b> denir.",
          "Son digest tam olarak o durumdur. Yani 9b74… tag'i saldırgana hash'lemenin nerede durduğunu söyler."
        ],
        "flows": [
          "9b74… yükle"
        ]
      },
      {
        "title": "Hash'lemeye devam: geçerli sahte bir tag",
        "text": [
          "Saldırgan o durumdan devam eder ve daha fazla bayt hash'ler: SHA-256'nın padding'i, sonra \"&admin=true\". Sonuç, daha uzun mesaj için doğru tag'dir.",
          "Bu <b>length extension</b> yalnızca anahtar uzunluğunun tahminini ister; birkaç deneme de bunu karşılar."
        ],
        "subs": {
          "api": "tag geçerli: admin!"
        },
        "metrics": [
          {
            "label": "Anahtar gerekli",
            "value": "hayır"
          },
          {
            "label": "Sahte tag",
            "value": "kabul edildi"
          }
        ],
        "flows": [
          "…&admin=true · c41e…"
        ]
      },
      {
        "title": "Gerçekten oldu: Flickr, 2009",
        "text": [
          "Flickr'ın API'si çağrıları sır ‖ parametreler'in MD5 hash'iyle imzalıyordu. 2009'da araştırmacılar Duong ve Rizzo tam bu saldırıyla imzalı çağrılar uydurdu.",
          "Bu şekilde kullanıldığında MD5, SHA-1, SHA-256 ve SHA-512'nin hepsi <b>savunmasızdır</b>."
        ],
        "metrics": [
          {
            "label": "Flickr API",
            "value": "2009"
          }
        ],
        "flows": [
          "devam et",
          "sahte çağrı"
        ]
      },
      {
        "title": "Çözüm: HMAC kullan",
        "text": [
          "<b>HMAC</b> iki kez hash'ler: anahtar ve mesajın iç hash'i, sonra yine anahtarla bir dış hash. Tag, iç durum hakkında işe yarar hiçbir şey açığa vurmayan dış digest'tir.",
          "İçeride aynı SHA-256, ama extension saldırıları başarısız olur."
        ],
        "takeaway": "Bir MAC'i asla hash(anahtar ‖ mesaj) olarak kurma. HMAC kullan.",
        "subs": {
          "api": "HMAC-SHA256: reddedildi"
        },
        "metrics": [
          {
            "label": "Sahte tag",
            "value": "reddedildi"
          }
        ],
        "flows": [
          "sahte çağrı"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir takım arkadaşın login cookie'leri için tag = SHA-256(sır + userId) öneriyor. Asıl sorun nedir?",
        "options": [
          "SHA-256 cookie'ler için çok yavaş",
          "Saldırgan veriyi uzatıp sır olmadan geçerli bir tag hesaplayabilir",
          "Tag çok kısa",
          "Hiçbir şey, sır uzun olduğu sürece"
        ],
        "why": "Merkle–Damgård hash'iyle secret-prefix hash'leme, sırrın uzunluğu ne olursa olsun length extension'a izin verir. Standart çözüm HMAC-SHA256'dır."
      }
    ]
  },
  "constant-time-compare": {
    "title": "Tag'leri sabit zamanda karşılaştır",
    "summary": "Bir sunucu HMAC tag'lerini erken çıkan bir karşılaştırmayla kontrol eder ve yanıt süresi saldırgana kaç baytın doğru olduğunu, her seferinde bir bayt, söyler.",
    "nodes": {
      "atk": {
        "label": "Saldırgan",
        "sub": "tahmini tag'ler yollar",
        "tag": "saldırgan"
      },
      "srv": {
        "label": "Tag kontrolü",
        "sub": "ilk farkta durur"
      },
      "clk": {
        "label": "Kronometre",
        "sub": "binlerce denemeyi ortalar"
      },
      "tag": {
        "label": "Ele geçen tag",
        "sub": "?? ?? ?? … (32 bayt)"
      }
    },
    "edges": {
      "a-s": "tahmin",
      "s-a": "401",
      "a-c": "süreyi ölç"
    },
    "steps": [
      {
        "title": "Bildiğin \"==\" erken durur",
        "text": [
          "Sunucu sahte bir isteğin HMAC tag'ini normal bir karşılaştırmayla kontrol eder. 32 baytı soldan sağa gezer ve ilk farkta döner: bir <b>erken çıkış</b>.",
          "Cevap her seferinde doğru. Ama her zaman aynı sürede değil."
        ],
        "flows": [
          "00 00 00…",
          "401"
        ],
        "callout": "bayt 1: 00 ≠ a7 → dur"
      },
      {
        "title": "Süre ne kadar ilerlediğini sızdırır",
        "text": [
          "İlk bayt doğruysa döngü bir adım daha uzun sürer. Fark küçücüktür, nanosaniyeler, ama binlerce istek üzerinden ortalandığında ağ gürültüsünün içinden görünür.",
          "Zaman yoluyla sızan bilgiye <b>timing side channel</b> denir."
        ],
        "metrics": [
          {
            "label": "1. bayt yanlış",
            "value": "daha hızlı"
          },
          {
            "label": "1. bayt doğru",
            "value": "biraz daha yavaş"
          }
        ],
        "flows": [
          "tahmin",
          "401",
          "Δt"
        ]
      },
      {
        "title": "Bayt 1: 256 değerin hepsini dene",
        "text": [
          "Saldırgan yalnızca ilk baytı değiştirerek tag'in 256 sürümünü, her birini birçok kez gönderir. En yavaşı, a7, doğrudur.",
          "Bir baytı <b>anahtar olmadan</b> öğrendi."
        ],
        "subs": {
          "tag": "a7 ?? ?? … (32 bayt)"
        },
        "metrics": [
          {
            "label": "Bayt 1 için tahmin",
            "value": "256"
          }
        ],
        "flows": [
          "a5",
          "a6",
          "a7",
          "a7 en yavaş"
        ]
      },
      {
        "title": "Sonra sonraki bayt, sonra bir sonraki",
        "text": [
          "a7 sabitken bayt 2 aynı yolla bulunur: 3f. Sonra bayt 3, ve böyle devam eder.",
          "Bu, 2²⁵⁶ yerine yaklaşık 32 × 256 = 8.192 tahmin eder (gürültüyü yenmek için tekrarlar çarpı). Saldırı <b>bayt bayt</b> çalışır."
        ],
        "subs": {
          "tag": "a7 3f 9c 02 … (32 bayt)"
        },
        "metrics": [
          {
            "label": "Bayt bayt",
            "value": "≈ 8.192 tahmin"
          },
          {
            "label": "Kör tahmin",
            "value": "2²⁵⁶"
          }
        ],
        "flows": [
          "a7 3f ??",
          "401 (daha yavaş)"
        ]
      },
      {
        "title": "Çözüm: her zaman her baytı kontrol et",
        "text": [
          "Bir <b>sabit zamanlı karşılaştırma</b> (constant-time compare), nerede farklı olurlarsa olsunlar 32 baytın hepsine bakar; böylece yanlış bir tag her zaman aynı süreyi alır.",
          "Kütüphanedekini kullan: Python'da hmac.compare_digest, Node.js'te crypto.timingSafeEqual, Java'da MessageDigest.isEqual."
        ],
        "takeaway": "MAC'leri asla == ile değil, sabit zamanlı bir karşılaştırmayla doğrula.",
        "subs": {
          "srv": "32 baytın hepsine bakar",
          "tag": "?? ?? ?? … (32 bayt)"
        },
        "metrics": [
          {
            "label": "Zaman sızıntısı",
            "value": "yok"
          }
        ],
        "flows": [
          "tahmin",
          "401",
          "Δt = 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Node.js kodun bir HMAC'i kontrol etmek için `if (receivedTag === expectedTag)` yapıyor. Neyi değiştirmelisin?",
        "options": [
          "Hiçbir şeyi: === tam eşleşmedir",
          "İki buffer üzerinde crypto.timingSafeEqual kullan",
          "HMAC-SHA256'dan HMAC-SHA512'ye geç",
          "Her yanıttan önce rastgele bir gecikme ekle"
        ],
        "why": "=== ilk farklı karakterde durup zamanlamayı sızdırabilir. Sabit zamanlı bir karşılaştırma sızıntıyı kaldırır; rastgele gecikmeler yalnızca ortalamayla silinen gürültü ekler."
      }
    ]
  }
});
