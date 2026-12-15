// Step 0: Start
window.LESSONS.push({
  id: 'crypto-promises',
  step: 0,
  title: 'Lock, fingerprint, seal',
  summary: 'Ana emails Ben a $500 invoice over café Wi-Fi. Eve reads it, Mallory edits it, and each crypto tool stops a different attack.',
  nodes: [
    { id: 'ana', label: 'Ana', sub: 'invoice: $500', kind: 'user', icon: 'user', x: 110, y: 270, w: 160 },
    { id: 'wifi', label: 'Café Wi-Fi', sub: 'anyone nearby', kind: 'external', tag: 'network', icon: 'network', x: 470, y: 270, w: 180 },
    { id: 'ben', label: 'Ben', sub: 'pays invoices', kind: 'user', icon: 'receipt', x: 850, y: 270, w: 160 },
    { id: 'eve', label: 'Eve', sub: 'reads traffic', kind: 'external', tag: 'attacker', icon: 'mask', x: 470, y: 90, w: 170, appear: 1 },
    { id: 'mal', label: 'Mallory', sub: 'edits traffic', kind: 'external', tag: 'attacker', icon: 'mask', x: 470, y: 450, w: 170, appear: 2 },
    { id: 'tools', label: 'Toolbox', sub: '(empty)', kind: 'note', x: 140, y: 450, w: 210, appear: 3 },
  ],
  edges: [
    { id: 'a-w', from: 'ana', to: 'wifi', label: 'invoice' },
    { id: 'w-b', from: 'wifi', to: 'ben', label: 'invoice' },
    { id: 'w-e', from: 'wifi', to: 'eve', label: 'copy', dashed: true, appear: 1 },
    { id: 'm-w', from: 'mal', to: 'wifi', label: 'edit', appear: 2 },
  ],
  steps: [
    {
      title: 'An invoice crosses an open network',
      text: [
        'Ana sends Ben an invoice: pay $500 to her bank account. It travels over café Wi-Fi, where anyone nearby can see or change the packets.',
        'Cryptography makes a few separate <b>promises</b>. Let\'s see which attack each one stops.',
      ],
      focus: ['ana', 'wifi', 'ben', 'a-w', 'w-b'],
      flows: [{ edge: 'a-w', label: '$500' }, { edge: 'w-b', label: '$500', delay: 0.9 }],
      metrics: [{ label: 'Invoice', value: '$500', tone: 'info' }],
    },
    {
      title: 'Eve reads everything',
      text: [
        'Eve just listens. She copies the invoice and now knows Ana\'s bank account and who her clients are.',
        'The broken promise is <b>confidentiality</b>: only Ana and Ben should be able to read it.',
      ],
      focus: ['ana', 'wifi', 'eve', 'a-w', 'w-e'],
      flows: [{ edge: 'a-w', label: '$500' }, { edge: 'w-e', label: 'copy', tone: 'bad', delay: 0.9 }],
      states: { eve: 'bad' },
      callout: { node: 'eve', text: 'Pay $500 to IBAN DE89 3704…', below: true },
      metrics: [{ label: 'Confidentiality', value: 'broken', tone: 'bad' }],
    },
    {
      title: 'Mallory changes the amount',
      text: [
        'Mallory is worse: she sits in the middle and rewrites $500 as $5,000, with her own account number.',
        'Ben cannot tell. The broken promise is <b>integrity</b>: the message arrives exactly as sent.',
      ],
      focus: ['ana', 'wifi', 'ben', 'mal', 'a-w', 'm-w', 'w-b'],
      flows: [{ edge: 'a-w', label: '$500' }, { edge: 'm-w', label: 'edit', tone: 'bad', delay: 0.7 }, { edge: 'w-b', label: '$5,000', tone: 'bad', delay: 1.4 }],
      states: { mal: 'bad', ben: 'bad' },
      metrics: [{ label: 'Integrity', value: 'broken', tone: 'bad' }, { label: 'Ben pays', value: '$5,000', tone: 'bad' }],
    },
    {
      title: 'The lock: encryption',
      text: [
        'Ana and Ben share a secret key. Ana scrambles the invoice with it: <b>encryption</b>. Eve now copies only noise.',
        'Careful: a lock hides the content, but on its own it does not prove nobody tampered with it.',
      ],
      focus: ['ana', 'wifi', 'eve', 'tools', 'a-w', 'w-e'],
      flows: [{ edge: 'a-w', label: '9f3a…', tone: 'info' }, { edge: 'w-e', label: '9f3a…', tone: 'info', delay: 0.9 }],
      subs: { ana: 'encrypts with key', eve: 'sees only noise', tools: 'lock: secrecy' },
      callout: { node: 'eve', text: '9f3a 1c77 e0b2 … (noise)', below: true },
      metrics: [{ label: 'Confidentiality', value: 'kept', tone: 'good' }],
    },
    {
      title: 'The fingerprint: a hash',
      text: [
        'Ana attaches a <b>hash</b> of the invoice, a short fingerprint. Any change to the invoice changes it.',
        'But anyone can compute a hash. Mallory edits the amount, computes a fresh fingerprint, and Ben\'s check still passes.',
      ],
      focus: ['wifi', 'ben', 'mal', 'tools', 'm-w', 'w-b'],
      flows: [{ edge: 'm-w', label: '$5,000 + new hash', tone: 'bad' }, { edge: 'w-b', label: 'check passes', tone: 'bad', delay: 0.9 }],
      subs: { tools: 'lock: secrecy · hash: changes' },
      states: { mal: 'bad', ben: 'warn' },
      metrics: [{ label: 'Accidental change', value: 'caught', tone: 'good' }, { label: 'Mallory', value: 'not stopped', tone: 'bad' }],
    },
    {
      title: 'The seal: a MAC or signature',
      text: [
        'A seal is a fingerprint only the key holder can make. A <b>MAC</b> mixes the shared key into the tag; a digital signature uses Ana\'s private key.',
        'Mallory cannot recompute the seal for $5,000, so Ben rejects the edit.',
      ],
      focus: ['wifi', 'ben', 'mal', 'tools', 'm-w', 'w-b'],
      flows: [{ edge: 'm-w', label: '$5,000, old seal', tone: 'bad' }, { edge: 'w-b', label: 'seal fails', tone: 'good', delay: 0.9 }],
      subs: { ben: 'rejects bad seal', mal: 'edits rejected', tools: 'lock: secrecy · hash: changes · seal: sender' },
      states: { ben: 'good' },
      metrics: [{ label: 'Integrity', value: 'kept', tone: 'good' }, { label: 'Authenticity', value: 'kept', tone: 'good' }],
      takeaway: 'Only a keyed seal stops an attacker who can edit and recompute.',
    },
    {
      title: 'Each tool keeps one promise',
      text: [
        'Real systems such as HTTPS combine all three: encrypt for secrecy, seal for integrity and origin.',
        'When you choose a tool, first ask <b>which promise</b> you need. Most crypto bugs come from using a lock where a seal was needed, or the other way round.',
      ],
      flows: [{ edge: 'a-w', label: 'locked + sealed', tone: 'good' }, { edge: 'w-b', label: '$500', tone: 'good', delay: 0.9 }],
      subs: { ben: 'pays $500' },
      states: { ana: 'good', ben: 'good', tools: 'good' },
      metrics: [{ label: 'Secrecy', value: 'lock', tone: 'good' }, { label: 'Integrity', value: 'seal', tone: 'good' }, { label: 'Origin', value: 'seal', tone: 'good' }],
      takeaway: 'Lock hides it, fingerprint detects change, seal proves who sent it.',
    },
  ],
  quiz: [
    {
      q: 'A company encrypts its backups but never adds a MAC or signature. Which attack is NOT prevented?',
      options: ['Someone reading the backup files', 'Someone silently modifying the backup files', 'Someone guessing the file contents from the ciphertext'],
      answer: 1,
      why: 'Encryption gives secrecy. Detecting changes needs integrity protection: a MAC, a signature, or an authenticated cipher.',
    },
    {
      q: 'A download page lists a SHA-256 hash next to the file, both served from the same hacked server. What does the hash prove?',
      options: ['That the file is the original', 'Nothing useful: the attacker can replace both', 'That the server is authentic'],
      answer: 1,
      why: 'A hash has no key, so whoever can change the file can also publish a matching hash. Proving origin needs a seal: a MAC or a signature.',
    },
  ],
  readMore: [
    { title: 'Cryptography – overview', url: 'https://cryptobook.nakov.com/cryptography-overview' },
    { title: 'Encryption: symmetric and asymmetric', url: 'https://cryptobook.nakov.com/encryption-symmetric-and-asymmetric' },
  ],
});

