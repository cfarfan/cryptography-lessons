// Tiếng Việt: lessons for roadmap step 6. Translated from lessons/step06.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "aes-blocks": {
    "title": "AES mã hóa từng khối 16 byte",
    "summary": "Một báo cáo 1 MB thành 65.536 khối 16 byte; AES biến mỗi khối thành một khối 16 byte khác theo key, qua 10, 12 hoặc 14 vòng.",
    "nodes": {
      "file": {
        "label": "Report.pdf",
        "sub": "1 MB = 1.048.576 byte"
      },
      "p1": {
        "label": "P1",
        "tag": "16 byte"
      },
      "p2": {
        "label": "P2"
      },
      "p3": {
        "label": "P3"
      },
      "pd": {
        "label": "…"
      },
      "pn": {
        "label": "P65.536"
      },
      "key": {
        "label": "Key",
        "sub": "128 bit"
      },
      "aes": {
        "label": "AES",
        "sub": "vào 16 byte, ra 16",
        "tag": "block cipher"
      },
      "rounds": {
        "label": "Một vòng AES",
        "sub": "SubBytes → ShiftRows → MixColumns → AddRoundKey"
      },
      "c1": {
        "label": "C1"
      },
      "c2": {
        "label": "C2"
      },
      "c3": {
        "label": "C3"
      },
      "cd": {
        "label": "…"
      },
      "cn": {
        "label": "C65.536"
      }
    },
    "edges": {},
    "steps": [
      {
        "title": "File 1 MB, cỗ máy 16 byte",
        "text": [
          "Bạn phải mã hóa một báo cáo 1 MB bằng AES. AES không bao giờ thấy file: mỗi lần nó chỉ nhận đúng 16 byte (128 bit).",
          "Mẩu cố định đó là <b>kích thước khối</b>."
        ],
        "metrics": [
          {
            "label": "File",
            "value": "1.048.576 byte"
          },
          {
            "label": "Khối AES",
            "value": "16 byte"
          }
        ]
      },
      {
        "title": "Cắt file thành các khối",
        "text": [
          "Chia file thành các <b>khối</b> 16 byte: 1.048.576 ÷ 16 = 65.536 khối.",
          "File có kích thước không chia hết cho 16 sẽ được thêm padding, hoặc dùng một mode không cần padding."
        ],
        "metrics": [
          {
            "label": "Khối",
            "value": "65.536"
          }
        ],
        "flows": [
          "chia"
        ]
      },
      {
        "title": "Một khối vào, một khối ra",
        "text": [
          "Khối P1 và key đi vào AES; khối C1 đi ra, cũng đúng 16 byte.",
          "Một <b>block cipher</b> là một phép xáo trộn có key trên toàn bộ 2<sup>128</sup> khối có thể: mỗi key chọn một cách xáo trộn đảo ngược được, nên cùng key đó biến C1 trở lại P1."
        ],
        "takeaway": "Vào ra cùng kích thước; chỉ key mới đảo ngược được.",
        "flows": [
          "P1",
          "key",
          "C1"
        ],
        "callout": "C1 = 3f a9 07 c2 … (16 byte)"
      },
      {
        "title": "Bên trong: cùng một vòng, lặp lại",
        "text": [
          "AES xáo trộn một khối qua các <b>vòng</b>: thay byte, dịch hàng, trộn cột, cộng round key. Key dài hơn thì nhiều vòng hơn.",
          "Khối luôn là 16 byte với mọi cỡ key; chỉ key và số vòng thay đổi."
        ],
        "subs": {
          "key": "128, 192 hoặc 256 bit",
          "aes": "AES-128: 10 vòng"
        },
        "metrics": [
          {
            "label": "AES-128",
            "value": "10 vòng"
          },
          {
            "label": "AES-192",
            "value": "12 vòng"
          },
          {
            "label": "AES-256",
            "value": "14 vòng"
          }
        ],
        "flows": [
          "round key"
        ]
      },
      {
        "title": "Giờ làm 65.536 lần",
        "text": [
          "Mọi khối đều đi qua cùng AES với cùng key. Có lệnh AES trong CPU, cả megabyte mất khoảng một mili giây hoặc ít hơn.",
          "Các khối được nối với nhau thế nào là việc của <b>mode of operation</b>: các bài tiếp theo."
        ],
        "takeaway": "AES là cỗ máy 16 byte; mode biến nó thành cipher cho file.",
        "metrics": [
          {
            "label": "Lần gọi AES",
            "value": "65.536"
          },
          {
            "label": "Đầu ra",
            "value": "1.048.576 byte"
          }
        ],
        "flows": [
          "P2",
          "P3",
          "P65.536",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bạn chuyển từ AES-128 sang AES-256. Cái gì thay đổi?",
        "options": [
          "Khối tăng lên 32 byte",
          "Key tăng lên 256 bit và số vòng từ 10 thành 14",
          "Ciphertext dài gấp đôi",
          "Không gì cả: tên gọi chỉ để quảng cáo"
        ],
        "why": "AES luôn dùng khối 16 byte. Con số trong tên là cỡ key, nó cũng quyết định số vòng: 10, 12 hoặc 14."
      },
      {
        "q": "Một tin nhắn 64 KB (65.536 byte) có bao nhiêu khối AES 16 byte?",
        "options": [
          "4.096",
          "65.536",
          "1.024",
          "16"
        ],
        "why": "Chia kích thước cho cỡ khối: 65.536 ÷ 16 = 4.096 khối."
      }
    ]
  },
  "ecb-leaks": {
    "title": "ECB làm lộ mẫu",
    "summary": "Một icon mặt cười nhỏ được mã hóa từng khối ở mode ECB vẫn lộ nụ cười; CTR biến nó thành nhiễu.",
    "nodes": {
      "l00": {
        "label": "00"
      },
      "e00": {
        "label": "c4"
      },
      "t00": {
        "label": "9b"
      },
      "l01": {
        "label": "FF"
      },
      "e01": {
        "label": "7e"
      },
      "t01": {
        "label": "41"
      },
      "l02": {
        "label": "00"
      },
      "e02": {
        "label": "c4"
      },
      "t02": {
        "label": "e7"
      },
      "l03": {
        "label": "FF"
      },
      "e03": {
        "label": "7e"
      },
      "t03": {
        "label": "0d"
      },
      "l04": {
        "label": "00"
      },
      "e04": {
        "label": "c4"
      },
      "t04": {
        "label": "5a"
      },
      "l10": {
        "label": "00"
      },
      "e10": {
        "label": "c4"
      },
      "t10": {
        "label": "c3"
      },
      "l11": {
        "label": "FF"
      },
      "e11": {
        "label": "7e"
      },
      "t11": {
        "label": "28"
      },
      "l12": {
        "label": "00"
      },
      "e12": {
        "label": "c4"
      },
      "t12": {
        "label": "f6"
      },
      "l13": {
        "label": "FF"
      },
      "e13": {
        "label": "7e"
      },
      "t13": {
        "label": "73"
      },
      "l14": {
        "label": "00"
      },
      "e14": {
        "label": "c4"
      },
      "t14": {
        "label": "b0"
      },
      "l20": {
        "label": "00"
      },
      "e20": {
        "label": "c4"
      },
      "t20": {
        "label": "1e"
      },
      "l21": {
        "label": "00"
      },
      "e21": {
        "label": "c4"
      },
      "t21": {
        "label": "8c"
      },
      "l22": {
        "label": "00"
      },
      "e22": {
        "label": "c4"
      },
      "t22": {
        "label": "64"
      },
      "l23": {
        "label": "00"
      },
      "e23": {
        "label": "c4"
      },
      "t23": {
        "label": "d9"
      },
      "l24": {
        "label": "00"
      },
      "e24": {
        "label": "c4"
      },
      "t24": {
        "label": "37"
      },
      "l30": {
        "label": "FF"
      },
      "e30": {
        "label": "7e"
      },
      "t30": {
        "label": "a2"
      },
      "l31": {
        "label": "00"
      },
      "e31": {
        "label": "c4"
      },
      "t31": {
        "label": "5f"
      },
      "l32": {
        "label": "00"
      },
      "e32": {
        "label": "c4"
      },
      "t32": {
        "label": "06"
      },
      "l33": {
        "label": "00"
      },
      "e33": {
        "label": "c4"
      },
      "t33": {
        "label": "eb"
      },
      "l34": {
        "label": "FF"
      },
      "e34": {
        "label": "7e"
      },
      "t34": {
        "label": "91"
      },
      "l40": {
        "label": "00"
      },
      "e40": {
        "label": "c4"
      },
      "t40": {
        "label": "4c"
      },
      "l41": {
        "label": "FF"
      },
      "e41": {
        "label": "7e"
      },
      "t41": {
        "label": "b8"
      },
      "l42": {
        "label": "FF"
      },
      "e42": {
        "label": "7e"
      },
      "t42": {
        "label": "2d"
      },
      "l43": {
        "label": "FF"
      },
      "e43": {
        "label": "7e"
      },
      "t43": {
        "label": "70"
      },
      "l44": {
        "label": "00"
      },
      "e44": {
        "label": "c4"
      },
      "t44": {
        "label": "f3"
      },
      "enc": {
        "label": "AES",
        "sub": "mode ECB"
      }
    },
    "edges": {},
    "groups": {
      "gl": "Plaintext: 25 khối",
      "ge": "Ciphertext ECB",
      "gt": "Ciphertext CTR"
    },
    "steps": [
      {
        "title": "Một icon làm từ các khối",
        "text": [
          "Đây là một icon nhỏ 5×5. Mỗi ô đại diện cho một khối 16 byte: khối nền toàn byte <code>00</code>, khối mực toàn <code>FF</code>.",
          "Vậy ảnh chỉ có hai khối khác nhau. Sự <b>lặp lại</b> đó là bình thường trong file thật."
        ],
        "metrics": [
          {
            "label": "Khối",
            "value": "25"
          },
          {
            "label": "Khối khác nhau",
            "value": "2"
          }
        ]
      },
      {
        "title": "ECB: mỗi khối một mình",
        "text": [
          "Mode đơn giản nhất, <b>ECB</b> (electronic codebook), mã hóa từng khối riêng với cùng một key.",
          "Mọi khối <code>00</code> thành <code>c4…</code> và mọi khối <code>FF</code> thành <code>7e…</code>. Cùng đầu vào, cùng đầu ra, lần nào cũng vậy."
        ],
        "flows": [
          "00…",
          "c4…"
        ]
      },
      {
        "title": "Nụ cười sống sót qua mã hóa",
        "text": [
          "Không ai đọc được <code>7e…</code> nếu không có key. Nhưng ai cũng thấy các khối bằng nhau nằm ở đâu, và đường viền chính là <b>chỗ rò rỉ</b>.",
          "Điều tương tự xảy ra với bản ghi lặp lại trong database hay header cố định trong file."
        ],
        "takeaway": "ECB giấu byte nhưng không giấu khối nào bằng nhau.",
        "metrics": [
          {
            "label": "Khối ciphertext khác nhau",
            "value": "2"
          },
          {
            "label": "Thấy nụ cười",
            "value": "có"
          }
        ]
      },
      {
        "title": "CTR: mỗi vị trí có giá trị riêng",
        "text": [
          "Ở mode <b>CTR</b>, mỗi khối được trộn với một giá trị counter khác nhau trước khi thành ciphertext (CBC thì nối khối trước vào).",
          "16 khối nền giống nhau giờ thành 16 ciphertext chẳng liên quan gì nhau. Nụ cười biến mất."
        ],
        "subs": {
          "enc": "mode CTR"
        },
        "metrics": [
          {
            "label": "Khối ciphertext khác nhau",
            "value": "25"
          },
          {
            "label": "Thấy nụ cười",
            "value": "không"
          }
        ],
        "flows": [
          "00…",
          "1e…"
        ]
      },
      {
        "title": "Quy tắc: không bao giờ dùng ECB",
        "text": [
          "Các thư viện vẫn cung cấp ECB, thường là mặc định khi không chỉ định mode. Hãy chọn một <b>mode có xác thực</b> như AES-GCM, vốn xây trên CTR."
        ],
        "takeaway": "Khối plaintext bằng nhau không được cho ra khối ciphertext bằng nhau.",
        "metrics": [
          {
            "label": "ECB",
            "value": "tránh"
          },
          {
            "label": "GCM",
            "value": "dùng"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một bảng lưu quốc gia của từng khách hàng, mã hóa bằng AES-ECB với một key. Kẻ tấn công có bảng sẽ biết được gì?",
        "options": [
          "Không gì cả: AES an toàn",
          "Khách hàng nào cùng quốc gia, và mỗi quốc gia bao nhiêu người",
          "Key mã hóa",
          "Chỉ số dòng"
        ],
        "why": "ECB ánh xạ khối plaintext bằng nhau thành khối ciphertext bằng nhau, nên các quốc gia giống nhau hiện ra thành ciphertext giống nhau và đếm được."
      },
      {
        "q": "Vì sao mode CTR giấu được nụ cười?",
        "options": [
          "Nó dùng key dài hơn",
          "Nó nén ảnh trước",
          "Mỗi vị trí khối có một counter khác nhau, nên khối bằng nhau được mã hóa khác nhau",
          "Nó bỏ qua các khối nền"
        ],
        "why": "Counter làm mỗi vị trí là duy nhất. Khối plaintext bằng nhau ở các vị trí khác nhau không còn cho ciphertext bằng nhau."
      }
    ]
  },
  "ctr-mode": {
    "title": "Mode CTR: một keystream",
    "summary": "CTR mã hóa một counter để tạo keystream rồi XOR nó với dữ liệu, nên player có thể nhảy tới phút 40 của một bộ phim đã mã hóa mà không động tới 40 phút đầu.",
    "nodes": {
      "ctr": {
        "label": "Khối counter",
        "sub": "nonce ‖ 0"
      },
      "aes": {
        "label": "AES",
        "sub": "cùng key"
      },
      "ks": {
        "label": "Keystream",
        "sub": "khối 0 · 16 byte"
      },
      "pt": {
        "label": "Dữ liệu phim",
        "sub": "khối plaintext 0"
      },
      "xor": {
        "label": "XOR",
        "sub": "từng bit"
      },
      "ct": {
        "label": "Ciphertext",
        "sub": "khối 0"
      },
      "player": {
        "label": "Video player",
        "sub": "nhảy tới 40:00"
      }
    },
    "edges": {
      "pl-c": "tua"
    },
    "steps": [
      {
        "title": "Mã hóa counter, không mã hóa phim",
        "text": [
          "Một dịch vụ streaming lưu một bộ phim 90 phút, 1,35 GB, mã hóa bằng AES. Ở <b>mode CTR</b>, AES không bao giờ thấy bộ phim.",
          "Thay vào đó nó mã hóa một khối counter: một nonce riêng cho bộ phim này, theo sau là số thứ tự khối bắt đầu từ 0."
        ],
        "metrics": [
          {
            "label": "Phim",
            "value": "90 phút · 1,35 GB"
          }
        ],
        "flows": [
          "nonce ‖ 0"
        ]
      },
      {
        "title": "Đầu ra là một keystream",
        "text": [
          "AES biến khối counter thành 16 byte trông ngẫu nhiên. Không ai thiếu key đoán trước được chúng.",
          "Các byte đó là <b>keystream</b>: một one-time pad được tạo theo yêu cầu."
        ],
        "flows": [
          "nonce ‖ 0",
          "keystream"
        ],
        "callout": "7f 0c 9e 31 … (16 byte)"
      },
      {
        "title": "XOR keystream với dữ liệu",
        "text": [
          "Ciphertext = khối phim <b>XOR</b> keystream. XOR lật mỗi bit dữ liệu ở chỗ keystream có bit 1.",
          "Giải mã là cùng phép toán đó: XOR ciphertext với cùng keystream và bộ phim trở lại."
        ],
        "takeaway": "CTR biến block cipher thành stream cipher.",
        "flows": [
          "keystream",
          "byte phim",
          "ciphertext"
        ],
        "callout": "dữ liệu 0110 ⊕ keystream 1100 = 1010"
      },
      {
        "title": "Các khối không chờ nhau",
        "text": [
          "Khối 1 dùng counter 1, khối 2 dùng counter 2, và cứ thế. Không khối nào phụ thuộc khối nào, nên tám core CPU có thể cùng lúc tạo keystream.",
          "CTR chạy <b>song song</b>, và dữ liệu không cần padding."
        ],
        "subs": {
          "ctr": "nonce ‖ 0, 1, 2, …",
          "ks": "khối 0, 1, 2, …"
        },
        "metrics": [
          {
            "label": "Khối của phim",
            "value": "84.375.000"
          },
          {
            "label": "Cần thứ tự",
            "value": "không"
          }
        ],
        "flows": [
          "1, 2, 3…",
          null
        ]
      },
      {
        "title": "Nhảy thẳng tới phút 40",
        "text": [
          "Người xem tua tới 40:00. Với 15 MB mỗi phút, đó là byte 600.000.000, tức khối 37.500.000.",
          "Player đặt counter thành 37.500.000 và giải mã từ đó. 40 phút đầu không hề bị động tới. CTR <b>tua được</b>."
        ],
        "takeaway": "Khối nào cũng tới thẳng được: chỉ cần tính counter của nó. Nonce không bao giờ được lặp lại, như bài sau cho thấy.",
        "subs": {
          "ctr": "nonce ‖ 37.500.000",
          "ks": "khối 37.500.000",
          "pt": "khối mã hóa 37.500.000",
          "xor": "ra phim ở 40:00"
        },
        "metrics": [
          {
            "label": "Khối bỏ qua",
            "value": "37.500.000"
          },
          {
            "label": "Giải mã trước",
            "value": "0 byte"
          }
        ],
        "flows": [
          "40:00",
          "nonce ‖ 37.500.000",
          null,
          null,
          null
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ở mode CTR, thứ gì thực sự đi qua block cipher AES?",
        "options": [
          "Các khối plaintext",
          "Ciphertext của khối trước",
          "Các khối nonce ‖ counter",
          "Chính key"
        ],
        "why": "CTR mã hóa các khối counter để tạo keystream; dữ liệu chỉ gặp đầu ra của AES qua phép XOR."
      },
      {
        "q": "Một file log 1,6 GB mã hóa bằng CTR. Bạn cần byte 800.000.000 đến 800.000.015. Bạn giải mã khối nào?",
        "options": [
          "Khối 50.000.000, trực tiếp",
          "Mọi khối từ 0 đến 50.000.000",
          "Khối 800.000.000",
          "Bạn phải giải mã cả file"
        ],
        "why": "800.000.000 ÷ 16 = 50.000.000. Đặt counter ở đó và tạo một khối keystream; CTR không cần gì trước nó."
      }
    ]
  },
  "nonce-reuse": {
    "title": "Không bao giờ dùng lại nonce",
    "summary": "Một app chat gửi hai tin nhắn với cùng key và nonce; XOR hai ciphertext làm keystream triệt tiêu, và đoán được một tin nhắn là lộ tin còn lại.",
    "nodes": {
      "p1": {
        "label": "Tin nhắn 1",
        "sub": "\"Hello, Ben!\""
      },
      "ks": {
        "label": "Keystream K",
        "sub": "AES-CTR(key, nonce 7)"
      },
      "p2": {
        "label": "Tin nhắn 2",
        "sub": "\"PIN is 4417\""
      },
      "c1": {
        "label": "Ciphertext 1",
        "sub": "C1 = P1 ⊕ K"
      },
      "eve": {
        "label": "Eve",
        "sub": "ghi lại traffic",
        "tag": "kẻ tấn công"
      },
      "c2": {
        "label": "Ciphertext 2",
        "sub": "C2 = P2 ⊕ K"
      },
      "res": {
        "label": "C1 ⊕ C2",
        "sub": "= P1 ⊕ P2 (K triệt tiêu)"
      }
    },
    "edges": {
      "p1-c1": "⊕ K",
      "p2-c2": "⊕ K"
    },
    "steps": [
      {
        "title": "Tin nhắn 1 được gửi đi",
        "text": [
          "Một app chat mã hóa bằng AES-CTR. Tin nhắn 1, \"Hello, Ben!\", được XOR với keystream K tạo từ key và <b>nonce</b> 7.",
          "Nonce là \"number used once\", số chỉ dùng một lần. Ở đây một bug đặt lại nó về 7 sau mỗi lần app khởi động lại."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7"
          }
        ],
        "flows": [
          "K",
          "P1"
        ]
      },
      {
        "title": "App khởi động lại; lại cùng nonce",
        "text": [
          "Tin nhắn 2, \"PIN is 4417\", được mã hóa với cùng key và nonce 7. Đầu vào AES giống nhau, nên <b>cùng keystream</b> K.",
          "Riêng từng ciphertext thì vẫn không đọc được."
        ],
        "metrics": [
          {
            "label": "Nonce",
            "value": "7 (lần nữa)"
          }
        ],
        "flows": [
          "cùng K",
          "P2"
        ]
      },
      {
        "title": "Eve ghi lại cả hai ciphertext",
        "text": [
          "Eve ngồi trên mạng và lưu C1 và C2. Cô không có key, và mỗi cái trông như byte ngẫu nhiên.",
          "Nhưng cô để ý cùng một nonce trong header của cả hai gói tin: <b>dùng lại nonce</b>."
        ],
        "subs": {
          "eve": "có C1, C2, nonce 7 hai lần"
        },
        "flows": [
          "C1",
          "C2"
        ]
      },
      {
        "title": "XOR hai cái, và key biến mất",
        "text": [
          "Eve XOR C1 với C2. Vì K ⊕ K = 0, keystream triệt tiêu hoàn toàn.",
          "Cái còn lại là <b>P1 ⊕ P2</b>: hai plaintext trộn vào nhau, không dính gì tới key."
        ],
        "takeaway": "Dùng lại keystream là xóa lớp mã hóa giữa hai tin nhắn.",
        "flows": [
          "C1 ⊕ C2"
        ],
        "callout": "(P1⊕K) ⊕ (P2⊕K) = P1 ⊕ P2"
      },
      {
        "title": "Đoán một cái là mở được cái kia",
        "text": [
          "Tin nhắn 1 là lời chào chuẩn của app, nên Eve đoán \"Hello, Ben!\". XOR nó vào P1 ⊕ P2 và ra P2: \"PIN is 4417\".",
          "Đây là tấn công <b>known-plaintext</b>; kể cả đoán được một phần cũng làm lộ phần tương ứng."
        ],
        "subs": {
          "res": "⊕ \"Hello, Ben!\" = \"PIN is 4417\""
        },
        "metrics": [
          {
            "label": "Lấy được key",
            "value": "không"
          },
          {
            "label": "Đọc được tin 2",
            "value": "có"
          }
        ]
      },
      {
        "title": "Cách sửa: nonce mới cho mỗi tin nhắn",
        "text": [
          "Dùng một <b>nonce duy nhất</b> cho mỗi tin nhắn dưới một key: một counter lưu lại qua các lần khởi động, hoặc ngẫu nhiên. Nonce của AES-GCM là 96 bit; với nonce ngẫu nhiên, dừng sau 2<sup>32</sup> tin nhắn mỗi key.",
          "XChaCha20, một biến thể của ChaCha20 (bước 7), có nonce 192 bit, nên nonce ngẫu nhiên là an toàn."
        ],
        "takeaway": "Cùng key + cùng nonce = cùng keystream. Đừng bao giờ để cặp đó lặp lại.",
        "subs": {
          "ks": "nonce 7, rồi 8, 9, …",
          "c1": "C1 = P1 ⊕ K7",
          "c2": "C2 = P2 ⊕ K8"
        },
        "metrics": [
          {
            "label": "Nonce GCM",
            "value": "96 bit"
          },
          {
            "label": "Giới hạn nonce ngẫu nhiên",
            "value": "2³² tin/key"
          }
        ],
        "flows": [
          "K7",
          "K8"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Hai file được mã hóa bằng AES-CTR với cùng key và nonce. Bạn biết file A. Bạn biết được gì về file B?",
        "options": [
          "Không gì nếu không có key",
          "Chỉ độ dài của nó",
          "Toàn bộ B, ở mọi chỗ A phủ tới",
          "Chính key"
        ],
        "why": "C_A ⊕ C_B = A ⊕ B. XOR A đã biết vào là bạn có B ở mọi byte mà A có. Key vẫn kín, nhưng không còn cần đến nữa."
      },
      {
        "q": "Cách tạo nonce nào an toàn cho AES-GCM dưới một key?",
        "options": [
          "Một counter lưu trên đĩa để sống sót qua các lần khởi động lại",
          "Thời gian hiện tại tính bằng giây",
          "Luôn là 0, vì key đã bí mật",
          "Độ dài tin nhắn"
        ],
        "why": "Nonce chỉ cần duy nhất trên mỗi key. Một counter bền vững đảm bảo điều đó; timestamp lặp lại trong cùng một giây và hằng số thì lần nào cũng lặp."
      }
    ]
  }
});
