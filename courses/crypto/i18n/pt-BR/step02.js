// Português (Brasil): lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hmac": {
    "title": "HMAC: um hash com chave",
    "summary": "Um provedor de pagamentos assina cada webhook com HMAC-SHA256 e um segredo compartilhado, para seu servidor rejeitar mensagens \"pedido pago\" forjadas.",
    "nodes": {
      "prov": {
        "label": "Provedor de pagamento",
        "sub": "envia webhooks"
      },
      "shop": {
        "label": "Seu servidor",
        "sub": "POST /webhook"
      },
      "key": {
        "label": "Segredo do webhook",
        "sub": "whsec_… dado uma vez",
        "tag": "secreto"
      },
      "atk": {
        "label": "Atacante",
        "sub": "sabe sua URL",
        "tag": "atacante"
      }
    },
    "edges": {
      "p-s": "pedido pago",
      "a-s": "webhook falso"
    },
    "steps": [
      {
        "title": "\"Pedido 1042 está pago\"",
        "text": [
          "Quando um cliente paga $80, o provedor chama seu servidor: um <b>webhook</b> dizendo que o pedido 1042 está pago. Seu servidor então despacha a mercadoria.",
          "Mas essa URL é pública. Como você sabe que a mensagem veio do provedor?"
        ],
        "metrics": [
          {
            "label": "Pedido",
            "value": "1042"
          },
          {
            "label": "Valor",
            "value": "$80"
          }
        ],
        "flows": [
          "1042 pago $80"
        ]
      },
      {
        "title": "Um hash puro não prova nada",
        "text": [
          "Suponha que o header levasse o SHA-256 do corpo. O atacante escreve \"pedido 1043 pago\", calcula o hash e envia os dois.",
          "Sua checagem passa, porque um hash <b>não tem segredo</b>: qualquer um o calcula para qualquer mensagem."
        ],
        "metrics": [
          {
            "label": "Checagem do hash",
            "value": "passa"
          },
          {
            "label": "Mercadoria enviada",
            "value": "de graça"
          }
        ],
        "flows": [
          "1043 pago + sha256"
        ]
      },
      {
        "title": "Misture um segredo compartilhado",
        "text": [
          "Quando você configura os webhooks, o provedor lhe dá um segredo que só vocês dois conhecem.",
          "Agora cada webhook leva <b>HMAC</b>-SHA256(segredo, corpo): uma tag de 32 bytes que muda por completo se o segredo ou qualquer byte do corpo mudar."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "32 bytes"
          }
        ],
        "flows": [
          "segredo",
          "segredo",
          "corpo + tag"
        ],
        "callout": "X-Signature: 5d1e…c09a"
      },
      {
        "title": "Recalcule e compare",
        "text": [
          "Seu servidor calcula o HMAC-SHA256 do corpo recebido com a própria cópia do segredo.",
          "Mesma tag do header: o corpo veio de quem tem o segredo e não foi alterado. Essa tag é um <b>MAC</b>, um código de autenticação de mensagem."
        ],
        "takeaway": "Tag HMAC = prova de que o remetente conhece a chave compartilhada.",
        "subs": {
          "shop": "tag bate: despacha"
        },
        "flows": [
          "1042 pago $80"
        ]
      },
      {
        "title": "A falsificação falha",
        "text": [
          "O atacante envia \"pedido 1043 pago\" de novo, agora com uma tag inventada. Sem o segredo, a chance de acertar a tag de 256 bits é de cerca de <b>2⁻²⁵⁶</b>.",
          "As tags são diferentes, então seu servidor responde 401 e não despacha nada."
        ],
        "takeaway": "Hash: qualquer um faz. HMAC: só quem tem a chave.",
        "subs": {
          "shop": "tag não bate: 401"
        },
        "metrics": [
          {
            "label": "Webhooks forjados",
            "value": "rejeitados"
          },
          {
            "label": "Webhooks reais",
            "value": "aceitos"
          }
        ],
        "flows": [
          "1043 + tag chutada"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um serviço interno assina mensagens com HMAC. Um terceiro quer provar depois que o serviço, e não o receptor, escreveu uma mensagem. O HMAC dá isso?",
        "options": [
          "Sim, a tag prova que o serviço a escreveu",
          "Não: os dois lados têm a mesma chave, então qualquer um poderia ter feito a tag",
          "Sim, se usar SHA-512 em vez de SHA-256"
        ],
        "why": "Um MAC prova a origem só entre quem tem a chave. Provar para terceiros exige uma assinatura digital, em que só o remetente tem a chave privada."
      },
      {
        "q": "Qual valor de header barra webhooks forjados?",
        "options": [
          "SHA-256(corpo)",
          "HMAC-SHA256(segredo, corpo)",
          "O nome do provedor num header \"From\"",
          "Um ID de requisição aleatório"
        ],
        "why": "Só um valor que depende de um segredo que o atacante não tem pode provar a origem. Todo o resto pode ser copiado ou recalculado."
      }
    ]
  },
  "length-extension": {
    "title": "Por que não hash(chave + mensagem)",
    "summary": "Uma API assina \"amount=10\" com SHA-256(chave ‖ mensagem). Um atacante que nunca vê a chave anexa \"&admin=true\" e calcula uma tag válida mesmo assim.",
    "nodes": {
      "cli": {
        "label": "Cliente",
        "sub": "requisição assinada"
      },
      "api": {
        "label": "Servidor da API",
        "sub": "tag = sha256(key‖msg)"
      },
      "atk": {
        "label": "Atacante",
        "sub": "sem chave",
        "tag": "atacante"
      },
      "st": {
        "label": "Estado do SHA-256",
        "sub": "digest = último estado",
        "tag": "por dentro"
      }
    },
    "edges": {
      "c-a": "msg + tag",
      "c-x": "observa",
      "x-s": "retoma",
      "s-a": "forjada"
    },
    "steps": [
      {
        "title": "Um MAC caseiro",
        "text": [
          "Uma API confere requisições com tag = SHA-256(chave ‖ mensagem), a chave colada na frente. Parece seguro: sem a chave, ninguém calcula a tag.",
          "Isso é um <b>MAC de prefixo secreto</b>, e ele está quebrado."
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "sha256(chave ‖ \"amount=10\") = 9b74…"
      },
      {
        "title": "O atacante vê uma requisição assinada",
        "text": [
          "O atacante obtém <b>uma mensagem e sua tag</b>: da própria conta, de um arquivo de log ou de um proxy. A chave continua secreta.",
          "É tudo de que ele precisa, por causa de como o SHA-256 é construído."
        ],
        "metrics": [
          {
            "label": "Atacante sabe",
            "value": "msg + tag"
          },
          {
            "label": "Chave",
            "value": "desconhecida"
          }
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "msg \"amount=10\", tag 9b74…, chave ???"
      },
      {
        "title": "O digest é o estado da máquina",
        "text": [
          "O SHA-256 consome a entrada em blocos de 64 bytes, levando um estado de 256 bits de bloco em bloco. Esse design se chama <b>Merkle–Damgård</b>.",
          "O digest final é só esse estado. Então a tag 9b74… diz ao atacante onde o hash parou."
        ],
        "flows": [
          "carrega 9b74…"
        ]
      },
      {
        "title": "Continue o hash: uma tag forjada válida",
        "text": [
          "O atacante retoma desse estado e processa mais bytes: o padding do SHA-256, depois \"&admin=true\". O resultado é a tag correta da mensagem mais longa.",
          "Essa <b>length extension</b> só precisa de um palpite do tamanho da chave, e poucas tentativas resolvem isso."
        ],
        "subs": {
          "api": "tag válida: admin!"
        },
        "metrics": [
          {
            "label": "Precisa da chave",
            "value": "não"
          },
          {
            "label": "Tag forjada",
            "value": "aceita"
          }
        ],
        "flows": [
          "…&admin=true · c41e…"
        ]
      },
      {
        "title": "Aconteceu: Flickr, 2009",
        "text": [
          "A API do Flickr assinava chamadas com um hash MD5 de segredo ‖ parâmetros. Em 2009 os pesquisadores Duong e Rizzo forjaram chamadas assinadas com exatamente esse ataque.",
          "MD5, SHA-1, SHA-256 e SHA-512 são todos <b>vulneráveis</b> quando usados assim."
        ],
        "metrics": [
          {
            "label": "API do Flickr",
            "value": "2009"
          }
        ],
        "flows": [
          "retoma",
          "chamada forjada"
        ]
      },
      {
        "title": "A solução: use HMAC",
        "text": [
          "O <b>HMAC</b> faz o hash duas vezes: um hash interno de chave e mensagem, depois um hash externo com a chave de novo. A tag é o digest externo, que não revela nada útil do estado interno.",
          "Mesmo SHA-256 por dentro, mas os ataques de extensão falham."
        ],
        "takeaway": "Nunca monte um MAC como hash(chave ‖ msg). Use HMAC.",
        "subs": {
          "api": "HMAC-SHA256: rejeitada"
        },
        "metrics": [
          {
            "label": "Tag forjada",
            "value": "rejeitada"
          }
        ],
        "flows": [
          "chamada forjada"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um colega propõe tag = SHA-256(segredo + userId) para cookies de login. Qual é o problema principal?",
        "options": [
          "SHA-256 é lento demais para cookies",
          "Um atacante pode estender os dados e calcular uma tag válida sem o segredo",
          "A tag é curta demais",
          "Nenhum, desde que o segredo seja longo"
        ],
        "why": "Hash com prefixo secreto usando um hash Merkle–Damgård permite length extension, seja qual for o tamanho do segredo. HMAC-SHA256 é a solução padrão."
      }
    ]
  },
  "constant-time-compare": {
    "title": "Compare tags em tempo constante",
    "summary": "Um servidor confere tags HMAC com uma comparação que sai cedo, e o tempo de resposta conta a um atacante quantos bytes estavam certos, um byte por vez.",
    "nodes": {
      "atk": {
        "label": "Atacante",
        "sub": "envia tags chutadas",
        "tag": "atacante"
      },
      "srv": {
        "label": "Checagem da tag",
        "sub": "para na 1ª diferença"
      },
      "clk": {
        "label": "Cronômetro",
        "sub": "média de milhares"
      },
      "tag": {
        "label": "Tag recuperada",
        "sub": "?? ?? ?? … (32 bytes)"
      }
    },
    "edges": {
      "a-s": "palpite",
      "s-a": "401",
      "a-c": "mede"
    },
    "steps": [
      {
        "title": "O \"==\" de sempre para cedo",
        "text": [
          "O servidor confere a tag HMAC de uma requisição forjada com uma comparação normal. Ela percorre os 32 bytes da esquerda para a direita e retorna na primeira diferença: um <b>early exit</b>.",
          "Resposta correta, sempre. Mas nem sempre no mesmo tempo."
        ],
        "flows": [
          "00 00 00…",
          "401"
        ],
        "callout": "byte 1: 00 ≠ a7 → para"
      },
      {
        "title": "O tempo vaza até onde chegou",
        "text": [
          "Se o primeiro byte está certo, o loop roda um passo a mais. A diferença é mínima, nanossegundos, mas na média de milhares de requisições ela aparece apesar do ruído da rede.",
          "Informação vazando pelo tempo é um <b>timing side channel</b>."
        ],
        "metrics": [
          {
            "label": "1º byte errado",
            "value": "mais rápido"
          },
          {
            "label": "1º byte certo",
            "value": "um pouco mais lento"
          }
        ],
        "flows": [
          "palpite",
          "401",
          "Δt"
        ]
      },
      {
        "title": "Byte 1: teste os 256 valores",
        "text": [
          "O atacante envia 256 versões da tag, mudando só o primeiro byte, muitas vezes cada. A mais lenta, a7, é a certa.",
          "Ele descobriu um byte <b>sem a chave</b>."
        ],
        "subs": {
          "tag": "a7 ?? ?? … (32 bytes)"
        },
        "metrics": [
          {
            "label": "Palpites p/ byte 1",
            "value": "256"
          }
        ],
        "flows": [
          "a5",
          "a6",
          "a7",
          "a7 mais lento"
        ]
      },
      {
        "title": "Depois o próximo byte, e o próximo",
        "text": [
          "Com a7 fixo, o byte 2 é achado do mesmo jeito: 3f. Depois o byte 3, e assim por diante.",
          "São cerca de 32 × 256 = 8.192 palpites (vezes as repetições para vencer o ruído), em vez de 2²⁵⁶. O ataque funciona <b>byte a byte</b>."
        ],
        "subs": {
          "tag": "a7 3f 9c 02 … (32 bytes)"
        },
        "metrics": [
          {
            "label": "Byte a byte",
            "value": "≈ 8.192 palpites"
          },
          {
            "label": "Chute às cegas",
            "value": "2²⁵⁶"
          }
        ],
        "flows": [
          "a7 3f ??",
          "401 (mais lento)"
        ]
      },
      {
        "title": "A solução: sempre confira todos os bytes",
        "text": [
          "Uma <b>comparação em tempo constante</b> olha os 32 bytes não importa onde eles diferem, então uma tag errada sempre leva o mesmo tempo.",
          "Use a da biblioteca: hmac.compare_digest em Python, crypto.timingSafeEqual em Node.js, MessageDigest.isEqual em Java."
        ],
        "takeaway": "Verifique MACs com uma comparação em tempo constante, nunca com ==.",
        "subs": {
          "srv": "confere os 32 bytes",
          "tag": "?? ?? ?? … (32 bytes)"
        },
        "metrics": [
          {
            "label": "Vazamento de tempo",
            "value": "nenhum"
          }
        ],
        "flows": [
          "palpite",
          "401",
          "Δt = 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Seu código Node.js faz `if (receivedTag === expectedTag)` para conferir um HMAC. O que você deve mudar?",
        "options": [
          "Nada: === é exato",
          "Usar crypto.timingSafeEqual nos dois buffers",
          "Trocar HMAC-SHA256 por HMAC-SHA512",
          "Adicionar um atraso aleatório antes de cada resposta"
        ],
        "why": "=== pode parar no primeiro caractere diferente e vazar tempo. Uma comparação em tempo constante elimina o vazamento; atrasos aleatórios só adicionam ruído que a média remove."
      }
    ]
  }
});
