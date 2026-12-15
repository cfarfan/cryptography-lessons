// Nederlands: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Start",
      "phase": "Start",
      "intro": [
        "Cryptografie doet je een paar verschillende beloftes, en elk middel houdt er maar een deel van. Ze door elkaar halen is de meest gemaakte fout.",
        "• **Vertrouwelijkheid**: alleen de juiste mensen kunnen het lezen (encryptie).",
        "• **Integriteit**: niemand heeft het onderweg veranderd (hashes, MAC's).",
        "• **Authenticiteit**: het komt echt van wie het zegt (MAC's, handtekeningen).",
        "• De algoritmes zijn openbaar; alleen de **sleutel** is geheim (het principe van Kerckhoffs)."
      ]
    },
    "step-1": {
      "title": "Hashes",
      "phase": "Integriteit",
      "intro": [
        "Een **cryptografische hash** maakt van elke input een korte vingerafdruk van vaste lengte. Hij is snel te berekenen en in de praktijk onmogelijk om te keren of te laten botsen.",
        "• Zelfde input, zelfde digest; één ander bit verandert ongeveer de helft van de output.",
        "• De veiligheid tegen botsingen is maar de helft van de outputlengte (de birthday bound).",
        "• MD5 en SHA-1 zijn gebroken voor botsingen; gebruik SHA-256, SHA-3 of BLAKE2."
      ]
    },
    "step-2": {
      "title": "MAC's",
      "phase": "Integriteit",
      "intro": [
        "Een hash bewijst niets over wie een bericht stuurde: iedereen kan hem opnieuw berekenen. Een **MAC** mengt er een geheime sleutel in, zodat alleen wie de sleutel heeft een geldige tag kan maken.",
        "• Gebruik HMAC (of de ingebouwde tag van een cipher), nooit een zelfgemaakte hash(sleutel + bericht).",
        "• Controleer tags met een constant-time vergelijking.",
        "• Een MAC bewijst integriteit en herkomst tussen partijen die een sleutel delen."
      ]
    },
    "step-3": {
      "title": "Wachtwoorden",
      "phase": "Integriteit",
      "intro": [
        "Wachtwoorden zijn geheimen met weinig entropie die mensen hergebruiken. Als een database lekt, bepaalt hoe je ze opsloeg of aanvallers er miljoenen terugvinden of bijna geen.",
        "• Sla nooit wachtwoorden op, en ook geen snelle hashes ervan.",
        "• Voeg per gebruiker een unieke willekeurige **salt** toe.",
        "• Gebruik een trage wachtwoordhash: Argon2id of scrypt (memory-hard), anders bcrypt."
      ]
    },
    "step-4": {
      "title": "Willekeur",
      "phase": "Sleutels",
      "intro": [
        "Elke sleutel, nonce en token begint als willekeurige bits. Als een aanvaller ze kan voorspellen, helpt de sterkste cipher niet.",
        "• Gebruik de **CSPRNG** van het besturingssysteem, nooit een gewone PRNG.",
        "• Sterkte tel je in bits entropie: elk bit verdubbelt het aantal gokken."
      ]
    },
    "step-5": {
      "title": "Key exchange",
      "phase": "Sleutels",
      "intro": [
        "Twee partijen die elkaar nooit ontmoet hebben, kunnen een gedeeld geheim afspreken terwijl iedereen meeluistert. **Diffie–Hellman** maakte dat mogelijk, en het zit in bijna elke beveiligde verbinding.",
        "• Elke kant houdt een privégetal en publiceert een waarde die ervan is afgeleid.",
        "• Beide komen op hetzelfde geheim uit; een luisteraar zou een discrete logaritme moeten oplossen.",
        "• Key exchange zonder authenticatie valt voor een man-in-the-middle."
      ]
    },
    "step-6": {
      "title": "Symmetrische ciphers",
      "phase": "Encryptie",
      "intro": [
        "Een **symmetrische cipher** gebruikt dezelfde sleutel om te versleutelen en te ontsleutelen. Hij is snel genoeg voor gigabytes, en daarom draagt hij bijna alle versleutelde data.",
        "• AES versleutelt blokken van 16 bytes; een **mode** bepaalt hoe blokken aan elkaar schakelen.",
        "• ECB lekt patronen; CTR en GCM hebben per bericht een unieke nonce nodig.",
        "• Een nonce hergebruiken met dezelfde sleutel kan de plaintext blootleggen."
      ]
    },
    "step-7": {
      "title": "Authenticated encryption",
      "phase": "Encryptie",
      "intro": [
        "Encryptie verbergt data maar houdt knoeien niet tegen. **Authenticated encryption** (AEAD) voegt een tag toe, zodat elke wijziging in de ciphertext wordt geweigerd vóór het ontsleutelen.",
        "• Gebruik AES-GCM of ChaCha20-Poly1305, geen kale mode.",
        "• Foutmeldingen en timing kunnen de plaintext lekken (padding oracles)."
      ]
    },
    "step-8": {
      "title": "RSA",
      "phase": "Publieke sleutels",
      "intro": [
        "**RSA** geeft iedereen een publieke sleutel om mee te versleutelen en houdt de privésleutel om te ontsleutelen. De veiligheid hangt af van hoe moeilijk het is om een enorm getal te ontbinden.",
        "• Kale ('textbook') RSA is deterministisch en onveilig; gebruik OAEP-padding.",
        "• RSA is traag, dus het beschermt een kleine willekeurige sleutel en AES versleutelt de data."
      ]
    },
    "step-9": {
      "title": "Elliptische curves",
      "phase": "Publieke sleutels",
      "intro": [
        "**Elliptische-curvecryptografie** geeft dezelfde veiligheid als RSA met veel kleinere sleutels: een curvesleutel van 256 bits is ongeveer even sterk als een RSA-sleutel van 3072 bits.",
        "• Een punt met een getal vermenigvuldigen is makkelijk; het terugdraaien niet.",
        "• ECDH (X25519) spreekt sleutels af; ECIES versleutelt naar een publieke sleutel."
      ]
    },
    "step-10": {
      "title": "Handtekeningen",
      "phase": "Publieke sleutels",
      "intro": [
        "Een **digitale handtekening** maak je met een privésleutel en controleer je met de publieke sleutel. Iedereen kan hem verifiëren, niemand anders kan hem vervalsen, en één byte veranderen breekt hem.",
        "• RSA, ECDSA en EdDSA ondertekenen allemaal een hash van het bericht.",
        "• ECDSA heeft per handtekening een verse geheime nonce nodig; Ed25519 leidt die veilig af."
      ]
    },
    "step-11": {
      "title": "In de echte wereld",
      "phase": "Protocollen",
      "intro": [
        "Echte systemen combineren de onderdelen: certificaten koppelen namen aan sleutels, TLS voegt key exchange, handtekeningen en AEAD samen in één handshake, en eenmalige codes hergebruiken HMAC.",
        "• Een browser vertrouwt een site via een keten van ondertekende certificaten.",
        "• TLS 1.3 zet in één round trip een versleutelde verbinding op."
      ]
    },
    "step-12": {
      "title": "Identiteit en media",
      "phase": "Protocollen",
      "intro": [
        "Inloggen, toegang geven en een film beschermen hergebruiken allemaal dezelfde middelen: handtekeningen, willekeurige challenges, hashes en AES.",
        "• Een passkey ondertekent een verse challenge met een sleutel per site, dus er is geen wachtwoord om te phishen of te lekken.",
        "• OAuth geeft een app een beperkte, kortlevende access token in plaats van je wachtwoord; PKCE koppelt de eenmalige code aan de app die erom vroeg.",
        "• OpenID Connect voegt een ID token toe: een ondertekende JWT die zegt wie je bent, en die de app moet verifiëren voordat hij hem vertrouwt.",
        "• Video-DRM versleutelt een film één keer met AES en geeft elke speler de content key in een licentie die voor zijn apparaat is ingepakt."
      ]
    },
    "step-13": {
      "title": "Post-quantum",
      "phase": "Protocollen",
      "intro": [
        "Een grote quantumcomputer zou RSA en elliptische curves breken, maar niet AES-256 of SHA-256. Data die vandaag wordt opgenomen, kan later worden ontsleuteld, dus de overstap is al begonnen.",
        "• NIST standaardiseerde in 2024 ML-KEM (key exchange) en ML-DSA (handtekeningen).",
        "• Browsers combineren X25519 met ML-KEM, zodat het breken van één van beide niet genoeg is."
      ]
    }
  }
});
