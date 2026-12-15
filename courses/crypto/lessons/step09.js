// Step 9: Elliptic Curves
window.LESSONS.push({
  id: 'ecc-points',
  step: 9,
  title: 'Points on a curve',
  summary: 'A private key is a number k and the public key is the point k·G: easy to compute, practically impossible to undo, and about 12 times smaller than an RSA key of the same strength.',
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
        '<b>Double-and-add</b> doubles G again and again (2G, 4G, 8G…) and adds the ones matching the bits of k. That is about 256 doublings plus about 128 additions (≈ 384 point steps): well under a millisecond.',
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

window.LESSONS.push({
  id: 'ecdh',
  step: 9,
  title: 'ECDH and X25519',
  summary: 'Two phones swap 32-byte public points in the open and each multiplies by its own secret: both land on the same point, while Eve, listening in, cannot.',
  nodes: [
    { id: 'alice', label: 'Ana\'s phone', sub: 'secret a', kind: 'user', icon: 'mobile', x: 140, y: 270, w: 200 },
    { id: 'bob', label: 'Ben\'s phone', sub: 'secret b', kind: 'user', icon: 'mobile', x: 820, y: 270, w: 200 },
    { id: 'eve', label: 'Eve', sub: 'sees G, A and B', kind: 'external', tag: 'attacker', icon: 'mask', x: 480, y: 100, w: 200, appear: 3 },
    { id: 'sa', label: 'a·B', sub: 'toy: 3·(5G) = 15G', kind: 'data', tag: 'Ana gets', icon: 'key', x: 140, y: 450, w: 200, appear: 2 },
    { id: 'sb', label: 'b·A', sub: 'toy: 5·(3G) = 15G', kind: 'data', tag: 'Ben gets', icon: 'key', x: 820, y: 450, w: 200, appear: 2 },
    { id: 'keys', label: 'Session keys', sub: 'HKDF(secret) → AES keys', kind: 'service', tag: 'KDF', icon: 'layers', x: 480, y: 450, w: 220, appear: 4 },
  ],
  edges: [
    { id: 'a-b', from: 'alice', to: 'bob', label: 'A = a·G', bend: -60 },
    { id: 'b-a', from: 'bob', to: 'alice', label: 'B = b·G', bend: -60 },
    { id: 'a-e', from: 'alice', to: 'eve', label: 'copy', dashed: true, appear: 3 },
    { id: 'b-e', from: 'bob', to: 'eve', label: 'copy', dashed: true, appear: 3 },
    { id: 'a-sa', from: 'alice', to: 'sa', appear: 2 },
    { id: 'b-sb', from: 'bob', to: 'sb', appear: 2 },
    { id: 'sa-k', from: 'sa', to: 'keys', appear: 4 },
    { id: 'sb-k', from: 'sb', to: 'keys', appear: 4 },
  ],
  steps: [
    {
      title: 'Each side picks a secret number',
      text: [
        'Ana and Ben want a shared key, but every message between them crosses the open internet.',
        'Each picks a random secret (a, b) and computes a public point: A = a·G, B = b·G. With <b>X25519</b>, each public key is 32 bytes. Toy: a = 3, b = 5.',
      ],
      focus: ['alice', 'bob'],
      states: { alice: 'pulse', bob: 'pulse' },
      subs: { alice: 'secret a · toy a = 3', bob: 'secret b · toy b = 5' },
      metrics: [{ label: 'Public key', value: '32 B', tone: 'info' }, { label: 'Secret', value: '32 B', tone: 'info' }],
    },
    {
      title: 'Swap the public points in the open',
      text: [
        'They send A and B to each other. Nothing secret travels.',
        'TLS 1.3 carries A in the ClientHello and B in the ServerHello as a <b>key share</b>; Signal does the same with prekeys.',
      ],
      focus: ['alice', 'bob', 'a-b', 'b-a'],
      flows: [{ edge: 'a-b', label: 'A' }, { edge: 'b-a', label: 'B', delay: 0.6 }],
    },
    {
      title: 'Both land on the same point',
      text: [
        'Ana multiplies Ben\'s point by her secret: a·B. Ben does b·A. Both equal a·b·G, the <b>shared secret</b>.',
        'Toy: 3·(5G) = 5·(3G) = 15G. Order does not matter.',
      ],
      focus: ['alice', 'bob', 'sa', 'sb', 'a-sa', 'b-sb'],
      flows: [{ edge: 'a-sa', label: '×a', tone: 'good' }, { edge: 'b-sb', label: '×b', tone: 'good', delay: 0.3 }],
      states: { sa: 'good', sb: 'good' },
      takeaway: 'a·(b·G) = b·(a·G): same secret, never sent.',
    },
    {
      title: 'Eve is stuck',
      text: [
        'Eve copied G, A and B. To get a·b·G she needs a or b, which means solving the curve\'s discrete log.',
        'Adding A and B gives (a + b)·G, which is useless. That gap is the <b>Diffie–Hellman problem</b>.',
      ],
      focus: ['eve', 'a-e', 'b-e', 'sa', 'sb'],
      flows: [{ edge: 'a-e', label: 'A', tone: 'bad' }, { edge: 'b-e', label: 'B', tone: 'bad', delay: 0.6 }],
      states: { eve: 'bad', sa: 'good', sb: 'good' },
      callout: { node: 'eve', text: 'A + B = 8G, not 15G. No a, no b.' },
    },
    {
      title: 'Feed the secret through a KDF',
      text: [
        'A curve coordinate is not uniformly random bytes, so it never becomes a key directly.',
        'Each side runs it through a <b>KDF</b> such as HKDF, mixed with the handshake transcript, to get AES keys. Both get identical keys.',
      ],
      focus: ['sa', 'sb', 'keys', 'sa-k', 'sb-k'],
      flows: [{ edge: 'sa-k', label: '32 B', tone: 'good' }, { edge: 'sb-k', label: '32 B', tone: 'good', delay: 0.3 }],
      states: { keys: 'good' },
      metrics: [{ label: 'Shared secret', value: '32 B', tone: 'info' }, { label: 'Keys', value: 'AES-256', tone: 'good' }],
    },
    {
      title: 'Throw a and b away',
      text: [
        'After the handshake both phones delete a and b. Next session, new ones.',
        'Even if a long-term key leaks later, recorded traffic stays locked: <b>forward secrecy</b>.',
      ],
      focus: ['alice', 'bob', 'keys'],
      states: { alice: 'good', bob: 'good', keys: 'good' },
      subs: { alice: 'a deleted', bob: 'b deleted' },
      metrics: [{ label: 'Forward secrecy', value: 'yes', tone: 'good' }],
      takeaway: 'Fresh curve secrets per session, one shared point, a KDF on top.',
    },
  ],
  quiz: [
    {
      q: 'An attacker records an X25519 handshake today and steals the server\'s certificate key next year. Can she decrypt the recording?',
      options: ['Yes, the certificate key decrypts the session', 'No, the session secret came from one-time a and b that were deleted', 'Yes, but only if the session used AES-128'],
      answer: 1,
      why: 'With ephemeral ECDH the certificate key only signs; the session key came from a and b, which no longer exist. That is forward secrecy.',
    },
    {
      q: 'Why do Ana and Ben run the shared point through HKDF instead of using it as the AES key directly?',
      options: ['To make it shorter for the network', 'Because a curve coordinate is not uniform random bytes, and one secret should yield several separate keys', 'So Eve cannot see the point'],
      answer: 1,
      why: 'A KDF turns a structured secret into uniform, independent keys (client→server, server→client, and so on).',
    },
  ],
  readMore: [
    { title: 'ECDH key exchange', url: 'https://cryptobook.nakov.com/asymmetric-key-ciphers/ecdh-key-exchange' },
  ],
});

window.LESSONS.push({
  id: 'ecies',
  step: 9,
  title: 'ECIES: encrypt to a public key',
  summary: 'You encrypt a 2 MB file to a colleague who is offline: a one-time key pair, ECDH with their public key, a KDF and AES-GCM.',
  nodes: [
    { id: 'bpub', label: 'Colleague\'s key', sub: 'public B · 32 B', kind: 'data', tag: 'public', icon: 'key', x: 130, y: 110, w: 200 },
    { id: 'eph', label: 'One-time pair', sub: 'secret e · E = e·G', kind: 'service', tag: 'ephemeral', icon: 'dice', x: 130, y: 290, w: 200, appear: 1 },
    { id: 'file', label: 'Your file', sub: 'report.pdf · 2 MB', kind: 'data', icon: 'file', x: 130, y: 450, w: 200 },
    { id: 'ecdh', label: 'ECDH + KDF', sub: 'e·B → HKDF', kind: 'service', icon: 'merge', x: 450, y: 180, w: 200, appear: 2 },
    { id: 'aes', label: 'AES-256-GCM', sub: 'encrypt + tag', kind: 'service', tag: 'cipher', icon: 'lock', x: 450, y: 450, w: 200, appear: 3 },
    { id: 'pkg', label: 'What you send', sub: 'E + ciphertext + tag', kind: 'data', icon: 'box', x: 790, y: 310, w: 230, appear: 4 },
    { id: 'bob', label: 'Colleague', sub: 'secret b', kind: 'user', icon: 'user', x: 790, y: 100, w: 200, appear: 5 },
  ],
  edges: [
    { id: 'b-x', from: 'bpub', to: 'ecdh', label: 'B', appear: 2 },
    { id: 'e-x', from: 'eph', to: 'ecdh', label: 'e', appear: 2 },
    { id: 'x-a', from: 'ecdh', to: 'aes', label: 'AES key', appear: 3 },
    { id: 'f-a', from: 'file', to: 'aes', label: 'plaintext', appear: 3 },
    { id: 'e-p', from: 'eph', to: 'pkg', label: 'E', appear: 4 },
    { id: 'a-p', from: 'aes', to: 'pkg', label: 'sealed', appear: 4 },
    { id: 'p-b', from: 'pkg', to: 'bob', label: 'send', appear: 5 },
  ],
  steps: [
    {
      title: 'Encrypt for someone who is offline',
      text: [
        'You must send a 2 MB report to a colleague who is asleep. All you have is their public key B.',
        'There is no "encrypt with a curve key" operation, so you use <b>hybrid encryption</b>: the curve agrees on a key, AES encrypts the data.',
      ],
      focus: ['bpub', 'file'],
      states: { bpub: 'pulse' },
      metrics: [{ label: 'File', value: '2 MB', tone: 'info' }, { label: 'Their key', value: '32 B', tone: 'info' }],
    },
    {
      title: 'Make a one-time key pair',
      text: [
        'You generate a fresh random secret e and its point E = e·G.',
        'This <b>ephemeral key</b> pair exists for this one file only; the colleague needs no reply and no online step.',
      ],
      focus: ['eph'],
      states: { eph: 'pulse' },
    },
    {
      title: 'ECDH with their public key',
      text: [
        'Multiply their public point by your one-time secret: e·B. That is plain ECDH, just with one side offline.',
        'HKDF turns the shared point into a 256-bit <b>AES key</b>.',
      ],
      focus: ['bpub', 'eph', 'ecdh', 'b-x', 'e-x'],
      flows: [{ edge: 'b-x', label: 'B' }, { edge: 'e-x', label: 'e', delay: 0.3 }],
      states: { ecdh: 'good' },
    },
    {
      title: 'AES-GCM encrypts the file',
      text: [
        'AES-256-GCM encrypts the 2 MB file with that key and adds a 16-byte <b>authentication tag</b> that breaks if any byte is changed.',
        'The ciphertext is the same size as the file.',
      ],
      focus: ['ecdh', 'file', 'aes', 'x-a', 'f-a'],
      flows: [{ edge: 'x-a', label: 'key', tone: 'good' }, { edge: 'f-a', label: '2 MB', delay: 0.3 }],
      states: { aes: 'good' },
      metrics: [{ label: 'Ciphertext', value: '2 MB', tone: 'info' }, { label: 'Tag', value: '16 B', tone: 'info' }],
    },
    {
      title: 'Send E with the ciphertext, delete e',
      text: [
        'You send the one-time public point E, the ciphertext and the tag, then delete e.',
        'The extra cost is tiny: 32 + 16 = 48 bytes. E is public, so it can travel in the clear as the <b>header</b>.',
      ],
      focus: ['eph', 'aes', 'pkg', 'e-p', 'a-p'],
      flows: [{ edge: 'e-p', label: 'E' }, { edge: 'a-p', label: 'ct + tag', delay: 0.3 }],
      subs: { eph: 'e deleted · E sent' },
      metrics: [{ label: 'Overhead', value: '48 B', tone: 'good' }],
    },
    {
      title: 'The colleague rebuilds the same key',
      text: [
        'The colleague computes b·E. Since b·(e·G) = e·(b·G), it is the same point, so HKDF gives the same AES key.',
        'GCM checks the tag first; a single flipped byte makes <b>decryption</b> refuse.',
      ],
      focus: ['pkg', 'bob', 'p-b'],
      flows: [{ edge: 'p-b', label: 'package', tone: 'good' }],
      states: { bob: 'good' },
      subs: { bob: 'b·E → same key' },
      takeaway: 'ECIES = one-time ECDH + KDF + AES-GCM. Only the holder of b can open it.',
    },
  ],
  quiz: [
    {
      q: 'In ECIES, which of these does the sender need to have beforehand?',
      options: ['The recipient\'s private key', 'Only the recipient\'s public key', 'A password shared with the recipient', 'A live connection to the recipient'],
      answer: 1,
      why: 'The sender makes its own one-time key pair and does ECDH against the recipient\'s public key. Nothing secret is shared in advance.',
    },
    {
      q: 'A tool encrypts 1,000 files to the same colleague but reuses one ephemeral secret e for all of them. What goes wrong?',
      options: ['Nothing, e is never sent', 'Every file gets the same AES key, so one leaked key opens all of them', 'The files get bigger'],
      answer: 1,
      why: 'Same e and same B give the same shared point and the same AES key (and risk GCM nonce reuse). The pair must be fresh per message.',
    },
  ],
  readMore: [
    { title: 'ECIES hybrid encryption scheme', url: 'https://cryptobook.nakov.com/asymmetric-key-ciphers/ecies-public-key-encryption' },
    { title: 'ECC encryption / decryption', url: 'https://cryptobook.nakov.com/asymmetric-key-ciphers/ecc-encryption-decryption' },
  ],
});
