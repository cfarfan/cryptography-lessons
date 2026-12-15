// Step 3: Passwords
window.LESSONS.push({
  id: 'password-storage',
  step: 3,
  title: 'Store slow hashes, not passwords',
  summary: 'A database of 1 million users leaks. Stored as plaintext, every password is exposed; as SHA-256, a GPU tests billions of guesses a second; as bcrypt, cracking crawls.',
  nodes: [
    { id: 'atk', label: 'Attacker', sub: 'leaked DB · 1 GPU', kind: 'external', tag: 'attacker', icon: 'mask', x: 140, y: 270, w: 200 },
    { id: 'plain', label: 'Plaintext', sub: 'sunshine1', kind: 'data', tag: 'stored as', icon: 'file', x: 790, y: 100, w: 220 },
    { id: 'sha', label: 'SHA-256', sub: '4b1a…e07c', kind: 'data', tag: 'stored as', icon: 'zap', x: 790, y: 270, w: 220, appear: 1 },
    { id: 'bc', label: 'bcrypt, cost 12', sub: '$2b$12$…', kind: 'data', tag: 'stored as', icon: 'clock', x: 790, y: 440, w: 220, appear: 2 },
  ],
  edges: [
    { id: 'a-p', from: 'atk', to: 'plain', label: 'just read' },
    { id: 'a-s', from: 'atk', to: 'sha', appear: 1 },
    { id: 'a-b', from: 'atk', to: 'bc', appear: 2 },
  ],
  steps: [
    {
      title: '1 million rows leak',
      text: [
        'A shop\'s user table is stolen: 1 million emails with passwords. What is in the password column decides how bad this is.',
        'Stored as <b>plaintext</b>, there is nothing to crack. Every password is exposed at once, and many are reused on email and bank accounts.',
      ],
      focus: ['atk', 'plain', 'a-p'],
      flows: [{ edge: 'a-p', label: '1M passwords', tone: 'bad' }],
      states: { plain: 'bad' },
      metrics: [{ label: 'Users', value: '1,000,000', tone: 'info' }, { label: 'Exposed', value: '100%', tone: 'bad' }],
    },
    {
      title: 'A fast hash only slows them a little',
      text: [
        'Stored as SHA-256, the column looks scrambled. But the attacker can hash likely passwords and compare.',
        'SHA-256 is a <b>fast hash</b>: one modern GPU computes roughly 10 billion per second. A list of 1 billion common passwords takes about 0.1 s per user.',
      ],
      focus: ['atk', 'sha', 'a-s'],
      flows: [{ edge: 'a-s', label: 'guess', tone: 'bad', count: 3 }],
      states: { sha: 'bad' },
      metrics: [{ label: 'GPU speed (approx.)', value: '≈ 10¹⁰ / s', tone: 'bad' }, { label: '1 billion guesses', value: '≈ 0.1 s', tone: 'bad' }],
    },
    {
      title: 'A slow hash on purpose',
      text: [
        'bcrypt is built to be slow, and its <b>cost factor</b> sets how slow. At cost 12, one hash takes about 0.25 s on a server CPU.',
        'The same GPU now manages only around a thousand guesses per second. All numbers here are rough; they depend on the hardware.',
      ],
      focus: ['atk', 'bc', 'a-b'],
      flows: [{ edge: 'a-b', label: 'guess', tone: 'warn' }],
      states: { bc: 'good' },
      metrics: [{ label: 'SHA-256 (approx.)', value: '≈ 10¹⁰ / s', tone: 'bad' }, { label: 'bcrypt 12 (approx.)', value: '≈ 10³ / s', tone: 'good' }],
    },
    {
      title: 'Do the math',
      text: [
        'With bcrypt, 1 billion guesses take about 11 days for one user. For all 1 million users, about 30,000 GPU-years.',
        'Weak passwords like 123456 still fall, since they are first on the list. But the <b>bulk</b> of the table stays out of reach.',
      ],
      focus: ['atk', 'sha', 'bc', 'a-s', 'a-b'],
      flows: [{ edge: 'a-s', label: 'cracked', tone: 'bad' }, { edge: 'a-b', label: 'still going', tone: 'good', delay: 0.4 }],
      subs: { sha: 'whole table: ≈ 1 day', bc: 'whole table: ≈ 30,000 GPU-years' },
      states: { sha: 'bad', bc: 'good' },
      metrics: [{ label: 'Per user, bcrypt', value: '≈ 11 days', tone: 'good' }, { label: 'All users', value: '≈ 30,000 GPU-years', tone: 'good' }],
    },
    {
      title: 'You pay once, they pay per guess',
      text: [
        'A real login costs your server one bcrypt hash: 0.25 s, once. The attacker pays that price for every single guess.',
        'As hardware gets faster, raise the <b>cost</b>: each +1 doubles the work.',
      ],
      focus: ['atk', 'plain', 'sha', 'bc', 'a-p', 'a-s', 'a-b'],
      flows: [{ edge: 'a-p', label: 'instant', tone: 'bad' }, { edge: 'a-s', label: 'fast', tone: 'bad', delay: 0.3 }, { edge: 'a-b', label: 'slow', tone: 'good', delay: 0.6 }],
      states: { plain: 'bad', sha: 'bad', bc: 'good' },
      metrics: [{ label: 'Your login', value: '≈ 0.25 s', tone: 'info' }, { label: 'Cost 12 → 13', value: '2× work', tone: 'good' }],
      takeaway: 'Store passwords with a slow, tunable hash, never plaintext or a fast hash.',
    },
  ],
  quiz: [
    {
      q: 'A team stores SHA-512(password) and says "SHA-512 is stronger than SHA-256, so we are safe". What is the real issue?',
      options: ['SHA-512 can be reversed', 'Any general-purpose hash is fast, so guesses stay cheap; use bcrypt, scrypt or Argon2id', 'SHA-512 digests are too long to store', 'Nothing: SHA-512 is fine for passwords'],
      answer: 1,
      why: 'Password cracking is guessing, not reversing. A fast hash lets attackers test billions of guesses per second; a slow password hash makes each guess expensive.',
    },
    {
      q: 'bcrypt at cost 12 takes 0.25 s. Hardware doubles in speed. What should you do?',
      options: ['Switch to SHA-256', 'Raise the cost to 13 to double the work again', 'Lower the cost to 11 to keep logins fast'],
      answer: 1,
      why: 'The cost factor is exponential: +1 doubles the work, which brings the time per hash back to where it was.',
    },
  ],
  readMore: [
    { title: 'Secure password storage', url: 'https://cryptobook.nakov.com/mac-and-key-derivation/password-encryption' },
    { title: 'Bcrypt', url: 'https://cryptobook.nakov.com/mac-and-key-derivation/bcrypt' },
  ],
});

