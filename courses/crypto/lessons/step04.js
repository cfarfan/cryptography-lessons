// Step 4: Randomness
window.LESSONS.push({
  id: 'csprng',
  step: 4,
  title: 'Secure random vs Math.random',
  summary: 'A site makes password-reset tokens with Math.random. An attacker requests a few for their own account, recovers the generator\'s state and predicts the victim\'s token.',
  nodes: [
    { id: 'atk', label: 'Attacker', sub: 'has an account too', kind: 'external', tag: 'attacker', icon: 'mask', x: 130, y: 100, w: 200 },
    { id: 'vic', label: 'Alice', sub: 'gets reset emails', kind: 'user', icon: 'user', x: 130, y: 440, w: 200 },
    { id: 'app', label: 'Reset service', sub: 'token = Math.random()', kind: 'service', icon: 'server', x: 480, y: 270, w: 230 },
    { id: 'prng', label: 'PRNG state', sub: '128 bits, a formula', kind: 'data', tag: 'general PRNG', icon: 'memory', x: 480, y: 455, w: 210, hide: 4 },
    { id: 'os', label: 'OS CSPRNG', sub: 'hardware entropy', kind: 'data', tag: 'secure', icon: 'dice', x: 480, y: 455, w: 210, appear: 4 },
    { id: 'sol', label: 'State solver', sub: 'knows the algorithm', kind: 'tool', icon: 'brain', x: 820, y: 100, w: 200, appear: 2 },
  ],
  edges: [
    { id: 'p-a', from: 'prng', to: 'app', label: 'next()' },
    { id: 'o-a', from: 'os', to: 'app', label: '32 bytes', appear: 4 },
    { id: 'a-v', from: 'app', to: 'vic', label: 'email token' },
    { id: 'x-a', from: 'atk', to: 'app', label: 'reset', bend: -30, appear: 1 },
    { id: 'a-x', from: 'app', to: 'atk', label: 'token', bend: -30, appear: 1 },
    { id: 'x-s', from: 'atk', to: 'sol', label: '3 tokens', appear: 2 },
  ],
  steps: [
    {
      title: 'Tokens that look random',
      text: [
        'Forgot your password? The site emails a reset link with a token built from Math.random(). It looks random: k3f9q2xw….',
        'But Math.random is a <b>PRNG</b>: a fixed formula that turns a small internal state into the next number. It was built for games and simulations, not secrets.',
      ],
      focus: ['prng', 'app', 'vic', 'p-a', 'a-v'],
      flows: [{ edge: 'p-a', label: 'next()' }, { edge: 'a-v', label: 'k3f9q2xw…', delay: 0.9 }],
    },
    {
      title: 'The attacker collects a few tokens',
      text: [
        'The attacker clicks "forgot password" on their own account three times and receives three tokens.',
        'Each token is a slice of the generator\'s <b>output</b>, and outputs depend directly on the hidden state.',
      ],
      focus: ['atk', 'app', 'prng', 'x-a', 'a-x', 'p-a'],
      flows: [{ edge: 'x-a', label: 'reset me' }, { edge: 'p-a', label: 'next()', delay: 0.6 }, { edge: 'a-x', label: 'token 1, 2, 3', tone: 'warn', delay: 1.2 }],
      metrics: [{ label: 'Tokens seen', value: '3', tone: 'warn' }],
    },
    {
      title: 'Solve for the hidden state',
      text: [
        'The algorithm is public (V8 uses xorshift128+). A solver finds the one 128-bit state that produces those three tokens. This is <b>state recovery</b>.',
        'From now on, the attacker can compute every future output.',
      ],
      focus: ['atk', 'sol', 'prng', 'x-s'],
      flows: [{ edge: 'x-s', label: '3 tokens', tone: 'warn' }, { edge: 'x-s', label: 'state found', tone: 'bad', reverse: true, delay: 1.0 }],
      states: { sol: 'bad', prng: 'bad' },
      metrics: [{ label: 'Hidden state', value: 'recovered', tone: 'bad' }],
    },
    {
      title: 'Predict Alice\'s token',
      text: [
        'The attacker asks for a reset of Alice\'s account. The site emails her the next output, which the attacker has already computed.',
        'They open the reset link before Alice reads the email. That is an <b>account takeover</b>.',
      ],
      focus: ['atk', 'app', 'vic', 'sol', 'x-a', 'a-v', 'x-s'],
      flows: [{ edge: 'x-a', label: 'reset alice', tone: 'bad' }, { edge: 'a-v', label: 'p8d1m0zr…', delay: 0.8 }, { edge: 'x-s', label: 'p8d1m0zr…', tone: 'bad', reverse: true, delay: 0.8 }],
      states: { vic: 'bad', app: 'bad' },
      callout: { node: 'sol', text: 'Predicted next token: p8d1m0zr…', below: true },
      metrics: [{ label: 'Alice\'s account', value: 'taken over', tone: 'bad' }],
    },
    {
      title: 'Use the OS CSPRNG',
      text: [
        'A <b>CSPRNG</b> (cryptographically secure PRNG) is seeded by the operating system from hardware noise and designed so past outputs reveal nothing about future ones.',
        'Use crypto.randomBytes in Node.js, secrets in Python, SecureRandom in Java. The solver gets nowhere.',
      ],
      focus: ['os', 'app', 'vic', 'atk', 'sol', 'o-a', 'a-v', 'x-s'],
      flows: [{ edge: 'o-a', label: '32 bytes', tone: 'good' }, { edge: 'a-v', label: 'token', tone: 'good', delay: 0.8 }, { edge: 'x-s', label: 'no pattern', tone: 'good', reverse: true, delay: 0.8 }],
      subs: { app: 'token = 32 CSPRNG bytes' },
      states: { os: 'good', vic: 'good', app: 'good' },
      metrics: [{ label: 'Prediction', value: 'infeasible', tone: 'good' }],
      takeaway: 'Anything secret (keys, tokens, salts, nonces) comes from the OS CSPRNG.',
    },
  ],
  quiz: [
    {
      q: 'Which is the right source for a session ID in Python?',
      options: ['random.randint seeded with the current time', 'secrets.token_urlsafe(32)', 'uuid1(), which includes the timestamp and MAC address', 'hash(username + time)'],
      answer: 1,
      why: 'The secrets module reads the OS CSPRNG. The random module, timestamps and uuid1 are predictable to an attacker.',
    },
    {
      q: 'Seeding Math.random-style PRNGs with a 64-bit secret seed fixes the problem. True?',
      options: ['True: a secret seed makes outputs unpredictable', 'False: its outputs still reveal its state, and the formula is not designed to hide it'],
      answer: 1,
      why: 'A general PRNG leaks its state through its outputs no matter how it was seeded. A CSPRNG is designed so that outputs do not reveal the state.',
    },
  ],
  readMore: [
    { title: 'Secure random generators (CSPRNG)', url: 'https://cryptobook.nakov.com/secure-random-generators/secure-random-generators-csprng' },
    { title: 'Pseudo-random numbers – examples', url: 'https://cryptobook.nakov.com/secure-random-generators/pseudo-random-numbers-examples' },
  ],
});
