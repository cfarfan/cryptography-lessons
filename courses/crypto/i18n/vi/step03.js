// Tiếng Việt: lessons for roadmap step 3. Translated from lessons/step03.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "password-storage": {
    "title": "Lưu hash chậm, đừng lưu mật khẩu",
    "summary": "Một database 1 triệu người dùng bị lộ. Lưu dạng plaintext, mọi mật khẩu đều lộ; dạng SHA-256, một GPU thử hàng tỷ lần đoán mỗi giây; dạng bcrypt, việc bẻ khóa chậm như rùa.",
    "nodes": {
      "atk": {
        "label": "Kẻ tấn công",
        "sub": "DB bị lộ · 1 GPU",
        "tag": "kẻ tấn công"
      },
      "plain": {
        "label": "Plaintext",
        "sub": "sunshine1",
        "tag": "lưu dạng"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "4b1a…e07c",
        "tag": "lưu dạng"
      },
      "bc": {
        "label": "bcrypt, cost 12",
        "sub": "$2b$12$…",
        "tag": "lưu dạng"
      }
    },
    "edges": {
      "a-p": "chỉ việc đọc"
    },
    "steps": [
      {
        "title": "1 triệu dòng bị lộ",
        "text": [
          "Bảng người dùng của một cửa hàng bị đánh cắp: 1 triệu email kèm mật khẩu. Thứ nằm trong cột mật khẩu quyết định chuyện này tệ đến đâu.",
          "Lưu dạng <b>plaintext</b> thì chẳng có gì để bẻ. Mọi mật khẩu lộ ngay lập tức, và nhiều cái được dùng lại cho email và tài khoản ngân hàng."
        ],
        "metrics": [
          {
            "label": "Người dùng",
            "value": "1.000.000"
          },
          {
            "label": "Bị lộ",
            "value": "100%"
          }
        ],
        "flows": [
          "1 tr mật khẩu"
        ]
      },
      {
        "title": "Hash nhanh chỉ làm chậm họ chút ít",
        "text": [
          "Lưu dạng SHA-256, cột trông như bị xáo trộn. Nhưng kẻ tấn công có thể hash các mật khẩu hay gặp rồi so sánh.",
          "SHA-256 là <b>hash nhanh</b>: một GPU hiện đại tính khoảng 10 tỷ hash mỗi giây. Một danh sách 1 tỷ mật khẩu phổ biến mất khoảng 0,1 s mỗi người dùng."
        ],
        "metrics": [
          {
            "label": "Tốc độ GPU (ước)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "1 tỷ lần đoán",
            "value": "≈ 0,1 s"
          }
        ],
        "flows": [
          "đoán"
        ]
      },
      {
        "title": "Một hash cố tình chậm",
        "text": [
          "bcrypt được thiết kế để chậm, và <b>cost factor</b> của nó quyết định chậm đến đâu. Ở cost 12, một hash mất khoảng 0,25 s trên CPU server.",
          "Cùng GPU đó giờ chỉ được khoảng một nghìn lần đoán mỗi giây. Mọi con số ở đây đều là ước lượng; chúng phụ thuộc vào phần cứng."
        ],
        "metrics": [
          {
            "label": "SHA-256 (ước)",
            "value": "≈ 10¹⁰ / s"
          },
          {
            "label": "bcrypt 12 (ước)",
            "value": "≈ 10³ / s"
          }
        ],
        "flows": [
          "đoán"
        ]
      },
      {
        "title": "Làm phép tính",
        "text": [
          "Với bcrypt, 1 tỷ lần đoán mất khoảng 11 ngày cho một người dùng. Cho cả 1 triệu người dùng, khoảng 30.000 năm-GPU.",
          "Mật khẩu yếu như 123456 vẫn gục, vì chúng đứng đầu danh sách. Nhưng <b>phần lớn</b> bảng vẫn nằm ngoài tầm với."
        ],
        "subs": {
          "sha": "cả bảng: ≈ 1 ngày",
          "bc": "cả bảng: ≈ 30.000 năm-GPU"
        },
        "metrics": [
          {
            "label": "Mỗi người, bcrypt",
            "value": "≈ 11 ngày"
          },
          {
            "label": "Mọi người dùng",
            "value": "≈ 30.000 năm-GPU"
          }
        ],
        "flows": [
          "đã bẻ",
          "vẫn đang chạy"
        ]
      },
      {
        "title": "Bạn trả một lần, họ trả mỗi lần đoán",
        "text": [
          "Một lần đăng nhập thật tốn cho server của bạn một hash bcrypt: 0,25 s, một lần. Kẻ tấn công trả cái giá đó cho từng lần đoán.",
          "Khi phần cứng nhanh hơn, hãy nâng <b>cost</b>: mỗi +1 nhân đôi công sức."
        ],
        "takeaway": "Lưu mật khẩu bằng hash chậm, chỉnh được, đừng bao giờ plaintext hay hash nhanh.",
        "metrics": [
          {
            "label": "Lần đăng nhập",
            "value": "≈ 0,25 s"
          },
          {
            "label": "Cost 12 → 13",
            "value": "gấp 2 công"
          }
        ],
        "flows": [
          "tức thì",
          "nhanh",
          "chậm"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một nhóm lưu SHA-512(password) và nói \"SHA-512 mạnh hơn SHA-256, nên chúng ta an toàn\". Vấn đề thật là gì?",
        "options": [
          "SHA-512 đảo ngược được",
          "Mọi hash đa dụng đều nhanh, nên đoán vẫn rẻ; hãy dùng bcrypt, scrypt hoặc Argon2id",
          "Digest SHA-512 quá dài để lưu",
          "Không sao: SHA-512 dùng cho mật khẩu được"
        ],
        "why": "Bẻ mật khẩu là đoán, không phải đảo ngược. Hash nhanh cho kẻ tấn công thử hàng tỷ lần đoán mỗi giây; hash mật khẩu chậm làm mỗi lần đoán đắt đỏ."
      },
      {
        "q": "bcrypt ở cost 12 mất 0,25 s. Phần cứng nhanh gấp đôi. Bạn nên làm gì?",
        "options": [
          "Chuyển sang SHA-256",
          "Nâng cost lên 13 để nhân đôi công sức lần nữa",
          "Hạ cost xuống 11 để đăng nhập nhanh"
        ],
        "why": "Cost factor là hàm mũ: +1 nhân đôi công sức, đưa thời gian mỗi hash về lại như cũ."
      }
    ]
  },
  "salt": {
    "title": "Salt vô hiệu hóa bảng tính sẵn",
    "summary": "Ba người dùng đều chọn \"sunshine1\". Không có salt, hash của họ giống hệt nhau và một bảng tính sẵn bẻ ngay; với salt ngẫu nhiên riêng cho mỗi người, mỗi hash là duy nhất.",
    "nodes": {
      "u1": {
        "label": "Ana",
        "sub": "sunshine1"
      },
      "u2": {
        "label": "Ben",
        "sub": "sunshine1"
      },
      "u3": {
        "label": "Chen",
        "sub": "sunshine1"
      },
      "salt": {
        "label": "Salt",
        "sub": "16 byte ngẫu nhiên mỗi người"
      },
      "h": {
        "label": "Hash",
        "sub": "hash(password)",
        "tag": "hash"
      },
      "db": {
        "label": "Bảng người dùng",
        "sub": "a1f9… · a1f9… · a1f9…"
      },
      "rt": {
        "label": "Bảng tra cứu",
        "sub": "hash tính sẵn",
        "tag": "kẻ tấn công"
      }
    },
    "edges": {
      "r-d": "tra cứu"
    },
    "steps": [
      {
        "title": "Cùng mật khẩu, cùng hash",
        "text": [
          "Ana, Ben và Chen đều chọn sunshine1. Trang web lưu hash(password), không thêm gì: một hash <b>không salt</b>.",
          "Hash là tất định, nên cả ba dòng giữ cùng một giá trị."
        ],
        "metrics": [
          {
            "label": "Số hash khác nhau",
            "value": "1 cho 3 người"
          }
        ],
        "flows": [
          "sunshine1",
          "sunshine1",
          "sunshine1",
          "a1f9…"
        ]
      },
      {
        "title": "Dòng giống nhau làm lộ thông tin",
        "text": [
          "Kẻ tấn công có bảng sẽ thấy ba người dùng chung một mật khẩu, và có lẽ là mật khẩu phổ biến.",
          "Bẻ một dòng là bẻ được cả ba. Hash giống nhau biến một lần đoán thành nhiều lần <b>trúng</b>."
        ],
        "metrics": [
          {
            "label": "Số lần đoán cần",
            "value": "1"
          },
          {
            "label": "Tài khoản bị bẻ",
            "value": "3"
          }
        ],
        "callout": "a1f9… xuất hiện 3 lần: bẻ một, thắng ×3"
      },
      {
        "title": "Hash một lần, bẻ mãi mãi",
        "text": [
          "Tệ hơn, kẻ tấn công thậm chí không cần hash. Họ đã tính hash của hàng tỷ mật khẩu phổ biến một lần, từ lâu rồi.",
          "Bẻ khóa giờ chỉ là tra cứu. Bảng tính sẵn, như <b>rainbow table</b>, dùng được với mọi database không salt dùng hash đó."
        ],
        "metrics": [
          {
            "label": "Công mỗi database",
            "value": "≈ 0"
          }
        ],
        "flows": [
          "a1f9… = sunshine1"
        ]
      },
      {
        "title": "Thêm salt ngẫu nhiên cho mỗi người",
        "text": [
          "Khi đăng ký, tạo 16 byte ngẫu nhiên cho mỗi người dùng: một <b>salt</b>. Lưu hash(salt ‖ password) và giữ salt trong cùng dòng; nó không phải bí mật.",
          "Giờ ba hash chẳng có gì chung."
        ],
        "subs": {
          "h": "hash(salt ‖ password)",
          "db": "7c02… · e95b… · 30da…"
        },
        "metrics": [
          {
            "label": "Số hash khác nhau",
            "value": "3 cho 3 người"
          }
        ],
        "flows": [
          "salt",
          "7c02…",
          "e95b…",
          "30da…"
        ]
      },
      {
        "title": "Giờ các bảng vô dụng",
        "text": [
          "Một bảng tính sẵn sẽ phải dựng lại cho mỗi salt có thể: 2¹²⁸ salt. Kẻ tấn công phải <b>làm lại từ đầu</b> cho mỗi người dùng.",
          "Salt không làm một lần đoán chậm hơn, nên hãy kết hợp nó với hash chậm. bcrypt, scrypt và Argon2 tự thêm salt cho bạn."
        ],
        "takeaway": "Một salt ngẫu nhiên riêng cho mỗi người, cộng hash chậm.",
        "metrics": [
          {
            "label": "Bảng tính sẵn",
            "value": "vô dụng"
          },
          {
            "label": "Công sức",
            "value": "× mỗi người"
          }
        ],
        "flows": [
          "không khớp"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một lập trình viên dùng một salt cố định cho mọi người dùng, lưu trong file config. Còn sai ở đâu?",
        "options": [
          "Không sai gì: salt là salt",
          "Người dùng cùng mật khẩu vẫn có cùng hash, và một bảng cho salt đó bẻ được tất cả",
          "Salt phải được giữ bí mật, không để trong config",
          "Salt cố định làm hash chậm hơn"
        ],
        "why": "Salt chỉ có ích nếu nó là duy nhất cho mỗi người dùng. Một salt dùng chung chỉ có nghĩa kẻ tấn công dựng một bảng mới và dùng lại cho cả database."
      },
      {
        "q": "Salt của mỗi người dùng nên được lưu ở đâu?",
        "options": [
          "Trong một kho riêng, bí mật",
          "Cạnh hash, trong cùng dòng",
          "Không ở đâu cả: tạo mới mỗi lần đăng nhập"
        ],
        "why": "Salt không phải bí mật; bạn cần nó để tính lại hash khi đăng nhập. Nhiệm vụ của nó là duy nhất, không phải bị giấu."
      }
    ]
  },
  "memory-hard-kdf": {
    "title": "KDF memory-hard: scrypt và Argon2",
    "summary": "Argon2id với 64 MB và 3 lượt mất khoảng 0,5 s mỗi lần đăng nhập, và một GPU 24 GB chỉ chạy được vài trăm lần đoán cùng lúc thay vì hàng nghìn.",
    "nodes": {
      "login": {
        "label": "Lần đăng nhập",
        "sub": "một người, một lần thử"
      },
      "argon": {
        "label": "Argon2id",
        "sub": "64 MB · 3 lượt",
        "tag": "KDF"
      },
      "mem": {
        "label": "Bộ nhớ",
        "sub": "ghi đầy, rồi đọc lại"
      },
      "gpu": {
        "label": "GPU bẻ khóa",
        "sub": "16.384 core · 24 GB",
        "tag": "kẻ tấn công"
      },
      "slots": {
        "label": "Lần đoán đang chạy",
        "sub": "≈ 16.000 cùng lúc"
      }
    },
    "edges": {
      "g-s": "song song"
    },
    "steps": [
      {
        "title": "GPU thắng nhờ làm hàng nghìn việc cùng lúc",
        "text": [
          "GPU có hàng nghìn core nhỏ. Các hash cần ít bộ nhớ, như SHA-256 hay cả bcrypt (khoảng 4 KB), chạy được trên phần lớn số core đó cùng lúc.",
          "Khả năng <b>song song</b> đó là lợi thế thật sự của kẻ tấn công so với một CPU server của bạn."
        ],
        "metrics": [
          {
            "label": "Core GPU",
            "value": "16.384"
          }
        ],
        "flows": [
          "đoán"
        ]
      },
      {
        "title": "Bắt mỗi lần đoán cần nhiều bộ nhớ",
        "text": [
          "Một hàm <b>memory-hard</b> buộc mỗi lần tính phải ghi đầy một khối RAM lớn và đọc lại theo thứ tự không đoán trước được. scrypt và Argon2 hoạt động như vậy.",
          "Muốn dùng ít bộ nhớ hơn thì phải tính lại rất nhiều, tốn thêm thời gian."
        ],
        "metrics": [
          {
            "label": "Bộ nhớ mỗi lần đoán",
            "value": "64 MB"
          },
          {
            "label": "Lượt",
            "value": "3"
          }
        ],
        "flows": [
          "sunshine1",
          "ghi 64 MB",
          "đọc lại"
        ]
      },
      {
        "title": "Đủ rẻ cho server của bạn",
        "text": [
          "Với 64 MB và 3 lượt, một lần đăng nhập mất khoảng 0,5 s trên server, rồi bộ nhớ được giải phóng. Các <b>tham số</b> này được lưu ngay trong chuỗi hash, nên bạn có thể nâng chúng về sau."
        ],
        "metrics": [
          {
            "label": "Thời gian (ước)",
            "value": "≈ 0,5 s"
          }
        ],
        "flows": [
          "đăng nhập",
          "64 MB"
        ],
        "callout": "$argon2id$v=19$m=65536,t=3,p=4$…"
      },
      {
        "title": "GPU hết bộ nhớ, không phải hết core",
        "text": [
          "Kẻ tấn công cũng phải cấp cho mỗi lần đoán 64 MB. Một GPU 24 GB chứa được 24 GB ÷ 64 MB = 384 lần đoán cùng lúc.",
          "Phần lớn trong 16.384 core ngồi không. Bộ nhớ là <b>nút cổ chai</b>, và bộ nhớ thì đắt để mở rộng, kể cả trên chip chuyên dụng."
        ],
        "subs": {
          "slots": "≈ 384 cùng lúc"
        },
        "metrics": [
          {
            "label": "Trước",
            "value": "≈ 16.000 cùng lúc"
          },
          {
            "label": "Argon2id 64 MB",
            "value": "≈ 384 cùng lúc"
          }
        ],
        "flows": [
          "đoán"
        ]
      },
      {
        "title": "Nên dùng gì",
        "text": [
          "Chọn <b>Argon2id</b> cho hệ thống mới; 64 MB với 3 lượt là một trong các cấu hình được RFC 9106 khuyến nghị. scrypt là lựa chọn thứ hai tốt, rồi đến bcrypt.",
          "PBKDF2 chỉ chậm về thời gian; dùng nó khi một tiêu chuẩn như FIPS yêu cầu, với số vòng lặp cao."
        ],
        "takeaway": "Chỉ chậm thôi chưa đủ trước GPU: hãy bắt mỗi lần đoán cần cả bộ nhớ.",
        "flows": [
          "64 MB",
          "đoán"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bạn cấu hình Argon2id với 256 MB mỗi hash. Một GPU bẻ khóa có 24 GB. Nó chạy được khoảng bao nhiêu lần đoán cùng lúc?",
        "options": [
          "Khoảng 16.000",
          "Khoảng 96",
          "Khoảng 384",
          "Khoảng 24"
        ],
        "why": "24 GB ÷ 256 MB ≈ 96. Mỗi lần đoán cần càng nhiều bộ nhớ thì càng ít lần đoán vừa trên card cùng lúc."
      },
      {
        "q": "Vì sao bcrypt yếu hơn Argon2id trước GPU, kể cả khi thời gian mỗi hash tương đương?",
        "options": [
          "bcrypt không có salt",
          "bcrypt chỉ cần vài KB bộ nhớ, nên nhiều lần đoán chạy song song",
          "bcrypt cho ra hash ngắn hơn"
        ],
        "why": "bcrypt chậm, nhưng nhỏ về bộ nhớ. Argon2id cho bạn chọn chi phí bộ nhớ lớn, giới hạn số lần đoán chạy cùng lúc."
      }
    ]
  }
});
