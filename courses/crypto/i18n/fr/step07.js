// Français: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "bit-flipping": {
    "title": "Inverser des bits sans la clé",
    "summary": "Un attaquant transforme un virement chiffré de 100 $ en 900 $ en inversant un seul bit du chiffré AES-CTR ; avec AES-GCM, le tag le détecte.",
    "nodes": {
      "app": {
        "label": "App bancaire",
        "sub": "envoie amount=$100"
      },
      "mal": {
        "label": "Mallory",
        "sub": "sur le réseau",
        "tag": "attaquant"
      },
      "srv": {
        "label": "Serveur de la banque",
        "sub": "déchiffre, puis paie"
      },
      "note": {
        "label": "Octet 8 : \"1\" → \"9\"",
        "sub": "0x31 ⊕ 0x39 = 0x08 : un bit à inverser"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Un virement chiffré",
        "text": [
          "Une app bancaire envoie <code>amount=$100</code> chiffré avec AES-CTR, et rien d'autre. Mallory, sur le réseau, ne peut pas le lire.",
          "Le chiffrement apporte la <b>confidentialité</b>. Empêche-t-il aussi les modifications ?"
        ],
        "metrics": [
          {
            "label": "Virement",
            "value": "100 $"
          },
          {
            "label": "Contrôle d'intégrité",
            "value": "aucun"
          }
        ],
        "flows": [
          "chiffré"
        ]
      },
      {
        "title": "Elle sait où se trouve le montant",
        "text": [
          "Le format est public : les chiffres commencent à l'octet 8. En CTR, clair = chiffré ⊕ keystream, donc inverser un bit du chiffré inverse le même bit du clair.",
          "Un chiffrement qu'on peut modifier ainsi est <b>malléable</b>."
        ],
        "callout": "amount=$100 · l'octet 8 est \"1\""
      },
      {
        "title": "Un XOR, sans clé",
        "text": [
          "En ASCII, « 1 » vaut 0x31 et « 9 » vaut 0x39 ; ils ne diffèrent que par le bit 0x08. Mallory fait un XOR de l'octet 8 du chiffré avec 0x08 et transmet le message.",
          "C'est une <b>attaque par inversion de bits</b> (bit flipping) : pas de clé, pas de déchiffrement."
        ],
        "flows": [
          "octet 8 ⊕ 0x08"
        ]
      },
      {
        "title": "Le serveur paie 900 $",
        "text": [
          "Le serveur déchiffre et lit <code>amount=$900</code>. Rien ne semble anormal : les octets se déchiffrent proprement.",
          "Sans contrôle d'<b>intégrité</b>, le serveur ne peut pas distinguer un message modifié d'un vrai."
        ],
        "takeaway": "Le chiffrement seul cache les données ; il ne les protège pas des modifications.",
        "subs": {
          "srv": "a payé amount=$900"
        },
        "metrics": [
          {
            "label": "Envoyé",
            "value": "100 $"
          },
          {
            "label": "Payé",
            "value": "900 $"
          }
        ],
        "flows": [
          "octet 8 ⊕ 0x08"
        ]
      },
      {
        "title": "AES-GCM : le tag le détecte",
        "text": [
          "Avec AES-GCM, l'app ajoute un <b>tag d'authentification</b> de 16 octets, calculé avec la clé sur le chiffré. Le bit inversé par Mallory ne correspond plus au tag, et elle ne peut pas en fabriquer un nouveau.",
          "Le serveur vérifie d'abord le tag et rejette le message."
        ],
        "takeaway": "Utilisez du chiffrement authentifié (AEAD) : tout bit modifié échoue à la vérification du tag.",
        "subs": {
          "app": "AES-GCM + tag de 16 octets",
          "srv": "tag ✗ → rejeté"
        },
        "metrics": [
          {
            "label": "Payé",
            "value": "0 $"
          },
          {
            "label": "Tag",
            "value": "128 bits"
          }
        ],
        "flows": [
          "données + tag",
          "modifié + ancien tag"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Une app chiffre du JSON avec AES-CTR seulement. Un attaquant sait que le champ \"admin\":false est à un offset fixe. Que peut-il faire ?",
        "options": [
          "Rien sans la clé",
          "Inverser des bits pour le changer en une autre valeur de même longueur",
          "Lire tout le JSON",
          "Retrouver la clé à partir de l'offset"
        ],
        "why": "CTR est malléable : un XOR du chiffré avec (ancien ⊕ nouveau) change le clair de façon prévisible. C'est pourquoi \"false\" pourrait devenir \"true \" (même longueur) sans la clé."
      },
      {
        "q": "Pourquoi AES-GCM arrête-t-il la modification 100 $ → 900 $ ?",
        "options": [
          "Il utilise un autre keystream",
          "Il cache l'emplacement du montant",
          "Le destinataire vérifie un tag à clé sur le chiffré avant de l'utiliser",
          "Il chiffre deux fois"
        ],
        "why": "Le tag dépend de chaque bit du chiffré et de la clé. L'attaquant ne peut pas calculer un tag valide pour le message modifié, qui est donc rejeté."
      }
    ]
  },
  "chacha20-poly1305": {
    "title": "ChaCha20-Poly1305",
    "summary": "Un téléphone d'entrée de gamme sans matériel AES ouvre une connexion TLS avec ChaCha20-Poly1305 : un chiffrement par flot rapide en logiciel plus un MAC à usage unique, réunis en un seul AEAD.",
    "nodes": {
      "phone": {
        "label": "Téléphone bas de gamme",
        "sub": "sans instructions AES"
      },
      "cha": {
        "label": "ChaCha20",
        "sub": "20 tours d'addition, rotation, XOR",
        "tag": "chiffrement par flot"
      },
      "poly": {
        "label": "Poly1305",
        "sub": "MAC à usage unique",
        "tag": "MAC"
      },
      "srv": {
        "label": "Serveur web",
        "sub": "TLS 1.3"
      }
    },
    "edges": {
      "p-c": "clé, nonce, données",
      "c-s": "chiffré",
      "c-p": "clé jetable",
      "p-s": "tag de 16 octets"
    },
    "steps": [
      {
        "title": "Un téléphone sans matériel AES",
        "text": [
          "La plupart des puces de portables et de téléphones haut de gamme ont des <b>instructions AES</b> : AES-GCM ne coûte presque rien. Ce téléphone bas de gamme n'en a pas.",
          "En logiciel, AES est lent, et les versions rapides à base de tables peuvent laisser fuiter des bits de clé via le timing du cache."
        ],
        "metrics": [
          {
            "label": "Matériel AES",
            "value": "non"
          },
          {
            "label": "Besoin",
            "value": "AEAD rapide et sûr"
          }
        ]
      },
      {
        "title": "ChaCha20 produit le keystream",
        "text": [
          "<b>ChaCha20</b> est un chiffrement par flot. Il mélange une clé de 256 bits, un nonce de 96 bits et un compteur de bloc avec 20 tours d'addition, rotation et XOR sur 32 bits.",
          "Il en sort des blocs de keystream de 64 octets, XORés avec les données, comme en CTR."
        ],
        "metrics": [
          {
            "label": "Clé",
            "value": "256 bits"
          },
          {
            "label": "Nonce",
            "value": "96 bits"
          }
        ]
      },
      {
        "title": "Poly1305 tague ce message-là",
        "text": [
          "Le premier bloc de ChaCha20 (compteur 0) ne sert pas aux données ; il devient une clé neuve de 32 octets pour <b>Poly1305</b>.",
          "Poly1305 est un MAC à usage unique : il transforme l'en-tête et le chiffré en un tag de 16 octets. Sa clé n'est jamais réutilisée, et c'est ce qui le rend sûr."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "128 bits"
          }
        ]
      },
      {
        "title": "Un seul paquet : le chiffrement authentifié",
        "text": [
          "Le serveur reconstruit la clé Poly1305, recalcule le tag et compare. Un seul bit modifié n'importe où, et l'enregistrement est rejeté avant le déchiffrement.",
          "Un chiffrement plus un MAC, combinés dans un ordre sûr et fixe, c'est un <b>AEAD</b>."
        ],
        "takeaway": "ChaCha20-Poly1305 = chiffrement par flot + MAC à usage unique, livrés en un seul AEAD.",
        "subs": {
          "srv": "tag ✓ → déchiffrer"
        }
      },
      {
        "title": "Pourquoi téléphones et VPN l'apprécient",
        "text": [
          "Addition, rotation et XOR sont rapides et en temps constant sur n'importe quel CPU : pas de tables, pas de fuites de timing. Sur les puces sans matériel AES, il bat largement AES-GCM en logiciel.",
          "C'est un standard de <b>TLS 1.3</b>, WireGuard et SSH. Même règle que GCM : ne jamais répéter un nonce sous une même clé."
        ],
        "takeaway": "Avec du matériel AES, AES-GCM ; sans, ChaCha20-Poly1305. Les deux sont des AEAD.",
        "subs": {
          "phone": "choisit ChaCha20"
        },
        "metrics": [
          {
            "label": "Clé / nonce / tag",
            "value": "256 / 96 / 128 bits"
          },
          {
            "label": "Fuites de timing",
            "value": "aucune par design"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "D'où Poly1305 tire-t-il sa clé pour chaque message ?",
        "options": [
          "Il réutilise directement la clé ChaCha20",
          "Du premier bloc de keystream ChaCha20 pour ce nonce",
          "Du certificat du serveur",
          "Il n'a pas de clé"
        ],
        "why": "Le bloc 0 de ChaCha20 sous le nonce du message donne une clé jetable neuve. Poly1305 n'est sûr que si chaque clé sert une seule fois."
      },
      {
        "q": "Un serveur accepte AES-256-GCM et ChaCha20-Poly1305. Lequel un téléphone bas de gamme sans instructions AES doit-il préférer ?",
        "options": [
          "AES-256-GCM : plus gros, plus sûr",
          "ChaCha20-Poly1305 : rapide et en temps constant en logiciel",
          "Aucun : utiliser AES-CBC",
          "Celui dont le nonce est le plus court"
        ],
        "why": "Les deux sont des AEAD solides. Sans AES matériel, ChaCha20-Poly1305 est plus rapide et évite les fuites de timing du cache, c'est pourquoi ce genre de client TLS le préfère."
      }
    ]
  },
  "padding-oracle": {
    "title": "Le padding oracle",
    "summary": "Un serveur qui répond « mauvais padding » autrement que « mauvaise session » permet à un attaquant de déchiffrer un cookie AES-CBC octet par octet, sans la clé.",
    "nodes": {
      "att": {
        "label": "Attaquant",
        "sub": "a copié le cookie d'une victime",
        "tag": "attaquant"
      },
      "srv": {
        "label": "Serveur web",
        "sub": "cookie de session AES-CBC"
      },
      "pad": {
        "label": "Padding PKCS#7",
        "sub": "3 octets manquants → 03 03 03"
      },
      "res": {
        "label": "Cookie en clair",
        "sub": "48 octets, tous inconnus"
      }
    },
    "edges": {
      "a-r": "octet par octet"
    },
    "steps": [
      {
        "title": "Un cookie chiffré",
        "text": [
          "Un site garde la session dans un cookie : 48 octets chiffrés avec AES-CBC, plus un IV (le bloc de départ aléatoire de CBC). L'attaquant a copié le cookie d'une victime mais ne peut pas le lire.",
          "Le serveur déchiffre n'importe quel cookie qu'on lui envoie. Cela en fait un <b>service de déchiffrement</b> gratuit, s'il parle trop."
        ],
        "metrics": [
          {
            "label": "Cookie",
            "value": "3 blocs · 48 octets"
          },
          {
            "label": "Clé connue",
            "value": "non"
          }
        ],
        "flows": [
          "cookie"
        ]
      },
      {
        "title": "CBC a besoin de padding",
        "text": [
          "CBC travaille sur des blocs complets de 16 octets, donc le dernier bloc est complété par du <b>padding</b> : N octets manquants deviennent N copies de l'octet N.",
          "Après déchiffrement, le serveur vérifie ce padding avant toute chose."
        ],
        "flows": [
          "dernier bloc"
        ],
        "callout": "finit par 03 03 03 ✓ · finit par 03 07 03 ✗"
      },
      {
        "title": "Deux erreurs différentes",
        "text": [
          "Un padding cassé renvoie « padding error ». Un padding valide avec du charabia dedans renvoie « invalid session ».",
          "Ces deux réponses laissent fuiter un fait sur les octets déchiffrés. Un serveur qui le laisse fuiter est un <b>padding oracle</b>."
        ],
        "takeaway": "Toute différence observable (message, code de statut, timing) peut servir d'oracle.",
        "flows": [
          "cookie modifié",
          "padding error"
        ],
        "callout": "500 padding error  vs  403 invalid session"
      },
      {
        "title": "Deviner un octet, 256 essais au plus",
        "text": [
          "En CBC, le bloc chiffré précédent est XORé dans le clair suivant. L'attaquant change son dernier octet, en essayant de 0 à 255.",
          "Quand la réponse bascule sur « invalid session », cet octet s'est déchiffré en <code>01</code> : un padding valide. Un XOR donne alors le <b>vrai octet du clair</b>."
        ],
        "subs": {
          "res": "47 inconnus · 1 octet trouvé"
        },
        "metrics": [
          {
            "label": "Requêtes pour cet octet",
            "value": "≤ 256"
          }
        ],
        "flows": [
          "essai 0x00…0xff",
          "invalid session",
          "1 octet"
        ]
      },
      {
        "title": "Recommencer pour chaque octet",
        "text": [
          "Ensuite, l'attaquant vise le padding <code>02 02</code>, puis <code>03 03 03</code>, en reculant d'un octet à chaque fois, bloc par bloc.",
          "Le cookie entier tombe en au plus 48 × 256 = 12 288 requêtes : quelques minutes de trafic <b>automatisé</b>."
        ],
        "subs": {
          "res": "user=ana;role=admin;sid=8f1c…"
        },
        "metrics": [
          {
            "label": "Requêtes max",
            "value": "12 288"
          },
          {
            "label": "Clé nécessaire",
            "value": "non"
          }
        ],
        "flows": [
          null,
          null,
          "octet suivant"
        ]
      },
      {
        "title": "La solution : vérifier d'abord un tag",
        "text": [
          "Avec un AEAD comme AES-GCM, il n'y a pas de padding, et le tag est vérifié avant le déchiffrement. Chaque cookie trafiqué échoue de la même façon : il n'y a rien à apprendre.",
          "Renvoyez aussi une <b>erreur uniforme</b>, avec le même timing, pour chaque échec."
        ],
        "takeaway": "Authentifiez avant de déchiffrer, et échouez toujours de la même façon.",
        "subs": {
          "srv": "AES-GCM : tag vérifié d'abord"
        },
        "metrics": [
          {
            "label": "Erreurs distinctes",
            "value": "1"
          },
          {
            "label": "Octets qui fuient",
            "value": "0"
          }
        ],
        "flows": [
          "cookie modifié",
          "tag ✗ (toujours)"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Un serveur CBC renvoie HTTP 500 pour un mauvais padding et HTTP 200 avec « veuillez vous connecter » pour une mauvaise session. Est-ce un padding oracle ?",
        "options": [
          "Non : aucun des messages ne parle de padding",
          "Oui : les codes de statut diffèrent, c'est tout ce dont l'attaquant a besoin",
          "Seulement si l'attaquant connaît la clé",
          "Non : HTTPS cache le code de statut"
        ],
        "why": "L'oracle, c'est toute différence observable entre « padding invalide » et « padding valide ». Codes, messages ou temps de réponse différents, tout compte."
      },
      {
        "q": "Combien de requêtes au plus, environ, pour déchiffrer un cookie CBC de 32 octets via un padding oracle ?",
        "options": [
          "32",
          "256",
          "8 192",
          "2¹²⁸"
        ],
        "why": "Jusqu'à 256 essais par octet : 32 × 256 = 8 192. Procéder octet par octet transforme une recherche impossible en une petite recherche."
      }
    ]
  }
});
