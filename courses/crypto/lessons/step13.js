// Step 13: Post-Quantum
window.LESSONS.push({
  id: 'quantum-threat',
  step: 13,
  title: 'What a quantum computer breaks',
  summary: 'Traffic recorded in 2025 could be opened years later: Shor\'s algorithm breaks the key exchange, while Grover barely dents AES-256.',
  nodes: [
    { id: 'conn', label: 'TLS session', sub: 'X25519 + AES-256-GCM', kind: 'service', tag: '2025', icon: 'lock', x: 140, y: 270, w: 220 },
    { id: 'eve', label: 'Recorder', sub: 'stores encrypted traffic', kind: 'external', tag: 'attacker', icon: 'mask', x: 470, y: 270, w: 220, appear: 1 },
    { id: 'qc', label: 'Quantum computer', sub: 'large, error-corrected', kind: 'tool', tag: 'future', icon: 'chip', x: 810, y: 270, w: 230, appear: 2 },
    { id: 'kx', label: 'X25519 exchange', sub: 'RSA and ECC alike', kind: 'data', tag: 'public key', icon: 'key', x: 810, y: 90, w: 230, appear: 2 },
    { id: 'aes', label: 'AES-256', sub: 'symmetric cipher', kind: 'data', tag: 'symmetric', icon: 'lock', x: 810, y: 450, w: 230, appear: 3 },
    { id: 'plain', label: 'Plaintext', sub: 'emails, records, chats', kind: 'data', icon: 'file', x: 140, y: 90, w: 220, appear: 4 },
  ],
  edges: [
    { id: 'c-e', from: 'conn', to: 'eve', label: 'copy', appear: 1 },
    { id: 'e-q', from: 'eve', to: 'qc', label: 'recording', appear: 2 },
    { id: 'q-k', from: 'qc', to: 'kx', label: 'Shor', appear: 2 },
    { id: 'q-a', from: 'qc', to: 'aes', label: 'Grover', appear: 3 },
    { id: 'k-p', from: 'kx', to: 'plain', label: 'session key', appear: 4 },
  ],
  steps: [
    {
      title: 'Safe today',
      text: [
        'A hospital portal\'s TLS session uses X25519 to agree on a key and AES-256-GCM for the data.',
        'Breaking either on a normal computer takes around 2¹²⁸ steps or more: far beyond any <b>classical</b> attacker.',
      ],
      focus: ['conn'],
      states: { conn: 'good' },
      metrics: [{ label: 'Classical attack', value: '≥ 2¹²⁸ steps', tone: 'good' }],
    },
    {
      title: 'Harvest now',
      text: [
        'An attacker cannot read the traffic, so they simply record it. Storage is cheap and patient.',
        'This is <b>harvest now, decrypt later</b>: the recording from 2025 waits for a better tool.',
      ],
      focus: ['conn', 'eve', 'c-e'],
      flows: [{ edge: 'c-e', label: 'ciphertext', count: 3 }],
      states: { eve: 'warn' },
      subs: { eve: 'recorded in 2025' },
    },
    {
      title: 'Shor breaks the key exchange',
      text: [
        'A large quantum computer running <b>Shor\'s algorithm</b> solves factoring and discrete logs, including on elliptic curves, efficiently.',
        'RSA, X25519, ECDSA: every public-key scheme so far in this course falls. The recorded key exchange gives up its secret.',
      ],
      focus: ['eve', 'qc', 'kx', 'e-q', 'q-k'],
      flows: [{ edge: 'e-q', label: 'recording' }, { edge: 'q-k', label: 'Shor', tone: 'bad', delay: 0.8 }],
      states: { kx: 'bad' },
      subs: { kx: 'broken by Shor' },
      metrics: [{ label: 'RSA / ECC', value: 'broken', tone: 'bad' }],
    },
    {
      title: 'Grover only halves AES',
      text: [
        '<b>Grover\'s algorithm</b> speeds up brute-force search, but only by a square root. A 256-bit key still needs about 2¹²⁸ quantum steps.',
        'AES-256 and SHA-256 stay safe. AES-128 drops to 2⁶⁴ on paper, one reason to prefer 256-bit keys.',
      ],
      focus: ['qc', 'aes', 'q-a'],
      flows: [{ edge: 'q-a', label: 'Grover', tone: 'warn' }],
      states: { aes: 'good', kx: 'bad' },
      subs: { aes: 'still ~2¹²⁸ steps' },
      metrics: [{ label: 'RSA / ECC', value: 'broken', tone: 'bad' }, { label: 'AES-256', value: '~2¹²⁸ left', tone: 'good' }],
      takeaway: 'Quantum breaks public-key math; symmetric crypto only needs bigger keys.',
    },
    {
      title: 'Decrypt later',
      text: [
        'AES being strong does not help: the AES key came out of the broken exchange, so the attacker just derives it and reads the 2025 traffic.',
        'Data that must stay secret for 10+ years is at risk <b>today</b>, so key exchange must move to post-quantum first.',
      ],
      focus: ['kx', 'plain', 'k-p', 'eve'],
      flows: [{ edge: 'k-p', label: 'AES key', tone: 'bad' }],
      states: { kx: 'bad', plain: 'bad' },
      subs: { plain: '2025 traffic, readable' },
      takeaway: 'Recorded traffic is only as safe as its key exchange. Fix key exchange first.',
    },
  ],
  quiz: [
    {
      q: 'Which of these does a large quantum computer threaten most?',
      options: ['AES-256 file encryption', 'SHA-256 hashes', 'An ECDH key exchange recorded last year', 'A 30-character random password'],
      answer: 2,
      why: 'Shor\'s algorithm breaks elliptic-curve and RSA math outright. Grover only square-roots brute force, so 256-bit symmetric keys and hashes keep a large margin.',
    },
    {
      q: 'Quantum computers big enough to run Shor do not exist yet. Why move to post-quantum key exchange now?',
      options: ['Because AES will break first', 'Because traffic recorded today can be decrypted once they do exist', 'Because classical computers can already run Shor'],
      answer: 1,
      why: 'Harvest now, decrypt later: anything that must stay secret past the arrival of such a machine is already exposed if it was recorded.',
    },
  ],
  readMore: [
    { title: 'Quantum-safe cryptography', url: 'https://cryptobook.nakov.com/quantum-safe-cryptography' },
  ],
});

