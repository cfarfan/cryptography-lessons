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
