// Step 1: Hashes
window.LESSONS.push({
  id: 'hash-fingerprint',
  step: 1,
  title: 'A hash is a fingerprint',
  summary: 'You download a 4 GB Linux ISO and check it against the published SHA-256: 32 bytes that change completely if a single bit of the file changes.',
  nodes: [
    { id: 'iso', label: 'linux.iso', sub: '4 GB download', kind: 'data', icon: 'file', x: 130, y: 130, w: 190 },
    { id: 'bad', label: 'Corrupted copy', sub: 'one bit flipped', kind: 'data', icon: 'alert', x: 130, y: 430, w: 190, appear: 3 },
    { id: 'sha', label: 'SHA-256', sub: 'hash function', kind: 'service', tag: 'hash', icon: 'sum', x: 440, y: 280, w: 170 },
    { id: 'dig', label: 'Your digest', sub: '32 bytes', kind: 'data', icon: 'tag', x: 790, y: 130, w: 210 },
    { id: 'pub', label: 'Published hash', sub: 'release page, HTTPS', kind: 'external', icon: 'globe', x: 790, y: 430, w: 210, appear: 2 },
  ],
  edges: [
    { id: 'i-s', from: 'iso', to: 'sha', label: 'read 4 GB' },
    { id: 's-d', from: 'sha', to: 'dig', label: 'digest' },
    { id: 'p-d', from: 'pub', to: 'dig', label: 'compare', dashed: true, appear: 2 },
    { id: 'b-s', from: 'bad', to: 'sha', label: 'read 4 GB', appear: 3 },
    { id: 'd-i', from: 'dig', to: 'iso', label: 'reverse?', dashed: true, bend: -40, appear: 4 },
  ],
  steps: [
    {
      title: 'Is this 4 GB file the real one?',
      text: [
        'You download a 4 GB Linux installer from a mirror. A few bits could be damaged, or the mirror could serve a tampered file.',
        'A <b>hash function</b> such as SHA-256 reads every byte and outputs a short digest: a fingerprint of the file.',
      ],
      focus: ['iso', 'sha', 'dig', 'i-s', 's-d'],
      flows: [{ edge: 'i-s', label: '4 GB' }, { edge: 's-d', label: 'e3b7…41fa', delay: 1.0 }],
      metrics: [{ label: 'Input', value: '4 GB', tone: 'info' }, { label: 'Digest', value: '32 bytes', tone: 'info' }],
    },
    {
      title: 'Same input, same digest, fixed size',
      text: [
        'Hash the same file again and you get exactly the same 64 hex characters. Hashing is <b>deterministic</b>.',
        'A 1-byte file and a 4 GB file both give 256 bits. The digest size never depends on the input.',
      ],
      focus: ['iso', 'sha', 'dig', 'i-s', 's-d'],
      flows: [{ edge: 'i-s', label: 'same 4 GB' }, { edge: 's-d', label: 'e3b7…41fa', tone: 'good', delay: 1.0 }],
      subs: { dig: '256 bits · e3b7…41fa' },
      callout: { node: 'dig', text: 'Run 1: e3b7…41fa · Run 2: e3b7…41fa', below: true },
    },
    {
      title: 'Compare with the published hash',
      text: [
        'The project publishes the SHA-256 of each release on its own site. You compare your digest with it.',
        'All 64 characters match, so your file is bit-for-bit the release. That check is <b>integrity</b> verification.',
      ],
      focus: ['dig', 'pub', 'p-d'],
      flows: [{ edge: 'p-d', label: 'e3b7…41fa', tone: 'good' }],
      states: { dig: 'good', pub: 'good' },
      metrics: [{ label: 'Match', value: '64 / 64 hex', tone: 'good' }],
      takeaway: 'Equal digests mean, in practice, equal files.',
    },
    {
      title: 'Flip one bit, change half the digest',
      text: [
        'Now hash a copy with one flipped bit out of 32 billion. The new digest looks completely unrelated.',
        'About half of the 256 output bits change. This is the <b>avalanche effect</b>: there is no "almost matching" digest.',
      ],
      focus: ['bad', 'sha', 'dig', 'pub', 'b-s', 's-d', 'p-d'],
      flows: [{ edge: 'b-s', label: '1 bit off', tone: 'warn' }, { edge: 's-d', label: '07c2…b19e', tone: 'bad', delay: 1.0 }],
      subs: { dig: '256 bits · 07c2…b19e' },
      states: { dig: 'bad', bad: 'bad' },
      metrics: [{ label: 'Input bits changed', value: '1 of 3.2×10¹⁰', tone: 'warn' }, { label: 'Digest bits changed', value: '≈ 128 of 256', tone: 'bad' }],
    },
    {
      title: 'You cannot run it backwards',
      text: [
        'Could someone rebuild the 4 GB file from its 32-byte digest? No: a hash is one-way.',
        'Finding any input for a given digest needs about 2²⁵⁶ tries. That is <b>preimage resistance</b>.',
      ],
      focus: ['dig', 'iso', 'd-i'],
      flows: [{ edge: 'd-i', label: 'reverse?', tone: 'bad' }],
      subs: { dig: '256 bits · e3b7…41fa' },
      states: { iso: 'good' },
      metrics: [{ label: 'Reverse a digest', value: '≈ 2²⁵⁶ tries', tone: 'good' }],
      takeaway: 'A hash: same input, same fixed-size digest; tiny change, totally new digest; no way back.',
    },
  ],
  quiz: [
    {
      q: 'You hash a 10-byte file and a 10 GB file with SHA-256. How long are the two digests?',
      options: ['10 bytes and about 10 GB', 'Both 32 bytes (256 bits)', 'Both 64 bytes', 'It depends on the content'],
      answer: 1,
      why: 'A hash function always produces a fixed-size output. SHA-256 gives 256 bits, shown as 64 hex characters.',
    },
    {
      q: 'Two downloads have digests that differ only in the last hex character. What does that tell you?',
      options: ['The files are almost identical', 'The files differ; nothing more can be read from the digests', 'Only the last byte of the file differs'],
      answer: 1,
      why: 'Because of the avalanche effect, similar digests do not mean similar files. Any difference in the digest just means the inputs differ.',
    },
  ],
  readMore: [
    { title: 'Hash functions', url: 'https://cryptobook.nakov.com/cryptographic-hash-functions' },
    { title: 'Hash functions: applications', url: 'https://cryptobook.nakov.com/cryptographic-hash-functions/hash-functions-applications' },
  ],
});

