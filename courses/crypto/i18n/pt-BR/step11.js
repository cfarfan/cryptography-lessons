// Português (Brasil): lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "certificates": {
    "title": "Certificados e a cadeia de confiança",
    "summary": "Um navegador abrindo bank.example confere uma cadeia de certificados assinados até uma raiz em que já confia, e um certificado forjado quebra a cadeia.",
    "nodes": {
      "browser": {
        "label": "Navegador",
        "sub": "abrindo bank.example"
      },
      "leaf": {
        "label": "bank.example",
        "sub": "nome + chave pública",
        "tag": "cert folha"
      },
      "forged": {
        "label": "bank.example",
        "sub": "chave do atacante",
        "tag": "cert forjado"
      },
      "inter": {
        "label": "CA emissora",
        "sub": "assina certs de sites",
        "tag": "intermediária"
      },
      "root": {
        "label": "CA raiz",
        "sub": "assina intermediárias",
        "tag": "cert raiz"
      },
      "store": {
        "label": "Trust store do SO",
        "sub": "~150 raízes embutidas"
      }
    },
    "edges": {
      "l-b": "do servidor",
      "l-i": "assinado por",
      "i-r": "assinado por",
      "r-s": "na lista?",
      "f-s": "emissor?"
    },
    "steps": [
      {
        "title": "De quem é esta chave pública?",
        "text": [
          "Você abre bank.example e o servidor manda uma chave pública. No Wi-Fi do café, um atacante poderia mandar a dele no lugar.",
          "Então a chave chega dentro de um <b>certificado</b>: o nome, a chave pública e as datas, assinados por uma autoridade certificadora (CA)."
        ],
        "flows": [
          "cert"
        ]
      },
      {
        "title": "Confira a assinatura nele",
        "text": [
          "O certificado diz quem o assinou: uma <b>CA intermediária</b>. O servidor manda o certificado dessa CA também.",
          "O navegador verifica a assinatura da folha com a chave pública da intermediária. Bate."
        ],
        "flows": [
          "verifica"
        ]
      },
      {
        "title": "Suba até uma raiz em que você já confia",
        "text": [
          "A intermediária, por sua vez, foi assinada por uma CA raiz. O navegador verifica essa assinatura também.",
          "O certificado da raiz já está no trust store do SO, instalado com o sistema, não baixado da rede. Essa raiz é a <b>âncora de confiança</b>."
        ],
        "metrics": [
          {
            "label": "Cadeia",
            "value": "3 certs"
          },
          {
            "label": "Raízes confiáveis",
            "value": "~150"
          }
        ],
        "flows": [
          "verifica",
          "achou"
        ]
      },
      {
        "title": "Depois, os detalhes",
        "text": [
          "Uma <b>cadeia de confiança</b> válida não basta. O nome precisa bater com bank.example, hoje precisa estar dentro das datas de validade, e o certificado não pode estar revogado.",
          "Tudo passa: o navegador usa essa chave pública no handshake."
        ],
        "takeaway": "Cada certificado é garantido pelo de cima, até uma raiz que você já tem.",
        "callout": "nome OK · válido 90 dias · não revogado"
      },
      {
        "title": "Um certificado forjado falha",
        "text": [
          "Um atacante cria um certificado para bank.example com a própria chave e o assina com a própria CA.",
          "Esse emissor não está em nenhum trust store, então a cadeia nunca chega a uma <b>raiz confiável</b>. O navegador para com um aviso de tela cheia."
        ],
        "subs": {
          "browser": "conexão bloqueada"
        },
        "metrics": [
          {
            "label": "Cadeia até a raiz",
            "value": "nenhuma"
          }
        ],
        "flows": [
          "cert falso",
          "não achou"
        ],
        "callout": "Sua conexão não é particular"
      }
    ],
    "quiz": [
      {
        "q": "Por que o certificado da CA raiz não pode simplesmente ser enviado pelo servidor, como a intermediária?",
        "options": [
          "É grande demais para enviar",
          "Tudo que o servidor envia pode vir de um atacante; a âncora precisa já estar no seu dispositivo",
          "Raízes são secretas",
          "Navegadores não suportam três certificados"
        ],
        "why": "A confiança tem de começar num lugar que o atacante não alcança. O trust store vem com o SO ou o navegador, então a cadeia termina numa chave que você já tem."
      },
      {
        "q": "Você abre bank.example e recebe um certificado válido e não expirado para shop.example que encadeia até uma raiz confiável. O que o navegador faz?",
        "options": [
          "Aceita: a cadeia e as assinaturas são válidas",
          "Rejeita: o nome no certificado precisa bater com o site",
          "Aceita se os dois sites usam a mesma CA",
          "Pede online à CA raiz que o garanta"
        ],
        "why": "Um certificado real de outro site não prova nada sobre este. O navegador confere o nome, além das assinaturas, das datas e da revogação; qualquer uma que falhe derruba a conexão."
      }
    ]
  },
  "tls13-handshake": {
    "title": "O handshake do TLS 1.3",
    "summary": "Um navegador abre shop.example: key shares nas duas primeiras mensagens, um certificado e uma assinatura, e a primeira requisição sai depois de uma ida e volta.",
    "nodes": {
      "browser": {
        "label": "Navegador",
        "sub": "abrindo shop.example"
      },
      "server": {
        "label": "Servidor web",
        "sub": "shop.example"
      },
      "keys": {
        "label": "Mesmo segredo",
        "sub": "X25519 → HKDF → chaves",
        "tag": "os dois lados"
      },
      "cert": {
        "label": "Certificado",
        "sub": "shop.example, assinado por CA"
      }
    },
    "edges": {
      "c-s": "ClientHello",
      "s-c": "ServerHello"
    },
    "steps": [
      {
        "title": "O ClientHello traz um key share",
        "text": [
          "O navegador abre shop.example, a 50 ms de distância. A primeira mensagem lista as cifras que ele suporta e já inclui um <b>key share</b> X25519: um ponto público de 32 bytes.",
          "Ele aposta que o servidor vai escolher X25519, então não precisa de uma ida e volta extra."
        ],
        "metrics": [
          {
            "label": "Ida e volta",
            "value": "50 ms"
          }
        ],
        "flows": [
          "hello + share"
        ]
      },
      {
        "title": "ServerHello: agora os dois compartilham um segredo",
        "text": [
          "O servidor escolhe AES-128-GCM, responde com o próprio key share, e os dois lados calculam o mesmo segredo ECDHE.",
          "A HKDF o transforma em <b>chaves de handshake</b>. Tudo depois do ServerHello é cifrado."
        ],
        "flows": [
          "share",
          null,
          null
        ]
      },
      {
        "title": "O servidor prova quem é",
        "text": [
          "No mesmo envio, o servidor manda o certificado e o <b>CertificateVerify</b>: uma assinatura sobre todo o handshake até ali, feita com a chave privada do certificado.",
          "Um MAC Finished sela a transcrição."
        ],
        "labels": {
          "s-c": "cifrado"
        },
        "flows": [
          "cert",
          "cert + assin. + Finished"
        ]
      },
      {
        "title": "Uma ida e volta, depois a requisição",
        "text": [
          "O navegador confere a cadeia de certificados e a assinatura, e então manda o próprio Finished junto com a primeira requisição HTTP.",
          "Os dados fluem depois de só <b>uma ida e volta</b> (o TLS 1.2 precisava de duas)."
        ],
        "takeaway": "Os key shares vão nas duas primeiras mensagens, então o handshake custa uma ida e volta.",
        "labels": {
          "c-s": "cifrado"
        },
        "metrics": [
          {
            "label": "TLS 1.3",
            "value": "1 RTT · 50 ms"
          },
          {
            "label": "TLS 1.2",
            "value": "2 RTT · 100 ms"
          }
        ],
        "flows": [
          "Finished + GET"
        ]
      },
      {
        "title": "Tráfego AEAD, chaves jogadas fora",
        "text": [
          "As páginas agora fluem sob <b>AEAD</b> (AES-GCM ou ChaCha20-Poly1305) com chaves de tráfego derivadas do mesmo segredo.",
          "Os segredos ECDHE são apagados depois do handshake, então gravações continuam seguras mesmo que a chave do servidor vaze depois."
        ],
        "subs": {
          "keys": "segredos ECDHE apagados"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "sempre"
          }
        ],
        "flows": [
          "página",
          "GET"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Por que um cliente TLS 1.3 consegue mandar a primeira requisição HTTP depois de só uma ida e volta?",
        "options": [
          "Ele pula a checagem do certificado",
          "Ele manda seu key share no ClientHello, então as chaves existem assim que o ServerHello chega",
          "Ele reutiliza a chave privada do servidor",
          "Ele manda a requisição sem cifrar"
        ],
        "why": "A troca de chaves pega carona nas mensagens de hello. Depois de uma ida e volta, os dois lados têm chaves e o servidor provou sua identidade."
      },
      {
        "q": "O que o CertificateVerify prova que o certificado sozinho não prova?",
        "options": [
          "Que a CA é confiável",
          "Que o servidor tem a chave privada do certificado, agora, para este handshake",
          "Que o site não é malicioso"
        ],
        "why": "Qualquer um pode copiar um certificado público. Só o servidor real consegue assinar a transcrição deste handshake com a chave privada correspondente."
      }
    ]
  },
  "totp": {
    "title": "Senhas de uso único (TOTP)",
    "summary": "Um app autenticador e um servidor de login calculam o mesmo código de 6 dígitos a partir de um segredo compartilhado e do relógio, sem falar um com o outro.",
    "nodes": {
      "phone": {
        "label": "Autenticador",
        "sub": "app no seu celular"
      },
      "server": {
        "label": "Servidor de login",
        "sub": "tem o mesmo segredo"
      },
      "secret": {
        "label": "Segredo comum",
        "sub": "20 bytes aleatórios"
      },
      "clock": {
        "label": "Relógio",
        "sub": "T = ⌊unix time / 30⌋"
      }
    },
    "edges": {
      "qr": "QR code, uma vez",
      "p-s": "código digitado",
      "c-p": "T",
      "c-s": "T"
    },
    "steps": [
      {
        "title": "Configure uma vez: compartilhe um segredo",
        "text": [
          "Quando você ativa o 2FA, o servidor cria um segredo aleatório de 20 bytes e o mostra como QR code. Seu app escaneia e guarda.",
          "Agora os dois lados têm o mesmo <b>segredo compartilhado</b>. Esta é a única vez que ele viaja."
        ],
        "metrics": [
          {
            "label": "Segredo",
            "value": "20 B"
          }
        ],
        "flows": [
          "segredo"
        ]
      },
      {
        "title": "Os dois leem o relógio",
        "text": [
          "Cada lado divide o Unix time atual por 30 e descarta o resto. Esse número é o <b>passo de tempo</b> T.",
          "Em 1.765.000.000 s, T = 58.833.333 tanto no celular quanto no servidor."
        ],
        "flows": [
          "T",
          "T"
        ],
        "callout": "T = 58.833.333 (vale por 30 s)"
      },
      {
        "title": "HMAC, depois corte para 6 dígitos",
        "text": [
          "O app calcula HMAC-SHA1(segredo, T): 20 bytes. O <b>dynamic truncation</b> escolhe 4 desses bytes usando o último byte como offset, transforma-os num número e fica com os últimos 6 dígitos.",
          "Resultado de exemplo: 492 039."
        ],
        "subs": {
          "phone": "mostra 492 039"
        },
        "metrics": [
          {
            "label": "Código",
            "value": "492 039"
          },
          {
            "label": "Dígitos",
            "value": "6"
          }
        ]
      },
      {
        "title": "O servidor confere sozinho",
        "text": [
          "Você digita 492 039. O servidor roda o mesmo HMAC com a cópia dele do segredo e o próprio relógio, e obtém o mesmo código: login OK.",
          "Celular e servidor nunca conversaram. Servidores costumam aceitar um passo para cada lado por causa de <b>desvio de relógio</b>."
        ],
        "takeaway": "Mesmo segredo + mesmo relógio = mesmo código, sem nenhuma mensagem entre eles.",
        "subs": {
          "server": "calcula 492 039 · bate"
        },
        "flows": [
          "492 039"
        ]
      },
      {
        "title": "30 segundos depois o código morreu",
        "text": [
          "T vira 58.833.334 e o app mostra um código novo. O antigo não bate mais, e um bom servidor se recusa a aceitar um código duas vezes.",
          "Um código roubado vale segundos, não dias. Mas uma página de login falsa ainda pode repassá-lo ao vivo: o TOTP não é <b>à prova de phishing</b>."
        ],
        "takeaway": "TOTP = HMAC(segredo, janela de tempo), truncado em 6 dígitos.",
        "subs": {
          "phone": "mostra 817 254",
          "server": "código antigo rejeitado"
        },
        "metrics": [
          {
            "label": "Vida do código",
            "value": "30 s"
          }
        ],
        "flows": [
          "T + 1",
          "código antigo"
        ]
      }
    ],
    "quiz": [
      {
        "q": "O relógio do seu celular está 4 minutos adiantado. O que acontece com seus códigos TOTP?",
        "options": [
          "Nada, os códigos só dependem do segredo",
          "Eles falham: o celular está 8 passos de tempo à frente do servidor",
          "Funcionam, mas com 5 dígitos"
        ],
        "why": "O passo de tempo faz parte da entrada do HMAC. Servidores toleram cerca de um passo (30 s) de desvio, não oito."
      },
      {
        "q": "Um atacante copia o banco de dados do servidor, incluindo o segredo TOTP de cada usuário. O que ele pode fazer?",
        "options": [
          "Nada: os códigos mudam a cada 30 s",
          "Gerar códigos válidos para qualquer usuário a qualquer hora",
          "Só ler códigos antigos"
        ],
        "why": "O segredo mais o relógio é tudo de que se precisa. Diferente de hashes de senha, segredos TOTP precisam ficar guardados de um jeito que o servidor consiga usar, então exigem proteção forte."
      }
    ]
  }
});
