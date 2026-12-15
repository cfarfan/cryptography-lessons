// Português (Brasil): lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hash-fingerprint": {
    "title": "Um hash é uma impressão digital",
    "summary": "Você baixa uma ISO Linux de 4 GB e confere com o SHA-256 publicado: 32 bytes que mudam por completo se um único bit do arquivo mudar.",
    "nodes": {
      "iso": {
        "label": "linux.iso",
        "sub": "download de 4 GB"
      },
      "bad": {
        "label": "Cópia corrompida",
        "sub": "um bit invertido"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "função de hash",
        "tag": "hash"
      },
      "dig": {
        "label": "Seu digest",
        "sub": "32 bytes"
      },
      "pub": {
        "label": "Hash publicado",
        "sub": "página, via HTTPS"
      }
    },
    "edges": {
      "i-s": "lê 4 GB",
      "s-d": "digest",
      "p-d": "compara",
      "b-s": "lê 4 GB",
      "d-i": "inverter?"
    },
    "steps": [
      {
        "title": "Este arquivo de 4 GB é o verdadeiro?",
        "text": [
          "Você baixa um instalador Linux de 4 GB de um mirror. Alguns bits podem estar danificados, ou o mirror pode servir um arquivo adulterado.",
          "Uma <b>função de hash</b> como o SHA-256 lê cada byte e gera um digest curto: uma impressão digital do arquivo."
        ],
        "metrics": [
          {
            "label": "Entrada",
            "value": "4 GB"
          },
          {
            "label": "Digest",
            "value": "32 bytes"
          }
        ],
        "flows": [
          "4 GB",
          "e3b7…41fa"
        ]
      },
      {
        "title": "Mesma entrada, mesmo digest, tamanho fixo",
        "text": [
          "Calcule o hash do mesmo arquivo de novo e você recebe exatamente os mesmos 64 caracteres hex. O hash é <b>determinístico</b>.",
          "Um arquivo de 1 byte e um de 4 GB dão, ambos, 256 bits. O tamanho do digest nunca depende da entrada."
        ],
        "subs": {
          "dig": "256 bits · e3b7…41fa"
        },
        "flows": [
          "mesmos 4 GB",
          "e3b7…41fa"
        ],
        "callout": "Vez 1: e3b7…41fa · Vez 2: e3b7…41fa"
      },
      {
        "title": "Compare com o hash publicado",
        "text": [
          "O projeto publica o SHA-256 de cada release no próprio site. Você compara o seu digest com ele.",
          "Os 64 caracteres batem, então seu arquivo é a release bit a bit. Essa checagem é a verificação de <b>integridade</b>."
        ],
        "takeaway": "Digests iguais significam, na prática, arquivos iguais.",
        "metrics": [
          {
            "label": "Bate",
            "value": "64 / 64 hex"
          }
        ],
        "flows": [
          "e3b7…41fa"
        ]
      },
      {
        "title": "Inverta um bit, mude metade do digest",
        "text": [
          "Agora calcule o hash de uma cópia com um bit invertido em 32 bilhões. O novo digest parece não ter nada a ver.",
          "Cerca de metade dos 256 bits de saída muda. Esse é o <b>efeito avalanche</b>: não existe digest \"quase igual\"."
        ],
        "subs": {
          "dig": "256 bits · 07c2…b19e"
        },
        "metrics": [
          {
            "label": "Bits de entrada mudados",
            "value": "1 de 3,2×10¹⁰"
          },
          {
            "label": "Bits do digest mudados",
            "value": "≈ 128 de 256"
          }
        ],
        "flows": [
          "1 bit errado",
          "07c2…b19e"
        ]
      },
      {
        "title": "Não dá para rodar ao contrário",
        "text": [
          "Alguém conseguiria reconstruir o arquivo de 4 GB a partir do digest de 32 bytes? Não: um hash é de mão única.",
          "Achar qualquer entrada para um digest dado exige cerca de 2²⁵⁶ tentativas. Isso é a <b>resistência a preimagem</b>."
        ],
        "takeaway": "Um hash: mesma entrada, mesmo digest de tamanho fixo; mudança mínima, digest totalmente novo; sem volta.",
        "subs": {
          "dig": "256 bits · e3b7…41fa"
        },
        "metrics": [
          {
            "label": "Inverter um digest",
            "value": "≈ 2²⁵⁶ tentativas"
          }
        ],
        "flows": [
          "inverter?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Você calcula o SHA-256 de um arquivo de 10 bytes e de um de 10 GB. Qual o tamanho dos dois digests?",
        "options": [
          "10 bytes e cerca de 10 GB",
          "Ambos 32 bytes (256 bits)",
          "Ambos 64 bytes",
          "Depende do conteúdo"
        ],
        "why": "Uma função de hash sempre produz uma saída de tamanho fixo. O SHA-256 dá 256 bits, mostrados como 64 caracteres hex."
      },
      {
        "q": "Dois downloads têm digests que diferem só no último caractere hex. O que isso diz?",
        "options": [
          "Os arquivos são quase idênticos",
          "Os arquivos são diferentes; os digests não dizem mais nada",
          "Só o último byte do arquivo é diferente"
        ],
        "why": "Por causa do efeito avalanche, digests parecidos não significam arquivos parecidos. Qualquer diferença no digest só quer dizer que as entradas são diferentes."
      }
    ]
  },
  "hash-collisions": {
    "title": "Colisões e o limite do aniversário",
    "summary": "Numa sala com 23 pessoas, um aniversário em comum é cara ou coroa. A mesma conta faz um hash de n bits resistir a colisões só por cerca de 2^(n/2) tentativas.",
    "nodes": {
      "room": {
        "label": "Festa de 23",
        "sub": "365 aniversários possíveis"
      },
      "pairs": {
        "label": "Pares",
        "sub": "23 × 22 / 2 = 253"
      },
      "match": {
        "label": "Aniversário comum",
        "sub": "chance: ?"
      },
      "hash": {
        "label": "Hash de n bits",
        "sub": "2ⁿ digests possíveis",
        "tag": "hash"
      },
      "atk": {
        "label": "Caça a colisões",
        "sub": "hash de entradas aleatórias",
        "tag": "atacante"
      },
      "real": {
        "label": "Hashes reais",
        "sub": "MD5 · 128 bits"
      }
    },
    "edges": {
      "r-p": "compara tudo",
      "p-m": "algum igual?",
      "r-m": "palpite"
    },
    "steps": [
      {
        "title": "23 pessoas, 365 aniversários",
        "text": [
          "Numa festa com 23 pessoas, qual a chance de dois convidados fazerem aniversário no mesmo dia? A maioria chuta uns 6%, já que 23 é pouco perto de 365.",
          "A resposta real surpreende, e é a chave do <b>paradoxo do aniversário</b>."
        ],
        "metrics": [
          {
            "label": "Convidados",
            "value": "23"
          },
          {
            "label": "Dias",
            "value": "365"
          }
        ],
        "flows": [
          "6%?"
        ]
      },
      {
        "title": "O que conta são pares, não pessoas",
        "text": [
          "Quaisquer dois convidados podem coincidir, e 23 convidados formam 253 <b>pares</b>. Cada par tem 1 chance em 365.",
          "Com tantas chances, a probabilidade de pelo menos uma coincidência chega a 50,7%. Em geral, coincidências aparecem depois de uns √365 ≈ 19 pessoas."
        ],
        "subs": {
          "match": "chance: 50,7%"
        },
        "metrics": [
          {
            "label": "Pares",
            "value": "253"
          },
          {
            "label": "P(coincidir)",
            "value": "50,7%"
          }
        ],
        "flows": [
          "253 pares",
          "bateu!"
        ]
      },
      {
        "title": "Hashes também fazem aniversário",
        "text": [
          "Uma <b>colisão</b> são duas entradas diferentes com o mesmo digest. Um atacante calcula hashes de entradas aleatórias e espera duas quaisquer baterem.",
          "Para um hash de n bits, isso leva cerca de 2<sup>n/2</sup> tentativas, a raiz quadrada de 2ⁿ, igual ao √365 dos aniversários."
        ],
        "takeaway": "Um hash de n bits dá só uns n/2 bits de resistência a colisões.",
        "metrics": [
          {
            "label": "Acertar um digest dado",
            "value": "≈ 2ⁿ"
          },
          {
            "label": "Achar um par qualquer",
            "value": "≈ 2^(n/2)"
          }
        ],
        "flows": [
          "digest"
        ]
      },
      {
        "title": "MD5: 128 bits, quebrado",
        "text": [
          "O MD5 tem digests de 128 bits, então mesmo um design perfeito daria só 2⁶⁴ de resistência a colisões.",
          "Pior: pesquisadores acharam atalhos em 2004. Hoje um notebook acha colisões de MD5 em segundos. O MD5 está <b>quebrado</b> para qualquer uso de segurança."
        ],
        "metrics": [
          {
            "label": "Limite do MD5",
            "value": "2⁶⁴"
          },
          {
            "label": "Ataque real",
            "value": "segundos"
          }
        ],
        "flows": [
          "segundos"
        ]
      },
      {
        "title": "SHA-1: 160 bits, caiu no SHAttered",
        "text": [
          "O SHA-1 tem digests de 160 bits: um limite de 2⁸⁰. Em 2017 o ataque <b>SHAttered</b> montou dois PDFs diferentes com o mesmo SHA-1.",
          "Custou cerca de 2⁶³ cálculos de SHA-1, enorme mas viável para hardware na escala do Google. Os navegadores já estavam abandonando certificados SHA-1."
        ],
        "subs": {
          "real": "SHA-1 · 160 bits"
        },
        "metrics": [
          {
            "label": "Limite do SHA-1",
            "value": "2⁸⁰"
          },
          {
            "label": "SHAttered (2017)",
            "value": "≈ 2⁶³"
          }
        ],
        "flows": [
          "≈ 2⁶³ de trabalho"
        ]
      },
      {
        "title": "SHA-256: 2¹²⁸ e de pé",
        "text": [
          "O SHA-256 tem digests de 256 bits, então uma colisão exige cerca de 2¹²⁸ tentativas, o mesmo que a força bruta numa chave de 128 bits.",
          "Não se conhece atalho. Use <b>SHA-256</b>, SHA-3 ou BLAKE2 sempre que colisões importam: certificados, assinaturas, IDs de arquivo."
        ],
        "takeaway": "Quer 128 bits de segurança contra colisões? Você precisa de um hash de 256 bits.",
        "subs": {
          "hash": "256 bits · 2²⁵⁶ digests",
          "real": "SHA-256 · 256 bits"
        },
        "metrics": [
          {
            "label": "Limite do SHA-256",
            "value": "2¹²⁸"
          },
          {
            "label": "Ataque conhecido",
            "value": "nenhum"
          }
        ],
        "flows": [
          "digest",
          "2¹²⁸ necessárias"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um sistema usa um hash de 64 bits como ID único de arquivos enviados. Mais ou menos quantos arquivos até uma colisão ficar provável?",
        "options": [
          "Cerca de 2⁶⁴ arquivos",
          "Cerca de 2³² arquivos, uns 4 bilhões",
          "Cerca de 64 arquivos",
          "Nunca: 64 bits é bastante"
        ],
        "why": "Pelo limite do aniversário, colisões ficam prováveis depois de cerca de 2^(n/2) itens: 2³² para um hash de 64 bits."
      },
      {
        "q": "Por que MD5 e SHA-1 são considerados quebrados, e o SHA-256 não?",
        "options": [
          "São mais lentos de calcular",
          "Existem ataques de colisão práticos contra eles; contra o SHA-256 não se conhece nenhum",
          "Os digests deles podem ser invertidos até a entrada original"
        ],
        "why": "Pesquisadores criaram entradas reais que colidem no MD5 (2004) e no SHA-1 (SHAttered, 2017). O SHA-256 não tem atalho conhecido abaixo do seu limite do aniversário de 2¹²⁸."
      }
    ]
  },
  "proof-of-work": {
    "title": "Proof of work",
    "summary": "Um minerador precisa achar um nonce cujo digest SHA-256 comece com 0000: cerca de 65.536 tentativas em média, enquanto qualquer um confere a resposta com um hash.",
    "nodes": {
      "blk": {
        "label": "Dados do bloco",
        "sub": "transações + nonce 0"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "um hash por tentativa",
        "tag": "hash"
      },
      "chk": {
        "label": "Começa 0000?",
        "sub": "o alvo",
        "tag": "checagem"
      },
      "ver": {
        "label": "Qualquer nó",
        "sub": "confere a resposta"
      }
    },
    "edges": {
      "b-s": "dados + nonce",
      "s-c": "digest",
      "c-b": "não: nonce + 1"
    },
    "steps": [
      {
        "title": "Um quebra-cabeça que só a força bruta resolve",
        "text": [
          "Um minerador quer publicar um bloco. A regra: o SHA-256 do bloco, incluindo um contador chamado <b>nonce</b>, precisa começar com quatro zeros hex.",
          "Com nonce 0 o digest começa com 8c1f. Não serve."
        ],
        "metrics": [
          {
            "label": "Alvo",
            "value": "0000…"
          },
          {
            "label": "Tentativas",
            "value": "1"
          }
        ],
        "flows": [
          "nonce 0",
          "8c1f…"
        ]
      },
      {
        "title": "Tente, falhe, some um, repita",
        "text": [
          "Hashes são imprevisíveis, então <b>não há atalho</b>: o minerador incrementa o nonce e calcula o hash de novo.",
          "Cada dígito hex é 0 com chance de 1 em 16, então quatro zeros saem uma vez a cada 16⁴ tentativas."
        ],
        "subs": {
          "blk": "transações + nonce 1, 2, 3…"
        },
        "metrics": [
          {
            "label": "Chance por tentativa",
            "value": "1 / 65.536"
          },
          {
            "label": "Tentativas",
            "value": "3"
          }
        ],
        "flows": [
          "nonce 1",
          "3a07…",
          "nonce + 1"
        ]
      },
      {
        "title": "Umas 65.536 tentativas depois",
        "text": [
          "Em média leva 16⁴ = 65.536 tentativas. Nesta rodada de brinquedo, o nonce 71.284 dá um digest que começa com 0000a91c.",
          "Esse nonce é a <b>proof of work</b> (prova de trabalho): evidência de que alguém gastou computação de verdade."
        ],
        "subs": {
          "blk": "transações + nonce 71.284"
        },
        "metrics": [
          {
            "label": "Média de tentativas",
            "value": "65.536"
          },
          {
            "label": "Esta rodada",
            "value": "71.285"
          }
        ],
        "flows": [
          "nonce 71.284",
          "0000a91c…"
        ],
        "callout": "0000a91c… achado (rodada de brinquedo)"
      },
      {
        "title": "Um zero a mais: 16× o trabalho",
        "text": [
          "Suba o alvo para cinco zeros e a média vira 16⁵ ≈ 1 milhão de tentativas; seis zeros, cerca de 16,8 milhões.",
          "Esse botão é a <b>dificuldade</b>. O Bitcoin a ajusta para que a rede inteira precise de cerca de 10 minutos por bloco."
        ],
        "subs": {
          "chk": "alvo: 5 zeros"
        },
        "labels": {
          "c-b": "não: continua"
        },
        "metrics": [
          {
            "label": "4 zeros",
            "value": "65.536"
          },
          {
            "label": "5 zeros",
            "value": "1.048.576"
          },
          {
            "label": "6 zeros",
            "value": "16,8 mi"
          }
        ],
        "flows": [
          "0000f3…",
          "não basta"
        ]
      },
      {
        "title": "Conferir custa um hash",
        "text": [
          "Qualquer um pode verificar o trabalho: calcula o hash do bloco com o nonce publicado uma vez e olha os primeiros dígitos.",
          "Difícil de achar, trivial de conferir: essa <b>assimetria</b> é o que torna a proof of work útil contra spam e em blockchains."
        ],
        "takeaway": "Proof of work: cara de achar, um hash para verificar; cada zero hex extra é 16× mais trabalho.",
        "subs": {
          "chk": "alvo: 4 zeros",
          "ver": "1 hash: válido"
        },
        "metrics": [
          {
            "label": "Minerador",
            "value": "≈ 65.536 hashes"
          },
          {
            "label": "Verificador",
            "value": "1 hash"
          }
        ],
        "flows": [
          "nonce 71.284"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um quebra-cabeça exige um digest que comece com 3 zeros hex. Quantas tentativas leva, em média, mais ou menos?",
        "options": [
          "3",
          "48",
          "4.096",
          "65.536"
        ],
        "why": "Cada dígito hex é 0 com probabilidade 1/16, então três zeros levam cerca de 16³ = 4.096 tentativas."
      },
      {
        "q": "Por que um verificador consegue conferir uma proof of work tão barato?",
        "options": [
          "Ele reaproveita a GPU do minerador",
          "Ele só calcula o hash do bloco uma vez com o nonce dado",
          "Ele confia na assinatura do minerador",
          "Ele confere uma amostra aleatória das tentativas"
        ],
        "why": "Achar o nonce exige muitas tentativas, mas conferir exige um hash do bloco com esse nonce."
      }
    ]
  }
});
