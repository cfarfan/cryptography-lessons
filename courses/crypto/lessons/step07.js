// Step 7: Authenticated Encryption
window.LESSONS.push({
  id: 'bit-flipping',
  step: 7,
  title: 'Flipping bits without the key',
  summary: 'An attacker turns an encrypted $100 transfer into $900 by flipping one bit of AES-CTR ciphertext; with AES-GCM the tag catches it.',
  nodes: [
    { id: 'app', label: 'Banking app', sub: 'sends amount=$100', kind: 'client', icon: 'mobile', x: 110, y: 250, w: 180 },
    { id: 'mal', label: 'Mallory', sub: 'on the network', kind: 'external', tag: 'attacker', icon: 'mask', x: 480, y: 250, w: 170 },
    { id: 'srv', label: 'Bank server', sub: 'decrypts, then pays', kind: 'service', icon: 'building', x: 850, y: 250, w: 180 },
    { id: 'note', label: 'Byte 8: "1" → "9"', sub: '0x31 ⊕ 0x39 = 0x08: flip one bit', kind: 'note', x: 480, y: 450, w: 300, appear: 1 },
  ],
  edges: [
    { id: 'a-m', from: 'app', to: 'mal' },
    { id: 'm-s', from: 'mal', to: 'srv' },
  ],
  steps: [
    {
      title: 'An encrypted transfer',
      text: [
        'A banking app sends <code>amount=$100</code> encrypted with AES-CTR and nothing else. Mallory, on the network, cannot read it.',
        'Encryption gives <b>confidentiality</b>. Does it also stop changes?',
      ],
      focus: ['app', 'mal', 'a-m'],
      flows: [{ edge: 'a-m', label: 'ciphertext' }],
      metrics: [{ label: 'Transfer', value: '$100', tone: 'info' }, { label: 'Integrity check', value: 'none', tone: 'bad' }],
    },
    {
      title: 'She knows where the amount sits',
      text: [
        'The format is public: the digits start at byte 8. In CTR, plaintext = ciphertext ⊕ keystream, so flipping a ciphertext bit flips the same plaintext bit.',
        'A cipher you can edit this way is <b>malleable</b>.',
      ],
      focus: ['mal', 'note'],
      states: { mal: 'pulse' },
      callout: { node: 'mal', text: 'amount=$100 · byte 8 is "1"' },
    },
    {
      title: 'One XOR, no key needed',
      text: [
        'ASCII "1" is 0x31 and "9" is 0x39; they differ only in bit 0x08. Mallory XORs ciphertext byte 8 with 0x08 and forwards the message.',
        'This is a <b>bit-flipping attack</b>: no key, no decryption.',
      ],
      focus: ['mal', 'srv', 'note', 'm-s'],
      flows: [{ edge: 'm-s', label: 'byte 8 ⊕ 0x08', tone: 'bad' }],
      states: { mal: 'bad' },
    },
    {
      title: 'The server pays $900',
      text: [
        'The server decrypts and reads <code>amount=$900</code>. Nothing looks wrong: the bytes decrypt cleanly.',
        'Without an <b>integrity</b> check, the server cannot tell an edited message from a real one.',
      ],
      focus: ['srv', 'mal', 'm-s'],
      flows: [{ edge: 'm-s', label: 'byte 8 ⊕ 0x08', tone: 'bad' }],
      states: { srv: 'bad', mal: 'bad' },
      subs: { srv: 'paid amount=$900' },
      metrics: [{ label: 'Sent', value: '$100', tone: 'info' }, { label: 'Paid', value: '$900', tone: 'bad' }],
      takeaway: 'Encryption alone hides data; it does not protect it from changes.',
    },
    {
      title: 'AES-GCM: the tag catches it',
      text: [
        'With AES-GCM the app adds a 16-byte <b>authentication tag</b>, computed with the key over the ciphertext. Mallory\'s flipped bit no longer matches the tag, and she cannot make a new one.',
        'The server checks the tag first and rejects the message.',
      ],
      focus: ['app', 'mal', 'srv', 'a-m', 'm-s'],
      flows: [{ edge: 'a-m', label: 'data + tag' }, { edge: 'm-s', label: 'edited + old tag', tone: 'bad', delay: 0.9 }],
      states: { srv: 'good', mal: 'bad' },
      subs: { app: 'AES-GCM + 16-byte tag', srv: 'tag ✗ → rejected' },
      metrics: [{ label: 'Paid', value: '$0', tone: 'good' }, { label: 'Tag', value: '128 bits', tone: 'good' }],
      takeaway: 'Use authenticated encryption (AEAD): any changed bit fails the tag check.',
    },
  ],
  quiz: [
    {
      q: 'An app encrypts JSON with AES-CTR only. An attacker knows the field "admin":false sits at a fixed offset. What can they do?',
      options: ['Nothing without the key', 'Flip bits to change it to another value of the same length', 'Read the whole JSON', 'Recover the key from the offset'],
      answer: 1,
      why: 'CTR is malleable: XORing the ciphertext with (old ⊕ new) changes the plaintext predictably. That is why "false" could become "true " (same length) without the key.',
    },
    {
      q: 'Why does AES-GCM stop the $100 → $900 edit?',
      options: ['It uses a different keystream', 'It hides where the amount is', 'The receiver checks a keyed tag over the ciphertext before using it', 'It encrypts twice'],
      answer: 2,
      why: 'The tag depends on every ciphertext bit and on the key. The attacker cannot compute a valid tag for the edited message, so it is rejected.',
    },
  ],
  readMore: [
    { title: 'Cipher block modes', url: 'https://cryptobook.nakov.com/symmetric-key-ciphers/cipher-block-modes' },
  ],
});
