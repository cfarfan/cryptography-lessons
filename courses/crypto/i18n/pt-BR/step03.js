// Português (Brasil): lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "password-storage": {
    "title": "Guarde hashes lentos, não senhas",
    "summary": "Vaza um banco com 1 milhão de usuários. Em texto claro, toda senha fica exposta; em SHA-256, uma GPU testa bilhões de palpites por segundo; em bcrypt, a quebra se arrasta.",
    "nodes": {
      "atk": {
        "label": "Atacante",
        "sub": "banco vazado · 1 GPU",
        "tag": "atacante"
      },
      "plain": {
        "label": "Texto claro",
        "sub": "sunshine1",
        "tag": "guardado como"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "4b1a…e07c",
        "tag": "guardado como"
      },
      "bc": {
        "label": "bcrypt, custo 12",
        "sub": "$2b$12$…",
        "tag": "guardado como"
      }
    },
    "edges": {
      "a-p": "só ler"
    },
    "steps": [
      {
        "title": "Vazam 1 milhão de linhas",
        "text": [
          "A tabela de usuários de uma loja é roubada: 1 milhão de e-mails com senhas. O que está na coluna de senha decide o tamanho do estrago.",
          "Em <b>texto claro</b>, não há nada para quebrar. Toda senha fica exposta de uma vez, e muitas são reutilizadas no e-mail e no banco."
        ],
        "metrics": [
          {
            "label": "Usuários",
            "value": "1.000.000"
          },
          {
            "label": "Expostas",
            "value": "100%"
          }
        ],
        "flows": [
          "1 mi de senhas"
        ]
      },
      {
        "title": "Um hash rápido atrasa só um pouco",
        "text": [
          "Em SHA-256, a coluna parece embaralhada. Mas o atacante pode calcular o hash de senhas prováveis e comparar.",
          "O SHA-256 é um <b>hash rápido</b>: uma GPU moderna calcula uns 10 bilhões por segundo. Uma lista de 1 bilhão de senhas comuns leva cerca de 0,1 s por usuário."
        ],
        "metrics": [
          {
            "label": "Velocidade da GPU (aprox.)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "1 bilhão de palpites",
            "value": "≈ 0,1 s"
          }
        ],
        "flows": [
          "palpite"
        ]
      },
      {
        "title": "Um hash lento de propósito",
        "text": [
          "O bcrypt foi feito para ser lento, e seu <b>fator de custo</b> define quanto. No custo 12, um hash leva cerca de 0,25 s numa CPU de servidor.",
          "A mesma GPU agora só faz uns mil palpites por segundo. Todos os números aqui são aproximados; dependem do hardware."
        ],
        "metrics": [
          {
            "label": "SHA-256 (aprox.)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "bcrypt 12 (aprox.)",
            "value": "≈ 10³ / s"
          }
        ],
        "flows": [
          "palpite"
        ]
      },
      {
        "title": "Faça a conta",
        "text": [
          "Com bcrypt, 1 bilhão de palpites levam cerca de 11 dias para um usuário. Para todos os 1 milhão de usuários, cerca de 30.000 anos de GPU.",
          "Senhas fracas como 123456 ainda caem, já que estão no topo da lista. Mas o <b>grosso</b> da tabela fica fora de alcance."
        ],
        "subs": {
          "sha": "tabela toda: ≈ 1 dia",
          "bc": "tabela toda: ≈ 30.000 anos de GPU"
        },
        "metrics": [
          {
            "label": "Por usuário, bcrypt",
            "value": "≈ 11 dias"
          },
          {
            "label": "Todos os usuários",
            "value": "≈ 30.000 anos de GPU"
          }
        ],
        "flows": [
          "quebrada",
          "ainda indo"
        ]
      },
      {
        "title": "Você paga uma vez, eles pagam por palpite",
        "text": [
          "Um login real custa ao seu servidor um hash bcrypt: 0,25 s, uma vez. O atacante paga esse preço a cada palpite.",
          "Conforme o hardware fica mais rápido, suba o <b>custo</b>: cada +1 dobra o trabalho."
        ],
        "takeaway": "Guarde senhas com um hash lento e ajustável, nunca em texto claro nem com hash rápido.",
        "metrics": [
          {
            "label": "Seu login",
            "value": "≈ 0,25 s"
          },
          {
            "label": "Custo 12 → 13",
            "value": "2× trabalho"
          }
        ],
        "flows": [
          "instantâneo",
          "rápido",
          "lento"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um time guarda SHA-512(senha) e diz \"SHA-512 é mais forte que SHA-256, então estamos seguros\". Qual é o problema real?",
        "options": [
          "O SHA-512 pode ser invertido",
          "Todo hash de uso geral é rápido, então palpites continuam baratos; use bcrypt, scrypt ou Argon2id",
          "Digests SHA-512 são longos demais para guardar",
          "Nenhum: SHA-512 serve para senhas"
        ],
        "why": "Quebrar senhas é chutar, não inverter. Um hash rápido deixa atacantes testarem bilhões de palpites por segundo; um hash de senha lento torna cada palpite caro."
      },
      {
        "q": "bcrypt no custo 12 leva 0,25 s. O hardware dobra de velocidade. O que você deve fazer?",
        "options": [
          "Trocar para SHA-256",
          "Subir o custo para 13 para dobrar o trabalho de novo",
          "Baixar o custo para 11 para manter os logins rápidos"
        ],
        "why": "O fator de custo é exponencial: +1 dobra o trabalho, o que traz o tempo por hash de volta ao que era."
      }
    ]
  },
  "salt": {
    "title": "O salt mata tabelas pré-calculadas",
    "summary": "Três usuários escolheram \"sunshine1\". Sem salt, os hashes são idênticos e uma tabela pré-calculada quebra todos na hora; com um salt aleatório para cada um, todo hash é único.",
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
        "sub": "16 bytes aleatórios cada"
      },
      "h": {
        "label": "Hash",
        "sub": "hash(senha)",
        "tag": "hash"
      },
      "db": {
        "label": "Tabela de usuários",
        "sub": "a1f9… · a1f9… · a1f9…"
      },
      "rt": {
        "label": "Tabela de busca",
        "sub": "hashes pré-calculados",
        "tag": "atacante"
      }
    },
    "edges": {
      "r-d": "procura"
    },
    "steps": [
      {
        "title": "Mesma senha, mesmo hash",
        "text": [
          "Ana, Ben e Chen escolheram sunshine1. O site guarda hash(senha), sem nada adicionado: um hash <b>sem salt</b>.",
          "O hash é determinístico, então as três linhas têm o mesmo valor."
        ],
        "metrics": [
          {
            "label": "Hashes distintos",
            "value": "1 para 3 usuários"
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
        "title": "Linhas iguais vazam informação",
        "text": [
          "Um atacante com a tabela vê que três usuários compartilham uma senha, e que provavelmente é uma comum.",
          "Quebre uma linha e você quebrou as três. Hashes idênticos transformam um palpite em várias <b>coincidências</b>."
        ],
        "metrics": [
          {
            "label": "Palpites necessários",
            "value": "1"
          },
          {
            "label": "Contas quebradas",
            "value": "3"
          }
        ],
        "callout": "a1f9… aparece 3 vezes: quebre uma, ganhe 3×"
      },
      {
        "title": "Calcule uma vez, quebre para sempre",
        "text": [
          "Pior: o atacante nem precisa calcular hash. Ele calculou os hashes de bilhões de senhas comuns uma vez, há muito tempo.",
          "Quebrar agora é uma consulta. Tabelas pré-calculadas, como as <b>rainbow tables</b>, funcionam contra todo banco sem salt que usa esse hash."
        ],
        "metrics": [
          {
            "label": "Trabalho por banco",
            "value": "≈ 0"
          }
        ],
        "flows": [
          "a1f9… = sunshine1"
        ]
      },
      {
        "title": "Adicione um salt aleatório por usuário",
        "text": [
          "No cadastro, gere 16 bytes aleatórios para cada usuário: um <b>salt</b>. Guarde hash(salt ‖ senha) e mantenha o salt na mesma linha; ele não é secreto.",
          "Agora os três hashes não têm nada em comum."
        ],
        "subs": {
          "h": "hash(salt ‖ senha)",
          "db": "7c02… · e95b… · 30da…"
        },
        "metrics": [
          {
            "label": "Hashes distintos",
            "value": "3 para 3 usuários"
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
        "title": "As tabelas agora não servem",
        "text": [
          "Uma tabela pré-calculada teria de ser refeita para cada salt possível: 2¹²⁸ deles. O atacante precisa <b>recomeçar</b> para cada usuário.",
          "O salt não deixa um palpite isolado mais lento, então combine-o com um hash lento. bcrypt, scrypt e Argon2 adicionam o salt para você."
        ],
        "takeaway": "Um salt aleatório e único por usuário, mais um hash lento.",
        "metrics": [
          {
            "label": "Tabelas pré-calculadas",
            "value": "inúteis"
          },
          {
            "label": "Trabalho",
            "value": "× cada usuário"
          }
        ],
        "flows": [
          "nada bate"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um dev usa um salt fixo para todos os usuários, guardado no arquivo de config. O que ainda está errado?",
        "options": [
          "Nada: salt é salt",
          "Usuários com a mesma senha ainda têm o mesmo hash, e uma tabela para esse salt quebra todo mundo",
          "O salt precisa ser secreto, não ficar na config",
          "Salts fixos deixam o hash mais lento"
        ],
        "why": "O salt só ajuda se for único por usuário. Um salt compartilhado só significa que o atacante monta uma tabela nova e a reutiliza no banco inteiro."
      },
      {
        "q": "Onde o salt de cada usuário deve ser guardado?",
        "options": [
          "Num cofre separado e secreto",
          "Ao lado do hash, na mesma linha",
          "Em lugar nenhum: gere um novo a cada login"
        ],
        "why": "O salt não é segredo; você precisa dele para recalcular o hash no login. O papel dele é ser único, não escondido."
      }
    ]
  },
  "memory-hard-kdf": {
    "title": "KDFs memory-hard: scrypt e Argon2",
    "summary": "Argon2id com 64 MB e 3 passadas leva cerca de 0,5 s por login, e uma GPU de 24 GB só roda umas centenas de palpites ao mesmo tempo, em vez de milhares.",
    "nodes": {
      "login": {
        "label": "Seu login",
        "sub": "um usuário, uma vez"
      },
      "argon": {
        "label": "Argon2id",
        "sub": "64 MB · 3 passadas",
        "tag": "KDF"
      },
      "mem": {
        "label": "Memória",
        "sub": "preenchida e relida"
      },
      "gpu": {
        "label": "GPU de quebra",
        "sub": "16.384 núcleos · 24 GB",
        "tag": "atacante"
      },
      "slots": {
        "label": "Palpites em paralelo",
        "sub": "≈ 16.000 de uma vez"
      }
    },
    "edges": {
      "g-s": "em paralelo"
    },
    "steps": [
      {
        "title": "GPUs vencem fazendo milhares ao mesmo tempo",
        "text": [
          "Uma GPU tem milhares de núcleos pequenos. Hashes que precisam de pouca memória, como SHA-256 ou até bcrypt (uns 4 KB), rodam na maioria deles ao mesmo tempo.",
          "Esse <b>paralelismo</b> é a vantagem real do atacante sobre a única CPU do seu servidor."
        ],
        "metrics": [
          {
            "label": "Núcleos da GPU",
            "value": "16.384"
          }
        ],
        "flows": [
          "palpite"
        ]
      },
      {
        "title": "Faça cada palpite precisar de muita memória",
        "text": [
          "Uma função <b>memory-hard</b> obriga cada cálculo a preencher um bloco grande de RAM e relê-lo numa ordem imprevisível. scrypt e Argon2 funcionam assim.",
          "Usar menos memória só é possível recalculando muito, o que custa mais tempo."
        ],
        "metrics": [
          {
            "label": "Memória por palpite",
            "value": "64 MB"
          },
          {
            "label": "Passadas",
            "value": "3"
          }
        ],
        "flows": [
          "sunshine1",
          "grava 64 MB",
          "relê"
        ]
      },
      {
        "title": "Barato o bastante para o seu servidor",
        "text": [
          "Com 64 MB e 3 passadas, um login leva cerca de 0,5 s num servidor, e depois a memória é liberada. Esses <b>parâmetros</b> ficam dentro da string do hash, então você pode aumentá-los depois."
        ],
        "metrics": [
          {
            "label": "Tempo de login (aprox.)",
            "value": "≈ 0,5 s"
          }
        ],
        "flows": [
          "login",
          "64 MB"
        ],
        "callout": "$argon2id$v=19$m=65536,t=3,p=4$…"
      },
      {
        "title": "A GPU fica sem memória, não sem núcleos",
        "text": [
          "O atacante também precisa dar 64 MB a cada palpite. Uma GPU de 24 GB comporta 24 GB ÷ 64 MB = 384 palpites ao mesmo tempo.",
          "A maioria dos seus 16.384 núcleos fica parada. A memória é <b>o gargalo</b>, e memória é cara de escalar, até em chips sob medida."
        ],
        "subs": {
          "slots": "≈ 384 de uma vez"
        },
        "metrics": [
          {
            "label": "Antes",
            "value": "≈ 16.000 de uma vez"
          },
          {
            "label": "Argon2id 64 MB",
            "value": "≈ 384 de uma vez"
          }
        ],
        "flows": [
          "palpite"
        ]
      },
      {
        "title": "O que usar",
        "text": [
          "Escolha <b>Argon2id</b> para sistemas novos; 64 MB com 3 passadas é uma das configurações recomendadas na RFC 9106. scrypt é uma boa segunda opção, depois bcrypt.",
          "O PBKDF2 só é caro em tempo; use-o quando um padrão como o FIPS exigir, com um número alto de iterações."
        ],
        "takeaway": "Só ser lento não basta contra GPUs: faça cada palpite precisar de memória também.",
        "flows": [
          "64 MB",
          "palpite"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Você configura o Argon2id com 256 MB por hash. Uma GPU de quebra tem 24 GB. Mais ou menos quantos palpites ela roda ao mesmo tempo?",
        "options": [
          "Cerca de 16.000",
          "Cerca de 96",
          "Cerca de 384",
          "Cerca de 24"
        ],
        "why": "24 GB ÷ 256 MB ≈ 96. Quanto mais memória cada palpite precisa, menos cabem na placa ao mesmo tempo."
      },
      {
        "q": "Por que o bcrypt é mais fraco que o Argon2id contra GPUs, mesmo com tempo por hash parecido?",
        "options": [
          "O bcrypt não tem salt",
          "O bcrypt precisa de só alguns KB de memória, então muitos palpites rodam em paralelo",
          "O bcrypt gera hashes mais curtos"
        ],
        "why": "O bcrypt é lento, mas pequeno em memória. O Argon2id deixa você escolher um custo de memória grande, o que limita quantos palpites rodam ao mesmo tempo."
      }
    ]
  }
});
