// Step 6: Symmetric Ciphers
window.LESSONS.push({
  id: 'aes-blocks',
  step: 6,
  title: 'AES encrypts 16-byte blocks',
  summary: 'A 1 MB report becomes 65,536 blocks of 16 bytes; AES turns each one into another 16-byte block under the key, in 10, 12 or 14 rounds.',
  nodes: [
    { id: 'file', label: 'Report.pdf', sub: '1 MB = 1,048,576 bytes', kind: 'data', icon: 'file', x: 120, y: 110, w: 200 },
    { id: 'p1', label: 'P1', tag: '16 bytes', kind: 'cell', x: 340, y: 110, w: 64, appear: 1 },
    { id: 'p2', label: 'P2', kind: 'cell', x: 420, y: 110, w: 64, appear: 1 },
    { id: 'p3', label: 'P3', kind: 'cell', x: 500, y: 110, w: 64, appear: 1 },
    { id: 'pd', label: '…', kind: 'cell', x: 575, y: 110, w: 50, appear: 1 },
    { id: 'pn', label: 'P65,536', kind: 'cell', x: 680, y: 110, w: 110, appear: 1 },
    { id: 'key', label: 'Key', sub: '128 bits', kind: 'data', icon: 'key', x: 110, y: 290, w: 170, appear: 2 },
    { id: 'aes', label: 'AES', sub: '16 bytes in, 16 out', kind: 'service', tag: 'block cipher', icon: 'lock', x: 420, y: 290, w: 200, appear: 2 },
    { id: 'rounds', label: 'One AES round', sub: 'SubBytes → ShiftRows → MixColumns → AddRoundKey', kind: 'note', x: 770, y: 290, w: 250, appear: 3 },
    { id: 'c1', label: 'C1', kind: 'cell', x: 340, y: 460, w: 64, appear: 2 },
    { id: 'c2', label: 'C2', kind: 'cell', x: 420, y: 460, w: 64, appear: 4 },
    { id: 'c3', label: 'C3', kind: 'cell', x: 500, y: 460, w: 64, appear: 4 },
    { id: 'cd', label: '…', kind: 'cell', x: 575, y: 460, w: 50, appear: 4 },
    { id: 'cn', label: 'C65,536', kind: 'cell', x: 680, y: 460, w: 110, appear: 4 },
  ],
  edges: [
    { id: 'f-p', from: 'file', to: 'p1', appear: 1 },
    { id: 'k-a', from: 'key', to: 'aes', dashed: true, appear: 2 },
    { id: 'p1-a', from: 'p1', to: 'aes', appear: 2 },
    { id: 'a-c1', from: 'aes', to: 'c1', appear: 2 },
    { id: 'p2-a', from: 'p2', to: 'aes', appear: 4 },
    { id: 'p3-a', from: 'p3', to: 'aes', appear: 4 },
    { id: 'pn-a', from: 'pn', to: 'aes', appear: 4 },
    { id: 'a-c2', from: 'aes', to: 'c2', appear: 4 },
    { id: 'a-c3', from: 'aes', to: 'c3', appear: 4 },
    { id: 'a-cn', from: 'aes', to: 'cn', appear: 4 },
  ],
  steps: [
    {
      title: 'A 1 MB file, a 16-byte machine',
      text: [
        'You must encrypt a 1 MB report with AES. AES never sees a file: it only takes exactly 16 bytes (128 bits) at a time.',
        'That fixed chunk is the <b>block size</b>.',
      ],
      focus: ['file'],
      metrics: [{ label: 'File', value: '1,048,576 bytes', tone: 'info' }, { label: 'AES block', value: '16 bytes', tone: 'info' }],
    },
    {
      title: 'Cut the file into blocks',
      text: [
        'Split the file into 16-byte <b>blocks</b>: 1,048,576 ÷ 16 = 65,536 of them.',
        'A file whose size is not a multiple of 16 gets padding, or a mode that needs none.',
      ],
      focus: ['file', 'p1', 'p2', 'p3', 'pd', 'pn', 'f-p'],
      flows: [{ edge: 'f-p', label: 'split', tone: 'info' }],
      metrics: [{ label: 'Blocks', value: '65,536', tone: 'info' }],
    },
    {
      title: 'One block in, one block out',
      text: [
        'Block P1 and the key go into AES; block C1 comes out, again exactly 16 bytes.',
        'A <b>block cipher</b> is a keyed shuffle of all 2<sup>128</sup> possible blocks: each key picks one reversible shuffle, so the same key turns C1 back into P1.',
      ],
      focus: ['p1', 'key', 'aes', 'c1', 'p1-a', 'k-a', 'a-c1'],
      flows: [{ edge: 'p1-a', label: 'P1' }, { edge: 'k-a', label: 'key', tone: 'info' }, { edge: 'a-c1', label: 'C1', tone: 'good', delay: 1.0 }],
      callout: { node: 'c1', text: 'C1 = 3f a9 07 c2 … (16 bytes)', below: true },
      takeaway: 'Same size in and out; only the key can undo it.',
    },
    {
      title: 'Inside: the same round, repeated',
      text: [
        'AES scrambles a block in <b>rounds</b>: substitute bytes, shift rows, mix columns, add a round key. A longer key gets more rounds.',
        'The block stays 16 bytes for every key size; only the key and round count change.',
      ],
      focus: ['aes', 'key', 'rounds', 'k-a'],
      flows: [{ edge: 'k-a', label: 'round keys', tone: 'info' }],
      states: { aes: 'pulse' },
      subs: { key: '128, 192 or 256 bits', aes: 'AES-128: 10 rounds' },
      metrics: [{ label: 'AES-128', value: '10 rounds' }, { label: 'AES-192', value: '12 rounds' }, { label: 'AES-256', value: '14 rounds' }],
    },
    {
      title: 'Now do it 65,536 times',
      text: [
        'Every block goes through the same AES with the same key. With AES instructions in the CPU, the whole megabyte takes about a millisecond or less.',
        'How the blocks are tied together is the job of a <b>mode of operation</b>: the next lessons.',
      ],
      focus: ['aes', 'p1', 'p2', 'p3', 'pn', 'c1', 'c2', 'c3', 'cn', 'p2-a', 'p3-a', 'pn-a', 'a-c2', 'a-c3', 'a-cn', 'p1-a', 'a-c1'],
      flows: [
        { edge: 'p2-a', label: 'P2' }, { edge: 'p3-a', label: 'P3', delay: 0.3 }, { edge: 'pn-a', label: 'P65,536', delay: 0.6 },
        { edge: 'a-c2', tone: 'good', delay: 1.1 }, { edge: 'a-c3', tone: 'good', delay: 1.4 }, { edge: 'a-cn', tone: 'good', delay: 1.7 },
      ],
      states: { aes: 'good' },
      metrics: [{ label: 'AES calls', value: '65,536', tone: 'good' }, { label: 'Output', value: '1,048,576 bytes', tone: 'good' }],
      takeaway: 'AES is a 16-byte machine; a mode turns it into a file cipher.',
    },
  ],
  quiz: [
    {
      q: 'You switch from AES-128 to AES-256. What changes?',
      options: ['The block grows to 32 bytes', 'The key grows to 256 bits and rounds go from 10 to 14', 'Ciphertext becomes twice as long', 'Nothing: the names are marketing'],
      answer: 1,
      why: 'AES always uses 16-byte blocks. The number in the name is the key size, which also sets the round count: 10, 12 or 14.',
    },
    {
      q: 'How many 16-byte AES blocks does a 64 KB (65,536-byte) message have?',
      options: ['4,096', '65,536', '1,024', '16'],
      answer: 0,
      why: 'Divide the size by the block size: 65,536 ÷ 16 = 4,096 blocks.',
    },
  ],
  readMore: [
    { title: 'The AES cipher – concepts', url: 'https://cryptobook.nakov.com/symmetric-key-ciphers/aes-cipher-concepts' },
    { title: 'Symmetric key ciphers', url: 'https://cryptobook.nakov.com/symmetric-key-ciphers' },
  ],
});

