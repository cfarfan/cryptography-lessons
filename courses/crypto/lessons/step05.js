// Step 5: Key Exchange
window.LESSONS.push({
  id: 'dh-paint',
  step: 5,
  title: 'Diffie–Hellman with paint',
  summary: 'Ana and Ben agree on a secret color over café Wi-Fi while Eve sees every can of paint they send: mixing is easy, unmixing is not.',
  nodes: [
    { id: 'ana', label: 'Ana', sub: 'laptop at the café', kind: 'user', icon: 'laptop', x: 110, y: 290, w: 180 },
    { id: 'wifi', label: 'Café Wi-Fi', sub: 'everyone can listen', kind: 'external', tag: 'network', icon: 'network', x: 480, y: 290, w: 180 },
    { id: 'ben', label: 'Ben', sub: 'laptop at the café', kind: 'user', icon: 'laptop', x: 850, y: 290, w: 180 },
    { id: 'base', label: 'Public base', sub: 'yellow · known to all', kind: 'data', icon: 'layers', x: 480, y: 470, w: 200, appear: 1 },
    { id: 'eve', label: 'Eve', sub: 'copies every mix', kind: 'external', tag: 'attacker', icon: 'mask', x: 480, y: 90, w: 180, appear: 3 },
  ],
  edges: [
    { id: 'b-a', from: 'base', to: 'ana', dashed: true, appear: 1 },
    { id: 'b-b', from: 'base', to: 'ben', dashed: true, appear: 1 },
    { id: 'a-w', from: 'ana', to: 'wifi', bend: -40, appear: 3 },
    { id: 'w-b', from: 'wifi', to: 'ben', bend: -40, appear: 3 },
    { id: 'b-w', from: 'ben', to: 'wifi', bend: -40, appear: 3 },
    { id: 'w-a', from: 'wifi', to: 'ana', bend: -40, appear: 3 },
    { id: 'w-e', from: 'wifi', to: 'eve', label: 'copy', dashed: true, appear: 3 },
  ],
  steps: [
    {
      title: 'Two strangers, one open network',
      text: [
        'Ana and Ben want to encrypt their chat, so they need the same secret key. They have never met, and everything they send crosses the café Wi-Fi.',
        'Can two people agree on a secret while everyone listens? That is <b>key exchange</b>.',
      ],
      focus: ['ana', 'wifi', 'ben'],
      states: { wifi: 'warn' },
      metrics: [{ label: 'Shared secret', value: 'none yet', tone: 'warn' }, { label: 'Private channel', value: 'none', tone: 'bad' }],
    },
    {
      title: 'Start from a public color',
      text: [
        'Think of secrets as paint. Both agree, in public, on a <b>base color</b>: yellow.',
        'Nothing is hidden yet. Anyone at the café may know the base.',
      ],
      focus: ['base', 'ana', 'ben', 'b-a', 'b-b'],
      flows: [{ edge: 'b-a', label: 'yellow', tone: 'warn' }, { edge: 'b-b', label: 'yellow', tone: 'warn' }],
    },
    {
      title: 'Each mixes in a private color',
      text: [
        'Ana adds a <b>private color</b>, red, that she never sends. Ben adds blue. Ana now holds orange, Ben holds green.',
        'Mixing takes a second. Separating a mix back into its colors is practically impossible.',
      ],
      focus: ['ana', 'ben', 'base'],
      states: { ana: 'pulse', ben: 'pulse' },
      subs: { ana: 'secret red · mix orange', ben: 'secret blue · mix green' },
      takeaway: 'Easy one way, hard to undo: that asymmetry is the whole trick.',
    },
    {
      title: 'Swap the mixes in public',
      text: [
        'They send their mixes over the Wi-Fi. Eve copies both: she now has yellow, orange and green.',
        'That is fine. The <b>public values</b> are meant to be seen.',
      ],
      focus: ['ana', 'ben', 'wifi', 'eve', 'a-w', 'w-b', 'b-w', 'w-a', 'w-e'],
      flows: [
        { edge: 'a-w', label: 'orange', tone: 'accent' },
        { edge: 'w-b', label: 'orange', tone: 'accent', delay: 0.8 },
        { edge: 'b-w', label: 'green', tone: 'good', delay: 0.3 },
        { edge: 'w-a', label: 'green', tone: 'good', delay: 1.1 },
        { edge: 'w-e', label: 'copies', tone: 'bad', delay: 1.4 },
      ],
      subs: { eve: 'has yellow, orange, green' },
    },
    {
      title: 'Add your own secret once more',
      text: [
        'Ana pours her red into Ben\'s green. Ben pours his blue into Ana\'s orange.',
        'Both cans now hold yellow + red + blue: the same brown. That brown is their <b>shared secret</b>.',
      ],
      focus: ['ana', 'ben'],
      states: { ana: 'good', ben: 'good' },
      subs: { ana: 'green + red = brown', ben: 'orange + blue = brown' },
      metrics: [{ label: 'Shared secret', value: 'brown', tone: 'good' }],
      takeaway: 'Same three colors, different order, same result.',
    },
    {
      title: 'Eve has every can but the right one',
      text: [
        'Eve could mix orange and green, but that has two yellows: the wrong shade. To get brown she must pull red or blue out of a mix, which she cannot.',
        'In real Diffie–Hellman, paint is numbers and unmixing is a <b>hard math problem</b>.',
      ],
      focus: ['eve', 'ana', 'ben'],
      states: { eve: 'bad', ana: 'good', ben: 'good' },
      subs: { eve: 'orange + green = wrong shade' },
      metrics: [{ label: 'Shared secret', value: 'brown', tone: 'good' }, { label: 'Eve', value: 'stuck', tone: 'good' }],
      takeaway: 'Diffie–Hellman: publish mixes, keep the ingredients, both reach one secret.',
    },
  ],
  quiz: [
    {
      q: 'In the paint version, which item must Ana never send over the Wi-Fi?',
      options: ['The base yellow', 'Her orange mix', 'Her private red', 'Ben\'s green mix'],
      answer: 2,
      why: 'The base and the mixes are public by design. Only the private ingredient stays home; it is what Eve would need.',
    },
    {
      q: 'Why can\'t Eve just mix the two public mixes to get the secret?',
      options: ['The result contains the base twice, so it is the wrong value', 'Mixing is too slow for her', 'The Wi-Fi encrypts the mixes', 'She does not know the base'],
      answer: 0,
      why: 'orange + green = yellow + yellow + red + blue. The secret needs exactly one base, so she would have to unmix, which is the hard direction.',
    },
  ],
  readMore: [
    { title: 'Key exchange', url: 'https://cryptobook.nakov.com/key-exchange' },
    { title: 'Diffie–Hellman key exchange', url: 'https://cryptobook.nakov.com/key-exchange/diffie-hellman-key-exchange' },
  ],
});

