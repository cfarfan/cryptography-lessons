// Français: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hmac": {
    "title": "HMAC : un hash avec une clé",
    "summary": "Un prestataire de paiement signe chaque webhook avec HMAC-SHA256 et un secret partagé : votre serveur peut ainsi rejeter les faux messages « commande payée ».",
    "nodes": {
      "prov": {
        "label": "Prestataire de paiement",
        "sub": "envoie des webhooks"
      },
      "shop": {
        "label": "Votre serveur",
        "sub": "POST /webhook"
      },
      "key": {
        "label": "Secret du webhook",
        "sub": "whsec_… partagé une fois",
        "tag": "secret"
      },
      "atk": {
        "label": "Attaquant",
        "sub": "connaît votre URL",
        "tag": "attaquant"
      }
    },
    "edges": {
      "p-s": "commande payée",
      "a-s": "faux webhook"
    },
    "steps": [
      {
        "title": "« La commande 1042 est payée »",
        "text": [
          "Quand un client paie 80 $, le prestataire appelle votre serveur : un <b>webhook</b> qui dit que la commande 1042 est payée. Votre serveur expédie alors la marchandise.",
          "Mais cette URL est publique. Comment savoir que le message vient bien du prestataire ?"
        ],
        "metrics": [
          {
            "label": "Commande",
            "value": "1042"
          },
          {
            "label": "Montant",
            "value": "80 $"
          }
        ],
        "flows": [
          "1042 payée 80 $"
        ]
      },
      {
        "title": "Un simple hash ne prouve rien",
        "text": [
          "Supposons que l'en-tête porte le SHA-256 du body. L'attaquant écrit « commande 1043 payée », la hashe et envoie les deux.",
          "Votre vérification passe, car un hash n'a <b>aucun secret</b> : n'importe qui peut le calculer pour n'importe quel message."
        ],
        "metrics": [
          {
            "label": "Vérif du hash",
            "value": "passe"
          },
          {
            "label": "Marchandise",
            "value": "offerte"
          }
        ],
        "flows": [
          "1043 payée + sha256"
        ]
      },
      {
        "title": "Y mêler un secret partagé",
        "text": [
          "Quand vous configurez les webhooks, le prestataire vous donne un secret que vous seuls connaissez, lui et vous.",
          "Chaque webhook porte désormais <b>HMAC</b>-SHA256(secret, body) : un tag de 32 octets qui change du tout au tout si le secret ou un seul octet du body change."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "32 octets"
          }
        ],
        "flows": [
          "secret",
          "secret",
          "body + tag"
        ],
        "callout": "X-Signature: 5d1e…c09a"
      },
      {
        "title": "Recalculer et comparer",
        "text": [
          "Votre serveur calcule le HMAC-SHA256 du body reçu avec sa propre copie du secret.",
          "Même tag que dans l'en-tête : le body vient d'un détenteur du secret et n'a pas été modifié. Ce tag est un <b>MAC</b>, un code d'authentification de message."
        ],
        "takeaway": "Tag HMAC = preuve que l'expéditeur connaît la clé partagée.",
        "subs": {
          "shop": "tag OK : on expédie"
        },
        "flows": [
          "1042 payée 80 $"
        ]
      },
      {
        "title": "La falsification échoue",
        "text": [
          "L'attaquant renvoie « commande 1043 payée », cette fois avec un tag inventé. Sans le secret, sa chance de deviner le bon tag de 256 bits est d'environ <b>2⁻²⁵⁶</b>.",
          "Les tags diffèrent : votre serveur répond 401 et n'expédie rien."
        ],
        "takeaway": "Un hash, tout le monde peut le faire. Un HMAC, seuls les détenteurs de la clé.",
        "subs": {
          "shop": "tag faux : 401"
        },
        "metrics": [
          {
            "label": "Faux webhooks",
            "value": "rejetés"
          },
          {
            "label": "Vrais webhooks",
            "value": "acceptés"
          }
        ],
        "flows": [
          "1043 + tag deviné"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un service interne signe ses messages avec HMAC. Un tiers veut prouver plus tard que c'est le service, et non le destinataire, qui a écrit un message. HMAC le permet-il ?",
        "options": [
          "Oui, le tag prouve que le service l'a écrit",
          "Non : les deux côtés ont la même clé, l'un comme l'autre a pu faire le tag",
          "Oui, si on utilise SHA-512 au lieu de SHA-256"
        ],
        "why": "Un MAC ne prouve l'origine qu'entre les détenteurs de la clé. Le prouver à des tiers exige une signature numérique, où seul l'expéditeur a la clé privée."
      },
      {
        "q": "Quelle valeur d'en-tête arrête les faux webhooks ?",
        "options": [
          "SHA-256(body)",
          "HMAC-SHA256(secret, body)",
          "Le nom du prestataire dans un en-tête « From »",
          "Un ID de requête aléatoire"
        ],
        "why": "Seule une valeur qui dépend d'un secret que l'attaquant n'a pas peut prouver l'origine. Tout le reste peut être copié ou recalculé."
      }
    ]
  },
  "length-extension": {
    "title": "Pourquoi pas hash(clé + message)",
    "summary": "Une API signe « amount=10 » avec SHA-256(clé ‖ message). Un attaquant qui ne voit jamais la clé ajoute « &admin=true » et calcule quand même un tag valide.",
    "nodes": {
      "cli": {
        "label": "Client",
        "sub": "requête signée"
      },
      "api": {
        "label": "Serveur d'API",
        "sub": "tag = sha256(key‖msg)"
      },
      "atk": {
        "label": "Attaquant",
        "sub": "pas de clé",
        "tag": "attaquant"
      },
      "st": {
        "label": "État de SHA-256",
        "sub": "digest = dernier état",
        "tag": "rouages"
      }
    },
    "edges": {
      "c-a": "msg + tag",
      "c-x": "observe",
      "x-s": "reprend",
      "s-a": "forgé"
    },
    "steps": [
      {
        "title": "Un MAC fait maison",
        "text": [
          "Une API vérifie les requêtes avec tag = SHA-256(clé ‖ message), la clé collée devant. Ça semble sûr : sans la clé, personne ne peut calculer le tag.",
          "C'est un <b>MAC à préfixe secret</b>, et il est cassé."
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "sha256(key ‖ \"amount=10\") = 9b74…"
      },
      {
        "title": "L'attaquant voit une requête signée",
        "text": [
          "L'attaquant obtient <b>un message et son tag</b> : depuis son propre compte, un fichier de log ou un proxy. La clé reste secrète.",
          "C'est tout ce qu'il lui faut, à cause de la façon dont SHA-256 est construit."
        ],
        "metrics": [
          {
            "label": "L'attaquant a",
            "value": "msg + tag"
          },
          {
            "label": "Clé",
            "value": "inconnue"
          }
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "msg \"amount=10\", tag 9b74…, clé ???"
      },
      {
        "title": "Le digest est l'état de la machine",
        "text": [
          "SHA-256 avale l'entrée par blocs de 64 octets, en transportant un état de 256 bits d'un bloc à l'autre. Cette construction s'appelle <b>Merkle–Damgård</b>.",
          "Le digest final n'est autre que cet état. Le tag 9b74… dit donc à l'attaquant où le hash s'est arrêté."
        ],
        "flows": [
          "charge 9b74…"
        ]
      },
      {
        "title": "Continuer à hasher : un tag forgé valide",
        "text": [
          "L'attaquant repart de cet état et hashe d'autres octets : le padding de SHA-256, puis « &admin=true ». Le résultat est le bon tag pour le message rallongé.",
          "Cette <b>length extension</b> ne demande que de deviner la longueur de la clé, et quelques essais suffisent."
        ],
        "subs": {
          "api": "tag valide : admin !"
        },
        "metrics": [
          {
            "label": "Clé nécessaire",
            "value": "non"
          },
          {
            "label": "Tag forgé",
            "value": "accepté"
          }
        ],
        "flows": [
          "…&admin=true · c41e…"
        ]
      },
      {
        "title": "C'est arrivé : Flickr, 2009",
        "text": [
          "L'API de Flickr signait les appels avec un hash MD5 de secret ‖ paramètres. En 2009, les chercheurs Duong et Rizzo ont forgé des appels signés avec exactement cette attaque.",
          "MD5, SHA-1, SHA-256 et SHA-512 sont tous <b>vulnérables</b> utilisés ainsi."
        ],
        "metrics": [
          {
            "label": "API Flickr",
            "value": "2009"
          }
        ],
        "flows": [
          "reprend",
          "appel forgé"
        ]
      },
      {
        "title": "La solution : HMAC",
        "text": [
          "<b>HMAC</b> hashe deux fois : un hash interne de la clé et du message, puis un hash externe avec à nouveau la clé. Le tag est le digest externe, qui ne révèle rien d'exploitable sur l'état interne.",
          "Même SHA-256 à l'intérieur, mais les attaques par extension échouent."
        ],
        "takeaway": "Ne construisez jamais un MAC comme hash(clé ‖ msg). Utilisez HMAC.",
        "subs": {
          "api": "HMAC-SHA256 : rejeté"
        },
        "metrics": [
          {
            "label": "Tag forgé",
            "value": "rejeté"
          }
        ],
        "flows": [
          "appel forgé"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un collègue propose tag = SHA-256(secret + userId) pour les cookies de connexion. Quel est le problème principal ?",
        "options": [
          "SHA-256 est trop lent pour des cookies",
          "Un attaquant peut rallonger les données et calculer un tag valide sans le secret",
          "Le tag est trop court",
          "Aucun, tant que le secret est long"
        ],
        "why": "Hasher avec un préfixe secret via un hash Merkle–Damgård permet la length extension, quelle que soit la longueur du secret. HMAC-SHA256 est la solution standard."
      }
    ]
  },
  "constant-time-compare": {
    "title": "Comparer les tags en temps constant",
    "summary": "Un serveur vérifie les tags HMAC avec une comparaison qui s'arrête tôt, et son temps de réponse dit à l'attaquant combien d'octets étaient justes, un octet à la fois.",
    "nodes": {
      "atk": {
        "label": "Attaquant",
        "sub": "envoie des tags devinés",
        "tag": "attaquant"
      },
      "srv": {
        "label": "Vérif du tag",
        "sub": "s'arrête au 1er écart"
      },
      "clk": {
        "label": "Chronomètre",
        "sub": "moyenne sur des milliers"
      },
      "tag": {
        "label": "Tag retrouvé",
        "sub": "?? ?? ?? … (32 octets)"
      }
    },
    "edges": {
      "a-s": "essai",
      "s-a": "401",
      "a-c": "chronométrer"
    },
    "steps": [
      {
        "title": "Le « == » habituel s'arrête tôt",
        "text": [
          "Le serveur vérifie le tag HMAC d'une requête forgée avec une comparaison normale. Il parcourt les 32 octets de gauche à droite et rend la main au premier écart : un <b>early exit</b>.",
          "Bonne réponse, à chaque fois. Mais pas toujours dans le même temps."
        ],
        "flows": [
          "00 00 00…",
          "401"
        ],
        "callout": "octet 1 : 00 ≠ a7 → stop"
      },
      {
        "title": "Le temps trahit jusqu'où il est allé",
        "text": [
          "Si le premier octet est juste, la boucle fait un tour de plus. L'écart est infime, des nanosecondes, mais moyenné sur des milliers de requêtes il ressort du bruit réseau.",
          "Une information qui fuit par le temps, c'est un <b>canal auxiliaire temporel</b> (timing side channel)."
        ],
        "metrics": [
          {
            "label": "1er octet faux",
            "value": "plus rapide"
          },
          {
            "label": "1er octet juste",
            "value": "un peu plus lent"
          }
        ],
        "flows": [
          "essai",
          "401",
          "Δt"
        ]
      },
      {
        "title": "Octet 1 : essayer les 256 valeurs",
        "text": [
          "L'attaquant envoie 256 versions du tag, en ne changeant que le premier octet, chacune de nombreuses fois. La plus lente, a7, est la bonne.",
          "Il a appris un octet <b>sans la clé</b>."
        ],
        "subs": {
          "tag": "a7 ?? ?? … (32 octets)"
        },
        "metrics": [
          {
            "label": "Essais pour l'octet 1",
            "value": "256"
          }
        ],
        "flows": [
          "a5",
          "a6",
          "a7",
          "a7 le + lent"
        ]
      },
      {
        "title": "Puis l'octet suivant, et le suivant",
        "text": [
          "Avec a7 fixé, l'octet 2 se trouve de la même façon : 3f. Puis l'octet 3, et ainsi de suite.",
          "Cela fait environ 32 × 256 = 8 192 essais (fois les répétitions pour vaincre le bruit), au lieu de 2²⁵⁶. L'attaque avance <b>octet par octet</b>."
        ],
        "subs": {
          "tag": "a7 3f 9c 02 … (32 octets)"
        },
        "metrics": [
          {
            "label": "Octet par octet",
            "value": "≈ 8 192 essais"
          },
          {
            "label": "À l'aveugle",
            "value": "2²⁵⁶"
          }
        ],
        "flows": [
          "a7 3f ??",
          "401 (plus lent)"
        ]
      },
      {
        "title": "La solution : toujours vérifier chaque octet",
        "text": [
          "Une <b>comparaison en temps constant</b> examine les 32 octets quel que soit l'endroit où ils diffèrent : un tag faux prend toujours le même temps.",
          "Utilisez celle de la bibliothèque : hmac.compare_digest en Python, crypto.timingSafeEqual en Node.js, MessageDigest.isEqual en Java."
        ],
        "takeaway": "Vérifiez les MAC avec une comparaison en temps constant, jamais avec ==.",
        "subs": {
          "srv": "vérifie les 32 octets",
          "tag": "?? ?? ?? … (32 octets)"
        },
        "metrics": [
          {
            "label": "Fuite temporelle",
            "value": "aucune"
          }
        ],
        "flows": [
          "essai",
          "401",
          "Δt = 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Votre code Node.js fait `if (receivedTag === expectedTag)` pour vérifier un HMAC. Que devez-vous changer ?",
        "options": [
          "Rien : === est exact",
          "Utiliser crypto.timingSafeEqual sur les deux buffers",
          "Passer de HMAC-SHA256 à HMAC-SHA512",
          "Ajouter un délai aléatoire avant chaque réponse"
        ],
        "why": "=== peut s'arrêter au premier caractère différent et laisser fuiter le timing. Une comparaison en temps constant supprime la fuite ; les délais aléatoires n'ajoutent que du bruit que la moyenne efface."
      }
    ]
  }
});
