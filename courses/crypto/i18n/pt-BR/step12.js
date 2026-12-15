// Português (Brasil): lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "passkeys": {
    "title": "Passkeys: login com uma assinatura",
    "summary": "Ana entra em bank.example com o celular: um par de chaves por site assina um desafio novo amarrado à origem, então não há senha para roubar com phishing ou vazar.",
    "nodes": {
      "phone": {
        "label": "Celular de Ana",
        "sub": "uma chave por site",
        "tag": "autenticador"
      },
      "priv": {
        "label": "Chave privada",
        "sub": "hardware seguro",
        "tag": "bank.example"
      },
      "bio": {
        "label": "Face ID",
        "sub": "conferido no celular"
      },
      "browser": {
        "label": "Navegador",
        "sub": "vê a origem real"
      },
      "server": {
        "label": "bank.example",
        "sub": "verifica assinaturas",
        "tag": "relying party"
      },
      "db": {
        "label": "Banco de usuários",
        "sub": "chave pública + ID"
      },
      "mal": {
        "label": "bank-example.co",
        "sub": "cópia de Mallory",
        "tag": "atacante"
      },
      "atk": {
        "label": "Atacante",
        "sub": "tem o banco vazado",
        "tag": "atacante"
      }
    },
    "edges": {
      "s-d": "guarda",
      "bio-p": "desbloqueia",
      "m-b": "entrar?"
    },
    "steps": [
      {
        "title": "Cadastro: um par de chaves novo para este site",
        "text": [
          "Ana adiciona uma passkey em bank.example. O celular dela, o <b>autenticador</b>, cria um par de chaves novinho só para este site.",
          "A chave privada fica no hardware seguro do celular. O banco, a relying party, guarda só a chave pública e um ID de credencial."
        ],
        "metrics": [
          {
            "label": "Chave pública (P-256)",
            "value": "65 B"
          },
          {
            "label": "Senhas guardadas",
            "value": "0"
          }
        ],
        "flows": [
          "chave pública",
          "chave pública",
          null
        ]
      },
      {
        "title": "O login começa com um desafio novo",
        "text": [
          "Na manhã seguinte, Ana faz login. O servidor manda um <b>desafio</b>: 32 bytes aleatórios, feitos só para este login.",
          "O que quer que responda a ele não pode ser reutilizado depois, porque o próximo login recebe outro desafio."
        ],
        "metrics": [
          {
            "label": "Desafio",
            "value": "32 B"
          },
          {
            "label": "Usado",
            "value": "uma vez"
          }
        ],
        "flows": [
          "desafio",
          "desafio"
        ],
        "callout": "desafio: 7f3c 09e1 … a91e (32 B)"
      },
      {
        "title": "O Face ID desbloqueia a chave, no celular",
        "text": [
          "O celular pede que Ana olhe para ele. Essa <b>verificação do usuário</b> (Face ID, digital ou PIN do aparelho) desbloqueia a chave privada localmente.",
          "O escaneamento do rosto nunca sai do celular. O banco só fica sabendo que a verificação aconteceu, não como é o rosto de Ana."
        ],
        "metrics": [
          {
            "label": "Biometria enviada ao banco",
            "value": "nenhuma"
          }
        ]
      },
      {
        "title": "Assine o desafio e a origem",
        "text": [
          "O navegador adiciona a <b>origem</b> que realmente carregou, https://bank.example. O celular assina o desafio junto com ela, em geral com ES256 (ECDSA P-256); Ed25519 também é permitido.",
          "O servidor confere a assinatura com a chave pública guardada. Verifica: Ana entrou."
        ],
        "takeaway": "Fazer login = assinar um desafio novo, amarrado à origem do site.",
        "subs": {
          "server": "Ana entrou"
        },
        "labels": {
          "s-d": "busca a chave"
        },
        "metrics": [
          {
            "label": "Assinatura (ES256)",
            "value": "≈ 70 B"
          },
          {
            "label": "Login",
            "value": "OK"
          }
        ],
        "flows": [
          "assinatura",
          "assinatura"
        ],
        "callout": "assina: desafio + origem bank.example"
      },
      {
        "title": "Phishing: nada para digitar, nada para roubar",
        "text": [
          "Mallory manda Ana para bank-example.co, uma cópia perfeita. O navegador informa essa origem real, e o celular não tem passkey para ela, então nenhuma é oferecida.",
          "Mesmo uma assinatura repassada citaria a origem errada, e o banco a rejeitaria. Passkeys são <b>resistentes a phishing</b>."
        ],
        "subs": {
          "phone": "sem chave para este site"
        },
        "metrics": [
          {
            "label": "Chaves p/ bank-example.co",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "origem: bank-example.co"
        ]
      },
      {
        "title": "Um vazamento não entrega nada útil",
        "text": [
          "Meses depois, a tabela do banco vaza. O atacante obtém chaves públicas e IDs de credencial: nenhum <b>hash de senha</b> para quebrar, nada com que entrar.",
          "Passkeys sincronizadas (no chaveiro da plataforma) são cópias cifradas de ponta a ponta das mesmas chaves privadas; o banco nunca as vê."
        ],
        "takeaway": "Uma passkey troca um segredo compartilhado por um par de chaves por site: o servidor não guarda nada que valha roubar.",
        "subs": {
          "phone": "uma chave por site"
        },
        "metrics": [
          {
            "label": "Hashes a quebrar",
            "value": "0"
          },
          {
            "label": "Logins possíveis",
            "value": "0"
          }
        ],
        "flows": [
          "chaves públicas"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana abre uma cópia perfeita do banco em bank-examp1e.com e toca em \"Entrar com passkey\". Por que o atacante não consegue entrar na conta dela?",
        "options": [
          "O Face ID percebe que a página é falsa",
          "O desafio é cifrado, então a cópia não consegue lê-lo",
          "O navegador informa a origem falsa, então a passkey do banco não é usada",
          "A cópia não consegue carregar o certificado do banco"
        ],
        "why": "Uma passkey é amarrada ao site que a cadastrou, e quem informa a origem é o navegador, não a página. Uma assinatura para uma origem não serve em outra."
      },
      {
        "q": "Uma loja que só usa passkeys tem a tabela de usuários roubada. O que o ladrão obtém?",
        "options": [
          "Chaves públicas e IDs de credencial, que não servem para entrar",
          "Hashes de senha que uma GPU quebra offline",
          "Chaves privadas, cifradas com o PIN de cada usuário",
          "Dados do Face ID que funcionam em outros celulares"
        ],
        "why": "O servidor só guarda chaves públicas. Entrar exige a chave privada, que nunca saiu dos aparelhos dos usuários."
      }
    ]
  },
  "oauth-pkce": {
    "title": "OAuth: uma chave, não a sua senha",
    "summary": "Um app de impressão de fotos recebe um token limitado e de vida curta para ler as fotos de Ana sem nunca ver a senha dela, e o PKCE torna inútil um código de uso único roubado.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "no navegador"
      },
      "as": {
        "label": "photos.example",
        "sub": "login + consentimento",
        "tag": "servidor de autorização"
      },
      "app": {
        "label": "prints.example",
        "sub": "quer as fotos de Ana",
        "tag": "cliente"
      },
      "api": {
        "label": "API de fotos",
        "sub": "as 2.400 fotos de Ana",
        "tag": "servidor de recursos"
      },
      "mal": {
        "label": "Mallory",
        "sub": "app falso no celular",
        "tag": "atacante"
      },
      "ver": {
        "label": "code_verifier",
        "sub": "64 caracteres aleatórios",
        "tag": "guardado pelo app"
      }
    },
    "edges": {
      "p-a": "redirect",
      "a-s": "autorizar?",
      "s-a": "redirect",
      "a-p": "código",
      "p-s": "código",
      "s-p": "token",
      "p-r": "Bearer token",
      "r-p": "fotos",
      "a-m": "código roubado",
      "m-s": "resgata"
    },
    "steps": [
      {
        "title": "Não entregue sua senha",
        "text": [
          "prints.example quer imprimir as fotos de Ana que estão em photos.example. Digitar a senha das fotos no app de impressão daria a ele acesso total, para sempre.",
          "Com OAuth, o app, chamado de <b>cliente</b>, manda o navegador de Ana para o servidor de autorização de photos.example."
        ],
        "metrics": [
          {
            "label": "Senha vista pelo app",
            "value": "nunca"
          }
        ],
        "callout": "client_id=prints · scope=photos.read"
      },
      {
        "title": "Ana entra e aprova um escopo",
        "text": [
          "Ana entra na própria página de photos.example, então o app de impressão não vê nada. Depois ela aprova um <b>escopo</b> (scope): <code>photos.read</code>.",
          "É tudo que o app vai receber: ler as fotos dela, não apagá-las, não mudar a conta."
        ],
        "subs": {
          "as": "Ana aprovou photos.read"
        },
        "metrics": [
          {
            "label": "Escopo",
            "value": "photos.read"
          }
        ],
        "flows": [
          "Permitir"
        ],
        "callout": "prints.example quer ver suas fotos. [Permitir]"
      },
      {
        "title": "De volta com um código de uso único",
        "text": [
          "photos.example redireciona o navegador de volta a prints.example com um <b>authorization code</b> na URL.",
          "O código ainda não é acesso. Ele funciona uma vez e expira em minutos, porque URLs acabam no histórico e em logs."
        ],
        "metrics": [
          {
            "label": "Usos do código",
            "value": "1"
          },
          {
            "label": "Vida do código",
            "value": "≤ 10 min"
          }
        ],
        "callout": "prints.example/cb?code=Q7xK…"
      },
      {
        "title": "Troque o código por um access token",
        "text": [
          "O app manda o código direto ao servidor de autorização via TLS e recebe um <b>access token</b>: válido por 3.600 s, só para <code>photos.read</code>.",
          "Ele chama a API de fotos, o servidor de recursos, com esse token. Ana pode revogá-lo a qualquer momento sem trocar a senha."
        ],
        "takeaway": "Um access token é uma chave limitada e com prazo, não a senha do usuário.",
        "subs": {
          "app": "lê fotos por 1 h"
        },
        "labels": {
          "s-p": "access token"
        },
        "metrics": [
          {
            "label": "Token expira",
            "value": "3.600 s"
          },
          {
            "label": "Pode apagar fotos",
            "value": "não"
          }
        ]
      },
      {
        "title": "A armadilha: Mallory pega o código",
        "text": [
          "Num celular, o app de impressão não consegue esconder um client secret: qualquer um pode desempacotá-lo. O app falso de Mallory registra o mesmo callback e recebe o redirect.",
          "Com a <b>interceptação do código</b>, ela resgata o código primeiro e sai com um token."
        ],
        "subs": {
          "as": "código parece válido"
        },
        "metrics": [
          {
            "label": "Tokens de Mallory",
            "value": "1"
          }
        ]
      },
      {
        "title": "PKCE: comprometa-se com um segredo antes",
        "text": [
          "Solução: antes de redirecionar, o app gera um <b>code_verifier</b> aleatório e o guarda. Ele envia só <code>code_challenge = BASE64URL(SHA-256(verifier))</code>, método S256.",
          "O challenge vai junto com a requisição; o servidor o guarda ao lado do código."
        ],
        "subs": {
          "as": "guarda o challenge"
        },
        "labels": {
          "p-a": "+ code_challenge",
          "a-s": "+ code_challenge"
        },
        "metrics": [
          {
            "label": "Verifier enviado",
            "value": "ainda não"
          }
        ],
        "callout": "guardado: challenge E9Mel… (S256)"
      },
      {
        "title": "Só o app real consegue resgatar",
        "text": [
          "Na troca, o app manda o código mais o verifier. O servidor calcula o hash do verifier e compara com o challenge guardado: bate, token emitido.",
          "Mallory tem o código mas não o verifier, e o SHA-256 não roda ao contrário: <b>invalid_grant</b>."
        ],
        "takeaway": "PKCE: quem iniciou o fluxo tem o verifier, então um código roubado não serve para nada.",
        "subs": {
          "as": "hash bate com o challenge"
        },
        "labels": {
          "m-s": "só o código",
          "p-s": "código + verifier"
        },
        "metrics": [
          {
            "label": "Tokens de Mallory",
            "value": "0"
          },
          {
            "label": "Método",
            "value": "S256"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Você deixa um app de TV ler suas fotos (escopo photos.read). Meses depois, o access token dele vaza. O que o ladrão pode fazer?",
        "options": [
          "Ler suas fotos até o token expirar ou você revogá-lo",
          "Entrar em photos.example com a sua senha",
          "Apagar suas fotos, já que o token está ligado à sua conta",
          "Nada, porque tokens são cifrados para aquela TV"
        ],
        "why": "Um access token carrega só o escopo que você aprovou e um prazo. A senha nunca saiu de photos.example, e qualquer um com um bearer token pode usá-lo, então vidas curtas importam."
      },
      {
        "q": "Um app de celular usa PKCE com S256. Um app malicioso intercepta o redirect e obtém o authorization code. Por que ele não consegue um token?",
        "options": [
          "O código é cifrado com a chave pública do app real",
          "Ele não consegue enviar o verifier cujo SHA-256 bate com o challenge",
          "O código expira antes que um segundo app o use",
          "O servidor só aceita códigos do mesmo endereço IP"
        ],
        "why": "O servidor guardou o challenge, um hash do verifier. Resgatar o código exige o próprio verifier, que só o app que iniciou o fluxo teve."
      }
    ]
  },
  "oidc-id-token": {
    "title": "OpenID Connect: o ID token",
    "summary": "Ana usa \"Entrar com accounts.example\" em shop.example: a loja recebe um JWT assinado dizendo quem ela é, e só confia nele depois de conferir a assinatura e as claims.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "no navegador"
      },
      "prov": {
        "label": "accounts.example",
        "sub": "assina ID tokens",
        "tag": "provedor OpenID"
      },
      "jwks": {
        "label": "JWKS",
        "sub": "chaves públicas, por kid"
      },
      "shop": {
        "label": "shop.example",
        "sub": "quem é você?",
        "tag": "cliente"
      },
      "mal": {
        "label": "Mallory",
        "sub": "forja um token",
        "tag": "atacante"
      },
      "hdr": {
        "label": "Header",
        "sub": "eyJhbGci…"
      },
      "pay": {
        "label": "Payload",
        "sub": "eyJpc3Mi…"
      },
      "sig": {
        "label": "Assinatura",
        "sub": "SflKxw…"
      }
    },
    "edges": {
      "s-a": "redirect",
      "a-p": "entra",
      "p-s": "id_token",
      "j-s": "chaves públicas",
      "j-g": "verifica",
      "m-s": "falso"
    },
    "groups": {
      "jwt": "ID token = header . payload . assinatura"
    },
    "steps": [
      {
        "title": "OAuth diz o quê, não quem",
        "text": [
          "Ana clica em \"Entrar com accounts.example\" em shop.example. O OAuth puro daria à loja um token para alguma API, não uma resposta confiável para \"quem é você?\".",
          "O <b>OpenID Connect</b> (OIDC) adiciona essa resposta: a loja pede o escopo <code>openid</code>."
        ],
        "metrics": [
          {
            "label": "Senha vista pela loja",
            "value": "nunca"
          }
        ],
        "callout": "scope=openid email · nonce=n-0S6…"
      },
      {
        "title": "Volta um ID token",
        "text": [
          "Ana entra em accounts.example. Depois da mesma troca de código do OAuth, a loja recebe um access token mais um <b>ID token</b>.",
          "É a declaração do provedor: quem acabou de entrar, quando e para qual app."
        ],
        "metrics": [
          {
            "label": "Tokens recebidos",
            "value": "2"
          }
        ]
      },
      {
        "title": "Um JWT: três partes e dois pontos",
        "text": [
          "O ID token é um <b>JWT</b>: header.payload.signature, cada parte codificada em base64url. O header diz o algoritmo, RS256, e o ID da chave.",
          "Codificado não é cifrado: qualquer um com o token pode decodificar e ler o payload. Nunca ponha segredos nele."
        ],
        "subs": {
          "hdr": "alg RS256 · kid k1"
        },
        "metrics": [
          {
            "label": "Partes",
            "value": "3"
          },
          {
            "label": "Payload cifrado",
            "value": "não"
          }
        ],
        "callout": "decodifica base64url → JSON puro"
      },
      {
        "title": "Claims: quem, de quem, para quem",
        "text": [
          "O payload traz <b>claims</b>. iss: quem emitiu. sub: o ID estável de Ana neste provedor (use-o, não o e-mail). aud: o app para o qual foi feito.",
          "exp: quando expira. nonce: o valor aleatório que a loja mandou no início."
        ],
        "subs": {
          "pay": "iss · sub · aud · exp · nonce"
        },
        "metrics": [
          {
            "label": "exp",
            "value": "agora + 3.600 s"
          }
        ],
        "callout": "iss accounts.example · sub 24400320 · aud shop-123"
      },
      {
        "title": "Verifique a assinatura com o JWKS",
        "text": [
          "A loja busca as chaves públicas do provedor, o <b>JWKS</b>, pega a de kid k1 e verifica a assinatura RS256, como na etapa 10.",
          "Ela usa o algoritmo que espera, não o que o header disser. Válida: accounts.example fez exatamente este token."
        ],
        "subs": {
          "sig": "RS256 · válida"
        },
        "metrics": [
          {
            "label": "Assinatura",
            "value": "válida"
          },
          {
            "label": "Chave",
            "value": "kid k1"
          }
        ]
      },
      {
        "title": "Depois confira as claims",
        "text": [
          "Uma assinatura válida só prova quem a escreveu. A loja também confere: iss é accounts.example, aud é o próprio client ID, exp está no futuro.",
          "E o nonce bate com o que ela mandou, então um token antigo não pode ser <b>reaproveitado</b> (replay). Tudo passa: Ana entrou."
        ],
        "takeaway": "Só confie num ID token depois que a assinatura e iss, aud, exp e nonce forem conferidos.",
        "subs": {
          "shop": "Ana = sub 24400320"
        },
        "metrics": [
          {
            "label": "iss · aud · exp · nonce",
            "value": "4 / 4"
          }
        ]
      },
      {
        "title": "Os erros clássicos",
        "text": [
          "Mallory manda um token com <b>alg: none</b> e assinatura vazia. Uma loja que confia no header, ou que só decodifica, a deixaria entrar como qualquer um. Esta espera RS256 e o rejeita.",
          "Também nunca trate um access token como prova de quem entrou, nem pule a checagem do aud."
        ],
        "takeaway": "Decodificar não é verificar: confira a assinatura primeiro, com o algoritmo que você espera.",
        "subs": {
          "shop": "rejeitado: sem assinatura"
        },
        "metrics": [
          {
            "label": "Logins forjados",
            "value": "0"
          }
        ],
        "callout": "{\"alg\":\"none\"} . {\"sub\":\"24400320\"} . (vazia)"
      }
    ],
    "quiz": [
      {
        "q": "quiz.example também usa \"Entrar com accounts.example\". O dono dele reaproveita o ID token de Ana, com assinatura válida, em shop.example. Qual checagem barra isso?",
        "options": [
          "A da assinatura, porque o token foi copiado",
          "A do aud: o token cita o client ID de quiz.example",
          "A do exp, já que um token copiado está sempre expirado",
          "Nenhuma: um token com assinatura válida precisa ser aceito"
        ],
        "why": "A assinatura é genuína, e o token pode ainda estar no prazo. O aud diz para qual app o token foi emitido; um token de outro app precisa ser rejeitado."
      },
      {
        "q": "Um dev decodifica o ID token em base64url e confia no sub sempre que o exp ainda está no futuro. O que está errado?",
        "options": [
          "O sub muda a cada login, então não identifica Ana",
          "Só o provedor pode conferir o exp, nunca o próprio app",
          "Qualquer um pode escrever esse payload; sem verificação, ele não prova nada",
          "base64url não carrega JSON com segurança, então claims se perdem"
        ],
        "why": "Decodificar não exige chave, então qualquer um monta um payload com qualquer sub e exp. Só a assinatura, conferida com a chave pública do provedor, mostra que ele veio mesmo do provedor."
      }
    ]
  },
  "video-drm": {
    "title": "DRM de vídeo: Widevine e mídia cifrada",
    "summary": "Ana assiste a um filme de stream.example: um arquivo cifrado com AES para todos, e uma licença que entrega a chave ao CDM do aparelho dela, nunca à página web.",
    "nodes": {
      "pack": {
        "label": "Empacotador",
        "sub": "cifra uma vez",
        "tag": "stream.example"
      },
      "cdn": {
        "label": "CDN",
        "sub": "film.mp4, cifrado"
      },
      "player": {
        "label": "Player de Ana",
        "sub": "web app no navegador",
        "tag": "JavaScript"
      },
      "lic": {
        "label": "Servidor de licenças",
        "sub": "tem a chave do conteúdo",
        "tag": "stream.example"
      },
      "cdm": {
        "label": "Widevine CDM",
        "sub": "módulo fechado",
        "tag": "no navegador / SO"
      },
      "disp": {
        "label": "Tela",
        "sub": "Ana assiste"
      },
      "mal": {
        "label": "Mallory",
        "sub": "quer uma cópia",
        "tag": "atacante"
      }
    },
    "edges": {
      "p-c": "texto cifrado",
      "p-l": "chave",
      "c-pl": "segmentos",
      "m-d": "quadros",
      "d-x": "câmera",
      "m-x": "chave?"
    },
    "steps": [
      {
        "title": "Um arquivo, cifrado uma vez",
        "text": [
          "stream.example cifra o filme uma vez com AES-128 e uma chave de conteúdo aleatória, usando a <b>Common Encryption</b> (CENC, ISO/IEC 23001-7): o esquema <code>cenc</code> é AES-CTR, o <code>cbcs</code> é AES-CBC num padrão de blocos.",
          "Todos baixam os mesmos bytes da CDN. O arquivo cita um ID de chave, nunca a chave."
        ],
        "metrics": [
          {
            "label": "Chave do conteúdo",
            "value": "128 bits"
          },
          {
            "label": "Cópias cifradas",
            "value": "1"
          }
        ],
        "callout": "esquema cenc · KID 3f2a…9c (16 B)"
      },
      {
        "title": "O play esbarra num arquivo trancado",
        "text": [
          "Ana aperta play. O player baixa segmentos de 4 segundos e vê que estão cifrados sob o KID 3f2a…9c.",
          "Pelas <b>Encrypted Media Extensions</b> (EME) do navegador, uma API do W3C, a página entrega esse ID de chave a um CDM. A própria página nunca decifra nada."
        ],
        "metrics": [
          {
            "label": "Segmento",
            "value": "4 s"
          }
        ],
        "flows": [
          null,
          "KID"
        ]
      },
      {
        "title": "O CDM pede uma licença",
        "text": [
          "O <b>CDM</b> (Content Decryption Module), aqui o Widevine, é um módulo fechado que vem com o navegador ou o SO. Ele monta um pedido de licença para aquele ID de chave.",
          "O app só repassa esse blob opaco ao servidor de licenças; não consegue lê-lo nem mudá-lo."
        ],
        "metrics": [
          {
            "label": "Pedido legível pelo app",
            "value": "não"
          }
        ],
        "flows": [
          "pedido",
          "pedido"
        ]
      },
      {
        "title": "Uma licença, embrulhada para este aparelho",
        "text": [
          "O servidor confere a assinatura de Ana e devolve uma <b>licença</b>: a chave do conteúdo cifrada de modo que só o CDM dela consiga desembrulhá-la, mais regras como uma data de expiração.",
          "O app a repassa com <code>session.update()</code>. Ele teve a licença em mãos, mas nunca a chave utilizável."
        ],
        "takeaway": "Cifre uma vez para todos; mande a cada aparelho só uma licença que só ele abre.",
        "subs": {
          "lic": "assinatura ativa",
          "cdm": "tem a chave do conteúdo"
        },
        "metrics": [
          {
            "label": "Chave vista pelo app",
            "value": "nenhuma"
          }
        ],
        "flows": [
          "licença",
          "licença"
        ]
      },
      {
        "title": "L1: decifrar e decodificar em hardware",
        "text": [
          "Num aparelho Widevine <b>L1</b>, a decifração e a decodificação acontecem dentro de um ambiente de execução confiável (TEE), e os quadros vão direto para a tela.",
          "A chave e os quadros decodificados nunca chegam ao app nem ao SO comum. Os serviços transmitem até 4K aqui."
        ],
        "subs": {
          "cdm": "L1 · dentro de um TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Nível de segurança",
            "value": "L1"
          },
          {
            "label": "Qualidade máx.",
            "value": "4K"
          }
        ]
      },
      {
        "title": "L3: só software, teto mais baixo",
        "text": [
          "Sem esse hardware, como em muitos navegadores de desktop, o CDM roda como <b>L3</b>: software em memória comum, protegido principalmente por ofuscação.",
          "A chave dele é mais fácil de extrair, então os serviços costumam limitar o L3 a 480p ou 720p."
        ],
        "subs": {
          "cdm": "L3 · software",
          "disp": "720p"
        },
        "metrics": [
          {
            "label": "Nível de segurança",
            "value": "L3"
          },
          {
            "label": "Qualidade máx.",
            "value": "720p"
          }
        ]
      },
      {
        "title": "Final honesto: o DRM aumenta o custo",
        "text": [
          "Mallory ainda pode apontar uma câmera para a tela, e chaves L3 já foram extraídas antes. O DRM não torna a cópia impossível.",
          "Ele <b>aumenta o custo</b>: nada de copiar e colar o arquivo, chaves por aparelho, e a melhor qualidade só em aparelhos protegidos por hardware."
        ],
        "takeaway": "DRM = AES + entrega da chave a código confiável; atrasa a cópia, não a impede.",
        "subs": {
          "cdm": "L1 · dentro de um TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Copiar",
            "value": "mais difícil, não impossível"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Um serviço tem 2 milhões de assinantes. Quantas cópias cifradas de um filme ele guarda com CENC?",
        "options": [
          "Uma por assinante, cada uma com sua chave",
          "Uma por tipo de aparelho: TV, celular e navegador",
          "Uma, compartilhada por todos; cada aparelho recebe sua licença",
          "Nenhuma: a CDN cifra cada stream na hora"
        ],
        "why": "A Common Encryption cifra o arquivo uma vez sob uma chave de conteúdo. O controle por usuário e por aparelho fica na licença, que embrulha essa chave para um CDM."
      },
      {
        "q": "Uma página de streaming usa EME com Widevine. Onde o vídeo decifrado existe num aparelho L1?",
        "options": [
          "No JavaScript da página, que passa os quadros ao elemento de vídeo",
          "Dentro do ambiente confiável, a caminho da tela",
          "No servidor de licenças, que transmite quadros decifrados",
          "No cache do navegador, decifrado depois da primeira exibição"
        ],
        "why": "O app só repassa pedidos e licenças opacos. No L1, o CDM decifra e decodifica dentro de um TEE, então nem a chave nem os quadros chegam à página ou ao SO."
      }
    ]
  }
});
