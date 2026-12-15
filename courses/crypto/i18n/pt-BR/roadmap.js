// Português (Brasil): roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Início",
      "phase": "Início",
      "intro": [
        "A criptografia oferece algumas promessas distintas, e cada ferramenta cumpre só algumas delas. Confundi-las é o erro mais comum.",
        "• **Confidencialidade**: só as pessoas certas conseguem ler (criptografia).",
        "• **Integridade**: ninguém mudou nada no caminho (hashes, MACs).",
        "• **Autenticidade**: veio mesmo de quem diz ter enviado (MACs, assinaturas).",
        "• Os algoritmos são públicos; só a **chave** é secreta (princípio de Kerckhoffs)."
      ]
    },
    "step-1": {
      "title": "Hashes",
      "phase": "Integridade",
      "intro": [
        "Um **hash criptográfico** transforma qualquer entrada numa impressão digital curta e de tamanho fixo. É rápido de calcular e, na prática, impossível de inverter ou de colidir.",
        "• Mesma entrada, mesmo digest; um bit alterado muda cerca de metade da saída.",
        "• A segurança contra colisões é só metade do tamanho da saída (o limite do aniversário).",
        "• MD5 e SHA-1 estão quebrados para colisões; use SHA-256, SHA-3 ou BLAKE2."
      ]
    },
    "step-2": {
      "title": "MACs",
      "phase": "Integridade",
      "intro": [
        "Um hash não prova nada sobre quem enviou a mensagem: qualquer um pode recalculá-lo. Um **MAC** mistura uma chave secreta, então só quem tem a chave produz uma tag válida.",
        "• Use HMAC (ou a tag embutida de uma cifra), nunca um hash(chave + mensagem) caseiro.",
        "• Verifique tags com uma comparação em tempo constante.",
        "• Um MAC prova integridade e origem entre partes que compartilham uma chave."
      ]
    },
    "step-3": {
      "title": "Senhas",
      "phase": "Integridade",
      "intro": [
        "Senhas são segredos de baixa entropia que as pessoas reutilizam. Quando um banco de dados vaza, o jeito como você as guardou decide se os atacantes recuperam milhões ou quase nenhuma.",
        "• Nunca guarde senhas nem hashes rápidos delas.",
        "• Adicione um **salt** aleatório e único por usuário.",
        "• Use um hash de senha lento: Argon2id ou scrypt (memory-hard), senão bcrypt."
      ]
    },
    "step-4": {
      "title": "Aleatoriedade",
      "phase": "Chaves",
      "intro": [
        "Toda chave, nonce e token começa como bits aleatórios. Se um atacante consegue prevê-los, nem a cifra mais forte ajuda.",
        "• Use o **CSPRNG** do sistema operacional, nunca um PRNG de uso geral.",
        "• A força é contada em bits de entropia: cada bit dobra os palpites."
      ]
    },
    "step-5": {
      "title": "Troca de chaves",
      "phase": "Chaves",
      "intro": [
        "Duas partes que nunca se viram podem combinar um segredo compartilhado enquanto todo mundo escuta. O **Diffie–Hellman** tornou isso possível, e ele está em quase toda conexão segura.",
        "• Cada lado guarda um número privado e publica um valor derivado dele.",
        "• Os dois chegam ao mesmo segredo; quem escuta teria de resolver um logaritmo discreto.",
        "• Troca de chaves sem autenticação cai diante de um man-in-the-middle."
      ]
    },
    "step-6": {
      "title": "Cifras simétricas",
      "phase": "Criptografia",
      "intro": [
        "Uma **cifra simétrica** usa a mesma chave para cifrar e decifrar. É rápida o bastante para gigabytes, por isso carrega quase todos os dados cifrados.",
        "• O AES cifra blocos de 16 bytes; um **modo** decide como os blocos se encadeiam.",
        "• O ECB vaza padrões; CTR e GCM precisam de um nonce único por mensagem.",
        "• Reutilizar um nonce com a mesma chave pode expor o texto claro."
      ]
    },
    "step-7": {
      "title": "Criptografia autenticada",
      "phase": "Criptografia",
      "intro": [
        "Cifrar esconde os dados, mas não impede adulteração. A **criptografia autenticada** (AEAD) adiciona uma tag, então qualquer mudança no texto cifrado é rejeitada antes de decifrar.",
        "• Use AES-GCM ou ChaCha20-Poly1305, não um modo puro.",
        "• Mensagens de erro e tempo de resposta podem vazar o texto claro (padding oracles)."
      ]
    },
    "step-8": {
      "title": "RSA",
      "phase": "Chave pública",
      "intro": [
        "O **RSA** dá a todos uma chave pública para cifrar e guarda a chave privada para decifrar. Sua segurança depende de quão difícil é fatorar um número enorme.",
        "• RSA puro ('de livro') é determinístico e inseguro; use padding OAEP.",
        "• O RSA é lento, então ele protege uma pequena chave aleatória e o AES cifra os dados."
      ]
    },
    "step-9": {
      "title": "Curvas elípticas",
      "phase": "Chave pública",
      "intro": [
        "A **criptografia de curvas elípticas** dá a mesma segurança do RSA com chaves bem menores: uma chave de curva de 256 bits é tão forte quanto uma chave RSA de 3072 bits.",
        "• Multiplicar um ponto por um número é fácil; desfazer isso, não.",
        "• ECDH (X25519) combina chaves; ECIES cifra para uma chave pública."
      ]
    },
    "step-10": {
      "title": "Assinaturas",
      "phase": "Chave pública",
      "intro": [
        "Uma **assinatura digital** é feita com uma chave privada e conferida com a chave pública. Qualquer um pode verificá-la, ninguém mais consegue forjá-la, e mudar um byte a quebra.",
        "• RSA, ECDSA e EdDSA assinam um hash da mensagem.",
        "• O ECDSA precisa de um nonce secreto novo por assinatura; o Ed25519 o deriva com segurança."
      ]
    },
    "step-11": {
      "title": "No mundo real",
      "phase": "Protocolos",
      "intro": [
        "Sistemas reais combinam as peças: certificados ligam nomes a chaves, o TLS junta troca de chaves, assinaturas e AEAD num só handshake, e códigos de uso único reaproveitam o HMAC.",
        "• Um navegador confia num site por uma cadeia de certificados assinados.",
        "• O TLS 1.3 monta uma conexão cifrada em uma ida e volta."
      ]
    },
    "step-12": {
      "title": "Identidade e mídia",
      "phase": "Protocolos",
      "intro": [
        "Fazer login, conceder acesso e proteger um filme reaproveitam as mesmas ferramentas: assinaturas, desafios aleatórios, hashes e AES.",
        "• Uma passkey assina um desafio novo com uma chave por site, então não há senha para roubar com phishing ou vazar.",
        "• O OAuth dá a um app um access token limitado e de vida curta em vez da sua senha; o PKCE amarra o código de uso único ao app que o pediu.",
        "• O OpenID Connect adiciona um ID token: um JWT assinado que diz quem você é, e que o app precisa verificar antes de confiar nele.",
        "• O DRM de vídeo cifra um filme uma vez com AES e entrega a cada player a chave do conteúdo numa licença embrulhada para o seu dispositivo."
      ]
    },
    "step-13": {
      "title": "Pós-quântica",
      "phase": "Protocolos",
      "intro": [
        "Um computador quântico grande quebraria RSA e curvas elípticas, mas não AES-256 nem SHA-256. Dados gravados hoje podem ser decifrados depois, então a migração já começou.",
        "• O NIST padronizou o ML-KEM (troca de chaves) e o ML-DSA (assinaturas) em 2024.",
        "• Navegadores combinam X25519 com ML-KEM, então quebrar só um deles não basta."
      ]
    }
  }
});
