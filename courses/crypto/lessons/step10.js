// Step 10: Signatures
window.LESSONS.push({
  id: 'sign-verify',
  step: 10,
  title: 'Sign with private, verify with public',
  summary: 'A vendor signs a software update; every laptop checks it with the vendor\'s public key, so a mirror that changes one byte gets caught.',
  nodes: [
    { id: 'upd', label: 'Update 2.4', sub: 'app-2.4.pkg · 80 MB', kind: 'data', icon: 'file', x: 130, y: 120, w: 200 },
    { id: 'hash', label: 'SHA-256', sub: '32-byte digest', kind: 'service', tag: 'hash', icon: 'sum', x: 400, y: 120, w: 170, appear: 1 },
    { id: 'sign', label: 'Sign', sub: 'vendor private key', kind: 'service', tag: 'vendor', icon: 'key', x: 670, y: 120, w: 190, appear: 2 },
    { id: 'mirror', label: 'Download mirror', sub: 'run by a third party', kind: 'external', tag: 'mirror', icon: 'globe', x: 400, y: 320, w: 210 },
    { id: 'laptop', label: 'Laptop', sub: 'has vendor public key', kind: 'client', icon: 'laptop', x: 790, y: 320, w: 210 },
    { id: 'verify', label: 'Verify', sub: 'hash file, check sig', kind: 'service', tag: 'updater', icon: 'check', x: 790, y: 460, w: 210, appear: 3 },
  ],
  edges: [
    { id: 'u-m', from: 'upd', to: 'mirror', label: 'file' },
    { id: 'u-h', from: 'upd', to: 'hash', appear: 1 },
    { id: 'h-s', from: 'hash', to: 'sign', appear: 2 },
    { id: 's-m', from: 'sign', to: 'mirror', label: 'signature', appear: 2 },
    { id: 'm-l', from: 'mirror', to: 'laptop', label: 'file + sig' },
    { id: 'l-v', from: 'laptop', to: 'verify', appear: 3 },
  ],
  steps: [
    {
      title: 'Updates travel through strangers',
      text: [
        'A vendor ships an 80 MB update. It reaches millions of laptops through download mirrors the vendor does not run.',
        'Each laptop must install it only if it is <b>exactly</b> what the vendor built.',
      ],
      focus: ['upd', 'mirror', 'laptop', 'u-m', 'm-l'],
      flows: [{ edge: 'u-m', label: 'file' }, { edge: 'm-l', label: 'file', delay: 0.8 }],
      states: { mirror: 'warn' },
      metrics: [{ label: 'Update', value: '80 MB', tone: 'info' }],
    },
    {
      title: 'Hash the file first',
      text: [
        'Signing 80 MB directly would be slow, so the vendor first hashes it with SHA-256.',
        'The 32-byte <b>digest</b> stands in for the whole file: change any byte and the digest changes completely.',
      ],
      focus: ['upd', 'hash', 'u-h'],
      flows: [{ edge: 'u-h', label: '80 MB' }],
      states: { hash: 'good' },
      metrics: [{ label: 'Digest', value: '32 B', tone: 'info' }],
    },
    {
      title: 'Sign the digest with the private key',
      text: [
        'The vendor signs the digest with its private key. The result is a <b>signature</b>: 64 bytes with Ed25519 or ECDSA P-256.',
        'Only the private key can make it. The signature ships next to the file.',
      ],
      focus: ['hash', 'sign', 'mirror', 'h-s', 's-m'],
      flows: [{ edge: 'h-s', label: 'digest' }, { edge: 's-m', label: 'sig', tone: 'good', delay: 0.8 }],
      states: { sign: 'good' },
      metrics: [{ label: 'Signature', value: '64 B', tone: 'good' }],
    },
    {
      title: 'Anyone with the public key can verify',
      text: [
        'The laptop came with the vendor\'s public key built in. It hashes the file it received and checks the signature against that digest.',
        'They match, so the update is <b>authentic</b> and installs.',
      ],
      focus: ['mirror', 'laptop', 'verify', 'm-l', 'l-v'],
      flows: [{ edge: 'm-l', label: 'file + sig' }, { edge: 'l-v', label: 'valid', tone: 'good', delay: 0.8 }],
      states: { verify: 'good', laptop: 'good' },
      takeaway: 'Private key signs, public key verifies. Anyone can check; only one can sign.',
    },
    {
      title: 'One changed byte, and verification fails',
      text: [
        'A hacked mirror slips malware in, changing the file. The laptop\'s digest no longer matches the signed one, so the check fails and the update is <b>rejected</b>.',
        'The attacker cannot sign the new file: that needs the vendor\'s private key.',
      ],
      focus: ['mirror', 'laptop', 'verify', 'm-l', 'l-v'],
      flows: [{ edge: 'm-l', label: 'tampered', tone: 'bad' }, { edge: 'l-v', label: 'invalid', tone: 'bad', delay: 0.8 }],
      states: { mirror: 'bad', verify: 'bad' },
      subs: { mirror: 'hacked · 1 byte off', verify: 'invalid · rejected' },
      metrics: [{ label: 'Bytes changed', value: '1', tone: 'bad' }, { label: 'Installed', value: 'no', tone: 'good' }],
      takeaway: 'A signature binds the exact bytes to the key holder. Any change breaks it.',
    },
  ],
  quiz: [
    {
      q: 'Which key does a laptop need to verify a signed update?',
      options: ['The vendor\'s private key', 'The vendor\'s public key', 'A key shared with the mirror', 'No key, just the SHA-256 hash'],
      answer: 1,
      why: 'Verification uses only the public key, so it can be built into every device. The private key never leaves the vendor.',
    },
    {
      q: 'A mirror publishes the vendor\'s update with a matching SHA-256 hash next to it, but no signature. Why is that weaker?',
      options: ['SHA-256 is broken', 'Whoever changes the file can also change the published hash', 'Hashes are too long to compare'],
      answer: 1,
      why: 'A bare hash has no key behind it. A signature can only be produced with the private key, so an attacker cannot recreate it.',
    },
  ],
  readMore: [
    { title: 'Digital signatures', url: 'https://cryptobook.nakov.com/digital-signatures' },
    { title: 'RSA signatures', url: 'https://cryptobook.nakov.com/digital-signatures/rsa-signatures' },
  ],
});

