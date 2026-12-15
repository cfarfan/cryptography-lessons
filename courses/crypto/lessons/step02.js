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

window.LESSONS.push({
  id: 'length-extension',
  step: 2,
  title: 'Why not hash(key + message)',
  summary: 'An API signs "amount=10" with SHA-256(key ‖ message). An attacker who never sees the key appends "&admin=true" and computes a valid tag anyway.',
  nodes: [
    { id: 'cli', label: 'Client', sub: 'signed request', kind: 'user', icon: 'laptop', x: 130, y: 120, w: 180 },
    { id: 'api', label: 'API server', sub: 'tag = sha256(key‖msg)', kind: 'service', icon: 'server', x: 800, y: 120, w: 230 },
    { id: 'atk', label: 'Attacker', sub: 'no key', kind: 'external', tag: 'attacker', icon: 'mask', x: 130, y: 440, w: 180, appear: 1 },
    { id: 'st', label: 'SHA-256 state', sub: 'digest = last state', kind: 'data', tag: 'internals', icon: 'memory', x: 480, y: 440, w: 210, appear: 2 },
  ],
  edges: [
    { id: 'c-a', from: 'cli', to: 'api', label: 'msg + tag' },
    { id: 'c-x', from: 'cli', to: 'atk', label: 'observes', dashed: true, appear: 1 },
    { id: 'x-s', from: 'atk', to: 'st', label: 'resume', appear: 2 },
    { id: 's-a', from: 'st', to: 'api', label: 'forged', appear: 3 },
  ],
  steps: [
    {
      title: 'A homemade MAC',
      text: [
        'An API checks requests with tag = SHA-256(key ‖ message), the key glued in front. It looks safe: without the key, nobody can compute the tag.',
        'This is a <b>secret-prefix MAC</b>, and it is broken.',
      ],
      focus: ['cli', 'api', 'c-a'],
      flows: [{ edge: 'c-a', label: 'amount=10 · 9b74…' }],
      callout: { node: 'api', text: 'sha256(key ‖ "amount=10") = 9b74…', below: true },
    },
    {
      title: 'The attacker sees one signed request',
      text: [
        'The attacker gets <b>one message and its tag</b>: from their own account, a log file or a proxy. The key stays secret.',
        'That is all they need, because of how SHA-256 is built.',
      ],
      focus: ['cli', 'atk', 'c-x'],
      flows: [{ edge: 'c-x', label: 'amount=10 · 9b74…', tone: 'warn' }],
      callout: { node: 'atk', text: 'msg "amount=10", tag 9b74…, key ???', below: false },
      metrics: [{ label: 'Attacker knows', value: 'msg + tag', tone: 'warn' }, { label: 'Key', value: 'unknown', tone: 'good' }],
    },
    {
      title: 'The digest is the machine\'s state',
      text: [
        'SHA-256 eats input in 64-byte blocks, carrying a 256-bit state from block to block. This design is called <b>Merkle–Damgård</b>.',
        'The final digest is just that state. So the tag 9b74… tells the attacker where the hashing stopped.',
      ],
      focus: ['atk', 'st', 'x-s'],
      flows: [{ edge: 'x-s', label: 'load 9b74…', tone: 'warn' }],
      states: { st: 'warn' },
    },
    {
      title: 'Keep hashing: a valid forged tag',
      text: [
        'The attacker resumes from that state and hashes more bytes: SHA-256\'s padding, then "&admin=true". The result is the correct tag for the longer message.',
        'This <b>length extension</b> needs only a guess of the key\'s length, and a few tries cover that.',
      ],
      focus: ['st', 'api', 's-a'],
      flows: [{ edge: 's-a', label: '…&admin=true · c41e…', tone: 'bad' }],
      states: { api: 'bad' },
      subs: { api: 'tag valid: admin!' },
      metrics: [{ label: 'Key needed', value: 'no', tone: 'bad' }, { label: 'Forged tag', value: 'accepted', tone: 'bad' }],
    },
    {
      title: 'It happened: Flickr, 2009',
      text: [
        'Flickr\'s API signed calls with an MD5 hash of secret ‖ parameters. In 2009 researchers Duong and Rizzo forged signed calls with this exact attack.',
        'MD5, SHA-1, SHA-256 and SHA-512 are all <b>vulnerable</b> when used this way.',
      ],
      focus: ['atk', 'st', 'api', 'x-s', 's-a'],
      flows: [{ edge: 'x-s', label: 'resume', tone: 'warn' }, { edge: 's-a', label: 'forged call', tone: 'bad', delay: 0.9 }],
      states: { api: 'bad' },
      metrics: [{ label: 'Flickr API', value: '2009', tone: 'bad' }],
    },
    {
      title: 'The fix: use HMAC',
      text: [
        '<b>HMAC</b> hashes twice: an inner hash of key and message, then an outer hash with the key again. The tag is the outer digest, which reveals nothing usable about the inner state.',
        'Same SHA-256 inside, but extension attacks fail.',
      ],
      focus: ['st', 'api', 's-a'],
      flows: [{ edge: 's-a', label: 'forged call', tone: 'bad' }],
      subs: { api: 'HMAC-SHA256: rejected' },
      states: { api: 'good' },
      metrics: [{ label: 'Forged tag', value: 'rejected', tone: 'good' }],
      takeaway: 'Never build a MAC as hash(key ‖ msg). Use HMAC.',
    },
  ],
  quiz: [
    {
      q: 'A teammate proposes tag = SHA-256(secret + userId) for login cookies. What is the main problem?',
      options: ['SHA-256 is too slow for cookies', 'An attacker can extend the data and compute a valid tag without the secret', 'The tag is too short', 'Nothing, as long as the secret is long'],
      answer: 1,
      why: 'Secret-prefix hashing with a Merkle–Damgård hash allows length extension whatever the secret length. HMAC-SHA256 is the standard fix.',
    },
  ],
  readMore: [
    { title: 'MAC and key derivation', url: 'https://cryptobook.nakov.com/mac-and-key-derivation' },
    { title: 'HMAC and key derivation', url: 'https://cryptobook.nakov.com/mac-and-key-derivation/hmac-and-key-derivation' },
  ],
});

