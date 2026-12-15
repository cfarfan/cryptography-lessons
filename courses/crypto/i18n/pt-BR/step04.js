// Português (Brasil): lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "csprng": {
    "title": "Aleatório seguro vs Math.random",
    "summary": "Um site gera tokens de redefinição de senha com Math.random. Um atacante pede alguns para a própria conta, recupera o estado do gerador e prevê o token da vítima.",
    "nodes": {
      "atk": {
        "label": "Atacante",
        "sub": "também tem conta",
        "tag": "atacante"
      },
      "vic": {
        "label": "Ana",
        "sub": "recebe e-mails de reset"
      },
      "app": {
        "label": "Serviço de reset",
        "sub": "token = Math.random()"
      },
      "prng": {
        "label": "Estado do PRNG",
        "sub": "128 bits, uma fórmula",
        "tag": "PRNG comum"
      },
      "os": {
        "label": "CSPRNG do SO",
        "sub": "entropia de hardware",
        "tag": "seguro"
      },
      "sol": {
        "label": "Solver de estado",
        "sub": "sabe o algoritmo"
      }
    },
    "edges": {
      "p-a": "next()",
      "o-a": "32 bytes",
      "a-v": "token por e-mail",
      "x-a": "reset",
      "a-x": "token",
      "x-s": "3 tokens"
    },
    "steps": [
      {
        "title": "Tokens que parecem aleatórios",
        "text": [
          "Esqueceu a senha? O site manda por e-mail um link de reset com um token feito com Math.random(). Parece aleatório: k3f9q2xw….",
          "Mas Math.random é um <b>PRNG</b>: uma fórmula fixa que transforma um pequeno estado interno no próximo número. Foi feito para jogos e simulações, não para segredos."
        ],
        "flows": [
          "next()",
          "k3f9q2xw…"
        ]
      },
      {
        "title": "O atacante coleta alguns tokens",
        "text": [
          "O atacante clica em \"esqueci a senha\" na própria conta três vezes e recebe três tokens.",
          "Cada token é um pedaço da <b>saída</b> do gerador, e as saídas dependem diretamente do estado oculto."
        ],
        "metrics": [
          {
            "label": "Tokens vistos",
            "value": "3"
          }
        ],
        "flows": [
          "reset meu",
          "next()",
          "token 1, 2, 3"
        ]
      },
      {
        "title": "Resolva o estado oculto",
        "text": [
          "O algoritmo é público (o V8 usa xorshift128+). Um solver acha o único estado de 128 bits que produz esses três tokens. Isso é <b>recuperação de estado</b>.",
          "A partir daí, o atacante calcula todas as saídas futuras."
        ],
        "metrics": [
          {
            "label": "Estado oculto",
            "value": "recuperado"
          }
        ],
        "flows": [
          "3 tokens",
          "estado achado"
        ]
      },
      {
        "title": "Preveja o token de Ana",
        "text": [
          "O atacante pede um reset da conta de Ana. O site manda a ela a próxima saída, que o atacante já calculou.",
          "Ele abre o link de reset antes de Ana ler o e-mail. Isso é um <b>account takeover</b> (sequestro de conta)."
        ],
        "metrics": [
          {
            "label": "Conta de Ana",
            "value": "sequestrada"
          }
        ],
        "flows": [
          "reset ana",
          "p8d1m0zr…",
          "p8d1m0zr…"
        ],
        "callout": "Próximo token previsto: p8d1m0zr…"
      },
      {
        "title": "Use o CSPRNG do SO",
        "text": [
          "Um <b>CSPRNG</b> (PRNG criptograficamente seguro) é alimentado pelo sistema operacional com ruído de hardware e foi projetado para que saídas passadas não revelem nada das futuras.",
          "Use crypto.randomBytes em Node.js, secrets em Python, SecureRandom em Java. O solver não chega a lugar nenhum."
        ],
        "takeaway": "Tudo que é secreto (chaves, tokens, salts, nonces) vem do CSPRNG do SO.",
        "subs": {
          "app": "token = 32 bytes do CSPRNG"
        },
        "metrics": [
          {
            "label": "Previsão",
            "value": "inviável"
          }
        ],
        "flows": [
          "32 bytes",
          "token",
          "sem padrão"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Qual é a fonte certa para um ID de sessão em Python?",
        "options": [
          "random.randint com seed da hora atual",
          "secrets.token_urlsafe(32)",
          "uuid1(), que inclui o timestamp e o endereço MAC",
          "hash(username + time)"
        ],
        "why": "O módulo secrets lê o CSPRNG do SO. O módulo random, timestamps e uuid1 são previsíveis para um atacante."
      },
      {
        "q": "Alimentar PRNGs do tipo Math.random com uma seed secreta de 64 bits resolve o problema. Verdadeiro?",
        "options": [
          "Verdadeiro: uma seed secreta torna as saídas imprevisíveis",
          "Falso: as saídas ainda revelam o estado, e a fórmula não foi feita para escondê-lo"
        ],
        "why": "Um PRNG comum vaza o estado pelas saídas, não importa a seed. Um CSPRNG é projetado para que as saídas não revelem o estado."
      }
    ]
  },
  "entropy": {
    "title": "Entropia é contar palpites",
    "summary": "Uma senha aleatória de 8 letras minúsculas tem cerca de 38 bits de entropia, quatro palavras aleatórias de uma lista de 7.776 cerca de 52, e uma chave aleatória 128: cada bit dobra os palpites.",
    "nodes": {
      "pw": {
        "label": "8 letras minúsculas",
        "sub": "qmzvtrkb"
      },
      "dw": {
        "label": "4 palavras aleatórias",
        "sub": "otter-lamp-ninth-grove"
      },
      "key": {
        "label": "Chave de 128 bits",
        "sub": "bytes aleatórios"
      },
      "coin": {
        "label": "Um bit",
        "sub": "2 opções · 10 bits = 1.024"
      },
      "rig": {
        "label": "Máquina de palpites",
        "sub": "10¹⁰ palpites / s",
        "tag": "atacante"
      }
    },
    "edges": {
      "r-p": "2³⁸ tentativas",
      "r-d": "2⁵² tentativas",
      "r-k": "2¹²⁸ tentativas"
    },
    "steps": [
      {
        "title": "Um bit é um cara ou coroa",
        "text": [
          "Um lançamento de moeda aleatório tem dois resultados igualmente prováveis: um bit. Dez lançamentos dão 2¹⁰ = 1.024 resultados.",
          "A <b>entropia</b> conta quantos valores igualmente prováveis um segredo pode ter, em bits. Cada bit extra dobra os palpites de que um atacante precisa."
        ],
        "metrics": [
          {
            "label": "1 bit",
            "value": "2"
          },
          {
            "label": "10 bits",
            "value": "1.024"
          },
          {
            "label": "20 bits",
            "value": "≈ 1 milhão"
          }
        ]
      },
      {
        "title": "8 letras minúsculas aleatórias: 38 bits",
        "text": [
          "Cada letra tem 26 opções, então 8 letras dão 26⁸ ≈ 2×10¹¹ senhas. Isso é cerca de 2³⁸: <b>38 bits</b>.",
          "Contra um hash rápido a 10¹⁰ palpites por segundo, testar todas leva cerca de 21 segundos."
        ],
        "metrics": [
          {
            "label": "Entropia",
            "value": "≈ 38 bits"
          },
          {
            "label": "Tempo p/ testar tudo",
            "value": "≈ 21 s"
          }
        ],
        "flows": [
          "palpite"
        ]
      },
      {
        "title": "4 palavras aleatórias: 52 bits",
        "text": [
          "Jogue dados para escolher 4 palavras de uma lista de 7.776 (o método <b>diceware</b>). Cada palavra soma log₂ 7.776 ≈ 12,9 bits; quatro dão cerca de 52.",
          "Mesma máquina: cerca de 4 dias. Atrás de um hash lento como bcrypt, muito mais. E é fácil de lembrar."
        ],
        "metrics": [
          {
            "label": "Entropia",
            "value": "≈ 52 bits"
          },
          {
            "label": "Tempo p/ testar tudo",
            "value": "≈ 4 dias"
          }
        ],
        "flows": [
          "palpite"
        ]
      },
      {
        "title": "Uma chave aleatória de 128 bits",
        "text": [
          "Uma chave de 16 bytes aleatórios do CSPRNG tem <b>128 bits</b>: 2¹²⁸ ≈ 3,4×10³⁸ valores.",
          "A 10¹⁰ palpites por segundo, isso dá cerca de 10²¹ anos. Máquinas precisam de chaves; pessoas precisam de frases-senha."
        ],
        "metrics": [
          {
            "label": "Entropia",
            "value": "128 bits"
          },
          {
            "label": "Tempo p/ testar tudo",
            "value": "≈ 10²¹ anos"
          }
        ],
        "flows": [
          "palpite"
        ]
      },
      {
        "title": "Só a aleatoriedade conta",
        "text": [
          "Esses números só valem se o segredo foi escolhido <b>ao acaso</b>. \"Sunshine1\" também tem 9 caracteres, mas são pessoas que a escolhem, então ela fica perto do topo de toda lista de palpites.",
          "A entropia mede como o segredo foi escolhido, não a cara dele."
        ],
        "takeaway": "Entropia = log₂(escolhas igualmente prováveis). Cada bit dobra o trabalho do atacante.",
        "subs": {
          "pw": "Sunshine1: escolha humana"
        },
        "metrics": [
          {
            "label": "+1 bit",
            "value": "2× palpites"
          },
          {
            "label": "+10 bits",
            "value": "≈ 1.000× palpites"
          }
        ],
        "flows": [
          "Sunshine1?",
          "palpite",
          "palpite"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um PIN tem 6 dígitos aleatórios. Quantos bits de entropia são, mais ou menos?",
        "options": [
          "6 bits",
          "Cerca de 20 bits",
          "Cerca de 60 bits",
          "128 bits"
        ],
        "why": "10⁶ = 1.000.000 valores, e 2²⁰ ≈ 1.048.576, então cerca de 20 bits. Pouco, e é por isso que PINs precisam de limite de tentativas."
      },
      {
        "q": "Um gerador de senhas escolhe 5 palavras aleatórias de uma lista de 7.776. Quantos bits são, mais ou menos?",
        "options": [
          "Cerca de 39",
          "Cerca de 52",
          "Cerca de 65",
          "Cerca de 128"
        ],
        "why": "Cada palavra soma log₂ 7.776 ≈ 12,9 bits, então 5 palavras dão cerca de 65 bits: 7.776 vezes mais palpites que 4 palavras."
      }
    ]
  }
});
