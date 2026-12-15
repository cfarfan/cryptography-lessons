// Tiếng Việt: lessons for roadmap step 9. Translated from lessons/step09.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "ecc-points": {
    "title": "Các điểm trên đường cong",
    "summary": "Private key là một số k và public key là điểm k·G: dễ tính, gần như không thể đảo ngược, và nhỏ hơn khoảng 12 lần so với key RSA cùng độ mạnh.",
    "nodes": {
      "k": {
        "label": "Private key k",
        "sub": "minh họa: k = 7",
        "tag": "bí mật"
      },
      "g": {
        "label": "Điểm gốc G",
        "sub": "minh họa: (15, 13)",
        "tag": "công khai"
      },
      "mul": {
        "label": "Nhân k·G",
        "sub": "cộng G với chính nó k lần",
        "tag": "toán"
      },
      "pub": {
        "label": "Public key P",
        "sub": "minh họa: 7·G = (10, 15)",
        "tag": "công khai"
      },
      "eve": {
        "label": "Kẻ tấn công",
        "sub": "biết G và P",
        "tag": "kẻ tấn công"
      },
      "curve": {
        "label": "Đường cong minh họa",
        "sub": "y² = x³ + 7, mod 17 · 18 điểm"
      },
      "rsa": {
        "label": "Key RSA-3072",
        "sub": "modulus: 384 byte",
        "tag": "cùng độ mạnh"
      }
    },
    "edges": {
      "k-m": "k",
      "g-m": "G",
      "m-p": "k·G",
      "p-e": "P",
      "e-k": "k = ?"
    },
    "steps": [
      {
        "title": "Đường cong là một tập điểm",
        "text": [
          "Một <b>đường cong elliptic</b> là mọi điểm (x, y) thỏa một phương trình như y² = x³ + 7, với mọi phép tính làm theo modulo một số nguyên tố.",
          "Đường cong minh họa của ta dùng số nguyên tố 17 và chỉ có 18 điểm. Mọi người thống nhất một điểm khởi đầu công khai, G = (15, 13)."
        ],
        "metrics": [
          {
            "label": "Số nguyên tố",
            "value": "17"
          },
          {
            "label": "Điểm",
            "value": "18"
          }
        ]
      },
      {
        "title": "Public key = k nhân G",
        "text": [
          "Cộng hai điểm cho ra điểm thứ ba trên đường cong. Cộng G với chính nó k lần được viết là k·G.",
          "<b>Private key</b> của bạn chỉ là số k. Public key là điểm P = k·G. Với k minh họa = 7, P = (10, 15)."
        ],
        "takeaway": "Private key: một con số. Public key: một điểm.",
        "flows": [
          "7",
          "G",
          "(10, 15)"
        ]
      },
      {
        "title": "Nhanh: double-and-add",
        "text": [
          "Key thật là số 256 bit, khoảng 10⁷⁷. Cộng G ngần ấy lần thì không bao giờ xong.",
          "<b>Double-and-add</b> nhân đôi G liên tục (2G, 4G, 8G…) và cộng những cái ứng với các bit của k. Khoảng 256 lần nhân đôi cộng khoảng 128 lần cộng (≈ 384 bước trên điểm): chưa tới một mili giây."
        ],
        "subs": {
          "k": "một số 256 bit",
          "g": "cố định theo đường cong",
          "mul": "~256 lần nhân đôi + cộng",
          "pub": "một điểm (x, y)"
        },
        "metrics": [
          {
            "label": "Bước trên điểm",
            "value": "~384"
          },
          {
            "label": "Thời gian",
            "value": "< 1 ms"
          }
        ],
        "flows": [
          "k 256 bit",
          "P"
        ],
        "callout": "minh họa: 7 = 4 + 2 + 1, nên 7·G = 4G + 2G + G"
      },
      {
        "title": "Khó: đi ngược từ P về k",
        "text": [
          "Kẻ tấn công thấy G và P và muốn có k. Đó là bài toán <b>logarit rời rạc trên đường cong elliptic</b>.",
          "Các điểm nhảy khắp đường cong không theo quy luật nào, nên không có đường tắt. Tấn công tốt nhất đã biết cần khoảng 2¹²⁸ bước trên đường cong 256 bit."
        ],
        "takeaway": "k → P thì nhanh; P → k thì ngoài tầm với. Khoảng cách đó là toàn bộ mánh.",
        "metrics": [
          {
            "label": "Chiều xuôi",
            "value": "< 1 ms"
          },
          {
            "label": "Chiều ngược",
            "value": "~2¹²⁸ bước"
          }
        ],
        "flows": [
          "P",
          "k?"
        ]
      },
      {
        "title": "Cùng độ mạnh, key nhỏ hơn nhiều",
        "text": [
          "Đường cong 256 bit cho khoảng <b>128 bit an toàn</b>, ngang RSA với modulus 3072 bit.",
          "Public key đường cong vừa khoảng 32 byte; modulus RSA cần 384. Key nhỏ hơn nghĩa là handshake và chứng chỉ nhỏ hơn."
        ],
        "takeaway": "ECC: an toàn ngang RSA với key chỉ bằng khoảng một phần mười.",
        "subs": {
          "pub": "khoảng 32 byte"
        },
        "metrics": [
          {
            "label": "Key đường cong",
            "value": "32 B"
          },
          {
            "label": "RSA-3072",
            "value": "384 B"
          },
          {
            "label": "An toàn",
            "value": "~128 bit"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bạn biết G và public key P = k·G của ai đó. Vì sao bạn không thể tìm k bằng cách cộng G với chính nó cho tới khi ra P?",
        "options": [
          "Phép cộng điểm là phép toán bí mật",
          "k cỡ 2²⁵⁶, nên bạn cần quá nhiều phép cộng",
          "P được mã hóa bằng AES",
          "Đường cong thay đổi mỗi ngày"
        ],
        "why": "Đường cong và G là công khai. Thứ bảo vệ duy nhất là kích thước: đi từ G tới P từng bước tốn khoảng k bước, và các tấn công khôn hơn vẫn cần cỡ 2¹²⁸."
      },
      {
        "q": "Một cảm biến nhỏ cần khoảng 128 bit an toàn và có ít chỗ cho key. Public key nào nhỏ nhất?",
        "options": [
          "RSA-3072, 384 byte",
          "RSA-2048, 256 byte",
          "Key đường cong 256 bit, khoảng 32 byte"
        ],
        "why": "Đường cong 256 bit cho ~128 bit an toàn trong khoảng 32 byte. RSA-2048 không chỉ lớn hơn mà còn yếu hơn (~112 bit)."
      }
    ]
  },
  "ecdh": {
    "title": "ECDH và X25519",
    "summary": "Hai điện thoại trao đổi các điểm công khai 32 byte và mỗi bên nhân với bí mật của mình: cả hai ra cùng một điểm, còn Eve, đang nghe lén, thì không.",
    "nodes": {
      "alice": {
        "label": "Điện thoại Ana",
        "sub": "bí mật a"
      },
      "bob": {
        "label": "Điện thoại Ben",
        "sub": "bí mật b"
      },
      "eve": {
        "label": "Eve",
        "sub": "thấy G, A và B",
        "tag": "kẻ tấn công"
      },
      "sa": {
        "label": "a·B",
        "sub": "minh họa: 3·(5G) = 15G",
        "tag": "Ana có"
      },
      "sb": {
        "label": "b·A",
        "sub": "minh họa: 5·(3G) = 15G",
        "tag": "Ben có"
      },
      "keys": {
        "label": "Session key",
        "sub": "HKDF(bí mật) → key AES",
        "tag": "KDF"
      }
    },
    "edges": {
      "a-b": "A = a·G",
      "b-a": "B = b·G",
      "a-e": "chép",
      "b-e": "chép"
    },
    "steps": [
      {
        "title": "Mỗi bên chọn một số bí mật",
        "text": [
          "Ana và Ben muốn một key chung, nhưng mọi tin nhắn giữa họ đều đi qua internet mở.",
          "Mỗi người chọn một bí mật ngẫu nhiên (a, b) và tính một điểm công khai: A = a·G, B = b·G. Với <b>X25519</b>, mỗi public key là 32 byte. Minh họa: a = 3, b = 5."
        ],
        "subs": {
          "alice": "bí mật a · minh họa a = 3",
          "bob": "bí mật b · minh họa b = 5"
        },
        "metrics": [
          {
            "label": "Public key",
            "value": "32 B"
          },
          {
            "label": "Bí mật",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Trao đổi điểm công khai",
        "text": [
          "Họ gửi A và B cho nhau. Không có gì bí mật đi trên đường.",
          "TLS 1.3 mang A trong ClientHello và B trong ServerHello dưới dạng <b>key share</b>; Signal làm tương tự với prekey."
        ],
        "flows": [
          "A",
          "B"
        ]
      },
      {
        "title": "Cả hai ra cùng một điểm",
        "text": [
          "Ana nhân điểm của Ben với bí mật của cô: a·B. Ben tính b·A. Cả hai đều bằng a·b·G, <b>bí mật chung</b>.",
          "Minh họa: 3·(5G) = 5·(3G) = 15G. Thứ tự không quan trọng."
        ],
        "takeaway": "a·(b·G) = b·(a·G): cùng bí mật, không bao giờ được gửi.",
        "flows": [
          "×a",
          "×b"
        ]
      },
      {
        "title": "Eve bế tắc",
        "text": [
          "Eve đã chép G, A và B. Để có a·b·G, cô cần a hoặc b, tức là phải giải logarit rời rạc trên đường cong.",
          "Cộng A với B cho (a + b)·G, vô dụng. Khoảng cách đó là <b>bài toán Diffie–Hellman</b>."
        ],
        "flows": [
          "A",
          "B"
        ],
        "callout": "A + B = 8G, không phải 15G. Không a, không b."
      },
      {
        "title": "Cho bí mật đi qua một KDF",
        "text": [
          "Tọa độ trên đường cong không phải các byte ngẫu nhiên phân bố đều, nên nó không bao giờ được dùng trực tiếp làm key.",
          "Mỗi bên cho nó qua một <b>KDF</b> như HKDF, trộn với bản ghi handshake, để ra key AES. Cả hai có key giống hệt nhau."
        ],
        "metrics": [
          {
            "label": "Bí mật chung",
            "value": "32 B"
          },
          {
            "label": "Key",
            "value": "AES-256"
          }
        ],
        "flows": [
          "32 B",
          "32 B"
        ]
      },
      {
        "title": "Vứt a và b đi",
        "text": [
          "Sau handshake, cả hai điện thoại xóa a và b. Phiên sau, số mới.",
          "Kể cả khi một key dài hạn bị lộ về sau, traffic đã ghi lại vẫn khóa kín: <b>forward secrecy</b>."
        ],
        "takeaway": "Bí mật đường cong mới cho mỗi phiên, một điểm chung, thêm KDF bên trên.",
        "subs": {
          "alice": "đã xóa a",
          "bob": "đã xóa b"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "có"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kẻ tấn công ghi lại một handshake X25519 hôm nay và đánh cắp key chứng chỉ của server năm sau. Cô có giải mã được bản ghi không?",
        "options": [
          "Có, key chứng chỉ giải mã được phiên",
          "Không, bí mật của phiên đến từ a và b dùng một lần đã bị xóa",
          "Có, nhưng chỉ khi phiên dùng AES-128"
        ],
        "why": "Với ECDH ephemeral, key chứng chỉ chỉ dùng để ký; session key đến từ a và b, mà chúng không còn tồn tại. Đó là forward secrecy."
      },
      {
        "q": "Vì sao Ana và Ben cho điểm chung qua HKDF thay vì dùng thẳng làm key AES?",
        "options": [
          "Để nó ngắn hơn khi gửi qua mạng",
          "Vì tọa độ đường cong không phải byte ngẫu nhiên đều, và một bí mật nên cho ra nhiều key riêng biệt",
          "Để Eve không thấy được điểm đó"
        ],
        "why": "KDF biến một bí mật có cấu trúc thành các key đều và độc lập (client→server, server→client, v.v.)."
      }
    ]
  },
  "ecies": {
    "title": "ECIES: mã hóa tới một public key",
    "summary": "Bạn mã hóa một file 2 MB cho một đồng nghiệp đang offline: một cặp key dùng một lần, ECDH với public key của họ, một KDF và AES-GCM.",
    "nodes": {
      "bpub": {
        "label": "Key đồng nghiệp",
        "sub": "public B · 32 B",
        "tag": "công khai"
      },
      "eph": {
        "label": "Cặp dùng một lần",
        "sub": "bí mật e · E = e·G",
        "tag": "ephemeral"
      },
      "file": {
        "label": "File của bạn",
        "sub": "report.pdf · 2 MB"
      },
      "ecdh": {
        "label": "ECDH + KDF",
        "sub": "e·B → HKDF"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "mã hóa + tag",
        "tag": "cipher"
      },
      "pkg": {
        "label": "Thứ bạn gửi",
        "sub": "E + ciphertext + tag"
      },
      "bob": {
        "label": "Đồng nghiệp",
        "sub": "bí mật b"
      }
    },
    "edges": {
      "b-x": "B",
      "e-x": "e",
      "x-a": "key AES",
      "f-a": "plaintext",
      "e-p": "E",
      "a-p": "đã niêm",
      "p-b": "gửi"
    },
    "steps": [
      {
        "title": "Mã hóa cho người đang offline",
        "text": [
          "Bạn phải gửi một báo cáo 2 MB cho đồng nghiệp đang ngủ. Bạn chỉ có public key B của họ.",
          "Không có phép \"mã hóa bằng key đường cong\", nên bạn dùng <b>mã hóa lai</b>: đường cong thống nhất key, AES mã hóa dữ liệu."
        ],
        "metrics": [
          {
            "label": "File",
            "value": "2 MB"
          },
          {
            "label": "Key của họ",
            "value": "32 B"
          }
        ]
      },
      {
        "title": "Tạo một cặp key dùng một lần",
        "text": [
          "Bạn tạo một bí mật ngẫu nhiên mới e và điểm của nó E = e·G.",
          "Cặp <b>ephemeral key</b> này chỉ tồn tại cho đúng file này; đồng nghiệp không cần trả lời hay online gì cả."
        ]
      },
      {
        "title": "ECDH với public key của họ",
        "text": [
          "Nhân điểm công khai của họ với bí mật dùng một lần của bạn: e·B. Đó chỉ là ECDH thông thường, có điều một bên đang offline.",
          "HKDF biến điểm chung thành một <b>key AES</b> 256 bit."
        ],
        "flows": [
          "B",
          "e"
        ]
      },
      {
        "title": "AES-GCM mã hóa file",
        "text": [
          "AES-256-GCM mã hóa file 2 MB bằng key đó và thêm một <b>authentication tag</b> 16 byte, sẽ hỏng nếu bất kỳ byte nào bị đổi.",
          "Ciphertext có cùng kích thước với file."
        ],
        "metrics": [
          {
            "label": "Ciphertext",
            "value": "2 MB"
          },
          {
            "label": "Tag",
            "value": "16 B"
          }
        ],
        "flows": [
          "key",
          "2 MB"
        ]
      },
      {
        "title": "Gửi E kèm ciphertext, xóa e",
        "text": [
          "Bạn gửi điểm công khai dùng một lần E, ciphertext và tag, rồi xóa e.",
          "Chi phí thêm rất nhỏ: 32 + 16 = 48 byte. E là công khai, nên nó đi dạng rõ làm <b>header</b>."
        ],
        "subs": {
          "eph": "đã xóa e · đã gửi E"
        },
        "metrics": [
          {
            "label": "Phần thêm",
            "value": "48 B"
          }
        ],
        "flows": [
          "E",
          "ct + tag"
        ]
      },
      {
        "title": "Đồng nghiệp dựng lại cùng key",
        "text": [
          "Đồng nghiệp tính b·E. Vì b·(e·G) = e·(b·G), đó là cùng một điểm, nên HKDF cho cùng key AES.",
          "GCM kiểm tra tag trước; chỉ cần lật một byte là <b>giải mã</b> từ chối."
        ],
        "takeaway": "ECIES = ECDH dùng một lần + KDF + AES-GCM. Chỉ người giữ b mới mở được.",
        "subs": {
          "bob": "b·E → cùng key"
        },
        "flows": [
          "gói"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trong ECIES, người gửi cần có sẵn thứ nào trong số này?",
        "options": [
          "Private key của người nhận",
          "Chỉ public key của người nhận",
          "Một mật khẩu dùng chung với người nhận",
          "Kết nối trực tiếp tới người nhận"
        ],
        "why": "Người gửi tự tạo cặp key dùng một lần và làm ECDH với public key của người nhận. Không có gì bí mật được chia sẻ trước."
      },
      {
        "q": "Một công cụ mã hóa 1.000 file cho cùng một đồng nghiệp nhưng dùng lại một bí mật ephemeral e cho tất cả. Chuyện gì sai?",
        "options": [
          "Không sao, e không bao giờ được gửi",
          "Mọi file có cùng key AES, nên lộ một key là mở được tất cả",
          "Các file to lên"
        ],
        "why": "Cùng e và cùng B cho cùng điểm chung và cùng key AES (và có nguy cơ lặp nonce GCM). Cặp key phải mới cho mỗi tin nhắn."
      }
    ]
  }
});