window.LESSONS.push({
  id: 'dh-numbers',
  step: 5,
  title: 'Diffie–Hellman with numbers',
  summary: 'The paint becomes modular powers: with toy numbers p = 23 and g = 5, Ana and Ben both reach the secret 2, and Eve faces a discrete logarithm.',
  nodes: [
    { id: 'params', label: 'Public settings', sub: 'p = 23 (prime) · g = 5', kind: 'note', x: 480, y: 70, w: 240 },
    { id: 'ana', label: 'Ana', sub: 'private a = 6', kind: 'user', icon: 'laptop', x: 130, y: 270, w: 210 },
    { id: 'ben', label: 'Ben', sub: 'private b = 15', kind: 'user', icon: 'laptop', x: 830, y: 270, w: 210 },
    { id: 'eve', label: 'Eve', sub: 'knows p and g', kind: 'external', tag: 'attacker', icon: 'mask', x: 480, y: 460, w: 230, appear: 2 },
  ],
  edges: [
    { id: 'p-a', from: 'params', to: 'ana', dashed: true },
    { id: 'p-b', from: 'params', to: 'ben', dashed: true },
    { id: 'a-b', from: 'ana', to: 'ben', label: 'A = 8', bend: -40, appear: 2 },
    { id: 'b-a', from: 'ben', to: 'ana', label: 'B = 19', bend: -40, appear: 2 },
    { id: 'a-e', from: 'ana', to: 'eve', label: 'overheard', dashed: true, appear: 2 },
    { id: 'b-e', from: 'ben', to: 'eve', label: 'overheard', dashed: true, appear: 2 },
  ],
  steps: [
    {
      title: 'Public numbers, private numbers',
      text: [
        'Paint becomes arithmetic. Everyone knows a prime <code>p = 23</code> and a base <code>g = 5</code>. These are toy sizes so you can check the math.',
        'Ana picks a <b>private exponent</b> <code>a = 6</code>; Ben picks <code>b = 15</code>. Neither is ever sent.',
      ],
      focus: ['params', 'ana', 'ben', 'p-a', 'p-b'],
      flows: [{ edge: 'p-a', label: 'p, g', tone: 'info' }, { edge: 'p-b', label: 'p, g', tone: 'info' }],
      metrics: [{ label: 'p (toy)', value: '23', tone: 'info' }, { label: 'Real p', value: '2048+ bits', tone: 'warn' }],
    },
    {
      title: 'Mix: raise g to your secret',
      text: [
        'Ana computes <code>A = g^a mod p</code>: 5<sup>6</sup> = 15,625, and 15,625 mod 23 = 8. Ben gets <code>B = 5^15 mod 23 = 19</code>.',
        '<b>mod p</b> keeps only the remainder, so the numbers never grow past p and the exponent is hidden.',
      ],
      focus: ['ana', 'ben'],
      states: { ana: 'pulse', ben: 'pulse' },
      subs: { ana: 'a = 6 · A = 8', ben: 'b = 15 · B = 19' },
      callout: [{ node: 'ana', text: '5⁶ = 15,625 → mod 23 = 8', below: true }, { node: 'ben', text: '5¹⁵ mod 23 = 19', below: true }],
    },
    {
      title: 'Swap A and B in the open',
      text: [
        'Ana sends 8, Ben sends 19. Eve records both. These are the <b>public keys</b> of this exchange.',
        'Eve now knows p, g, A and B: everything except a and b.',
      ],
      focus: ['ana', 'ben', 'eve', 'a-b', 'b-a', 'a-e', 'b-e'],
      flows: [
        { edge: 'a-b' },
        { edge: 'b-a', delay: 0.4 },
        { edge: 'a-e', label: 'copy', tone: 'bad', delay: 0.9 },
        { edge: 'b-e', label: 'copy', tone: 'bad', delay: 1.1 },
      ],
      subs: { eve: 'knows 23, 5, 8, 19' },
    },
    {
      title: 'Both land on the same number',
      text: [
        'Ana computes <code>B^a = 19^6 mod 23 = 2</code>. Ben computes <code>A^b = 8^15 mod 23 = 2</code>.',
        'Both equal <code>g^(a·b) mod p</code>, just in a different order. 2 is the <b>shared secret</b>; a hash of it becomes the AES key.',
      ],
      focus: ['ana', 'ben'],
      states: { ana: 'good', ben: 'good' },
      subs: { ana: '19⁶ mod 23 = 2', ben: '8¹⁵ mod 23 = 2' },
      metrics: [{ label: 'Shared secret', value: '2', tone: 'good' }, { label: 'Sent over the wire', value: 'never', tone: 'good' }],
      takeaway: '(g^b)^a = (g^a)^b: same secret, computed on each side.',
    },
    {
      title: 'Eve must undo a power',
      text: [
        'To get the secret, Eve needs a: the number with <code>5^a mod 23 = 8</code>. Finding it is the <b>discrete logarithm</b> problem.',
        'With p = 23 she simply tries all 22 exponents. Toy numbers fall instantly.',
      ],
      focus: ['eve'],
      states: { eve: 'warn' },
      subs: { eve: 'find a: 5^a mod 23 = 8' },
      callout: { node: 'eve', text: '5, 2, 10, 4, 20, 8 ✓ → a = 6' },
      metrics: [{ label: 'Tries at p = 23', value: '≤ 22', tone: 'bad' }],
    },
    {
      title: 'Real sizes make it hopeless',
      text: [
        'Real Diffie–Hellman uses a <b>2048-bit</b> prime or larger: a 617-digit number. Even the best known algorithms cannot take that logarithm in any useful time.',
        'Elliptic-curve Diffie–Hellman (X25519) gets the same safety from much smaller keys.',
      ],
      focus: ['eve', 'ana', 'ben'],
      states: { eve: 'bad', ana: 'good', ben: 'good' },
      subs: { eve: 'p has 617 digits: stuck' },
      metrics: [{ label: 'p (real)', value: '2048 bits', tone: 'good' }, { label: 'Security', value: '≈ 112 bits', tone: 'good' }],
      takeaway: 'Diffie–Hellman is safe because exponentiation mod p is easy and its inverse, the discrete log, is not.',
    },
  ],
  quiz: [
    {
      q: 'Toy run: p = 23, g = 5, Ana\'s a = 2, Ben\'s b = 3. What is A, the value Ana sends?',
      options: ['10', '2', '25', '8'],
      answer: 1,
      why: 'A = g^a mod p = 5² mod 23 = 25 mod 23 = 2. The remainder after dividing by p is what gets sent.',
    },
    {
      q: 'Eve has p, g, A and B. Which problem must she solve to get the shared secret?',
      options: ['Factor p into primes', 'Find a from g^a mod p = A (discrete logarithm)', 'Reverse a hash function', 'Guess the AES key directly'],
      answer: 1,
      why: 'Knowing a (or b) lets her compute the secret. Recovering an exponent from g^a mod p is the discrete log problem, infeasible at 2048 bits.',
    },
  ],
  readMore: [
    { title: 'Diffie–Hellman key exchange', url: 'https://cryptobook.nakov.com/key-exchange/diffie-hellman-key-exchange' },
    { title: 'DHKE – examples', url: 'https://cryptobook.nakov.com/key-exchange/dhke-examples' },
  ],
});

