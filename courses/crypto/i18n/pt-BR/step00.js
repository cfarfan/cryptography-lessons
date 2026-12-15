// Português (Brasil): lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "crypto-promises": {
    "title": "Cadeado, impressão digital, selo",
    "summary": "Ana manda a Ben por e-mail uma fatura de $500 pelo Wi-Fi de um café. Eve a lê, Mallory a edita, e cada ferramenta de criptografia barra um ataque diferente.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "fatura: $500"
      },
      "wifi": {
        "label": "Wi-Fi do café",
        "sub": "qualquer um perto",
        "tag": "rede"
      },
      "ben": {
        "label": "Ben",
        "sub": "paga faturas"
      },
      "eve": {
        "label": "Eve",
        "sub": "lê o tráfego",
        "tag": "atacante"
      },
      "mal": {
        "label": "Mallory",
        "sub": "edita o tráfego",
        "tag": "atacante"
      },
      "tools": {
        "label": "Ferramentas",
        "sub": "(vazio)"
      }
    },
    "edges": {
      "a-w": "fatura",
      "w-b": "fatura",
      "w-e": "cópia",
      "m-w": "edita"
    },
    "steps": [
      {
        "title": "Uma fatura atravessa uma rede aberta",
        "text": [
          "Ana manda uma fatura a Ben: pague $500 na conta dela. Ela viaja pelo Wi-Fi do café, onde qualquer um por perto pode ver ou mudar os pacotes.",
          "A criptografia faz algumas <b>promessas</b> separadas. Vamos ver qual ataque cada uma barra."
        ],
        "metrics": [
          {
            "label": "Fatura",
            "value": "$500"
          }
        ],
        "flows": [
          "$500",
          "$500"
        ]
      },
      {
        "title": "Eve lê tudo",
        "text": [
          "Eve só escuta. Ela copia a fatura e agora sabe a conta bancária de Ana e quem são os clientes dela.",
          "A promessa quebrada é a <b>confidencialidade</b>: só Ana e Ben deveriam conseguir ler."
        ],
        "metrics": [
          {
            "label": "Confidencialidade",
            "value": "quebrada"
          }
        ],
        "flows": [
          "$500",
          "cópia"
        ],
        "callout": "Pague $500 ao IBAN DE89 3704…"
      },
      {
        "title": "Mallory muda o valor",
        "text": [
          "Mallory é pior: ela fica no meio e reescreve $500 como $5.000, com o número da conta dela.",
          "Ben não percebe. A promessa quebrada é a <b>integridade</b>: a mensagem chega exatamente como foi enviada."
        ],
        "metrics": [
          {
            "label": "Integridade",
            "value": "quebrada"
          },
          {
            "label": "Ben paga",
            "value": "$5.000"
          }
        ],
        "flows": [
          "$500",
          "edita",
          "$5.000"
        ]
      },
      {
        "title": "O cadeado: criptografia",
        "text": [
          "Ana e Ben compartilham uma chave secreta. Ana embaralha a fatura com ela: <b>criptografia</b>. Agora Eve só copia ruído.",
          "Cuidado: um cadeado esconde o conteúdo, mas sozinho não prova que ninguém mexeu nele."
        ],
        "subs": {
          "ana": "cifra com a chave",
          "eve": "só vê ruído",
          "tools": "cadeado: sigilo"
        },
        "metrics": [
          {
            "label": "Confidencialidade",
            "value": "mantida"
          }
        ],
        "flows": [
          "9f3a…",
          "9f3a…"
        ],
        "callout": "9f3a 1c77 e0b2 … (ruído)"
      },
      {
        "title": "A impressão digital: um hash",
        "text": [
          "Ana anexa um <b>hash</b> da fatura, uma impressão digital curta. Qualquer mudança na fatura muda o hash.",
          "Mas qualquer um calcula um hash. Mallory edita o valor, calcula uma impressão digital nova, e a checagem de Ben ainda passa."
        ],
        "subs": {
          "tools": "cadeado: sigilo · hash: mudanças"
        },
        "metrics": [
          {
            "label": "Mudança acidental",
            "value": "detectada"
          },
          {
            "label": "Mallory",
            "value": "não barrada"
          }
        ],
        "flows": [
          "$5.000 + hash novo",
          "checagem passa"
        ]
      },
      {
        "title": "O selo: um MAC ou assinatura",
        "text": [
          "Um selo é uma impressão digital que só quem tem a chave consegue fazer. Um <b>MAC</b> mistura a chave compartilhada na tag; uma assinatura digital usa a chave privada de Ana.",
          "Mallory não consegue recalcular o selo para $5.000, então Ben rejeita a edição."
        ],
        "takeaway": "Só um selo com chave barra um atacante que pode editar e recalcular.",
        "subs": {
          "ben": "rejeita selo ruim",
          "mal": "edições rejeitadas",
          "tools": "cadeado: sigilo · hash: mudanças · selo: remetente"
        },
        "metrics": [
          {
            "label": "Integridade",
            "value": "mantida"
          },
          {
            "label": "Autenticidade",
            "value": "mantida"
          }
        ],
        "flows": [
          "$5.000, selo antigo",
          "selo falha"
        ]
      },
      {
        "title": "Cada ferramenta cumpre uma promessa",
        "text": [
          "Sistemas reais como o HTTPS combinam as três: cifram para ter sigilo e selam para ter integridade e origem.",
          "Ao escolher uma ferramenta, pergunte primeiro <b>qual promessa</b> você precisa. A maioria dos bugs de criptografia vem de usar um cadeado onde era preciso um selo, ou o contrário."
        ],
        "takeaway": "O cadeado esconde, a impressão digital detecta mudanças, o selo prova quem enviou.",
        "subs": {
          "ben": "paga $500"
        },
        "metrics": [
          {
            "label": "Sigilo",
            "value": "cadeado"
          },
          {
            "label": "Integridade",
            "value": "selo"
          },
          {
            "label": "Origem",
            "value": "selo"
          }
        ],
        "flows": [
          "cifrado + selado",
          "$500"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma empresa cifra os backups, mas nunca adiciona um MAC ou assinatura. Qual ataque NÃO é evitado?",
        "options": [
          "Alguém ler os arquivos de backup",
          "Alguém modificar os arquivos de backup sem ninguém notar",
          "Alguém adivinhar o conteúdo dos arquivos pelo texto cifrado"
        ],
        "why": "Criptografia dá sigilo. Detectar mudanças exige proteção de integridade: um MAC, uma assinatura ou uma cifra autenticada."
      },
      {
        "q": "Uma página de download mostra um hash SHA-256 ao lado do arquivo, ambos servidos pelo mesmo servidor invadido. O que o hash prova?",
        "options": [
          "Que o arquivo é o original",
          "Nada útil: o atacante pode trocar os dois",
          "Que o servidor é autêntico"
        ],
        "why": "Um hash não tem chave, então quem consegue mudar o arquivo também consegue publicar um hash que bate. Provar a origem exige um selo: um MAC ou uma assinatura."
      }
    ]
  },
  "kerckhoffs": {
    "title": "Chave secreta, design público",
    "summary": "Um atacante tem a especificação completa do AES e o texto cifrado; só falta a chave de 128 bits, e testar todas as chaves levaria cerca de 10¹⁹ anos.",
    "nodes": {
      "design": {
        "label": "Design do AES",
        "sub": "publicado, revisado",
        "tag": "público"
      },
      "key": {
        "label": "Chave secreta",
        "sub": "128 bits aleatórios",
        "tag": "secreto"
      },
      "enc": {
        "label": "Cifrar",
        "sub": "AES-128",
        "tag": "cifra"
      },
      "ct": {
        "label": "Texto cifrado",
        "sub": "enviado às claras"
      },
      "atk": {
        "label": "Atacante",
        "sub": "sabe AES, não a chave",
        "tag": "atacante"
      },
      "rig": {
        "label": "Máquina de quebra",
        "sub": "10¹² chaves / segundo",
        "tag": "atacante"
      }
    },
    "edges": {
      "d-e": "algoritmo",
      "k-e": "chave",
      "e-c": "texto cifrado",
      "d-a": "lê a spec",
      "r-c": "testa chave"
    },
    "steps": [
      {
        "title": "Duas entradas: o design e a chave",
        "text": [
          "Uma cifra como o AES tem duas partes: o algoritmo, que é público, e uma chave, que só você sabe.",
          "<b>Princípio de Kerckhoffs</b>: um sistema deve continuar seguro mesmo se tudo, menos a chave, for público."
        ],
        "metrics": [
          {
            "label": "Público",
            "value": "algoritmo"
          },
          {
            "label": "Secreto",
            "value": "só a chave"
          }
        ],
        "flows": [
          "AES",
          "chave",
          "9f3a…"
        ]
      },
      {
        "title": "Suponha que o atacante conhece o design",
        "text": [
          "O atacante lê a spec do AES, baixa código open source e captura o texto cifrado. Tudo bem.",
          "Esconder o algoritmo em vez disso, a <b>segurança por obscuridade</b>, falha assim que alguém faz engenharia reversa, e um design secreto nunca passa por revisão pública."
        ],
        "flows": [
          "spec"
        ],
        "callout": "Tenho a spec, o código e o texto cifrado. Sem chave."
      },
      {
        "title": "Só resta: adivinhar a chave",
        "text": [
          "Sem uma falha no AES, o único ataque é a <b>força bruta</b>: testar chaves uma por uma até o texto cifrado virar algo legível.",
          "Esta máquina testa um trilhão (10¹²) de chaves por segundo."
        ],
        "metrics": [
          {
            "label": "Chaves possíveis",
            "value": "2¹²⁸ ≈ 3,4×10³⁸"
          },
          {
            "label": "Velocidade",
            "value": "10¹² / s"
          }
        ],
        "flows": [
          "chave nº 1",
          "chave nº 2",
          "chave nº 3"
        ]
      },
      {
        "title": "10¹⁹ anos",
        "text": [
          "3,4×10³⁸ chaves a 10¹² por segundo dão cerca de 3,4×10²⁶ segundos: uns <b>10¹⁹ anos</b> para testar todas.",
          "O universo tem cerca de 1,4×10¹⁰ anos. Um bilhão dessas máquinas ainda precisaria de dez bilhões de anos."
        ],
        "takeaway": "Uma chave de 128 bits não cai por força bruta. Atacantes procuram outras fraquezas.",
        "metrics": [
          {
            "label": "Tempo p/ testar tudo",
            "value": "≈ 10¹⁹ anos"
          },
          {
            "label": "Idade do universo",
            "value": "1,4×10¹⁰ anos"
          }
        ],
        "flows": [
          "ainda tentando"
        ]
      },
      {
        "title": "Uma chave de 40 bits cai em um segundo",
        "text": [
          "Nos anos 1990, regras de exportação dos EUA limitaram alguns produtos a chaves de 40 bits, a chamada criptografia <b>export-grade</b>.",
          "2⁴⁰ são cerca de 1,1×10¹² chaves: esta mesma máquina testa todas em cerca de um segundo."
        ],
        "subs": {
          "key": "40 bits (export grade)"
        },
        "metrics": [
          {
            "label": "Chaves possíveis",
            "value": "2⁴⁰ ≈ 1,1×10¹²"
          },
          {
            "label": "Tempo p/ testar tudo",
            "value": "≈ 1 segundo"
          }
        ],
        "flows": [
          "achou"
        ]
      },
      {
        "title": "Cada bit dobra o trabalho",
        "text": [
          "Ir de 40 para 128 bits não deixa o ataque 3 vezes mais difícil: deixa 2⁸⁸ vezes mais difícil, porque cada bit extra <b>dobra</b> as chaves.",
          "Então mantenha o design público, a chave secreta e a chave longa."
        ],
        "takeaway": "Algoritmo público, chave secreta, chave longa.",
        "subs": {
          "key": "128 bits aleatórios"
        },
        "metrics": [
          {
            "label": "40 → 128 bits",
            "value": "2⁸⁸ × mais trabalho"
          }
        ],
        "flows": [
          "chave de 128 bits",
          "9f3a…"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O DES usa chaves de 56 bits. A 10¹² chaves por segundo, quanto tempo leva, mais ou menos, para testar todas?",
        "options": [
          "Cerca de 20 horas",
          "Cerca de 2.000 anos",
          "Cerca de 10¹⁹ anos",
          "Cerca de um segundo"
        ],
        "why": "2⁵⁶ ≈ 7,2×10¹⁶ chaves ÷ 10¹² por segundo ≈ 72.000 segundos, cerca de 20 horas. Por isso o DES foi aposentado."
      },
      {
        "q": "Um fornecedor diz: \"Nossa cifra é proprietária e secreta, então é mais segura que o AES.\" Qual é a melhor resposta?",
        "options": [
          "Concordo: atacantes não atacam o que não veem",
          "Um design secreto acaba vazando e nunca foi revisado publicamente; só a chave deve ser secreta",
          "Só se a chave for maior que 128 bits"
        ],
        "why": "Princípio de Kerckhoffs: suponha que o atacante conhece o algoritmo. Cifras públicas e bem estudadas são confiáveis justamente porque muitos especialistas falharam em quebrá-las."
      }
    ]
  }
});
