// Português (Brasil): lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "quantum-threat": {
    "title": "O que um computador quântico quebra",
    "summary": "Tráfego gravado em 2025 pode ser aberto anos depois: o algoritmo de Shor quebra a troca de chaves, enquanto o de Grover mal arranha o AES-256.",
    "nodes": {
      "conn": {
        "label": "Sessão TLS",
        "sub": "X25519 + AES-256-GCM",
        "tag": "2025"
      },
      "eve": {
        "label": "Gravador",
        "sub": "guarda tráfego cifrado",
        "tag": "atacante"
      },
      "qc": {
        "label": "Computador quântico",
        "sub": "grande, com correção de erros",
        "tag": "futuro"
      },
      "kx": {
        "label": "Troca X25519",
        "sub": "RSA e ECC também",
        "tag": "chave pública"
      },
      "aes": {
        "label": "AES-256",
        "sub": "cifra simétrica",
        "tag": "simétrica"
      },
      "plain": {
        "label": "Texto claro",
        "sub": "e-mails, prontuários, chats"
      }
    },
    "edges": {
      "c-e": "cópia",
      "e-q": "gravação",
      "q-k": "Shor",
      "q-a": "Grover",
      "k-p": "chave de sessão"
    },
    "steps": [
      {
        "title": "Seguro hoje",
        "text": [
          "A sessão TLS do portal de um hospital usa X25519 para combinar uma chave e AES-256-GCM para os dados.",
          "Quebrar qualquer um num computador normal leva cerca de 2¹²⁸ passos ou mais: muito além de qualquer atacante <b>clássico</b>."
        ],
        "metrics": [
          {
            "label": "Ataque clássico",
            "value": "≥ 2¹²⁸ passos"
          }
        ]
      },
      {
        "title": "Colha agora",
        "text": [
          "Um atacante não consegue ler o tráfego, então simplesmente o grava. Armazenamento é barato e paciente.",
          "Isso é <b>harvest now, decrypt later</b> (colha agora, decifre depois): a gravação de 2025 espera uma ferramenta melhor."
        ],
        "subs": {
          "eve": "gravado em 2025"
        },
        "flows": [
          "texto cifrado"
        ]
      },
      {
        "title": "Shor quebra a troca de chaves",
        "text": [
          "Um computador quântico grande rodando o <b>algoritmo de Shor</b> resolve fatoração e logaritmos discretos, inclusive em curvas elípticas, de forma eficiente.",
          "RSA, X25519, ECDSA: todo esquema de chave pública visto até aqui neste curso cai. A troca de chaves gravada entrega o seu segredo."
        ],
        "subs": {
          "kx": "quebrada por Shor"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "quebrados"
          }
        ],
        "flows": [
          "gravação",
          "Shor"
        ]
      },
      {
        "title": "Grover só corta o AES pela metade",
        "text": [
          "O <b>algoritmo de Grover</b> acelera a busca por força bruta, mas só por uma raiz quadrada. Uma chave de 256 bits ainda exige cerca de 2¹²⁸ passos quânticos.",
          "AES-256 e SHA-256 continuam seguros. O AES-128 cai para 2⁶⁴ no papel, um motivo para preferir chaves de 256 bits."
        ],
        "takeaway": "O quântico quebra a matemática de chave pública; a criptografia simétrica só precisa de chaves maiores.",
        "subs": {
          "aes": "ainda ~2¹²⁸ passos"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "quebrados"
          },
          {
            "label": "AES-256",
            "value": "restam ~2¹²⁸"
          }
        ],
        "flows": [
          "Grover"
        ]
      },
      {
        "title": "Decifre depois",
        "text": [
          "O AES ser forte não ajuda: a chave AES saiu da troca quebrada, então o atacante só a deriva e lê o tráfego de 2025.",
          "Dados que precisam ficar secretos por mais de 10 anos estão em risco <b>hoje</b>, então a troca de chaves precisa migrar para pós-quântica primeiro."
        ],
        "takeaway": "Tráfego gravado é tão seguro quanto a sua troca de chaves. Corrija a troca de chaves primeiro.",
        "subs": {
          "plain": "tráfego de 2025, legível"
        },
        "flows": [
          "chave AES"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Qual destes um computador quântico grande ameaça mais?",
        "options": [
          "Criptografia de arquivos com AES-256",
          "Hashes SHA-256",
          "Uma troca de chaves ECDH gravada no ano passado",
          "Uma senha aleatória de 30 caracteres"
        ],
        "why": "O algoritmo de Shor quebra de vez a matemática de curvas elípticas e do RSA. O de Grover só tira a raiz quadrada da força bruta, então chaves simétricas e hashes de 256 bits mantêm uma boa margem."
      },
      {
        "q": "Computadores quânticos grandes o bastante para rodar Shor ainda não existem. Por que migrar para troca de chaves pós-quântica agora?",
        "options": [
          "Porque o AES vai quebrar primeiro",
          "Porque o tráfego gravado hoje pode ser decifrado quando eles existirem",
          "Porque computadores clássicos já rodam Shor"
        ],
        "why": "Harvest now, decrypt later: tudo que precisa continuar secreto depois da chegada de uma máquina dessas já está exposto se foi gravado."
      }
    ]
  },
  "ml-kem": {
    "title": "ML-KEM e troca de chaves híbrida",
    "summary": "Navegadores agora mandam um share X25519 e uma chave ML-KEM-768 no mesmo ClientHello, então um atacante teria de quebrar os dois.",
    "nodes": {
      "browser": {
        "label": "Navegador",
        "sub": "ClientHello"
      },
      "server": {
        "label": "Servidor web",
        "sub": "ServerHello"
      },
      "kem": {
        "label": "ML-KEM-768",
        "sub": "KEM baseado em reticulados",
        "tag": "FIPS 203"
      },
      "comb": {
        "label": "Combinar",
        "sub": "os dois segredos → HKDF",
        "tag": "híbrido"
      }
    },
    "edges": {
      "c-s": "chave de encaps.",
      "s-c": "texto cifrado"
    },
    "steps": [
      {
        "title": "Um novo padrão: ML-KEM",
        "text": [
          "Em agosto de 2024, o NIST publicou o FIPS 203: o <b>ML-KEM</b>, uma troca de chaves baseada em problemas de reticulados (lattices) que nenhum algoritmo quântico conhecido resolve de forma eficiente.",
          "O ML-KEM-768, o tamanho do meio, é o que os navegadores usam."
        ],
        "metrics": [
          {
            "label": "Padrão",
            "value": "FIPS 203"
          },
          {
            "label": "Ano",
            "value": "2024"
          }
        ]
      },
      {
        "title": "Como um KEM funciona",
        "text": [
          "O navegador manda uma chave de encapsulamento. O servidor escolhe um segredo aleatório e o tranca num texto cifrado com essa chave; só o navegador consegue destrancá-lo.",
          "Isso é um <b>mecanismo de encapsulamento de chave</b> (KEM): os dois terminam com o mesmo segredo de 32 bytes."
        ],
        "subs": {
          "browser": "desencapsula → 32 B",
          "server": "encapsula → 32 B"
        },
        "flows": [
          "chave",
          "texto cifrado"
        ]
      },
      {
        "title": "O preço: tamanho",
        "text": [
          "Uma chave de encapsulamento ML-KEM-768 tem 1.184 bytes e o texto cifrado 1.088. O X25519 manda 32 bytes em cada sentido.",
          "O handshake cresce mais de 2 KB, e o ClientHello pode não caber mais num só pacote. Calcular é rápido; o custo é <b>banda</b>."
        ],
        "labels": {
          "c-s": "1.184 B",
          "s-c": "1.088 B"
        },
        "metrics": [
          {
            "label": "Chave ML-KEM",
            "value": "1.184 B"
          },
          {
            "label": "Texto cifrado",
            "value": "1.088 B"
          },
          {
            "label": "X25519",
            "value": "32 B"
          }
        ],
        "flows": [
          "1.184 B",
          "1.088 B"
        ]
      },
      {
        "title": "Híbrido: mande os dois",
        "text": [
          "Navegadores usam <b>X25519MLKEM768</b>: um key share com uma chave ML-KEM e um ponto X25519 (1.216 bytes), respondido com 1.120.",
          "Cada lado obtém dois segredos e passa os dois pela HKDF."
        ],
        "labels": {
          "c-s": "1.216 B",
          "s-c": "1.120 B"
        },
        "flows": [
          "ML-KEM + X25519",
          "ct + X25519",
          null,
          null
        ]
      },
      {
        "title": "Quebre os dois, ou não leve nada",
        "text": [
          "Um computador quântico quebra o X25519, mas não o ML-KEM. Uma falha surpresa no jovem ML-KEM ainda deixa o X25519 de pé.",
          "A chave de sessão continua segura a menos que <b>os dois</b> caiam. Os principais navegadores ativaram isso por padrão a partir de 2024."
        ],
        "takeaway": "Troca de chaves híbrida: matemática nova para o futuro, matemática comprovada como rede de segurança.",
        "subs": {
          "comb": "seguro se um resistir"
        },
        "metrics": [
          {
            "label": "Atacante quântico",
            "value": "barrado"
          },
          {
            "label": "Falha no ML-KEM",
            "value": "coberta"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Por que os navegadores combinam X25519 com ML-KEM em vez de trocar só para ML-KEM?",
        "options": [
          "O ML-KEM é lento demais para calcular",
          "Se o ML-KEM tiver uma falha, o X25519 ainda protege a sessão",
          "O X25519 é seguro contra quânticos",
          "O TLS exige duas trocas de chaves"
        ],
        "why": "Híbrido significa que um atacante precisa quebrar os dois. O X25519 é bem estudado contra ataques clássicos; o ML-KEM cobre o quântico."
      },
      {
        "q": "Mais ou menos quantas vezes maior é o key share híbrido do cliente em relação ao X25519 puro?",
        "options": [
          "Cerca de 2×",
          "Cerca de 10×",
          "Cerca de 38×",
          "Do mesmo tamanho"
        ],
        "why": "Só a chave de encapsulamento ML-KEM-768 tem 1.184 bytes; some o ponto X25519 de 32 bytes e o share fica com 1.216 bytes: 38 vezes os 32 bytes do X25519 sozinho."
      }
    ]
  }
});
