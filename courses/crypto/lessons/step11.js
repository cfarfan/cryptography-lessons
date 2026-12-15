// Step 11: In the Real World
window.LESSONS.push({
  id: 'certificates',
  step: 11,
  title: 'Certificates and the chain of trust',
  summary: 'A browser opening bank.example checks a chain of signed certificates up to a root it already trusts, and a forged certificate breaks the chain.',
  nodes: [
    { id: 'browser', label: 'Browser', sub: 'opening bank.example', kind: 'client', icon: 'laptop', x: 140, y: 270, w: 200 },
    { id: 'leaf', label: 'bank.example', sub: 'name + public key', kind: 'data', tag: 'leaf cert', icon: 'receipt', x: 480, y: 100, w: 230, hide: 4 },
    { id: 'forged', label: 'bank.example', sub: 'attacker\'s key', kind: 'external', tag: 'forged cert', icon: 'mask', x: 480, y: 100, w: 230, appear: 4 },
    { id: 'inter', label: 'Issuing CA', sub: 'signs site certs', kind: 'data', tag: 'intermediate', icon: 'building', x: 480, y: 270, w: 230, appear: 1 },
    { id: 'root', label: 'Root CA', sub: 'signs intermediates', kind: 'data', tag: 'root cert', icon: 'shield', x: 480, y: 440, w: 230, appear: 2 },
    { id: 'store', label: 'OS trust store', sub: '~150 built-in roots', kind: 'data', icon: 'database', x: 820, y: 440, w: 220, appear: 2 },
  ],
  edges: [
    { id: 'l-b', from: 'leaf', to: 'browser', label: 'from server' },
    { id: 'l-i', from: 'leaf', to: 'inter', label: 'signed by', appear: 1 },
    { id: 'i-r', from: 'inter', to: 'root', label: 'signed by', appear: 2 },
    { id: 'r-s', from: 'root', to: 'store', label: 'listed?', dashed: true, appear: 2 },
    { id: 'f-b', from: 'forged', to: 'browser', appear: 4 },
    { id: 'f-s', from: 'forged', to: 'store', label: 'issuer?', dashed: true, appear: 4 },
  ],
  steps: [
    {
      title: 'Whose public key is this?',
      text: [
        'You open bank.example and the server sends a public key. On café Wi-Fi, an attacker could send their own instead.',
        'So the key arrives inside a <b>certificate</b>: the name, the public key and dates, signed by a certificate authority (CA).',
      ],
      focus: ['browser', 'leaf', 'l-b'],
      flows: [{ edge: 'l-b', label: 'cert' }],
      states: { browser: 'pulse' },
    },
    {
      title: 'Check the signature on it',
      text: [
        'The certificate says who signed it: an <b>intermediate CA</b>. The server sends that CA\'s certificate too.',
        'The browser verifies the leaf\'s signature with the intermediate\'s public key. It matches.',
      ],
      focus: ['leaf', 'inter', 'l-i'],
      flows: [{ edge: 'l-i', label: 'verify', tone: 'good' }],
      states: { leaf: 'good' },
    },
    {
      title: 'Climb to a root you already trust',
      text: [
        'The intermediate was in turn signed by a root CA. The browser verifies that signature too.',
        'The root\'s certificate is already in the OS trust store, installed with the system, not fetched from the network. That root is the <b>trust anchor</b>.',
      ],
      focus: ['inter', 'root', 'store', 'i-r', 'r-s'],
      flows: [{ edge: 'i-r', label: 'verify', tone: 'good' }, { edge: 'r-s', label: 'found', tone: 'good', delay: 0.8 }],
      states: { leaf: 'good', inter: 'good', root: 'good', store: 'good' },
      metrics: [{ label: 'Chain', value: '3 certs', tone: 'info' }, { label: 'Trusted roots', value: '~150', tone: 'info' }],
    },
    {
      title: 'Then the details',
      text: [
        'A valid <b>chain of trust</b> is not enough. The name must match bank.example, today must be inside the validity dates, and the certificate must not be revoked.',
        'All pass: the browser uses this public key for the handshake.',
      ],
      focus: ['browser', 'leaf', 'inter', 'root', 'l-b', 'l-i', 'i-r'],
      states: { browser: 'good', leaf: 'good', inter: 'good', root: 'good' },
      callout: { node: 'leaf', text: 'name OK · valid 90 days · not revoked' },
      takeaway: 'Each certificate is vouched for by the one above it, up to a root you already hold.',
    },
    {
      title: 'A forged certificate fails',
      text: [
        'An attacker makes a certificate for bank.example with their own key and signs it with their own CA.',
        'That issuer is in no trust store, so the chain never reaches a <b>trusted root</b>. The browser stops with a full-page warning.',
      ],
      focus: ['forged', 'browser', 'store', 'f-b', 'f-s'],
      flows: [{ edge: 'f-b', label: 'fake cert', tone: 'bad' }, { edge: 'f-s', label: 'not found', tone: 'bad', delay: 0.8 }],
      states: { forged: 'bad', browser: 'warn' },
      subs: { browser: 'connection blocked' },
      callout: { node: 'browser', text: 'Your connection is not private', below: true },
      metrics: [{ label: 'Chain to root', value: 'none', tone: 'bad' }],
    },
  ],
  quiz: [
    {
      q: 'Why can\'t the root CA\'s certificate simply be sent by the server, like the intermediate?',
      options: ['It is too large to send', 'Anything the server sends could come from an attacker; the anchor must already be on your device', 'Roots are secret', 'Browsers do not support three certificates'],
      answer: 1,
      why: 'Trust has to start somewhere the attacker cannot touch. The trust store ships with the OS or browser, so the chain ends at a key you already have.',
    },
    {
      q: 'You open bank.example and get a valid, unexpired certificate for shop.example that chains to a trusted root. What does the browser do?',
      options: ['Accepts it: the chain and signatures are valid', 'Rejects it: the name in the certificate must match the site', 'Accepts it if both sites use the same CA', 'Asks the root CA online to vouch for it'],
      answer: 1,
      why: 'A real certificate for another site proves nothing about this one. The browser checks the name as well as the signatures, the dates and revocation; any one failing breaks the connection.',
    },
  ],
  readMore: [
    { title: 'Digital certificates – example', url: 'https://cryptobook.nakov.com/more-cryptographic-concepts/digital-certificates-example' },
  ],
});

