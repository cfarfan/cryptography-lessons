// Cryptography steps. Adapted from Practical Cryptography for Developers by Svetlin Nakov
// (https://github.com/nakov/Practical-Cryptography-for-Developers-Book, https://cryptobook.nakov.com),
// MIT License, Copyright (c) 2018 Svetlin Nakov; the full license text is in NOTICE.
// Changed: chapters regrouped into 14 steps; step titles and intros rewritten; a few topics added; reading lists link
// to the book's pages (and, for TLS 1.3 and post-quantum, to the RFC and NIST standards). Lessons in lessons/ are original.
window.ROADMAP = {
 "source": "https://github.com/nakov/Practical-Cryptography-for-Developers-Book",
 "steps": [
  {
   "id": "step-0",
   "number": 0,
   "title": "Start",
   "phase": "Start",
   "intro": [
    "Cryptography gives you a few distinct promises, and each tool keeps only some of them. Mixing them up is the most common mistake.",
    "• **Confidentiality**: only the right people can read it (encryption).",
    "• **Integrity**: nobody changed it on the way (hashes, MACs).",
    "• **Authenticity**: it really came from who it claims (MACs, signatures).",
    "• The algorithms are public; only the **key** is secret (Kerckhoffs's principle)."
   ],
   "links": [
    {
     "title": "Cryptography – overview",
     "url": "https://cryptobook.nakov.com/cryptography-overview",
     "video": false
    },
    {
     "title": "Encryption: symmetric and asymmetric",
     "url": "https://cryptobook.nakov.com/encryption-symmetric-and-asymmetric",
     "video": false
    },
    {
     "title": "Welcome and preface",
     "url": "https://cryptobook.nakov.com/preface",
     "video": false
    }
   ]
  },
  {
   "id": "step-1",
   "number": 1,
   "title": "Hashes",
   "phase": "Integrity",
   "intro": [
    "A **cryptographic hash** turns any input into a short, fixed-size fingerprint. It is fast to compute and practically impossible to reverse or to collide.",
    "• Same input, same digest; one changed bit changes about half of the output.",
    "• Collision safety is only half the output size (the birthday bound).",
    "• MD5 and SHA-1 are broken for collisions; use SHA-256, SHA-3 or BLAKE2."
   ],
   "links": [
    {
     "title": "Hash functions",
     "url": "https://cryptobook.nakov.com/cryptographic-hash-functions",
     "video": false
    },
    {
     "title": "Crypto hashes and collisions",
     "url": "https://cryptobook.nakov.com/cryptographic-hash-functions/crypto-hashes-and-collisions",
     "video": false
    },
    {
     "title": "Hash functions: applications",
     "url": "https://cryptobook.nakov.com/cryptographic-hash-functions/hash-functions-applications",
     "video": false
    },
    {
     "title": "Secure hash algorithms",
     "url": "https://cryptobook.nakov.com/cryptographic-hash-functions/secure-hash-algorithms",
     "video": false
    },
    {
     "title": "Hash functions – examples",
     "url": "https://cryptobook.nakov.com/cryptographic-hash-functions/hash-functions-examples",
     "video": false
    },
    {
     "title": "Proof-of-work hash functions",
     "url": "https://cryptobook.nakov.com/cryptographic-hash-functions/proof-of-work-hash-functions",
     "video": false
    }
   ]
  },
  {
   "id": "step-2",
   "number": 2,
   "title": "MACs",
   "phase": "Integrity",
   "intro": [
    "A hash proves nothing about who sent a message: anyone can recompute it. A **MAC** mixes in a secret key, so only key holders can produce a valid tag.",
    "• Use HMAC (or a cipher's built-in tag), never a homemade hash(key + message).",
    "• Verify tags with a constant-time comparison.",
    "• A MAC proves integrity and origin between parties who share a key."
   ],
   "links": [
    {
     "title": "MAC and key derivation",
     "url": "https://cryptobook.nakov.com/mac-and-key-derivation",
     "video": false
    },
    {
     "title": "HMAC and key derivation",
     "url": "https://cryptobook.nakov.com/mac-and-key-derivation/hmac-and-key-derivation",
     "video": false
    },
    {
     "title": "HMAC calculation – examples",
     "url": "https://cryptobook.nakov.com/mac-and-key-derivation/hmac-calculation-examples",
     "video": false
    },
    {
     "title": "Exercises: calculate HMAC",
     "url": "https://cryptobook.nakov.com/mac-and-key-derivation/exercises-calculate-hmac",
     "video": false
    }
   ]
  },
  {
   "id": "step-3",
   "number": 3,
   "title": "Passwords",
   "phase": "Integrity",
   "intro": [
    "Passwords are low-entropy secrets that people reuse. When a database leaks, how you stored them decides whether attackers recover millions or almost none.",
    "• Never store passwords or fast hashes of them.",
    "• Add a unique random **salt** per user.",
    "• Use a slow password hash: Argon2id or scrypt (memory-hard), else bcrypt."
   ],
   "links": [
    {
     "title": "KDF: deriving a key from a password",
     "url": "https://cryptobook.nakov.com/mac-and-key-derivation/kdf-deriving-key-from-password",
     "video": false
    },
    {
     "title": "PBKDF2",
     "url": "https://cryptobook.nakov.com/mac-and-key-derivation/pbkdf2",
     "video": false
    },
    {
     "title": "Modern key derivation functions",
     "url": "https://cryptobook.nakov.com/mac-and-key-derivation/modern-key-derivation-functions",
     "video": false
    },
    {
     "title": "Scrypt",
     "url": "https://cryptobook.nakov.com/mac-and-key-derivation/scrypt",
     "video": false
    },
    {
     "title": "Bcrypt",
     "url": "https://cryptobook.nakov.com/mac-and-key-derivation/bcrypt",
     "video": false
    },
    {
     "title": "Argon2",
     "url": "https://cryptobook.nakov.com/mac-and-key-derivation/argon2",
     "video": false
    },
    {
     "title": "Secure password storage",
     "url": "https://cryptobook.nakov.com/mac-and-key-derivation/password-encryption",
     "video": false
    }
   ]
  },
  {
   "id": "step-4",
   "number": 4,
   "title": "Randomness",
   "phase": "Keys",
   "intro": [
    "Every key, nonce and token starts as random bits. If an attacker can predict them, the strongest cipher does not help.",
    "• Use the operating system's **CSPRNG**, never a general-purpose PRNG.",
    "• Strength is counted in bits of entropy: each bit doubles the guesses."
   ],
   "links": [
    {
     "title": "Secure random generators",
     "url": "https://cryptobook.nakov.com/secure-random-generators",
     "video": false
    },
    {
     "title": "Pseudo-random numbers – examples",
     "url": "https://cryptobook.nakov.com/secure-random-generators/pseudo-random-numbers-examples",
     "video": false
    },
    {
     "title": "Secure random generators (CSPRNG)",
     "url": "https://cryptobook.nakov.com/secure-random-generators/secure-random-generators-csprng",
     "video": false
    }
   ]
  },
  {
   "id": "step-5",
   "number": 5,
   "title": "Key Exchange",
   "phase": "Keys",
   "intro": [
    "Two parties who have never met can agree on a shared secret while everyone listens. **Diffie–Hellman** made that possible, and it is inside almost every secure connection.",
    "• Each side keeps a private number and publishes a value derived from it.",
    "• Both reach the same secret; a listener would have to solve a discrete logarithm.",
    "• Unauthenticated key exchange falls to a man in the middle."
   ],
   "links": [
    {
     "title": "Key exchange",
     "url": "https://cryptobook.nakov.com/key-exchange",
     "video": false
    },
    {
     "title": "Diffie–Hellman key exchange",
     "url": "https://cryptobook.nakov.com/key-exchange/diffie-hellman-key-exchange",
     "video": false
    },
    {
     "title": "DHKE – examples",
     "url": "https://cryptobook.nakov.com/key-exchange/dhke-examples",
     "video": false
    }
   ]
  },
  {
   "id": "step-6",
   "number": 6,
   "title": "Symmetric Ciphers",
   "phase": "Encryption",
   "intro": [
    "A **symmetric cipher** uses the same key to encrypt and decrypt. It is fast enough for gigabytes, which is why it carries almost all encrypted data.",
    "• AES encrypts 16-byte blocks; a **mode** decides how blocks chain together.",
    "• ECB leaks patterns; CTR and GCM need a unique nonce per message.",
    "• Reusing a nonce with the same key can expose the plaintext."
   ],
   "links": [
    {
     "title": "Symmetric key ciphers",
     "url": "https://cryptobook.nakov.com/symmetric-key-ciphers",
     "video": false
    },
    {
     "title": "Cipher block modes",
     "url": "https://cryptobook.nakov.com/symmetric-key-ciphers/cipher-block-modes",
     "video": false
    },
    {
     "title": "Popular symmetric algorithms",
     "url": "https://cryptobook.nakov.com/symmetric-key-ciphers/popular-symmetric-algorithms",
     "video": false
    },
    {
     "title": "The AES cipher – concepts",
     "url": "https://cryptobook.nakov.com/symmetric-key-ciphers/aes-cipher-concepts",
     "video": false
    },
    {
     "title": "AES encrypt / decrypt – examples",
     "url": "https://cryptobook.nakov.com/symmetric-key-ciphers/aes-encrypt-decrypt-examples",
     "video": false
    }
   ]
  },
  {
   "id": "step-7",
   "number": 7,
   "title": "Authenticated Encryption",
   "phase": "Encryption",
   "intro": [
    "Encryption hides data but does not stop tampering. **Authenticated encryption** (AEAD) adds a tag, so any change to the ciphertext is rejected before decryption.",
    "• Use AES-GCM or ChaCha20-Poly1305, not a bare mode.",
    "• Error messages and timing can leak the plaintext (padding oracles)."
   ],
   "links": [
    {
     "title": "ChaCha20-Poly1305",
     "url": "https://cryptobook.nakov.com/symmetric-key-ciphers/chacha20-poly1305",
     "video": false
    },
    {
     "title": "Cipher block modes",
     "url": "https://cryptobook.nakov.com/symmetric-key-ciphers/cipher-block-modes",
     "video": false
    },
    {
     "title": "Exercises: ChaCha20-Poly1305",
     "url": "https://cryptobook.nakov.com/symmetric-key-ciphers/exercises-chacha20-poly1305",
     "video": false
    }
   ]
  },
  {
   "id": "step-8",
   "number": 8,
   "title": "RSA",
   "phase": "Public keys",
   "intro": [
    "**RSA** gives everyone a public key to encrypt with and keeps the private key for decrypting. Its safety rests on how hard it is to factor a huge number.",
    "• Raw ('textbook') RSA is deterministic and unsafe; use OAEP padding.",
    "• RSA is slow, so it protects a small random key and AES encrypts the data."
   ],
   "links": [
    {
     "title": "Asymmetric key ciphers",
     "url": "https://cryptobook.nakov.com/asymmetric-key-ciphers",
     "video": false
    },
    {
     "title": "The RSA cryptosystem – concepts",
     "url": "https://cryptobook.nakov.com/asymmetric-key-ciphers/the-rsa-cryptosystem-concepts",
     "video": false
    },
    {
     "title": "RSA encrypt / decrypt – examples",
     "url": "https://cryptobook.nakov.com/asymmetric-key-ciphers/rsa-encrypt-decrypt-examples",
     "video": false
    }
   ]
  },
  {
   "id": "step-9",
   "number": 9,
   "title": "Elliptic Curves",
   "phase": "Public keys",
   "intro": [
    "**Elliptic curve cryptography** gives the same security as RSA with much smaller keys: a 256-bit curve key is about as strong as a 3072-bit RSA key.",
    "• Multiplying a point by a number is easy; undoing it is not.",
    "• ECDH (X25519) agrees on keys; ECIES encrypts to a public key."
   ],
   "links": [
    {
     "title": "Elliptic curve cryptography (ECC)",
     "url": "https://cryptobook.nakov.com/asymmetric-key-ciphers/elliptic-curve-cryptography-ecc",
     "video": false
    },
    {
     "title": "ECDH key exchange",
     "url": "https://cryptobook.nakov.com/asymmetric-key-ciphers/ecdh-key-exchange",
     "video": false
    },
    {
     "title": "ECC encryption / decryption",
     "url": "https://cryptobook.nakov.com/asymmetric-key-ciphers/ecc-encryption-decryption",
     "video": false
    },
    {
     "title": "ECIES hybrid encryption scheme",
     "url": "https://cryptobook.nakov.com/asymmetric-key-ciphers/ecies-public-key-encryption",
     "video": false
    }
   ]
  },
  {
   "id": "step-10",
   "number": 10,
   "title": "Signatures",
   "phase": "Public keys",
   "intro": [
    "A **digital signature** is made with a private key and checked with the public key. Anyone can verify it, nobody else can forge it, and changing one byte breaks it.",
    "• RSA, ECDSA and EdDSA all sign a hash of the message.",
    "• ECDSA needs a fresh secret nonce per signature; Ed25519 derives it safely."
   ],
   "links": [
    {
     "title": "Digital signatures",
     "url": "https://cryptobook.nakov.com/digital-signatures",
     "video": false
    },
    {
     "title": "RSA signatures",
     "url": "https://cryptobook.nakov.com/digital-signatures/rsa-signatures",
     "video": false
    },
    {
     "title": "ECDSA: sign / verify messages",
     "url": "https://cryptobook.nakov.com/digital-signatures/ecdsa-sign-verify-messages",
     "video": false
    },
    {
     "title": "EdDSA and Ed25519",
     "url": "https://cryptobook.nakov.com/digital-signatures/eddsa-and-ed25519",
     "video": false
    }
   ]
  },
  {
   "id": "step-11",
   "number": 11,
   "title": "In the Real World",
   "phase": "Protocols",
   "intro": [
    "Real systems combine the pieces: certificates bind names to keys, TLS stitches key exchange, signatures and AEAD into one handshake, and one-time codes reuse HMAC.",
    "• A browser trusts a site through a chain of signed certificates.",
    "• TLS 1.3 sets up an encrypted connection in one round trip."
   ],
   "links": [
    {
     "title": "More cryptographic concepts",
     "url": "https://cryptobook.nakov.com/more-cryptographic-concepts",
     "video": false
    },
    {
     "title": "Digital certificates – example",
     "url": "https://cryptobook.nakov.com/more-cryptographic-concepts/digital-certificates-example",
     "video": false
    },
    {
     "title": "TLS – example",
     "url": "https://cryptobook.nakov.com/more-cryptographic-concepts/tls-example",
     "video": false
    },
    {
     "title": "One-time passwords (OTP) – example",
     "url": "https://cryptobook.nakov.com/more-cryptographic-concepts/one-time-passwords-otp-example",
     "video": false
    },
    {
     "title": "RFC 8446: TLS 1.3",
     "url": "https://www.rfc-editor.org/rfc/rfc8446",
     "video": false
    }
   ]
  },
  {
   "id": "step-12",
   "number": 12,
   "title": "Identity and Media",
   "phase": "Protocols",
   "intro": [
    "Signing in, granting access and protecting a film all reuse the same tools: signatures, random challenges, hashes and AES.",
    "• A passkey signs a fresh challenge with a per-site key, so there is no password to phish or leak.",
    "• OAuth gives an app a limited, short-lived access token instead of your password; PKCE ties the one-time code to the app that asked for it.",
    "• OpenID Connect adds an ID token: a signed JWT that says who you are, which the app must verify before trusting it.",
    "• Video DRM encrypts a film once with AES and hands each player the content key in a license wrapped for its device."
   ],
   "links": [
    {
     "title": "Passkeys – developer guide (passkeys.dev)",
     "url": "https://passkeys.dev/docs/intro/what-are-passkeys/",
     "video": false
    },
    {
     "title": "W3C Web Authentication (WebAuthn) Level 3",
     "url": "https://www.w3.org/TR/webauthn-3/",
     "video": false
    },
    {
     "title": "RFC 6749: The OAuth 2.0 Authorization Framework",
     "url": "https://www.rfc-editor.org/rfc/rfc6749",
     "video": false
    },
    {
     "title": "RFC 7636: Proof Key for Code Exchange (PKCE)",
     "url": "https://www.rfc-editor.org/rfc/rfc7636",
     "video": false
    },
    {
     "title": "RFC 9700: OAuth 2.0 Security Best Current Practice",
     "url": "https://www.rfc-editor.org/rfc/rfc9700",
     "video": false
    },
    {
     "title": "OpenID Connect Core 1.0",
     "url": "https://openid.net/specs/openid-connect-core-1_0.html",
     "video": false
    },
    {
     "title": "RFC 7519: JSON Web Token (JWT)",
     "url": "https://www.rfc-editor.org/rfc/rfc7519",
     "video": false
    },
    {
     "title": "W3C Encrypted Media Extensions",
     "url": "https://www.w3.org/TR/encrypted-media-2/",
     "video": false
    },
    {
     "title": "Widevine – Google for Developers",
     "url": "https://developers.google.com/widevine",
     "video": false
    }
   ]
  },
  {
   "id": "step-13",
   "number": 13,
   "title": "Post-Quantum",
   "phase": "Protocols",
   "intro": [
    "A large quantum computer would break RSA and elliptic curves, though not AES-256 or SHA-256. Data recorded today could be decrypted later, so the switch has already begun.",
    "• NIST standardized ML-KEM (key exchange) and ML-DSA (signatures) in 2024.",
    "• Browsers combine X25519 with ML-KEM so a break in either is not enough."
   ],
   "links": [
    {
     "title": "Quantum-safe cryptography",
     "url": "https://cryptobook.nakov.com/quantum-safe-cryptography",
     "video": false
    },
    {
     "title": "Quantum-safe key exchange – example",
     "url": "https://cryptobook.nakov.com/quantum-safe-cryptography/quantum-safe-key-exchange-example",
     "video": false
    },
    {
     "title": "NIST FIPS 203: ML-KEM",
     "url": "https://csrc.nist.gov/pubs/fips/203/final",
     "video": false
    },
    {
     "title": "NIST FIPS 204: ML-DSA",
     "url": "https://csrc.nist.gov/pubs/fips/204/final",
     "video": false
    }
   ]
  }
 ]
};
