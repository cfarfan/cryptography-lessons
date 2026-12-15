// Türkçe: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hash-fingerprint": {
    "title": "Hash bir parmak izidir",
    "summary": "4 GB'lık bir Linux ISO indirirsin ve onu yayımlanan SHA-256 ile kontrol edersin: dosyanın tek bir biti değişirse tamamen değişen 32 bayt.",
    "nodes": {
      "iso": {
        "label": "linux.iso",
        "sub": "4 GB indirme"
      },
      "bad": {
        "label": "Bozuk kopya",
        "sub": "bir bit ters döndü"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "hash fonksiyonu",
        "tag": "hash"
      },
      "dig": {
        "label": "Senin digest'in",
        "sub": "32 bayt"
      },
      "pub": {
        "label": "Yayımlanan hash",
        "sub": "sürüm sayfası, HTTPS"
      }
    },
    "edges": {
      "i-s": "4 GB oku",
      "s-d": "digest",
      "p-d": "karşılaştır",
      "b-s": "4 GB oku",
      "d-i": "geri al?"
    },
    "steps": [
      {
        "title": "Bu 4 GB'lık dosya gerçek mi?",
        "text": [
          "Bir mirror'dan 4 GB'lık bir Linux yükleyicisi indirirsin. Birkaç bit bozulmuş olabilir ya da mirror kurcalanmış bir dosya sunuyor olabilir.",
          "SHA-256 gibi bir <b>hash fonksiyonu</b> her baytı okur ve kısa bir digest üretir: dosyanın parmak izi."
        ],
        "metrics": [
          {
            "label": "Girdi",
            "value": "4 GB"
          },
          {
            "label": "Digest",
            "value": "32 bayt"
          }
        ],
        "flows": [
          "4 GB",
          "e3b7…41fa"
        ]
      },
      {
        "title": "Aynı girdi, aynı digest, sabit boyut",
        "text": [
          "Aynı dosyanın hash'ini tekrar al, tam olarak aynı 64 hex karakteri elde edersin. Hash <b>deterministiktir</b>.",
          "1 baytlık bir dosya da 4 GB'lık bir dosya da 256 bit verir. Digest boyutu asla girdiye bağlı değildir."
        ],
        "subs": {
          "dig": "256 bit · e3b7…41fa"
        },
        "flows": [
          "aynı 4 GB",
          "e3b7…41fa"
        ],
        "callout": "1. çalıştırma: e3b7…41fa · 2. çalıştırma: e3b7…41fa"
      },
      {
        "title": "Yayımlanan hash ile karşılaştır",
        "text": [
          "Proje her sürümün SHA-256'sını kendi sitesinde yayımlar. Senin digest'ini onunla karşılaştırırsın.",
          "64 karakterin hepsi eşleşiyor, yani dosyan bit bit sürümün aynısı. Bu kontrol <b>bütünlük</b> doğrulamasıdır."
        ],
        "takeaway": "Eşit digest'ler pratikte eşit dosyalar demektir.",
        "metrics": [
          {
            "label": "Eşleşme",
            "value": "64 / 64 hex"
          }
        ],
        "flows": [
          "e3b7…41fa"
        ]
      },
      {
        "title": "Bir bit çevir, digest'in yarısı değişsin",
        "text": [
          "Şimdi 32 milyar bitten biri ters çevrilmiş bir kopyanın hash'ini al. Yeni digest tamamen alakasız görünür.",
          "256 çıktı bitinin yaklaşık yarısı değişir. Bu <b>çığ etkisidir</b> (avalanche effect): \"neredeyse eşleşen\" digest diye bir şey yoktur."
        ],
        "subs": {
          "dig": "256 bit · 07c2…b19e"
        },
        "metrics": [
          {
            "label": "Değişen girdi biti",
            "value": "3,2×10¹⁰'dan 1"
          },
          {
            "label": "Değişen digest biti",
            "value": "≈ 256'dan 128"
          }
        ],
        "flows": [
          "1 bit farklı",
          "07c2…b19e"
        ]
      },
      {
        "title": "Geriye doğru çalıştıramazsın",
        "text": [
          "Biri 4 GB'lık dosyayı 32 baytlık digest'inden yeniden kurabilir mi? Hayır: hash tek yönlüdür.",
          "Belirli bir digest için herhangi bir girdi bulmak yaklaşık 2²⁵⁶ deneme ister. Buna <b>preimage direnci</b> denir."
        ],
        "takeaway": "Hash: aynı girdi, aynı sabit boyutlu digest; küçücük değişiklik, bambaşka bir digest; geri dönüş yok.",
        "subs": {
          "dig": "256 bit · e3b7…41fa"
        },
        "metrics": [
          {
            "label": "Digest'i geri al",
            "value": "≈ 2²⁵⁶ deneme"
          }
        ],
        "flows": [
          "geri al?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "10 baytlık bir dosyanın ve 10 GB'lık bir dosyanın SHA-256 hash'ini alıyorsun. İki digest ne uzunlukta?",
        "options": [
          "10 bayt ve yaklaşık 10 GB",
          "İkisi de 32 bayt (256 bit)",
          "İkisi de 64 bayt",
          "İçeriğe bağlı"
        ],
        "why": "Bir hash fonksiyonu her zaman sabit boyutlu bir çıktı üretir. SHA-256, 64 hex karakter olarak gösterilen 256 bit verir."
      },
      {
        "q": "İki indirmenin digest'leri yalnızca son hex karakterde farklı. Bu sana ne söyler?",
        "options": [
          "Dosyalar neredeyse aynı",
          "Dosyalar farklı; digest'lerden daha fazlası okunamaz",
          "Dosyanın yalnızca son baytı farklı"
        ],
        "why": "Çığ etkisi yüzünden benzer digest'ler benzer dosyalar demek değildir. Digest'teki her fark yalnızca girdilerin farklı olduğunu gösterir."
      }
    ]
  },
  "hash-collisions": {
    "title": "Çakışmalar ve doğum günü sınırı",
    "summary": "23 kişilik bir odada ortak bir doğum günü yazı tura kadar olasıdır. Aynı matematik, n bitlik bir hash'in çakışmalara yalnızca yaklaşık 2^(n/2) deneme dayandığı anlamına gelir.",
    "nodes": {
      "room": {
        "label": "23 kişilik parti",
        "sub": "365 olası doğum günü"
      },
      "pairs": {
        "label": "Çiftler",
        "sub": "23 × 22 / 2 = 253"
      },
      "match": {
        "label": "Ortak doğum günü",
        "sub": "olasılık: ?"
      },
      "hash": {
        "label": "n bitlik hash",
        "sub": "2ⁿ olası digest",
        "tag": "hash"
      },
      "atk": {
        "label": "Çakışma avı",
        "sub": "rastgele girdi hash'le",
        "tag": "saldırgan"
      },
      "real": {
        "label": "Gerçek hash'ler",
        "sub": "MD5 · 128 bit"
      }
    },
    "edges": {
      "r-p": "hepsini karşılaştır",
      "p-m": "eşit olan var mı?",
      "r-m": "tahmin"
    },
    "steps": [
      {
        "title": "23 kişi, 365 doğum günü",
        "text": [
          "23 kişilik bir partide iki misafirin aynı doğum gününü paylaşma olasılığı nedir? Çoğu kişi %6 civarı tahmin eder, çünkü 23, 365'in yanında küçüktür.",
          "Gerçek cevap şaşırtıcıdır ve <b>doğum günü paradoksunun</b> anahtarıdır."
        ],
        "metrics": [
          {
            "label": "Misafir",
            "value": "23"
          },
          {
            "label": "Gün",
            "value": "365"
          }
        ],
        "flows": [
          "%6?"
        ]
      },
      {
        "title": "Mesele kişiler değil, çiftler",
        "text": [
          "Herhangi iki misafir eşleşebilir ve 23 misafir 253 <b>çift</b> oluşturur. Her çiftin şansı 365'te 1'dir.",
          "Bu kadar şansla en az bir eşleşme olasılığı %50,7'ye ulaşır. Kabaca: eşleşmeler yaklaşık √365 ≈ 19 kişiden sonra ortaya çıkar."
        ],
        "subs": {
          "match": "olasılık: %50,7"
        },
        "metrics": [
          {
            "label": "Çift",
            "value": "253"
          },
          {
            "label": "P(eşleşme)",
            "value": "%50,7"
          }
        ],
        "flows": [
          "253 çift",
          "eşleşme!"
        ]
      },
      {
        "title": "Hash'lerin de doğum günleri var",
        "text": [
          "<b>Çakışma</b> (collision), aynı digest'e sahip iki farklı girdidir. Saldırgan rastgele girdilerin hash'ini alır ve herhangi ikisinin eşleşmesini bekler.",
          "n bitlik bir hash için bu yaklaşık 2<sup>n/2</sup> deneme sürer, 2ⁿ'nin karekökü; tıpkı doğum günlerindeki √365 gibi."
        ],
        "takeaway": "n bitlik bir hash yalnızca yaklaşık n/2 bitlik çakışma direnci verir.",
        "metrics": [
          {
            "label": "Belirli bir digest'i tuttur",
            "value": "≈ 2ⁿ"
          },
          {
            "label": "Herhangi bir çift bul",
            "value": "≈ 2^(n/2)"
          }
        ],
        "flows": [
          "digest"
        ]
      },
      {
        "title": "MD5: 128 bit, kırık",
        "text": [
          "MD5'in digest'leri 128 bittir, yani kusursuz bir tasarım bile yalnızca 2⁶⁴ çakışma direnci verirdi.",
          "Daha kötüsü, araştırmacılar 2004'te kestirmeler buldu. Bugün bir dizüstü bilgisayar MD5 çakışmalarını saniyeler içinde bulur. MD5 güvenlikle ilgili her iş için <b>kırıktır</b>."
        ],
        "metrics": [
          {
            "label": "MD5 sınırı",
            "value": "2⁶⁴"
          },
          {
            "label": "Gerçek saldırı",
            "value": "saniyeler"
          }
        ],
        "flows": [
          "saniyeler"
        ]
      },
      {
        "title": "SHA-1: 160 bit, SHAttered",
        "text": [
          "SHA-1'in digest'leri 160 bittir: 2⁸⁰'lik bir sınır. 2017'de <b>SHAttered</b> saldırısı aynı SHA-1'e sahip iki farklı PDF üretti.",
          "Yaklaşık 2⁶³ SHA-1 hesaplamasına mal oldu: devasa ama Google ölçeğinde donanım için karşılanabilir. Tarayıcılar SHA-1 sertifikalarını zaten bırakıyordu."
        ],
        "subs": {
          "real": "SHA-1 · 160 bit"
        },
        "metrics": [
          {
            "label": "SHA-1 sınırı",
            "value": "2⁸⁰"
          },
          {
            "label": "SHAttered (2017)",
            "value": "≈ 2⁶³"
          }
        ],
        "flows": [
          "≈ 2⁶³ iş"
        ]
      },
      {
        "title": "SHA-256: 2¹²⁸ ve dayanıyor",
        "text": [
          "SHA-256'nın digest'leri 256 bittir, yani bir çakışma yaklaşık 2¹²⁸ deneme ister; 128 bitlik bir anahtarı brute force ile kırmakla aynı.",
          "Bilinen bir kestirme yok. Çakışmalar önemli olduğunda <b>SHA-256</b>, SHA-3 ya da BLAKE2 kullan: sertifikalar, imzalar, dosya ID'leri."
        ],
        "takeaway": "128 bitlik çakışma güvenliği mi istiyorsun? 256 bitlik bir hash'e ihtiyacın var.",
        "subs": {
          "hash": "256 bit · 2²⁵⁶ digest",
          "real": "SHA-256 · 256 bit"
        },
        "metrics": [
          {
            "label": "SHA-256 sınırı",
            "value": "2¹²⁸"
          },
          {
            "label": "Bilinen saldırı",
            "value": "yok"
          }
        ],
        "flows": [
          "digest",
          "2¹²⁸ gerekir"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir sistem yüklenen dosyalar için benzersiz ID olarak 64 bitlik bir hash kullanıyor. Kabaca kaç dosyadan sonra bir çakışma olası hale gelir?",
        "options": [
          "Yaklaşık 2⁶⁴ dosya",
          "Yaklaşık 2³² dosya, 4 milyar civarı",
          "Yaklaşık 64 dosya",
          "Asla: 64 bit bol bol yeter"
        ],
        "why": "Doğum günü sınırına göre çakışmalar yaklaşık 2^(n/2) öğeden sonra olası hale gelir: 64 bitlik bir hash için 2³²."
      },
      {
        "q": "MD5 ve SHA-1 neden kırık sayılır da SHA-256 sayılmaz?",
        "options": [
          "Hesaplamaları daha yavaş",
          "Onlara karşı pratik çakışma saldırıları var; SHA-256 için bilinen yok",
          "Digest'leri orijinal girdiye geri çevrilebilir"
        ],
        "why": "Araştırmacılar MD5 (2004) ve SHA-1 (SHAttered, 2017) için gerçek çakışan girdiler üretti. SHA-256'nın 2¹²⁸ doğum günü sınırının altında bilinen bir kestirmesi yok."
      }
    ]
  },
  "proof-of-work": {
    "title": "Proof of work",
    "summary": "Bir miner, SHA-256 digest'i 0000 ile başlayan bir nonce bulmalıdır: ortalama yaklaşık 65.536 deneme; oysa cevabı herkes tek bir hash ile kontrol edebilir.",
    "nodes": {
      "blk": {
        "label": "Blok verisi",
        "sub": "işlemler + nonce 0"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "deneme başına bir hash",
        "tag": "hash"
      },
      "chk": {
        "label": "0000 ile mi?",
        "sub": "hedef",
        "tag": "kontrol"
      },
      "ver": {
        "label": "Herhangi bir node",
        "sub": "cevabı kontrol eder"
      }
    },
    "edges": {
      "b-s": "veri + nonce",
      "s-c": "digest",
      "c-b": "hayır: nonce + 1"
    },
    "steps": [
      {
        "title": "Yalnızca brute force'un çözebildiği bir bulmaca",
        "text": [
          "Bir miner bir blok yayımlamak ister. Kural: <b>nonce</b> denen bir sayaç dahil bloğun SHA-256'sı dört hex sıfırla başlamalıdır.",
          "Nonce 0 ile digest 8c1f ile başlıyor. Yeterli değil."
        ],
        "metrics": [
          {
            "label": "Hedef",
            "value": "0000…"
          },
          {
            "label": "Deneme",
            "value": "1"
          }
        ],
        "flows": [
          "nonce 0",
          "8c1f…"
        ]
      },
      {
        "title": "Dene, başarısız ol, bir ekle, tekrarla",
        "text": [
          "Hash'ler öngörülemez, bu yüzden <b>kestirme yoktur</b>: miner nonce'u bir artırır ve yeniden hash'ler.",
          "Her hex basamağın 0 olma şansı 16'da 1'dir, yani dört sıfır 16⁴ denemede bir gelir."
        ],
        "subs": {
          "blk": "işlemler + nonce 1, 2, 3…"
        },
        "metrics": [
          {
            "label": "Deneme başı şans",
            "value": "1 / 65.536"
          },
          {
            "label": "Deneme",
            "value": "3"
          }
        ],
        "flows": [
          "nonce 1",
          "3a07…",
          "nonce + 1"
        ]
      },
      {
        "title": "Yaklaşık 65.536 deneme sonra",
        "text": [
          "Ortalama 16⁴ = 65.536 deneme sürer. Bu oyuncak çalıştırmada nonce 71.284, 0000a91c ile başlayan bir digest verir.",
          "O nonce <b>proof of work</b>'tür: birinin gerçek hesaplama harcadığının kanıtı."
        ],
        "subs": {
          "blk": "işlemler + nonce 71.284"
        },
        "metrics": [
          {
            "label": "Ortalama deneme",
            "value": "65.536"
          },
          {
            "label": "Bu çalıştırma",
            "value": "71.285"
          }
        ],
        "flows": [
          "nonce 71.284",
          "0000a91c…"
        ],
        "callout": "0000a91c… bulundu (oyuncak çalıştırma)"
      },
      {
        "title": "Bir sıfır daha: 16× iş",
        "text": [
          "Hedefi beş sıfıra çıkar, ortalama 16⁵ ≈ 1 milyon deneme olur; altı sıfırda yaklaşık 16,8 milyon.",
          "Bu ayar <b>zorluktur</b> (difficulty). Bitcoin onu, tüm ağın blok başına yaklaşık 10 dakikaya ihtiyaç duyacağı şekilde artırır."
        ],
        "subs": {
          "chk": "hedef: 5 sıfır"
        },
        "labels": {
          "c-b": "hayır: devam"
        },
        "metrics": [
          {
            "label": "4 sıfır",
            "value": "65.536"
          },
          {
            "label": "5 sıfır",
            "value": "1.048.576"
          },
          {
            "label": "6 sıfır",
            "value": "16,8 M"
          }
        ],
        "flows": [
          "0000f3…",
          "yetmez"
        ]
      },
      {
        "title": "Kontrol etmek bir hash tutar",
        "text": [
          "İşi herkes doğrulayabilir: bloğu yayımlanan nonce ile bir kez hash'le ve ilk basamaklara bak.",
          "Bulması zor, kontrolü kolay: proof of work'ü spam'e karşı ve blockchain'lerde işe yarar kılan bu <b>asimetridir</b>."
        ],
        "takeaway": "Proof of work: bulması pahalı, doğrulaması tek hash; her ek hex sıfır 16× daha fazla iş.",
        "subs": {
          "chk": "hedef: 4 sıfır",
          "ver": "1 hash: geçerli"
        },
        "metrics": [
          {
            "label": "Miner",
            "value": "≈ 65.536 hash"
          },
          {
            "label": "Doğrulayıcı",
            "value": "1 hash"
          }
        ],
        "flows": [
          "nonce 71.284"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir bulmaca 3 hex sıfırla başlayan bir digest istiyor. Ortalama yaklaşık kaç deneme sürer?",
        "options": [
          "3",
          "48",
          "4.096",
          "65.536"
        ],
        "why": "Her hex basamak 1/16 olasılıkla 0'dır, yani üç sıfır yaklaşık 16³ = 4.096 deneme sürer."
      },
      {
        "q": "Bir doğrulayıcı proof of work'ü neden bu kadar ucuza kontrol edebilir?",
        "options": [
          "Miner'ın GPU'sunu yeniden kullanır",
          "Bloğu verilen nonce ile yalnızca bir kez hash'ler",
          "Miner'ın imzasına güvenir",
          "Denemelerden rastgele bir örneği kontrol eder"
        ],
        "why": "Nonce'u bulmak çok deneme ister, ama kontrol etmek o nonce ile bloğun tek bir hash'ini ister."
      }
    ]
  }
});
