// Português (Brasil): lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "bit-flipping": {
    "title": "Invertendo bits sem a chave",
    "summary": "Um atacante transforma uma transferência cifrada de $100 em $900 invertendo um bit do texto cifrado AES-CTR; com AES-GCM, a tag pega a fraude.",
    "nodes": {
      "app": {
        "label": "App do banco",
        "sub": "envia amount=$100"
      },
      "mal": {
        "label": "Mallory",
        "sub": "na rede",
        "tag": "atacante"
      },
      "srv": {
        "label": "Servidor do banco",
        "sub": "decifra e paga"
      },
      "note": {
        "label": "Byte 8: \"1\" → \"9\"",
        "sub": "0x31 ⊕ 0x39 = 0x08: inverte um bit"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Uma transferência cifrada",
        "text": [
          "Um app de banco envia <code>amount=$100</code> cifrado com AES-CTR e mais nada. Mallory, na rede, não consegue ler.",
          "A criptografia dá <b>confidencialidade</b>. Ela também impede mudanças?"
        ],
        "metrics": [
          {
            "label": "Transferência",
            "value": "$100"
          },
          {
            "label": "Checagem de integridade",
            "value": "nenhuma"
          }
        ],
        "flows": [
          "texto cifrado"
        ]
      },
      {
        "title": "Ela sabe onde fica o valor",
        "text": [
          "O formato é público: os dígitos começam no byte 8. No CTR, texto claro = texto cifrado ⊕ keystream, então inverter um bit do texto cifrado inverte o mesmo bit do texto claro.",
          "Uma cifra que pode ser editada assim é <b>maleável</b>."
        ],
        "callout": "amount=$100 · o byte 8 é \"1\""
      },
      {
        "title": "Um XOR, sem precisar da chave",
        "text": [
          "Em ASCII, \"1\" é 0x31 e \"9\" é 0x39; eles diferem só no bit 0x08. Mallory faz XOR do byte 8 do texto cifrado com 0x08 e repassa a mensagem.",
          "Isso é um <b>ataque de bit flipping</b>: sem chave, sem decifrar."
        ],
        "flows": [
          "byte 8 ⊕ 0x08"
        ]
      },
      {
        "title": "O servidor paga $900",
        "text": [
          "O servidor decifra e lê <code>amount=$900</code>. Nada parece errado: os bytes decifram sem problema.",
          "Sem uma checagem de <b>integridade</b>, o servidor não distingue uma mensagem editada de uma real."
        ],
        "takeaway": "Só cifrar esconde os dados; não os protege contra mudanças.",
        "subs": {
          "srv": "pagou amount=$900"
        },
        "metrics": [
          {
            "label": "Enviado",
            "value": "$100"
          },
          {
            "label": "Pago",
            "value": "$900"
          }
        ],
        "flows": [
          "byte 8 ⊕ 0x08"
        ]
      },
      {
        "title": "AES-GCM: a tag pega a fraude",
        "text": [
          "Com AES-GCM, o app adiciona uma <b>tag de autenticação</b> de 16 bytes, calculada com a chave sobre o texto cifrado. O bit invertido por Mallory não bate mais com a tag, e ela não consegue fazer uma nova.",
          "O servidor confere a tag primeiro e rejeita a mensagem."
        ],
        "takeaway": "Use criptografia autenticada (AEAD): qualquer bit mudado falha na checagem da tag.",
        "subs": {
          "app": "AES-GCM + tag de 16 bytes",
          "srv": "tag ✗ → rejeitada"
        },
        "metrics": [
          {
            "label": "Pago",
            "value": "$0"
          },
          {
            "label": "Tag",
            "value": "128 bits"
          }
        ],
        "flows": [
          "dados + tag",
          "editado + tag antiga"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um app cifra JSON só com AES-CTR. Um atacante sabe que o campo \"admin\":false fica num offset fixo. O que ele pode fazer?",
        "options": [
          "Nada sem a chave",
          "Inverter bits para mudá-lo para outro valor do mesmo tamanho",
          "Ler o JSON inteiro",
          "Recuperar a chave a partir do offset"
        ],
        "why": "O CTR é maleável: fazer XOR do texto cifrado com (antigo ⊕ novo) muda o texto claro de forma previsível. Por isso \"false\" poderia virar \"true \" (mesmo tamanho) sem a chave."
      },
      {
        "q": "Por que o AES-GCM barra a edição de $100 → $900?",
        "options": [
          "Ele usa um keystream diferente",
          "Ele esconde onde está o valor",
          "O receptor confere uma tag com chave sobre o texto cifrado antes de usá-lo",
          "Ele cifra duas vezes"
        ],
        "why": "A tag depende de cada bit do texto cifrado e da chave. O atacante não consegue calcular uma tag válida para a mensagem editada, então ela é rejeitada."
      }
    ]
  },
  "chacha20-poly1305": {
    "title": "ChaCha20-Poly1305",
    "summary": "Um celular barato sem hardware AES abre uma conexão TLS com ChaCha20-Poly1305: uma cifra de fluxo rápida em software mais um MAC de uso único, num só AEAD.",
    "nodes": {
      "phone": {
        "label": "Celular barato",
        "sub": "sem instruções AES"
      },
      "cha": {
        "label": "ChaCha20",
        "sub": "20 rodadas de soma, rotação, XOR",
        "tag": "cifra de fluxo"
      },
      "poly": {
        "label": "Poly1305",
        "sub": "MAC de uso único",
        "tag": "MAC"
      },
      "srv": {
        "label": "Servidor web",
        "sub": "TLS 1.3"
      }
    },
    "edges": {
      "p-c": "chave, nonce, dados",
      "c-s": "texto cifrado",
      "c-p": "chave de uso único",
      "p-s": "tag de 16 bytes"
    },
    "steps": [
      {
        "title": "Um celular sem hardware AES",
        "text": [
          "A maioria dos chips de notebook e de celulares top tem <b>instruções AES</b>, então o AES-GCM sai quase de graça. Este celular barato não tem.",
          "Em software, o AES é lento, e as versões rápidas baseadas em tabelas podem vazar bits da chave pelo tempo de cache."
        ],
        "metrics": [
          {
            "label": "Hardware AES",
            "value": "não"
          },
          {
            "label": "Precisa de",
            "value": "AEAD rápido e seguro"
          }
        ]
      },
      {
        "title": "O ChaCha20 gera o keystream",
        "text": [
          "O <b>ChaCha20</b> é uma cifra de fluxo. Ele mistura uma chave de 256 bits, um nonce de 96 bits e um contador de bloco com 20 rodadas de soma, rotação e XOR de 32 bits.",
          "Saem blocos de keystream de 64 bytes, que passam por XOR com os dados, como no CTR."
        ],
        "metrics": [
          {
            "label": "Chave",
            "value": "256 bits"
          },
          {
            "label": "Nonce",
            "value": "96 bits"
          }
        ]
      },
      {
        "title": "O Poly1305 marca esta mensagem",
        "text": [
          "O primeiro bloco do ChaCha20 (contador 0) não é usado para dados; ele vira uma chave nova de 32 bytes para o <b>Poly1305</b>.",
          "O Poly1305 é um MAC de uso único: transforma o cabeçalho e o texto cifrado numa tag de 16 bytes. A chave dele nunca é reutilizada, e é isso que o torna seguro."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "128 bits"
          }
        ]
      },
      {
        "title": "Um pacote: criptografia autenticada",
        "text": [
          "O servidor refaz a chave do Poly1305, recalcula a tag e compara. Um bit mudado em qualquer lugar e o registro é descartado antes de decifrar.",
          "Cifra mais MAC, combinados numa ordem fixa e segura, é um <b>AEAD</b>."
        ],
        "takeaway": "ChaCha20-Poly1305 = cifra de fluxo + MAC de uso único, num só AEAD.",
        "subs": {
          "srv": "tag ✓ → decifra"
        }
      },
      {
        "title": "Por que celulares e VPNs gostam dele",
        "text": [
          "Soma, rotação e XOR são rápidas e de tempo constante em qualquer CPU, então não há tabelas nem vazamentos de tempo. Em chips sem hardware AES, ele ganha de longe do AES-GCM em software.",
          "É padrão no <b>TLS 1.3</b>, no WireGuard e no SSH. Mesma regra do GCM: nunca repita um nonce sob uma chave."
        ],
        "takeaway": "Com hardware AES, AES-GCM; sem ele, ChaCha20-Poly1305. Os dois são AEADs.",
        "subs": {
          "phone": "escolhe ChaCha20"
        },
        "metrics": [
          {
            "label": "Chave / nonce / tag",
            "value": "256 / 96 / 128 bits"
          },
          {
            "label": "Vazamentos de tempo",
            "value": "nenhum, por design"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "De onde o Poly1305 tira a chave para cada mensagem?",
        "options": [
          "Ele reutiliza a chave do ChaCha20 diretamente",
          "Do primeiro bloco de keystream do ChaCha20 para aquele nonce",
          "Do certificado do servidor",
          "Ele não tem chave"
        ],
        "why": "O bloco 0 do ChaCha20 sob o nonce da mensagem gera uma chave nova de uso único. O Poly1305 só é seguro se cada chave for usada uma vez."
      },
      {
        "q": "Um servidor suporta AES-256-GCM e ChaCha20-Poly1305. Qual um celular simples sem instruções AES deve preferir?",
        "options": [
          "AES-256-GCM: maior é mais seguro",
          "ChaCha20-Poly1305: rápido e de tempo constante em software",
          "Nenhum: use AES-CBC",
          "O que tiver o nonce mais curto"
        ],
        "why": "Os dois são AEADs fortes. Sem AES em hardware, o ChaCha20-Poly1305 é mais rápido e evita vazamentos por tempo de cache, e é por isso que clientes TLS assim o preferem."
      }
    ]
  },
  "padding-oracle": {
    "title": "O padding oracle",
    "summary": "Um servidor que responde \"padding ruim\" de um jeito e \"sessão ruim\" de outro deixa um atacante decifrar um cookie AES-CBC byte a byte, sem a chave.",
    "nodes": {
      "att": {
        "label": "Atacante",
        "sub": "copiou o cookie da vítima",
        "tag": "atacante"
      },
      "srv": {
        "label": "Servidor web",
        "sub": "cookie de sessão AES-CBC"
      },
      "pad": {
        "label": "Padding PKCS#7",
        "sub": "faltam 3 bytes → 03 03 03"
      },
      "res": {
        "label": "Cookie em claro",
        "sub": "48 bytes, todos desconhecidos"
      }
    },
    "edges": {
      "a-r": "byte a byte"
    },
    "steps": [
      {
        "title": "Um cookie cifrado",
        "text": [
          "Um site guarda a sessão num cookie: 48 bytes cifrados com AES-CBC, mais um IV (o bloco inicial aleatório do CBC). O atacante copiou o cookie de uma vítima, mas não consegue lê-lo.",
          "O servidor decifra qualquer cookie que receber. Isso o torna um <b>serviço de decifração</b> grátis, se ele falar demais."
        ],
        "metrics": [
          {
            "label": "Cookie",
            "value": "3 blocos · 48 bytes"
          },
          {
            "label": "Chave conhecida",
            "value": "não"
          }
        ],
        "flows": [
          "cookie"
        ]
      },
      {
        "title": "O CBC precisa de padding",
        "text": [
          "O CBC trabalha com blocos inteiros de 16 bytes, então o último bloco é completado com <b>padding</b>: N bytes faltando viram N cópias do byte N.",
          "Depois de decifrar, o servidor confere esse padding antes de qualquer outra coisa."
        ],
        "flows": [
          "último bloco"
        ],
        "callout": "termina 03 03 03 ✓ · termina 03 07 03 ✗"
      },
      {
        "title": "Dois erros diferentes",
        "text": [
          "Padding quebrado retorna \"padding error\". Padding válido com lixo dentro retorna \"invalid session\".",
          "Essas duas respostas vazam um fato sobre os bytes decifrados. Um servidor que vaza isso é um <b>padding oracle</b>."
        ],
        "takeaway": "Qualquer diferença observável (mensagem, código de status, tempo) pode ser o oráculo.",
        "flows": [
          "cookie alterado",
          "padding error"
        ],
        "callout": "500 padding error  vs  403 invalid session"
      },
      {
        "title": "Adivinhe um byte, até 256 tentativas",
        "text": [
          "No CBC, o bloco cifrado anterior passa por XOR com o próximo texto claro. O atacante muda o último byte dele, testando de 0 a 255.",
          "Quando a resposta vira \"invalid session\", aquele byte decifrou para <code>01</code>: padding válido. Um XOR então dá o <b>byte real do texto claro</b>."
        ],
        "subs": {
          "res": "47 desconhecidos · 1 achado"
        },
        "metrics": [
          {
            "label": "Requisições p/ este byte",
            "value": "≤ 256"
          }
        ],
        "flows": [
          "palpite 0x00…0xff",
          "invalid session",
          "1 byte"
        ]
      },
      {
        "title": "Repita para cada byte",
        "text": [
          "Depois o atacante mira o padding <code>02 02</code>, depois <code>03 03 03</code>, andando um byte para a esquerda a cada vez, bloco por bloco.",
          "O cookie inteiro cai em no máximo 48 × 256 = 12.288 requisições: minutos de tráfego <b>automatizado</b>."
        ],
        "subs": {
          "res": "user=ana;role=admin;sid=8f1c…"
        },
        "metrics": [
          {
            "label": "Máx. de requisições",
            "value": "12.288"
          },
          {
            "label": "Precisa da chave",
            "value": "não"
          }
        ],
        "flows": [
          null,
          null,
          "próximo byte"
        ]
      },
      {
        "title": "A solução: confira uma tag primeiro",
        "text": [
          "Com um AEAD como o AES-GCM não há padding, e a tag é conferida antes de decifrar. Todo cookie adulterado falha do mesmo jeito, então não há nada a aprender.",
          "Além disso, retorne um <b>erro uniforme</b>, com o mesmo tempo, para toda falha."
        ],
        "takeaway": "Autentique antes de decifrar, e falhe sempre do mesmo jeito.",
        "subs": {
          "srv": "AES-GCM: tag conferida antes"
        },
        "metrics": [
          {
            "label": "Erros distintos",
            "value": "1"
          },
          {
            "label": "Bytes vazados",
            "value": "0"
          }
        ],
        "flows": [
          "cookie alterado",
          "tag ✗ (sempre)"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um servidor CBC retorna HTTP 500 para padding ruim e HTTP 200 com \"faça login\" para sessão ruim. Isso é um padding oracle?",
        "options": [
          "Não: nenhuma mensagem fala de padding",
          "Sim: os códigos de status diferem, e é só disso que o atacante precisa",
          "Só se o atacante souber a chave",
          "Não: o HTTPS esconde o código de status"
        ],
        "why": "O oráculo é qualquer diferença observável entre \"padding inválido\" e \"padding válido\". Códigos, mensagens ou tempos de resposta diferentes contam."
      },
      {
        "q": "Mais ou menos quantas requisições, no máximo, para decifrar um cookie CBC de 32 bytes com um padding oracle?",
        "options": [
          "32",
          "256",
          "8.192",
          "2¹²⁸"
        ],
        "why": "Até 256 palpites por byte: 32 × 256 = 8.192. Um byte por vez transforma uma busca impossível numa pequena."
      }
    ]
  }
});