window.LESSONS.push({
  id: 'salt',
  step: 3,
  title: 'Salt kills precomputed tables',
  summary: 'Three users all chose "sunshine1". Without salt their hashes are identical and a precomputed table cracks them at once; with a random salt each, every hash is unique.',
  nodes: [
    { id: 'u1', label: 'Ana', sub: 'sunshine1', kind: 'user', icon: 'user', x: 120, y: 100, w: 160 },
    { id: 'u2', label: 'Ben', sub: 'sunshine1', kind: 'user', icon: 'user', x: 120, y: 270, w: 160 },
    { id: 'u3', label: 'Chen', sub: 'sunshine1', kind: 'user', icon: 'user', x: 120, y: 440, w: 160 },
    { id: 'salt', label: 'Salt', sub: '16 random bytes each', kind: 'data', icon: 'dice', x: 450, y: 80, w: 190, appear: 3 },
    { id: 'h', label: 'Hash', sub: 'hash(password)', kind: 'service', tag: 'hash', icon: 'sum', x: 450, y: 340, w: 190 },
    { id: 'db', label: 'Users table', sub: 'a1f9… · a1f9… · a1f9…', kind: 'data', icon: 'database', x: 800, y: 140, w: 220 },
    { id: 'rt', label: 'Lookup table', sub: 'precomputed hashes', kind: 'external', tag: 'attacker', icon: 'mask', x: 800, y: 430, w: 220, appear: 2 },
  ],
  edges: [
    { id: 'u1-h', from: 'u1', to: 'h' },
    { id: 'u2-h', from: 'u2', to: 'h' },
    { id: 'u3-h', from: 'u3', to: 'h' },
    { id: 's-h', from: 'salt', to: 'h', appear: 3 },
    { id: 'h-d', from: 'h', to: 'db' },
    { id: 'r-d', from: 'rt', to: 'db', label: 'look up', appear: 2 },
  ],
  steps: [
    {
      title: 'Same password, same hash',
      text: [
        'Ana, Ben and Chen all picked sunshine1. The site stores hash(password), with nothing added: an <b>unsalted</b> hash.',
        'Hashing is deterministic, so all three rows hold the same value.',
      ],
      focus: ['u1', 'u2', 'u3', 'h', 'db', 'u1-h', 'u2-h', 'u3-h', 'h-d'],
      flows: [
        { edge: 'u1-h', label: 'sunshine1' }, { edge: 'u2-h', label: 'sunshine1', delay: 0.3 }, { edge: 'u3-h', label: 'sunshine1', delay: 0.6 },
        { edge: 'h-d', label: 'a1f9…', tone: 'warn', delay: 1.2, count: 3 },
      ],
      metrics: [{ label: 'Distinct hashes', value: '1 for 3 users', tone: 'warn' }],
    },
    {
      title: 'Equal rows leak information',
      text: [
        'An attacker with the table sees that three users share a password, and that it is probably a common one.',
        'Crack one row and you have cracked all three. Identical hashes turn one guess into many <b>matches</b>.',
      ],
      focus: ['db'],
      states: { db: 'bad' },
      callout: { node: 'db', text: 'a1f9… appears 3 times: crack once, win 3×', below: true },
      metrics: [{ label: 'Guesses needed', value: '1', tone: 'bad' }, { label: 'Accounts cracked', value: '3', tone: 'bad' }],
    },
    {
      title: 'Hash once, crack forever',
      text: [
        'Worse, the attacker never has to hash at all. They computed the hashes of billions of common passwords once, long ago.',
        'Cracking is now a lookup. Precomputed tables, such as <b>rainbow tables</b>, work against every unsalted database that uses that hash.',
      ],
      focus: ['rt', 'db', 'r-d'],
      flows: [{ edge: 'r-d', label: 'a1f9… = sunshine1', tone: 'bad' }],
      states: { db: 'bad', rt: 'bad' },
      metrics: [{ label: 'Work per database', value: '≈ 0', tone: 'bad' }],
    },
    {
      title: 'Add a random salt per user',
      text: [
        'At signup, generate 16 random bytes for each user: a <b>salt</b>. Store hash(salt ‖ password) and keep the salt in the same row; it is not secret.',
        'Now the three hashes have nothing in common.',
      ],
      focus: ['salt', 'h', 'db', 's-h', 'h-d'],
      flows: [{ edge: 's-h', label: 'salt', tone: 'info' }, { edge: 'h-d', label: '7c02…', tone: 'good', delay: 0.8 }, { edge: 'h-d', label: 'e95b…', tone: 'good', delay: 1.2 }, { edge: 'h-d', label: '30da…', tone: 'good', delay: 1.6 }],
      subs: { h: 'hash(salt ‖ password)', db: '7c02… · e95b… · 30da…' },
      states: { db: 'good' },
      metrics: [{ label: 'Distinct hashes', value: '3 for 3 users', tone: 'good' }],
    },
    {
      title: 'The tables are useless now',
      text: [
        'A precomputed table would have to be built again for every possible salt: 2¹²⁸ of them. The attacker must <b>start over</b> for each user.',
        'Salt does not make a single guess slower, so pair it with a slow hash. bcrypt, scrypt and Argon2 add the salt for you.',
      ],
      focus: ['rt', 'db', 'r-d'],
      flows: [{ edge: 'r-d', label: 'no match', tone: 'good' }],
      states: { db: 'good', rt: 'warn' },
      metrics: [{ label: 'Precomputed tables', value: 'useless', tone: 'good' }, { label: 'Work', value: '× every user', tone: 'good' }],
      takeaway: 'A unique random salt per user, plus a slow hash.',
    },
  ],
  quiz: [
    {
      q: 'A developer uses one fixed salt for all users, stored in the config file. What is still wrong?',
      options: ['Nothing: a salt is a salt', 'Users with the same password still get the same hash, and one table for that salt cracks everyone', 'The salt must be kept secret, not in config', 'Fixed salts make hashing slower'],
      answer: 1,
      why: 'Salt only helps if it is unique per user. One shared salt just means the attacker builds one new table and reuses it for the whole database.',
    },
    {
      q: 'Where should each user\'s salt be stored?',
      options: ['In a separate, secret vault', 'Next to the hash, in the same row', 'Nowhere: generate it fresh at each login'],
      answer: 1,
      why: 'The salt is not a secret; you need it to recompute the hash at login. Its job is to be unique, not hidden.',
    },
  ],
  readMore: [
    { title: 'Secure password storage', url: 'https://cryptobook.nakov.com/mac-and-key-derivation/password-encryption' },
    { title: 'KDF: deriving a key from a password', url: 'https://cryptobook.nakov.com/mac-and-key-derivation/kdf-deriving-key-from-password' },
  ],
});

