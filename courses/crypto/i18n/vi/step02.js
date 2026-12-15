// Tiếng Việt: lessons for roadmap step 2. Translated from lessons/step02.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hmac": {
    "title": "HMAC: hash có key",
    "summary": "Một nhà cung cấp thanh toán ký mỗi webhook bằng HMAC-SHA256 và một secret dùng chung, nên server của bạn từ chối được các tin nhắn \"đơn đã thanh toán\" giả mạo.",
    "nodes": {
      "prov": {
        "label": "Cổng thanh toán",
        "sub": "gửi webhook"
      },
      "shop": {
        "label": "Server của bạn",
        "sub": "POST /webhook"
      },
      "key": {
        "label": "Webhook secret",
        "sub": "whsec_… chia sẻ một lần",
        "tag": "bí mật"
      },
      "atk": {
        "label": "Kẻ tấn công",
        "sub": "biết URL của bạn",
        "tag": "kẻ tấn công"
      }
    },
    "edges": {
      "p-s": "đơn đã trả",
      "a-s": "webhook giả"
    },
    "steps": [
      {
        "title": "\"Đơn 1042 đã thanh toán\"",
        "text": [
          "Khi khách trả $80, nhà cung cấp gọi server của bạn: một <b>webhook</b> báo đơn 1042 đã thanh toán. Server của bạn liền giao hàng.",
          "Nhưng URL đó là công khai. Làm sao bạn biết tin nhắn đến từ nhà cung cấp?"
        ],
        "metrics": [
          {
            "label": "Đơn",
            "value": "1042"
          },
          {
            "label": "Số tiền",
            "value": "$80"
          }
        ],
        "flows": [
          "1042 đã trả $80"
        ]
      },
      {
        "title": "Hash trần không chứng minh gì",
        "text": [
          "Giả sử header mang SHA-256 của body. Kẻ tấn công viết \"đơn 1043 đã thanh toán\", hash nó, rồi gửi cả hai.",
          "Phép kiểm tra của bạn qua, vì hash <b>không có bí mật</b>: ai cũng tính được nó cho bất kỳ tin nhắn nào."
        ],
        "metrics": [
          {
            "label": "Kiểm tra hash",
            "value": "qua"
          },
          {
            "label": "Hàng đã giao",
            "value": "miễn phí"
          }
        ],
        "flows": [
          "1043 đã trả + sha256"
        ]
      },
      {
        "title": "Trộn thêm một secret chung",
        "text": [
          "Khi bạn cài đặt webhook, nhà cung cấp đưa bạn một secret mà chỉ hai bên biết.",
          "Giờ mỗi webhook mang <b>HMAC</b>-SHA256(secret, body): một tag 32 byte thay đổi hoàn toàn nếu secret hoặc bất kỳ byte nào của body thay đổi."
        ],
        "metrics": [
          {
            "label": "Tag",
            "value": "32 byte"
          }
        ],
        "flows": [
          "secret",
          "secret",
          "body + tag"
        ],
        "callout": "X-Signature: 5d1e…c09a"
      },
      {
        "title": "Tính lại và so sánh",
        "text": [
          "Server của bạn tính HMAC-SHA256 của body nhận được bằng bản secret của chính nó.",
          "Tag giống trong header: body đến từ người giữ secret và không bị sửa. Tag đó là một <b>MAC</b>, mã xác thực tin nhắn."
        ],
        "takeaway": "Tag HMAC = bằng chứng người gửi biết key chung.",
        "subs": {
          "shop": "tag khớp: giao hàng"
        },
        "flows": [
          "1042 đã trả $80"
        ]
      },
      {
        "title": "Bản giả mạo thất bại",
        "text": [
          "Kẻ tấn công lại gửi \"đơn 1043 đã thanh toán\", lần này với một tag bịa ra. Không có secret, xác suất đoán đúng tag 256 bit là khoảng <b>2⁻²⁵⁶</b>.",
          "Hai tag khác nhau, nên server của bạn trả 401 và không giao gì cả."
        ],
        "takeaway": "Hash: ai cũng tạo được. HMAC: chỉ người giữ key mới tạo được.",
        "subs": {
          "shop": "tag lệch: 401"
        },
        "metrics": [
          {
            "label": "Webhook giả",
            "value": "bị từ chối"
          },
          {
            "label": "Webhook thật",
            "value": "được nhận"
          }
        ],
        "flows": [
          "1043 + tag đoán"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một service nội bộ ký tin nhắn bằng HMAC. Một bên thứ ba muốn chứng minh về sau rằng chính service, chứ không phải bên nhận, đã viết một tin nhắn. HMAC có làm được điều đó không?",
        "options": [
          "Có, tag chứng minh service đã viết nó",
          "Không: cả hai bên giữ cùng một key, nên bên nào cũng có thể tạo ra tag",
          "Có, nếu dùng SHA-512 thay cho SHA-256"
        ],
        "why": "MAC chỉ chứng minh nguồn gốc giữa những người giữ key. Chứng minh với người ngoài cần chữ ký số, nơi chỉ người gửi có private key."
      },
      {
        "q": "Giá trị header nào chặn được webhook giả mạo?",
        "options": [
          "SHA-256(body)",
          "HMAC-SHA256(secret, body)",
          "Tên nhà cung cấp trong header \"From\"",
          "Một request ID ngẫu nhiên"
        ],
        "why": "Chỉ một giá trị phụ thuộc vào bí mật mà kẻ tấn công không có mới chứng minh được nguồn gốc. Mọi thứ khác đều chép hoặc tính lại được."
      }
    ]
  },
  "length-extension": {
    "title": "Vì sao không dùng hash(key + message)",
    "summary": "Một API ký \"amount=10\" bằng SHA-256(key ‖ message). Kẻ tấn công chưa từng thấy key vẫn nối thêm \"&admin=true\" và tính ra một tag hợp lệ.",
    "nodes": {
      "cli": {
        "label": "Client",
        "sub": "request đã ký"
      },
      "api": {
        "label": "API server",
        "sub": "tag = sha256(key‖msg)"
      },
      "atk": {
        "label": "Kẻ tấn công",
        "sub": "không có key",
        "tag": "kẻ tấn công"
      },
      "st": {
        "label": "Trạng thái SHA-256",
        "sub": "digest = trạng thái cuối",
        "tag": "bên trong"
      }
    },
    "edges": {
      "c-a": "msg + tag",
      "c-x": "quan sát",
      "x-s": "chạy tiếp",
      "s-a": "giả mạo"
    },
    "steps": [
      {
        "title": "Một MAC tự chế",
        "text": [
          "Một API kiểm tra request bằng tag = SHA-256(key ‖ message), key dán vào phía trước. Trông có vẻ an toàn: không có key thì không ai tính được tag.",
          "Đây là <b>secret-prefix MAC</b>, và nó hỏng."
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "sha256(key ‖ \"amount=10\") = 9b74…"
      },
      {
        "title": "Kẻ tấn công thấy một request đã ký",
        "text": [
          "Kẻ tấn công có được <b>một tin nhắn và tag của nó</b>: từ tài khoản của chính họ, một file log hay một proxy. Key vẫn bí mật.",
          "Chỉ cần vậy, vì cách SHA-256 được xây dựng."
        ],
        "metrics": [
          {
            "label": "Kẻ tấn công biết",
            "value": "msg + tag"
          },
          {
            "label": "Key",
            "value": "không biết"
          }
        ],
        "flows": [
          "amount=10 · 9b74…"
        ],
        "callout": "msg \"amount=10\", tag 9b74…, key ???"
      },
      {
        "title": "Digest là trạng thái của cỗ máy",
        "text": [
          "SHA-256 nuốt đầu vào theo từng khối 64 byte, mang một trạng thái 256 bit từ khối này sang khối kia. Thiết kế này gọi là <b>Merkle–Damgård</b>.",
          "Digest cuối cùng chính là trạng thái đó. Nên tag 9b74… cho kẻ tấn công biết việc hash đã dừng ở đâu."
        ],
        "flows": [
          "nạp 9b74…"
        ]
      },
      {
        "title": "Hash tiếp: một tag giả hợp lệ",
        "text": [
          "Kẻ tấn công chạy tiếp từ trạng thái đó và hash thêm byte: padding của SHA-256, rồi \"&admin=true\". Kết quả là tag đúng cho tin nhắn dài hơn.",
          "<b>Length extension</b> này chỉ cần đoán độ dài của key, và vài lần thử là đủ."
        ],
        "subs": {
          "api": "tag hợp lệ: admin!"
        },
        "metrics": [
          {
            "label": "Cần key",
            "value": "không"
          },
          {
            "label": "Tag giả",
            "value": "được nhận"
          }
        ],
        "flows": [
          "…&admin=true · c41e…"
        ]
      },
      {
        "title": "Đã xảy ra: Flickr, 2009",
        "text": [
          "API của Flickr ký các lời gọi bằng hash MD5 của secret ‖ tham số. Năm 2009, hai nhà nghiên cứu Duong và Rizzo giả mạo được lời gọi đã ký bằng đúng kiểu tấn công này.",
          "MD5, SHA-1, SHA-256 và SHA-512 đều <b>dính lỗi</b> khi dùng theo cách này."
        ],
        "metrics": [
          {
            "label": "API Flickr",
            "value": "2009"
          }
        ],
        "flows": [
          "chạy tiếp",
          "lời gọi giả"
        ]
      },
      {
        "title": "Cách sửa: dùng HMAC",
        "text": [
          "<b>HMAC</b> hash hai lần: hash trong của key và message, rồi hash ngoài với key lần nữa. Tag là digest ngoài, không để lộ gì dùng được về trạng thái bên trong.",
          "Bên trong vẫn là SHA-256, nhưng tấn công nối dài thất bại."
        ],
        "takeaway": "Đừng bao giờ dựng MAC kiểu hash(key ‖ msg). Hãy dùng HMAC.",
        "subs": {
          "api": "HMAC-SHA256: từ chối"
        },
        "metrics": [
          {
            "label": "Tag giả",
            "value": "bị từ chối"
          }
        ],
        "flows": [
          "lời gọi giả"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một đồng đội đề xuất tag = SHA-256(secret + userId) cho cookie đăng nhập. Vấn đề chính là gì?",
        "options": [
          "SHA-256 quá chậm cho cookie",
          "Kẻ tấn công có thể nối dài dữ liệu và tính tag hợp lệ mà không cần secret",
          "Tag quá ngắn",
          "Không sao, miễn secret đủ dài"
        ],
        "why": "Hash kiểu secret-prefix với hash Merkle–Damgård cho phép length extension bất kể secret dài bao nhiêu. HMAC-SHA256 là cách sửa chuẩn."
      }
    ]
  },
  "constant-time-compare": {
    "title": "So sánh tag trong thời gian hằng",
    "summary": "Một server kiểm tra tag HMAC bằng phép so sánh thoát sớm, và thời gian phản hồi cho kẻ tấn công biết bao nhiêu byte đã đúng, từng byte một.",
    "nodes": {
      "atk": {
        "label": "Kẻ tấn công",
        "sub": "gửi tag đoán",
        "tag": "kẻ tấn công"
      },
      "srv": {
        "label": "Kiểm tra tag",
        "sub": "dừng ở chỗ lệch đầu tiên"
      },
      "clk": {
        "label": "Đồng hồ bấm giờ",
        "sub": "lấy trung bình hàng nghìn lần"
      },
      "tag": {
        "label": "Tag đã lấy lại",
        "sub": "?? ?? ?? … (32 byte)"
      }
    },
    "edges": {
      "a-s": "đoán",
      "s-a": "401",
      "a-c": "đo giờ"
    },
    "steps": [
      {
        "title": "Phép \"==\" thông thường dừng sớm",
        "text": [
          "Server kiểm tra tag HMAC của một request giả bằng phép so sánh thường. Nó đi qua 32 byte từ trái sang phải và trả về ngay ở chỗ khác đầu tiên: <b>thoát sớm</b>.",
          "Lần nào đáp án cũng đúng. Nhưng không phải lúc nào cũng cùng thời gian."
        ],
        "flows": [
          "00 00 00…",
          "401"
        ],
        "callout": "byte 1: 00 ≠ a7 → dừng"
      },
      {
        "title": "Thời gian làm lộ nó đã đi bao xa",
        "text": [
          "Nếu byte đầu đúng, vòng lặp chạy thêm một bước. Chênh lệch rất nhỏ, vài nano giây, nhưng lấy trung bình qua hàng nghìn request thì nó lộ ra qua nhiễu mạng.",
          "Thông tin rò rỉ qua thời gian là một <b>timing side channel</b>."
        ],
        "metrics": [
          {
            "label": "Byte 1 sai",
            "value": "nhanh hơn"
          },
          {
            "label": "Byte 1 đúng",
            "value": "chậm hơn chút"
          }
        ],
        "flows": [
          "đoán",
          "401",
          "Δt"
        ]
      },
      {
        "title": "Byte 1: thử cả 256 giá trị",
        "text": [
          "Kẻ tấn công gửi 256 phiên bản của tag, chỉ đổi byte đầu, mỗi bản nhiều lần. Bản chậm nhất, a7, là đúng.",
          "Họ đã biết một byte <b>mà không cần key</b>."
        ],
        "subs": {
          "tag": "a7 ?? ?? … (32 byte)"
        },
        "metrics": [
          {
            "label": "Số lần đoán byte 1",
            "value": "256"
          }
        ],
        "flows": [
          "a5",
          "a6",
          "a7",
          "a7 chậm nhất"
        ]
      },
      {
        "title": "Rồi byte kế, rồi byte kế nữa",
        "text": [
          "Cố định a7, byte 2 được tìm theo cùng cách: 3f. Rồi byte 3, và cứ thế.",
          "Tổng cộng khoảng 32 × 256 = 8.192 lần đoán (nhân với số lần lặp để thắng nhiễu), thay vì 2²⁵⁶. Cuộc tấn công đi <b>từng byte một</b>."
        ],
        "subs": {
          "tag": "a7 3f 9c 02 … (32 byte)"
        },
        "metrics": [
          {
            "label": "Từng byte",
            "value": "≈ 8.192 lần đoán"
          },
          {
            "label": "Đoán mù",
            "value": "2²⁵⁶"
          }
        ],
        "flows": [
          "a7 3f ??",
          "401 (chậm hơn)"
        ]
      },
      {
        "title": "Cách sửa: luôn kiểm tra mọi byte",
        "text": [
          "Một phép <b>so sánh constant-time</b> xem cả 32 byte bất kể chúng khác ở đâu, nên tag sai luôn tốn cùng thời gian.",
          "Hãy dùng hàm của thư viện: hmac.compare_digest trong Python, crypto.timingSafeEqual trong Node.js, MessageDigest.isEqual trong Java."
        ],
        "takeaway": "Xác minh MAC bằng so sánh constant-time, đừng bao giờ dùng ==.",
        "subs": {
          "srv": "kiểm tra cả 32 byte",
          "tag": "?? ?? ?? … (32 byte)"
        },
        "metrics": [
          {
            "label": "Rò rỉ thời gian",
            "value": "không có"
          }
        ],
        "flows": [
          "đoán",
          "401",
          "Δt = 0"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Code Node.js của bạn dùng `if (receivedTag === expectedTag)` để kiểm tra HMAC. Bạn nên đổi gì?",
        "options": [
          "Không gì cả: === là chính xác",
          "Dùng crypto.timingSafeEqual trên hai buffer",
          "Chuyển từ HMAC-SHA256 sang HMAC-SHA512",
          "Thêm độ trễ ngẫu nhiên trước mỗi phản hồi"
        ],
        "why": "=== có thể dừng ở ký tự khác đầu tiên và làm lộ thời gian. So sánh constant-time xóa rò rỉ đó; độ trễ ngẫu nhiên chỉ thêm nhiễu mà việc lấy trung bình sẽ loại bỏ."
      }
    ]
  }
});