(function () {
  // A 5×5 smiley: 1 = ink block (all FF bytes), 0 = background block (all 00 bytes).
  const face = ['01010', '01010', '00000', '10001', '01110'];
  const ctr = ['9b', '41', 'e7', '0d', '5a', 'c3', '28', 'f6', '73', 'b0', '1e', '8c', '64', 'd9', '37',
    'a2', '5f', '06', 'eb', '91', '4c', 'b8', '2d', '70', 'f3'];   // 25 different values: no pattern
  const cell = (id, label, x, y, extra) => Object.assign({ id, label, kind: 'cell', x, y, w: 52 }, extra);
  const nodes = [], left = [], ecb = [], ctrIds = [], inkL = {}, inkE = {}, allGood = {};
  face.forEach((row, r) => row.split('').forEach((bit, c) => {
    const y = 140 + 64 * r, ink = bit === '1';
    nodes.push(cell(`l${r}${c}`, ink ? 'FF' : '00', 80 + 66 * c, y));
    nodes.push(cell(`e${r}${c}`, ink ? '7e' : 'c4', 616 + 66 * c, y, { appear: 1, hide: 3 }));
    nodes.push(cell(`t${r}${c}`, ctr[r * 5 + c], 616 + 66 * c, y, { appear: 3 }));
    left.push(`l${r}${c}`); ecb.push(`e${r}${c}`); ctrIds.push(`t${r}${c}`);
    if (ink) { inkL[`l${r}${c}`] = 'warn'; inkE[`e${r}${c}`] = 'bad'; }
    allGood[`t${r}${c}`] = 'good';
  }));
  nodes.push({ id: 'enc', label: 'AES', sub: 'ECB mode', kind: 'service', icon: 'lock', x: 480, y: 268, w: 120, appear: 1 });

  window.LESSONS.push({
    id: 'ecb-leaks',
    step: 6,
    title: 'ECB leaks patterns',
    summary: 'A tiny smiley icon encrypted block by block in ECB mode still shows its smile; CTR turns it into noise.',
    groups: [
      { id: 'gl', label: 'Plaintext: 25 blocks', x: 40, y: 92, w: 344, h: 340 },
      { id: 'ge', label: 'ECB ciphertext', x: 576, y: 92, w: 344, h: 340, appear: 1, hide: 3 },
      { id: 'gt', label: 'CTR ciphertext', x: 576, y: 92, w: 344, h: 340, appear: 3 },
    ],
    nodes,
    edges: [
      { id: 'l-x', from: 'l24', to: 'enc', appear: 1 },
      { id: 'x-e', from: 'enc', to: 'e20', appear: 1, hide: 3 },
      { id: 'x-t', from: 'enc', to: 't20', appear: 3 },
    ],
    steps: [
      {
        title: 'An icon made of blocks',
        text: [
          'Here is a tiny 5×5 icon. Each cell stands for one 16-byte block: background blocks are all <code>00</code> bytes, ink blocks all <code>FF</code>.',
          'So the image has only two different blocks. That <b>repetition</b> is normal in real files.',
        ],
        focus: ['gl'].concat(left),
        states: inkL,
        metrics: [{ label: 'Blocks', value: '25', tone: 'info' }, { label: 'Different blocks', value: '2', tone: 'info' }],
      },
      {
        title: 'ECB: each block on its own',
        text: [
          'The simplest mode, <b>ECB</b> (electronic codebook), encrypts every block separately with the same key.',
          'Every <code>00</code> block becomes <code>c4…</code> and every <code>FF</code> block becomes <code>7e…</code>. Same input, same output, every time.',
        ],
        focus: ['gl', 'ge', 'enc', 'l-x', 'x-e'].concat(left, ecb),
        flows: [{ edge: 'l-x', label: '00…' }, { edge: 'x-e', label: 'c4…', tone: 'bad', delay: 0.9 }],
        states: Object.assign({}, inkL, inkE),
      },
      {
        title: 'The smile survives encryption',
        text: [
          'Nobody can read <code>7e…</code> without the key. But anyone can see where the equal blocks are, and the outline is the <b>leak</b>.',
          'The same happens with repeated records in a database or fixed headers in a file.',
        ],
        focus: ['ge'].concat(ecb),
        states: inkE,
        metrics: [{ label: 'Different ciphertext blocks', value: '2', tone: 'bad' }, { label: 'Smile visible', value: 'yes', tone: 'bad' }],
        takeaway: 'ECB hides the bytes but not which blocks are equal.',
      },
      {
        title: 'CTR: every position gets its own value',
        text: [
          'In <b>CTR</b> mode each block is mixed with a different counter value before it becomes ciphertext (CBC chains in the previous block instead).',
          'The 16 equal background blocks now turn into 16 unrelated ciphertexts. The smile is gone.',
        ],
        focus: ['gl', 'gt', 'enc', 'l-x', 'x-t'].concat(left, ctrIds),
        flows: [{ edge: 'l-x', label: '00…' }, { edge: 'x-t', label: '1e…', tone: 'good', delay: 0.9 }],
        states: inkL,
        subs: { enc: 'CTR mode' },
        metrics: [{ label: 'Different ciphertext blocks', value: '25', tone: 'good' }, { label: 'Smile visible', value: 'no', tone: 'good' }],
      },
      {
        title: 'Rule: never use ECB',
        text: [
          'Libraries still offer ECB, often as the default when no mode is given. Pick an <b>authenticated mode</b> such as AES-GCM, which is built on CTR.',
        ],
        focus: ['gt'].concat(ctrIds),
        states: allGood,
        metrics: [{ label: 'ECB', value: 'avoid', tone: 'bad' }, { label: 'GCM', value: 'use', tone: 'good' }],
        takeaway: 'Equal plaintext blocks must not give equal ciphertext blocks.',
      },
    ],
    quiz: [
      {
        q: 'A table stores each customer\'s country, encrypted with AES-ECB under one key. What can an attacker with the table learn?',
        options: ['Nothing: AES is secure', 'Which customers share a country, and how many per country', 'The encryption key', 'Only the number of rows'],
        answer: 1,
        why: 'ECB maps equal plaintext blocks to equal ciphertext blocks, so equal countries show up as equal ciphertexts and can be counted.',
      },
      {
        q: 'Why does CTR mode hide the smile?',
        options: ['It uses a longer key', 'It compresses the image first', 'Each block position gets a different counter, so equal blocks encrypt differently', 'It skips the background blocks'],
        answer: 2,
        why: 'The counter makes every position unique. Equal plaintext blocks at different positions no longer produce equal ciphertext.',
      },
    ],
    readMore: [
      { title: 'Cipher block modes', url: 'https://cryptobook.nakov.com/symmetric-key-ciphers/cipher-block-modes' },
    ],
  });
})();