window.LESSONS.push({
  id: 'constant-time-compare',
  step: 2,
  title: 'Compare tags in constant time',
  summary: 'A server checks HMAC tags with an early-exit comparison, and its response time tells an attacker how many bytes were right, one byte at a time.',
  nodes: [
    { id: 'atk', label: 'Attacker', sub: 'sends guessed tags', kind: 'external', tag: 'attacker', icon: 'mask', x: 120, y: 220, w: 190 },
    { id: 'srv', label: 'Tag check', sub: 'stops at first mismatch', kind: 'service', icon: 'search', x: 620, y: 220, w: 230 },
    { id: 'clk', label: 'Stopwatch', sub: 'averages 1000s of tries', kind: 'tool', icon: 'clock', x: 130, y: 450, w: 210, appear: 1 },
    { id: 'tag', label: 'Recovered tag', sub: '?? ?? ?? … (32 bytes)', kind: 'note', x: 620, y: 450, w: 230, appear: 2 },
  ],
  edges: [
    { id: 'a-s', from: 'atk', to: 'srv', label: 'guess', bend: -40 },
    { id: 's-a', from: 'srv', to: 'atk', label: '401', bend: -40 },
    { id: 'a-c', from: 'atk', to: 'clk', label: 'time it', dashed: true, appear: 1 },
  ],
  steps: [
    {
      title: 'The usual "==" stops early',
      text: [
        'The server checks a forged request\'s HMAC tag with a normal comparison. It walks the 32 bytes left to right and returns at the first difference: an <b>early exit</b>.',
        'Correct answer, every time. But not always in the same time.',
      ],
      focus: ['atk', 'srv', 'a-s', 's-a'],
      flows: [{ edge: 'a-s', label: '00 00 00…' }, { edge: 's-a', label: '401', tone: 'bad', delay: 1.0 }],
      callout: { node: 'srv', text: 'byte 1: 00 ≠ a7 → stop', below: true },
    },
    {
      title: 'Time leaks how far it got',
      text: [
        'If the first byte is right, the loop runs one step longer. The difference is tiny, nanoseconds, but averaged over thousands of requests it shows through network noise.',
        'Information leaking through time is a <b>timing side channel</b>.',
      ],
      focus: ['atk', 'srv', 'clk', 'a-s', 's-a', 'a-c'],
      flows: [{ edge: 'a-s', label: 'guess' }, { edge: 's-a', label: '401', tone: 'bad', delay: 1.0 }, { edge: 'a-c', label: 'Δt', tone: 'warn', delay: 1.8 }],
      states: { clk: 'warn' },
      metrics: [{ label: '1st byte wrong', value: 'faster', tone: 'info' }, { label: '1st byte right', value: 'a bit slower', tone: 'warn' }],
    },
    {
      title: 'Byte 1: try all 256 values',
      text: [
        'The attacker sends 256 versions of the tag, changing only the first byte, many times each. The slowest one, a7, is correct.',
        'They have learned one byte <b>without the key</b>.',
      ],
      focus: ['atk', 'srv', 'clk', 'tag', 'a-s', 's-a', 'a-c'],
      flows: [{ edge: 'a-s', label: 'a5' }, { edge: 'a-s', label: 'a6', delay: 0.6 }, { edge: 'a-s', label: 'a7', tone: 'bad', delay: 1.2 }, { edge: 'a-c', label: 'a7 slowest', tone: 'bad', delay: 2.0 }],
      subs: { tag: 'a7 ?? ?? … (32 bytes)' },
      states: { tag: 'warn' },
      metrics: [{ label: 'Guesses for byte 1', value: '256', tone: 'warn' }],
    },
    {
      title: 'Then the next byte, and the next',
      text: [
        'With a7 fixed, byte 2 is found the same way: 3f. Then byte 3, and so on.',
        'That is about 32 × 256 = 8,192 guesses (times the repeats to beat noise), instead of 2²⁵⁶. The attack works <b>byte by byte</b>.',
      ],
      focus: ['atk', 'srv', 'tag', 'a-s', 's-a'],
      flows: [{ edge: 'a-s', label: 'a7 3f ??' }, { edge: 's-a', label: '401 (slower)', tone: 'warn', delay: 1.0 }],
      subs: { tag: 'a7 3f 9c 02 … (32 bytes)' },
      states: { tag: 'bad', srv: 'bad' },
      metrics: [{ label: 'Byte by byte', value: '≈ 8,192 guesses', tone: 'bad' }, { label: 'Blind guessing', value: '2²⁵⁶', tone: 'good' }],
    },
    {
      title: 'The fix: always check every byte',
      text: [
        'A <b>constant-time compare</b> looks at all 32 bytes no matter where they differ, so a wrong tag always takes the same time.',
        'Use the library one: hmac.compare_digest in Python, crypto.timingSafeEqual in Node.js, MessageDigest.isEqual in Java.',
      ],
      focus: ['atk', 'srv', 'clk', 'a-s', 's-a', 'a-c'],
      flows: [{ edge: 'a-s', label: 'guess' }, { edge: 's-a', label: '401', tone: 'good', delay: 1.0 }, { edge: 'a-c', label: 'Δt = 0', tone: 'good', delay: 1.8 }],
      subs: { srv: 'checks all 32 bytes', tag: '?? ?? ?? … (32 bytes)' },
      states: { srv: 'good', clk: 'good' },
      metrics: [{ label: 'Timing leak', value: 'none', tone: 'good' }],
      takeaway: 'Verify MACs with a constant-time compare, never with ==.',
    },
  ],
  quiz: [
    {
      q: 'Your Node.js code does `if (receivedTag === expectedTag)` to check an HMAC. What should you change?',
      options: ['Nothing: === is exact', 'Use crypto.timingSafeEqual on the two buffers', 'Switch from HMAC-SHA256 to HMAC-SHA512', 'Add a random delay before every response'],
      answer: 1,
      why: '=== can stop at the first differing character and leak timing. A constant-time compare removes the leak; random delays only add noise that averaging removes.',
    },
  ],
  readMore: [
    { title: 'MAC and key derivation', url: 'https://cryptobook.nakov.com/mac-and-key-derivation' },
    { title: 'Exercises: calculate HMAC', url: 'https://cryptobook.nakov.com/mac-and-key-derivation/exercises-calculate-hmac' },
  ],
});
