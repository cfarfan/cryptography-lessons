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
