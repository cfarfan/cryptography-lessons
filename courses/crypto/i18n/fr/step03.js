// Français: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "password-storage": {
    "title": "Stockez des hashes lents, pas des mots de passe",
    "summary": "Une base d'1 million d'utilisateurs fuit. En clair, chaque mot de passe est exposé ; en SHA-256, un GPU teste des milliards d'essais par seconde ; en bcrypt, le cassage se traîne.",
    "nodes": {
      "atk": {
        "label": "Attaquant",
        "sub": "base volée · 1 GPU",
        "tag": "attaquant"
      },
      "plain": {
        "label": "En clair",
        "sub": "sunshine1",
        "tag": "stocké en"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "4b1a…e07c",
        "tag": "stocké en"
      },
      "bc": {
        "label": "bcrypt, coût 12",
        "sub": "$2b$12$…",
        "tag": "stocké en"
      }
    },
    "edges": {
      "a-p": "il suffit de lire"
    },
    "steps": [
      {
        "title": "1 million de lignes fuient",
        "text": [
          "La table des utilisateurs d'une boutique est volée : 1 million d'e-mails avec leurs mots de passe. Le contenu de la colonne mot de passe décide de la gravité.",
          "Stockés <b>en clair</b>, il n'y a rien à casser. Tous les mots de passe sont exposés d'un coup, et beaucoup servent aussi pour l'e-mail et la banque."
        ],
        "metrics": [
          {
            "label": "Utilisateurs",
            "value": "1 000 000"
          },
          {
            "label": "Exposés",
            "value": "100 %"
          }
        ],
        "flows": [
          "1 M mots de passe"
        ]
      },
      {
        "title": "Un hash rapide ne les ralentit qu'un peu",
        "text": [
          "Stockée en SHA-256, la colonne semble brouillée. Mais l'attaquant peut hasher des mots de passe probables et comparer.",
          "SHA-256 est un <b>hash rapide</b> : un seul GPU moderne en calcule environ 10 milliards par seconde. Une liste d'1 milliard de mots de passe courants prend environ 0,1 s par utilisateur."
        ],
        "metrics": [
          {
            "label": "Vitesse GPU (approx.)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "1 milliard d'essais",
            "value": "≈ 0,1 s"
          }
        ],
        "flows": [
          "essai"
        ]
      },
      {
        "title": "Un hash lent exprès",
        "text": [
          "bcrypt est conçu pour être lent, et son <b>facteur de coût</b> règle à quel point. Au coût 12, un hash prend environ 0,25 s sur un CPU de serveur.",
          "Le même GPU ne fait plus qu'environ mille essais par seconde. Tous ces chiffres sont approximatifs ; ils dépendent du matériel."
        ],
        "metrics": [
          {
            "label": "SHA-256 (approx.)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "bcrypt 12 (approx.)",
            "value": "≈ 10³ / s"
          }
        ],
        "flows": [
          "essai"
        ]
      },
      {
        "title": "Faites le calcul",
        "text": [
          "Avec bcrypt, 1 milliard d'essais prennent environ 11 jours pour un seul utilisateur. Pour le million d'utilisateurs, environ 30 000 années-GPU.",
          "Les mots de passe faibles comme 123456 tombent quand même, puisqu'ils sont en tête de liste. Mais l'<b>essentiel</b> de la table reste hors de portée."
        ],
        "subs": {
          "sha": "toute la table : ≈ 1 jour",
          "bc": "toute la table : ≈ 30 000 années-GPU"
        },
        "metrics": [
          {
            "label": "Par utilisateur, bcrypt",
            "value": "≈ 11 jours"
          },
          {
            "label": "Tous",
            "value": "≈ 30 000 années-GPU"
          }
        ],
        "flows": [
          "cassé",
          "ça continue"
        ]
      },
      {
        "title": "Vous payez une fois, eux à chaque essai",
        "text": [
          "Une vraie connexion coûte à votre serveur un hash bcrypt : 0,25 s, une fois. L'attaquant paie ce prix pour chaque essai.",
          "Quand le matériel accélère, augmentez le <b>coût</b> : chaque +1 double le travail."
        ],
        "takeaway": "Stockez les mots de passe avec un hash lent et réglable, jamais en clair ni avec un hash rapide.",
        "metrics": [
          {
            "label": "Votre connexion",
            "value": "≈ 0,25 s"
          },
          {
            "label": "Coût 12 → 13",
            "value": "2× le travail"
          }
        ],
        "flows": [
          "instantané",
          "rapide",
          "lent"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une équipe stocke SHA-512(mot de passe) et dit : « SHA-512 est plus fort que SHA-256, donc on est tranquilles ». Quel est le vrai problème ?",
        "options": [
          "SHA-512 peut être inversé",
          "Tout hash généraliste est rapide, donc les essais restent bon marché ; utilisez bcrypt, scrypt ou Argon2id",
          "Les digests SHA-512 sont trop longs à stocker",
          "Aucun : SHA-512 convient aux mots de passe"
        ],
        "why": "Casser des mots de passe, c'est deviner, pas inverser. Un hash rapide permet de tester des milliards d'essais par seconde ; un hash de mot de passe lent rend chaque essai coûteux."
      },
      {
        "q": "bcrypt au coût 12 prend 0,25 s. Le matériel devient deux fois plus rapide. Que faire ?",
        "options": [
          "Passer à SHA-256",
          "Monter le coût à 13 pour doubler de nouveau le travail",
          "Baisser le coût à 11 pour garder des connexions rapides"
        ],
        "why": "Le facteur de coût est exponentiel : +1 double le travail, ce qui ramène le temps par hash à son niveau d'avant."
      }
    ]
  },
  "salt": {
    "title": "Le salt tue les tables précalculées",
    "summary": "Trois utilisateurs ont tous choisi « sunshine1 ». Sans salt, leurs hashes sont identiques et une table précalculée les casse d'un coup ; avec un salt aléatoire chacun, chaque hash est unique.",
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
        "sub": "16 octets aléatoires chacun"
      },
      "h": {
        "label": "Hash",
        "sub": "hash(mot de passe)",
        "tag": "hash"
      },
      "db": {
        "label": "Table users",
        "sub": "a1f9… · a1f9… · a1f9…"
      },
      "rt": {
        "label": "Table de lookup",
        "sub": "hashes précalculés",
        "tag": "attaquant"
      }
    },
    "edges": {
      "r-d": "cherche"
    },
    "steps": [
      {
        "title": "Même mot de passe, même hash",
        "text": [
          "Ana, Ben et Chen ont tous choisi sunshine1. Le site stocke hash(mot de passe), sans rien d'autre : un hash <b>sans salt</b>.",
          "Le hash est déterministe, donc les trois lignes contiennent la même valeur."
        ],
        "metrics": [
          {
            "label": "Hashes distincts",
            "value": "1 pour 3 utilisateurs"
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
        "title": "Des lignes égales trahissent des infos",
        "text": [
          "Un attaquant qui a la table voit que trois utilisateurs partagent un mot de passe, et qu'il est sans doute courant.",
          "Cassez une ligne et vous avez cassé les trois. Des hashes identiques transforment un essai en plusieurs <b>correspondances</b>."
        ],
        "metrics": [
          {
            "label": "Essais nécessaires",
            "value": "1"
          },
          {
            "label": "Comptes cassés",
            "value": "3"
          }
        ],
        "callout": "a1f9… apparaît 3 fois : un cassage, 3 gains"
      },
      {
        "title": "Hasher une fois, casser pour toujours",
        "text": [
          "Pire, l'attaquant n'a même pas besoin de hasher. Il a calculé les hashes de milliards de mots de passe courants une fois, il y a longtemps.",
          "Casser devient une simple recherche. Les tables précalculées, comme les <b>rainbow tables</b>, marchent contre toute base sans salt qui utilise ce hash."
        ],
        "metrics": [
          {
            "label": "Travail par base",
            "value": "≈ 0"
          }
        ],
        "flows": [
          "a1f9… = sunshine1"
        ]
      },
      {
        "title": "Ajouter un salt aléatoire par utilisateur",
        "text": [
          "À l'inscription, générez 16 octets aléatoires pour chaque utilisateur : un <b>salt</b>. Stockez hash(salt ‖ mot de passe) et gardez le salt dans la même ligne ; il n'est pas secret.",
          "Désormais, les trois hashes n'ont plus rien en commun."
        ],
        "subs": {
          "h": "hash(salt ‖ mot de passe)",
          "db": "7c02… · e95b… · 30da…"
        },
        "metrics": [
          {
            "label": "Hashes distincts",
            "value": "3 pour 3 utilisateurs"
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
        "title": "Les tables ne servent plus à rien",
        "text": [
          "Une table précalculée devrait être reconstruite pour chaque salt possible : il y en a 2¹²⁸. L'attaquant doit <b>tout recommencer</b> pour chaque utilisateur.",
          "Le salt ne ralentit pas un essai isolé, alors associez-le à un hash lent. bcrypt, scrypt et Argon2 ajoutent le salt pour vous."
        ],
        "takeaway": "Un salt aléatoire unique par utilisateur, plus un hash lent.",
        "metrics": [
          {
            "label": "Tables précalculées",
            "value": "inutiles"
          },
          {
            "label": "Travail",
            "value": "× chaque utilisateur"
          }
        ],
        "flows": [
          "aucune trouvée"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un développeur utilise un seul salt fixe pour tous les utilisateurs, stocké dans le fichier de config. Qu'est-ce qui cloche encore ?",
        "options": [
          "Rien : un salt est un salt",
          "Des utilisateurs avec le même mot de passe ont toujours le même hash, et une seule table pour ce salt casse tout le monde",
          "Le salt doit rester secret, pas dans la config",
          "Les salts fixes ralentissent le hash"
        ],
        "why": "Le salt n'aide que s'il est unique par utilisateur. Un salt partagé veut juste dire que l'attaquant construit une nouvelle table et la réutilise pour toute la base."
      },
      {
        "q": "Où stocker le salt de chaque utilisateur ?",
        "options": [
          "Dans un coffre séparé et secret",
          "À côté du hash, dans la même ligne",
          "Nulle part : en générer un neuf à chaque connexion"
        ],
        "why": "Le salt n'est pas un secret ; il vous faut pour recalculer le hash à la connexion. Son rôle est d'être unique, pas caché."
      }
    ]
  },
  "memory-hard-kdf": {
    "title": "KDF memory-hard : scrypt et Argon2",
    "summary": "Argon2id avec 64 Mo et 3 passes prend environ 0,5 s par connexion, et un GPU de 24 Go ne peut lancer que quelques centaines d'essais à la fois au lieu de milliers.",
    "nodes": {
      "login": {
        "label": "Votre connexion",
        "sub": "un utilisateur, un essai"
      },
      "argon": {
        "label": "Argon2id",
        "sub": "64 Mo · 3 passes",
        "tag": "KDF"
      },
      "mem": {
        "label": "Mémoire",
        "sub": "remplie, puis relue"
      },
      "gpu": {
        "label": "GPU de cassage",
        "sub": "16 384 cœurs · 24 Go",
        "tag": "attaquant"
      },
      "slots": {
        "label": "Essais en cours",
        "sub": "≈ 16 000 à la fois"
      }
    },
    "edges": {
      "g-s": "en parallèle"
    },
    "steps": [
      {
        "title": "Les GPU gagnent en faisant des milliers à la fois",
        "text": [
          "Un GPU a des milliers de petits cœurs. Les hashes qui demandent peu de mémoire, comme SHA-256 ou même bcrypt (environ 4 Ko), tournent sur la plupart d'entre eux en même temps.",
          "Ce <b>parallélisme</b> est le vrai avantage de l'attaquant sur le CPU unique de votre serveur."
        ],
        "metrics": [
          {
            "label": "Cœurs GPU",
            "value": "16 384"
          }
        ],
        "flows": [
          "essai"
        ]
      },
      {
        "title": "Chaque essai doit exiger beaucoup de mémoire",
        "text": [
          "Une fonction <b>memory-hard</b> force chaque calcul à remplir un gros bloc de RAM et à le relire dans un ordre imprévisible. scrypt et Argon2 fonctionnent ainsi.",
          "Utiliser moins de mémoire n'est possible qu'en recalculant beaucoup, ce qui coûte plus de temps."
        ],
        "metrics": [
          {
            "label": "Mémoire par essai",
            "value": "64 Mo"
          },
          {
            "label": "Passes",
            "value": "3"
          }
        ],
        "flows": [
          "sunshine1",
          "écrit 64 Mo",
          "relit"
        ]
      },
      {
        "title": "Assez bon marché pour votre serveur",
        "text": [
          "Avec 64 Mo et 3 passes, une connexion prend environ 0,5 s sur un serveur, puis la mémoire est libérée. Ces <b>paramètres</b> sont stockés dans la chaîne du hash, vous pouvez donc les augmenter plus tard."
        ],
        "metrics": [
          {
            "label": "Connexion (approx.)",
            "value": "≈ 0,5 s"
          }
        ],
        "flows": [
          "connexion",
          "64 Mo"
        ],
        "callout": "$argon2id$v=19$m=65536,t=3,p=4$…"
      },
      {
        "title": "Le GPU manque de mémoire, pas de cœurs",
        "text": [
          "L'attaquant doit aussi donner 64 Mo à chaque essai. Un GPU de 24 Go en loge 24 Go ÷ 64 Mo = 384 à la fois.",
          "La plupart de ses 16 384 cœurs restent inactifs. La mémoire est <b>le goulot d'étranglement</b>, et elle coûte cher à multiplier, même dans des puces sur mesure."
        ],
        "subs": {
          "slots": "≈ 384 à la fois"
        },
        "metrics": [
          {
            "label": "Avant",
            "value": "≈ 16 000 à la fois"
          },
          {
            "label": "Argon2id 64 Mo",
            "value": "≈ 384 à la fois"
          }
        ],
        "flows": [
          "essai"
        ]
      },
      {
        "title": "Quoi utiliser",
        "text": [
          "Choisissez <b>Argon2id</b> pour les nouveaux systèmes ; 64 Mo et 3 passes font partie des réglages recommandés par la RFC 9106. scrypt est un bon second choix, puis bcrypt.",
          "PBKDF2 n'est que time-hard ; utilisez-le quand une norme comme FIPS l'impose, avec un grand nombre d'itérations."
        ],
        "takeaway": "Être lent ne suffit pas contre les GPU : chaque essai doit aussi exiger de la mémoire.",
        "flows": [
          "64 Mo",
          "essai"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vous configurez Argon2id avec 256 Mo par hash. Un GPU de cassage a 24 Go. Combien d'essais peut-il lancer à la fois, environ ?",
        "options": [
          "Environ 16 000",
          "Environ 96",
          "Environ 384",
          "Environ 24"
        ],
        "why": "24 Go ÷ 256 Mo ≈ 96. Plus chaque essai demande de mémoire, moins il en tient sur la carte en même temps."
      },
      {
        "q": "Pourquoi bcrypt résiste-t-il moins bien qu'Argon2id aux GPU, même avec un temps par hash similaire ?",
        "options": [
          "bcrypt n'a pas de salt",
          "bcrypt n'a besoin que de quelques Ko de mémoire, donc de nombreux essais tournent en parallèle",
          "bcrypt produit des hashes plus courts"
        ],
        "why": "bcrypt est lent, mais léger en mémoire. Argon2id vous laisse choisir un coût mémoire élevé, ce qui plafonne le nombre d'essais simultanés."
      }
    ]
  }
});
