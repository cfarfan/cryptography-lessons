// Português (Brasil): lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "ecc-points": {
    "title": "Pontos numa curva",
    "summary": "Uma chave privada é um número k e a chave pública é o ponto k·G: fácil de calcular, praticamente impossível de desfazer, e cerca de 12 vezes menor que uma chave RSA de mesma força.",
    "nodes": {
      "k": {
        "label": "Chave privada k",
        "sub": "brinquedo: k = 7",
        "tag": "secreto"
      },
      "g": {
        "label": "Ponto base G",
        "sub": "brinquedo: (15, 13)",
        "tag": "público"
      },
      "mul": {
        "label": "Multiplique k·G",
        "sub": "some G a si mesmo k vezes",
        "tag": "matemática"
      },
      "pub": {
        "label": "Chave pública P",
        "sub": "brinquedo: 7·G = (10, 15)",
        "tag": "público"
      },
      "eve": {
        "label": "Atacante",
        "sub": "sabe G e P",
        "tag": "atacante"
      },
      "curve": {
        "label": "Curva de brinquedo",
        "sub": "y² = x³ + 7, mod 17 · 18 pontos"
      },
      "rsa": {
        "label": "Chave RSA-3072",
        "sub": "módulo: 384 bytes",
        "tag": "mesma força"
      }
    },
    "edges": {
      "k-m": "k",
      "g-m": "G",
      "m-p": "k·G",
      "p-e": "P",
      "e-k": "k = ?"
    },
    "steps": [
      {
        "title": "Uma curva é um conjunto de pontos",
        "text": [
          "Uma <b>curva elíptica</b> é o conjunto de todos os pontos (x, y) que resolvem uma equação como y² = x³ + 7, com toda a conta feita módulo um primo.",
          "Nossa curva de brinquedo usa o primo 17 e tem só 18 pontos. Todos combinam um ponto de partida público, G = (15, 13)."
        ],
        "metrics": [
          {
            "label": "Primo (brinquedo)",
            "value": "17"
          },
          {
            "label": "Pontos",
            "value": "18"
          }
        ]
      },
      {
        "title": "Chave pública = k vezes G",
        "text": [
          "Dois pontos podem ser somados para dar um terceiro ponto na curva. Somar G a si mesmo k vezes se escreve k·G.",
          "Sua <b>chave privada</b> é só o número k. Sua chave pública é o ponto P = k·G. Com o k de brinquedo = 7, P = (10, 15)."
        ],
        "takeaway": "Chave privada: um número. Chave pública: um ponto.",
        "flows": [
          "7",
          "G",
          "(10, 15)"
        ]
      },
      {
        "title": "Rápido: double-and-add",
        "text": [
          "Chaves reais são números de 256 bits, uns 10⁷⁷. Somar G tantas vezes nunca terminaria.",
          "O <b>double-and-add</b> dobra G várias vezes (2G, 4G, 8G…) e soma os que correspondem aos bits de k. São cerca de 256 dobras mais cerca de 128 somas (≈ 384 passos de ponto): bem menos de um milissegundo."
        ],
        "subs": {
          "k": "um número de 256 bits",
          "g": "fixado pela curva",
          "mul": "~256 dobras + somas",
          "pub": "um ponto (x, y)"
        },
        "metrics": [
          {
            "label": "Passos de ponto",
            "value": "~384"
          },
          {
            "label": "Tempo",
            "value": "< 1 ms"
          }
        ],
        "flows": [
          "k de 256 bits",
          "P"
        ],
        "callout": "brinquedo: 7 = 4 + 2 + 1, então 7·G = 4G + 2G + G"
      },
      {
        "title": "Difícil: voltar de P para k",
        "text": [
          "Um atacante vê G e P e quer k. Esse é o problema do <b>logaritmo discreto em curvas elípticas</b>.",
          "Os pontos pulam pela curva sem padrão, então não há atalho. O melhor ataque conhecido precisa de cerca de 2¹²⁸ passos numa curva de 256 bits."
        ],
        "takeaway": "k → P é rápido; P → k está fora de alcance. Essa diferença é o truque todo.",
        "metrics": [
          {
            "label": "Ida",
            "value": "< 1 ms"
          },
          {
            "label": "Volta",
            "value": "~2¹²⁸ passos"
          }
        ],
        "flows": [
          "P",
          "k?"
        ]
      },
      {
        "title": "Mesma força, chaves bem menores",
        "text": [
          "Uma curva de 256 bits dá cerca de <b>128 bits de segurança</b>, mais ou menos o mesmo que o RSA com módulo de 3072 bits.",
          "A chave pública da curva cabe em uns 32 bytes; o módulo RSA precisa de 384. Chaves menores significam handshakes e certificados menores."
        ],
        "takeaway": "ECC: segurança no nível do RSA com chaves de um décimo do tamanho.",
        "subs": {
          "pub": "cerca de 32 bytes"
        },
        "metrics": [
          {
            "label": "Chave de curva",
            "value": "32 B"
          },
          {
            "label": "RSA-3072",
            "value": "384 B"
          },
          {
            "label": "Segurança",
            "value": "~128 bits"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Você conhece G e a chave pública de alguém, P = k·G. Por que não dá para achar k somando G a si mesmo até chegar a P?",
        "options": [
          "A soma de pontos é uma operação secreta",
          "k é da ordem de 2²⁵⁶, então seriam somas demais",
          "P é cifrado com AES",
          "A curva muda todo dia"
        ],
        "why": "A curva e G são públicos. A única proteção é o tamanho: andar de G até P um passo por vez leva tantos passos quanto k, e ataques mais espertos ainda precisam de cerca de 2¹²⁸."
      },
      {
        "q": "Um sensor pequeno precisa de cerca de 128 bits de segurança e tem pouco espaço para chaves. Qual chave pública é a menor?",
        "options": [
          "RSA-3072, 384 bytes",
          "RSA-2048, 256 bytes",
          "Uma chave de curva de 256 bits, cerca de 32 bytes"
        ],
        "why": "Uma curva de 256 bits dá ~128 bits de segurança em uns 32 bytes. O RSA-2048 não só é maior como é mais fraco (~112 bits)."
      }
    ]
  },
  "ecdh": {
    "title": "ECDH e X25519",
    "summary": "Dois celulares trocam pontos públicos de 32 bytes às claras e cada um multiplica pelo próprio segredo: os dois chegam ao mesmo ponto, e Eve, escutando, não.",
    "nodes": {
      "alice": {
        "label": "Celular de Ana",
        "sub": "segredo a"
      },
      "bob": {
        "label": "Celular de Ben",
        "sub": "segredo b"
      },
      "eve": {
        "label": "Eve",
        "sub": "vê G, A e B",
        "tag": "atacante"
      },
      "sa": {
        "label": "a·B",
        "sub": "brinquedo: 3·(5G) = 15G",
        "tag": "Ana obtém"
      },
      "sb": {
        "label": "b·A",
        "sub": "brinquedo: 5·(3G) = 15G",
        "tag": "Ben obtém"
      },
      "keys": {
        "label": "Chaves de sessão",
        "sub": "HKDF(segredo) → chaves AES",
        "tag": "KDF"
      }
    },
    "edges": {
      "a-b": "A = a·G",
      "b-a": "B = b·G",
      "a-e": "cópia",
      "b-e": "cópia"
    },
    "steps": [
      {
        "title": "Cada lado escolhe um número secreto",
        "text": [
          "Ana e Ben querem uma chave comum, mas toda mensagem entre eles atravessa a internet aberta.",
          "Cada um escolhe um segredo aleatório (a, b) e calcula um ponto público: A = a·G, B = b·G. Com <b>X25519</b>, cada chave pública tem 32 bytes. Brinquedo: a = 3, b = 5."
        ],
        "subs": {
          "alice": "segredo a · brinquedo a = 3",
          "bob": "segredo b · brinquedo b = 5"
        },
        "metrics": [
          {
            "label": "Chave pública",
            "value": "32 B"
          },
          {
            "label": "Segredo",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Troquem os pontos públicos às claras",
        "text": [
          "Eles mandam A e B um ao outro. Nada secreto viaja.",
          "O TLS 1.3 leva A no ClientHello e B no ServerHello como um <b>key share</b>; o Signal faz o mesmo com prekeys."
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Os dois chegam ao mesmo ponto",
        "text": [
          "Ana multiplica o ponto de Ben pelo segredo dela: a·B. Ben faz b·A. Os dois dão a·b·G, o <b>segredo compartilhado</b>.",
          "Brinquedo: 3·(5G) = 5·(3G) = 15G. A ordem não importa."
        ],
        "takeaway": "a·(b·G) = b·(a·G): o mesmo segredo, nunca enviado.",
        "flows": [
          "×a",
          "×b"
        ]
      },
      {
        "title": "Eve está travada",
        "text": [
          "Eve copiou G, A e B. Para obter a·b·G ela precisa de a ou b, o que significa resolver o log discreto da curva.",
          "Somar A e B dá (a + b)·G, que não serve para nada. Essa lacuna é o <b>problema de Diffie–Hellman</b>."
        ],
        "flows": [
          "A",
          "B"
        ],
        "callout": "A + B = 8G, não 15G. Sem a, sem b."
      },
      {
        "title": "Passe o segredo por uma KDF",
        "text": [
          "Uma coordenada da curva não são bytes uniformemente aleatórios, então ela nunca vira chave diretamente.",
          "Cada lado a passa por uma <b>KDF</b> como a HKDF, misturada com a transcrição do handshake, para obter chaves AES. Os dois obtêm chaves idênticas."
        ],
        "metrics": [
          {
            "label": "Segredo comum",
            "value": "32 B"
          },
          {
            "label": "Chaves",
            "value": "AES-256"
          }
        ],
        "flows": [
          "32 B",
          "32 B"
        ]
      },
      {
        "title": "Jogue a e b fora",
        "text": [
          "Depois do handshake, os dois celulares apagam a e b. Na próxima sessão, novos.",
          "Mesmo que uma chave de longo prazo vaze depois, o tráfego gravado continua trancado: <b>forward secrecy</b>."
        ],
        "takeaway": "Segredos de curva novos por sessão, um ponto comum, uma KDF por cima.",
        "subs": {
          "alice": "a apagado",
          "bob": "b apagado"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "sim"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma atacante grava hoje um handshake X25519 e rouba a chave do certificado do servidor no ano que vem. Ela consegue decifrar a gravação?",
        "options": [
          "Sim, a chave do certificado decifra a sessão",
          "Não, o segredo da sessão veio de a e b de uso único, que foram apagados",
          "Sim, mas só se a sessão usou AES-128"
        ],
        "why": "Com ECDH efêmero, a chave do certificado só assina; a chave da sessão veio de a e b, que não existem mais. Isso é forward secrecy."
      },
      {
        "q": "Por que Ana e Ben passam o ponto comum pela HKDF em vez de usá-lo direto como chave AES?",
        "options": [
          "Para encurtá-lo para a rede",
          "Porque uma coordenada da curva não são bytes aleatórios uniformes, e um segredo deve gerar várias chaves separadas",
          "Para Eve não ver o ponto"
        ],
        "why": "Uma KDF transforma um segredo estruturado em chaves uniformes e independentes (cliente→servidor, servidor→cliente, e assim por diante)."
      }
    ]
  },
  "ecies": {
    "title": "ECIES: cifrar para uma chave pública",
    "summary": "Você cifra um arquivo de 2 MB para um colega que está offline: um par de chaves de uso único, ECDH com a chave pública dele, uma KDF e AES-GCM.",
    "nodes": {
      "bpub": {
        "label": "Chave do colega",
        "sub": "pública B · 32 B",
        "tag": "público"
      },
      "eph": {
        "label": "Par de uso único",
        "sub": "segredo e · E = e·G",
        "tag": "efêmero"
      },
      "file": {
        "label": "Seu arquivo",
        "sub": "relatorio.pdf · 2 MB"
      },
      "ecdh": {
        "label": "ECDH + KDF",
        "sub": "e·B → HKDF"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "cifra + tag",
        "tag": "cifra"
      },
      "pkg": {
        "label": "O que você envia",
        "sub": "E + texto cifrado + tag"
      },
      "bob": {
        "label": "Colega",
        "sub": "segredo b"
      }
    },
    "edges": {
      "b-x": "B",
      "e-x": "e",
      "x-a": "chave AES",
      "f-a": "texto claro",
      "e-p": "E",
      "a-p": "selado",
      "p-b": "envia"
    },
    "steps": [
      {
        "title": "Cifre para alguém que está offline",
        "text": [
          "Você precisa mandar um relatório de 2 MB a um colega que está dormindo. Tudo que você tem é a chave pública B dele.",
          "Não existe operação \"cifrar com uma chave de curva\", então você usa <b>criptografia híbrida</b>: a curva combina uma chave, o AES cifra os dados."
        ],
        "metrics": [
          {
            "label": "Arquivo",
            "value": "2 MB"
          },
          {
            "label": "Chave dele",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Gere um par de chaves de uso único",
        "text": [
          "Você gera um segredo aleatório novo e e seu ponto E = e·G.",
          "Esse par de <b>chaves efêmeras</b> existe só para este arquivo; o colega não precisa responder nem estar online."
        ]
      },
      {
        "title": "ECDH com a chave pública dele",
        "text": [
          "Multiplique o ponto público dele pelo seu segredo de uso único: e·B. É ECDH puro, só que com um lado offline.",
          "A HKDF transforma o ponto comum numa <b>chave AES</b> de 256 bits."
        ],
        "flows": [
          "B",
          "e"
        ]
      },
      {
        "title": "O AES-GCM cifra o arquivo",
        "text": [
          "O AES-256-GCM cifra o arquivo de 2 MB com essa chave e adiciona uma <b>tag de autenticação</b> de 16 bytes que quebra se qualquer byte mudar.",
          "O texto cifrado tem o mesmo tamanho do arquivo."
        ],
        "metrics": [
          {
            "label": "Texto cifrado",
            "value": "2 MB"
          },
          {
            "label": "Tag",
            "value": "16 B"
          }
        ],
        "flows": [
          "chave",
          "2 MB"
        ]
      },
      {
        "title": "Envie E com o texto cifrado, apague e",
        "text": [
          "Você envia o ponto público de uso único E, o texto cifrado e a tag, e depois apaga e.",
          "O custo extra é mínimo: 32 + 16 = 48 bytes. E é público, então pode viajar às claras como <b>cabeçalho</b>."
        ],
        "subs": {
          "eph": "e apagado · E enviado"
        },
        "metrics": [
          {
            "label": "Overhead",
            "value": "48 B"
          }
        ],
        "flows": [
          "E",
          "ct + tag"
        ]
      },
      {
        "title": "O colega refaz a mesma chave",
        "text": [
          "O colega calcula b·E. Como b·(e·G) = e·(b·G), é o mesmo ponto, então a HKDF dá a mesma chave AES.",
          "O GCM confere a tag primeiro; um único byte invertido faz a <b>decifração</b> recusar."
        ],
        "takeaway": "ECIES = ECDH de uso único + KDF + AES-GCM. Só quem tem b consegue abrir.",
        "subs": {
          "bob": "b·E → mesma chave"
        },
        "flows": [
          "pacote"
        ]
      }
    ],
    "quiz": [
      {
        "q": "No ECIES, qual destes o remetente precisa ter de antemão?",
        "options": [
          "A chave privada do destinatário",
          "Só a chave pública do destinatário",
          "Uma senha combinada com o destinatário",
          "Uma conexão ao vivo com o destinatário"
        ],
        "why": "O remetente gera o próprio par de chaves de uso único e faz ECDH com a chave pública do destinatário. Nada secreto é combinado antes."
      },
      {
        "q": "Uma ferramenta cifra 1.000 arquivos para o mesmo colega, mas reutiliza um único segredo efêmero e para todos. O que dá errado?",
        "options": [
          "Nada, e nunca é enviado",
          "Todo arquivo recebe a mesma chave AES, então uma chave vazada abre todos",
          "Os arquivos ficam maiores"
        ],
        "why": "Mesmo e e mesmo B dão o mesmo ponto comum e a mesma chave AES (e arriscam reutilizar nonce no GCM). O par precisa ser novo a cada mensagem."
      }
    ]
  }
});
