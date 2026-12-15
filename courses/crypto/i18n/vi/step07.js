// Tiếng Việt: lessons for roadmap step 7. Translated from lessons/step07.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "bit-flipping": {
    "title": "Lật bit mà không cần key",
    "summary": "Kẻ tấn công biến một lệnh chuyển $100 đã mã hóa thành $900 bằng cách lật một bit của ciphertext AES-CTR; với AES-GCM, tag bắt được ngay.",
    "nodes": {
      "app": {
        "label": "App ngân hàng",
        "sub": "gửi amount=$100"
      },
      "mal": {
        "label": "Mallory",
        "sub": "trên mạng",
        "tag": "kẻ tấn công"
      },
      "srv": {
        "label": "Server ngân hàng",
        "sub": "giải mã, rồi trả tiền"
      },
      "note": {
        "label": "Byte 8: \"1\" → \"9\"",
        "sub": "0x31 ⊕ 0x39 = 0x08: lật một bit"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "Một lệnh chuyển tiền đã mã hóa",
        "text": [
          "Một app ngân hàng gửi <code>amount=$100</code> mã hóa bằng AES-CTR và không gì thêm. Mallory, trên mạng, không đọc được nó.",
          "Mã hóa cho <b>bảo mật</b>. Nó có chặn được việc sửa đổi không?"
        ],
        "metrics": [
          {
            "label": "Chuyển",
            "value": "$100"
          },
          {
            "label": "Kiểm tra toàn vẹn",
            "value": "không có"
          }
        ],
        "flows": [
          "ciphertext"
        ]
      },
      {
        "title": "Cô biết số tiền nằm ở đâu",
        "text": [
          "Định dạng là công khai: các chữ số bắt đầu ở byte 8. Trong CTR, plaintext = ciphertext ⊕ keystream, nên lật một bit ciphertext là lật đúng bit đó của plaintext.",
          "Một cipher sửa được kiểu này gọi là <b>malleable</b> (dễ uốn)."
        ],
        "callout": "amount=$100 · byte 8 là \"1\""
      },
      {
        "title": "Một phép XOR, không cần key",
        "text": [
          "ASCII \"1\" là 0x31 và \"9\" là 0x39; chúng chỉ khác nhau ở bit 0x08. Mallory XOR byte 8 của ciphertext với 0x08 rồi chuyển tin nhắn đi.",
          "Đây là <b>tấn công lật bit</b>: không key, không giải mã."
        ],
        "flows": [
          "byte 8 ⊕ 0x08"
        ]
      },
      {
        "title": "Server trả $900",
        "text": [
          "Server giải mã và đọc <code>amount=$900</code>. Không có gì bất thường: các byte giải mã gọn gàng.",
          "Không có kiểm tra <b>toàn vẹn</b>, server không phân biệt được tin nhắn bị sửa với tin thật."
        ],
        "takeaway": "Chỉ mã hóa thì che được dữ liệu; nó không bảo vệ dữ liệu khỏi bị sửa.",
        "subs": {
          "srv": "đã trả amount=$900"
        },
        "metrics": [
          {
            "label": "Gửi",
            "value": "$100"
          },
          {
            "label": "Đã trả",
            "value": "$900"
          }
        ],
        "flows": [
          "byte 8 ⊕ 0x08"
        ]
      },
      {
        "title": "AES-GCM: tag bắt được",
        "text": [
          "Với AES-GCM, app thêm một <b>authentication tag</b> 16 byte, tính bằng key trên ciphertext. Bit bị Mallory lật không còn khớp tag, và cô không tạo được tag mới.",
          "Server kiểm tra tag trước và từ chối tin nhắn."
        ],
        "takeaway": "Dùng mã hóa xác thực (AEAD): bất kỳ bit nào bị đổi đều trượt phép kiểm tra tag.",
        "subs": {
          "app": "AES-GCM + tag 16 byte",
          "srv": "tag ✗ → từ chối"
        },
        "metrics": [
          {
            "label": "Đã trả",
            "value": "$0"
          },
          {
            "label": "Tag",
            "value": "128 bit"
          }
        ],
        "flows": [
          "dữ liệu + tag",
          "đã sửa + tag cũ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một app mã hóa JSON chỉ bằng AES-CTR. Kẻ tấn công biết trường \"admin\":false nằm ở offset cố định. Họ làm được gì?",
        "options": [
          "Không gì nếu không có key",
          "Lật bit để đổi nó thành giá trị khác cùng độ dài",
          "Đọc toàn bộ JSON",
          "Khôi phục key từ offset"
        ],
        "why": "CTR dễ uốn: XOR ciphertext với (cũ ⊕ mới) đổi plaintext một cách đoán trước được. Vì thế \"false\" có thể thành \"true \" (cùng độ dài) mà không cần key."
      },
      {
        "q": "Vì sao AES-GCM chặn được việc sửa $100 → $900?",
        "options": [
          "Nó dùng keystream khác",
          "Nó giấu vị trí của số tiền",
          "Bên nhận kiểm tra một tag có key trên ciphertext trước khi dùng",
          "Nó mã hóa hai lần"
        ],
        "why": "Tag phụ thuộc vào mọi bit ciphertext và vào key. Kẻ tấn công không tính được tag hợp lệ cho tin nhắn đã sửa, nên nó bị từ chối."
      }
    ]
  },
  "chacha20-poly1305": {
    "title": "ChaCha20-Poly1305",
    "summary": "Một điện thoại giá rẻ không có phần cứng AES mở kết nối TLS bằng ChaCha20-Poly1305: một stream cipher phần mềm nhanh cộng một MAC dùng một lần, gói thành một AEAD.",
    "nodes": {
      "phone": {
        "label": "Điện thoại rẻ",
        "sub": "không có lệnh AES"
      },
      "cha": {
        "label": "ChaCha20",
        "sub": "20 vòng cộng, xoay, XOR",
        "tag": "stream cipher"
      },
      "poly": {
        "label": "Poly1305",
        "sub": "MAC dùng một lần",
        "tag": "MAC"
      },
      "srv": {
        "label": "Web server",
        "sub": "TLS 1.3"
      }
    },
    "edges": {
      "p-c": "key, nonce, dữ liệu",
      "c-s": "ciphertext",
      "c-p": "key một lần",
      "p-s": "tag 16 byte"
    },
    "steps": [
      {
        "title": "Điện thoại không có phần cứng AES",
        "text": [
          "Hầu hết chip laptop và điện thoại cao cấp có <b>lệnh AES</b>, nên AES-GCM gần như miễn phí. Điện thoại giá rẻ này thì không có.",
          "Chạy bằng phần mềm, AES chậm, và các bản nhanh dùng bảng tra có thể làm lộ bit của key qua thời gian truy cập cache."
        ],
        "metrics": [
          {
            "label": "Phần cứng AES",
            "value": "không"
          },
          {
            "label": "Cần",
            "value": "AEAD nhanh, an toàn"
          }
        ]
      },
      {
        "title": "ChaCha20 tạo keystream",
        "text": [
          "<b>ChaCha20</b> là một stream cipher. Nó trộn key 256 bit, nonce 96 bit và một counter khối qua 20 vòng cộng, xoay và XOR 32 bit.",
          "Kết quả là các khối keystream 64 byte, được XOR với dữ liệu, như trong CTR."
        ],
        "metrics": [
          {
            "label": "Key",
            "value": "256 bit"
          },
          {
            "label": "Nonce",
            "value": "96 bit"
          }
        ]
      },
      {
        "title": "Poly1305 gắn tag cho đúng tin nhắn này",
        "text": [
          "Khối đầu tiên của ChaCha20 (counter 0) không dùng cho dữ liệu; nó thành một key 32 byte mới cho <b>Poly1305</b>.",
          "Poly1305 là MAC dùng một lần: nó biến header và ciphertext thành một tag 16 byte. Key của nó không bao giờ được dùng lại, và chính điều đó làm nó an toàn."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "128 bit"
          }
        ]
      },
      {
        "title": "Một gói: mã hóa xác thực",
        "text": [
          "Server dựng lại key Poly1305, tính lại tag rồi so sánh. Đổi một bit ở bất cứ đâu là bản ghi bị loại trước khi giải mã.",
          "Cipher cộng MAC, ghép theo một thứ tự an toàn cố định, là một <b>AEAD</b>."
        ],
        "takeaway": "ChaCha20-Poly1305 = stream cipher + MAC dùng một lần, đóng gói thành một AEAD.",
        "subs": {
          "srv": "tag ✓ → giải mã"
        }
      },
      {
        "title": "Vì sao điện thoại và VPN thích nó",
        "text": [
          "Cộng, xoay và XOR chạy nhanh và constant-time trên mọi CPU, nên không có bảng tra và không rò rỉ thời gian. Trên chip không có phần cứng AES, nó nhanh hơn hẳn AES-GCM phần mềm.",
          "Nó là chuẩn trong <b>TLS 1.3</b>, WireGuard và SSH. Cùng quy tắc như GCM: không bao giờ lặp nonce dưới một key."
        ],
        "takeaway": "Có phần cứng AES thì AES-GCM; không có thì ChaCha20-Poly1305. Cả hai đều là AEAD.",
        "subs": {
          "phone": "chọn ChaCha20"
        },
        "metrics": [
          {
            "label": "Key / nonce / tag",
            "value": "256 / 96 / 128 bit"
          },
          {
            "label": "Rò rỉ thời gian",
            "value": "không, theo thiết kế"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Poly1305 lấy key cho mỗi tin nhắn từ đâu?",
        "options": [
          "Nó dùng lại trực tiếp key ChaCha20",
          "Từ khối keystream ChaCha20 đầu tiên ứng với nonce đó",
          "Từ chứng chỉ của server",
          "Nó không có key"
        ],
        "why": "Khối 0 của ChaCha20 dưới nonce của tin nhắn cho ra một key dùng một lần mới. Poly1305 chỉ an toàn nếu mỗi key được dùng một lần."
      },
      {
        "q": "Một server hỗ trợ AES-256-GCM và ChaCha20-Poly1305. Một điện thoại cấp thấp không có lệnh AES nên ưu tiên cái nào?",
        "options": [
          "AES-256-GCM: lớn hơn thì an toàn hơn",
          "ChaCha20-Poly1305: nhanh và constant-time bằng phần mềm",
          "Không cái nào: dùng AES-CBC",
          "Cái nào có nonce ngắn hơn"
        ],
        "why": "Cả hai đều là AEAD mạnh. Không có AES phần cứng, ChaCha20-Poly1305 nhanh hơn và tránh rò rỉ qua cache timing, nên các TLS client như vậy ưu tiên nó."
      }
    ]
  },
  "padding-oracle": {
    "title": "Padding oracle",
    "summary": "Một server trả lời \"padding sai\" khác với \"session sai\" cho phép kẻ tấn công giải mã một cookie AES-CBC từng byte một, không cần key.",
    "nodes": {
      "att": {
        "label": "Kẻ tấn công",
        "sub": "đã chép cookie nạn nhân",
        "tag": "kẻ tấn công"
      },
      "srv": {
        "label": "Web server",
        "sub": "session cookie AES-CBC"
      },
      "pad": {
        "label": "Padding PKCS#7",
        "sub": "thiếu 3 byte → 03 03 03"
      },
      "res": {
        "label": "Plaintext cookie",
        "sub": "48 byte, chưa biết gì"
      }
    },
    "edges": {
      "a-r": "từng byte"
    },
    "steps": [
      {
        "title": "Một cookie đã mã hóa",
        "text": [
          "Một trang web giữ session trong cookie: 48 byte mã hóa bằng AES-CBC, cộng một IV (khối khởi đầu ngẫu nhiên của CBC). Kẻ tấn công đã chép cookie của nạn nhân nhưng không đọc được.",
          "Server sẽ giải mã bất kỳ cookie nào gửi tới. Điều đó biến nó thành một <b>dịch vụ giải mã</b> miễn phí, nếu nó nói quá nhiều."
        ],
        "metrics": [
          {
            "label": "Cookie",
            "value": "3 khối · 48 byte"
          },
          {
            "label": "Biết key",
            "value": "không"
          }
        ],
        "flows": [
          "cookie"
        ]
      },
      {
        "title": "CBC cần padding",
        "text": [
          "CBC làm việc trên khối 16 byte đầy đủ, nên khối cuối được lấp bằng <b>padding</b>: thiếu N byte thì thêm N bản sao của byte N.",
          "Sau khi giải mã, server kiểm tra padding đó trước mọi thứ khác."
        ],
        "flows": [
          "khối cuối"
        ],
        "callout": "kết thúc 03 03 03 ✓ · kết thúc 03 07 03 ✗"
      },
      {
        "title": "Hai lỗi khác nhau",
        "text": [
          "Padding hỏng trả về \"padding error\". Padding hợp lệ nhưng bên trong là rác trả về \"invalid session\".",
          "Hai câu trả lời đó làm lộ một sự thật về các byte đã giải mã. Server làm lộ nó là một <b>padding oracle</b>."
        ],
        "takeaway": "Bất kỳ khác biệt quan sát được nào (thông báo, status code, thời gian) đều có thể là oracle.",
        "flows": [
          "cookie đã chỉnh",
          "padding error"
        ],
        "callout": "500 padding error  vs  403 invalid session"
      },
      {
        "title": "Đoán một byte, tối đa 256 lần",
        "text": [
          "Trong CBC, khối ciphertext trước được XOR vào plaintext kế tiếp. Kẻ tấn công đổi byte cuối của nó, thử từ 0 đến 255.",
          "Khi câu trả lời chuyển sang \"invalid session\", byte đó đã giải mã thành <code>01</code>: padding hợp lệ. Một phép XOR là ra <b>byte plaintext thật</b>."
        ],
        "subs": {
          "res": "47 chưa biết · tìm ra 1 byte"
        },
        "metrics": [
          {
            "label": "Request cho byte này",
            "value": "≤ 256"
          }
        ],
        "flows": [
          "đoán 0x00…0xff",
          "invalid session",
          "1 byte"
        ]
      },
      {
        "title": "Lặp lại cho mọi byte",
        "text": [
          "Tiếp theo kẻ tấn công nhắm tới padding <code>02 02</code>, rồi <code>03 03 03</code>, mỗi lần dịch sang trái một byte, từng khối một.",
          "Cả cookie gục trong tối đa 48 × 256 = 12.288 request: vài phút traffic <b>tự động</b>."
        ],
        "subs": {
          "res": "user=ana;role=admin;sid=8f1c…"
        },
        "metrics": [
          {
            "label": "Request tối đa",
            "value": "12.288"
          },
          {
            "label": "Cần key",
            "value": "không"
          }
        ],
        "flows": [
          null,
          null,
          "byte kế"
        ]
      },
      {
        "title": "Cách sửa: kiểm tra tag trước",
        "text": [
          "Với một AEAD như AES-GCM thì không có padding, và tag được kiểm tra trước khi giải mã. Mọi cookie bị chỉnh đều thất bại giống nhau, nên chẳng có gì để học.",
          "Ngoài ra hãy trả về một <b>lỗi thống nhất</b> với cùng thời gian cho mọi thất bại."
        ],
        "takeaway": "Xác thực trước khi giải mã, và lần nào cũng thất bại theo cùng một cách.",
        "subs": {
          "srv": "AES-GCM: kiểm tag trước"
        },
        "metrics": [
          {
            "label": "Số loại lỗi",
            "value": "1"
          },
          {
            "label": "Byte bị lộ",
            "value": "0"
          }
        ],
        "flows": [
          "cookie đã chỉnh",
          "tag ✗ (luôn luôn)"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một server CBC trả HTTP 500 khi padding sai và HTTP 200 với \"please log in\" khi session sai. Đó có phải padding oracle không?",
        "options": [
          "Không: không thông báo nào nhắc tới padding",
          "Có: status code khác nhau, kẻ tấn công chỉ cần vậy",
          "Chỉ khi kẻ tấn công biết key",
          "Không: HTTPS giấu status code"
        ],
        "why": "Oracle là bất kỳ khác biệt quan sát được nào giữa \"padding sai\" và \"padding đúng\". Code, thông báo hay thời gian phản hồi khác nhau đều tính."
      },
      {
        "q": "Tối đa khoảng bao nhiêu request để giải mã một cookie CBC 32 byte qua padding oracle?",
        "options": [
          "32",
          "256",
          "8.192",
          "2¹²⁸"
        ],
        "why": "Tối đa 256 lần đoán mỗi byte: 32 × 256 = 8.192. Đi từng byte biến một cuộc tìm kiếm bất khả thành một cuộc tìm kiếm nhỏ."
      }
    ]
  }
});
