// Français: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "sign-verify": {
    "title": "Signer avec la privée, vérifier avec la publique",
    "summary": "Un éditeur signe une mise à jour logicielle ; chaque portable la vérifie avec la clé publique de l'éditeur, et un miroir qui change un seul octet se fait prendre.",
    "nodes": {
      "upd": {
        "label": "Mise à jour 2.4",
        "sub": "app-2.4.pkg · 80 Mo"
      },
      "hash": {
        "label": "SHA-256",
        "sub": "digest de 32 octets",
        "tag": "hash"
      },
      "sign": {
        "label": "Signer",
        "sub": "clé privée de l'éditeur",
        "tag": "éditeur"
      },
      "mirror": {
        "label": "Miroir de téléchargement",
        "sub": "géré par un tiers",
        "tag": "miroir"
      },
      "laptop": {
        "label": "Portable",
        "sub": "a la clé publique de l'éditeur"
      },
      "verify": {
        "label": "Vérifier",
        "sub": "hasher, contrôler la sig",
        "tag": "updater"
      }
    },
    "edges": {
      "u-m": "fichier",
      "s-m": "signature",
      "m-l": "fichier + sig"
    },
    "steps": [
      {
        "title": "Les mises à jour passent par des inconnus",
        "text": [
          "Un éditeur publie une mise à jour de 80 Mo. Elle atteint des millions de portables via des miroirs de téléchargement que l'éditeur ne gère pas.",
          "Chaque portable ne doit l'installer que si elle est <b>exactement</b> ce que l'éditeur a produit."
        ],
        "metrics": [
          {
            "label": "Mise à jour",
            "value": "80 Mo"
          }
        ],
        "flows": [
          "fichier",
          "fichier"
        ]
      },
      {
        "title": "D'abord, hasher le fichier",
        "text": [
          "Signer directement 80 Mo serait lent, alors l'éditeur commence par le hasher avec SHA-256.",
          "Le <b>digest</b> de 32 octets représente tout le fichier : changez un seul octet et le digest change du tout au tout."
        ],
        "metrics": [
          {
            "label": "Digest",
            "value": "32 o"
          }
        ],
        "flows": [
          "80 Mo"
        ]
      },
      {
        "title": "Signer le digest avec la clé privée",
        "text": [
          "L'éditeur signe le digest avec sa clé privée. Le résultat est une <b>signature</b> : 64 octets avec Ed25519 ou ECDSA P-256.",
          "Seule la clé privée peut la produire. La signature est livrée à côté du fichier."
        ],
        "metrics": [
          {
            "label": "Signature",
            "value": "64 o"
          }
        ],
        "flows": [
          "digest",
          "sig"
        ]
      },
      {
        "title": "Qui a la clé publique peut vérifier",
        "text": [
          "Le portable a été livré avec la clé publique de l'éditeur intégrée. Il hashe le fichier reçu et vérifie la signature par rapport à ce digest.",
          "Ça correspond : la mise à jour est <b>authentique</b> et s'installe."
        ],
        "takeaway": "La clé privée signe, la clé publique vérifie. Tout le monde peut vérifier ; un seul peut signer.",
        "flows": [
          "fichier + sig",
          "valide"
        ]
      },
      {
        "title": "Un octet changé, et la vérification échoue",
        "text": [
          "Un miroir piraté glisse un malware et modifie le fichier. Le digest du portable ne correspond plus à celui qui a été signé : la vérification échoue et la mise à jour est <b>rejetée</b>.",
          "L'attaquant ne peut pas signer le nouveau fichier : il faudrait la clé privée de l'éditeur."
        ],
        "takeaway": "Une signature lie les octets exacts au détenteur de la clé. Toute modification la casse.",
        "subs": {
          "mirror": "piraté · 1 octet changé",
          "verify": "invalide · rejetée"
        },
        "metrics": [
          {
            "label": "Octets changés",
            "value": "1"
          },
          {
            "label": "Installée",
            "value": "non"
          }
        ],
        "flows": [
          "trafiqué",
          "invalide"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une attaquante sur le miroir remplace à la fois la mise à jour et sa signature, en signant le faux avec sa propre clé privée. Que fait le portable ?",
        "options": [
          "Il l'installe : le fichier et sa signature correspondent",
          "Il la rejette : la signature ne se vérifie pas avec la clé publique de l'éditeur intégrée au portable",
          "Il l'installe si le hash SHA-256 du téléchargement correspond",
          "Il demande au miroir quelle clé l'a signée"
        ],
        "why": "Une signature ne compte que si elle se vérifie avec une clé en laquelle vous avez déjà confiance. Le portable vérifie avec la clé publique de l'éditeur, pas avec n'importe quelle clé arrivée avec le téléchargement."
      },
      {
        "q": "Un miroir publie la mise à jour de l'éditeur avec un hash SHA-256 correspondant à côté, mais sans signature. Pourquoi est-ce plus faible ?",
        "options": [
          "SHA-256 est cassé",
          "Qui modifie le fichier peut aussi modifier le hash publié",
          "Les hashes sont trop longs à comparer"
        ],
        "why": "Un hash seul n'a aucune clé derrière lui. Une signature ne peut être produite qu'avec la clé privée, donc un attaquant ne peut pas la recréer."
      }
    ]
  },
  "ecdsa-nonce": {
    "title": "Réutiliser un nonce ECDSA livre la clé privée",
    "summary": "Le serveur de signature d'un fabricant de consoles utilisait le même nonce secret pour chaque signature ; deux signatures ont suffi pour calculer la clé privée.",
    "nodes": {
      "signer": {
        "label": "Serveur de signature",
        "sub": "clé d · nonce k",
        "tag": "fabricant"
      },
      "sig1": {
        "label": "Signature 1",
        "sub": "jeu A · (r, s₁)"
      },
      "sig2": {
        "label": "Signature 2",
        "sub": "jeu B · (r, s₂)"
      },
      "eve": {
        "label": "Attaquant",
        "sub": "collecte les sigs publiques",
        "tag": "attaquant"
      },
      "kn": {
        "label": "Nonce k",
        "sub": "jouet : k = 17",
        "tag": "retrouvé"
      },
      "dn": {
        "label": "Clé privée d",
        "sub": "jouet : d = 42",
        "tag": "retrouvée"
      }
    },
    "edges": {
      "e-k": "soustraire",
      "k-d": "résoudre"
    },
    "steps": [
      {
        "title": "Chaque signature ECDSA exige un secret neuf",
        "text": [
          "Une signature ECDSA, ce sont deux nombres (r, s). r vient du point k·G ; s mêle k, le hash du message h et la clé privée d : s = (h + r·d) / k.",
          "k est le <b>nonce</b>. Il doit être aléatoire, secret et ne jamais servir deux fois."
        ],
        "metrics": [
          {
            "label": "Nombres jouets",
            "value": "mod 101"
          }
        ]
      },
      {
        "title": "Un signataire bogué réutilise k",
        "text": [
          "Ce serveur de signature utilisait le même k pour chaque signature. Même k, même point k·G, donc le même r apparaît dans chaque signature.",
          "N'importe qui peut repérer le <b>r répété</b>. Valeurs jouets : r = 23, s₁ = 99 (jeu A), s₂ = 66 (jeu B)."
        ],
        "subs": {
          "sig1": "A · r = 23, s₁ = 99",
          "sig2": "B · r = 23, s₂ = 66"
        },
        "flows": [
          "r = 23",
          "r = 23"
        ]
      },
      {
        "title": "Les signatures sont publiques",
        "text": [
          "Les signatures sont livrées dans chaque jeu, et les hashes des jeux A et B sont faciles à calculer : jouet h₁ = 10, h₂ = 55.",
          "L'attaquant a maintenant deux équations avec les deux mêmes inconnues, k et d. C'est un <b>système soluble</b>."
        ],
        "subs": {
          "eve": "h₁ = 10, h₂ = 55"
        },
        "flows": [
          "r, s₁, h₁",
          "r, s₂, h₂"
        ]
      },
      {
        "title": "Soustraire pour obtenir k",
        "text": [
          "Soustrayez les deux équations et d disparaît : s₁ − s₂ = (h₁ − h₂) / k.",
          "Donc k = (h₁ − h₂) / (s₁ − s₂). Jouet : (10 − 55) / (99 − 66) mod 101 = 17. Le <b>nonce</b> secret est dévoilé."
        ],
        "flows": [
          "k = 17"
        ],
        "callout": "k = (h₁ − h₂) / (s₁ − s₂)"
      },
      {
        "title": "Puis la clé privée",
        "text": [
          "Une fois k connu, réarrangez l'une ou l'autre signature : d = (s·k − h) / r.",
          "Jouet : (99·17 − 10) / 23 mod 101 = 42. C'est la <b>clé privée</b>. L'attaquant peut désormais tout signer au nom du fabricant de consoles."
        ],
        "metrics": [
          {
            "label": "Signatures nécessaires",
            "value": "2"
          }
        ],
        "flows": [
          "d = 42"
        ],
        "callout": "d = (s₁·k − h₁) / r"
      },
      {
        "title": "C'est arrivé à une console de jeu",
        "text": [
          "En 2010, des chercheurs ont montré que le serveur de signature de code d'une console utilisait un k constant. Ils ont retrouvé la clé, et n'importe qui pouvait signer des logiciels que la console exécuterait.",
          "Même quelques <b>bits biaisés</b> dans k laissent fuiter d sur de nombreuses signatures, via des attaques par réseaux euclidiens."
        ],
        "takeaway": "ECDSA : un seul nonce répété expose la clé privée. k doit être unique et secret.",
        "subs": {
          "signer": "clé d dévoilée"
        }
      }
    ],
    "quiz": [
      {
        "q": "Vous voyez deux signatures ECDSA de la même clé avec la même valeur r. Qu'est-ce que cela vous dit ?",
        "options": [
          "Rien ; r est public de toute façon",
          "Le même nonce k a été réutilisé, donc la clé privée peut être calculée",
          "Les deux messages étaient identiques",
          "Les signatures sont invalides"
        ],
        "why": "r ne dépend que de k. Un r répété veut dire un k répété, et deux signatures avec le même k donnent deux équations qui livrent k puis d."
      },
      {
        "q": "Une équipe génère k à partir d'un compteur (1, 2, 3, …) pour qu'il ne se répète jamais. Est-ce sûr ?",
        "options": [
          "Oui, k ne se répète jamais",
          "Non, k doit aussi être secret et imprévisible ; un k connu révèle d à partir d'une seule signature",
          "Seulement si le compteur part d'un grand nombre"
        ],
        "why": "Avec k connu, d = (s·k − h)/r à partir d'une seule signature. Le nonce doit être unique, secret et uniformément aléatoire (ou dérivé de façon déterministe, comme le font la RFC 6979 et EdDSA)."
      }
    ]
  },
  "ed25519": {
    "title": "Ed25519",
    "summary": "Vous créez une clé SSH avec ssh-keygen -t ed25519 : le nonce vient d'un hash au lieu d'un générateur aléatoire, les clés font 32 octets et les signatures 64.",
    "nodes": {
      "priv": {
        "label": "Clé privée",
        "sub": "graine de 32 octets",
        "tag": "secret"
      },
      "msg": {
        "label": "Données de connexion",
        "sub": "session SSH à signer"
      },
      "rng": {
        "label": "Générateur aléatoire",
        "sub": "ECDSA en a besoin à chaque fois"
      },
      "nonce": {
        "label": "Nonce",
        "sub": "ECDSA : k aléatoire",
        "tag": "par signature"
      },
      "sig": {
        "label": "Signature",
        "sub": "R ‖ S · 64 octets"
      },
      "server": {
        "label": "Serveur SSH",
        "sub": "authorized_keys"
      }
    },
    "edges": {
      "r-n": "k aléatoire",
      "n-s": "r"
    },
    "steps": [
      {
        "title": "ECDSA parie sur le générateur aléatoire",
        "text": [
          "ECDSA a besoin d'un nonce aléatoire neuf pour chaque signature. Un générateur faible (une VM clonée, une bibliothèque boguée) peut laisser fuiter la clé.",
          "Vous créez une clé SSH et voulez éliminer complètement ce <b>mode de défaillance</b>."
        ]
      },
      {
        "title": "EdDSA obtient le nonce par un hash",
        "text": [
          "Ed25519 calcule le nonce comme le SHA-512 d'une moitié secrète de la clé hashée, plus le message. Aucun générateur aléatoire au moment de signer.",
          "Même message, même nonce ; message différent, nonce différent. Ce <b>nonce déterministe</b> ne peut pas se répéter par accident."
        ],
        "takeaway": "Pas d'aléa pendant la signature, donc pas de bugs de mauvais aléa.",
        "subs": {
          "nonce": "SHA-512(moitié de clé ‖ msg)",
          "rng": "inutile"
        },
        "labels": {
          "r-n": "pas utilisé"
        },
        "flows": [
          "moitié de clé",
          "msg"
        ]
      },
      {
        "title": "Petites clés, petites signatures",
        "text": [
          "Le nonce donne le point R ; la signature est R plus un nombre S : 64 octets au total.",
          "La clé publique fait 32 octets. Ed25519 offre environ 128 bits de sécurité sur la courbe <b>edwards25519</b>, le même corps que X25519."
        ],
        "metrics": [
          {
            "label": "Clé publique",
            "value": "32 o"
          },
          {
            "label": "Signature",
            "value": "64 o"
          },
          {
            "label": "Sécurité",
            "value": "~128 bits"
          }
        ],
        "flows": [
          "R"
        ]
      },
      {
        "title": "Connexion SSH avec ssh-ed25519",
        "text": [
          "<code>ssh-keygen -t ed25519</code> écrit une ligne publique comme <code>ssh-ed25519 AAAAC3Nz…</code> que vous ajoutez au fichier <b>authorized_keys</b> du serveur.",
          "À la connexion, votre portable signe les données de session ; le serveur les vérifie avec cette clé de 32 octets."
        ],
        "subs": {
          "server": "authorized_keys · OK"
        },
        "flows": [
          "sig"
        ],
        "callout": "ssh-ed25519 AAAAC3Nz… you@laptop"
      },
      {
        "title": "Rapide et difficile à mal utiliser",
        "text": [
          "Ed25519 signe et vérifie vite, et a été conçu pour tourner en <b>temps constant</b> : le timing ne laisse pas fuiter la clé.",
          "Pour les nouvelles clés de signature, c'est le choix par défaut dans SSH, et il est très utilisé pour signer paquets et commits."
        ],
        "takeaway": "Ed25519 : nonces déterministes, clés de 32 octets, signatures de 64 octets."
      }
    ],
    "quiz": [
      {
        "q": "Vous signez deux fois le même message avec la même clé Ed25519. Qu'obtenez-vous ?",
        "options": [
          "Deux signatures différentes, à cause d'un nonce aléatoire",
          "La même signature les deux fois",
          "Une erreur : un message ne peut être signé qu'une fois"
        ],
        "why": "Le nonce est un hash de la clé et du message : les mêmes entrées donnent le même nonce et la même signature."
      },
      {
        "q": "Un parc de VM est cloné à partir d'un même snapshot, donc leurs générateurs aléatoires démarrent dans le même état. Quelles clés de signature sont les plus exposées ?",
        "options": [
          "Les clés Ed25519",
          "Les clés ECDSA qui signent avec des nonces aléatoires",
          "Les deux autant"
        ],
        "why": "Des générateurs clonés peuvent donner le même k à deux signatures, et ECDSA laisse alors fuiter la clé. Ed25519 n'utilise pas le générateur pour signer."
      }
    ]
  }
});