window.LESSONS.push({
  id: 'mitm',
  step: 5,
  title: 'The man in the middle',
  summary: 'On a fake hotel hotspot, Mallory runs one Diffie–Hellman exchange with Ana and another with Ben, then reads everything in between, until Ben signs his half.',
  nodes: [
    { id: 'ana', label: 'Ana', sub: 'sends A', kind: 'user', icon: 'laptop', x: 110, y: 260, w: 180 },
    { id: 'mal', label: 'Mallory', sub: 'runs the hotspot', kind: 'external', tag: 'attacker', icon: 'mask', x: 480, y: 260, w: 200 },
    { id: 'ben', label: 'Ben', sub: 'sends B', kind: 'user', icon: 'laptop', x: 850, y: 260, w: 180 },
    { id: 'cert', label: 'Ben\'s certificate', sub: 'vouches for his signing key', kind: 'data', icon: 'receipt', x: 200, y: 460, w: 220, appear: 5 },
  ],
  edges: [
    { id: 'a-m', from: 'ana', to: 'mal', bend: -40 },
    { id: 'm-a', from: 'mal', to: 'ana', bend: -40, appear: 2 },
    { id: 'm-b', from: 'mal', to: 'ben', bend: -40, appear: 1 },
    { id: 'b-m', from: 'ben', to: 'mal', bend: -40, appear: 2 },
    { id: 'c-a', from: 'cert', to: 'ana', label: 'verify', dashed: true, appear: 5 },
  ],
  steps: [
    {
      title: 'Ana\'s half goes to the wrong place',
      text: [
        'Ana joins "Hotel_Guest" Wi-Fi. It is Mallory\'s laptop. Ana starts Diffie–Hellman with Ben and sends her value A.',
        'Plain Diffie–Hellman is <b>unauthenticated</b>: nothing in A or B says who sent it.',
      ],
      focus: ['ana', 'mal', 'a-m'],
      flows: [{ edge: 'a-m', label: 'A' }],
      states: { mal: 'pulse' },
      metrics: [{ label: 'Proof of who sent A', value: 'none', tone: 'bad' }],
    },
    {
      title: 'Mallory poses as Ana',
      text: [
        'Mallory keeps A and sends Ben her own value, M, as if it came from Ana.',
        'Ben has no way to tell M from a real A: both are just numbers. This <b>substitution</b> is the core of the attack.',
      ],
      focus: ['mal', 'ben', 'm-b'],
      flows: [{ edge: 'm-b', label: 'M (as Ana)', tone: 'bad' }],
      subs: { ben: 'thinks M is Ana\'s' },
    },
    {
      title: 'Mallory poses as Ben',
      text: [
        'Ben replies with B. Mallory keeps it and sends M to Ana as if it were Ben\'s.',
        'Each side finishes a <b>normal-looking exchange</b>. No error appears anywhere.',
      ],
      focus: ['ana', 'mal', 'ben', 'b-m', 'm-a'],
      flows: [{ edge: 'b-m', label: 'B' }, { edge: 'm-a', label: 'M (as Ben)', tone: 'bad', delay: 0.9 }],
      subs: { ana: 'thinks M is Ben\'s' },
    },
    {
      title: 'Two keys, one in the middle',
      text: [
        'Ana shares key K1 with Mallory; Ben shares K2 with Mallory. Ana and Ben share nothing.',
        'Mallory holds both keys: she is the <b>man in the middle</b>.',
      ],
      focus: ['ana', 'mal', 'ben'],
      states: { mal: 'bad' },
      subs: { ana: 'key K1 (with Mallory)', ben: 'key K2 (with Mallory)', mal: 'holds K1 and K2' },
      metrics: [{ label: 'Keys made', value: '2', tone: 'bad' }, { label: 'Shared by Ana and Ben', value: '0', tone: 'bad' }],
      takeaway: 'The math worked perfectly. It just ran with the wrong person.',
    },
    {
      title: 'Decrypt, read, re-encrypt, forward',
      text: [
        'Ana sends a message under K1. Mallory decrypts it, reads or edits it, encrypts it again under K2 and passes it on.',
        'Both sides see a working encrypted chat. This silent <b>relay</b> can run for hours.',
      ],
      focus: ['ana', 'mal', 'ben', 'a-m', 'm-b'],
      flows: [{ edge: 'a-m', label: 'K1 message', tone: 'warn' }, { edge: 'm-b', label: 'K2 message', tone: 'bad', delay: 1.0 }],
      states: { mal: 'bad' },
      callout: { node: 'mal', text: '"Door code is 4417": read, then forwarded', below: true },
    },
    {
      title: 'The fix: Ben signs his half',
      text: [
        'Ben signs B with a long-term private key, and his <b>certificate</b> tells Ana which key is really his. Mallory cannot sign M as Ben, so Ana rejects it.',
        'Signatures and certificates come in steps 10 and 11.',
      ],
      focus: ['ana', 'mal', 'cert', 'm-a', 'c-a'],
      flows: [{ edge: 'c-a', label: 'Ben\'s key', tone: 'info' }, { edge: 'm-a', label: 'M, bad signature', tone: 'bad', delay: 0.8 }],
      states: { ana: 'good', mal: 'bad' },
      subs: { ana: 'rejects M: not signed by Ben', ben: 'signs B' },
      metrics: [{ label: 'Proof of who sent B', value: 'signature', tone: 'good' }],
      takeaway: 'Key exchange gives secrecy; only authentication tells you who you share it with.',
    },
  ],
  quiz: [
    {
      q: 'A Diffie–Hellman exchange completes with no errors on both sides. What does that prove?',
      options: ['Nobody was listening', 'Each side shares a key with someone, not necessarily each other', 'The shared key is 2048 bits long', 'The connection is authenticated'],
      answer: 1,
      why: 'A man in the middle produces two perfectly valid exchanges. Without signatures, success says nothing about who is on the other end.',
    },
    {
      q: 'Which change stops the man in the middle?',
      options: ['Use a bigger prime p', 'Run the exchange twice', 'Hash the shared secret before use', 'Sign the DH values with a key the other side can verify'],
      answer: 3,
      why: 'The attack swaps public values. A signature tied to a known identity makes a swapped value detectable; bigger numbers or extra hashing do not.',
    },
  ],
  readMore: [
    { title: 'Key exchange', url: 'https://cryptobook.nakov.com/key-exchange' },
  ],
});
