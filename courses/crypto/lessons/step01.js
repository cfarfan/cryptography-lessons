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
