// Step 9: Elliptic Curves
window.LESSONS.push({
  id: 'ecc-points',
  step: 9,
  title: 'Points on a curve',
  summary: 'A private key is a number k and the public key is the point k·G: easy to compute, practically impossible to undo, and ten times smaller than an RSA key of the same strength.',
  nodes: [
    { id: 'k', label: 'Private key k', sub: 'toy: k = 7', kind: 'data', tag: 'secret', icon: 'key', x: 140, y: 140, w: 200 },
    { id: 'g', label: 'Base point G', sub: 'toy: (15, 13)', kind: 'data', tag: 'public', icon: 'target', x: 140, y: 400, w: 200 },
    { id: 'mul', label: 'Multiply k·G', sub: 'add G to itself k times', kind: 'service', tag: 'math', icon: 'zap', x: 450, y: 270, w: 210 },
    { id: 'pub', label: 'Public key P', sub: 'toy: 7·G = (10, 15)', kind: 'data', tag: 'public', icon: 'key', x: 790, y: 270, w: 220, appear: 1 },
    { id: 'eve', label: 'Attacker', sub: 'knows G and P', kind: 'external', tag: 'attacker', icon: 'mask', x: 450, y: 100, w: 190, appear: 3 },
    { id: 'curve', label: 'Toy curve', sub: 'y² = x³ + 7, mod 17 · 18 points', kind: 'note', x: 790, y: 440, w: 240, hide: 4 },
    { id: 'rsa', label: 'RSA-3072 key', sub: 'modulus: 384 bytes', kind: 'data', tag: 'same strength', icon: 'key', x: 790, y: 440, w: 220, appear: 4 },
  ],
  edges: [
    { id: 'k-m', from: 'k', to: 'mul', label: 'k' },
    { id: 'g-m', from: 'g', to: 'mul', label: 'G' },
    { id: 'm-p', from: 'mul', to: 'pub', label: 'k·G', appear: 1 },
    { id: 'p-e', from: 'pub', to: 'eve', label: 'P', dashed: true, appear: 3 },
    { id: 'e-k', from: 'eve', to: 'k', label: 'k = ?', dashed: true, appear: 3 },
  ],
  steps: [
    {
      title: 'A curve is a set of points',
      text: [
        'An <b>elliptic curve</b> is every point (x, y) that solves an equation like y² = x³ + 7, with all math done modulo a prime.',
        'Our toy curve uses the prime 17 and has just 18 points. Everyone agrees on one public starting point, G = (15, 13).',
      ],
      focus: ['g', 'curve'],
      states: { g: 'pulse' },
      metrics: [{ label: 'Toy prime', value: '17', tone: 'info' }, { label: 'Points', value: '18', tone: 'info' }],
    },
    {
      title: 'Public key = k times G',
      text: [
        'Two points can be added to get a third point on the curve. Adding G to itself k times is written k·G.',
        'Your <b>private key</b> is just the number k. Your public key is the point P = k·G. With the toy k = 7, P = (10, 15).',
      ],
      focus: ['k', 'g', 'mul', 'pub', 'k-m', 'g-m', 'm-p'],
      flows: [{ edge: 'k-m', label: '7' }, { edge: 'g-m', label: 'G', delay: 0.2 }, { edge: 'm-p', label: '(10, 15)', tone: 'good', delay: 1.0 }],
      states: { pub: 'good' },
      takeaway: 'Private key: a number. Public key: a point.',
    },
    {
      title: 'Fast: double-and-add',
      text: [
        'Real keys are 256-bit numbers, about 10⁷⁷. Adding G that many times would never finish.',
        '<b>Double-and-add</b> doubles G again and again (2G, 4G, 8G…) and adds the ones matching the bits of k. That is about 256 doublings: well under a millisecond.',
      ],
      focus: ['k', 'mul', 'pub', 'k-m', 'm-p'],
      flows: [{ edge: 'k-m', label: '256-bit k' }, { edge: 'm-p', label: 'P', tone: 'good', delay: 0.8 }],
      subs: { k: 'a 256-bit number', g: 'fixed by the curve', mul: '~256 doublings + adds', pub: 'a point (x, y)' },
      callout: { node: 'mul', text: 'toy: 7 = 4 + 2 + 1, so 7·G = 4G + 2G + G', below: true },
      metrics: [{ label: 'Point steps', value: '~384', tone: 'good' }, { label: 'Time', value: '< 1 ms', tone: 'good' }],
    },
    {
      title: 'Hard: going back from P to k',
      text: [
        'An attacker sees G and P and wants k. That is the <b>elliptic-curve discrete log</b> problem.',
        'Points jump around the curve with no pattern, so there is no shortcut. The best known attack needs about 2¹²⁸ steps on a 256-bit curve.',
      ],
      focus: ['eve', 'pub', 'k', 'p-e', 'e-k'],
      flows: [{ edge: 'p-e', label: 'P' }, { edge: 'e-k', label: 'k?', tone: 'bad', delay: 0.8 }],
      states: { eve: 'bad', k: 'good' },
      metrics: [{ label: 'Forward', value: '< 1 ms', tone: 'good' }, { label: 'Backward', value: '~2¹²⁸ steps', tone: 'bad' }],
      takeaway: 'k → P is fast; P → k is out of reach. That gap is the whole trick.',
    },
    {
      title: 'Same strength, far smaller keys',
      text: [
        'A 256-bit curve gives about <b>128-bit security</b>, roughly the same as RSA with a 3072-bit modulus.',
        'The curve public key fits in about 32 bytes; the RSA modulus needs 384. Smaller keys mean smaller handshakes and certificates.',
      ],
      focus: ['pub', 'rsa'],
      states: { pub: 'good', rsa: 'warn' },
      subs: { pub: 'about 32 bytes' },
      metrics: [{ label: 'Curve key', value: '32 B', tone: 'good' }, { label: 'RSA-3072', value: '384 B', tone: 'warn' }, { label: 'Security', value: '~128-bit', tone: 'info' }],
      takeaway: 'ECC: RSA-level security with keys about a tenth the size.',
    },
  ],
  quiz: [
    {
      q: 'You know G and someone\'s public key P = k·G. Why can\'t you find k by adding G to itself until you reach P?',
      options: ['Point addition is a secret operation', 'k is around 2²⁵⁶, so you would need far too many additions', 'P is encrypted with AES', 'The curve changes every day'],
      answer: 1,
      why: 'The curve and G are public. The only protection is size: walking from G to P one step at a time takes about as many steps as k, and smarter attacks still need around 2¹²⁸.',
    },
    {
      q: 'A small sensor needs about 128-bit security and has little room for keys. Which public key is smallest?',
      options: ['RSA-3072, 384 bytes', 'RSA-2048, 256 bytes', 'A 256-bit curve key, about 32 bytes'],
      answer: 2,
      why: 'A 256-bit curve gives ~128-bit security in about 32 bytes. RSA-2048 is not only bigger but weaker (~112-bit).',
    },
  ],
  readMore: [
    { title: 'Elliptic curve cryptography (ECC)', url: 'https://cryptobook.nakov.com/asymmetric-key-ciphers/elliptic-curve-cryptography-ecc' },
  ],
});