window.LESSONS.push({
  id: 'ctr-mode',
  step: 6,
  title: 'CTR mode: a keystream',
  summary: 'CTR encrypts a counter to make a keystream and XORs it with the data, so a player can jump to minute 40 of an encrypted film without touching the first 40 minutes.',
  nodes: [
    { id: 'ctr', label: 'Counter block', sub: 'nonce ‖ 0', kind: 'data', icon: 'tag', x: 140, y: 100, w: 220 },
    { id: 'aes', label: 'AES', sub: 'same key', kind: 'service', icon: 'lock', x: 480, y: 100, w: 170 },
    { id: 'ks', label: 'Keystream', sub: 'block 0 · 16 bytes', kind: 'data', icon: 'wave', x: 820, y: 100, w: 210, appear: 1 },
    { id: 'pt', label: 'Film data', sub: 'plaintext block 0', kind: 'data', icon: 'file', x: 480, y: 290, w: 210, appear: 2 },
    { id: 'xor', label: 'XOR', sub: 'bit by bit', kind: 'service', icon: 'merge', x: 820, y: 290, w: 170, appear: 2 },
    { id: 'ct', label: 'Ciphertext', sub: 'block 0', kind: 'data', icon: 'lock', x: 820, y: 460, w: 210, appear: 2 },
    { id: 'player', label: 'Video player', sub: 'jump to 40:00', kind: 'client', icon: 'laptop', x: 140, y: 400, w: 200, appear: 4 },
  ],
  edges: [
    { id: 'c-a', from: 'ctr', to: 'aes' },
    { id: 'a-k', from: 'aes', to: 'ks', appear: 1 },
    { id: 'k-x', from: 'ks', to: 'xor', appear: 2 },
    { id: 'p-x', from: 'pt', to: 'xor', appear: 2 },
    { id: 'x-c', from: 'xor', to: 'ct', appear: 2 },
    { id: 'pl-c', from: 'player', to: 'ctr', label: 'seek', dashed: true, appear: 4 },
  ],
  steps: [
    {
      title: 'Encrypt a counter, not the film',
      text: [
        'A streaming service stores a 90-minute film, 1.35 GB, encrypted with AES. In <b>CTR mode</b> AES never sees the film.',
        'It encrypts a counter block instead: a nonce unique to this film, followed by a block number starting at 0.',
      ],
      focus: ['ctr', 'aes', 'c-a'],
      flows: [{ edge: 'c-a', label: 'nonce ‖ 0', tone: 'info' }],
      metrics: [{ label: 'Film', value: '90 min · 1.35 GB', tone: 'info' }],
    },
    {
      title: 'The output is a keystream',
      text: [
        'AES turns the counter block into 16 random-looking bytes. Nobody without the key can predict them.',
        'Those bytes are the <b>keystream</b>: a one-time pad made on demand.',
      ],
      focus: ['ctr', 'aes', 'ks', 'c-a', 'a-k'],
      flows: [{ edge: 'c-a', label: 'nonce ‖ 0', tone: 'info' }, { edge: 'a-k', label: 'keystream', tone: 'accent', delay: 0.9 }],
      callout: { node: 'ks', text: '7f 0c 9e 31 … (16 bytes)', below: true },
    },
    {
      title: 'XOR the keystream with the data',
      text: [
        'Ciphertext = film block <b>XOR</b> keystream. XOR flips each data bit wherever the keystream has a 1.',
        'Decrypting is the same operation: XOR the ciphertext with the same keystream and the film comes back.',
      ],
      focus: ['ks', 'pt', 'xor', 'ct', 'k-x', 'p-x', 'x-c'],
      flows: [{ edge: 'k-x', label: 'keystream' }, { edge: 'p-x', label: 'film bytes', tone: 'info' }, { edge: 'x-c', label: 'ciphertext', tone: 'good', delay: 1.1 }],
      callout: { node: 'pt', text: 'data 0110 ⊕ keystream 1100 = 1010', below: true },
      takeaway: 'CTR turns a block cipher into a stream cipher.',
    },
    {
      title: 'Blocks don\'t wait for each other',
      text: [
        'Block 1 uses counter 1, block 2 uses counter 2, and so on. No block depends on another, so eight CPU cores can each make keystream at once.',
        'CTR is <b>parallel</b>, and the data needs no padding.',
      ],
      focus: ['ctr', 'aes', 'ks', 'c-a', 'a-k'],
      flows: [{ edge: 'c-a', label: '1, 2, 3…', tone: 'info', count: 3 }, { edge: 'a-k', count: 3, delay: 0.9 }],
      subs: { ctr: 'nonce ‖ 0, 1, 2, …', ks: 'blocks 0, 1, 2, …' },
      metrics: [{ label: 'Film blocks', value: '84,375,000', tone: 'info' }, { label: 'Order needed', value: 'none', tone: 'good' }],
    },
    {
      title: 'Jump straight to minute 40',
      text: [
        'The viewer skips to 40:00. At 15 MB a minute that is byte 600,000,000, so block 37,500,000.',
        'The player sets the counter to 37,500,000 and decrypts from there. The first 40 minutes are never touched. CTR is <b>seekable</b>.',
      ],
      focus: ['player', 'ctr', 'aes', 'ks', 'xor', 'pt', 'pl-c', 'c-a', 'a-k', 'k-x', 'p-x'],
      flows: [
        { edge: 'pl-c', label: '40:00', tone: 'info' },
        { edge: 'c-a', label: 'nonce ‖ 37,500,000', delay: 0.7 },
        { edge: 'a-k', delay: 1.3 },
        { edge: 'k-x', delay: 1.8 },
        { edge: 'p-x', delay: 1.8 },
      ],
      states: { player: 'good' },
      subs: { ctr: 'nonce ‖ 37,500,000', ks: 'block 37,500,000', pt: 'encrypted block 37,500,000', xor: 'gives film at 40:00' },
      metrics: [{ label: 'Blocks skipped', value: '37,500,000', tone: 'good' }, { label: 'Decrypted first', value: '0 bytes', tone: 'good' }],
      takeaway: 'Any block can be reached directly: just compute its counter. The nonce must never repeat, as the next lesson shows.',
    },
  ],
  quiz: [
    {
      q: 'In CTR mode, what actually passes through the AES block cipher?',
      options: ['The plaintext blocks', 'The ciphertext of the previous block', 'Nonce ‖ counter blocks', 'The key itself'],
      answer: 2,
      why: 'CTR encrypts counter blocks to make keystream; the data only meets AES\'s output through XOR.',
    },
    {
      q: 'A 1.6 GB encrypted log uses CTR. You need bytes 800,000,000 to 800,000,015. Which block do you decrypt?',
      options: ['Block 50,000,000, directly', 'All blocks from 0 up to 50,000,000', 'Block 800,000,000', 'You must decrypt the whole file'],
      answer: 0,
      why: '800,000,000 ÷ 16 = 50,000,000. Set the counter there and make one block of keystream; CTR needs nothing before it.',
    },
  ],
  readMore: [
    { title: 'Cipher block modes', url: 'https://cryptobook.nakov.com/symmetric-key-ciphers/cipher-block-modes' },
  ],
});

