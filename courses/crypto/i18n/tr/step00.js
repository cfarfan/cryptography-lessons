// Türkçe: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "crypto-promises": {
    "title": "Kilit, parmak izi, mühür",
    "summary": "Ana, Ben'e kafe Wi-Fi'ı üzerinden $500'lık bir fatura mailler. Eve onu okur, Mallory değiştirir ve her kripto aracı farklı bir saldırıyı durdurur.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "fatura: $500"
      },
      "wifi": {
        "label": "Kafe Wi-Fi",
        "sub": "yakındaki herkes",
        "tag": "ağ"
      },
      "ben": {
        "label": "Ben",
        "sub": "faturaları öder"
      },
      "eve": {
        "label": "Eve",
        "sub": "trafiği okur",
        "tag": "saldırgan"
      },
      "mal": {
        "label": "Mallory",
        "sub": "trafiği değiştirir",
        "tag": "saldırgan"
      },
      "tools": {
        "label": "Alet çantası",
        "sub": "(boş)"
      }
    },
    "edges": {
      "a-w": "fatura",
      "w-b": "fatura",
      "w-e": "kopya",
      "m-w": "değiştir"
    },
    "steps": [
      {
        "title": "Bir fatura açık bir ağdan geçer",
        "text": [
          "Ana, Ben'e bir fatura gönderir: banka hesabına $500 öde. Fatura, yakındaki herkesin paketleri görebileceği ya da değiştirebileceği kafe Wi-Fi'ından geçer.",
          "Kriptografi birkaç ayrı <b>söz</b> verir. Her birinin hangi saldırıyı durdurduğuna bakalım."
        ],
        "metrics": [
          {
            "label": "Fatura",
            "value": "$500"
          }
        ],
        "flows": [
          "$500",
          "$500"
        ]
      },
      {
        "title": "Eve her şeyi okur",
        "text": [
          "Eve sadece dinler. Faturayı kopyalar ve artık Ana'nın banka hesabını ve müşterilerinin kim olduğunu bilir.",
          "Bozulan söz <b>gizlilik</b>tir: onu yalnızca Ana ve Ben okuyabilmeli."
        ],
        "metrics": [
          {
            "label": "Gizlilik",
            "value": "bozuldu"
          }
        ],
        "flows": [
          "$500",
          "kopya"
        ],
        "callout": "$500'ı IBAN DE89 3704… hesabına öde"
      },
      {
        "title": "Mallory tutarı değiştirir",
        "text": [
          "Mallory daha kötüdür: araya oturur ve $500'ı kendi hesap numarasıyla $5.000 olarak yeniden yazar.",
          "Ben bunu fark edemez. Bozulan söz <b>bütünlük</b>tür: mesaj tam gönderildiği gibi ulaşır."
        ],
        "metrics": [
          {
            "label": "Bütünlük",
            "value": "bozuldu"
          },
          {
            "label": "Ben öder",
            "value": "$5.000"
          }
        ],
        "flows": [
          "$500",
          "değiştir",
          "$5.000"
        ]
      },
      {
        "title": "Kilit: şifreleme",
        "text": [
          "Ana ve Ben gizli bir anahtarı paylaşır. Ana faturayı onunla karıştırır: <b>şifreleme</b>. Eve artık yalnızca gürültü kopyalar.",
          "Dikkat: kilit içeriği gizler ama tek başına kimsenin onu kurcalamadığını kanıtlamaz."
        ],
        "subs": {
          "ana": "anahtarla şifreler",
          "eve": "yalnızca gürültü görür",
          "tools": "kilit: gizlilik"
        },
        "metrics": [
          {
            "label": "Gizlilik",
            "value": "korundu"
          }
        ],
        "flows": [
          "9f3a…",
          "9f3a…"
        ],
        "callout": "9f3a 1c77 e0b2 … (gürültü)"
      },
      {
        "title": "Parmak izi: bir hash",
        "text": [
          "Ana faturanın bir <b>hash</b>'ini, kısa bir parmak izini ekler. Faturadaki her değişiklik onu da değiştirir.",
          "Ama hash'i herkes hesaplayabilir. Mallory tutarı değiştirir, yeni bir parmak izi hesaplar ve Ben'in kontrolü yine geçer."
        ],
        "subs": {
          "tools": "kilit: gizlilik · hash: değişiklik"
        },
        "metrics": [
          {
            "label": "Kazara değişiklik",
            "value": "yakalandı"
          },
          {
            "label": "Mallory",
            "value": "durmadı"
          }
        ],
        "flows": [
          "$5.000 + yeni hash",
          "kontrol geçer"
        ]
      },
      {
        "title": "Mühür: bir MAC ya da imza",
        "text": [
          "Mühür, yalnızca anahtar sahibinin yapabildiği bir parmak izidir. Bir <b>MAC</b> paylaşılan anahtarı tag'e katar; dijital imza ise Ana'nın özel anahtarını kullanır.",
          "Mallory $5.000 için mührü yeniden hesaplayamaz, bu yüzden Ben değişikliği reddeder."
        ],
        "takeaway": "Değiştirip yeniden hesaplayabilen bir saldırganı yalnızca anahtarlı bir mühür durdurur.",
        "subs": {
          "ben": "kötü mührü reddeder",
          "mal": "değişiklik reddedildi",
          "tools": "kilit: gizlilik · hash: değişiklik · mühür: gönderen"
        },
        "metrics": [
          {
            "label": "Bütünlük",
            "value": "korundu"
          },
          {
            "label": "Kimlik doğruluğu",
            "value": "korundu"
          }
        ],
        "flows": [
          "$5.000, eski mühür",
          "mühür tutmaz"
        ]
      },
      {
        "title": "Her araç bir sözü tutar",
        "text": [
          "HTTPS gibi gerçek sistemler üçünü birleştirir: gizlilik için şifrele, bütünlük ve kaynak için mühürle.",
          "Bir araç seçerken önce <b>hangi söze</b> ihtiyacın olduğunu sor. Kripto hatalarının çoğu, mühür gereken yerde kilit kullanmaktan ya da tam tersinden doğar."
        ],
        "takeaway": "Kilit gizler, parmak izi değişikliği fark eder, mühür kimin gönderdiğini kanıtlar.",
        "subs": {
          "ben": "$500 öder"
        },
        "metrics": [
          {
            "label": "Gizlilik",
            "value": "kilit"
          },
          {
            "label": "Bütünlük",
            "value": "mühür"
          },
          {
            "label": "Kaynak",
            "value": "mühür"
          }
        ],
        "flows": [
          "kilitli + mühürlü",
          "$500"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir şirket yedeklerini şifreliyor ama hiç MAC ya da imza eklemiyor. Hangi saldırı ÖNLENMEZ?",
        "options": [
          "Birinin yedek dosyaları okuması",
          "Birinin yedek dosyaları sessizce değiştirmesi",
          "Birinin dosya içeriğini şifreli metinden tahmin etmesi"
        ],
        "why": "Şifreleme gizlilik sağlar. Değişiklikleri fark etmek bütünlük koruması ister: bir MAC, bir imza ya da kimlik doğrulamalı bir şifre."
      },
      {
        "q": "Bir indirme sayfası dosyanın yanında bir SHA-256 hash'i listeliyor; ikisi de aynı hacklenmiş sunucudan geliyor. Hash neyi kanıtlar?",
        "options": [
          "Dosyanın orijinal olduğunu",
          "İşe yarar hiçbir şeyi: saldırgan ikisini de değiştirebilir",
          "Sunucunun gerçek olduğunu"
        ],
        "why": "Hash'in anahtarı yoktur; dosyayı değiştirebilen biri ona uyan bir hash de yayınlayabilir. Kaynağı kanıtlamak bir mühür ister: bir MAC ya da bir imza."
      }
    ]
  },
  "kerckhoffs": {
    "title": "Gizli anahtar, açık tasarım",
    "summary": "Saldırganın elinde AES'in tam spesifikasyonu ve şifreli metin var; yalnızca 128 bitlik anahtar eksik ve her anahtarı denemek yaklaşık 10¹⁹ yıl sürer.",
    "nodes": {
      "design": {
        "label": "AES tasarımı",
        "sub": "yayımlanmış, incelenmiş",
        "tag": "açık"
      },
      "key": {
        "label": "Gizli anahtar",
        "sub": "128 rastgele bit",
        "tag": "gizli"
      },
      "enc": {
        "label": "Şifrele",
        "sub": "AES-128",
        "tag": "şifre"
      },
      "ct": {
        "label": "Şifreli metin",
        "sub": "açıkta gönderilir"
      },
      "atk": {
        "label": "Saldırgan",
        "sub": "AES'i bilir, anahtarı değil",
        "tag": "saldırgan"
      },
      "rig": {
        "label": "Kırma makinesi",
        "sub": "10¹² anahtar / saniye",
        "tag": "saldırgan"
      }
    },
    "edges": {
      "d-e": "algoritma",
      "k-e": "anahtar",
      "e-c": "şifreli metin",
      "d-a": "spec'i okur",
      "r-c": "anahtar dene"
    },
    "steps": [
      {
        "title": "İki girdi: tasarım ve anahtar",
        "text": [
          "AES gibi bir şifrenin iki parçası vardır: herkese açık olan algoritma ve yalnızca senin bildiğin bir anahtar.",
          "<b>Kerckhoffs ilkesi</b>: anahtar dışında her şey açık olsa bile bir sistem güvenli kalmalıdır."
        ],
        "metrics": [
          {
            "label": "Açık",
            "value": "algoritma"
          },
          {
            "label": "Gizli",
            "value": "yalnız anahtar"
          }
        ],
        "flows": [
          "AES",
          "anahtar",
          "9f3a…"
        ]
      },
      {
        "title": "Saldırganın tasarımı bildiğini varsay",
        "text": [
          "Saldırgan AES spesifikasyonunu okur, açık kaynak kodu indirir ve şifreli metni yakalar. Sorun değil.",
          "Bunun yerine algoritmayı gizlemek, yani <b>gizlilik yoluyla güvenlik</b> (security through obscurity), biri onu tersine mühendislikle çözünce çöker; gizli bir tasarım da hiçbir zaman açık incelemeden geçmez."
        ],
        "flows": [
          "spec"
        ],
        "callout": "Spec bende, kod bende, şifreli metin bende. Anahtar yok."
      },
      {
        "title": "Geriye kalan tek şey: anahtarı tahmin et",
        "text": [
          "AES'te bir kusur yoksa tek saldırı <b>brute force</b>'tur: şifreli metin anlamlı bir şeye çözülene kadar anahtarları tek tek dene.",
          "Bu makine her saniye bir trilyon (10¹²) anahtar dener."
        ],
        "metrics": [
          {
            "label": "Olası anahtar",
            "value": "2¹²⁸ ≈ 3,4×10³⁸"
          },
          {
            "label": "Hız",
            "value": "10¹² / s"
          }
        ],
        "flows": [
          "anahtar #1",
          "anahtar #2",
          "anahtar #3"
        ]
      },
      {
        "title": "10¹⁹ yıl",
        "text": [
          "Saniyede 10¹² hızla 3,4×10³⁸ anahtar, yaklaşık 3,4×10²⁶ saniye eder: hepsini denemek kabaca <b>10¹⁹ yıl</b>.",
          "Evren yaklaşık 1,4×10¹⁰ yaşında. Böyle bir milyar makine bile on milyar yıla ihtiyaç duyar."
        ],
        "takeaway": "128 bitlik bir anahtar brute force ile kırılamaz. Saldırganlar başka zayıflıklar arar.",
        "metrics": [
          {
            "label": "Hepsini denemek",
            "value": "≈ 10¹⁹ yıl"
          },
          {
            "label": "Evrenin yaşı",
            "value": "1,4×10¹⁰ yıl"
          }
        ],
        "flows": [
          "hâlâ deniyor"
        ]
      },
      {
        "title": "40 bitlik bir anahtar bir saniyede düşer",
        "text": [
          "1990'larda ABD ihracat kuralları bazı ürünleri 40 bitlik anahtarlarla sınırladı; buna <b>export-grade</b> kripto denir.",
          "2⁴⁰ yaklaşık 1,1×10¹² anahtardır: aynı makine hepsini yaklaşık bir saniyede dener."
        ],
        "subs": {
          "key": "40 bit (export grade)"
        },
        "metrics": [
          {
            "label": "Olası anahtar",
            "value": "2⁴⁰ ≈ 1,1×10¹²"
          },
          {
            "label": "Hepsini denemek",
            "value": "≈ 1 saniye"
          }
        ],
        "flows": [
          "buldum"
        ]
      },
      {
        "title": "Her bit işi ikiye katlar",
        "text": [
          "40 bitten 128 bite geçmek saldırıyı 3 kat zorlaştırmaz: 2⁸⁸ kat zorlaştırır, çünkü her ek bit anahtar sayısını <b>ikiye katlar</b>.",
          "Yani tasarımı açık, anahtarı gizli ve uzun tut."
        ],
        "takeaway": "Açık algoritma, gizli anahtar, uzun anahtar.",
        "subs": {
          "key": "128 rastgele bit"
        },
        "metrics": [
          {
            "label": "40 → 128 bit",
            "value": "2⁸⁸ × daha çok iş"
          }
        ],
        "flows": [
          "128 bit anahtar",
          "9f3a…"
        ]
      }
    ],
    "quiz": [
      {
        "q": "DES 56 bitlik anahtarlar kullanır. Saniyede 10¹² anahtarla hepsini denemek kabaca ne kadar sürer?",
        "options": [
          "Yaklaşık 20 saat",
          "Yaklaşık 2.000 yıl",
          "Yaklaşık 10¹⁹ yıl",
          "Yaklaşık bir saniye"
        ],
        "why": "2⁵⁶ ≈ 7,2×10¹⁶ anahtar ÷ saniyede 10¹² ≈ 72.000 saniye, yaklaşık 20 saat. DES bu yüzden emekliye ayrıldı."
      },
      {
        "q": "Bir satıcı diyor ki: \"Şifremiz tescilli ve gizli, bu yüzden AES'ten daha güvenli.\" En iyi cevap hangisi?",
        "options": [
          "Katılıyorum: saldırganlar göremedikleri şeye saldıramaz",
          "Gizli bir tasarım er geç sızar ve hiç açıkça incelenmemiştir; yalnızca anahtar gizli olmalı",
          "Yalnızca anahtarı 128 bitten uzunsa"
        ],
        "why": "Kerckhoffs ilkesi: saldırganın algoritmayı bildiğini varsay. Açık, iyi incelenmiş şifrelere tam da birçok uzman onları kıramadığı için güvenilir."
      }
    ]
  }
});
