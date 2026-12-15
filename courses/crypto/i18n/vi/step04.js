// Tiếng Việt: lessons for roadmap step 4. Translated from lessons/step04.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "csprng": {
    "title": "Ngẫu nhiên an toàn vs Math.random",
    "summary": "Một trang web tạo token đặt lại mật khẩu bằng Math.random. Kẻ tấn công xin vài token cho tài khoản của mình, khôi phục trạng thái của bộ sinh số và đoán trước token của nạn nhân.",
    "nodes": {
      "atk": {
        "label": "Kẻ tấn công",
        "sub": "cũng có tài khoản",
        "tag": "kẻ tấn công"
      },
      "vic": {
        "label": "Ana",
        "sub": "nhận email đặt lại"
      },
      "app": {
        "label": "Dịch vụ đặt lại",
        "sub": "token = Math.random()"
      },
      "prng": {
        "label": "Trạng thái PRNG",
        "sub": "128 bit, một công thức",
        "tag": "PRNG đa dụng"
      },
      "os": {
        "label": "CSPRNG của OS",
        "sub": "entropy phần cứng",
        "tag": "an toàn"
      },
      "sol": {
        "label": "Bộ giải trạng thái",
        "sub": "biết thuật toán"
      }
    },
    "edges": {
      "p-a": "next()",
      "o-a": "32 byte",
      "a-v": "email token",
      "x-a": "đặt lại",
      "a-x": "token",
      "x-s": "3 token"
    },
    "steps": [
      {
        "title": "Token trông có vẻ ngẫu nhiên",
        "text": [
          "Quên mật khẩu? Trang web gửi email một link đặt lại với token tạo từ Math.random(). Nó trông ngẫu nhiên: k3f9q2xw….",
          "Nhưng Math.random là một <b>PRNG</b>: một công thức cố định biến một trạng thái nhỏ bên trong thành số tiếp theo. Nó được tạo cho game và mô phỏng, không phải cho bí mật."
        ],
        "flows": [
          "next()",
          "k3f9q2xw…"
        ]
      },
      {
        "title": "Kẻ tấn công thu vài token",
        "text": [
          "Kẻ tấn công bấm \"quên mật khẩu\" trên tài khoản của chính họ ba lần và nhận ba token.",
          "Mỗi token là một lát cắt của <b>đầu ra</b> bộ sinh số, và đầu ra phụ thuộc trực tiếp vào trạng thái ẩn."
        ],
        "metrics": [
          {
            "label": "Token đã thấy",
            "value": "3"
          }
        ],
        "flows": [
          "đặt lại cho tôi",
          "next()",
          "token 1, 2, 3"
        ]
      },
      {
        "title": "Giải ra trạng thái ẩn",
        "text": [
          "Thuật toán là công khai (V8 dùng xorshift128+). Một bộ giải tìm ra trạng thái 128 bit duy nhất sinh ra ba token đó. Đây là <b>khôi phục trạng thái</b>.",
          "Từ giờ, kẻ tấn công tính được mọi đầu ra tương lai."
        ],
        "metrics": [
          {
            "label": "Trạng thái ẩn",
            "value": "đã khôi phục"
          }
        ],
        "flows": [
          "3 token",
          "tìm ra trạng thái"
        ]
      },
      {
        "title": "Đoán trước token của Ana",
        "text": [
          "Kẻ tấn công yêu cầu đặt lại tài khoản của Ana. Trang web gửi cho cô đầu ra kế tiếp, thứ kẻ tấn công đã tính sẵn.",
          "Họ mở link đặt lại trước khi Ana đọc email. Đó là <b>chiếm tài khoản</b>."
        ],
        "metrics": [
          {
            "label": "Tài khoản Ana",
            "value": "bị chiếm"
          }
        ],
        "flows": [
          "đặt lại ana",
          "p8d1m0zr…",
          "p8d1m0zr…"
        ],
        "callout": "Token kế tiếp đoán được: p8d1m0zr…"
      },
      {
        "title": "Dùng CSPRNG của OS",
        "text": [
          "Một <b>CSPRNG</b> (PRNG an toàn về mật mã) được hệ điều hành gieo hạt từ nhiễu phần cứng và được thiết kế để đầu ra cũ không tiết lộ gì về đầu ra sau.",
          "Dùng crypto.randomBytes trong Node.js, secrets trong Python, SecureRandom trong Java. Bộ giải bó tay."
        ],
        "takeaway": "Mọi thứ bí mật (key, token, salt, nonce) đều lấy từ CSPRNG của OS.",
        "subs": {
          "app": "token = 32 byte CSPRNG"
        },
        "metrics": [
          {
            "label": "Đoán trước",
            "value": "bất khả thi"
          }
        ],
        "flows": [
          "32 byte",
          "token",
          "không có mẫu"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Đâu là nguồn đúng cho session ID trong Python?",
        "options": [
          "random.randint gieo hạt bằng thời gian hiện tại",
          "secrets.token_urlsafe(32)",
          "uuid1(), chứa timestamp và địa chỉ MAC",
          "hash(username + time)"
        ],
        "why": "Module secrets đọc CSPRNG của OS. Module random, timestamp và uuid1 đều đoán trước được với kẻ tấn công."
      },
      {
        "q": "Gieo hạt cho PRNG kiểu Math.random bằng một seed bí mật 64 bit là giải quyết được vấn đề. Đúng không?",
        "options": [
          "Đúng: seed bí mật làm đầu ra không đoán trước được",
          "Sai: đầu ra của nó vẫn làm lộ trạng thái, và công thức không được thiết kế để giấu nó"
        ],
        "why": "PRNG đa dụng làm lộ trạng thái qua đầu ra bất kể nó được gieo hạt thế nào. CSPRNG được thiết kế để đầu ra không tiết lộ trạng thái."
      }
    ]
  },
  "entropy": {
    "title": "Entropy là đếm số lần đoán",
    "summary": "Mật khẩu 8 chữ thường ngẫu nhiên có khoảng 38 bit entropy, bốn từ ngẫu nhiên từ danh sách 7.776 từ khoảng 52, và một key ngẫu nhiên 128: mỗi bit nhân đôi số lần đoán.",
    "nodes": {
      "pw": {
        "label": "8 chữ thường",
        "sub": "qmzvtrkb"
      },
      "dw": {
        "label": "4 từ ngẫu nhiên",
        "sub": "otter-lamp-ninth-grove"
      },
      "key": {
        "label": "Key 128 bit",
        "sub": "byte ngẫu nhiên"
      },
      "coin": {
        "label": "Một bit",
        "sub": "2 lựa chọn · 10 bit = 1.024"
      },
      "rig": {
        "label": "Máy đoán",
        "sub": "10¹⁰ lần đoán / s",
        "tag": "kẻ tấn công"
      }
    },
    "edges": {
      "r-p": "2³⁸ lần thử",
      "r-d": "2⁵² lần thử",
      "r-k": "2¹²⁸ lần thử"
    },
    "steps": [
      {
        "title": "Một bit là một lần tung đồng xu",
        "text": [
          "Một lần tung đồng xu ngẫu nhiên có hai kết quả khả năng như nhau: một bit. Mười lần tung cho 2¹⁰ = 1.024 kết quả.",
          "<b>Entropy</b> đếm xem một bí mật có thể nhận bao nhiêu giá trị khả năng như nhau, tính bằng bit. Mỗi bit thêm vào nhân đôi số lần đoán kẻ tấn công cần."
        ],
        "metrics": [
          {
            "label": "1 bit",
            "value": "2"
          },
          {
            "label": "10 bit",
            "value": "1.024"
          },
          {
            "label": "20 bit",
            "value": "≈ 1 triệu"
          }
        ]
      },
      {
        "title": "8 chữ thường ngẫu nhiên: 38 bit",
        "text": [
          "Mỗi chữ có 26 lựa chọn, nên 8 chữ cho 26⁸ ≈ 2×10¹¹ mật khẩu. Tức là khoảng 2³⁸: <b>38 bit</b>.",
          "Trước một hash nhanh với 10¹⁰ lần đoán mỗi giây, thử hết mất khoảng 21 giây."
        ],
        "metrics": [
          {
            "label": "Entropy",
            "value": "≈ 38 bit"
          },
          {
            "label": "Thời gian thử hết",
            "value": "≈ 21 s"
          }
        ],
        "flows": [
          "đoán"
        ]
      },
      {
        "title": "4 từ ngẫu nhiên: 52 bit",
        "text": [
          "Gieo xúc xắc để chọn 4 từ từ danh sách 7.776 từ (phương pháp <b>diceware</b>). Mỗi từ thêm log₂ 7.776 ≈ 12,9 bit; bốn từ cho khoảng 52.",
          "Cùng cỗ máy đó: khoảng 4 ngày. Sau một hash chậm như bcrypt thì lâu hơn rất nhiều. Mà lại dễ nhớ."
        ],
        "metrics": [
          {
            "label": "Entropy",
            "value": "≈ 52 bit"
          },
          {
            "label": "Thời gian thử hết",
            "value": "≈ 4 ngày"
          }
        ],
        "flows": [
          "đoán"
        ]
      },
      {
        "title": "Một key ngẫu nhiên 128 bit",
        "text": [
          "Một key gồm 16 byte ngẫu nhiên từ CSPRNG có <b>128 bit</b>: 2¹²⁸ ≈ 3,4×10³⁸ giá trị.",
          "Với 10¹⁰ lần đoán mỗi giây, đó là khoảng 10²¹ năm. Máy cần key; người cần passphrase."
        ],
        "metrics": [
          {
            "label": "Entropy",
            "value": "128 bit"
          },
          {
            "label": "Thời gian thử hết",
            "value": "≈ 10²¹ năm"
          }
        ],
        "flows": [
          "đoán"
        ]
      },
      {
        "title": "Chỉ sự ngẫu nhiên mới tính",
        "text": [
          "Các con số này chỉ đúng nếu bí mật được chọn <b>ngẫu nhiên</b>. \"Sunshine1\" cũng có 9 ký tự, nhưng do người chọn, nên nó nằm gần đầu mọi danh sách đoán.",
          "Entropy đo cách bí mật được chọn, không phải vẻ ngoài của nó."
        ],
        "takeaway": "Entropy = log₂(số lựa chọn khả năng như nhau). Mỗi bit nhân đôi công sức kẻ tấn công.",
        "subs": {
          "pw": "Sunshine1: người chọn"
        },
        "metrics": [
          {
            "label": "+1 bit",
            "value": "gấp 2 lần đoán"
          },
          {
            "label": "+10 bit",
            "value": "≈ gấp 1.000 lần"
          }
        ],
        "flows": [
          "Sunshine1?",
          "đoán",
          "đoán"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một mã PIN có 6 chữ số ngẫu nhiên. Đó là khoảng bao nhiêu bit entropy?",
        "options": [
          "6 bit",
          "Khoảng 20 bit",
          "Khoảng 60 bit",
          "128 bit"
        ],
        "why": "10⁶ = 1.000.000 giá trị, và 2²⁰ ≈ 1.048.576, nên khoảng 20 bit. Nhỏ, nên PIN mới cần giới hạn số lần thử."
      },
      {
        "q": "Một bộ tạo mật khẩu chọn 5 từ ngẫu nhiên từ danh sách 7.776 từ. Đó là khoảng bao nhiêu bit?",
        "options": [
          "Khoảng 39",
          "Khoảng 52",
          "Khoảng 65",
          "Khoảng 128"
        ],
        "why": "Mỗi từ thêm log₂ 7.776 ≈ 12,9 bit, nên 5 từ cho khoảng 65 bit: gấp 7.776 lần số lần đoán so với 4 từ."
      }
    ]
  }
});
