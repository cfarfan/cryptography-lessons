// Português (Brasil): lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "dh-paint": {
    "title": "Diffie–Hellman com tinta",
    "summary": "Ana e Ben combinam uma cor secreta pelo Wi-Fi do café enquanto Eve vê cada lata de tinta que eles mandam: misturar é fácil, desmisturar não.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "notebook no café"
      },
      "wifi": {
        "label": "Wi-Fi do café",
        "sub": "todos podem ouvir",
        "tag": "rede"
      },
      "ben": {
        "label": "Ben",
        "sub": "notebook no café"
      },
      "base": {
        "label": "Base pública",
        "sub": "amarelo · todos sabem"
      },
      "eve": {
        "label": "Eve",
        "sub": "copia cada mistura",
        "tag": "atacante"
      }
    },
    "edges": {
      "w-e": "cópia"
    },
    "steps": [
      {
        "title": "Dois estranhos, uma rede aberta",
        "text": [
          "Ana e Ben querem cifrar o chat, então precisam da mesma chave secreta. Eles nunca se viram, e tudo que mandam passa pelo Wi-Fi do café.",
          "Duas pessoas conseguem combinar um segredo enquanto todos escutam? Isso é a <b>troca de chaves</b>."
        ],
        "metrics": [
          {
            "label": "Segredo comum",
            "value": "nenhum ainda"
          },
          {
            "label": "Canal privado",
            "value": "nenhum"
          }
        ]
      },
      {
        "title": "Comece de uma cor pública",
        "text": [
          "Pense nos segredos como tinta. Os dois combinam, em público, uma <b>cor base</b>: amarelo.",
          "Nada está escondido ainda. Qualquer um no café pode saber a base."
        ],
        "flows": [
          "amarelo",
          "amarelo"
        ]
      },
      {
        "title": "Cada um mistura uma cor privada",
        "text": [
          "Ana adiciona uma <b>cor privada</b>, vermelho, que ela nunca envia. Ben adiciona azul. Ana agora tem laranja, Ben tem verde.",
          "Misturar leva um segundo. Separar uma mistura de volta nas suas cores é praticamente impossível."
        ],
        "takeaway": "Fácil num sentido, difícil de desfazer: essa assimetria é o truque todo.",
        "subs": {
          "ana": "vermelho secreto · laranja",
          "ben": "azul secreto · verde"
        }
      },
      {
        "title": "Troquem as misturas em público",
        "text": [
          "Eles mandam as misturas pelo Wi-Fi. Eve copia as duas: agora ela tem amarelo, laranja e verde.",
          "Tudo bem. Os <b>valores públicos</b> foram feitos para serem vistos."
        ],
        "subs": {
          "eve": "tem amarelo, laranja, verde"
        },
        "flows": [
          "laranja",
          "laranja",
          "verde",
          "verde",
          "copia"
        ]
      },
      {
        "title": "Adicione o seu segredo mais uma vez",
        "text": [
          "Ana despeja seu vermelho no verde de Ben. Ben despeja seu azul no laranja de Ana.",
          "As duas latas agora têm amarelo + vermelho + azul: o mesmo marrom. Esse marrom é o <b>segredo compartilhado</b>."
        ],
        "takeaway": "Mesmas três cores, ordem diferente, mesmo resultado.",
        "subs": {
          "ana": "verde + vermelho = marrom",
          "ben": "laranja + azul = marrom"
        },
        "metrics": [
          {
            "label": "Segredo comum",
            "value": "marrom"
          }
        ]
      },
      {
        "title": "Eve tem todas as latas, menos a certa",
        "text": [
          "Eve poderia misturar laranja e verde, mas isso tem dois amarelos: o tom errado. Para chegar ao marrom ela teria de tirar o vermelho ou o azul de uma mistura, e não consegue.",
          "No Diffie–Hellman real, a tinta são números e desmisturar é um <b>problema matemático difícil</b>."
        ],
        "takeaway": "Diffie–Hellman: publique misturas, guarde os ingredientes, os dois chegam a um segredo.",
        "subs": {
          "eve": "laranja + verde = tom errado"
        },
        "metrics": [
          {
            "label": "Segredo comum",
            "value": "marrom"
          },
          {
            "label": "Eve",
            "value": "travada"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Na versão com tinta, qual item Ana nunca pode mandar pelo Wi-Fi?",
        "options": [
          "O amarelo base",
          "A mistura laranja dela",
          "O vermelho privado dela",
          "A mistura verde de Ben"
        ],
        "why": "A base e as misturas são públicas por design. Só o ingrediente privado fica em casa; é dele que Eve precisaria."
      },
      {
        "q": "Por que Eve não pode só misturar as duas misturas públicas para obter o segredo?",
        "options": [
          "O resultado tem a base duas vezes, então é o valor errado",
          "Misturar é lento demais para ela",
          "O Wi-Fi cifra as misturas",
          "Ela não sabe a base"
        ],
        "why": "laranja + verde = amarelo + amarelo + vermelho + azul. O segredo precisa de exatamente uma base, então ela teria de desmisturar, que é o sentido difícil."
      }
    ]
  },
  "dh-numbers": {
    "title": "Diffie–Hellman com números",
    "summary": "A tinta vira potências modulares: com números de brinquedo p = 23 e g = 5, Ana e Ben chegam ao segredo 2, e Eve enfrenta um logaritmo discreto.",
    "nodes": {
      "params": {
        "label": "Parâmetros públicos",
        "sub": "p = 23 (primo) · g = 5"
      },
      "ana": {
        "label": "Ana",
        "sub": "privado a = 6"
      },
      "ben": {
        "label": "Ben",
        "sub": "privado b = 15"
      },
      "eve": {
        "label": "Eve",
        "sub": "sabe p e g",
        "tag": "atacante"
      }
    },
    "edges": {
      "a-b": "A = 8",
      "b-a": "B = 19",
      "a-e": "escutado",
      "b-e": "escutado"
    },
    "steps": [
      {
        "title": "Números públicos, números privados",
        "text": [
          "A tinta vira aritmética. Todos sabem um primo <code>p = 23</code> e uma base <code>g = 5</code>. São tamanhos de brinquedo para você conferir as contas.",
          "Ana escolhe um <b>expoente privado</b> <code>a = 6</code>; Ben escolhe <code>b = 15</code>. Nenhum dos dois é enviado."
        ],
        "metrics": [
          {
            "label": "p (brinquedo)",
            "value": "23"
          },
          {
            "label": "p real",
            "value": "2048+ bits"
          }
        ],
        "flows": [
          "p, g",
          "p, g"
        ]
      },
      {
        "title": "Misture: eleve g ao seu segredo",
        "text": [
          "Ana calcula <code>A = g^a mod p</code>: 5<sup>6</sup> = 15.625, e 15.625 mod 23 = 8. Ben obtém <code>B = 5^15 mod 23 = 19</code>.",
          "<b>mod p</b> guarda só o resto, então os números nunca passam de p e o expoente fica escondido."
        ],
        "subs": {
          "ana": "a = 6 · A = 8",
          "ben": "b = 15 · B = 19"
        },
        "callout": [
          "5⁶ = 15.625 → mod 23 = 8",
          "5¹⁵ mod 23 = 19"
        ]
      },
      {
        "title": "Troquem A e B às claras",
        "text": [
          "Ana envia 8, Ben envia 19. Eve grava os dois. Essas são as <b>chaves públicas</b> desta troca.",
          "Eve agora sabe p, g, A e B: tudo menos a e b."
        ],
        "subs": {
          "eve": "sabe 23, 5, 8, 19"
        },
        "flows": [
          null,
          null,
          "cópia",
          "cópia"
        ]
      },
      {
        "title": "Os dois chegam ao mesmo número",
        "text": [
          "Ana calcula <code>B^a = 19^6 mod 23 = 2</code>. Ben calcula <code>A^b = 8^15 mod 23 = 2</code>.",
          "Os dois são iguais a <code>g^(a·b) mod p</code>, só em ordem diferente. 2 é o <b>segredo compartilhado</b>; um hash dele vira a chave AES."
        ],
        "takeaway": "(g^b)^a = (g^a)^b: o mesmo segredo, calculado em cada lado.",
        "subs": {
          "ana": "19⁶ mod 23 = 2",
          "ben": "8¹⁵ mod 23 = 2"
        },
        "metrics": [
          {
            "label": "Segredo comum",
            "value": "2"
          },
          {
            "label": "Enviado pela rede",
            "value": "nunca"
          }
        ]
      },
      {
        "title": "Eve precisa desfazer uma potência",
        "text": [
          "Para obter o segredo, Eve precisa de a: o número com <code>5^a mod 23 = 8</code>. Achá-lo é o problema do <b>logaritmo discreto</b>.",
          "Com p = 23 ela simplesmente testa os 22 expoentes. Números de brinquedo caem na hora."
        ],
        "subs": {
          "eve": "achar a: 5^a mod 23 = 8"
        },
        "metrics": [
          {
            "label": "Tentativas com p = 23",
            "value": "≤ 22"
          }
        ],
        "callout": "5, 2, 10, 4, 20, 8 ✓ → a = 6"
      },
      {
        "title": "Tamanhos reais tornam isso inútil",
        "text": [
          "O Diffie–Hellman real usa um primo de <b>2048 bits</b> ou maior: um número de 617 dígitos. Nem os melhores algoritmos conhecidos tiram esse logaritmo em tempo útil.",
          "O Diffie–Hellman de curvas elípticas (X25519) dá a mesma segurança com chaves bem menores."
        ],
        "takeaway": "O Diffie–Hellman é seguro porque a exponenciação mod p é fácil e a inversa, o log discreto, não é.",
        "subs": {
          "eve": "p tem 617 dígitos: travada"
        },
        "metrics": [
          {
            "label": "p (real)",
            "value": "2048 bits"
          },
          {
            "label": "Segurança",
            "value": "≈ 112 bits"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Rodada de brinquedo: p = 23, g = 5, a de Ana = 2, b de Ben = 3. Qual é A, o valor que Ana envia?",
        "options": [
          "10",
          "2",
          "25",
          "8"
        ],
        "why": "A = g^a mod p = 5² mod 23 = 25 mod 23 = 2. O que se envia é o resto da divisão por p."
      },
      {
        "q": "Eve tem p, g, A e B. Que problema ela precisa resolver para obter o segredo compartilhado?",
        "options": [
          "Fatorar p em primos",
          "Achar a a partir de g^a mod p = A (logaritmo discreto)",
          "Inverter uma função de hash",
          "Adivinhar a chave AES direto"
        ],
        "why": "Saber a (ou b) permite calcular o segredo. Recuperar um expoente de g^a mod p é o problema do log discreto, inviável com 2048 bits."
      }
    ]
  },
  "mitm": {
    "title": "O man in the middle",
    "summary": "Num hotspot falso de hotel, Mallory faz uma troca Diffie–Hellman com Ana e outra com Ben, e lê tudo no meio, até Ben assinar a sua metade.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "envia A"
      },
      "mal": {
        "label": "Mallory",
        "sub": "controla o hotspot",
        "tag": "atacante"
      },
      "ben": {
        "label": "Ben",
        "sub": "envia B"
      },
      "cert": {
        "label": "Certificado de Ben",
        "sub": "garante a chave dele"
      }
    },
    "edges": {
      "c-a": "verifica"
    },
    "steps": [
      {
        "title": "A metade de Ana vai para o lugar errado",
        "text": [
          "Ana entra no Wi-Fi \"Hotel_Guest\". É o notebook de Mallory. Ana inicia um Diffie–Hellman com Ben e envia seu valor A.",
          "O Diffie–Hellman puro é <b>sem autenticação</b>: nada em A ou B diz quem o enviou."
        ],
        "metrics": [
          {
            "label": "Prova de quem enviou A",
            "value": "nenhuma"
          }
        ],
        "flows": [
          "A"
        ]
      },
      {
        "title": "Mallory se passa por Ana",
        "text": [
          "Mallory guarda A e manda a Ben seu próprio valor, M, como se viesse de Ana.",
          "Ben não tem como distinguir M de um A real: os dois são só números. Essa <b>substituição</b> é o centro do ataque."
        ],
        "subs": {
          "ben": "acha que M é de Ana"
        },
        "flows": [
          "M (como Ana)"
        ]
      },
      {
        "title": "Mallory se passa por Ben",
        "text": [
          "Ben responde com B. Mallory o guarda e manda M a Ana como se fosse de Ben.",
          "Cada lado termina uma <b>troca que parece normal</b>. Nenhum erro aparece em lugar nenhum."
        ],
        "subs": {
          "ana": "acha que M é de Ben"
        },
        "flows": [
          "B",
          "M (como Ben)"
        ]
      },
      {
        "title": "Duas chaves, uma no meio",
        "text": [
          "Ana compartilha a chave K1 com Mallory; Ben compartilha K2 com Mallory. Ana e Ben não compartilham nada.",
          "Mallory tem as duas chaves: ela é o <b>man in the middle</b>."
        ],
        "takeaway": "A matemática funcionou perfeitamente. Só rodou com a pessoa errada.",
        "subs": {
          "ana": "chave K1 (com Mallory)",
          "ben": "chave K2 (com Mallory)",
          "mal": "tem K1 e K2"
        },
        "metrics": [
          {
            "label": "Chaves criadas",
            "value": "2"
          },
          {
            "label": "Comuns a Ana e Ben",
            "value": "0"
          }
        ]
      },
      {
        "title": "Decifra, lê, recifra, repassa",
        "text": [
          "Ana envia uma mensagem com K1. Mallory a decifra, lê ou edita, cifra de novo com K2 e repassa.",
          "Os dois lados veem um chat cifrado funcionando. Esse <b>repasse</b> silencioso pode durar horas."
        ],
        "flows": [
          "mensagem K1",
          "mensagem K2"
        ],
        "callout": "\"O código da porta é 4417\": lido e repassado"
      },
      {
        "title": "A solução: Ben assina a metade dele",
        "text": [
          "Ben assina B com uma chave privada de longo prazo, e seu <b>certificado</b> diz a Ana qual chave é mesmo dele. Mallory não consegue assinar M como Ben, então Ana o rejeita.",
          "Assinaturas e certificados vêm nas etapas 10 e 11."
        ],
        "takeaway": "A troca de chaves dá sigilo; só a autenticação diz com quem você o compartilha.",
        "subs": {
          "ana": "rejeita M: Ben não assinou",
          "ben": "assina B"
        },
        "metrics": [
          {
            "label": "Prova de quem enviou B",
            "value": "assinatura"
          }
        ],
        "flows": [
          "chave de Ben",
          "M, assinatura ruim"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Uma troca Diffie–Hellman termina sem erros nos dois lados. O que isso prova?",
        "options": [
          "Ninguém estava escutando",
          "Cada lado compartilha uma chave com alguém, não necessariamente um com o outro",
          "A chave compartilhada tem 2048 bits",
          "A conexão é autenticada"
        ],
        "why": "Um man in the middle produz duas trocas perfeitamente válidas. Sem assinaturas, o sucesso não diz nada sobre quem está do outro lado."
      },
      {
        "q": "Qual mudança barra o man in the middle?",
        "options": [
          "Usar um primo p maior",
          "Fazer a troca duas vezes",
          "Calcular o hash do segredo antes de usar",
          "Assinar os valores DH com uma chave que o outro lado pode verificar"
        ],
        "why": "O ataque troca os valores públicos. Uma assinatura ligada a uma identidade conhecida torna a troca detectável; números maiores ou hashes extras não."
      }
    ]
  }
});
