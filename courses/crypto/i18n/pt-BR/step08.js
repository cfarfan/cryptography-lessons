// Português (Brasil): lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "rsa-keys": {
    "title": "Um par de chaves RSA",
    "summary": "Com os primos de brinquedo 61 e 53, Ben monta um par de chaves RSA, Ana cifra 65 em 2790, e só o expoente privado o traz de volta.",
    "nodes": {
      "primes": {
        "label": "Primos secretos",
        "sub": "p = 61, q = 53"
      },
      "pub": {
        "label": "Chave pública",
        "sub": "n = 3233, e = 17"
      },
      "priv": {
        "label": "Chave privada",
        "sub": "d = 2753"
      },
      "eve": {
        "label": "Eve",
        "sub": "vê n e e",
        "tag": "atacante"
      },
      "ana": {
        "label": "Ana",
        "sub": "mensagem m = 65"
      },
      "ct": {
        "label": "Texto cifrado",
        "sub": "c = 2790"
      },
      "ben": {
        "label": "Ben",
        "sub": "gera as chaves"
      }
    },
    "edges": {
      "pr-pub": "n = p·q",
      "pr-priv": "via φ",
      "pub-ana": "publicada",
      "ana-ct": "m¹⁷ mod n",
      "ct-ben": "c^d mod n"
    },
    "steps": [
      {
        "title": "Comece com dois primos secretos",
        "text": [
          "Ben quer que qualquer um possa lhe mandar segredos. Ele escolhe dois <b>primos</b> aleatórios, p = 61 e q = 53, e não conta a ninguém.",
          "São tamanhos de brinquedo para a conta caber na tela. Primos RSA reais têm 1.024 bits ou mais cada."
        ],
        "metrics": [
          {
            "label": "p, q (brinquedo)",
            "value": "61, 53"
          },
          {
            "label": "p, q reais",
            "value": "1.024+ bits cada"
          }
        ]
      },
      {
        "title": "A chave pública: n e e",
        "text": [
          "Ben os multiplica: n = 61 × 53 = 3233. Com um expoente pequeno e = 17, o par (n, e) é a sua <b>chave pública</b>.",
          "Ele pode publicá-la em qualquer lugar. Multiplicar foi fácil; voltar de 3233 para 61 e 53 é o sentido difícil."
        ],
        "metrics": [
          {
            "label": "n",
            "value": "3233"
          },
          {
            "label": "e",
            "value": "17"
          }
        ],
        "flows": [
          "61 × 53"
        ]
      },
      {
        "title": "A chave privada: d",
        "text": [
          "Ben calcula φ = (p − 1)(q − 1) = 60 × 52 = 3120, depois o número d com e·d ≡ 1 (mod φ): d = 2753.",
          "Esse d é a <b>chave privada</b>. Calculá-lo exige φ, e φ exige p e q."
        ],
        "metrics": [
          {
            "label": "φ",
            "value": "3120"
          },
          {
            "label": "d",
            "value": "2753"
          }
        ],
        "flows": [
          "φ = 3120"
        ],
        "callout": "17 × 2753 = 46.801 = 15 × 3120 + 1"
      },
      {
        "title": "Ana cifra com a chave pública",
        "text": [
          "Ana pega (3233, 17) e cifra sua mensagem m = 65: <code>c = m^e mod n</code> = 65<sup>17</sup> mod 3233 = 2790.",
          "Qualquer um poderia fazer este passo. Essa é a ideia da <b>criptografia de chave pública</b>."
        ],
        "metrics": [
          {
            "label": "m",
            "value": "65"
          },
          {
            "label": "c",
            "value": "2790"
          }
        ],
        "flows": [
          "(3233, 17)",
          "65"
        ]
      },
      {
        "title": "Só Ben consegue decifrar",
        "text": [
          "Ben calcula <code>m = c^d mod n</code> = 2790<sup>2753</sup> mod 3233 = 65. A mensagem voltou.",
          "Elevar a e e depois a d se desfaz porque e·d ≡ 1 (mod φ). Essa é a <b>trapdoor</b> (porta dos fundos) do RSA."
        ],
        "takeaway": "Cifre com (n, e); decifre com d. Mesmo n, expoentes diferentes.",
        "subs": {
          "ben": "recupera m = 65"
        },
        "flows": [
          "d",
          "2790"
        ]
      },
      {
        "title": "A segurança depende da fatoração",
        "text": [
          "Eve vê n = 3233 e e = 17. Se ela conseguir <b>fatorar</b> n em 61 × 53, refaz φ e d. Com números de brinquedo ela consegue, na hora.",
          "O n real tem de 2048 a 4096 bits (617 a 1.234 dígitos). Nenhum método conhecido o fatora em tempo útil."
        ],
        "takeaway": "Quem fatora n obtém a chave privada. Um n grande deixa isso fora de alcance.",
        "subs": {
          "eve": "3233 = 61 × 53 (fácil)"
        },
        "metrics": [
          {
            "label": "n de brinquedo",
            "value": "fatorado na hora"
          },
          {
            "label": "n real",
            "value": "2048–4096 bits"
          }
        ],
        "flows": [
          "3233"
        ]
      }
    ],
    "quiz": [
      {
        "q": "RSA de brinquedo com p = 5, q = 11 e e = 3. Quanto vale n, e quanto vale φ?",
        "options": [
          "n = 55, φ = 40",
          "n = 16, φ = 40",
          "n = 55, φ = 54",
          "n = 40, φ = 55"
        ],
        "why": "n = p·q = 55. φ = (p − 1)(q − 1) = 4 × 10 = 40. Então d é o inverso de 3 mod 40, que é 27."
      },
      {
        "q": "Qual destes Ben pode publicar com segurança?",
        "options": [
          "p e q",
          "d",
          "φ",
          "n e e"
        ],
        "why": "A chave pública é (n, e). Qualquer um entre p, q, φ ou d permite a qualquer pessoa calcular a chave privada."
      }
    ]
  },
  "textbook-rsa": {
    "title": "O RSA de livro está quebrado",
    "summary": "Um voto \"sim\"/\"não\" cifrado com RSA puro é lido por qualquer um que cifre as duas respostas com a chave pública e compare; a aleatoriedade do OAEP impede isso.",
    "nodes": {
      "pub": {
        "label": "Chave pública da eleição",
        "sub": "(n, e): qualquer um obtém"
      },
      "voter": {
        "label": "Eleitor",
        "sub": "vota \"sim\""
      },
      "enc": {
        "label": "Cifrar com RSA",
        "sub": "c = m^e mod n, puro"
      },
      "box": {
        "label": "Servidor de votos",
        "sub": "guarda c"
      },
      "eve": {
        "label": "Eve",
        "sub": "vê votos em trânsito",
        "tag": "atacante"
      },
      "table": {
        "label": "Tabela de Eve",
        "sub": "\"sim\" → 5c1f… · \"não\" → 0e73…"
      }
    },
    "edges": {
      "e-eve": "cópia",
      "eve-t": "compara"
    },
    "steps": [
      {
        "title": "Um voto secreto com RSA",
        "text": [
          "Uma votação online cifra cada voto com a chave pública RSA da eleição, direto da fórmula: <code>c = m^e mod n</code>, sem padding.",
          "Isso é o <b>RSA de livro</b>. Só há duas mensagens possíveis: \"sim\" e \"não\"."
        ],
        "metrics": [
          {
            "label": "Votos possíveis",
            "value": "2"
          }
        ],
        "flows": [
          "(n, e)",
          "\"sim\"",
          "5c1f…"
        ]
      },
      {
        "title": "Mesmo voto, mesmo texto cifrado",
        "text": [
          "Nada aleatório entra na fórmula. Todo \"sim\" vira exatamente <code>5c1f…</code>, sempre, para todo eleitor.",
          "O RSA de livro é <b>determinístico</b>."
        ],
        "flows": [
          "\"sim\"",
          "5c1f…"
        ],
        "callout": "\"sim\" → 5c1f…, de novo e de novo"
      },
      {
        "title": "Eve cifra todos os votos possíveis",
        "text": [
          "A chave pública é pública, então Eve mesma cifra \"sim\" e \"não\". Duas cifragens montam toda a sua <b>tabela de palpites</b>.",
          "Ela nunca precisa da chave privada."
        ],
        "metrics": [
          {
            "label": "Cifragens que Eve precisa",
            "value": "2"
          }
        ],
        "flows": [
          "\"sim\", \"não\""
        ]
      },
      {
        "title": "Bateu, e o voto vazou",
        "text": [
          "Eve copia um voto da rede e procura: <code>5c1f…</code> é \"sim\". Todo voto pode ser lido do mesmo jeito.",
          "Com poucas mensagens possíveis, uma cifra determinística é uma <b>tabela de consulta</b>."
        ],
        "takeaway": "Cifra determinística + poucas mensagens possíveis = nenhum sigilo.",
        "subs": {
          "table": "5c1f… = \"sim\" ✓"
        },
        "metrics": [
          {
            "label": "Votos lidos",
            "value": "todos"
          }
        ],
        "flows": [
          "5c1f…",
          "bateu: \"sim\""
        ]
      },
      {
        "title": "O OAEP adiciona aleatoriedade",
        "text": [
          "O padding <b>OAEP</b> mistura bytes aleatórios novos na mensagem antes do passo RSA. O mesmo \"sim\" agora dá um texto cifrado diferente a cada vez.",
          "A tabela de Eve não bate com nada, e o OAEP também bloqueia outros truques de adulteração."
        ],
        "takeaway": "Nunca use RSA puro. Cifre com RSA-OAEP (e assine com RSA-PSS).",
        "subs": {
          "enc": "RSA-OAEP: padding aleatório",
          "table": "91a4… → nada bate"
        },
        "metrics": [
          {
            "label": "Mesmo voto, mesmo cifrado",
            "value": "nunca"
          }
        ],
        "flows": [
          "\"sim\"",
          "91a4…",
          "91a4…",
          "nada bate"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um hospital cifra o tipo sanguíneo de cada paciente (8 valores possíveis) com RSA puro sob uma chave publicada. Quão difícil é ler todos?",
        "options": [
          "Impossível sem a chave privada",
          "Fácil: cifre os 8 valores e compare",
          "Exige fatorar n",
          "Só possível com um computador quântico"
        ],
        "why": "O RSA puro é determinístico e a chave é pública, então 8 cifragens dão uma tabela de consulta completa."
      },
      {
        "q": "O que o OAEP muda?",
        "options": [
          "Deixa a chave mais longa",
          "Esconde a chave pública",
          "Mistura bytes aleatórios em cada mensagem, então os textos cifrados nunca se repetem",
          "Troca o RSA pelo AES"
        ],
        "why": "O OAEP é um padding aleatorizado aplicado antes da operação RSA. Mesma mensagem, texto cifrado diferente a cada vez, então chutar e comparar falha."
      }
    ]
  },
  "hybrid-encryption": {
    "title": "Criptografia híbrida",
    "summary": "Para mandar um backup de 2 GB para a chave pública RSA de alguém, cifre os dados com uma chave AES-GCM nova e use o RSA só para embrulhar essa chave de 32 bytes.",
    "nodes": {
      "backup": {
        "label": "Backup",
        "sub": "2 GB"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "rápido, qualquer tamanho"
      },
      "key": {
        "label": "Chave AES",
        "sub": "32 bytes aleatórios"
      },
      "rsa": {
        "label": "RSA-OAEP",
        "sub": "chave pública do destinatário"
      },
      "pkg": {
        "label": "Pacote cifrado",
        "sub": "vazio"
      },
      "rcpt": {
        "label": "Destinatário",
        "sub": "tem a chave privada"
      }
    },
    "edges": {
      "b-r": "os 2 GB?"
    },
    "steps": [
      {
        "title": "O RSA não carrega 2 GB",
        "text": [
          "Você precisa mandar um backup de 2 GB a um parceiro que só lhe deu uma chave pública RSA-2048. O RSA-OAEP com SHA-256 comporta no máximo <b>190 bytes</b> por operação.",
          "Seriam mais de 10 milhões de operações RSA, cada uma milhares de vezes mais lenta que o AES nos mesmos bytes."
        ],
        "metrics": [
          {
            "label": "Limite RSA-2048 OAEP",
            "value": "190 bytes"
          },
          {
            "label": "Operações necessárias",
            "value": "> 10 milhões"
          }
        ],
        "flows": [
          "2 GB"
        ]
      },
      {
        "title": "Gere uma chave AES nova",
        "text": [
          "Em vez disso, gere uma chave AES aleatória de 256 bits só para este backup: 32 bytes de um gerador aleatório seguro.",
          "Essa chave avulsa é a <b>chave de dados</b> (ou chave de sessão)."
        ],
        "metrics": [
          {
            "label": "Chave de dados",
            "value": "32 bytes"
          }
        ]
      },
      {
        "title": "O AES-GCM cifra os dados",
        "text": [
          "O AES-256-GCM cifra os 2 GB inteiros com a chave de dados e adiciona uma tag de 16 bytes. Com hardware AES, isso leva cerca de um segundo.",
          "Esta parte carrega o grosso: velocidade <b>simétrica</b> para os dados grandes."
        ],
        "subs": {
          "pkg": "2 GB cifrados + tag"
        },
        "flows": [
          "chave",
          "2 GB",
          "texto cifrado"
        ]
      },
      {
        "title": "O RSA embrulha só a chave",
        "text": [
          "Agora o RSA-OAEP cifra só a chave AES de 32 bytes com a chave pública do destinatário. Saem 256 bytes: a <b>chave embrulhada</b>.",
          "Uma operação RSA, bem abaixo do limite de 190 bytes."
        ],
        "takeaway": "Assimétrico para a chave, simétrico para os dados.",
        "subs": {
          "pkg": "2 GB cifrados + chave embrulhada de 256 bytes"
        },
        "metrics": [
          {
            "label": "Operações RSA",
            "value": "1"
          },
          {
            "label": "Overhead",
            "value": "256 + 16 bytes"
          }
        ],
        "flows": [
          "32 B",
          "256 B"
        ]
      },
      {
        "title": "O destinatário desfaz tudo",
        "text": [
          "A chave privada do destinatário desembrulha a chave AES; o AES-GCM confere a tag e decifra os 2 GB.",
          "Isso é a <b>criptografia híbrida</b>, o padrão por trás de PGP, S/MIME e da \"envelope encryption\" na nuvem."
        ],
        "takeaway": "A criptografia de chave pública move um segredo pequeno; um AEAD simétrico move os dados.",
        "subs": {
          "rcpt": "desembrulha → decifra 2 GB"
        },
        "flows": [
          "pacote"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Na criptografia híbrida, o que a chave pública RSA cifra de fato?",
        "options": [
          "O arquivo inteiro, em pedaços de 190 bytes",
          "Só uma chave simétrica aleatória",
          "O hash do arquivo",
          "A tag do AES-GCM"
        ],
        "why": "O RSA embrulha a chave de dados curta e aleatória. Os dados em si passam pelo AEAD simétrico rápido."
      },
      {
        "q": "Você manda o mesmo backup de 2 GB a três destinatários. Qual é a abordagem correta mais barata?",
        "options": [
          "Cifrar o backup três vezes com três chaves AES",
          "Cifrá-lo uma vez com uma chave AES e embrulhar essa chave três vezes, uma por chave RSA de cada destinatário",
          "Cifrá-lo com RSA três vezes",
          "Mandar a chave AES em texto claro junto com o arquivo"
        ],
        "why": "A cifragem pesada é feita uma vez. Cada destinatário só precisa da sua cópia embrulhada de 256 bytes da mesma chave de dados."
      }
    ]
  }
});