window.LESSONS.push({
  id: 'tls13-handshake',
  step: 11,
  title: 'The TLS 1.3 handshake',
  summary: 'A browser opens shop.example: key shares in the first two messages, a certificate and a signature, and the first request goes out after one round trip.',
  nodes: [
    { id: 'browser', label: 'Browser', sub: 'opening shop.example', kind: 'client', icon: 'laptop', x: 140, y: 270, w: 200 },
    { id: 'server', label: 'Web server', sub: 'shop.example', kind: 'service', icon: 'server', x: 820, y: 270, w: 200 },
    { id: 'keys', label: 'Same secret', sub: 'X25519 → HKDF → keys', kind: 'service', tag: 'both sides', icon: 'key', x: 480, y: 450, w: 230, appear: 1 },
    { id: 'cert', label: 'Certificate', sub: 'shop.example, CA-signed', kind: 'data', icon: 'receipt', x: 820, y: 90, w: 220, appear: 2 },
  ],
  edges: [
    { id: 'c-s', from: 'browser', to: 'server', label: 'ClientHello', bend: -60 },
    { id: 's-c', from: 'server', to: 'browser', label: 'ServerHello', bend: -60, appear: 1 },
    { id: 'b-k', from: 'browser', to: 'keys', dashed: true, appear: 1 },
    { id: 's-k', from: 'server', to: 'keys', dashed: true, appear: 1 },
    { id: 'ce-s', from: 'cert', to: 'server', dashed: true, appear: 2 },
  ],
  steps: [
    {
      title: 'ClientHello brings a key share',
      text: [
        'The browser opens shop.example, 50 ms away. Its first message lists the ciphers it supports and already includes an X25519 <b>key share</b>: a 32-byte public point.',
        'It guesses the server will pick X25519, so no extra round trip is needed.',
      ],
      focus: ['browser', 'server', 'c-s'],
      flows: [{ edge: 'c-s', label: 'hello + share' }],
      metrics: [{ label: 'Round trip', value: '50 ms', tone: 'info' }],
    },
    {
      title: 'ServerHello: both now share a secret',
      text: [
        'The server picks AES-128-GCM, replies with its own key share, and both sides compute the same ECDHE secret.',
        'HKDF turns it into <b>handshake keys</b>. Everything after ServerHello is encrypted.',
      ],
      focus: ['browser', 'server', 'keys', 's-c', 'b-k', 's-k'],
      flows: [{ edge: 's-c', label: 'share' }, { edge: 'b-k', tone: 'good', delay: 0.8 }, { edge: 's-k', tone: 'good', delay: 0.8 }],
      states: { keys: 'good' },
    },
    {
      title: 'The server proves who it is',
      text: [
        'In the same flight the server sends its certificate and <b>CertificateVerify</b>: a signature over the whole handshake so far, made with the certificate\'s private key.',
        'A Finished MAC seals the transcript.',
      ],
      focus: ['cert', 'server', 'browser', 'ce-s', 's-c'],
      flows: [{ edge: 'ce-s', label: 'cert' }, { edge: 's-c', label: 'cert + sig + Finished', delay: 0.6 }],
      labels: { 's-c': 'encrypted' },
      states: { cert: 'good' },
    },
    {
      title: 'One round trip, then the request',
      text: [
        'The browser checks the certificate chain and the signature, then sends its own Finished together with the first HTTP request.',
        'Data flows after just <b>one round trip</b> (TLS 1.2 needed two).',
      ],
      focus: ['browser', 'server', 'c-s'],
      flows: [{ edge: 'c-s', label: 'Finished + GET', tone: 'good' }],
      labels: { 'c-s': 'encrypted' },
      states: { browser: 'good' },
      metrics: [{ label: 'TLS 1.3', value: '1 RTT · 50 ms', tone: 'good' }, { label: 'TLS 1.2', value: '2 RTT · 100 ms', tone: 'warn' }],
      takeaway: 'Key shares ride in the first two messages, so the handshake costs one round trip.',
    },
    {
      title: 'AEAD traffic, keys thrown away',
      text: [
        'Pages now flow under <b>AEAD</b> (AES-GCM or ChaCha20-Poly1305) with traffic keys from the same secret.',
        'The ECDHE secrets are deleted after the handshake, so recordings stay safe even if the server\'s key leaks later.',
      ],
      focus: ['browser', 'server', 'keys', 'c-s', 's-c'],
      flows: [{ edge: 's-c', label: 'page', tone: 'good' }, { edge: 'c-s', label: 'GET', tone: 'good', delay: 0.8 }],
      states: { browser: 'good', server: 'good', keys: 'good' },
      subs: { keys: 'ECDHE secrets deleted' },
      metrics: [{ label: 'Forward secrecy', value: 'always', tone: 'good' }],
    },
  ],
  quiz: [
    {
      q: 'Why can a TLS 1.3 client send its first HTTP request after only one round trip?',
      options: ['It skips the certificate check', 'It sends its key share in ClientHello, so keys exist as soon as ServerHello arrives', 'It reuses the server\'s private key', 'It sends the request unencrypted'],
      answer: 1,
      why: 'The key exchange piggybacks on the hello messages. After one round trip both sides have keys and the server has proved its identity.',
    },
    {
      q: 'What does CertificateVerify prove that the certificate alone does not?',
      options: ['That the CA is trusted', 'That the server holds the private key for the certificate, right now, for this handshake', 'That the site is not malicious'],
      answer: 1,
      why: 'Anyone can copy a public certificate. Only the real server can sign this handshake\'s transcript with the matching private key.',
    },
  ],
  readMore: [
    { title: 'TLS – example', url: 'https://cryptobook.nakov.com/more-cryptographic-concepts/tls-example' },
    { title: 'RFC 8446: TLS 1.3', url: 'https://www.rfc-editor.org/rfc/rfc8446' },
  ],
});

