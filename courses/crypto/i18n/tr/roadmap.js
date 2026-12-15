// Türkçe: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Başlangıç",
      "phase": "Başlangıç",
      "intro": [
        "Kriptografi sana birkaç ayrı söz verir ve her araç bunların yalnızca bazılarını tutar. Bunları karıştırmak en yaygın hatadır.",
        "• **Gizlilik**: onu yalnızca doğru kişiler okuyabilir (şifreleme).",
        "• **Bütünlük**: yolda kimse onu değiştirmedi (hash'ler, MAC'ler).",
        "• **Kimlik doğruluğu**: gerçekten iddia ettiği kişiden geldi (MAC'ler, imzalar).",
        "• Algoritmalar herkese açıktır; yalnızca **anahtar** gizlidir (Kerckhoffs ilkesi)."
      ]
    },
    "step-1": {
      "title": "Hash'ler",
      "phase": "Bütünlük",
      "intro": [
        "Bir **kriptografik hash** her girdiyi kısa, sabit boyutlu bir parmak izine çevirir. Hesaplaması hızlıdır; tersine çevirmek ya da çakıştırmak pratikte imkânsızdır.",
        "• Aynı girdi, aynı digest; tek bir bit değişirse çıktının yaklaşık yarısı değişir.",
        "• Çakışma güvenliği çıktı boyutunun yalnızca yarısıdır (doğum günü sınırı).",
        "• MD5 ve SHA-1 çakışmalara karşı kırıktır; SHA-256, SHA-3 ya da BLAKE2 kullan."
      ]
    },
    "step-2": {
      "title": "MAC'ler",
      "phase": "Bütünlük",
      "intro": [
        "Bir hash, mesajı kimin gönderdiği hakkında hiçbir şey kanıtlamaz: herkes onu yeniden hesaplayabilir. Bir **MAC** gizli bir anahtar katar, böylece geçerli bir tag'i yalnızca anahtar sahipleri üretebilir.",
        "• HMAC (ya da bir şifrenin yerleşik tag'ini) kullan, asla kendi yaptığın hash(anahtar + mesaj)'ı değil.",
        "• Tag'leri sabit zamanlı bir karşılaştırmayla doğrula.",
        "• Bir MAC, anahtarı paylaşan taraflar arasında bütünlüğü ve kaynağı kanıtlar."
      ]
    },
    "step-3": {
      "title": "Parolalar",
      "phase": "Bütünlük",
      "intro": [
        "Parolalar, insanların tekrar tekrar kullandığı düşük entropili sırlardır. Bir veritabanı sızdığında, onları nasıl sakladığın saldırganların milyonlarını mı yoksa neredeyse hiçbirini mi kurtaracağını belirler.",
        "• Parolaları ya da onların hızlı hash'lerini asla saklama.",
        "• Her kullanıcıya benzersiz, rastgele bir **salt** ekle.",
        "• Yavaş bir parola hash'i kullan: Argon2id ya da scrypt (memory-hard), olmazsa bcrypt."
      ]
    },
    "step-4": {
      "title": "Rastgelelik",
      "phase": "Anahtarlar",
      "intro": [
        "Her anahtar, nonce ve token rastgele bitler olarak başlar. Saldırgan onları tahmin edebiliyorsa en güçlü şifre bile işe yaramaz.",
        "• İşletim sisteminin **CSPRNG**'sini kullan, asla genel amaçlı bir PRNG'yi değil.",
        "• Güç, entropi bitleriyle ölçülür: her bit tahmin sayısını ikiye katlar."
      ]
    },
    "step-5": {
      "title": "Anahtar Değişimi",
      "phase": "Anahtarlar",
      "intro": [
        "Hiç tanışmamış iki taraf, herkes dinlerken ortak bir sırda anlaşabilir. Bunu **Diffie–Hellman** mümkün kıldı ve neredeyse her güvenli bağlantının içinde o var.",
        "• Her taraf gizli bir sayı tutar ve ondan türetilen bir değeri yayınlar.",
        "• İkisi de aynı sırra ulaşır; dinleyen biri ayrık logaritma problemini çözmek zorunda kalır.",
        "• Kimliği doğrulanmamış anahtar değişimi, araya giren birine (man in the middle) yenilir."
      ]
    },
    "step-6": {
      "title": "Simetrik Şifreler",
      "phase": "Şifreleme",
      "intro": [
        "Bir **simetrik şifre** şifrelemek ve çözmek için aynı anahtarı kullanır. Gigabaytlarca veri için yeterince hızlıdır; şifreli verinin neredeyse tamamını bu yüzden o taşır.",
        "• AES 16 baytlık blokları şifreler; blokların nasıl zincirleneceğine bir **mod** karar verir.",
        "• ECB desenleri sızdırır; CTR ve GCM her mesaj için benzersiz bir nonce ister.",
        "• Aynı anahtarla bir nonce'u tekrar kullanmak düz metni açığa çıkarabilir."
      ]
    },
    "step-7": {
      "title": "Kimlik Doğrulamalı Şifreleme",
      "phase": "Şifreleme",
      "intro": [
        "Şifreleme veriyi gizler ama kurcalamayı durdurmaz. **Kimlik doğrulamalı şifreleme** (AEAD) bir tag ekler, böylece şifreli metindeki her değişiklik çözülmeden önce reddedilir.",
        "• Çıplak bir mod değil, AES-GCM ya da ChaCha20-Poly1305 kullan.",
        "• Hata mesajları ve zamanlama düz metni sızdırabilir (padding oracle'lar)."
      ]
    },
    "step-8": {
      "title": "RSA",
      "phase": "Açık anahtarlar",
      "intro": [
        "**RSA** herkese şifrelemek için bir açık anahtar verir ve çözmek için özel anahtarı saklar. Güvenliği, devasa bir sayıyı çarpanlarına ayırmanın ne kadar zor olduğuna dayanır.",
        "• Ham ('ders kitabı') RSA deterministiktir ve güvensizdir; OAEP padding kullan.",
        "• RSA yavaştır, bu yüzden küçük bir rastgele anahtarı korur ve veriyi AES şifreler."
      ]
    },
    "step-9": {
      "title": "Eliptik Eğriler",
      "phase": "Açık anahtarlar",
      "intro": [
        "**Eliptik eğri kriptografisi** RSA ile aynı güvenliği çok daha küçük anahtarlarla verir: 256 bitlik bir eğri anahtarı, 3072 bitlik bir RSA anahtarı kadar güçlüdür.",
        "• Bir noktayı bir sayıyla çarpmak kolaydır; bunu geri almak değil.",
        "• ECDH (X25519) anahtarlarda anlaşır; ECIES bir açık anahtara şifreler."
      ]
    },
    "step-10": {
      "title": "İmzalar",
      "phase": "Açık anahtarlar",
      "intro": [
        "Bir **dijital imza** özel anahtarla atılır ve açık anahtarla kontrol edilir. Herkes doğrulayabilir, başka kimse taklit edemez ve tek bir baytı değiştirmek onu bozar.",
        "• RSA, ECDSA ve EdDSA mesajın hash'ini imzalar.",
        "• ECDSA her imza için taze, gizli bir nonce ister; Ed25519 onu güvenle türetir."
      ]
    },
    "step-11": {
      "title": "Gerçek Dünyada",
      "phase": "Protokoller",
      "intro": [
        "Gerçek sistemler parçaları birleştirir: sertifikalar adları anahtarlara bağlar, TLS anahtar değişimini, imzaları ve AEAD'yi tek bir handshake'te birleştirir, tek kullanımlık kodlar da HMAC'i yeniden kullanır.",
        "• Tarayıcı bir siteye imzalı sertifikalardan oluşan bir zincir sayesinde güvenir.",
        "• TLS 1.3 şifreli bir bağlantıyı tek bir gidiş-dönüşte kurar."
      ]
    },
    "step-12": {
      "title": "Kimlik ve Medya",
      "phase": "Protokoller",
      "intro": [
        "Oturum açmak, erişim vermek ve bir filmi korumak aynı araçları yeniden kullanır: imzalar, rastgele challenge'lar, hash'ler ve AES.",
        "• Bir passkey taze bir challenge'ı site başına bir anahtarla imzalar, böylece phishing'le çalınacak ya da sızacak bir parola yoktur.",
        "• OAuth bir uygulamaya parolan yerine sınırlı, kısa ömürlü bir access token verir; PKCE tek kullanımlık kodu onu isteyen uygulamaya bağlar.",
        "• OpenID Connect bir ID token ekler: kim olduğunu söyleyen imzalı bir JWT; uygulama ona güvenmeden önce onu doğrulamalıdır.",
        "• Video DRM bir filmi AES ile bir kez şifreler ve her oynatıcıya içerik anahtarını, cihazına göre sarılmış bir lisans içinde verir."
      ]
    },
    "step-13": {
      "title": "Post-Quantum",
      "phase": "Protokoller",
      "intro": [
        "Büyük bir kuantum bilgisayar RSA'yı ve eliptik eğrileri kırar, ama AES-256'yı ya da SHA-256'yı kırmaz. Bugün kaydedilen veri daha sonra çözülebilir, bu yüzden geçiş çoktan başladı.",
        "• NIST, 2024'te ML-KEM'i (anahtar değişimi) ve ML-DSA'yı (imzalar) standartlaştırdı.",
        "• Tarayıcılar X25519'u ML-KEM ile birleştirir, böylece ikisinden birinin kırılması yetmez."
      ]
    }
  }
});
