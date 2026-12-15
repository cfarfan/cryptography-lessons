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
      subs: { sha: 'whole table: ≤ 1 day', bc: 'whole table: ≈ 30,000 GPU-years' },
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
