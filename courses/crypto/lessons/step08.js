// Step 8: RSA
window.LESSONS.push({
  id: 'rsa-keys',
  step: 8,
  title: 'An RSA key pair',
  summary: 'With toy primes 61 and 53, Ben builds an RSA key pair, Ana encrypts 65 into 2790, and only the private exponent turns it back.',
  nodes: [
    { id: 'primes', label: 'Secret primes', sub: 'p = 61, q = 53', kind: 'data', icon: 'dice', x: 480, y: 80, w: 210 },
    { id: 'pub', label: 'Public key', sub: 'n = 3233, e = 17', kind: 'data', icon: 'key', x: 170, y: 250, w: 210, appear: 1 },
    { id: 'priv', label: 'Private key', sub: 'd = 2753', kind: 'data', icon: 'key', x: 790, y: 250, w: 210, appear: 2 },
    { id: 'eve', label: 'Eve', sub: 'sees n and e', kind: 'external', tag: 'attacker', icon: 'mask', x: 480, y: 270, w: 190, appear: 5 },
    { id: 'ana', label: 'Ana', sub: 'message m = 65', kind: 'user', icon: 'laptop', x: 170, y: 450, w: 190, appear: 3 },
    { id: 'ct', label: 'Ciphertext', sub: 'c = 2790', kind: 'data', icon: 'lock', x: 480, y: 450, w: 190, appear: 3 },
    { id: 'ben', label: 'Ben', sub: 'makes the keys', kind: 'user', icon: 'laptop', x: 790, y: 450, w: 190 },
  ],
  edges: [
    { id: 'pr-pub', from: 'primes', to: 'pub', label: 'n = p·q', appear: 1 },
    { id: 'pr-priv', from: 'primes', to: 'priv', label: 'via φ', appear: 2 },
    { id: 'pub-ana', from: 'pub', to: 'ana', label: 'published', dashed: true, appear: 3 },
    { id: 'ana-ct', from: 'ana', to: 'ct', label: 'm¹⁷ mod n', appear: 3 },
    { id: 'ct-ben', from: 'ct', to: 'ben', label: 'c^d mod n', appear: 4 },
    { id: 'priv-ben', from: 'priv', to: 'ben', dashed: true, appear: 4 },
    { id: 'pub-eve', from: 'pub', to: 'eve', dashed: true, appear: 5 },
  ],
  steps: [
    {
      title: 'Start with two secret primes',
      text: [
        'Ben wants anyone to send him secrets. He picks two random <b>primes</b>, p = 61 and q = 53, and tells no one.',
        'These are toy sizes so the math fits on screen. Real RSA primes are 1,024 bits or more each.',
      ],
      focus: ['primes', 'ben'],
      states: { primes: 'pulse' },
      metrics: [{ label: 'p, q (toy)', value: '61, 53', tone: 'info' }, { label: 'Real p, q', value: '1,024+ bits each', tone: 'warn' }],
    },
    {
      title: 'The public key: n and e',
      text: [
        'Ben multiplies them: n = 61 × 53 = 3233. With a small exponent e = 17, the pair (n, e) is his <b>public key</b>.',
        'He can post it anywhere. Multiplying was easy; going back from 3233 to 61 and 53 is the hard direction.',
      ],
      focus: ['primes', 'pub', 'pr-pub'],
      flows: [{ edge: 'pr-pub', label: '61 × 53', tone: 'info' }],
      metrics: [{ label: 'n', value: '3233', tone: 'info' }, { label: 'e', value: '17', tone: 'info' }],
    },
    {
      title: 'The private key: d',
      text: [
        'Ben computes φ = (p − 1)(q − 1) = 60 × 52 = 3120, then the number d with e·d ≡ 1 (mod φ): d = 2753.',
        'That d is the <b>private key</b>. Computing it needs φ, and φ needs p and q.',
      ],
      focus: ['primes', 'priv', 'pr-priv'],
      flows: [{ edge: 'pr-priv', label: 'φ = 3120', tone: 'warn' }],
      states: { priv: 'pulse' },
      callout: { node: 'priv', text: '17 × 2753 = 46,801 = 15 × 3120 + 1', below: true },
      metrics: [{ label: 'φ', value: '3120', tone: 'warn' }, { label: 'd', value: '2753', tone: 'warn' }],
    },
    {
      title: 'Ana encrypts with the public key',
      text: [
        'Ana fetches (3233, 17) and encrypts her message m = 65: <code>c = m^e mod n</code> = 65<sup>17</sup> mod 3233 = 2790.',
        'Anyone could do this step. That is the point of <b>public-key encryption</b>.',
      ],
      focus: ['pub', 'ana', 'ct', 'pub-ana', 'ana-ct'],
      flows: [{ edge: 'pub-ana', label: '(3233, 17)', tone: 'info' }, { edge: 'ana-ct', label: '65', delay: 0.9 }],
      metrics: [{ label: 'm', value: '65', tone: 'info' }, { label: 'c', value: '2790', tone: 'info' }],
    },
    {
      title: 'Only Ben can decrypt',
      text: [
        'Ben computes <code>m = c^d mod n</code> = 2790<sup>2753</sup> mod 3233 = 65. The message is back.',
        'Raising to e and then to d undoes itself because e·d ≡ 1 (mod φ). This is the RSA <b>trapdoor</b>.',
      ],
      focus: ['ct', 'ben', 'priv', 'ct-ben', 'priv-ben'],
      flows: [{ edge: 'priv-ben', label: 'd', tone: 'warn' }, { edge: 'ct-ben', label: '2790', delay: 0.5 }],
      states: { ben: 'good' },
      subs: { ben: 'recovers m = 65' },
      takeaway: 'Encrypt with (n, e); decrypt with d. Same n, different exponents.',
    },
    {
      title: 'Safety rests on factoring',
      text: [
        'Eve sees n = 3233 and e = 17. If she can <b>factor</b> n into 61 × 53, she rebuilds φ and d. With toy numbers she can, instantly.',
        'Real n is 2048 to 4096 bits (617 to 1,234 digits). No known method factors it in any useful time.',
      ],
      focus: ['pub', 'eve', 'pub-eve', 'primes'],
      flows: [{ edge: 'pub-eve', label: '3233', tone: 'bad' }],
      states: { eve: 'warn', primes: 'warn' },
      subs: { eve: '3233 = 61 × 53 (toy: easy)' },
      metrics: [{ label: 'Toy n', value: 'factored instantly', tone: 'bad' }, { label: 'Real n', value: '2048–4096 bits', tone: 'good' }],
      takeaway: 'Whoever factors n gets the private key. Big n keeps that out of reach.',
    },
  ],
  quiz: [
    {
      q: 'Toy RSA with p = 5, q = 11 and e = 3. What is n, and what is φ?',
      options: ['n = 55, φ = 40', 'n = 16, φ = 40', 'n = 55, φ = 54', 'n = 40, φ = 55'],
      answer: 0,
      why: 'n = p·q = 55. φ = (p − 1)(q − 1) = 4 × 10 = 40. Then d is the inverse of 3 mod 40, which is 27.',
    },
    {
      q: 'Which of these may Ben safely publish?',
      options: ['p and q', 'd', 'φ', 'n and e'],
      answer: 3,
      why: 'The public key is (n, e). Each of p, q, φ or d lets anyone compute the private key.',
    },
  ],
  readMore: [
    { title: 'The RSA cryptosystem – concepts', url: 'https://cryptobook.nakov.com/asymmetric-key-ciphers/the-rsa-cryptosystem-concepts' },
    { title: 'Asymmetric key ciphers', url: 'https://cryptobook.nakov.com/asymmetric-key-ciphers' },
  ],
});

