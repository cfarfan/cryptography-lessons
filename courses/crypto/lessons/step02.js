// Step 2: MACs
window.LESSONS.push({
  id: 'hmac',
  step: 2,
  title: 'HMAC: a hash with a key',
  summary: 'A payment provider signs each webhook with HMAC-SHA256 and a shared secret, so your server can reject forged "order paid" messages.',
  nodes: [
    { id: 'prov', label: 'Payment provider', sub: 'sends webhooks', kind: 'external', icon: 'card', x: 140, y: 120, w: 210 },
    { id: 'shop', label: 'Your server', sub: 'POST /webhook', kind: 'service', icon: 'server', x: 810, y: 120, w: 210 },
    { id: 'key', label: 'Webhook secret', sub: 'whsec_… shared once', kind: 'data', tag: 'secret', icon: 'key', x: 480, y: 440, w: 210, appear: 2 },
    { id: 'atk', label: 'Attacker', sub: 'knows your URL', kind: 'external', tag: 'attacker', icon: 'mask', x: 140, y: 440, w: 190, appear: 1 },
  ],
  edges: [
    { id: 'p-s', from: 'prov', to: 'shop', label: 'order paid' },
    { id: 'k-p', from: 'key', to: 'prov', dashed: true, appear: 2 },
    { id: 'k-s', from: 'key', to: 'shop', dashed: true, appear: 2 },
    { id: 'a-s', from: 'atk', to: 'shop', label: 'fake webhook', appear: 1 },
  ],
  steps: [
    {
      title: '"Order 1042 is paid"',
      text: [
        'When a customer pays $80, the provider calls your server: a <b>webhook</b> saying order 1042 is paid. Your server then ships the goods.',
        'But that URL is public. How do you know the message came from the provider?',
      ],
      focus: ['prov', 'shop', 'p-s'],
      flows: [{ edge: 'p-s', label: '1042 paid $80' }],
      metrics: [{ label: 'Order', value: '1042', tone: 'info' }, { label: 'Amount', value: '$80', tone: 'info' }],
    },
    {
      title: 'A plain hash proves nothing',
      text: [
        'Suppose the header carried SHA-256 of the body. The attacker writes "order 1043 paid", hashes it, and sends both.',
        'Your check passes, because a hash has <b>no secret</b>: anyone can compute it for any message.',
      ],
      focus: ['atk', 'shop', 'a-s'],
      flows: [{ edge: 'a-s', label: '1043 paid + sha256', tone: 'bad' }],
      states: { shop: 'bad', atk: 'bad' },
      metrics: [{ label: 'Hash check', value: 'passes', tone: 'bad' }, { label: 'Goods shipped', value: 'for free', tone: 'bad' }],
    },
    {
      title: 'Mix in a shared secret',
      text: [
        'When you set up webhooks, the provider gives you a secret that only the two of you know.',
        'Each webhook now carries <b>HMAC</b>-SHA256(secret, body): a 32-byte tag that changes completely if the secret or any byte of the body changes.',
      ],
      focus: ['prov', 'shop', 'key', 'k-p', 'k-s', 'p-s'],
      flows: [{ edge: 'k-p', label: 'secret', tone: 'info' }, { edge: 'k-s', label: 'secret', tone: 'info' }, { edge: 'p-s', label: 'body + tag', delay: 1.0 }],
      callout: { node: 'shop', text: 'X-Signature: 5d1e…c09a', below: true },
      metrics: [{ label: 'Tag', value: '32 bytes', tone: 'info' }],
    },
    {
      title: 'Recompute and compare',
      text: [
        'Your server computes HMAC-SHA256 of the received body with its own copy of the secret.',
        'Same tag as in the header: the body came from a secret holder and was not changed. That tag is a <b>MAC</b>, a message authentication code.',
      ],
      focus: ['prov', 'shop', 'key', 'p-s', 'k-s'],
      flows: [{ edge: 'p-s', label: '1042 paid $80', tone: 'good' }],
      subs: { shop: 'tag matches: ship' },
      states: { shop: 'good' },
      takeaway: 'HMAC tag = proof the sender knows the shared key.',
    },
    {
      title: 'The forgery fails',
      text: [
        'The attacker sends "order 1043 paid" again, now with a made-up tag. Without the secret, the chance of guessing the right 256-bit tag is about <b>2⁻²⁵⁶</b>.',
        'The tags differ, so your server answers 401 and ships nothing.',
      ],
      focus: ['atk', 'shop', 'a-s'],
      flows: [{ edge: 'a-s', label: '1043 + guessed tag', tone: 'bad' }],
      subs: { shop: 'tag mismatch: 401' },
      states: { shop: 'good', atk: 'bad' },
      metrics: [{ label: 'Forged webhooks', value: 'rejected', tone: 'good' }, { label: 'Real webhooks', value: 'accepted', tone: 'good' }],
      takeaway: 'Hash: anyone can make it. HMAC: only key holders can.',
    },
  ],
  quiz: [
    {
      q: 'An internal service signs messages with HMAC. A third party wants to prove later that the service, not the receiver, wrote a message. Does HMAC give that?',
      options: ['Yes, the tag proves the service wrote it', 'No: both sides hold the same key, so either could have made the tag', 'Yes, if SHA-512 is used instead of SHA-256'],
      answer: 1,
      why: 'A MAC proves origin only between the key holders. Proving it to outsiders needs a digital signature, where only the sender has the private key.',
    },
    {
      q: 'Which header value stops forged webhooks?',
      options: ['SHA-256(body)', 'HMAC-SHA256(secret, body)', 'The provider\'s name in a "From" header', 'A random request ID'],
      answer: 1,
      why: 'Only a value that depends on a secret the attacker lacks can prove origin. Everything else can be copied or recomputed.',
    },
  ],
  readMore: [
    { title: 'HMAC and key derivation', url: 'https://cryptobook.nakov.com/mac-and-key-derivation/hmac-and-key-derivation' },
    { title: 'HMAC calculation – examples', url: 'https://cryptobook.nakov.com/mac-and-key-derivation/hmac-calculation-examples' },
  ],
});