window.LESSONS.push({
  id: 'kerckhoffs',
  step: 0,
  title: 'Secret key, public design',
  summary: 'An attacker has the full AES specification and the ciphertext; only the 128-bit key is missing, and trying every key would take about 10¹⁹ years.',
  nodes: [
    { id: 'design', label: 'AES design', sub: 'published, reviewed', kind: 'data', tag: 'public', icon: 'book', x: 130, y: 100, w: 190 },
    { id: 'key', label: 'Secret key', sub: '128 random bits', kind: 'data', tag: 'secret', icon: 'key', x: 130, y: 440, w: 190 },
    { id: 'enc', label: 'Encrypt', sub: 'AES-128', kind: 'service', tag: 'cipher', icon: 'lock', x: 420, y: 270, w: 170 },
    { id: 'ct', label: 'Ciphertext', sub: 'sent in the open', kind: 'data', icon: 'file', x: 790, y: 270, w: 190 },
    { id: 'atk', label: 'Attacker', sub: 'knows AES, not the key', kind: 'external', tag: 'attacker', icon: 'mask', x: 790, y: 90, w: 210, appear: 1 },
    { id: 'rig', label: 'Cracking rig', sub: '10¹² keys / second', kind: 'external', tag: 'attacker', icon: 'gpu', x: 540, y: 450, w: 210, appear: 2 },
  ],
  edges: [
    { id: 'd-e', from: 'design', to: 'enc', label: 'algorithm', dashed: true },
    { id: 'k-e', from: 'key', to: 'enc', label: 'key' },
    { id: 'e-c', from: 'enc', to: 'ct', label: 'ciphertext' },
    { id: 'd-a', from: 'design', to: 'atk', label: 'reads spec', dashed: true, appear: 1 },
    { id: 'r-c', from: 'rig', to: 'ct', label: 'try a key', appear: 2 },
  ],
  steps: [
    {
      title: 'Two inputs: the design and the key',
      text: [
        'A cipher like AES has two parts: the algorithm, which is public, and a key, which only you know.',
        '<b>Kerckhoffs\'s principle</b>: a system should stay secure even if everything except the key is public.',
      ],
      focus: ['design', 'key', 'enc', 'ct', 'd-e', 'k-e', 'e-c'],
      flows: [{ edge: 'd-e', label: 'AES' }, { edge: 'k-e', label: 'key', delay: 0.3 }, { edge: 'e-c', label: '9f3a…', tone: 'info', delay: 1.1 }],
      metrics: [{ label: 'Public', value: 'algorithm', tone: 'info' }, { label: 'Secret', value: 'key only', tone: 'good' }],
    },
    {
      title: 'Assume the attacker knows the design',
      text: [
        'The attacker reads the AES spec, downloads open-source code and captures the ciphertext. That is fine.',
        'Hiding the algorithm instead, <b>security through obscurity</b>, fails once someone reverse-engineers it, and a secret design never gets public review.',
      ],
      focus: ['design', 'atk', 'ct', 'd-a'],
      flows: [{ edge: 'd-a', label: 'spec', tone: 'warn' }],
      states: { atk: 'warn' },
      callout: { node: 'atk', text: 'I have the spec, the code and the ciphertext. No key.', below: true },
    },
    {
      title: 'All that is left: guess the key',
      text: [
        'Without a flaw in AES, the only attack is <b>brute force</b>: try keys one by one until the ciphertext decrypts to sense.',
        'This rig tries a trillion (10¹²) keys every second.',
      ],
      focus: ['rig', 'ct', 'key', 'r-c'],
      flows: [{ edge: 'r-c', label: 'key #1', tone: 'bad' }, { edge: 'r-c', label: 'key #2', tone: 'bad', delay: 0.5 }, { edge: 'r-c', label: 'key #3', tone: 'bad', delay: 1.0 }],
      metrics: [{ label: 'Possible keys', value: '2¹²⁸ ≈ 3.4×10³⁸', tone: 'info' }, { label: 'Speed', value: '10¹² / s', tone: 'warn' }],
    },
    {
      title: '10¹⁹ years',
      text: [
        '3.4×10³⁸ keys at 10¹² per second is about 3.4×10²⁶ seconds: roughly <b>10¹⁹ years</b> to try them all.',
        'The universe is about 1.4×10¹⁰ years old. A billion such rigs still need ten billion years.',
      ],
      focus: ['rig', 'ct', 'key', 'r-c'],
      flows: [{ edge: 'r-c', label: 'still guessing', tone: 'warn', count: 2 }],
      states: { key: 'good', ct: 'good' },
      metrics: [{ label: 'Time to try all', value: '≈ 10¹⁹ years', tone: 'good' }, { label: 'Universe age', value: '1.4×10¹⁰ years', tone: 'info' }],
      takeaway: 'A 128-bit key cannot be brute-forced. Attackers look for other weaknesses.',
    },
    {
      title: 'A 40-bit key falls in a second',
      text: [
        'In the 1990s, US export rules limited some products to 40-bit keys, so-called <b>export-grade</b> crypto.',
        '2⁴⁰ is about 1.1×10¹² keys: this same rig tries them all in about one second.',
      ],
      focus: ['rig', 'ct', 'key', 'r-c'],
      flows: [{ edge: 'r-c', label: 'found it', tone: 'bad' }],
      subs: { key: '40 bits (export grade)' },
      states: { key: 'bad', ct: 'bad', rig: 'bad' },
      metrics: [{ label: 'Possible keys', value: '2⁴⁰ ≈ 1.1×10¹²', tone: 'bad' }, { label: 'Time to try all', value: '≈ 1 second', tone: 'bad' }],
    },
    {
      title: 'Each bit doubles the work',
      text: [
        'Going from 40 to 128 bits does not make the attack 3 times harder: it makes it 2⁸⁸ times harder, because every extra bit <b>doubles</b> the keys.',
        'So keep the design public, the key secret, and the key long.',
      ],
      focus: ['design', 'key', 'enc', 'ct', 'd-e', 'k-e', 'e-c'],
      flows: [{ edge: 'k-e', label: '128-bit key', tone: 'good' }, { edge: 'e-c', label: '9f3a…', tone: 'good', delay: 0.8 }],
      subs: { key: '128 random bits' },
      states: { key: 'good', design: 'good' },
      metrics: [{ label: '40 → 128 bits', value: '2⁸⁸ × more work', tone: 'good' }],
      takeaway: 'Public algorithm, secret key, long key.',
    },
  ],
  quiz: [
    {
      q: 'DES uses 56-bit keys. At 10¹² keys per second, roughly how long does it take to try all of them?',
      options: ['About 20 hours', 'About 2,000 years', 'About 10¹⁹ years', 'About one second'],
      answer: 0,
      why: '2⁵⁶ ≈ 7.2×10¹⁶ keys ÷ 10¹² per second ≈ 72,000 seconds, about 20 hours. That is why DES was retired.',
    },
    {
      q: 'A vendor says: "Our cipher is proprietary and secret, so it is safer than AES." What is the best reply?',
      options: ['Agreed: attackers cannot attack what they cannot see', 'A secret design leaks eventually and was never publicly reviewed; only the key should be secret', 'Only if its key is longer than 128 bits'],
      answer: 1,
      why: 'Kerckhoffs\'s principle: assume the attacker knows the algorithm. Public, well-studied ciphers are trusted precisely because many experts failed to break them.',
    },
  ],
  readMore: [
    { title: 'Cryptography – overview', url: 'https://cryptobook.nakov.com/cryptography-overview' },
    { title: 'Encryption: symmetric and asymmetric', url: 'https://cryptobook.nakov.com/encryption-symmetric-and-asymmetric' },
  ],
});