window.LESSONS.push({
  id: 'textbook-rsa',
  step: 8,
  title: 'Textbook RSA is broken',
  summary: 'A "yes"/"no" vote encrypted with raw RSA is read by anyone who encrypts both answers with the public key and compares; OAEP\'s randomness stops it.',
  nodes: [
    { id: 'pub', label: 'Election public key', sub: '(n, e): anyone can get it', kind: 'data', icon: 'key', x: 480, y: 80, w: 250 },
    { id: 'voter', label: 'Voter', sub: 'votes "yes"', kind: 'user', icon: 'vote', x: 110, y: 270, w: 180 },
    { id: 'enc', label: 'RSA encrypt', sub: 'c = m^e mod n, raw', kind: 'service', icon: 'lock', x: 480, y: 270, w: 210 },
    { id: 'box', label: 'Ballot server', sub: 'stores c', kind: 'service', icon: 'inbox', x: 850, y: 270, w: 180 },
    { id: 'eve', label: 'Eve', sub: 'sees ballots in transit', kind: 'external', tag: 'attacker', icon: 'mask', x: 480, y: 460, w: 210, appear: 2 },
    { id: 'table', label: 'Eve\'s guess table', sub: '"yes" → 5c1f… · "no" → 0e73…', kind: 'note', x: 820, y: 460, w: 240, appear: 2 },
  ],
  edges: [
    { id: 'p-e', from: 'pub', to: 'enc', dashed: true },
    { id: 'v-e', from: 'voter', to: 'enc' },
    { id: 'e-b', from: 'enc', to: 'box' },
    { id: 'e-eve', from: 'enc', to: 'eve', label: 'copy', dashed: true, appear: 2 },
    { id: 'eve-t', from: 'eve', to: 'table', label: 'compare', appear: 2 },
  ],
  steps: [
    {
      title: 'A secret ballot with RSA',
      text: [
        'An online vote encrypts each ballot with the election\'s RSA public key, straight from the formula: <code>c = m^e mod n</code>, no padding.',
        'That is <b>textbook RSA</b>. There are only two possible messages: "yes" and "no".',
      ],
      focus: ['pub', 'voter', 'enc', 'box', 'p-e', 'v-e', 'e-b'],
      flows: [{ edge: 'p-e', label: '(n, e)', tone: 'info' }, { edge: 'v-e', label: '"yes"', delay: 0.3 }, { edge: 'e-b', label: '5c1f…', delay: 1.1 }],
      metrics: [{ label: 'Possible votes', value: '2', tone: 'warn' }],
    },
    {
      title: 'Same vote, same ciphertext',
      text: [
        'Nothing random goes into the formula. Every "yes" encrypts to exactly <code>5c1f…</code>, every time, for every voter.',
        'Textbook RSA is <b>deterministic</b>.',
      ],
      focus: ['voter', 'enc', 'box', 'v-e', 'e-b'],
      flows: [{ edge: 'v-e', label: '"yes"', count: 2 }, { edge: 'e-b', label: '5c1f…', tone: 'warn', count: 2, delay: 1.0 }],
      states: { enc: 'warn' },
      callout: { node: 'enc', text: '"yes" → 5c1f…, again and again', below: true },
    },
    {
      title: 'Eve encrypts every possible vote',
      text: [
        'The public key is public, so Eve encrypts "yes" and "no" herself. Two encryptions build her whole <b>guess table</b>.',
        'She never needs the private key.',
      ],
      focus: ['eve', 'table', 'pub', 'eve-t'],
      flows: [{ edge: 'eve-t', label: '"yes", "no"', tone: 'info' }],
      metrics: [{ label: 'Encryptions Eve needs', value: '2', tone: 'bad' }],
    },
    {
      title: 'Match, and the vote is out',
      text: [
        'Eve copies a ballot off the network and looks it up: <code>5c1f…</code> is "yes". Every ballot is readable the same way.',
        'With few possible messages, a deterministic cipher is a <b>lookup table</b>.',
      ],
      focus: ['enc', 'eve', 'table', 'e-eve', 'eve-t'],
      flows: [{ edge: 'e-eve', label: '5c1f…', tone: 'bad' }, { edge: 'eve-t', label: 'match: "yes"', tone: 'bad', delay: 0.9 }],
      states: { eve: 'bad', voter: 'bad' },
      subs: { table: '5c1f… = "yes" ✓' },
      metrics: [{ label: 'Ballots read', value: 'all', tone: 'bad' }],
      takeaway: 'Deterministic encryption + a small set of messages = no secrecy.',
    },
    {
      title: 'OAEP adds randomness',
      text: [
        '<b>OAEP</b> padding mixes fresh random bytes into the message before the RSA step. The same "yes" now gives a different ciphertext every time.',
        'Eve\'s table matches nothing, and OAEP also blocks other tampering tricks.',
      ],
      focus: ['voter', 'enc', 'box', 'eve', 'table', 'v-e', 'e-b', 'e-eve', 'eve-t'],
      flows: [
        { edge: 'v-e', label: '"yes"' },
        { edge: 'e-b', label: '91a4…', tone: 'good', delay: 0.9 },
        { edge: 'e-eve', label: '91a4…', delay: 0.9 },
        { edge: 'eve-t', label: 'no match', tone: 'good', delay: 1.7 },
      ],
      states: { enc: 'good', voter: 'good' },
      subs: { enc: 'RSA-OAEP: random padding', table: '91a4… → no match' },
      metrics: [{ label: 'Same vote, same ciphertext', value: 'never', tone: 'good' }],
      takeaway: 'Never use raw RSA. Encrypt with RSA-OAEP (and sign with RSA-PSS).',
    },
  ],
  quiz: [
    {
      q: 'A hospital encrypts each patient\'s blood type (8 possible values) with raw RSA under a published key. How hard is it to read them all?',
      options: ['Impossible without the private key', 'Easy: encrypt all 8 values and compare', 'It needs factoring n', 'Only possible with a quantum computer'],
      answer: 1,
      why: 'Raw RSA is deterministic and the key is public, so 8 encryptions give a complete lookup table.',
    },
    {
      q: 'What does OAEP change?',
      options: ['It makes the key longer', 'It hides the public key', 'It mixes random bytes into each message, so ciphertexts never repeat', 'It replaces RSA with AES'],
      answer: 2,
      why: 'OAEP is randomized padding applied before the RSA operation. Same message, different ciphertext each time, so guess-and-compare fails.',
    },
  ],
  readMore: [
    { title: 'The RSA cryptosystem – concepts', url: 'https://cryptobook.nakov.com/asymmetric-key-ciphers/the-rsa-cryptosystem-concepts' },
    { title: 'RSA encrypt / decrypt – examples', url: 'https://cryptobook.nakov.com/asymmetric-key-ciphers/rsa-encrypt-decrypt-examples' },
  ],
});