window.LESSONS.push({
  id: 'hash-collisions',
  step: 1,
  title: 'Collisions and the birthday bound',
  summary: 'In a room of 23 people a shared birthday is a coin flip. The same math means an n-bit hash resists collisions for only about 2^(n/2) tries.',
  nodes: [
    { id: 'room', label: 'Party of 23', sub: '365 possible birthdays', kind: 'user', icon: 'users', x: 120, y: 110, w: 190 },
    { id: 'pairs', label: 'Pairs', sub: '23 × 22 / 2 = 253', kind: 'metric', icon: 'sum', x: 470, y: 110, w: 180, appear: 1 },
    { id: 'match', label: 'Shared birthday', sub: 'chance: ?', kind: 'metric', icon: 'target', x: 820, y: 110, w: 200 },
    { id: 'hash', label: 'n-bit hash', sub: '2ⁿ possible digests', kind: 'service', tag: 'hash', icon: 'sum', x: 120, y: 420, w: 190, appear: 2 },
    { id: 'atk', label: 'Collision hunt', sub: 'hash random inputs', kind: 'external', tag: 'attacker', icon: 'mask', x: 470, y: 420, w: 180, appear: 2 },
    { id: 'real', label: 'Real hashes', sub: 'MD5 · 128 bits', kind: 'note', x: 820, y: 420, w: 200, appear: 3 },
  ],
  edges: [
    { id: 'r-p', from: 'room', to: 'pairs', label: 'compare all', appear: 1 },
    { id: 'p-m', from: 'pairs', to: 'match', label: 'any equal?', appear: 1 },
    { id: 'r-m', from: 'room', to: 'match', label: 'guess', dashed: true, bend: -50, hide: 1 },
    { id: 'h-a', from: 'hash', to: 'atk' },
    { id: 'a-r', from: 'atk', to: 'real', appear: 3 },
  ],
  steps: [
    {
      title: '23 people, 365 birthdays',
      text: [
        'At a party of 23, what is the chance that two guests share a birthday? Most people guess around 6%, since 23 is small next to 365.',
        'The real answer is surprising, and it is the key to the <b>birthday paradox</b>.',
      ],
      focus: ['room', 'match', 'r-m'],
      flows: [{ edge: 'r-m', label: '6%?', tone: 'warn' }],
      metrics: [{ label: 'Guests', value: '23', tone: 'info' }, { label: 'Days', value: '365', tone: 'info' }],
    },
    {
      title: 'It is about pairs, not people',
      text: [
        'Any two guests can match, and 23 guests form 253 <b>pairs</b>. Each pair has a 1 in 365 chance.',
        'With that many chances, the odds of at least one match reach 50.7%. Roughly: matches appear after about √365 ≈ 19 people.',
      ],
      focus: ['room', 'pairs', 'match', 'r-p', 'p-m'],
      flows: [{ edge: 'r-p', label: '253 pairs' }, { edge: 'p-m', label: 'match!', tone: 'bad', delay: 0.9 }],
      subs: { match: 'chance: 50.7%' },
      states: { match: 'warn' },
      metrics: [{ label: 'Pairs', value: '253', tone: 'info' }, { label: 'P(match)', value: '50.7%', tone: 'warn' }],
    },
    {
      title: 'Hashes have birthdays too',
      text: [
        'A <b>collision</b> is two different inputs with the same digest. An attacker hashes random inputs and waits for any two to match.',
        'For an n-bit hash that takes about 2<sup>n/2</sup> tries, the square root of 2ⁿ, just like √365 for birthdays.',
      ],
      focus: ['hash', 'atk', 'h-a'],
      flows: [{ edge: 'h-a', label: 'digest', tone: 'warn', count: 3 }],
      metrics: [{ label: 'Hit one given digest', value: '≈ 2ⁿ', tone: 'good' }, { label: 'Find any pair', value: '≈ 2^(n/2)', tone: 'warn' }],
      takeaway: 'An n-bit hash gives only about n/2 bits of collision resistance.',
    },
    {
      title: 'MD5: 128 bits, broken',
      text: [
        'MD5 has 128-bit digests, so even a perfect design would give only 2⁶⁴ collision resistance.',
        'Worse, researchers found shortcuts in 2004. Today a laptop finds MD5 collisions in seconds. MD5 is <b>broken</b> for anything security-related.',
      ],
      focus: ['atk', 'real', 'a-r'],
      flows: [{ edge: 'a-r', label: 'seconds', tone: 'bad' }],
      states: { real: 'bad' },
      metrics: [{ label: 'MD5 bound', value: '2⁶⁴', tone: 'warn' }, { label: 'Real attack', value: 'seconds', tone: 'bad' }],
    },
    {
      title: 'SHA-1: 160 bits, SHAttered',
      text: [
        'SHA-1 has 160-bit digests: a 2⁸⁰ bound. In 2017 the <b>SHAttered</b> attack built two different PDFs with the same SHA-1.',
        'It cost about 2⁶³ SHA-1 computations, huge but affordable for Google-scale hardware. Browsers had already stopped trusting SHA-1 certificates.',
      ],
      focus: ['atk', 'real', 'a-r'],
      flows: [{ edge: 'a-r', label: '≈ 2⁶³ work', tone: 'bad' }],
      subs: { real: 'SHA-1 · 160 bits' },
      states: { real: 'bad' },
      metrics: [{ label: 'SHA-1 bound', value: '2⁸⁰', tone: 'warn' }, { label: 'SHAttered (2017)', value: '≈ 2⁶³', tone: 'bad' }],
    },
    {
      title: 'SHA-256: 2¹²⁸ and holding',
      text: [
        'SHA-256 has 256-bit digests, so a collision needs about 2¹²⁸ tries, the same as brute-forcing a 128-bit key.',
        'No shortcut is known. Use <b>SHA-256</b>, SHA-3 or BLAKE2 whenever collisions matter: certificates, signatures, file IDs.',
      ],
      focus: ['hash', 'atk', 'real', 'h-a', 'a-r'],
      flows: [{ edge: 'h-a', label: 'digest', tone: 'warn' }, { edge: 'a-r', label: '2¹²⁸ needed', tone: 'good', delay: 0.8 }],
      subs: { hash: '256 bits · 2²⁵⁶ digests', real: 'SHA-256 · 256 bits' },
      states: { real: 'good' },
      metrics: [{ label: 'SHA-256 bound', value: '2¹²⁸', tone: 'good' }, { label: 'Known attack', value: 'none', tone: 'good' }],
      takeaway: 'Want 128-bit collision safety? You need a 256-bit hash.',
    },
  ],
  quiz: [
    {
      q: 'A system uses a 64-bit hash as a unique ID for uploaded files. Roughly how many files until a collision becomes likely?',
      options: ['About 2⁶⁴ files', 'About 2³² files, around 4 billion', 'About 64 files', 'Never: 64 bits is plenty'],
      answer: 1,
      why: 'By the birthday bound, collisions become likely after about 2^(n/2) items: 2³² for a 64-bit hash.',
    },
    {
      q: 'Why are MD5 and SHA-1 considered broken, while SHA-256 is not?',
      options: ['They are slower to compute', 'Practical collision attacks exist for them; none is known for SHA-256', 'Their digests can be reversed to the original input'],
      answer: 1,
      why: 'Researchers built real colliding inputs for MD5 (2004) and SHA-1 (SHAttered, 2017). SHA-256 has no known shortcut below its 2¹²⁸ birthday bound.',
    },
  ],
  readMore: [
    { title: 'Crypto hashes and collisions', url: 'https://cryptobook.nakov.com/cryptographic-hash-functions/crypto-hashes-and-collisions' },
    { title: 'Secure hash algorithms', url: 'https://cryptobook.nakov.com/cryptographic-hash-functions/secure-hash-algorithms' },
  ],
});

