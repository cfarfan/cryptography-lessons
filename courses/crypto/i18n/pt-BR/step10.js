// Português (Brasil): lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "sign-verify": {
    "title": "Assine com a privada, verifique com a pública",
    "summary": "Um fornecedor assina uma atualização de software; cada notebook a confere com a chave pública do fornecedor, então um mirror que muda um byte é pego.",
    "nodes": {
      "upd": {
        "label": "Atualização 2.4",
        "sub": "app-2.4.pkg · 80 MB"
      },
      "hash": {
        "label": "SHA-256",
        "sub": "digest de 32 bytes",
        "tag": "hash"
      },
      "sign": {
        "label": "Assinar",
        "sub": "chave privada",
        "tag": "fornecedor"
      },
      "mirror": {
        "label": "Mirror de download",
        "sub": "operado por terceiros",
        "tag": "mirror"
      },
      "laptop": {
        "label": "Notebook",
        "sub": "tem a chave pública"
      },
      "verify": {
        "label": "Verificar",
        "sub": "hash do arquivo, confere",
        "tag": "atualizador"
      }
    },
    "edges": {
      "u-m": "arquivo",
      "s-m": "assinatura",
      "m-l": "arquivo + assin."
    },
    "steps": [
      {
        "title": "Atualizações passam por estranhos",
        "text": [
          "Um fornecedor lança uma atualização de 80 MB. Ela chega a milhões de notebooks por mirrors de download que o fornecedor não controla.",
          "Cada notebook só deve instalá-la se ela for <b>exatamente</b> o que o fornecedor gerou."
        ],
        "metrics": [
          {
            "label": "Atualização",
            "value": "80 MB"
          }
        ],
        "flows": [
          "arquivo",
          "arquivo"
        ]
      },
      {
        "title": "Primeiro, o hash do arquivo",
        "text": [
          "Assinar 80 MB diretamente seria lento, então o fornecedor primeiro calcula o hash SHA-256.",
          "O <b>digest</b> de 32 bytes representa o arquivo inteiro: mude qualquer byte e o digest muda por completo."
        ],
        "metrics": [
          {
            "label": "Digest",
            "value": "32 B"
          }
        ],
        "flows": [
          "80 MB"
        ]
      },
      {
        "title": "Assine o digest com a chave privada",
        "text": [
          "O fornecedor assina o digest com sua chave privada. O resultado é uma <b>assinatura</b>: 64 bytes com Ed25519 ou ECDSA P-256.",
          "Só a chave privada consegue fazê-la. A assinatura vai junto com o arquivo."
        ],
        "metrics": [
          {
            "label": "Assinatura",
            "value": "64 B"
          }
        ],
        "flows": [
          "digest",
          "assin."
        ]
      },
      {
        "title": "Qualquer um com a chave pública pode verificar",
        "text": [
          "O notebook veio com a chave pública do fornecedor embutida. Ele calcula o hash do arquivo recebido e confere a assinatura contra esse digest.",
          "Bate, então a atualização é <b>autêntica</b> e é instalada."
        ],
        "takeaway": "A chave privada assina, a pública verifica. Qualquer um confere; só um assina.",
        "flows": [
          "arquivo + assin.",
          "válida"
        ]
      },
      {
        "title": "Um byte mudado, e a verificação falha",
        "text": [
          "Um mirror invadido insere malware, mudando o arquivo. O digest do notebook não bate mais com o assinado, então a checagem falha e a atualização é <b>rejeitada</b>.",
          "O atacante não consegue assinar o arquivo novo: isso exige a chave privada do fornecedor."
        ],
        "takeaway": "Uma assinatura amarra os bytes exatos a quem tem a chave. Qualquer mudança a quebra.",
        "subs": {
          "mirror": "invadido · 1 byte mudado",
          "verify": "inválida · rejeitada"
        },
        "metrics": [
          {
            "label": "Bytes mudados",
            "value": "1"
          },
          {
            "label": "Instalada",
            "value": "não"
          }
        ],
        "flows": [
          "adulterado",
          "inválida"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma atacante no mirror troca a atualização e a assinatura, assinando a falsa com a própria chave privada. O que o notebook faz?",
        "options": [
          "Instala: o arquivo e a assinatura batem",
          "Rejeita: a assinatura não verifica com a chave pública do fornecedor embutida no notebook",
          "Instala se o hash SHA-256 do download bater",
          "Pergunta ao mirror qual chave assinou"
        ],
        "why": "Uma assinatura só vale se verificar com uma chave em que você já confia. O notebook confere com a chave pública do fornecedor, não com qualquer chave que chegue junto com o download."
      },
      {
        "q": "Um mirror publica a atualização do fornecedor com um hash SHA-256 correspondente ao lado, mas sem assinatura. Por que isso é mais fraco?",
        "options": [
          "O SHA-256 está quebrado",
          "Quem muda o arquivo também pode mudar o hash publicado",
          "Hashes são longos demais para comparar"
        ],
        "why": "Um hash puro não tem chave por trás. Uma assinatura só pode ser produzida com a chave privada, então um atacante não consegue recriá-la."
      }
    ]
  },
  "ecdsa-nonce": {
    "title": "Reutilizar o nonce do ECDSA vaza a chave privada",
    "summary": "O servidor de assinatura de uma fabricante de consoles usava o mesmo nonce secreto em toda assinatura; duas assinaturas bastaram para calcular a chave privada.",
    "nodes": {
      "signer": {
        "label": "Servidor de assinatura",
        "sub": "chave d · nonce k",
        "tag": "fabricante"
      },
      "sig1": {
        "label": "Assinatura 1",
        "sub": "jogo A · (r, s₁)"
      },
      "sig2": {
        "label": "Assinatura 2",
        "sub": "jogo B · (r, s₂)"
      },
      "eve": {
        "label": "Atacante",
        "sub": "coleta assinaturas",
        "tag": "atacante"
      },
      "kn": {
        "label": "Nonce k",
        "sub": "brinquedo: k = 17",
        "tag": "recuperado"
      },
      "dn": {
        "label": "Chave privada d",
        "sub": "brinquedo: d = 42",
        "tag": "recuperada"
      }
    },
    "edges": {
      "e-k": "subtrai",
      "k-d": "resolve"
    },
    "steps": [
      {
        "title": "Toda assinatura ECDSA precisa de um segredo novo",
        "text": [
          "Uma assinatura ECDSA são dois números (r, s). r vem do ponto k·G; s mistura k, o hash da mensagem h e a chave privada d: s = (h + r·d) / k.",
          "k é o <b>nonce</b>. Ele precisa ser aleatório, secreto e nunca usado duas vezes."
        ],
        "metrics": [
          {
            "label": "Números de brinquedo",
            "value": "mod 101"
          }
        ]
      },
      {
        "title": "Um assinador com bug reutiliza k",
        "text": [
          "Este servidor de assinatura usava o mesmo k em toda assinatura. Mesmo k significa mesmo ponto k·G, então o mesmo r aparece em cada assinatura.",
          "Qualquer um percebe o <b>r repetido</b>. Valores de brinquedo: r = 23, s₁ = 99 (jogo A), s₂ = 66 (jogo B)."
        ],
        "subs": {
          "sig1": "A · r = 23, s₁ = 99",
          "sig2": "B · r = 23, s₂ = 66"
        },
        "flows": [
          "r = 23",
          "r = 23"
        ]
      },
      {
        "title": "Assinaturas são públicas",
        "text": [
          "As assinaturas vão dentro de cada jogo, e os hashes dos jogos A e B são fáceis de calcular: brinquedo h₁ = 10, h₂ = 55.",
          "O atacante agora tem duas equações com as mesmas duas incógnitas, k e d. Isso é um <b>sistema que tem solução</b>."
        ],
        "subs": {
          "eve": "h₁ = 10, h₂ = 55"
        },
        "flows": [
          "r, s₁, h₁",
          "r, s₂, h₂"
        ]
      },
      {
        "title": "Subtraia para obter k",
        "text": [
          "Subtraia as duas equações e d se cancela: s₁ − s₂ = (h₁ − h₂) / k.",
          "Então k = (h₁ − h₂) / (s₁ − s₂). Brinquedo: (10 − 55) / (99 − 66) mod 101 = 17. O <b>nonce</b> secreto vazou."
        ],
        "flows": [
          "k = 17"
        ],
        "callout": "k = (h₁ − h₂) / (s₁ − s₂)"
      },
      {
        "title": "Depois a chave privada",
        "text": [
          "Com k conhecido, rearranje qualquer uma das assinaturas: d = (s·k − h) / r.",
          "Brinquedo: (99·17 − 10) / 23 mod 101 = 42. Essa é a <b>chave privada</b>. O atacante agora assina qualquer coisa como a fabricante."
        ],
        "metrics": [
          {
            "label": "Assinaturas necessárias",
            "value": "2"
          }
        ],
        "flows": [
          "d = 42"
        ],
        "callout": "d = (s₁·k − h₁) / r"
      },
      {
        "title": "Isso aconteceu com um console",
        "text": [
          "Em 2010, pesquisadores mostraram que o servidor de assinatura de código de um console usava um k constante. Eles recuperaram a chave, e qualquer um podia assinar software que o console rodaria.",
          "Até poucos <b>bits enviesados</b> em k vazam d ao longo de muitas assinaturas, via ataques de reticulado (lattice)."
        ],
        "takeaway": "ECDSA: um nonce repetido expõe a chave privada. k precisa ser único e secreto.",
        "subs": {
          "signer": "chave d vazada"
        }
      }
    ],
    "quiz": [
      {
        "q": "Você vê duas assinaturas ECDSA da mesma chave com o mesmo valor de r. O que isso diz?",
        "options": [
          "Nada; r é público de qualquer jeito",
          "O mesmo nonce k foi reutilizado, então a chave privada pode ser calculada",
          "As duas mensagens eram idênticas",
          "As assinaturas são inválidas"
        ],
        "why": "r depende só de k. Um r repetido significa um k repetido, e duas assinaturas com o mesmo k dão duas equações que resolvem k e depois d."
      },
      {
        "q": "Um time gera k a partir de um contador (1, 2, 3, …) para nunca repetir. Isso é seguro?",
        "options": [
          "Sim, k nunca se repete",
          "Não, k também precisa ser secreto e imprevisível; um k conhecido revela d a partir de uma única assinatura",
          "Só se o contador começar num número grande"
        ],
        "why": "Com k conhecido, d = (s·k − h)/r a partir de uma só assinatura. O nonce precisa ser único, secreto e uniformemente aleatório (ou derivado de forma determinística, como fazem a RFC 6979 e o EdDSA)."
      }
    ]
  },
  "ed25519": {
    "title": "Ed25519",
    "summary": "Você cria uma chave SSH com ssh-keygen -t ed25519: o nonce vem de um hash em vez de um gerador aleatório, as chaves têm 32 bytes e as assinaturas 64.",
    "nodes": {
      "priv": {
        "label": "Chave privada",
        "sub": "seed de 32 bytes",
        "tag": "secreto"
      },
      "msg": {
        "label": "Dados do login",
        "sub": "sessão SSH a assinar"
      },
      "rng": {
        "label": "Gerador aleatório",
        "sub": "o ECDSA precisa sempre"
      },
      "nonce": {
        "label": "Nonce",
        "sub": "ECDSA: k aleatório",
        "tag": "por assinatura"
      },
      "sig": {
        "label": "Assinatura",
        "sub": "R ‖ S · 64 bytes"
      },
      "server": {
        "label": "Servidor SSH",
        "sub": "authorized_keys"
      }
    },
    "edges": {
      "r-n": "k aleatório",
      "n-s": "r"
    },
    "steps": [
      {
        "title": "O ECDSA aposta no gerador aleatório",
        "text": [
          "O ECDSA precisa de um nonce aleatório novo a cada assinatura. Um gerador fraco (uma VM clonada, uma biblioteca com bug) pode vazar a chave.",
          "Você está criando uma chave SSH e quer eliminar esse <b>modo de falha</b> por completo."
        ]
      },
      {
        "title": "O EdDSA chega ao nonce por hash",
        "text": [
          "O Ed25519 calcula o nonce como SHA-512 de uma metade secreta da chave com hash mais a mensagem. Nenhum gerador aleatório na hora de assinar.",
          "Mesma mensagem, mesmo nonce; mensagem diferente, nonce diferente. Esse <b>nonce determinístico</b> não se repete por acidente."
        ],
        "takeaway": "Sem aleatoriedade ao assinar, sem bugs de aleatoriedade ruim.",
        "subs": {
          "nonce": "SHA-512(metade ‖ msg)",
          "rng": "não é necessário"
        },
        "labels": {
          "r-n": "não usado"
        },
        "flows": [
          "metade da chave",
          "msg"
        ]
      },
      {
        "title": "Chaves pequenas, assinaturas pequenas",
        "text": [
          "O nonce dá o ponto R; a assinatura é R mais um número S: 64 bytes no total.",
          "A chave pública tem 32 bytes. O Ed25519 oferece cerca de 128 bits de segurança na curva <b>edwards25519</b>, mesmo corpo do X25519."
        ],
        "metrics": [
          {
            "label": "Chave pública",
            "value": "32 B"
          },
          {
            "label": "Assinatura",
            "value": "64 B"
          },
          {
            "label": "Segurança",
            "value": "~128 bits"
          }
        ],
        "flows": [
          "R"
        ]
      },
      {
        "title": "Login SSH com ssh-ed25519",
        "text": [
          "<code>ssh-keygen -t ed25519</code> grava uma linha pública como <code>ssh-ed25519 AAAAC3Nz…</code>, que você adiciona ao <b>authorized_keys</b> do servidor.",
          "No login, seu notebook assina os dados da sessão; o servidor confere com essa chave de 32 bytes."
        ],
        "subs": {
          "server": "authorized_keys · OK"
        },
        "flows": [
          "assin."
        ],
        "callout": "ssh-ed25519 AAAAC3Nz… voce@notebook"
      },
      {
        "title": "Rápido e difícil de usar errado",
        "text": [
          "O Ed25519 assina e verifica rápido e foi projetado para rodar em <b>tempo constante</b>, então o tempo não vaza a chave.",
          "Para chaves de assinatura novas, é a escolha padrão no SSH, e é muito usado para assinar pacotes e commits."
        ],
        "takeaway": "Ed25519: nonces determinísticos, chaves de 32 bytes, assinaturas de 64 bytes."
      }
    ],
    "quiz": [
      {
        "q": "Você assina a mesma mensagem duas vezes com a mesma chave Ed25519. O que você obtém?",
        "options": [
          "Duas assinaturas diferentes, por causa de um nonce aleatório",
          "A mesma assinatura nas duas vezes",
          "Um erro: mensagens só podem ser assinadas uma vez"
        ],
        "why": "O nonce é um hash da chave e da mensagem, então as mesmas entradas dão o mesmo nonce e a mesma assinatura."
      },
      {
        "q": "Uma frota de VMs é clonada de um snapshot, então os geradores aleatórios começam no mesmo estado. Quais chaves de assinatura correm mais risco?",
        "options": [
          "Chaves Ed25519",
          "Chaves ECDSA assinando com nonces aleatórios",
          "As duas igualmente"
        ],
        "why": "Geradores clonados podem dar o mesmo k a duas assinaturas, e aí o ECDSA vaza a chave. O Ed25519 não usa o gerador ao assinar."
      }
    ]
  }
});