window.LESSONS.push({
  id: 'memory-hard-kdf',
  step: 3,
  title: 'Memory-hard KDFs: scrypt and Argon2',
  summary: 'Argon2id with 64 MB and 3 passes takes about 0.5 s per login, and a 24 GB GPU can only run a few hundred guesses at once instead of thousands.',
  nodes: [
    { id: 'login', label: 'Your login', sub: 'one user, one try', kind: 'user', icon: 'user', x: 130, y: 110, w: 180, appear: 1 },
    { id: 'argon', label: 'Argon2id', sub: '64 MB · 3 passes', kind: 'service', tag: 'KDF', icon: 'memory', x: 470, y: 110, w: 190, appear: 1 },
    { id: 'mem', label: 'Memory', sub: 'filled, then re-read', kind: 'data', icon: 'layers', x: 810, y: 110, w: 200, appear: 1 },
    { id: 'gpu', label: 'Cracking GPU', sub: '16,384 cores · 24 GB', kind: 'external', tag: 'attacker', icon: 'gpu', x: 130, y: 430, w: 210 },
    { id: 'slots', label: 'Guesses in flight', sub: '≈ 16,000 at once', kind: 'metric', icon: 'gauge', x: 810, y: 430, w: 210 },
  ],
  edges: [
    { id: 'l-a', from: 'login', to: 'argon' },
    { id: 'a-m', from: 'argon', to: 'mem', both: true },
    { id: 'g-s', from: 'gpu', to: 'slots', label: 'in parallel' },
  ],
  steps: [
    {
      title: 'GPUs win by doing thousands at once',
      text: [
        'A GPU has thousands of small cores. Hashes that need little memory, like SHA-256 or even bcrypt (about 4 KB), can run on most of them at the same time.',
        'That <b>parallelism</b> is the attacker\'s real advantage over your single server CPU.',
      ],
      focus: ['gpu', 'slots', 'g-s'],
      flows: [{ edge: 'g-s', label: 'guess', tone: 'bad', count: 4 }],
      states: { slots: 'bad' },
      metrics: [{ label: 'GPU cores', value: '16,384', tone: 'bad' }],
    },
    {
      title: 'Make every guess need lots of memory',
      text: [
        'A <b>memory-hard</b> function forces each computation to fill a big block of RAM and read it back in an unpredictable order. scrypt and Argon2 work this way.',
        'Using less memory is possible only by recomputing a lot, which costs more time.',
      ],
      focus: ['login', 'argon', 'mem', 'l-a', 'a-m'],
      flows: [{ edge: 'l-a', label: 'sunshine1' }, { edge: 'a-m', label: 'write 64 MB', tone: 'info', delay: 0.8 }, { edge: 'a-m', label: 'read back', tone: 'info', delay: 1.6, reverse: true }],
      metrics: [{ label: 'Memory per guess', value: '64 MB', tone: 'info' }, { label: 'Passes', value: '3', tone: 'info' }],
    },
    {
      title: 'Cheap enough for your server',
      text: [
        'With 64 MB and 3 passes, one login takes about 0.5 s on a server, then the memory is freed. These <b>parameters</b> are stored inside the hash string, so you can raise them later.',
      ],
      focus: ['login', 'argon', 'mem', 'l-a', 'a-m'],
      flows: [{ edge: 'l-a', label: 'login', tone: 'good' }, { edge: 'a-m', label: '64 MB', tone: 'good', delay: 0.8 }],
      states: { login: 'good' },
      callout: { node: 'argon', text: '$argon2id$v=19$m=65536,t=3,p=4$…', below: true },
      metrics: [{ label: 'Login time (approx.)', value: '≈ 0.5 s', tone: 'good' }],
    },
    {
      title: 'The GPU runs out of memory, not cores',
      text: [
        'The attacker must also give each guess 64 MB. A 24 GB GPU fits 24 GB ÷ 64 MB = 384 guesses at once.',
        'Most of its 16,384 cores sit idle. Memory is <b>the bottleneck</b>, and memory is expensive to scale, even in custom chips.',
      ],
      focus: ['gpu', 'slots', 'g-s'],
      flows: [{ edge: 'g-s', label: 'guess', tone: 'warn' }],
      subs: { slots: '≈ 384 at once' },
      states: { slots: 'good' },
      metrics: [{ label: 'Before', value: '≈ 16,000 at once', tone: 'bad' }, { label: 'Argon2id 64 MB', value: '≈ 384 at once', tone: 'good' }],
    },
    {
      title: 'What to use',
      text: [
        'Pick <b>Argon2id</b> for new systems; 64 MB with 3 passes is one of the settings recommended in RFC 9106. scrypt is a good second choice, then bcrypt.',
        'PBKDF2 is only time-hard; use it when a standard such as FIPS requires it, with a high iteration count.',
      ],
      focus: ['argon', 'mem', 'gpu', 'slots', 'a-m', 'g-s'],
      flows: [{ edge: 'a-m', label: '64 MB', tone: 'good' }, { edge: 'g-s', label: 'guess', tone: 'good', delay: 0.6 }],
      states: { argon: 'good', slots: 'good' },
      takeaway: 'Slow alone is not enough against GPUs: make each guess need memory too.',
    },
  ],
  quiz: [
    {
      q: 'You configure Argon2id with 256 MB per hash. A cracking GPU has 24 GB. About how many guesses can it run at once?',
      options: ['About 16,000', 'About 96', 'About 384', 'About 24'],
      answer: 1,
      why: '24 GB ÷ 256 MB ≈ 96. The more memory each guess needs, the fewer fit on the card at the same time.',
    },
    {
      q: 'Why is bcrypt weaker than Argon2id against GPUs, even at a similar time per hash?',
      options: ['bcrypt has no salt', 'bcrypt needs only a few KB of memory, so many guesses run in parallel', 'bcrypt outputs shorter hashes'],
      answer: 1,
      why: 'bcrypt is slow, but small in memory. Argon2id lets you choose a large memory cost, which caps how many guesses run at once.',
    },
  ],
  readMore: [
    { title: 'Argon2', url: 'https://cryptobook.nakov.com/mac-and-key-derivation/argon2' },
    { title: 'Scrypt', url: 'https://cryptobook.nakov.com/mac-and-key-derivation/scrypt' },
    { title: 'Modern key derivation functions', url: 'https://cryptobook.nakov.com/mac-and-key-derivation/modern-key-derivation-functions' },
  ],
});
