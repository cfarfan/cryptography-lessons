// Türkçe: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "password-storage": {
    "title": "Parolaları değil, yavaş hash'leri sakla",
    "summary": "1 milyon kullanıcılı bir veritabanı sızar. Düz metin olarak saklandıysa her parola açıkta; SHA-256 olarak, bir GPU saniyede milyarlarca tahmin dener; bcrypt olarak, kırma sürünür.",
    "nodes": {
      "atk": {
        "label": "Saldırgan",
        "sub": "sızan DB · 1 GPU",
        "tag": "saldırgan"
      },
      "plain": {
        "label": "Düz metin",
        "sub": "sunshine1",
        "tag": "saklama"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "4b1a…e07c",
        "tag": "saklama"
      },
      "bc": {
        "label": "bcrypt, cost 12",
        "sub": "$2b$12$…",
        "tag": "saklama"
      }
    },
    "edges": {
      "a-p": "sadece oku"
    },
    "steps": [
      {
        "title": "1 milyon satır sızar",
        "text": [
          "Bir mağazanın kullanıcı tablosu çalınır: parolalarıyla birlikte 1 milyon e-posta. Durumun ne kadar kötü olduğunu parola sütununda ne olduğu belirler.",
          "<b>Düz metin</b> olarak saklandıysa kırılacak bir şey yoktur. Her parola bir anda açığa çıkar ve birçoğu e-posta ve banka hesaplarında da kullanılıyordur."
        ],
        "metrics": [
          {
            "label": "Kullanıcı",
            "value": "1.000.000"
          },
          {
            "label": "Açığa çıkan",
            "value": "%100"
          }
        ],
        "flows": [
          "1M parola"
        ]
      },
      {
        "title": "Hızlı bir hash onları ancak biraz yavaşlatır",
        "text": [
          "SHA-256 olarak saklandığında sütun karışık görünür. Ama saldırgan olası parolaların hash'ini alıp karşılaştırabilir.",
          "SHA-256 <b>hızlı bir hash</b>'tir: modern bir GPU saniyede kabaca 10 milyar hesaplar. 1 milyar yaygın paroladan oluşan bir liste kullanıcı başına yaklaşık 0,1 s sürer."
        ],
        "metrics": [
          {
            "label": "GPU hızı (yaklaşık)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "1 milyar tahmin",
            "value": "≈ 0,1 s"
          }
        ],
        "flows": [
          "tahmin"
        ]
      },
      {
        "title": "Bilerek yavaş bir hash",
        "text": [
          "bcrypt yavaş olmak için tasarlandı ve ne kadar yavaş olacağını <b>cost faktörü</b> belirler. Cost 12'de bir hash, bir sunucu CPU'sunda yaklaşık 0,25 s sürer.",
          "Aynı GPU artık saniyede ancak bin civarı tahmin yapabilir. Buradaki tüm sayılar kabadır; donanıma bağlıdırlar."
        ],
        "metrics": [
          {
            "label": "SHA-256 (yaklaşık)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "bcrypt 12 (yaklaşık)",
            "value": "≈ 10³ / s"
          }
        ],
        "flows": [
          "tahmin"
        ]
      },
      {
        "title": "Hesabı yap",
        "text": [
          "bcrypt ile 1 milyar tahmin, tek bir kullanıcı için yaklaşık 11 gün sürer. 1 milyon kullanıcının tamamı için yaklaşık 30.000 GPU-yılı.",
          "123456 gibi zayıf parolalar yine düşer, çünkü listenin başındadırlar. Ama tablonun <b>büyük kısmı</b> erişilemez kalır."
        ],
        "subs": {
          "sha": "tüm tablo: ≈ 1 gün",
          "bc": "tüm tablo: ≈ 30.000 GPU-yılı"
        },
        "metrics": [
          {
            "label": "Kullanıcı başı, bcrypt",
            "value": "≈ 11 gün"
          },
          {
            "label": "Tüm kullanıcılar",
            "value": "≈ 30.000 GPU-yılı"
          }
        ],
        "flows": [
          "kırıldı",
          "sürüyor"
        ]
      },
      {
        "title": "Sen bir kez ödersin, onlar her tahminde",
        "text": [
          "Gerçek bir login sunucuna tek bir bcrypt hash'ine mal olur: 0,25 s, bir kez. Saldırgan bu bedeli her bir tahmin için öder.",
          "Donanım hızlandıkça <b>cost</b>'u artır: her +1 işi ikiye katlar."
        ],
        "takeaway": "Parolaları yavaş, ayarlanabilir bir hash ile sakla; asla düz metin ya da hızlı bir hash ile değil.",
        "metrics": [
          {
            "label": "Senin login'in",
            "value": "≈ 0,25 s"
          },
          {
            "label": "Cost 12 → 13",
            "value": "2× iş"
          }
        ],
        "flows": [
          "anında",
          "hızlı",
          "yavaş"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir ekip SHA-512(parola) saklıyor ve \"SHA-512, SHA-256'dan güçlü, yani güvendeyiz\" diyor. Asıl sorun nedir?",
        "options": [
          "SHA-512 tersine çevrilebilir",
          "Genel amaçlı her hash hızlıdır, yani tahminler ucuz kalır; bcrypt, scrypt ya da Argon2id kullan",
          "SHA-512 digest'leri saklamak için çok uzun",
          "Hiçbir şey: SHA-512 parolalar için uygundur"
        ],
        "why": "Parola kırmak tersine çevirmek değil, tahmin etmektir. Hızlı bir hash saldırganların saniyede milyarlarca tahmin denemesine izin verir; yavaş bir parola hash'i her tahmini pahalı yapar."
      },
      {
        "q": "Cost 12'deki bcrypt 0,25 s sürüyor. Donanım iki kat hızlanıyor. Ne yapmalısın?",
        "options": [
          "SHA-256'ya geç",
          "İşi yine ikiye katlamak için cost'u 13'e çıkar",
          "Login'ler hızlı kalsın diye cost'u 11'e düşür"
        ],
        "why": "Cost faktörü üsteldir: +1 işi ikiye katlar, bu da hash başına süreyi eski yerine getirir."
      }
    ]
  },
  "salt": {
    "title": "Salt hazır tabloları öldürür",
    "summary": "Üç kullanıcı da \"sunshine1\"i seçti. Salt olmadan hash'leri aynıdır ve hazır bir tablo onları bir anda kırar; her birine rastgele bir salt verilince her hash benzersizdir.",
    "nodes": {
      "u1": {
        "label": "Ana",
        "sub": "sunshine1"
      },
      "u2": {
        "label": "Ben",
        "sub": "sunshine1"
      },
      "u3": {
        "label": "Chen",
        "sub": "sunshine1"
      },
      "salt": {
        "label": "Salt",
        "sub": "her biri 16 rastgele bayt"
      },
      "h": {
        "label": "Hash",
        "sub": "hash(parola)",
        "tag": "hash"
      },
      "db": {
        "label": "Kullanıcı tablosu",
        "sub": "a1f9… · a1f9… · a1f9…"
      },
      "rt": {
        "label": "Arama tablosu",
        "sub": "önceden hesaplanmış",
        "tag": "saldırgan"
      }
    },
    "edges": {
      "r-d": "ara"
    },
    "steps": [
      {
        "title": "Aynı parola, aynı hash",
        "text": [
          "Ana, Ben ve Chen'in üçü de sunshine1'i seçti. Site hiçbir şey eklemeden hash(parola) saklıyor: <b>salt'sız</b> bir hash.",
          "Hash deterministiktir, yani üç satır da aynı değeri tutar."
        ],
        "metrics": [
          {
            "label": "Farklı hash",
            "value": "3 kullanıcıya 1"
          }
        ],
        "flows": [
          "sunshine1",
          "sunshine1",
          "sunshine1",
          "a1f9…"
        ]
      },
      {
        "title": "Eşit satırlar bilgi sızdırır",
        "text": [
          "Tabloyu ele geçiren bir saldırgan üç kullanıcının aynı parolayı paylaştığını ve muhtemelen yaygın bir parola olduğunu görür.",
          "Bir satırı kır, üçünü de kırmış olursun. Aynı hash'ler tek bir tahmini birçok <b>eşleşmeye</b> çevirir."
        ],
        "metrics": [
          {
            "label": "Gereken tahmin",
            "value": "1"
          },
          {
            "label": "Kırılan hesap",
            "value": "3"
          }
        ],
        "callout": "a1f9… 3 kez geçiyor: bir kez kır, 3× kazan"
      },
      {
        "title": "Bir kez hash'le, sonsuza dek kır",
        "text": [
          "Daha kötüsü, saldırganın hiç hash'lemesi gerekmez. Milyarlarca yaygın parolanın hash'ini çok önce, bir kez hesapladı.",
          "Kırmak artık bir aramadır. <b>Rainbow table</b>'lar gibi hazır tablolar, o hash'i kullanan salt'sız her veritabanına karşı işe yarar."
        ],
        "metrics": [
          {
            "label": "Veritabanı başı iş",
            "value": "≈ 0"
          }
        ],
        "flows": [
          "a1f9… = sunshine1"
        ]
      },
      {
        "title": "Kullanıcı başına rastgele bir salt ekle",
        "text": [
          "Kayıt sırasında her kullanıcı için 16 rastgele bayt üret: bir <b>salt</b>. hash(salt ‖ parola) sakla ve salt'ı aynı satırda tut; gizli değildir.",
          "Artık üç hash'in hiçbir ortak yanı yok."
        ],
        "subs": {
          "h": "hash(salt ‖ parola)",
          "db": "7c02… · e95b… · 30da…"
        },
        "metrics": [
          {
            "label": "Farklı hash",
            "value": "3 kullanıcıya 3"
          }
        ],
        "flows": [
          "salt",
          "7c02…",
          "e95b…",
          "30da…"
        ]
      },
      {
        "title": "Tablolar artık işe yaramaz",
        "text": [
          "Hazır bir tablonun her olası salt için yeniden kurulması gerekirdi: 2¹²⁸ tane. Saldırgan her kullanıcı için <b>baştan başlamalıdır</b>.",
          "Salt tek bir tahmini yavaşlatmaz, o yüzden onu yavaş bir hash ile eşleştir. bcrypt, scrypt ve Argon2 salt'ı senin için ekler."
        ],
        "takeaway": "Kullanıcı başına benzersiz, rastgele bir salt, artı yavaş bir hash.",
        "metrics": [
          {
            "label": "Hazır tablolar",
            "value": "işe yaramaz"
          },
          {
            "label": "İş",
            "value": "× her kullanıcı"
          }
        ],
        "flows": [
          "eşleşme yok"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bir geliştirici tüm kullanıcılar için config dosyasında saklanan tek, sabit bir salt kullanıyor. Hâlâ yanlış olan ne?",
        "options": [
          "Hiçbir şey: salt salt'tır",
          "Aynı parolalı kullanıcılar yine aynı hash'i alır ve o salt için tek bir tablo herkesi kırar",
          "Salt config'de değil, gizli tutulmalı",
          "Sabit salt'lar hash'lemeyi yavaşlatır"
        ],
        "why": "Salt yalnızca kullanıcı başına benzersizse işe yarar. Paylaşılan tek bir salt, saldırganın tek bir yeni tablo kurup onu tüm veritabanı için yeniden kullanması demektir."
      },
      {
        "q": "Her kullanıcının salt'ı nerede saklanmalı?",
        "options": [
          "Ayrı, gizli bir kasada",
          "Hash'in yanında, aynı satırda",
          "Hiçbir yerde: her login'de yenisini üret"
        ],
        "why": "Salt bir sır değildir; login'de hash'i yeniden hesaplamak için ona ihtiyacın var. Görevi gizli olmak değil, benzersiz olmaktır."
      }
    ]
  },
  "memory-hard-kdf": {
    "title": "Memory-hard KDF'ler: scrypt ve Argon2",
    "summary": "64 MB ve 3 geçişli Argon2id login başına yaklaşık 0,5 s sürer ve 24 GB'lık bir GPU aynı anda binlerce yerine ancak birkaç yüz tahmin çalıştırabilir.",
    "nodes": {
      "login": {
        "label": "Senin login'in",
        "sub": "bir kullanıcı, bir deneme"
      },
      "argon": {
        "label": "Argon2id",
        "sub": "64 MB · 3 geçiş",
        "tag": "KDF"
      },
      "mem": {
        "label": "Bellek",
        "sub": "doldurulur, tekrar okunur"
      },
      "gpu": {
        "label": "Kırma GPU'su",
        "sub": "16.384 çekirdek · 24 GB",
        "tag": "saldırgan"
      },
      "slots": {
        "label": "Süren tahminler",
        "sub": "≈ 16.000 aynı anda"
      }
    },
    "edges": {
      "g-s": "paralel"
    },
    "steps": [
      {
        "title": "GPU'lar binlercesini aynı anda yaparak kazanır",
        "text": [
          "Bir GPU'nun binlerce küçük çekirdeği vardır. SHA-256 gibi, hatta bcrypt gibi (yaklaşık 4 KB) az bellek isteyen hash'ler çoğunda aynı anda çalışabilir.",
          "Bu <b>paralellik</b>, saldırganın senin tek sunucu CPU'na karşı asıl avantajıdır."
        ],
        "metrics": [
          {
            "label": "GPU çekirdeği",
            "value": "16.384"
          }
        ],
        "flows": [
          "tahmin"
        ]
      },
      {
        "title": "Her tahmin çok bellek istesin",
        "text": [
          "<b>Memory-hard</b> bir fonksiyon her hesaplamayı büyük bir RAM bloğunu doldurmaya ve onu öngörülemez bir sırayla geri okumaya zorlar. scrypt ve Argon2 böyle çalışır.",
          "Daha az bellek kullanmak ancak çok şeyi yeniden hesaplayarak mümkündür, bu da daha çok zaman demektir."
        ],
        "metrics": [
          {
            "label": "Tahmin başı bellek",
            "value": "64 MB"
          },
          {
            "label": "Geçiş",
            "value": "3"
          }
        ],
        "flows": [
          "sunshine1",
          "64 MB yaz",
          "geri oku"
        ]
      },
      {
        "title": "Sunucun için yeterince ucuz",
        "text": [
          "64 MB ve 3 geçişle bir login, sunucuda yaklaşık 0,5 s sürer, sonra bellek serbest bırakılır. Bu <b>parametreler</b> hash string'inin içinde saklanır, böylece onları sonra artırabilirsin."
        ],
        "metrics": [
          {
            "label": "Login süresi (yaklaşık)",
            "value": "≈ 0,5 s"
          }
        ],
        "flows": [
          "login",
          "64 MB"
        ],
        "callout": "$argon2id$v=19$m=65536,t=3,p=4$…"
      },
      {
        "title": "GPU'nun çekirdeği değil, belleği biter",
        "text": [
          "Saldırgan da her tahmine 64 MB vermek zorunda. 24 GB'lık bir GPU'ya aynı anda 24 GB ÷ 64 MB = 384 tahmin sığar.",
          "16.384 çekirdeğinin çoğu boşta bekler. <b>Darboğaz</b> bellektir ve belleği ölçeklemek özel çiplerde bile pahalıdır."
        ],
        "subs": {
          "slots": "≈ 384 aynı anda"
        },
        "metrics": [
          {
            "label": "Önce",
            "value": "≈ 16.000 aynı anda"
          },
          {
            "label": "Argon2id 64 MB",
            "value": "≈ 384 aynı anda"
          }
        ],
        "flows": [
          "tahmin"
        ]
      },
      {
        "title": "Ne kullanmalı",
        "text": [
          "Yeni sistemler için <b>Argon2id</b> seç; 3 geçişli 64 MB, RFC 9106'da önerilen ayarlardan biridir. scrypt iyi bir ikinci seçenektir, sonra bcrypt.",
          "PBKDF2 yalnızca zaman açısından zordur; FIPS gibi bir standart gerektirdiğinde, yüksek bir iterasyon sayısıyla kullan."
        ],
        "takeaway": "GPU'lara karşı yalnızca yavaşlık yetmez: her tahmin bellek de istesin.",
        "flows": [
          "64 MB",
          "tahmin"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Argon2id'yi hash başına 256 MB ile ayarlıyorsun. Bir kırma GPU'sunun 24 GB'ı var. Aynı anda yaklaşık kaç tahmin çalıştırabilir?",
        "options": [
          "Yaklaşık 16.000",
          "Yaklaşık 96",
          "Yaklaşık 384",
          "Yaklaşık 24"
        ],
        "why": "24 GB ÷ 256 MB ≈ 96. Her tahmin ne kadar çok bellek isterse karta aynı anda o kadar az tahmin sığar."
      },
      {
        "q": "Hash başına benzer sürede bile bcrypt neden GPU'lara karşı Argon2id'den zayıftır?",
        "options": [
          "bcrypt'in salt'ı yok",
          "bcrypt yalnızca birkaç KB bellek ister, bu yüzden birçok tahmin paralel çalışır",
          "bcrypt daha kısa hash'ler üretir"
        ],
        "why": "bcrypt yavaştır ama bellekte küçüktür. Argon2id büyük bir bellek maliyeti seçmene izin verir, bu da aynı anda çalışan tahmin sayısını sınırlar."
      }
    ]
  }
});
