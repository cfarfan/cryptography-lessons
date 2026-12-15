// Français: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Départ",
      "phase": "Départ",
      "intro": [
        "La cryptographie vous fait quelques promesses distinctes, et chaque outil n'en tient que certaines. Les confondre est l'erreur la plus courante.",
        "• **Confidentialité** : seules les bonnes personnes peuvent lire (chiffrement).",
        "• **Intégrité** : personne n'a rien modifié en route (hashes, MAC).",
        "• **Authenticité** : ça vient vraiment de qui le prétend (MAC, signatures).",
        "• Les algorithmes sont publics ; seule la **clé** est secrète (principe de Kerckhoffs)."
      ]
    },
    "step-1": {
      "title": "Hashes",
      "phase": "Intégrité",
      "intro": [
        "Un **hash cryptographique** transforme n'importe quelle entrée en une empreinte courte de taille fixe. Il se calcule vite et il est en pratique impossible à inverser ou à faire entrer en collision.",
        "• Même entrée, même digest ; un seul bit modifié change environ la moitié de la sortie.",
        "• La résistance aux collisions ne vaut que la moitié de la taille de sortie (borne des anniversaires).",
        "• MD5 et SHA-1 sont cassés pour les collisions ; utilisez SHA-256, SHA-3 ou BLAKE2."
      ]
    },
    "step-2": {
      "title": "MAC",
      "phase": "Intégrité",
      "intro": [
        "Un hash ne prouve rien sur l'expéditeur : n'importe qui peut le recalculer. Un **MAC** y mêle une clé secrète, donc seuls ceux qui la détiennent peuvent produire un tag valide.",
        "• Utilisez HMAC (ou le tag intégré d'un chiffrement), jamais un hash(clé + message) fait maison.",
        "• Vérifiez les tags avec une comparaison en temps constant.",
        "• Un MAC prouve l'intégrité et l'origine entre parties qui partagent une clé."
      ]
    },
    "step-3": {
      "title": "Mots de passe",
      "phase": "Intégrité",
      "intro": [
        "Les mots de passe sont des secrets à faible entropie que les gens réutilisent. Quand une base fuit, votre façon de les stocker décide si les attaquants en récupèrent des millions ou presque aucun.",
        "• Ne stockez jamais les mots de passe, ni leurs hashes rapides.",
        "• Ajoutez un **salt** aléatoire unique par utilisateur.",
        "• Utilisez un hash de mot de passe lent : Argon2id ou scrypt (memory-hard), sinon bcrypt."
      ]
    },
    "step-4": {
      "title": "Aléatoire",
      "phase": "Clés",
      "intro": [
        "Chaque clé, nonce et token naît de bits aléatoires. Si un attaquant peut les prédire, le meilleur chiffrement ne sert à rien.",
        "• Utilisez le **CSPRNG** du système d'exploitation, jamais un PRNG généraliste.",
        "• La force se compte en bits d'entropie : chaque bit double le nombre d'essais."
      ]
    },
    "step-5": {
      "title": "Échange de clés",
      "phase": "Clés",
      "intro": [
        "Deux parties qui ne se sont jamais vues peuvent convenir d'un secret commun pendant que tout le monde écoute. **Diffie–Hellman** l'a rendu possible, et on le trouve dans presque toute connexion sécurisée.",
        "• Chaque côté garde un nombre privé et publie une valeur qui en dérive.",
        "• Les deux obtiennent le même secret ; un espion devrait résoudre un logarithme discret.",
        "• Un échange de clés non authentifié tombe face à un man in the middle."
      ]
    },
    "step-6": {
      "title": "Chiffrement symétrique",
      "phase": "Chiffrement",
      "intro": [
        "Un **chiffrement symétrique** utilise la même clé pour chiffrer et déchiffrer. Il est assez rapide pour des gigaoctets, c'est pourquoi il transporte presque toutes les données chiffrées.",
        "• AES chiffre des blocs de 16 octets ; un **mode** décide comment les blocs s'enchaînent.",
        "• ECB laisse fuiter des motifs ; CTR et GCM exigent un nonce unique par message.",
        "• Réutiliser un nonce avec la même clé peut exposer le texte clair."
      ]
    },
    "step-7": {
      "title": "Chiffrement authentifié",
      "phase": "Chiffrement",
      "intro": [
        "Le chiffrement cache les données mais n'empêche pas la falsification. Le **chiffrement authentifié** (AEAD) ajoute un tag : toute modification du chiffré est rejetée avant le déchiffrement.",
        "• Utilisez AES-GCM ou ChaCha20-Poly1305, pas un mode nu.",
        "• Les messages d'erreur et le timing peuvent révéler le texte clair (padding oracles)."
      ]
    },
    "step-8": {
      "title": "RSA",
      "phase": "Clés publiques",
      "intro": [
        "**RSA** donne à tous une clé publique pour chiffrer et garde la clé privée pour déchiffrer. Sa sécurité repose sur la difficulté de factoriser un nombre énorme.",
        "• RSA brut (« textbook ») est déterministe et dangereux ; utilisez le padding OAEP.",
        "• RSA est lent : il protège une petite clé aléatoire, et AES chiffre les données."
      ]
    },
    "step-9": {
      "title": "Courbes elliptiques",
      "phase": "Clés publiques",
      "intro": [
        "La **cryptographie sur courbes elliptiques** offre la même sécurité que RSA avec des clés bien plus petites : une clé de courbe de 256 bits vaut à peu près une clé RSA de 3 072 bits.",
        "• Multiplier un point par un nombre est facile ; l'inverser ne l'est pas.",
        "• ECDH (X25519) établit des clés ; ECIES chiffre vers une clé publique."
      ]
    },
    "step-10": {
      "title": "Signatures",
      "phase": "Clés publiques",
      "intro": [
        "Une **signature numérique** se fait avec une clé privée et se vérifie avec la clé publique. Tout le monde peut la vérifier, personne d'autre ne peut la forger, et changer un seul octet la casse.",
        "• RSA, ECDSA et EdDSA signent tous un hash du message.",
        "• ECDSA exige un nonce secret neuf par signature ; Ed25519 le dérive de façon sûre."
      ]
    },
    "step-11": {
      "title": "Dans le monde réel",
      "phase": "Protocoles",
      "intro": [
        "Les vrais systèmes combinent les pièces : les certificats lient des noms à des clés, TLS assemble échange de clés, signatures et AEAD en un seul handshake, et les codes à usage unique réutilisent HMAC.",
        "• Un navigateur fait confiance à un site via une chaîne de certificats signés.",
        "• TLS 1.3 établit une connexion chiffrée en un seul aller-retour."
      ]
    },
    "step-12": {
      "title": "Identité et médias",
      "phase": "Protocoles",
      "intro": [
        "Se connecter, accorder un accès et protéger un film réutilisent les mêmes outils : signatures, challenges aléatoires, hashes et AES.",
        "• Une passkey signe un challenge neuf avec une clé propre au site : plus de mot de passe à hameçonner ou à faire fuiter.",
        "• OAuth donne à une app un access token limité et de courte durée au lieu de votre mot de passe ; PKCE lie le code à usage unique à l'app qui l'a demandé.",
        "• OpenID Connect ajoute un ID token : un JWT signé qui dit qui vous êtes, que l'app doit vérifier avant de s'y fier.",
        "• Le DRM vidéo chiffre un film une fois avec AES et remet à chaque lecteur la clé du contenu dans une licence emballée pour son appareil."
      ]
    },
    "step-13": {
      "title": "Post-quantique",
      "phase": "Protocoles",
      "intro": [
        "Un grand ordinateur quantique casserait RSA et les courbes elliptiques, mais pas AES-256 ni SHA-256. Des données enregistrées aujourd'hui pourraient être déchiffrées plus tard : la transition a déjà commencé.",
        "• Le NIST a standardisé ML-KEM (échange de clés) et ML-DSA (signatures) en 2024.",
        "• Les navigateurs combinent X25519 et ML-KEM : casser l'un des deux ne suffit pas."
      ]
    }
  }
});
