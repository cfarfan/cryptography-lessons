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
      q: 'A certificate for bank.example chains to a trusted root, but expired yesterday. What does the browser do?',
      options: ['Accepts it: the signatures are valid', 'Rejects it: validity dates are part of the check', 'Accepts it, but only for 24 hours'],
      answer: 1,
      why: 'The browser checks signatures, the name, the dates and revocation. Any one failing breaks the connection.',
    },
  ],
  readMore: [
    { title: 'Digital certificates – example', url: 'https://cryptobook.nakov.com/more-cryptographic-concepts/digital-certificates-example' },
  ],
});