window.LESSONS.push({
  id: 'totp',
  step: 11,
  title: 'One-time passwords (TOTP)',
  summary: 'An authenticator app and a login server compute the same 6-digit code from a shared secret and the clock, without talking to each other.',
  nodes: [
    { id: 'phone', label: 'Authenticator', sub: 'your phone app', kind: 'user', icon: 'mobile', x: 140, y: 270, w: 210 },
    { id: 'server', label: 'Login server', sub: 'has the same secret', kind: 'service', icon: 'server', x: 820, y: 270, w: 210 },
    { id: 'secret', label: 'Shared secret', sub: '20 random bytes', kind: 'data', icon: 'key', x: 480, y: 90, w: 210 },
    { id: 'clock', label: 'Clock', sub: 'T = ⌊unix time / 30⌋', kind: 'tool', icon: 'clock', x: 480, y: 450, w: 230, appear: 1 },
  ],
  edges: [
    { id: 'qr', from: 'server', to: 'phone', label: 'QR code, once', dashed: true, bend: 60, hide: 1 },
    { id: 'p-s', from: 'phone', to: 'server', label: 'typed code', appear: 3 },
    { id: 'c-p', from: 'clock', to: 'phone', label: 'T', dashed: true, appear: 1 },
    { id: 'c-s', from: 'clock', to: 'server', label: 'T', dashed: true, appear: 1 },
  ],
  steps: [
    {
      title: 'Set up once: share a secret',
      text: [
        'When you turn on 2FA, the server creates a random 20-byte secret and shows it as a QR code. Your app scans and stores it.',
        'Now both sides hold the same <b>shared secret</b>. This is the only time it travels.',
      ],
      focus: ['server', 'phone', 'secret', 'qr'],
      flows: [{ edge: 'qr', label: 'secret' }],
      states: { secret: 'pulse' },
      metrics: [{ label: 'Secret', value: '20 B', tone: 'info' }],
    },
    {
      title: 'Both read the clock',
      text: [
        'Each side divides the current Unix time by 30 and drops the remainder. That number is the <b>time step</b> T.',
        'At 1,765,000,000 s, T = 58,833,333 on the phone and on the server alike.',
      ],
      focus: ['clock', 'phone', 'server', 'c-p', 'c-s'],
      flows: [{ edge: 'c-p', label: 'T' }, { edge: 'c-s', label: 'T', delay: 0.2 }],
      callout: { node: 'clock', text: 'T = 58,833,333 (valid for 30 s)', below: true },
    },
    {
      title: 'HMAC, then cut to 6 digits',
      text: [
        'The app computes HMAC-SHA1(secret, T): 20 bytes. <b>Dynamic truncation</b> picks 4 of those bytes using the last byte as an offset, turns them into a number, and keeps the last 6 digits.',
        'Example result: 492 039.',
      ],
      focus: ['phone', 'secret', 'clock'],
      states: { phone: 'good' },
      subs: { phone: 'shows 492 039' },
      metrics: [{ label: 'Code', value: '492 039', tone: 'good' }, { label: 'Digits', value: '6', tone: 'info' }],
    },
    {
      title: 'The server checks on its own',
      text: [
        'You type 492 039. The server runs the same HMAC with its copy of the secret and its own clock, and gets the same code: login OK.',
        'Phone and server never talked. Servers usually accept one step either side for <b>clock drift</b>.',
      ],
      focus: ['phone', 'server', 'p-s'],
      flows: [{ edge: 'p-s', label: '492 039', tone: 'good' }],
      states: { phone: 'good', server: 'good' },
      subs: { server: 'computes 492 039 · match' },
      takeaway: 'Same secret + same clock = same code, with no message between them.',
    },
    {
      title: '30 seconds later the code is dead',
      text: [
        'T ticks to 58,833,334 and the app shows a new code. The old one no longer matches, and a good server refuses to accept a code twice.',
        'A stolen code is worth seconds, not days. But a fake login page can still relay it live: TOTP is not <b>phishing-proof</b>.',
      ],
      focus: ['clock', 'phone', 'server', 'p-s', 'c-p'],
      flows: [{ edge: 'c-p', label: 'T + 1' }, { edge: 'p-s', label: 'old code', tone: 'bad', delay: 0.6 }],
      states: { server: 'bad' },
      subs: { phone: 'shows 817 254', server: 'old code rejected' },
      metrics: [{ label: 'Code lifetime', value: '30 s', tone: 'warn' }],
      takeaway: 'TOTP = HMAC(secret, time window), truncated to 6 digits.',
    },
  ],
  quiz: [
    {
      q: 'Your phone\'s clock is 4 minutes fast. What happens to your TOTP codes?',
      options: ['Nothing, the codes only depend on the secret', 'They fail: the phone is 8 time steps ahead of the server', 'They work, but with 5 digits'],
      answer: 1,
      why: 'The time step is part of the HMAC input. Servers tolerate about one step (30 s) of drift, not eight.',
    },
    {
      q: 'An attacker copies the server\'s database, including every user\'s TOTP secret. What can they do?',
      options: ['Nothing: codes change every 30 s', 'Generate valid codes for any user at any time', 'Only read old codes'],
      answer: 1,
      why: 'The secret plus the clock is all it takes. Unlike password hashes, TOTP secrets must be stored in a form the server can use, so they need strong protection.',
    },
  ],
  readMore: [
    { title: 'One-time passwords (OTP) – example', url: 'https://cryptobook.nakov.com/more-cryptographic-concepts/one-time-passwords-otp-example' },
  ],
});
