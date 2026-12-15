// Türkçe: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "csprng": {
    "title": "Güvenli rastgelelik vs Math.random",
    "summary": "Bir site parola sıfırlama token'larını Math.random ile üretiyor. Saldırgan kendi hesabı için birkaç tane ister, üretecin durumunu çözer ve kurbanın token'ını tahmin eder.",
    "nodes": {
      "atk": {
        "label": "Saldırgan",
        "sub": "onun da hesabı var",
        "tag": "saldırgan"
      },
      "vic": {
        "label": "Ana",
        "sub": "sıfırlama mailleri alır"
      },
      "app": {
        "label": "Sıfırlama servisi",
        "sub": "token = Math.random()"
      },
      "prng": {
        "label": "PRNG durumu",
        "sub": "128 bit, bir formül",
        "tag": "genel PRNG"
      },
      "os": {
        "label": "OS CSPRNG",
        "sub": "donanım entropisi",
        "tag": "güvenli"
      },
      "sol": {
        "label": "Durum çözücü",
        "sub": "algoritmayı bilir"
      }
    },
    "edges": {
      "p-a": "next()",
      "o-a": "32 bayt",
      "a-v": "token maili",
      "x-a": "sıfırla",
      "a-x": "token",
      "x-s": "3 token"
    },
    "steps": [
      {
        "title": "Rastgele görünen token'lar",
        "text": [
          "Parolanı mı unuttun? Site, Math.random() ile üretilmiş bir token içeren bir sıfırlama linki mailler. Rastgele görünür: k3f9q2xw….",
          "Ama Math.random bir <b>PRNG</b>'dir: küçük bir iç durumu bir sonraki sayıya çeviren sabit bir formül. Sırlar için değil, oyunlar ve simülasyonlar için yapıldı."
        ],
        "flows": [
          "next()",
          "k3f9q2xw…"
        ]
      },
      {
        "title": "Saldırgan birkaç token toplar",
        "text": [
          "Saldırgan kendi hesabında üç kez \"parolamı unuttum\"a tıklar ve üç token alır.",
          "Her token üretecin <b>çıktısından</b> bir dilimdir ve çıktılar doğrudan gizli duruma bağlıdır."
        ],
        "metrics": [
          {
            "label": "Görülen token",
            "value": "3"
          }
        ],
        "flows": [
          "sıfırla",
          "next()",
          "token 1, 2, 3"
        ]
      },
      {
        "title": "Gizli durumu çöz",
        "text": [
          "Algoritma herkese açık (V8 xorshift128+ kullanır). Bir çözücü bu üç token'ı üreten tek 128 bitlik durumu bulur. Buna <b>durum kurtarma</b> (state recovery) denir.",
          "Bundan sonra saldırgan gelecekteki her çıktıyı hesaplayabilir."
        ],
        "metrics": [
          {
            "label": "Gizli durum",
            "value": "çözüldü"
          }
        ],
        "flows": [
          "3 token",
          "durum bulundu"
        ]
      },
      {
        "title": "Ana'nın token'ını tahmin et",
        "text": [
          "Saldırgan Ana'nın hesabı için bir sıfırlama ister. Site ona bir sonraki çıktıyı mailler; saldırgan onu zaten hesaplamıştır.",
          "Ana maili okumadan sıfırlama linkini açar. Bu bir <b>hesap ele geçirme</b>dir (account takeover)."
        ],
        "metrics": [
          {
            "label": "Ana'nın hesabı",
            "value": "ele geçirildi"
          }
        ],
        "flows": [
          "ana'yı sıfırla",
          "p8d1m0zr…",
          "p8d1m0zr…"
        ],
        "callout": "Tahmin edilen sonraki token: p8d1m0zr…"
      },
      {
        "title": "OS CSPRNG'sini kullan",
        "text": [
          "Bir <b>CSPRNG</b> (kriptografik olarak güvenli PRNG), işletim sistemi tarafından donanım gürültüsüyle beslenir ve geçmiş çıktıların gelecektekiler hakkında hiçbir şey açığa vurmayacağı şekilde tasarlanmıştır.",
          "Node.js'te crypto.randomBytes, Python'da secrets, Java'da SecureRandom kullan. Çözücü hiçbir yere varamaz."
        ],
        "takeaway": "Gizli olan her şey (anahtarlar, token'lar, salt'lar, nonce'lar) OS CSPRNG'sinden gelir.",
        "subs": {
          "app": "token = 32 CSPRNG baytı"
        },
        "metrics": [
          {
            "label": "Tahmin",
            "value": "imkânsız"
          }
        ],
        "flows": [
          "32 bayt",
          "token",
          "desen yok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Python'da bir session ID için doğru kaynak hangisi?",
        "options": [
          "Şu anki zamanla seed'lenmiş random.randint",
          "secrets.token_urlsafe(32)",
          "Zaman damgası ve MAC adresini içeren uuid1()",
          "hash(kullanıcı adı + zaman)"
        ],
        "why": "secrets modülü OS CSPRNG'sini okur. random modülü, zaman damgaları ve uuid1 saldırgan için tahmin edilebilirdir."
      },
      {
        "q": "Math.random tarzı PRNG'leri 64 bitlik gizli bir seed ile beslemek sorunu çözer. Doğru mu?",
        "options": [
          "Doğru: gizli bir seed çıktıları öngörülemez yapar",
          "Yanlış: çıktıları yine durumunu açığa vurur ve formül onu gizlemek için tasarlanmamıştır"
        ],
        "why": "Genel bir PRNG, nasıl seed'lenmiş olursa olsun durumunu çıktılarıyla sızdırır. Bir CSPRNG ise çıktıların durumu açığa vurmaması için tasarlanmıştır."
      }
    ]
  },
  "entropy": {
    "title": "Entropi, tahmin saymaktır",
    "summary": "Rastgele 8 küçük harflik bir parolanın yaklaşık 38 bit entropisi vardır, 7.776 kelimelik bir listeden dört rastgele kelimenin yaklaşık 52, rastgele bir anahtarın 128: her bit tahminleri ikiye katlar.",
    "nodes": {
      "pw": {
        "label": "8 küçük harf",
        "sub": "qmzvtrkb"
      },
      "dw": {
        "label": "4 rastgele kelime",
        "sub": "otter-lamp-ninth-grove"
      },
      "key": {
        "label": "128 bit anahtar",
        "sub": "rastgele baytlar"
      },
      "coin": {
        "label": "Bir bit",
        "sub": "2 seçenek · 10 bit = 1.024"
      },
      "rig": {
        "label": "Tahmin makinesi",
        "sub": "10¹⁰ tahmin / s",
        "tag": "saldırgan"
      }
    },
    "edges": {
      "r-p": "2³⁸ deneme",
      "r-d": "2⁵² deneme",
      "r-k": "2¹²⁸ deneme"
    },
    "steps": [
      {
        "title": "Bir bit, bir yazı turadır",
        "text": [
          "Rastgele bir yazı turanın eşit olasılıklı iki sonucu vardır: bir bit. On atış 2¹⁰ = 1.024 sonuç verir.",
          "<b>Entropi</b>, bir sırrın bit cinsinden kaç eşit olasılıklı değer olabileceğini sayar. Her ek bit, saldırganın ihtiyaç duyduğu tahminleri ikiye katlar."
        ],
        "metrics": [
          {
            "label": "1 bit",
            "value": "2"
          },
          {
            "label": "10 bit",
            "value": "1.024"
          },
          {
            "label": "20 bit",
            "value": "≈ 1 milyon"
          }
        ]
      },
      {
        "title": "8 rastgele küçük harf: 38 bit",
        "text": [
          "Her harfin 26 seçeneği var, yani 8 harf 26⁸ ≈ 2×10¹¹ parola verir. Bu yaklaşık 2³⁸'dir: <b>38 bit</b>.",
          "Saniyede 10¹⁰ tahminle hızlı bir hash'e karşı hepsini denemek yaklaşık 21 saniye sürer."
        ],
        "metrics": [
          {
            "label": "Entropi",
            "value": "≈ 38 bit"
          },
          {
            "label": "Hepsini denemek",
            "value": "≈ 21 s"
          }
        ],
        "flows": [
          "tahmin"
        ]
      },
      {
        "title": "4 rastgele kelime: 52 bit",
        "text": [
          "7.776 kelimelik bir listeden 4 kelime seçmek için zar at (<b>diceware</b> yöntemi). Her kelime log₂ 7.776 ≈ 12,9 bit ekler; dördü yaklaşık 52 verir.",
          "Aynı makine: yaklaşık 4 gün. bcrypt gibi yavaş bir hash'in arkasında çok daha uzun. Üstelik hatırlaması kolay."
        ],
        "metrics": [
          {
            "label": "Entropi",
            "value": "≈ 52 bit"
          },
          {
            "label": "Hepsini denemek",
            "value": "≈ 4 gün"
          }
        ],
        "flows": [
          "tahmin"
        ]
      },
      {
        "title": "128 bitlik rastgele bir anahtar",
        "text": [
          "CSPRNG'den gelen 16 rastgele baytlık bir anahtarın <b>128 bit</b>i vardır: 2¹²⁸ ≈ 3,4×10³⁸ değer.",
          "Saniyede 10¹⁰ tahminle bu yaklaşık 10²¹ yıl eder. Makinelerin anahtarlara, insanların passphrase'lere ihtiyacı var."
        ],
        "metrics": [
          {
            "label": "Entropi",
            "value": "128 bit"
          },
          {
            "label": "Hepsini denemek",
            "value": "≈ 10²¹ yıl"
          }
        ],
        "flows": [
          "tahmin"
        ]
      },
      {
        "title": "Yalnızca rastgelelik sayılır",
        "text": [
          "Bu sayılar yalnızca sır <b>rastgele</b> seçildiyse geçerlidir. \"Sunshine1\" de 9 karakterdir ama onu insanlar seçer, bu yüzden her tahmin listesinin en üstlerinde durur.",
          "Entropi sırrın neye benzediğini değil, nasıl seçildiğini ölçer."
        ],
        "takeaway": "Entropi = log₂(eşit olasılıklı seçenekler). Her bit saldırganın işini ikiye katlar.",
        "subs": {
          "pw": "Sunshine1: insan seçimi"
        },
        "metrics": [
          {
            "label": "+1 bit",
            "value": "2× tahmin"
          },
          {
            "label": "+10 bit",
            "value": "≈ 1.000× tahmin"
          }
        ],
        "flows": [
          "Sunshine1?",
          "tahmin",
          "tahmin"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir PIN 6 rastgele rakamdan oluşuyor. Bu yaklaşık kaç bit entropi eder?",
        "options": [
          "6 bit",
          "Yaklaşık 20 bit",
          "Yaklaşık 60 bit",
          "128 bit"
        ],
        "why": "10⁶ = 1.000.000 değer ve 2²⁰ ≈ 1.048.576, yani yaklaşık 20 bit. Küçük; PIN'lerin deneme sınırına ihtiyaç duymasının sebebi bu."
      },
      {
        "q": "Bir parola üreteci 7.776 kelimelik bir listeden 5 rastgele kelime seçiyor. Bu yaklaşık kaç bit eder?",
        "options": [
          "Yaklaşık 39",
          "Yaklaşık 52",
          "Yaklaşık 65",
          "Yaklaşık 128"
        ],
        "why": "Her kelime log₂ 7.776 ≈ 12,9 bit ekler, yani 5 kelime yaklaşık 65 bit verir: 4 kelimeden 7.776 kat daha fazla tahmin."
      }
    ]
  }
});
