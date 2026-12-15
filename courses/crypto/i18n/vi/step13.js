// Tiếng Việt: lessons for roadmap step 13. Translated from lessons/step13.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "quantum-threat": {
    "title": "Máy tính lượng tử phá được gì",
    "summary": "Traffic ghi lại năm 2025 có thể bị mở nhiều năm sau: thuật toán Shor phá trao đổi key, còn Grover gần như không làm suy suyển AES-256.",
    "nodes": {
      "conn": {
        "label": "Phiên TLS",
        "sub": "X25519 + AES-256-GCM",
        "tag": "2025"
      },
      "eve": {
        "label": "Kẻ ghi lại",
        "sub": "lưu traffic mã hóa",
        "tag": "kẻ tấn công"
      },
      "qc": {
        "label": "Máy tính lượng tử",
        "sub": "lớn, có sửa lỗi",
        "tag": "tương lai"
      },
      "kx": {
        "label": "Trao đổi X25519",
        "sub": "cả RSA lẫn ECC",
        "tag": "public key"
      },
      "aes": {
        "label": "AES-256",
        "sub": "cipher đối xứng",
        "tag": "đối xứng"
      },
      "plain": {
        "label": "Plaintext",
        "sub": "email, hồ sơ, chat"
      }
    },
    "edges": {
      "c-e": "chép",
      "e-q": "bản ghi",
      "q-k": "Shor",
      "q-a": "Grover",
      "k-p": "session key"
    },
    "steps": [
      {
        "title": "Hôm nay vẫn an toàn",
        "text": [
          "Phiên TLS của một cổng thông tin bệnh viện dùng X25519 để thống nhất key và AES-256-GCM cho dữ liệu.",
          "Phá một trong hai trên máy tính thường mất cỡ 2¹²⁸ bước trở lên: vượt xa mọi kẻ tấn công <b>cổ điển</b>."
        ],
        "metrics": [
          {
            "label": "Tấn công cổ điển",
            "value": "≥ 2¹²⁸ bước"
          }
        ]
      },
      {
        "title": "Thu hoạch bây giờ",
        "text": [
          "Kẻ tấn công không đọc được traffic, nên họ chỉ việc ghi lại. Lưu trữ thì rẻ và kiên nhẫn.",
          "Đây là <b>harvest now, decrypt later</b> (thu bây giờ, giải mã sau): bản ghi từ 2025 chờ một công cụ tốt hơn."
        ],
        "subs": {
          "eve": "ghi lại năm 2025"
        },
        "flows": [
          "ciphertext"
        ]
      },
      {
        "title": "Shor phá trao đổi key",
        "text": [
          "Một máy tính lượng tử lớn chạy <b>thuật toán Shor</b> giải hiệu quả bài toán phân tích thừa số và logarit rời rạc, kể cả trên đường cong elliptic.",
          "RSA, X25519, ECDSA: mọi lược đồ khóa công khai trong khóa học này đều gục. Lần trao đổi key đã ghi lại phải nhả bí mật."
        ],
        "subs": {
          "kx": "bị Shor phá"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "bị phá"
          }
        ],
        "flows": [
          "bản ghi",
          "Shor"
        ]
      },
      {
        "title": "Grover chỉ giảm nửa AES",
        "text": [
          "<b>Thuật toán Grover</b> tăng tốc tìm kiếm brute force, nhưng chỉ theo căn bậc hai. Key 256 bit vẫn cần khoảng 2¹²⁸ bước lượng tử.",
          "AES-256 và SHA-256 vẫn an toàn. AES-128 trên lý thuyết tụt còn 2⁶⁴, một lý do để ưu tiên key 256 bit."
        ],
        "takeaway": "Lượng tử phá toán học khóa công khai; mật mã đối xứng chỉ cần key lớn hơn.",
        "subs": {
          "aes": "vẫn ~2¹²⁸ bước"
        },
        "metrics": [
          {
            "label": "RSA / ECC",
            "value": "bị phá"
          },
          {
            "label": "AES-256",
            "value": "còn ~2¹²⁸"
          }
        ],
        "flows": [
          "Grover"
        ]
      },
      {
        "title": "Giải mã sau",
        "text": [
          "AES mạnh cũng chẳng giúp gì: key AES đến từ lần trao đổi đã bị phá, nên kẻ tấn công chỉ việc suy ra nó và đọc traffic năm 2025.",
          "Dữ liệu phải giữ bí mật 10+ năm đang gặp rủi ro <b>ngay hôm nay</b>, nên trao đổi key phải chuyển sang hậu lượng tử trước tiên."
        ],
        "takeaway": "Traffic đã ghi chỉ an toàn bằng trao đổi key của nó. Hãy sửa trao đổi key trước.",
        "subs": {
          "plain": "traffic 2025, đọc được"
        },
        "flows": [
          "key AES"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một máy tính lượng tử lớn đe dọa thứ nào nhất?",
        "options": [
          "Mã hóa file bằng AES-256",
          "Hash SHA-256",
          "Một lần trao đổi key ECDH đã ghi lại năm ngoái",
          "Một mật khẩu ngẫu nhiên 30 ký tự"
        ],
        "why": "Thuật toán Shor phá thẳng toán học đường cong elliptic và RSA. Grover chỉ lấy căn bậc hai của brute force, nên key đối xứng và hash 256 bit vẫn còn biên an toàn lớn."
      },
      {
        "q": "Máy tính lượng tử đủ lớn để chạy Shor vẫn chưa tồn tại. Vì sao phải chuyển sang trao đổi key hậu lượng tử ngay bây giờ?",
        "options": [
          "Vì AES sẽ bị phá trước",
          "Vì traffic ghi lại hôm nay có thể bị giải mã khi chúng xuất hiện",
          "Vì máy tính cổ điển đã chạy được Shor"
        ],
        "why": "Harvest now, decrypt later: mọi thứ phải giữ bí mật tới sau khi cỗ máy như vậy xuất hiện đều đã bị lộ nếu nó bị ghi lại."
      }
    ]
  },
  "ml-kem": {
    "title": "ML-KEM và trao đổi key lai",
    "summary": "Trình duyệt giờ gửi một share X25519 và một key ML-KEM-768 trong cùng ClientHello, nên kẻ tấn công phải phá được cả hai.",
    "nodes": {
      "browser": {
        "label": "Trình duyệt",
        "sub": "ClientHello"
      },
      "server": {
        "label": "Web server",
        "sub": "ServerHello"
      },
      "kem": {
        "label": "ML-KEM-768",
        "sub": "KEM dựa trên lattice",
        "tag": "FIPS 203"
      },
      "comb": {
        "label": "Kết hợp",
        "sub": "cả hai bí mật → HKDF",
        "tag": "lai"
      }
    },
    "edges": {
      "c-s": "key encaps.",
      "s-c": "ciphertext"
    },
    "steps": [
      {
        "title": "Một chuẩn mới: ML-KEM",
        "text": [
          "Tháng 8 năm 2024, NIST công bố FIPS 203: <b>ML-KEM</b>, một cơ chế trao đổi key xây trên các bài toán lattice mà chưa thuật toán lượng tử nào đã biết giải hiệu quả được.",
          "ML-KEM-768, cỡ trung bình, là bản các trình duyệt dùng."
        ],
        "metrics": [
          {
            "label": "Tiêu chuẩn",
            "value": "FIPS 203"
          },
          {
            "label": "Năm",
            "value": "2024"
          }
        ]
      },
      {
        "title": "KEM hoạt động thế nào",
        "text": [
          "Trình duyệt gửi một encapsulation key. Server chọn một bí mật ngẫu nhiên và khóa nó vào một ciphertext bằng key đó; chỉ trình duyệt mới mở được.",
          "Đây là <b>key encapsulation mechanism</b> (cơ chế đóng gói key): cả hai có chung một bí mật 32 byte."
        ],
        "subs": {
          "browser": "decapsulate → 32 B",
          "server": "encapsulate → 32 B"
        },
        "flows": [
          "key",
          "ciphertext"
        ]
      },
      {
        "title": "Cái giá: kích thước",
        "text": [
          "Một encapsulation key ML-KEM-768 dài 1.184 byte và ciphertext 1.088. X25519 gửi 32 byte mỗi chiều.",
          "Handshake to thêm hơn 2 KB, và ClientHello có thể không còn vừa một gói tin. Tính toán thì nhanh; cái giá là <b>băng thông</b>."
        ],
        "labels": {
          "c-s": "1.184 B",
          "s-c": "1.088 B"
        },
        "metrics": [
          {
            "label": "Key ML-KEM",
            "value": "1.184 B"
          },
          {
            "label": "Ciphertext",
            "value": "1.088 B"
          },
          {
            "label": "X25519",
            "value": "32 B"
          }
        ],
        "flows": [
          "1.184 B",
          "1.088 B"
        ]
      },
      {
        "title": "Lai: gửi cả hai",
        "text": [
          "Trình duyệt dùng <b>X25519MLKEM768</b>: một key share chứa cả key ML-KEM lẫn điểm X25519 (1.216 byte), được trả lời bằng 1.120.",
          "Mỗi bên có hai bí mật và đưa cả hai vào HKDF."
        ],
        "labels": {
          "c-s": "1.216 B",
          "s-c": "1.120 B"
        },
        "flows": [
          "ML-KEM + X25519",
          "ct + X25519",
          null,
          null
        ]
      },
      {
        "title": "Phá cả hai, hoặc chẳng được gì",
        "text": [
          "Máy tính lượng tử phá được X25519 nhưng không phá được ML-KEM. Một lỗ hổng bất ngờ trong ML-KEM còn non trẻ vẫn để X25519 đứng vững.",
          "Session key vẫn an toàn trừ khi <b>cả hai</b> cùng gục. Các trình duyệt lớn bật mặc định tính năng này từ năm 2024."
        ],
        "takeaway": "Trao đổi key lai: toán học mới cho tương lai, toán học đã kiểm chứng làm lưới an toàn.",
        "subs": {
          "comb": "an toàn trừ khi cả hai vỡ"
        },
        "metrics": [
          {
            "label": "Kẻ tấn công lượng tử",
            "value": "bị chặn"
          },
          {
            "label": "Lỗi ML-KEM",
            "value": "được che"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vì sao trình duyệt kết hợp X25519 với ML-KEM thay vì chỉ chuyển sang ML-KEM?",
        "options": [
          "ML-KEM tính quá chậm",
          "Nếu ML-KEM hóa ra có lỗi, X25519 vẫn bảo vệ phiên",
          "X25519 an toàn trước lượng tử",
          "TLS yêu cầu hai lần trao đổi key"
        ],
        "why": "Lai nghĩa là kẻ tấn công phải phá cả hai. X25519 đã được nghiên cứu kỹ trước tấn công cổ điển; ML-KEM lo phần lượng tử."
      },
      {
        "q": "Key share lai của client lớn hơn X25519 thuần khoảng bao nhiêu?",
        "options": [
          "Khoảng 2×",
          "Khoảng 10×",
          "Khoảng 38×",
          "Bằng nhau"
        ],
        "why": "Riêng encapsulation key ML-KEM-768 đã là 1.184 byte; cộng điểm X25519 32 byte thì share là 1.216 byte: gấp 38 lần 32 byte của X25519 thuần."
      }
    ]
  }
});