window.LESSONS.push({
  id: 'proof-of-work',
  step: 1,
  title: 'Proof of work',
  summary: 'A miner must find a nonce whose SHA-256 digest starts with 0000: about 65,536 tries on average, while anyone can check the answer with one hash.',
  nodes: [
    { id: 'blk', label: 'Block data', sub: 'transactions + nonce 0', kind: 'data', icon: 'box', x: 130, y: 210, w: 200 },
    { id: 'sha', label: 'SHA-256', sub: 'one hash per try', kind: 'service', tag: 'hash', icon: 'sum', x: 450, y: 210, w: 170 },
    { id: 'chk', label: 'Starts 0000?', sub: 'the target', kind: 'service', tag: 'check', icon: 'filter', x: 810, y: 210, w: 190 },
    { id: 'ver', label: 'Any node', sub: 'checks the answer', kind: 'user', icon: 'users', x: 810, y: 440, w: 190, appear: 4 },
  ],
  edges: [
    { id: 'b-s', from: 'blk', to: 'sha', label: 'data + nonce' },
    { id: 's-c', from: 'sha', to: 'chk', label: 'digest' },
    { id: 'c-b', from: 'chk', to: 'blk', label: 'no: nonce + 1', bend: -110, appear: 1 },
    { id: 'c-v', from: 'chk', to: 'ver', appear: 4 },
  ],
  steps: [
    {
      title: 'A puzzle only brute force can solve',
      text: [
        'A miner wants to publish a block. The rule: SHA-256 of the block, including a counter called the <b>nonce</b>, must start with four hex zeros.',
        'With nonce 0 the digest starts with 8c1f. Not good enough.',
      ],
      focus: ['blk', 'sha', 'chk', 'b-s', 's-c'],
      flows: [{ edge: 'b-s', label: 'nonce 0' }, { edge: 's-c', label: '8c1f…', tone: 'bad', delay: 0.9 }],
      states: { chk: 'bad' },
      metrics: [{ label: 'Target', value: '0000…', tone: 'info' }, { label: 'Tries', value: '1', tone: 'info' }],
    },
    {
      title: 'Try, fail, add one, repeat',
      text: [
        'Hashes are unpredictable, so there is <b>no shortcut</b>: the miner increments the nonce and hashes again.',
        'Each hex digit is 0 with a 1 in 16 chance, so four zeros happen once in 16⁴ tries.',
      ],
      focus: ['blk', 'sha', 'chk', 'b-s', 's-c', 'c-b'],
      flows: [
        { edge: 'b-s', label: 'nonce 1' },
        { edge: 's-c', label: '3a07…', tone: 'bad', delay: 0.8 },
        { edge: 'c-b', label: 'nonce + 1', tone: 'warn', delay: 1.6 },
      ],
      subs: { blk: 'transactions + nonce 1, 2, 3…' },
      states: { chk: 'bad' },
      metrics: [{ label: 'Chance per try', value: '1 / 65,536', tone: 'warn' }, { label: 'Tries', value: '3', tone: 'info' }],
    },
    {
      title: 'About 65,536 tries later',
      text: [
        'On average it takes 16⁴ = 65,536 tries. In this toy run, nonce 71,284 gives a digest starting 0000a91c.',
        'That nonce is the <b>proof of work</b>: evidence that someone spent real computation.',
      ],
      focus: ['blk', 'sha', 'chk', 'b-s', 's-c'],
      flows: [{ edge: 'b-s', label: 'nonce 71,284' }, { edge: 's-c', label: '0000a91c…', tone: 'good', delay: 0.9 }],
      subs: { blk: 'transactions + nonce 71,284' },
      states: { chk: 'good' },
      callout: { node: 'chk', text: '0000a91c… found (toy run)', below: true },
      metrics: [{ label: 'Average tries', value: '65,536', tone: 'info' }, { label: 'This run', value: '71,285', tone: 'good' }],
    },
    {
      title: 'One more zero: 16× the work',
      text: [
        'Raise the target to five zeros and the average becomes 16⁵ ≈ 1 million tries; six zeros, about 16.8 million.',
        'This knob is the <b>difficulty</b>. Bitcoin turns it up so that the whole network needs about 10 minutes per block.',
      ],
      focus: ['sha', 'chk', 's-c', 'c-b'],
      flows: [{ edge: 's-c', label: '0000f3…', tone: 'bad' }, { edge: 'c-b', label: 'not enough', tone: 'warn', delay: 0.8 }],
      subs: { chk: 'target: 5 zeros' },
      labels: { 'c-b': 'no: keep going' },
      states: { chk: 'warn' },
      metrics: [{ label: '4 zeros', value: '65,536', tone: 'info' }, { label: '5 zeros', value: '1,048,576', tone: 'warn' }, { label: '6 zeros', value: '16.8 M', tone: 'bad' }],
    },
    {
      title: 'Checking costs one hash',
      text: [
        'Anyone can verify the work: hash the block with the published nonce once and look at the first digits.',
        'Hard to find, trivial to check: this <b>asymmetry</b> is what makes proof of work useful against spam and in blockchains.',
      ],
      focus: ['chk', 'ver', 'c-v'],
      flows: [{ edge: 'c-v', label: 'nonce 71,284', tone: 'good' }],
      subs: { chk: 'target: 4 zeros', ver: '1 hash: valid' },
      states: { ver: 'good', chk: 'good' },
      metrics: [{ label: 'Miner', value: '≈ 65,536 hashes', tone: 'warn' }, { label: 'Verifier', value: '1 hash', tone: 'good' }],
      takeaway: 'Proof of work: costly to find, one hash to verify; each extra hex zero is 16× more work.',
    },
  ],
  quiz: [
    {
      q: 'A puzzle needs a digest starting with 3 hex zeros. About how many tries does it take on average?',
      options: ['3', '48', '4,096', '65,536'],
      answer: 2,
      why: 'Each hex digit is 0 with probability 1/16, so three zeros take about 16³ = 4,096 tries.',
    },
    {
      q: 'Why can a verifier check a proof of work so cheaply?',
      options: ['It reuses the miner\'s GPU', 'It only hashes the block once with the given nonce', 'It trusts the miner\'s signature', 'It checks a random sample of the tries'],
      answer: 1,
      why: 'Finding the nonce needs many tries, but checking needs one hash of the block with that nonce.',
    },
  ],
  readMore: [
    { title: 'Proof-of-work hash functions', url: 'https://cryptobook.nakov.com/cryptographic-hash-functions/proof-of-work-hash-functions' },
  ],
});
