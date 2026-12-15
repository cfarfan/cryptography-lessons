// Türkçe: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "dh-paint": {
    "title": "Boyayla Diffie–Hellman",
    "summary": "Ana ve Ben kafe Wi-Fi'ı üzerinden gizli bir renkte anlaşır; Eve gönderdikleri her boya kutusunu görür: karıştırmak kolay, ayrıştırmak değil.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "kafede laptop"
      },
      "wifi": {
        "label": "Kafe Wi-Fi",
        "sub": "herkes dinleyebilir",
        "tag": "ağ"
      },
      "ben": {
        "label": "Ben",
        "sub": "kafede laptop"
      },
      "base": {
        "label": "Açık taban",
        "sub": "sarı · herkes bilir"
      },
      "eve": {
        "label": "Eve",
        "sub": "her karışımı kopyalar",
        "tag": "saldırgan"
      }
    },
    "edges": {
      "w-e": "kopya"
    },
    "steps": [
      {
        "title": "İki yabancı, bir açık ağ",
        "text": [
          "Ana ve Ben sohbetlerini şifrelemek istiyor, bu yüzden aynı gizli anahtara ihtiyaçları var. Hiç tanışmadılar ve gönderdikleri her şey kafe Wi-Fi'ından geçiyor.",
          "Herkes dinlerken iki kişi bir sırda anlaşabilir mi? İşte bu <b>anahtar değişimidir</b> (key exchange)."
        ],
        "metrics": [
          {
            "label": "Ortak sır",
            "value": "henüz yok"
          },
          {
            "label": "Özel kanal",
            "value": "yok"
          }
        ]
      },
      {
        "title": "Açık bir renkle başla",
        "text": [
          "Sırları boya gibi düşün. İkisi herkesin önünde bir <b>taban renkte</b> anlaşır: sarı.",
          "Henüz hiçbir şey gizli değil. Kafedeki herkes tabanı bilebilir."
        ],
        "flows": [
          "sarı",
          "sarı"
        ]
      },
      {
        "title": "Her biri özel bir renk katar",
        "text": [
          "Ana hiç göndermediği bir <b>özel renk</b>, kırmızı ekler. Ben mavi ekler. Ana'da artık turuncu, Ben'de yeşil var.",
          "Karıştırmak bir saniye sürer. Bir karışımı tekrar renklerine ayırmak pratikte imkânsızdır."
        ],
        "takeaway": "Bir yönde kolay, geri alması zor: bütün numara bu asimetri.",
        "subs": {
          "ana": "gizli kırmızı · turuncu",
          "ben": "gizli mavi · yeşil"
        }
      },
      {
        "title": "Karışımları açıkta değiş",
        "text": [
          "Karışımlarını Wi-Fi'dan gönderirler. Eve ikisini de kopyalar: artık sarı, turuncu ve yeşil onda.",
          "Sorun değil. <b>Açık değerler</b> görülmek içindir."
        ],
        "subs": {
          "eve": "sarı, turuncu, yeşil onda"
        },
        "flows": [
          "turuncu",
          "turuncu",
          "yeşil",
          "yeşil",
          "kopyalar"
        ]
      },
      {
        "title": "Kendi sırrını bir kez daha ekle",
        "text": [
          "Ana kırmızısını Ben'in yeşiline döker. Ben mavisini Ana'nın turuncusuna döker.",
          "İki kutuda da artık sarı + kırmızı + mavi var: aynı kahverengi. O kahverengi onların <b>ortak sırrıdır</b>."
        ],
        "takeaway": "Aynı üç renk, farklı sıra, aynı sonuç.",
        "subs": {
          "ana": "yeşil + kırmızı = kahve",
          "ben": "turuncu + mavi = kahve"
        },
        "metrics": [
          {
            "label": "Ortak sır",
            "value": "kahverengi"
          }
        ]
      },
      {
        "title": "Eve'de doğrusu hariç her kutu var",
        "text": [
          "Eve turuncu ile yeşili karıştırabilir ama bunda iki sarı vardır: yanlış ton. Kahverengiye ulaşmak için bir karışımdan kırmızıyı ya da maviyi çekip çıkarması gerekir, bunu yapamaz.",
          "Gerçek Diffie–Hellman'da boya sayılardır ve ayrıştırmak <b>zor bir matematik problemidir</b>."
        ],
        "takeaway": "Diffie–Hellman: karışımları yayımla, malzemeleri sakla, ikisi de tek bir sırra ulaşır.",
        "subs": {
          "eve": "turuncu + yeşil = yanlış ton"
        },
        "metrics": [
          {
            "label": "Ortak sır",
            "value": "kahverengi"
          },
          {
            "label": "Eve",
            "value": "çaresiz"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Boya versiyonunda Ana hangisini Wi-Fi'dan asla göndermemeli?",
        "options": [
          "Taban sarıyı",
          "Turuncu karışımını",
          "Özel kırmızısını",
          "Ben'in yeşil karışımını"
        ],
        "why": "Taban ve karışımlar tasarım gereği açıktır. Yalnızca özel malzeme evde kalır; Eve'in ihtiyaç duyacağı şey odur."
      },
      {
        "q": "Eve neden iki açık karışımı karıştırıp sırrı elde edemez?",
        "options": [
          "Sonuçta taban iki kez bulunur, yani değer yanlıştır",
          "Karıştırmak onun için çok yavaş",
          "Wi-Fi karışımları şifreler",
          "Tabanı bilmiyor"
        ],
        "why": "turuncu + yeşil = sarı + sarı + kırmızı + mavi. Sır tam olarak tek bir taban ister, yani ayrıştırması gerekir; o da zor olan yöndür."
      }
    ]
  },
  "dh-numbers": {
    "title": "Sayılarla Diffie–Hellman",
    "summary": "Boya modüler üslere dönüşür: p = 23 ve g = 5 gibi oyuncak sayılarla Ana ve Ben ikisi de 2 sırrına ulaşır, Eve ise bir ayrık logaritmayla karşı karşıya kalır.",
    "nodes": {
      "params": {
        "label": "Açık ayarlar",
        "sub": "p = 23 (asal) · g = 5"
      },
      "ana": {
        "label": "Ana",
        "sub": "özel a = 6"
      },
      "ben": {
        "label": "Ben",
        "sub": "özel b = 15"
      },
      "eve": {
        "label": "Eve",
        "sub": "p ve g'yi bilir",
        "tag": "saldırgan"
      }
    },
    "edges": {
      "a-b": "A = 8",
      "b-a": "B = 19",
      "a-e": "duyuldu",
      "b-e": "duyuldu"
    },
    "steps": [
      {
        "title": "Açık sayılar, özel sayılar",
        "text": [
          "Boya aritmetiğe dönüşür. Herkes bir asal <code>p = 23</code> ve bir taban <code>g = 5</code> bilir. Bunlar matematiği kontrol edebilmen için oyuncak boyutlarıdır.",
          "Ana bir <b>özel üs</b> <code>a = 6</code> seçer; Ben <code>b = 15</code> seçer. İkisi de asla gönderilmez."
        ],
        "metrics": [
          {
            "label": "p (oyuncak)",
            "value": "23"
          },
          {
            "label": "Gerçek p",
            "value": "2048+ bit"
          }
        ],
        "flows": [
          "p, g",
          "p, g"
        ]
      },
      {
        "title": "Karıştır: g'yi sırrının kuvvetine yükselt",
        "text": [
          "Ana <code>A = g^a mod p</code> hesaplar: 5<sup>6</sup> = 15.625 ve 15.625 mod 23 = 8. Ben <code>B = 5^15 mod 23 = 19</code> bulur.",
          "<b>mod p</b> yalnızca kalanı tutar, böylece sayılar asla p'yi aşmaz ve üs gizli kalır."
        ],
        "subs": {
          "ana": "a = 6 · A = 8",
          "ben": "b = 15 · B = 19"
        },
        "callout": [
          "5⁶ = 15.625 → mod 23 = 8",
          "5¹⁵ mod 23 = 19"
        ]
      },
      {
        "title": "A ve B'yi açıkta değiş",
        "text": [
          "Ana 8 gönderir, Ben 19 gönderir. Eve ikisini de kaydeder. Bunlar bu değişimin <b>açık anahtarlarıdır</b>.",
          "Eve artık p, g, A ve B'yi biliyor: a ve b dışında her şeyi."
        ],
        "subs": {
          "eve": "23, 5, 8, 19'u bilir"
        },
        "flows": [
          null,
          null,
          "kopya",
          "kopya"
        ]
      },
      {
        "title": "İkisi de aynı sayıya varır",
        "text": [
          "Ana <code>B^a = 19^6 mod 23 = 2</code> hesaplar. Ben <code>A^b = 8^15 mod 23 = 2</code> hesaplar.",
          "İkisi de <code>g^(a·b) mod p</code>'ye eşittir, yalnızca sıra farklı. 2 <b>ortak sırdır</b>; onun bir hash'i AES anahtarı olur."
        ],
        "takeaway": "(g^b)^a = (g^a)^b: aynı sır, her tarafta ayrı hesaplanır.",
        "subs": {
          "ana": "19⁶ mod 23 = 2",
          "ben": "8¹⁵ mod 23 = 2"
        },
        "metrics": [
          {
            "label": "Ortak sır",
            "value": "2"
          },
          {
            "label": "Hatta gönderilen",
            "value": "asla"
          }
        ]
      },
      {
        "title": "Eve bir kuvveti geri almalı",
        "text": [
          "Sırrı almak için Eve'in a'ya ihtiyacı var: <code>5^a mod 23 = 8</code> olan sayı. Onu bulmak <b>ayrık logaritma</b> (discrete logarithm) problemidir.",
          "p = 23 ile 22 üssün hepsini dener, o kadar. Oyuncak sayılar anında düşer."
        ],
        "subs": {
          "eve": "a'yı bul: 5^a mod 23 = 8"
        },
        "metrics": [
          {
            "label": "p = 23'te deneme",
            "value": "≤ 22"
          }
        ],
        "callout": "5, 2, 10, 4, 20, 8 ✓ → a = 6"
      },
      {
        "title": "Gerçek boyutlar umutsuz kılar",
        "text": [
          "Gerçek Diffie–Hellman <b>2048 bitlik</b> ya da daha büyük bir asal kullanır: 617 basamaklı bir sayı. Bilinen en iyi algoritmalar bile o logaritmayı işe yarar bir sürede alamaz.",
          "Eliptik eğri Diffie–Hellman (X25519) aynı güvenliği çok daha küçük anahtarlarla sağlar."
        ],
        "takeaway": "Diffie–Hellman güvenlidir, çünkü mod p üs almak kolaydır, tersi olan ayrık logaritma ise değildir.",
        "subs": {
          "eve": "p 617 basamak: çaresiz"
        },
        "metrics": [
          {
            "label": "p (gerçek)",
            "value": "2048 bit"
          },
          {
            "label": "Güvenlik",
            "value": "≈ 112 bit"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Oyuncak çalıştırma: p = 23, g = 5, Ana'nın a'sı = 2, Ben'in b'si = 3. Ana'nın gönderdiği değer olan A nedir?",
        "options": [
          "10",
          "2",
          "25",
          "8"
        ],
        "why": "A = g^a mod p = 5² mod 23 = 25 mod 23 = 2. Gönderilen, p'ye bölümden kalandır."
      },
      {
        "q": "Eve'de p, g, A ve B var. Ortak sırrı elde etmek için hangi problemi çözmeli?",
        "options": [
          "p'yi asal çarpanlarına ayırmak",
          "g^a mod p = A'dan a'yı bulmak (ayrık logaritma)",
          "Bir hash fonksiyonunu tersine çevirmek",
          "AES anahtarını doğrudan tahmin etmek"
        ],
        "why": "a'yı (ya da b'yi) bilmek sırrı hesaplamasını sağlar. g^a mod p'den üssü geri almak ayrık logaritma problemidir; 2048 bitte imkânsızdır."
      }
    ]
  },
  "mitm": {
    "title": "Ortadaki adam",
    "summary": "Sahte bir otel hotspot'unda Mallory, Ana ile bir Diffie–Hellman değişimi, Ben ile başka bir tane yürütür ve aradaki her şeyi okur; ta ki Ben kendi yarısını imzalayana kadar.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "A'yı gönderir"
      },
      "mal": {
        "label": "Mallory",
        "sub": "hotspot onun",
        "tag": "saldırgan"
      },
      "ben": {
        "label": "Ben",
        "sub": "B'yi gönderir"
      },
      "cert": {
        "label": "Ben'in sertifikası",
        "sub": "imza anahtarına kefil olur"
      }
    },
    "edges": {
      "c-a": "doğrula"
    },
    "steps": [
      {
        "title": "Ana'nın yarısı yanlış yere gider",
        "text": [
          "Ana \"Hotel_Guest\" Wi-Fi'ına bağlanır. O, Mallory'nin laptop'udur. Ana, Ben ile Diffie–Hellman başlatır ve A değerini gönderir.",
          "Düz Diffie–Hellman'da <b>kimlik doğrulama yoktur</b>: A ya da B'de onu kimin gönderdiğini söyleyen hiçbir şey yoktur."
        ],
        "metrics": [
          {
            "label": "A'yı kimin yolladığı",
            "value": "kanıt yok"
          }
        ],
        "flows": [
          "A"
        ]
      },
      {
        "title": "Mallory, Ana gibi davranır",
        "text": [
          "Mallory A'yı tutar ve Ben'e kendi değeri M'yi Ana'dan geliyormuş gibi gönderir.",
          "Ben'in M'yi gerçek bir A'dan ayırmasının yolu yok: ikisi de sadece sayı. Bu <b>yer değiştirme</b> saldırının özüdür."
        ],
        "subs": {
          "ben": "M'yi Ana'nın sanır"
        },
        "flows": [
          "M (Ana gibi)"
        ]
      },
      {
        "title": "Mallory, Ben gibi davranır",
        "text": [
          "Ben B ile cevap verir. Mallory onu tutar ve Ana'ya M'yi Ben'inmiş gibi gönderir.",
          "Her taraf <b>normal görünen bir değişimi</b> tamamlar. Hiçbir yerde hata çıkmaz."
        ],
        "subs": {
          "ana": "M'yi Ben'in sanır"
        },
        "flows": [
          "B",
          "M (Ben gibi)"
        ]
      },
      {
        "title": "İki anahtar, ortada biri",
        "text": [
          "Ana, Mallory ile K1 anahtarını paylaşır; Ben, Mallory ile K2'yi. Ana ile Ben hiçbir şey paylaşmaz.",
          "İki anahtar da Mallory'de: o <b>ortadaki adamdır</b> (man in the middle)."
        ],
        "takeaway": "Matematik kusursuz çalıştı. Sadece yanlış kişiyle çalıştı.",
        "subs": {
          "ana": "K1 anahtarı (Mallory ile)",
          "ben": "K2 anahtarı (Mallory ile)",
          "mal": "K1 ve K2 onda"
        },
        "metrics": [
          {
            "label": "Üretilen anahtar",
            "value": "2"
          },
          {
            "label": "Ana ile Ben'in ortak",
            "value": "0"
          }
        ]
      },
      {
        "title": "Çöz, oku, yeniden şifrele, ilet",
        "text": [
          "Ana K1 ile bir mesaj gönderir. Mallory onu çözer, okur ya da değiştirir, K2 ile yeniden şifreler ve iletir.",
          "İki taraf da çalışan şifreli bir sohbet görür. Bu sessiz <b>aktarma</b> saatlerce sürebilir."
        ],
        "flows": [
          "K1 mesajı",
          "K2 mesajı"
        ],
        "callout": "\"Kapı kodu 4417\": okundu, sonra iletildi"
      },
      {
        "title": "Çözüm: Ben kendi yarısını imzalar",
        "text": [
          "Ben B'yi uzun ömürlü bir özel anahtarla imzalar ve <b>sertifikası</b> Ana'ya hangi anahtarın gerçekten onun olduğunu söyler. Mallory M'yi Ben olarak imzalayamaz, bu yüzden Ana onu reddeder.",
          "İmzalar ve sertifikalar 10. ve 11. adımlarda geliyor."
        ],
        "takeaway": "Anahtar değişimi gizlilik verir; onu kiminle paylaştığını yalnızca kimlik doğrulama söyler.",
        "subs": {
          "ana": "M'yi reddeder: Ben imzalamadı",
          "ben": "B'yi imzalar"
        },
        "metrics": [
          {
            "label": "B'yi kimin yolladığı",
            "value": "imza"
          }
        ],
        "flows": [
          "Ben'in anahtarı",
          "M, kötü imza"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir Diffie–Hellman değişimi iki tarafta da hatasız tamamlanıyor. Bu neyi kanıtlar?",
        "options": [
          "Kimsenin dinlemediğini",
          "Her tarafın biriyle bir anahtar paylaştığını, mutlaka birbirleriyle değil",
          "Ortak anahtarın 2048 bit uzunluğunda olduğunu",
          "Bağlantının kimliğinin doğrulandığını"
        ],
        "why": "Ortadaki adam kusursuz geçerli iki değişim üretir. İmzalar olmadan başarı, karşı uçta kimin olduğu hakkında hiçbir şey söylemez."
      },
      {
        "q": "Hangi değişiklik ortadaki adamı durdurur?",
        "options": [
          "Daha büyük bir asal p kullanmak",
          "Değişimi iki kez yapmak",
          "Ortak sırrı kullanmadan önce hash'lemek",
          "DH değerlerini karşı tarafın doğrulayabileceği bir anahtarla imzalamak"
        ],
        "why": "Saldırı açık değerleri değiştirir. Bilinen bir kimliğe bağlı bir imza, değiştirilmiş bir değeri fark edilir kılar; daha büyük sayılar ya da ek hash'leme bunu yapmaz."
      }
    ]
  }
});