window.LESSONS.push({
  id: 'nonce-reuse',
  step: 6,
  title: 'Never reuse a nonce',
  summary: 'A chat app sends two messages with the same key and nonce; XORing the ciphertexts cancels the keystream, and one guessed message reveals the other.',
  nodes: [
    { id: 'p1', label: 'Message 1', sub: '"Hello, Ben!"', kind: 'data', icon: 'mail', x: 120, y: 90, w: 190 },
    { id: 'ks', label: 'Keystream K', sub: 'AES-CTR(key, nonce 7)', kind: 'data', icon: 'wave', x: 480, y: 90, w: 230 },
    { id: 'p2', label: 'Message 2', sub: '"PIN is 4417"', kind: 'data', icon: 'mail', x: 840, y: 90, w: 190, appear: 1 },
    { id: 'c1', label: 'Ciphertext 1', sub: 'C1 = P1 ⊕ K', kind: 'data', icon: 'lock', x: 120, y: 290, w: 190 },
    { id: 'eve', label: 'Eve', sub: 'records traffic', kind: 'external', tag: 'attacker', icon: 'mask', x: 480, y: 290, w: 200, appear: 2 },
    { id: 'c2', label: 'Ciphertext 2', sub: 'C2 = P2 ⊕ K', kind: 'data', icon: 'lock', x: 840, y: 290, w: 190, appear: 1 },
    { id: 'res', label: 'C1 ⊕ C2', sub: '= P1 ⊕ P2 (K cancels)', kind: 'data', icon: 'merge', x: 480, y: 460, w: 250, appear: 3 },
  ],
  edges: [
    { id: 'p1-c1', from: 'p1', to: 'c1', label: '⊕ K' },
    { id: 'k-c1', from: 'ks', to: 'c1', dashed: true },
    { id: 'p2-c2', from: 'p2', to: 'c2', label: '⊕ K', appear: 1 },
    { id: 'k-c2', from: 'ks', to: 'c2', dashed: true, appear: 1 },
    { id: 'c1-e', from: 'c1', to: 'eve', appear: 2 },
    { id: 'c2-e', from: 'c2', to: 'eve', appear: 2 },
    { id: 'e-r', from: 'eve', to: 'res', appear: 3 },
  ],
  steps: [
    {
      title: 'Message 1 goes out',
      text: [
        'A chat app encrypts with AES-CTR. Message 1, "Hello, Ben!", is XORed with the keystream K made from the key and <b>nonce</b> 7.',
        'A nonce is a "number used once". Here a bug resets it to 7 after every app restart.',
      ],
      focus: ['p1', 'ks', 'c1', 'p1-c1', 'k-c1'],
      flows: [{ edge: 'k-c1', label: 'K', tone: 'info' }, { edge: 'p1-c1', label: 'P1', delay: 0.3 }],
      metrics: [{ label: 'Nonce', value: '7', tone: 'info' }],
    },
    {
      title: 'The app restarts; same nonce again',
      text: [
        'Message 2, "PIN is 4417", is encrypted with the same key and nonce 7. Same inputs to AES, so the <b>same keystream</b> K.',
        'Each ciphertext alone is still unreadable.',
      ],
      focus: ['p2', 'ks', 'c2', 'p2-c2', 'k-c2'],
      flows: [{ edge: 'k-c2', label: 'same K', tone: 'warn' }, { edge: 'p2-c2', label: 'P2', delay: 0.3 }],
      states: { ks: 'warn' },
      metrics: [{ label: 'Nonce', value: '7 (again)', tone: 'bad' }],
    },
    {
      title: 'Eve records both ciphertexts',
      text: [
        'Eve sits on the network and saves C1 and C2. She has no key, and each one looks like random bytes.',
        'But she notices the same nonce in both packet headers: a <b>nonce reuse</b>.',
      ],
      focus: ['c1', 'c2', 'eve', 'c1-e', 'c2-e'],
      flows: [{ edge: 'c1-e', label: 'C1', tone: 'bad' }, { edge: 'c2-e', label: 'C2', tone: 'bad', delay: 0.4 }],
      subs: { eve: 'has C1, C2, nonce 7 twice' },
    },
    {
      title: 'XOR the two, and the key vanishes',
      text: [
        'Eve XORs C1 with C2. Since K ⊕ K = 0, the keystream cancels out completely.',
        'What is left is <b>P1 ⊕ P2</b>: the two plaintexts mixed together, with no key involved at all.',
      ],
      focus: ['eve', 'res', 'e-r'],
      flows: [{ edge: 'e-r', label: 'C1 ⊕ C2', tone: 'bad' }],
      callout: { node: 'res', text: '(P1⊕K) ⊕ (P2⊕K) = P1 ⊕ P2', below: true },
      takeaway: 'Reusing a keystream removes the encryption between the two messages.',
    },
    {
      title: 'One guess unlocks the other',
      text: [
        'Message 1 is the app\'s standard greeting, so Eve guesses "Hello, Ben!". XOR that into P1 ⊕ P2 and out comes P2: "PIN is 4417".',
        'This is a <b>known-plaintext</b> attack; even partial guesses reveal matching parts.',
      ],
      focus: ['res', 'p1', 'p2', 'eve'],
      states: { p2: 'bad', res: 'bad' },
      subs: { res: '⊕ "Hello, Ben!" = "PIN is 4417"' },
      metrics: [{ label: 'Key recovered', value: 'no', tone: 'info' }, { label: 'Message 2 read', value: 'yes', tone: 'bad' }],
    },
    {
      title: 'The fix: a fresh nonce every message',
      text: [
        'Use a <b>unique nonce</b> per message under one key: a counter saved across restarts, or random. AES-GCM\'s nonce is 96 bits; with random nonces, stop after 2<sup>32</sup> messages per key.',
        'XChaCha20, a ChaCha20 variant (step 7), has a 192-bit nonce, so random ones are safe.',
      ],
      focus: ['ks', 'c1', 'c2', 'k-c1', 'k-c2'],
      flows: [{ edge: 'k-c1', label: 'K7', tone: 'good' }, { edge: 'k-c2', label: 'K8', tone: 'good', delay: 0.4 }],
      states: { ks: 'good' },
      subs: { ks: 'nonce 7, then 8, 9, …', c1: 'C1 = P1 ⊕ K7', c2: 'C2 = P2 ⊕ K8' },
      metrics: [{ label: 'GCM nonce', value: '96 bits', tone: 'info' }, { label: 'Random-nonce limit', value: '2³² msgs/key', tone: 'warn' }],
      takeaway: 'Same key + same nonce = same keystream. Never let the pair repeat.',
    },
  ],
  quiz: [
    {
      q: 'Two files were encrypted with AES-CTR under the same key and nonce. You know file A. What can you learn about file B?',
      options: ['Nothing without the key', 'Only its length', 'All of B, wherever A covers it', 'The key itself'],
      answer: 2,
      why: 'C_A ⊕ C_B = A ⊕ B. XOR in the known A and you get B for every byte where A exists. The key stays hidden, but it is no longer needed.',
    },
    {
      q: 'Which nonce scheme is safe for AES-GCM under one key?',
      options: ['A counter stored on disk so it survives restarts', 'The current time in seconds', 'Always 0, since the key is secret', 'The message length'],
      answer: 0,
      why: 'The nonce only has to be unique per key. A persistent counter guarantees that; timestamps repeat within a second and constants repeat every time.',
    },
  ],
  readMore: [
    { title: 'Cipher block modes', url: 'https://cryptobook.nakov.com/symmetric-key-ciphers/cipher-block-modes' },
    { title: 'Popular symmetric algorithms', url: 'https://cryptobook.nakov.com/symmetric-key-ciphers/popular-symmetric-algorithms' },
  ],
});