window.LESSONS.push({
  id: 'hybrid-encryption',
  step: 8,
  title: 'Hybrid encryption',
  summary: 'To send a 2 GB backup to someone\'s RSA public key, encrypt the data with a fresh AES-GCM key and use RSA only to wrap that 32-byte key.',
  nodes: [
    { id: 'backup', label: 'Backup', sub: '2 GB', kind: 'data', icon: 'database', x: 120, y: 110, w: 190 },
    { id: 'aes', label: 'AES-256-GCM', sub: 'fast, any size', kind: 'service', icon: 'lock', x: 460, y: 110, w: 210, appear: 2 },
    { id: 'key', label: 'AES key', sub: '32 random bytes', kind: 'data', icon: 'key', x: 120, y: 430, w: 190, appear: 1 },
    { id: 'rsa', label: 'RSA-OAEP', sub: 'recipient\'s public key', kind: 'service', icon: 'lock', x: 460, y: 430, w: 230 },
    { id: 'pkg', label: 'Encrypted package', sub: 'empty', kind: 'data', icon: 'box', x: 810, y: 210, w: 230, appear: 2 },
    { id: 'rcpt', label: 'Recipient', sub: 'holds the private key', kind: 'user', icon: 'user', x: 810, y: 440, w: 210, appear: 4 },
  ],
  edges: [
    { id: 'b-r', from: 'backup', to: 'rsa', label: 'all 2 GB?', hide: 1 },
    { id: 'b-a', from: 'backup', to: 'aes', appear: 2 },
    { id: 'k-a', from: 'key', to: 'aes', dashed: true, appear: 2 },
    { id: 'a-p', from: 'aes', to: 'pkg', appear: 2 },
    { id: 'k-r', from: 'key', to: 'rsa', appear: 3 },
    { id: 'r-p', from: 'rsa', to: 'pkg', appear: 3 },
    { id: 'p-rc', from: 'pkg', to: 'rcpt', appear: 4 },
  ],
  steps: [
    {
      title: 'RSA can\'t carry 2 GB',
      text: [
        'You must send a 2 GB backup to a partner who only gave you an RSA-2048 public key. RSA-OAEP with SHA-256 fits at most <b>190 bytes</b> per operation.',
        'That would be over 10 million RSA operations, each thousands of times slower than AES on the same bytes.',
      ],
      focus: ['backup', 'rsa', 'b-r'],
      flows: [{ edge: 'b-r', label: '2 GB', tone: 'bad' }],
      states: { rsa: 'bad' },
      metrics: [{ label: 'RSA-2048 OAEP limit', value: '190 bytes', tone: 'bad' }, { label: 'Operations needed', value: '> 10 million', tone: 'bad' }],
    },
    {
      title: 'Make a fresh AES key',
      text: [
        'Instead, generate a random 256-bit AES key just for this backup: 32 bytes from a secure random generator.',
        'This one-off key is the <b>data key</b> (or session key).',
      ],
      focus: ['key'],
      states: { key: 'pulse' },
      metrics: [{ label: 'Data key', value: '32 bytes', tone: 'info' }],
    },
    {
      title: 'AES-GCM encrypts the data',
      text: [
        'AES-256-GCM encrypts the full 2 GB with the data key and adds a 16-byte tag. With AES hardware that takes about a second.',
        'This part carries the bulk: <b>symmetric</b> speed for the big data.',
      ],
      focus: ['backup', 'key', 'aes', 'pkg', 'b-a', 'k-a', 'a-p'],
      flows: [{ edge: 'k-a', label: 'key', tone: 'info' }, { edge: 'b-a', label: '2 GB', delay: 0.3 }, { edge: 'a-p', label: 'ciphertext', tone: 'good', delay: 1.1 }],
      states: { aes: 'good' },
      subs: { pkg: '2 GB ciphertext + tag' },
    },
    {
      title: 'RSA wraps only the key',
      text: [
        'Now RSA-OAEP encrypts just the 32-byte AES key with the recipient\'s public key. Out comes 256 bytes: the <b>wrapped key</b>.',
        'One RSA operation, well under the 190-byte limit.',
      ],
      focus: ['key', 'rsa', 'pkg', 'k-r', 'r-p'],
      flows: [{ edge: 'k-r', label: '32 B', tone: 'info' }, { edge: 'r-p', label: '256 B', tone: 'good', delay: 0.9 }],
      states: { rsa: 'good' },
      subs: { pkg: '2 GB ciphertext + 256-byte wrapped key' },
      metrics: [{ label: 'RSA operations', value: '1', tone: 'good' }, { label: 'Overhead', value: '256 + 16 bytes', tone: 'good' }],
      takeaway: 'Asymmetric for the key, symmetric for the data.',
    },
    {
      title: 'The recipient reverses it',
      text: [
        'The recipient\'s private key unwraps the AES key; AES-GCM checks the tag and decrypts the 2 GB.',
        'This is <b>hybrid encryption</b>, the pattern behind PGP, S/MIME and cloud "envelope encryption".',
      ],
      focus: ['pkg', 'rcpt', 'p-rc'],
      flows: [{ edge: 'p-rc', label: 'package', tone: 'good' }],
      states: { rcpt: 'good', pkg: 'good' },
      subs: { rcpt: 'unwraps key → decrypts 2 GB' },
      takeaway: 'Public-key crypto moves a small secret; a symmetric AEAD moves the data.',
    },
  ],
  quiz: [
    {
      q: 'In hybrid encryption, what does the RSA public key actually encrypt?',
      options: ['The whole file, in 190-byte pieces', 'Only a random symmetric key', 'The file\'s hash', 'The AES-GCM tag'],
      answer: 1,
      why: 'RSA wraps the short random data key. The data itself goes through the fast symmetric AEAD.',
    },
    {
      q: 'You send the same 2 GB backup to three recipients. What is the cheapest correct approach?',
      options: ['Encrypt the backup three times with three AES keys', 'Encrypt it once with one AES key, and wrap that key three times, once per recipient\'s RSA key', 'Encrypt it with RSA three times', 'Send the AES key in plaintext with the file'],
      answer: 1,
      why: 'The bulk encryption is done once. Each recipient only needs their own 256-byte wrapped copy of the same data key.',
    },
  ],
  readMore: [
    { title: 'Asymmetric key ciphers', url: 'https://cryptobook.nakov.com/asymmetric-key-ciphers' },
    { title: 'RSA encrypt / decrypt – examples', url: 'https://cryptobook.nakov.com/asymmetric-key-ciphers/rsa-encrypt-decrypt-examples' },
  ],
});
