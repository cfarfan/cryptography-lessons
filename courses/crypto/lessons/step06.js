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