window.LESSONS.push({
  id: 'ecdsa-nonce',
  step: 10,
  title: 'ECDSA nonce reuse leaks the private key',
  summary: 'A console maker\'s signing server used the same secret nonce for every signature; two signatures were enough to solve for the private key.',
  nodes: [
    { id: 'signer', label: 'Signing server', sub: 'key d · nonce k', kind: 'service', tag: 'console maker', icon: 'server', x: 140, y: 185, w: 210 },
    { id: 'sig1', label: 'Signature 1', sub: 'game A · (r, s₁)', kind: 'data', icon: 'receipt', x: 480, y: 100, w: 230, appear: 1 },
    { id: 'sig2', label: 'Signature 2', sub: 'game B · (r, s₂)', kind: 'data', icon: 'receipt', x: 480, y: 270, w: 230, appear: 1 },
    { id: 'eve', label: 'Attacker', sub: 'collects public sigs', kind: 'external', tag: 'attacker', icon: 'mask', x: 820, y: 185, w: 190, appear: 2 },
    { id: 'kn', label: 'Nonce k', sub: 'toy: k = 17', kind: 'data', tag: 'recovered', icon: 'dice', x: 420, y: 450, w: 200, appear: 3 },
    { id: 'dn', label: 'Private key d', sub: 'toy: d = 42', kind: 'data', tag: 'recovered', icon: 'key', x: 830, y: 450, w: 200, appear: 4 },
  ],
  edges: [
    { id: 's-1', from: 'signer', to: 'sig1', appear: 1 },
    { id: 's-2', from: 'signer', to: 'sig2', appear: 1 },
    { id: '1-e', from: 'sig1', to: 'eve', appear: 2 },
    { id: '2-e', from: 'sig2', to: 'eve', appear: 2 },
    { id: 'e-k', from: 'eve', to: 'kn', label: 'subtract', appear: 3 },
    { id: 'k-d', from: 'kn', to: 'dn', label: 'solve', appear: 4 },
  ],
  steps: [
    {
      title: 'Every ECDSA signature needs a fresh secret',
      text: [
        'An ECDSA signature is two numbers (r, s). r comes from the point k·G; s mixes k, the message hash h and the private key d: s = (h + r·d) / k.',
        'k is the <b>nonce</b>. It must be random, secret and never used twice.',
      ],
      focus: ['signer'],
      states: { signer: 'pulse' },
      metrics: [{ label: 'Toy numbers', value: 'mod 101', tone: 'info' }],
    },
    {
      title: 'A buggy signer reuses k',
      text: [
        'This signing server used the same k for every signature. Same k means same point k·G, so the same r shows up in each signature.',
        'Anyone can spot the <b>repeated r</b>. Toy values: r = 23, s₁ = 99 (game A), s₂ = 66 (game B).',
      ],
      focus: ['signer', 'sig1', 'sig2', 's-1', 's-2'],
      flows: [{ edge: 's-1', label: 'r = 23' }, { edge: 's-2', label: 'r = 23', delay: 0.4 }],
      states: { sig1: 'warn', sig2: 'warn' },
      subs: { sig1: 'A · r = 23, s₁ = 99', sig2: 'B · r = 23, s₂ = 66' },
    },
    {
      title: 'Signatures are public',
      text: [
        'The signatures ship inside every game, and the hashes of game A and B are easy to compute: toy h₁ = 10, h₂ = 55.',
        'The attacker now has two equations with the same two unknowns, k and d. That is a <b>solvable system</b>.',
      ],
      focus: ['sig1', 'sig2', 'eve', '1-e', '2-e'],
      flows: [{ edge: '1-e', label: 'r, s₁, h₁' }, { edge: '2-e', label: 'r, s₂, h₂', delay: 0.4 }],
      states: { eve: 'warn' },
      subs: { eve: 'h₁ = 10, h₂ = 55' },
    },
    {
      title: 'Subtract to get k',
      text: [
        'Subtract the two equations and d cancels out: s₁ − s₂ = (h₁ − h₂) / k.',
        'So k = (h₁ − h₂) / (s₁ − s₂). Toy: (10 − 55) / (99 − 66) mod 101 = 17. The secret <b>nonce</b> is out.',
      ],
      focus: ['eve', 'kn', 'e-k'],
      flows: [{ edge: 'e-k', label: 'k = 17', tone: 'bad' }],
      states: { kn: 'bad' },
      callout: { node: 'kn', text: 'k = (h₁ − h₂) / (s₁ − s₂)', below: true },
    },
    {
      title: 'Then the private key',
      text: [
        'With k known, rearrange either signature: d = (s·k − h) / r.',
        'Toy: (99·17 − 10) / 23 mod 101 = 42. That is the <b>private key</b>. The attacker can now sign anything as the console maker.',
      ],
      focus: ['kn', 'dn', 'k-d'],
      flows: [{ edge: 'k-d', label: 'd = 42', tone: 'bad' }],
      states: { kn: 'bad', dn: 'bad' },
      callout: { node: 'dn', text: 'd = (s₁·k − h₁) / r', below: true },
      metrics: [{ label: 'Signatures needed', value: '2', tone: 'bad' }],
    },
    {
      title: 'This happened to a game console',
      text: [
        'In 2010, researchers showed a game console\'s code-signing server used a constant k. They recovered the key, and anyone could sign software the console would run.',
        'Even a few <b>biased bits</b> in k leak d over many signatures, via lattice attacks.',
      ],
      focus: ['signer', 'dn'],
      states: { signer: 'bad', dn: 'bad' },
      subs: { signer: 'key d leaked' },
      takeaway: 'ECDSA: one repeated nonce exposes the private key. k must be unique and secret.',
    },
  ],
  quiz: [
    {
      q: 'You see two ECDSA signatures from the same key with the same r value. What does that tell you?',
      options: ['Nothing; r is public anyway', 'The same nonce k was reused, so the private key can be computed', 'The two messages were identical', 'The signatures are invalid'],
      answer: 1,
      why: 'r depends only on k. A repeated r means a repeated k, and two signatures with the same k give two equations that solve for k and then d.',
    },
    {
      q: 'A team generates k from a counter (1, 2, 3, …) so it never repeats. Is that safe?',
      options: ['Yes, k never repeats', 'No, k must also be secret and unpredictable; known k reveals d from a single signature', 'Only if the counter starts at a large number'],
      answer: 1,
      why: 'With k known, d = (s·k − h)/r from just one signature. The nonce must be unique, secret and uniformly random (or derived deterministically, as RFC 6979 and EdDSA do).',
    },
  ],
  readMore: [
    { title: 'ECDSA: sign / verify messages', url: 'https://cryptobook.nakov.com/digital-signatures/ecdsa-sign-verify-messages' },
  ],
});