window.LESSONS.push({
  id: 'ml-kem',
  step: 13,
  title: 'ML-KEM and hybrid key exchange',
  summary: 'Browsers now send an X25519 share and an ML-KEM-768 key in the same ClientHello, so an attacker would have to break both.',
  nodes: [
    { id: 'browser', label: 'Browser', sub: 'ClientHello', kind: 'client', icon: 'laptop', x: 140, y: 270, w: 200 },
    { id: 'server', label: 'Web server', sub: 'ServerHello', kind: 'service', icon: 'server', x: 820, y: 270, w: 200 },
    { id: 'kem', label: 'ML-KEM-768', sub: 'lattice-based KEM', kind: 'service', tag: 'FIPS 203', icon: 'shield', x: 480, y: 90, w: 240 },
    { id: 'comb', label: 'Combine', sub: 'both secrets → HKDF', kind: 'service', tag: 'hybrid', icon: 'merge', x: 480, y: 450, w: 230, appear: 3 },
  ],
  edges: [
    { id: 'c-s', from: 'browser', to: 'server', label: 'encaps. key', bend: -60, appear: 1 },
    { id: 's-c', from: 'server', to: 'browser', label: 'ciphertext', bend: -60, appear: 1 },
    { id: 'b-c', from: 'browser', to: 'comb', dashed: true, appear: 3 },
    { id: 's-cb', from: 'server', to: 'comb', dashed: true, appear: 3 },
  ],
  steps: [
    {
      title: 'A new standard: ML-KEM',
      text: [
        'In August 2024 NIST published FIPS 203: <b>ML-KEM</b>, a key exchange built on lattice problems that no known quantum algorithm solves efficiently.',
        'ML-KEM-768, the middle size, is what browsers use.',
      ],
      focus: ['kem'],
      states: { kem: 'pulse' },
      metrics: [{ label: 'Standard', value: 'FIPS 203', tone: 'info' }, { label: 'Year', value: '2024', tone: 'info' }],
    },
    {
      title: 'How a KEM works',
      text: [
        'The browser sends an encapsulation key. The server picks a random secret and locks it into a ciphertext with that key; only the browser can unlock it.',
        'This is a <b>key encapsulation mechanism</b>: both end up with the same 32-byte secret.',
      ],
      focus: ['browser', 'server', 'c-s', 's-c'],
      flows: [{ edge: 'c-s', label: 'key' }, { edge: 's-c', label: 'ciphertext', tone: 'good', delay: 0.8 }],
      subs: { browser: 'decapsulates → 32 B', server: 'encapsulates → 32 B' },
      states: { browser: 'good', server: 'good' },
    },
    {
      title: 'The price: size',
      text: [
        'An ML-KEM-768 encapsulation key is 1,184 bytes and the ciphertext 1,088. X25519 sends 32 bytes each way.',
        'The handshake grows by over 2 KB, and the ClientHello may no longer fit in one packet. Computing it is fast; the cost is <b>bandwidth</b>.',
      ],
      focus: ['browser', 'server', 'c-s', 's-c'],
      flows: [{ edge: 'c-s', label: '1,184 B', tone: 'warn' }, { edge: 's-c', label: '1,088 B', tone: 'warn', delay: 0.8 }],
      labels: { 'c-s': '1,184 B', 's-c': '1,088 B' },
      metrics: [{ label: 'ML-KEM key', value: '1,184 B', tone: 'warn' }, { label: 'Ciphertext', value: '1,088 B', tone: 'warn' }, { label: 'X25519', value: '32 B', tone: 'good' }],
    },
    {
      title: 'Hybrid: send both',
      text: [
        'Browsers use <b>X25519MLKEM768</b>: one key share holding both an ML-KEM key and an X25519 point (1,216 bytes), answered with 1,120.',
        'Each side gets two secrets and feeds both into HKDF.',
      ],
      focus: ['browser', 'server', 'comb', 'c-s', 's-c', 'b-c', 's-cb'],
      flows: [{ edge: 'c-s', label: 'ML-KEM + X25519' }, { edge: 's-c', label: 'ct + X25519', delay: 0.6 }, { edge: 'b-c', tone: 'good', delay: 1.2 }, { edge: 's-cb', tone: 'good', delay: 1.2 }],
      labels: { 'c-s': '1,216 B', 's-c': '1,120 B' },
      states: { comb: 'good' },
    },
    {
      title: 'Break both, or get nothing',
      text: [
        'A quantum computer breaks X25519 but not ML-KEM. A surprise flaw in the young ML-KEM still leaves X25519 standing.',
        'The session key stays safe unless <b>both</b> fall. Major browsers turned this on by default starting in 2024.',
      ],
      focus: ['comb', 'browser', 'server'],
      states: { comb: 'good', browser: 'good', server: 'good' },
      subs: { comb: 'safe unless both break' },
      metrics: [{ label: 'Quantum attacker', value: 'blocked', tone: 'good' }, { label: 'ML-KEM flaw', value: 'covered', tone: 'good' }],
      takeaway: 'Hybrid key exchange: new math for the future, proven math as a safety net.',
    },
  ],
  quiz: [
    {
      q: 'Why do browsers combine X25519 with ML-KEM instead of switching to ML-KEM alone?',
      options: ['ML-KEM is too slow to compute', 'If ML-KEM turns out to have a flaw, X25519 still protects the session', 'X25519 is quantum-safe', 'TLS requires two key exchanges'],
      answer: 1,
      why: 'Hybrid means an attacker must break both. X25519 is well studied against classical attacks; ML-KEM covers the quantum one.',
    },
    {
      q: 'Roughly how much bigger is the hybrid client key share than plain X25519?',
      options: ['About 2×', 'About 10×', 'About 38×', 'The same size'],
      answer: 2,
      why: 'The ML-KEM-768 encapsulation key alone is 1,184 bytes; add the 32-byte X25519 point and the share is 1,216 bytes: 38 times the 32 bytes of X25519 alone.',
    },
  ],
  readMore: [
    { title: 'NIST FIPS 203: ML-KEM', url: 'https://csrc.nist.gov/pubs/fips/203/final' },
    { title: 'Quantum-safe key exchange – example', url: 'https://cryptobook.nakov.com/quantum-safe-cryptography/quantum-safe-key-exchange-example' },
  ],
});
