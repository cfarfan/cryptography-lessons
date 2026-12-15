// Polski: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Start",
      "phase": "Start",
      "intro": [
        "Kryptografia daje ci kilka różnych obietnic, a każde narzędzie dotrzymuje tylko części z nich. Mylenie ich to najczęstszy błąd.",
        "• **Poufność**: przeczytać mogą to tylko właściwe osoby (szyfrowanie).",
        "• **Integralność**: nikt tego nie zmienił po drodze (hashe, MAC-i).",
        "• **Autentyczność**: to naprawdę pochodzi od tego, kto się podaje (MAC-i, podpisy).",
        "• Algorytmy są publiczne; tajny jest tylko **klucz** (zasada Kerckhoffsa)."
      ]
    },
    "step-1": {
      "title": "Hashe",
      "phase": "Integralność",
      "intro": [
        "**Hash kryptograficzny** zamienia dowolne dane w krótki odcisk palca o stałym rozmiarze. Liczy się go szybko, a odwrócić go lub znaleźć kolizję praktycznie się nie da.",
        "• Te same dane, ten sam skrót; jeden zmieniony bit zmienia mniej więcej połowę wyniku.",
        "• Odporność na kolizje to tylko połowa rozmiaru wyniku (granica urodzinowa).",
        "• MD5 i SHA-1 mają złamaną odporność na kolizje; używaj SHA-256, SHA-3 lub BLAKE2."
      ]
    },
    "step-2": {
      "title": "MAC-i",
      "phase": "Integralność",
      "intro": [
        "Hash nic nie mówi o tym, kto wysłał wiadomość: każdy może go policzyć od nowa. **MAC** dokłada tajny klucz, więc poprawny tag wytworzą tylko posiadacze klucza.",
        "• Używaj HMAC (albo wbudowanego tagu szyfru), nigdy domowego hash(klucz + wiadomość).",
        "• Sprawdzaj tagi porównaniem w stałym czasie.",
        "• MAC dowodzi integralności i pochodzenia między stronami, które dzielą klucz."
      ]
    },
    "step-3": {
      "title": "Hasła",
      "phase": "Integralność",
      "intro": [
        "Hasła to sekrety o niskiej entropii, które ludzie używają wielokrotnie. Gdy baza wycieknie, sposób ich przechowania decyduje, czy napastnik odzyska miliony, czy prawie nic.",
        "• Nigdy nie przechowuj haseł ani ich szybkich hashy.",
        "• Dodaj unikalny losowy **salt** dla każdego użytkownika.",
        "• Użyj wolnego hasha haseł: Argon2id lub scrypt (memory-hard), a jeśli nie, bcrypt."
      ]
    },
    "step-4": {
      "title": "Losowość",
      "phase": "Klucze",
      "intro": [
        "Każdy klucz, nonce i token zaczyna się od losowych bitów. Jeśli napastnik potrafi je przewidzieć, nawet najsilniejszy szyfr nie pomoże.",
        "• Używaj **CSPRNG** systemu operacyjnego, nigdy zwykłego PRNG.",
        "• Siłę liczy się w bitach entropii: każdy bit podwaja liczbę prób."
      ]
    },
    "step-5": {
      "title": "Wymiana kluczy",
      "phase": "Klucze",
      "intro": [
        "Dwie strony, które nigdy się nie spotkały, mogą uzgodnić wspólny sekret, choć wszyscy słuchają. Umożliwił to **Diffie–Hellman** i jest on w niemal każdym bezpiecznym połączeniu.",
        "• Każda strona trzyma prywatną liczbę i publikuje wartość z niej wyliczoną.",
        "• Obie dochodzą do tego samego sekretu; podsłuchujący musiałby rozwiązać logarytm dyskretny.",
        "• Wymiana kluczy bez uwierzytelnienia pada ofiarą man in the middle."
      ]
    },
    "step-6": {
      "title": "Szyfry symetryczne",
      "phase": "Szyfrowanie",
      "intro": [
        "**Szyfr symetryczny** używa tego samego klucza do szyfrowania i odszyfrowania. Jest na tyle szybki, że radzi sobie z gigabajtami, dlatego przenosi prawie wszystkie zaszyfrowane dane.",
        "• AES szyfruje bloki po 16 bajtów; **tryb** decyduje, jak bloki się łączą.",
        "• ECB zdradza wzorce; CTR i GCM potrzebują unikalnego nonce dla każdej wiadomości.",
        "• Ponowne użycie nonce z tym samym kluczem może odsłonić tekst jawny."
      ]
    },
    "step-7": {
      "title": "Szyfrowanie uwierzytelnione",
      "phase": "Szyfrowanie",
      "intro": [
        "Szyfrowanie ukrywa dane, ale nie powstrzymuje manipulacji. **Szyfrowanie uwierzytelnione** (AEAD) dodaje tag, więc każda zmiana szyfrogramu zostaje odrzucona przed odszyfrowaniem.",
        "• Używaj AES-GCM lub ChaCha20-Poly1305, a nie gołego trybu.",
        "• Komunikaty błędów i czas odpowiedzi mogą zdradzić tekst jawny (padding oracle)."
      ]
    },
    "step-8": {
      "title": "RSA",
      "phase": "Klucze publiczne",
      "intro": [
        "**RSA** daje wszystkim klucz publiczny do szyfrowania, a klucz prywatny zostaje do odszyfrowania. Jego bezpieczeństwo opiera się na tym, jak trudno rozłożyć ogromną liczbę na czynniki.",
        "• Surowe („podręcznikowe”) RSA jest deterministyczne i niebezpieczne; używaj paddingu OAEP.",
        "• RSA jest wolne, więc chroni mały losowy klucz, a dane szyfruje AES."
      ]
    },
    "step-9": {
      "title": "Krzywe eliptyczne",
      "phase": "Klucze publiczne",
      "intro": [
        "**Kryptografia krzywych eliptycznych** daje to samo bezpieczeństwo co RSA przy dużo mniejszych kluczach: 256-bitowy klucz na krzywej jest mniej więcej tak silny jak 3072-bitowy klucz RSA.",
        "• Pomnożenie punktu przez liczbę jest łatwe; cofnięcie tego już nie.",
        "• ECDH (X25519) uzgadnia klucze; ECIES szyfruje do klucza publicznego."
      ]
    },
    "step-10": {
      "title": "Podpisy",
      "phase": "Klucze publiczne",
      "intro": [
        "**Podpis cyfrowy** tworzy się kluczem prywatnym i sprawdza kluczem publicznym. Każdy może go zweryfikować, nikt inny nie może go podrobić, a zmiana jednego bajtu go psuje.",
        "• RSA, ECDSA i EdDSA podpisują hash wiadomości.",
        "• ECDSA potrzebuje świeżego tajnego nonce przy każdym podpisie; Ed25519 wylicza go bezpiecznie."
      ]
    },
    "step-11": {
      "title": "W prawdziwym świecie",
      "phase": "Protokoły",
      "intro": [
        "Prawdziwe systemy łączą te elementy: certyfikaty wiążą nazwy z kluczami, TLS splata wymianę kluczy, podpisy i AEAD w jeden handshake, a kody jednorazowe wykorzystują HMAC.",
        "• Przeglądarka ufa stronie dzięki łańcuchowi podpisanych certyfikatów.",
        "• TLS 1.3 zestawia szyfrowane połączenie w jednej wymianie tam i z powrotem."
      ]
    },
    "step-12": {
      "title": "Tożsamość i media",
      "phase": "Protokoły",
      "intro": [
        "Logowanie, nadawanie dostępu i ochrona filmu korzystają z tych samych narzędzi: podpisów, losowych wyzwań, hashy i AES.",
        "• Passkey podpisuje świeże wyzwanie kluczem osobnym dla każdej strony, więc nie ma hasła, które można wyłudzić lub ujawnić.",
        "• OAuth daje aplikacji ograniczony, krótko żyjący access token zamiast twojego hasła; PKCE wiąże jednorazowy kod z aplikacją, która o niego prosiła.",
        "• OpenID Connect dodaje ID token: podpisany JWT mówiący, kim jesteś, który aplikacja musi zweryfikować, zanim mu zaufa.",
        "• DRM wideo szyfruje film raz za pomocą AES i przekazuje każdemu odtwarzaczowi klucz treści w licencji opakowanej dla jego urządzenia."
      ]
    },
    "step-13": {
      "title": "Post-quantum",
      "phase": "Protokoły",
      "intro": [
        "Duży komputer kwantowy złamałby RSA i krzywe eliptyczne, choć nie AES-256 ani SHA-256. Dane nagrane dziś mogą zostać odszyfrowane później, więc przejście już się zaczęło.",
        "• NIST ustandaryzował w 2024 ML-KEM (wymiana kluczy) i ML-DSA (podpisy).",
        "• Przeglądarki łączą X25519 z ML-KEM, więc złamanie jednego z nich nie wystarczy."
      ]
    }
  }
}
);
