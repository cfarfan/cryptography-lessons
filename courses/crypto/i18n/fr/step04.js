// Français: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "csprng": {
    "title": "Aléatoire sûr vs Math.random",
    "summary": "Un site fabrique ses tokens de réinitialisation de mot de passe avec Math.random. Un attaquant en demande quelques-uns pour son propre compte, retrouve l'état du générateur et prédit le token de la victime.",
    "nodes": {
      "atk": {
        "label": "Attaquant",
        "sub": "a aussi un compte",
        "tag": "attaquant"
      },
      "vic": {
        "label": "Ana",
        "sub": "reçoit les e-mails"
      },
      "app": {
        "label": "Service de reset",
        "sub": "token = Math.random()"
      },
      "prng": {
        "label": "État du PRNG",
        "sub": "128 bits, une formule",
        "tag": "PRNG généraliste"
      },
      "os": {
        "label": "CSPRNG de l'OS",
        "sub": "entropie matérielle",
        "tag": "sûr"
      },
      "sol": {
        "label": "Solveur d'état",
        "sub": "connaît l'algorithme"
      }
    },
    "edges": {
      "p-a": "next()",
      "o-a": "32 octets",
      "a-v": "token par e-mail",
      "x-a": "reset",
      "a-x": "token",
      "x-s": "3 tokens"
    },
    "steps": [
      {
        "title": "Des tokens qui ont l'air aléatoires",
        "text": [
          "Mot de passe oublié ? Le site envoie par e-mail un lien de réinitialisation avec un token fabriqué par Math.random(). Il a l'air aléatoire : k3f9q2xw….",
          "Mais Math.random est un <b>PRNG</b> : une formule fixe qui transforme un petit état interne en nombre suivant. Il a été conçu pour les jeux et les simulations, pas pour les secrets."
        ],
        "flows": [
          "next()",
          "k3f9q2xw…"
        ]
      },
      {
        "title": "L'attaquant collecte quelques tokens",
        "text": [
          "L'attaquant clique trois fois sur « mot de passe oublié » pour son propre compte et reçoit trois tokens.",
          "Chaque token est une tranche de la <b>sortie</b> du générateur, et les sorties dépendent directement de l'état caché."
        ],
        "metrics": [
          {
            "label": "Tokens vus",
            "value": "3"
          }
        ],
        "flows": [
          "reset",
          "next()",
          "tokens 1, 2, 3"
        ]
      },
      {
        "title": "Résoudre l'état caché",
        "text": [
          "L'algorithme est public (V8 utilise xorshift128+). Un solveur trouve l'unique état de 128 bits qui produit ces trois tokens. C'est la <b>récupération d'état</b>.",
          "Dès lors, l'attaquant peut calculer toutes les sorties à venir."
        ],
        "metrics": [
          {
            "label": "État caché",
            "value": "retrouvé"
          }
        ],
        "flows": [
          "3 tokens",
          "état trouvé"
        ]
      },
      {
        "title": "Prédire le token d'Ana",
        "text": [
          "L'attaquant demande une réinitialisation du compte d'Ana. Le site lui envoie la sortie suivante, que l'attaquant a déjà calculée.",
          "Il ouvre le lien avant qu'Ana ne lise l'e-mail. C'est une <b>prise de contrôle de compte</b>."
        ],
        "metrics": [
          {
            "label": "Compte d'Ana",
            "value": "piraté"
          }
        ],
        "flows": [
          "reset ana",
          "p8d1m0zr…",
          "p8d1m0zr…"
        ],
        "callout": "Prochain token prédit : p8d1m0zr…"
      },
      {
        "title": "Utiliser le CSPRNG de l'OS",
        "text": [
          "Un <b>CSPRNG</b> (PRNG cryptographiquement sûr) est alimenté par le système d'exploitation à partir du bruit matériel, et conçu pour que les sorties passées ne révèlent rien des suivantes.",
          "Utilisez crypto.randomBytes en Node.js, secrets en Python, SecureRandom en Java. Le solveur n'arrive à rien."
        ],
        "takeaway": "Tout ce qui est secret (clés, tokens, salts, nonces) vient du CSPRNG de l'OS.",
        "subs": {
          "app": "token = 32 octets CSPRNG"
        },
        "metrics": [
          {
            "label": "Prédiction",
            "value": "infaisable"
          }
        ],
        "flows": [
          "32 octets",
          "token",
          "aucun motif"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Quelle est la bonne source pour un ID de session en Python ?",
        "options": [
          "random.randint initialisé avec l'heure actuelle",
          "secrets.token_urlsafe(32)",
          "uuid1(), qui inclut l'horodatage et l'adresse MAC",
          "hash(username + time)"
        ],
        "why": "Le module secrets lit le CSPRNG de l'OS. Le module random, les horodatages et uuid1 sont prévisibles pour un attaquant."
      },
      {
        "q": "Initialiser un PRNG du genre Math.random avec une graine secrète de 64 bits règle le problème. Vrai ?",
        "options": [
          "Vrai : une graine secrète rend les sorties imprévisibles",
          "Faux : ses sorties révèlent toujours son état, et la formule n'est pas conçue pour le cacher"
        ],
        "why": "Un PRNG généraliste laisse fuiter son état par ses sorties, quelle que soit sa graine. Un CSPRNG est conçu pour que les sorties ne révèlent pas l'état."
      }
    ]
  },
  "entropy": {
    "title": "L'entropie, c'est compter les essais",
    "summary": "Un mot de passe de 8 minuscules aléatoires a environ 38 bits d'entropie, quatre mots tirés d'une liste de 7 776 environ 52, et une clé aléatoire 128 : chaque bit double le nombre d'essais.",
    "nodes": {
      "pw": {
        "label": "8 minuscules",
        "sub": "qmzvtrkb"
      },
      "dw": {
        "label": "4 mots au hasard",
        "sub": "otter-lamp-ninth-grove"
      },
      "key": {
        "label": "Clé de 128 bits",
        "sub": "octets aléatoires"
      },
      "coin": {
        "label": "Un bit",
        "sub": "2 choix · 10 bits = 1 024"
      },
      "rig": {
        "label": "Machine à deviner",
        "sub": "10¹⁰ essais / s",
        "tag": "attaquant"
      }
    },
    "edges": {
      "r-p": "2³⁸ essais",
      "r-d": "2⁵² essais",
      "r-k": "2¹²⁸ essais"
    },
    "steps": [
      {
        "title": "Un bit, c'est un pile ou face",
        "text": [
          "Un lancer de pièce aléatoire a deux issues également probables : un bit. Dix lancers donnent 2¹⁰ = 1 024 issues.",
          "L'<b>entropie</b> compte, en bits, combien de valeurs également probables un secret pourrait prendre. Chaque bit de plus double les essais nécessaires à l'attaquant."
        ],
        "metrics": [
          {
            "label": "1 bit",
            "value": "2"
          },
          {
            "label": "10 bits",
            "value": "1 024"
          },
          {
            "label": "20 bits",
            "value": "≈ 1 million"
          }
        ]
      },
      {
        "title": "8 minuscules aléatoires : 38 bits",
        "text": [
          "Chaque lettre a 26 options, donc 8 lettres donnent 26⁸ ≈ 2×10¹¹ mots de passe. Soit environ 2³⁸ : <b>38 bits</b>.",
          "Contre un hash rapide à 10¹⁰ essais par seconde, tout essayer prend environ 21 secondes."
        ],
        "metrics": [
          {
            "label": "Entropie",
            "value": "≈ 38 bits"
          },
          {
            "label": "Temps pour tout essayer",
            "value": "≈ 21 s"
          }
        ],
        "flows": [
          "essai"
        ]
      },
      {
        "title": "4 mots au hasard : 52 bits",
        "text": [
          "Lancez des dés pour choisir 4 mots dans une liste de 7 776 (la méthode <b>diceware</b>). Chaque mot ajoute log₂ 7 776 ≈ 12,9 bits ; quatre en donnent environ 52.",
          "Même machine : environ 4 jours. Derrière un hash lent comme bcrypt, bien plus. Et c'est facile à retenir."
        ],
        "metrics": [
          {
            "label": "Entropie",
            "value": "≈ 52 bits"
          },
          {
            "label": "Temps pour tout essayer",
            "value": "≈ 4 jours"
          }
        ],
        "flows": [
          "essai"
        ]
      },
      {
        "title": "Une clé aléatoire de 128 bits",
        "text": [
          "Une clé de 16 octets aléatoires tirés du CSPRNG a <b>128 bits</b> : 2¹²⁸ ≈ 3,4×10³⁸ valeurs.",
          "À 10¹⁰ essais par seconde, cela fait environ 10²¹ ans. Les machines ont besoin de clés ; les humains, de phrases de passe."
        ],
        "metrics": [
          {
            "label": "Entropie",
            "value": "128 bits"
          },
          {
            "label": "Temps pour tout essayer",
            "value": "≈ 10²¹ ans"
          }
        ],
        "flows": [
          "essai"
        ]
      },
      {
        "title": "Seul le hasard compte",
        "text": [
          "Ces chiffres ne valent que si le secret a été choisi <b>au hasard</b>. « Sunshine1 » fait aussi 9 caractères, mais ce sont des gens qui le choisissent : il est en haut de toutes les listes d'essais.",
          "L'entropie mesure comment le secret a été choisi, pas à quoi il ressemble."
        ],
        "takeaway": "Entropie = log₂(choix également probables). Chaque bit double le travail de l'attaquant.",
        "subs": {
          "pw": "Sunshine1 : choisi par un humain"
        },
        "metrics": [
          {
            "label": "+1 bit",
            "value": "2× plus d'essais"
          },
          {
            "label": "+10 bits",
            "value": "≈ 1 000× plus d'essais"
          }
        ],
        "flows": [
          "Sunshine1 ?",
          "essai",
          "essai"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un code PIN a 6 chiffres aléatoires. Combien de bits d'entropie environ ?",
        "options": [
          "6 bits",
          "Environ 20 bits",
          "Environ 60 bits",
          "128 bits"
        ],
        "why": "10⁶ = 1 000 000 valeurs, et 2²⁰ ≈ 1 048 576 : environ 20 bits. C'est peu, d'où la limite de tentatives sur les PIN."
      },
      {
        "q": "Un générateur de mots de passe tire 5 mots au hasard dans une liste de 7 776. Combien de bits environ ?",
        "options": [
          "Environ 39",
          "Environ 52",
          "Environ 65",
          "Environ 128"
        ],
        "why": "Chaque mot ajoute log₂ 7 776 ≈ 12,9 bits, donc 5 mots donnent environ 65 bits : 7 776 fois plus d'essais qu'avec 4 mots."
      }
    ]
  }
});
