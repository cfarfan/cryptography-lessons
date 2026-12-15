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

window.LESSONS.push({
  id: 'chacha20-poly1305',
  step: 7,
  title: 'ChaCha20-Poly1305',
  summary: 'A budget phone without AES hardware opens a TLS connection with ChaCha20-Poly1305: a fast software stream cipher plus a one-time MAC, packaged as one AEAD.',
  nodes: [
    { id: 'phone', label: 'Budget phone', sub: 'no AES instructions', kind: 'client', icon: 'mobile', x: 110, y: 270, w: 180 },
    { id: 'cha', label: 'ChaCha20', sub: '20 rounds of add, rotate, XOR', kind: 'service', tag: 'stream cipher', icon: 'wave', x: 450, y: 110, w: 230, appear: 1 },
    { id: 'poly', label: 'Poly1305', sub: 'one-time MAC', kind: 'service', tag: 'MAC', icon: 'shield', x: 450, y: 430, w: 230, appear: 2 },
    { id: 'srv', label: 'Web server', sub: 'TLS 1.3', kind: 'service', icon: 'server', x: 840, y: 270, w: 200 },
  ],
  edges: [
    { id: 'p-c', from: 'phone', to: 'cha', label: 'key, nonce, data', appear: 1 },
    { id: 'c-s', from: 'cha', to: 'srv', label: 'ciphertext', appear: 1 },
    { id: 'c-p', from: 'cha', to: 'poly', label: 'one-time key', appear: 2 },
    { id: 'p-s', from: 'poly', to: 'srv', label: '16-byte tag', appear: 2 },
  ],
  steps: [
    {
      title: 'A phone without AES hardware',
      text: [
        'Most laptop and flagship chips have <b>AES instructions</b>, so AES-GCM is nearly free. This budget phone has none.',
        'In software, AES is slow, and the fast table-based versions can leak key bits through cache timing.',
      ],
      focus: ['phone', 'srv'],
      states: { phone: 'warn' },
      metrics: [{ label: 'AES hardware', value: 'no', tone: 'warn' }, { label: 'Needs', value: 'fast, safe AEAD', tone: 'info' }],
    },
    {
      title: 'ChaCha20 makes the keystream',
      text: [
        '<b>ChaCha20</b> is a stream cipher. It mixes a 256-bit key, a 96-bit nonce and a block counter with 20 rounds of 32-bit add, rotate and XOR.',
        'Out come 64-byte keystream blocks, XORed with the data, as in CTR.',
      ],
      focus: ['phone', 'cha', 'srv', 'p-c', 'c-s'],
      flows: [{ edge: 'p-c', tone: 'info' }, { edge: 'c-s', delay: 0.9 }],
      metrics: [{ label: 'Key', value: '256 bits', tone: 'info' }, { label: 'Nonce', value: '96 bits', tone: 'info' }],
    },
    {
      title: 'Poly1305 tags this one message',
      text: [
        'ChaCha20\'s first block (counter 0) is not used for data; it becomes a fresh 32-byte key for <b>Poly1305</b>.',
        'Poly1305 is a one-time MAC: it turns the header and ciphertext into a 16-byte tag. Its key is never reused, which is what makes it safe.',
      ],
      focus: ['cha', 'poly', 'srv', 'c-p', 'p-s'],
      flows: [{ edge: 'c-p', tone: 'info' }, { edge: 'p-s', tone: 'good', delay: 0.9 }],
      metrics: [{ label: 'Tag', value: '128 bits', tone: 'good' }],
    },
    {
      title: 'One package: authenticated encryption',
      text: [
        'The server rebuilds the Poly1305 key, recomputes the tag and compares. One changed bit anywhere and the record is dropped before decryption.',
        'Cipher plus MAC, combined in a fixed safe order, is an <b>AEAD</b>.',
      ],
      focus: ['phone', 'cha', 'poly', 'srv', 'p-c', 'c-s', 'c-p', 'p-s'],
      flows: [
        { edge: 'p-c', tone: 'info' },
        { edge: 'c-s', delay: 0.8 },
        { edge: 'c-p', delay: 0.8 },
        { edge: 'p-s', tone: 'good', delay: 1.5 },
      ],
      states: { srv: 'good' },
      subs: { srv: 'tag ✓ → decrypt' },
      takeaway: 'ChaCha20-Poly1305 = stream cipher + one-time MAC, sold as one AEAD.',
    },
    {
      title: 'Why phones and VPNs like it',
      text: [
        'Add, rotate and XOR are fast and constant-time on any CPU, so no tables and no timing leaks. On chips without AES hardware it beats software AES-GCM by a wide margin.',
        'It is standard in <b>TLS 1.3</b>, WireGuard and SSH. Same rule as GCM: never repeat a nonce under one key.',
      ],
      focus: ['phone', 'srv', 'cha', 'poly'],
      flows: [{ edge: 'c-s', tone: 'good' }, { edge: 'p-s', tone: 'good', delay: 0.4 }],
      states: { phone: 'good', srv: 'good' },
      subs: { phone: 'picks ChaCha20' },
      metrics: [{ label: 'Key / nonce / tag', value: '256 / 96 / 128 bits', tone: 'good' }, { label: 'Timing leaks', value: 'none by design', tone: 'good' }],
      takeaway: 'With AES hardware, AES-GCM; without it, ChaCha20-Poly1305. Both are AEADs.',
    },
  ],
  quiz: [
    {
      q: 'Where does Poly1305 get its key for each message?',
      options: ['It reuses the ChaCha20 key directly', 'From the first ChaCha20 keystream block for that nonce', 'From the server\'s certificate', 'It has no key'],
      answer: 1,
      why: 'Block 0 of ChaCha20 under the message\'s nonce yields a fresh one-time key. Poly1305 is only secure if each key is used once.',
    },
    {
      q: 'A server supports AES-256-GCM and ChaCha20-Poly1305. Which should a low-end phone without AES instructions prefer?',
      options: ['AES-256-GCM: bigger is safer', 'ChaCha20-Poly1305: fast and constant-time in software', 'Neither: use AES-CBC', 'Whichever has the shorter nonce'],
      answer: 1,
      why: 'Both are strong AEADs. Without hardware AES, ChaCha20-Poly1305 is faster and avoids cache-timing leaks, which is why TLS clients like this prefer it.',
    },
  ],
  readMore: [
    { title: 'ChaCha20-Poly1305', url: 'https://cryptobook.nakov.com/symmetric-key-ciphers/chacha20-poly1305' },
    { title: 'Exercises: ChaCha20-Poly1305', url: 'https://cryptobook.nakov.com/symmetric-key-ciphers/exercises-chacha20-poly1305' },
  ],
});
