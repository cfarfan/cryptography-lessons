// Português (Brasil): lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "aes-blocks": {
    "title": "O AES cifra blocos de 16 bytes",
    "summary": "Um relatório de 1 MB vira 65.536 blocos de 16 bytes; o AES transforma cada um em outro bloco de 16 bytes sob a chave, em 10, 12 ou 14 rodadas.",
    "nodes": {
      "file": {
        "label": "Relatorio.pdf",
        "sub": "1 MB = 1.048.576 bytes"
      },
      "p1": {
        "label": "P1",
        "tag": "16 bytes"
      },
      "p2": {
        "label": "P2"
      },
      "p3": {
        "label": "P3"
      },
      "pd": {
        "label": "…"
      },
      "pn": {
        "label": "P65.536"
      },
      "key": {
        "label": "Chave",
        "sub": "128 bits"
      },
      "aes": {
        "label": "AES",
        "sub": "16 bytes entram, 16 saem",
        "tag": "cifra de bloco"
      },
      "rounds": {
        "label": "Uma rodada do AES",
        "sub": "SubBytes → ShiftRows → MixColumns → AddRoundKey"
      },
      "c1": {
        "label": "C1"
      },
      "c2": {
        "label": "C2"
      },
      "c3": {
        "label": "C3"
      },
      "cd": {
        "label": "…"
      },
      "cn": {
        "label": "C65.536"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Um arquivo de 1 MB, uma máquina de 16 bytes",
        "text": [
          "Você precisa cifrar um relatório de 1 MB com AES. O AES nunca vê um arquivo: ele só recebe exatamente 16 bytes (128 bits) por vez.",
          "Esse pedaço fixo é o <b>tamanho de bloco</b>."
        ],
        "metrics": [
          {
            "label": "Arquivo",
            "value": "1.048.576 bytes"
          },
          {
            "label": "Bloco AES",
            "value": "16 bytes"
          }
        ]
      },
      {
        "title": "Corte o arquivo em blocos",
        "text": [
          "Divida o arquivo em <b>blocos</b> de 16 bytes: 1.048.576 ÷ 16 = 65.536 deles.",
          "Um arquivo cujo tamanho não é múltiplo de 16 recebe padding, ou um modo que não precisa dele."
        ],
        "metrics": [
          {
            "label": "Blocos",
            "value": "65.536"
          }
        ],
        "flows": [
          "divide"
        ]
      },
      {
        "title": "Entra um bloco, sai um bloco",
        "text": [
          "O bloco P1 e a chave entram no AES; sai o bloco C1, de novo com exatamente 16 bytes.",
          "Uma <b>cifra de bloco</b> é um embaralhamento com chave de todos os 2<sup>128</sup> blocos possíveis: cada chave escolhe um embaralhamento reversível, então a mesma chave transforma C1 de volta em P1."
        ],
        "takeaway": "Mesmo tamanho na entrada e na saída; só a chave desfaz.",
        "flows": [
          "P1",
          "chave",
          "C1"
        ],
        "callout": "C1 = 3f a9 07 c2 … (16 bytes)"
      },
      {
        "title": "Por dentro: a mesma rodada, repetida",
        "text": [
          "O AES embaralha um bloco em <b>rodadas</b>: substitui bytes, desloca linhas, mistura colunas, soma uma chave de rodada. Uma chave maior ganha mais rodadas.",
          "O bloco continua com 16 bytes em todo tamanho de chave; só mudam a chave e o número de rodadas."
        ],
        "subs": {
          "key": "128, 192 ou 256 bits",
          "aes": "AES-128: 10 rodadas"
        },
        "metrics": [
          {
            "label": "AES-128",
            "value": "10 rodadas"
          },
          {
            "label": "AES-192",
            "value": "12 rodadas"
          },
          {
            "label": "AES-256",
            "value": "14 rodadas"
          }
        ],
        "flows": [
          "chaves de rodada"
        ]
      },
      {
        "title": "Agora faça isso 65.536 vezes",
        "text": [
          "Cada bloco passa pelo mesmo AES com a mesma chave. Com instruções AES na CPU, o megabyte inteiro leva cerca de um milissegundo ou menos.",
          "Como os blocos se ligam é tarefa de um <b>modo de operação</b>: as próximas aulas."
        ],
        "takeaway": "O AES é uma máquina de 16 bytes; um modo a transforma numa cifra de arquivos.",
        "metrics": [
          {
            "label": "Chamadas ao AES",
            "value": "65.536"
          },
          {
            "label": "Saída",
            "value": "1.048.576 bytes"
          }
        ],
        "flows": [
          "P2",
          "P3",
          "P65.536",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Você troca AES-128 por AES-256. O que muda?",
        "options": [
          "O bloco cresce para 32 bytes",
          "A chave cresce para 256 bits e as rodadas vão de 10 para 14",
          "O texto cifrado fica duas vezes maior",
          "Nada: os nomes são marketing"
        ],
        "why": "O AES sempre usa blocos de 16 bytes. O número no nome é o tamanho da chave, que também define o número de rodadas: 10, 12 ou 14."
      },
      {
        "q": "Quantos blocos AES de 16 bytes tem uma mensagem de 64 KB (65.536 bytes)?",
        "options": [
          "4.096",
          "65.536",
          "1.024",
          "16"
        ],
        "why": "Divida o tamanho pelo tamanho do bloco: 65.536 ÷ 16 = 4.096 blocos."
      }
    ]
  },
  "ecb-leaks": {
    "title": "O ECB vaza padrões",
    "summary": "Um pequeno ícone sorridente cifrado bloco a bloco no modo ECB ainda mostra o sorriso; o CTR o transforma em ruído.",
    "nodes": {
      "l00": {
        "label": "00"
      },
      "e00": {
        "label": "c4"
      },
      "t00": {
        "label": "9b"
      },
      "l01": {
        "label": "FF"
      },
      "e01": {
        "label": "7e"
      },
      "t01": {
        "label": "41"
      },
      "l02": {
        "label": "00"
      },
      "e02": {
        "label": "c4"
      },
      "t02": {
        "label": "e7"
      },
      "l03": {
        "label": "FF"
      },
      "e03": {
        "label": "7e"
      },
      "t03": {
        "label": "0d"
      },
      "l04": {
        "label": "00"
      },
      "e04": {
        "label": "c4"
      },
      "t04": {
        "label": "5a"
      },
      "l10": {
        "label": "00"
      },
      "e10": {
        "label": "c4"
      },
      "t10": {
        "label": "c3"
      },
      "l11": {
        "label": "FF"
      },
      "e11": {
        "label": "7e"
      },
      "t11": {
        "label": "28"
      },
      "l12": {
        "label": "00"
      },
      "e12": {
        "label": "c4"
      },
      "t12": {
        "label": "f6"
      },
      "l13": {
        "label": "FF"
      },
      "e13": {
        "label": "7e"
      },
      "t13": {
        "label": "73"
      },
      "l14": {
        "label": "00"
      },
      "e14": {
        "label": "c4"
      },
      "t14": {
        "label": "b0"
      },
      "l20": {
        "label": "00"
      },
      "e20": {
        "label": "c4"
      },
      "t20": {
        "label": "1e"
      },
      "l21": {
        "label": "00"
      },
      "e21": {
        "label": "c4"
      },
      "t21": {
        "label": "8c"
      },
      "l22": {
        "label": "00"
      },
      "e22": {
        "label": "c4"
      },
      "t22": {
        "label": "64"
      },
      "l23": {
        "label": "00"
      },
      "e23": {
        "label": "c4"
      },
      "t23": {
        "label": "d9"
      },
      "l24": {
        "label": "00"
      },
      "e24": {
        "label": "c4"
      },
      "t24": {
        "label": "37"
      },
      "l30": {
        "label": "FF"
      },
      "e30": {
        "label": "7e"
      },
      "t30": {
        "label": "a2"
      },
      "l31": {
        "label": "00"
      },
      "e31": {
        "label": "c4"
      },
      "t31": {
        "label": "5f"
      },
      "l32": {
        "label": "00"
      },
      "e32": {
        "label": "c4"
      },
      "t32": {
        "label": "06"
      },
      "l33": {
        "label": "00"
      },
      "e33": {
        "label": "c4"
      },
      "t33": {
        "label": "eb"
      },
      "l34": {
        "label": "FF"
      },
      "e34": {
        "label": "7e"
      },
      "t34": {
        "label": "91"
      },
      "l40": {
        "label": "00"
      },
      "e40": {
        "label": "c4"
      },
      "t40": {
        "label": "4c"
      },
      "l41": {
        "label": "FF"
      },
      "e41": {
        "label": "7e"
      },
      "t41": {
        "label": "b8"
      },
      "l42": {
        "label": "FF"
      },
      "e42": {
        "label": "7e"
      },
      "t42": {
        "label": "2d"
      },
      "l43": {
        "label": "FF"
      },
      "e43": {
        "label": "7e"
      },
      "t43": {
        "label": "70"
      },
      "l44": {
        "label": "00"
      },
      "e44": {
        "label": "c4"
      },
      "t44": {
        "label": "f3"
      },
      "enc": {
        "label": "AES",
        "sub": "modo ECB"
      }
    },
    "edges": {},
    "groups": {
      "gl": "Texto claro: 25 blocos",
      "ge": "Cifrado com ECB",
      "gt": "Cifrado com CTR"
    },
    "steps": [
      {
        "title": "Um ícone feito de blocos",
        "text": [
          "Aqui está um ícone minúsculo de 5×5. Cada célula representa um bloco de 16 bytes: blocos de fundo são todos bytes <code>00</code>, blocos de tinta todos <code>FF</code>.",
          "Então a imagem tem só dois blocos diferentes. Essa <b>repetição</b> é normal em arquivos reais."
        ],
        "metrics": [
          {
            "label": "Blocos",
            "value": "25"
          },
          {
            "label": "Blocos diferentes",
            "value": "2"
          }
        ]
      },
      {
        "title": "ECB: cada bloco por conta própria",
        "text": [
          "O modo mais simples, o <b>ECB</b> (electronic codebook), cifra cada bloco separadamente com a mesma chave.",
          "Todo bloco <code>00</code> vira <code>c4…</code> e todo bloco <code>FF</code> vira <code>7e…</code>. Mesma entrada, mesma saída, sempre."
        ],
        "flows": [
          "00…",
          "c4…"
        ]
      },
      {
        "title": "O sorriso sobrevive à criptografia",
        "text": [
          "Ninguém lê <code>7e…</code> sem a chave. Mas qualquer um vê onde estão os blocos iguais, e o contorno é o <b>vazamento</b>.",
          "O mesmo acontece com registros repetidos num banco de dados ou cabeçalhos fixos num arquivo."
        ],
        "takeaway": "O ECB esconde os bytes, mas não quais blocos são iguais.",
        "metrics": [
          {
            "label": "Blocos cifrados diferentes",
            "value": "2"
          },
          {
            "label": "Sorriso visível",
            "value": "sim"
          }
        ]
      },
      {
        "title": "CTR: cada posição recebe seu próprio valor",
        "text": [
          "No modo <b>CTR</b>, cada bloco é misturado com um valor de contador diferente antes de virar texto cifrado (o CBC encadeia o bloco anterior em vez disso).",
          "Os 16 blocos de fundo iguais agora viram 16 textos cifrados sem relação. O sorriso sumiu."
        ],
        "subs": {
          "enc": "modo CTR"
        },
        "metrics": [
          {
            "label": "Blocos cifrados diferentes",
            "value": "25"
          },
          {
            "label": "Sorriso visível",
            "value": "não"
          }
        ],
        "flows": [
          "00…",
          "1e…"
        ]
      },
      {
        "title": "Regra: nunca use ECB",
        "text": [
          "Bibliotecas ainda oferecem ECB, muitas vezes como padrão quando nenhum modo é informado. Escolha um <b>modo autenticado</b> como o AES-GCM, que é construído sobre o CTR."
        ],
        "takeaway": "Blocos de texto claro iguais não podem gerar blocos cifrados iguais.",
        "metrics": [
          {
            "label": "ECB",
            "value": "evite"
          },
          {
            "label": "GCM",
            "value": "use"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma tabela guarda o país de cada cliente, cifrado com AES-ECB sob uma única chave. O que um atacante com a tabela pode descobrir?",
        "options": [
          "Nada: o AES é seguro",
          "Quais clientes têm o mesmo país, e quantos há por país",
          "A chave de criptografia",
          "Só o número de linhas"
        ],
        "why": "O ECB leva blocos de texto claro iguais a blocos cifrados iguais, então países iguais aparecem como textos cifrados iguais e podem ser contados."
      },
      {
        "q": "Por que o modo CTR esconde o sorriso?",
        "options": [
          "Ele usa uma chave mais longa",
          "Ele comprime a imagem antes",
          "Cada posição de bloco recebe um contador diferente, então blocos iguais são cifrados de forma diferente",
          "Ele pula os blocos de fundo"
        ],
        "why": "O contador torna cada posição única. Blocos de texto claro iguais em posições diferentes não geram mais textos cifrados iguais."
      }
    ]
  },
  "ctr-mode": {
    "title": "Modo CTR: um keystream",
    "summary": "O CTR cifra um contador para gerar um keystream e faz XOR dele com os dados, então um player pode pular para o minuto 40 de um filme cifrado sem tocar nos primeiros 40 minutos.",
    "nodes": {
      "ctr": {
        "label": "Bloco contador",
        "sub": "nonce ‖ 0"
      },
      "aes": {
        "label": "AES",
        "sub": "mesma chave"
      },
      "ks": {
        "label": "Keystream",
        "sub": "bloco 0 · 16 bytes"
      },
      "pt": {
        "label": "Dados do filme",
        "sub": "texto claro, bloco 0"
      },
      "xor": {
        "label": "XOR",
        "sub": "bit a bit"
      },
      "ct": {
        "label": "Texto cifrado",
        "sub": "bloco 0"
      },
      "player": {
        "label": "Player de vídeo",
        "sub": "pula para 40:00"
      }
    },
    "edges": {
      "pl-c": "pula"
    },
    "steps": [
      {
        "title": "Cifre um contador, não o filme",
        "text": [
          "Um serviço de streaming guarda um filme de 90 minutos, 1,35 GB, cifrado com AES. No <b>modo CTR</b> o AES nunca vê o filme.",
          "Em vez disso, ele cifra um bloco contador: um nonce único para este filme, seguido de um número de bloco que começa em 0."
        ],
        "metrics": [
          {
            "label": "Filme",
            "value": "90 min · 1,35 GB"
          }
        ],
        "flows": [
          "nonce ‖ 0"
        ]
      },
      {
        "title": "A saída é um keystream",
        "text": [
          "O AES transforma o bloco contador em 16 bytes com cara de aleatórios. Ninguém sem a chave consegue prevê-los.",
          "Esses bytes são o <b>keystream</b>: um one-time pad feito sob demanda."
        ],
        "flows": [
          "nonce ‖ 0",
          "keystream"
        ],
        "callout": "7f 0c 9e 31 … (16 bytes)"
      },
      {
        "title": "Faça XOR do keystream com os dados",
        "text": [
          "Texto cifrado = bloco do filme <b>XOR</b> keystream. O XOR inverte cada bit dos dados onde o keystream tem 1.",
          "Decifrar é a mesma operação: XOR do texto cifrado com o mesmo keystream e o filme volta."
        ],
        "takeaway": "O CTR transforma uma cifra de bloco numa cifra de fluxo.",
        "flows": [
          "keystream",
          "bytes do filme",
          "texto cifrado"
        ],
        "callout": "dados 0110 ⊕ keystream 1100 = 1010"
      },
      {
        "title": "Os blocos não esperam uns pelos outros",
        "text": [
          "O bloco 1 usa o contador 1, o bloco 2 usa o contador 2, e assim por diante. Nenhum bloco depende de outro, então oito núcleos de CPU geram keystream ao mesmo tempo.",
          "O CTR é <b>paralelo</b>, e os dados não precisam de padding."
        ],
        "subs": {
          "ctr": "nonce ‖ 0, 1, 2, …",
          "ks": "blocos 0, 1, 2, …"
        },
        "metrics": [
          {
            "label": "Blocos do filme",
            "value": "84.375.000"
          },
          {
            "label": "Ordem exigida",
            "value": "nenhuma"
          }
        ],
        "flows": [
          "1, 2, 3…",
          null
        ]
      },
      {
        "title": "Pule direto para o minuto 40",
        "text": [
          "O espectador pula para 40:00. A 15 MB por minuto, isso é o byte 600.000.000, ou seja, o bloco 37.500.000.",
          "O player põe o contador em 37.500.000 e decifra dali. Os primeiros 40 minutos nunca são tocados. O CTR permite <b>acesso direto</b>."
        ],
        "takeaway": "Qualquer bloco pode ser alcançado direto: basta calcular o contador dele. O nonce nunca pode se repetir, como mostra a próxima aula.",
        "subs": {
          "ctr": "nonce ‖ 37.500.000",
          "ks": "bloco 37.500.000",
          "pt": "bloco cifrado 37.500.000",
          "xor": "dá o filme em 40:00"
        },
        "metrics": [
          {
            "label": "Blocos pulados",
            "value": "37.500.000"
          },
          {
            "label": "Decifrado antes",
            "value": "0 bytes"
          }
        ],
        "flows": [
          "40:00",
          "nonce ‖ 37.500.000",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "No modo CTR, o que de fato passa pela cifra de bloco AES?",
        "options": [
          "Os blocos de texto claro",
          "O texto cifrado do bloco anterior",
          "Blocos nonce ‖ contador",
          "A própria chave"
        ],
        "why": "O CTR cifra blocos contadores para gerar keystream; os dados só encontram a saída do AES via XOR."
      },
      {
        "q": "Um log cifrado de 1,6 GB usa CTR. Você precisa dos bytes 800.000.000 a 800.000.015. Qual bloco você decifra?",
        "options": [
          "O bloco 50.000.000, direto",
          "Todos os blocos de 0 até 50.000.000",
          "O bloco 800.000.000",
          "Você precisa decifrar o arquivo inteiro"
        ],
        "why": "800.000.000 ÷ 16 = 50.000.000. Ponha o contador ali e gere um bloco de keystream; o CTR não precisa de nada antes."
      }
    ]
  },
  "nonce-reuse": {
    "title": "Nunca reutilize um nonce",
    "summary": "Um app de chat envia duas mensagens com a mesma chave e o mesmo nonce; o XOR dos textos cifrados cancela o keystream, e adivinhar uma mensagem revela a outra.",
    "nodes": {
      "p1": {
        "label": "Mensagem 1",
        "sub": "\"Oi, Ben!\""
      },
      "ks": {
        "label": "Keystream K",
        "sub": "AES-CTR(chave, nonce 7)"
      },
      "p2": {
        "label": "Mensagem 2",
        "sub": "\"O PIN é 4417\""
      },
      "c1": {
        "label": "Texto cifrado 1",
        "sub": "C1 = P1 ⊕ K"
      },
      "eve": {
        "label": "Eve",
        "sub": "grava o tráfego",
        "tag": "atacante"
      },
      "c2": {
        "label": "Texto cifrado 2",
        "sub": "C2 = P2 ⊕ K"
      },
      "res": {
        "label": "C1 ⊕ C2",
        "sub": "= P1 ⊕ P2 (K se anula)"
      }
    },
    "edges": {
      "p1-c1": "⊕ K",
      "p2-c2": "⊕ K"
    },
    "steps": [
      {
        "title": "A mensagem 1 sai",
        "text": [
          "Um app de chat cifra com AES-CTR. A mensagem 1, \"Oi, Ben!\", passa por XOR com o keystream K gerado a partir da chave e do <b>nonce</b> 7.",
          "Um nonce é um \"número usado uma vez\". Aqui um bug o volta para 7 a cada reinício do app."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7"
          }
        ],
        "flows": [
          "K",
          "P1"
        ]
      },
      {
        "title": "O app reinicia; o mesmo nonce de novo",
        "text": [
          "A mensagem 2, \"O PIN é 4417\", é cifrada com a mesma chave e o nonce 7. Mesmas entradas no AES, então o <b>mesmo keystream</b> K.",
          "Cada texto cifrado sozinho continua ilegível."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7 (de novo)"
          }
        ],
        "flows": [
          "mesmo K",
          "P2"
        ]
      },
      {
        "title": "Eve grava os dois textos cifrados",
        "text": [
          "Eve está na rede e salva C1 e C2. Ela não tem a chave, e cada um parece bytes aleatórios.",
          "Mas ela nota o mesmo nonce nos dois cabeçalhos de pacote: uma <b>reutilização de nonce</b>."
        ],
        "subs": {
          "eve": "tem C1, C2, nonce 7 duas vezes"
        },
        "flows": [
          "C1",
          "C2"
        ]
      },
      {
        "title": "XOR dos dois, e a chave some",
        "text": [
          "Eve faz XOR de C1 com C2. Como K ⊕ K = 0, o keystream se anula por completo.",
          "O que sobra é <b>P1 ⊕ P2</b>: os dois textos claros misturados, sem nenhuma chave envolvida."
        ],
        "takeaway": "Reutilizar um keystream remove a criptografia entre as duas mensagens.",
        "flows": [
          "C1 ⊕ C2"
        ],
        "callout": "(P1⊕K) ⊕ (P2⊕K) = P1 ⊕ P2"
      },
      {
        "title": "Um palpite destrava a outra",
        "text": [
          "A mensagem 1 é a saudação padrão do app, então Eve chuta \"Oi, Ben!\". Faça XOR disso em P1 ⊕ P2 e sai P2: \"O PIN é 4417\".",
          "Isso é um ataque de <b>texto claro conhecido</b>; até palpites parciais revelam as partes correspondentes."
        ],
        "subs": {
          "res": "⊕ \"Oi, Ben!\" = \"O PIN é 4417\""
        },
        "metrics": [
          {
            "label": "Chave recuperada",
            "value": "não"
          },
          {
            "label": "Mensagem 2 lida",
            "value": "sim"
          }
        ]
      },
      {
        "title": "A solução: um nonce novo a cada mensagem",
        "text": [
          "Use um <b>nonce único</b> por mensagem sob uma chave: um contador salvo entre reinícios, ou aleatório. O nonce do AES-GCM tem 96 bits; com nonces aleatórios, pare depois de 2<sup>32</sup> mensagens por chave.",
          "O XChaCha20, uma variante do ChaCha20 (etapa 7), tem nonce de 192 bits, então nonces aleatórios são seguros."
        ],
        "takeaway": "Mesma chave + mesmo nonce = mesmo keystream. Nunca deixe o par se repetir.",
        "subs": {
          "ks": "nonce 7, depois 8, 9, …",
          "c1": "C1 = P1 ⊕ K7",
          "c2": "C2 = P2 ⊕ K8"
        },
        "metrics": [
          {
            "label": "Nonce do GCM",
            "value": "96 bits"
          },
          {
            "label": "Limite c/ nonce aleatório",
            "value": "2³² msgs/chave"
          }
        ],
        "flows": [
          "K7",
          "K8"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Dois arquivos foram cifrados com AES-CTR sob a mesma chave e o mesmo nonce. Você conhece o arquivo A. O que você descobre sobre o arquivo B?",
        "options": [
          "Nada sem a chave",
          "Só o tamanho dele",
          "Todo o B, onde o A o cobrir",
          "A própria chave"
        ],
        "why": "C_A ⊕ C_B = A ⊕ B. Faça XOR com o A conhecido e você obtém B em cada byte onde A existe. A chave continua escondida, mas não é mais necessária."
      },
      {
        "q": "Qual esquema de nonce é seguro para AES-GCM sob uma chave?",
        "options": [
          "Um contador salvo em disco para sobreviver a reinícios",
          "A hora atual em segundos",
          "Sempre 0, já que a chave é secreta",
          "O tamanho da mensagem"
        ],
        "why": "O nonce só precisa ser único por chave. Um contador persistente garante isso; timestamps se repetem dentro de um segundo e constantes se repetem toda vez."
      }
    ]
  }
});
