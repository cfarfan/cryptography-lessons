// Step 5: Key Exchange
window.LESSONS.push({
  id: 'dh-paint',
  step: 5,
  title: 'Diffie–Hellman with paint',
  summary: 'Ana and Ben agree on a secret color over café Wi-Fi while Eve sees every can of paint they send: mixing is easy, unmixing is not.',
  nodes: [
    { id: 'ana', label: 'Ana', sub: 'laptop at the café', kind: 'user', icon: 'laptop', x: 110, y: 290, w: 180 },
    { id: 'wifi', label: 'Café Wi-Fi', sub: 'everyone can listen', kind: 'external', icon: 'network', x: 480, y: 290, w: 180 },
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
