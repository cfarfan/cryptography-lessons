// Step 12: Post-Quantum
window.LESSONS.push({
  id: 'quantum-threat',
  step: 12,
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
        'RSA, X25519, ECDSA: every public-key scheme from this course falls. The recorded key exchange gives up its secret.',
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
