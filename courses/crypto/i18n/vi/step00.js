// Tiếng Việt: lessons for roadmap step 0. Translated from lessons/step00.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "crypto-promises": {
    "title": "Ổ khóa, vân tay, con dấu",
    "summary": "Ana gửi email cho Ben một hóa đơn $500 qua Wi-Fi quán cà phê. Eve đọc nó, Mallory sửa nó, và mỗi công cụ mật mã chặn một kiểu tấn công khác nhau.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "hóa đơn: $500"
      },
      "wifi": {
        "label": "Wi-Fi quán",
        "sub": "ai ở gần cũng thấy",
        "tag": "mạng"
      },
      "ben": {
        "label": "Ben",
        "sub": "trả hóa đơn"
      },
      "eve": {
        "label": "Eve",
        "sub": "đọc traffic",
        "tag": "kẻ tấn công"
      },
      "mal": {
        "label": "Mallory",
        "sub": "sửa traffic",
        "tag": "kẻ tấn công"
      },
      "tools": {
        "label": "Hộp đồ nghề",
        "sub": "(trống)"
      }
    },
    "edges": {
      "a-w": "hóa đơn",
      "w-b": "hóa đơn",
      "w-e": "bản sao",
      "m-w": "sửa"
    },
    "steps": [
      {
        "title": "Một hóa đơn đi qua mạng mở",
        "text": [
          "Ana gửi Ben một hóa đơn: trả $500 vào tài khoản ngân hàng của cô. Nó đi qua Wi-Fi quán cà phê, nơi ai ở gần cũng có thể xem hoặc sửa các gói tin.",
          "Mật mã đưa ra vài <b>lời hứa</b> riêng biệt. Hãy xem mỗi lời hứa chặn kiểu tấn công nào."
        ],
        "metrics": [
          {
            "label": "Hóa đơn",
            "value": "$500"
          }
        ],
        "flows": [
          "$500",
          "$500"
        ]
      },
      {
        "title": "Eve đọc được mọi thứ",
        "text": [
          "Eve chỉ nghe lén. Cô chép lại hóa đơn và giờ biết tài khoản ngân hàng của Ana và khách hàng của cô là ai.",
          "Lời hứa bị phá là <b>bảo mật</b>: chỉ Ana và Ben mới được đọc nó."
        ],
        "metrics": [
          {
            "label": "Bảo mật",
            "value": "bị phá"
          }
        ],
        "flows": [
          "$500",
          "bản sao"
        ],
        "callout": "Trả $500 vào IBAN DE89 3704…"
      },
      {
        "title": "Mallory đổi số tiền",
        "text": [
          "Mallory còn tệ hơn: cô đứng ở giữa và sửa $500 thành $5.000, kèm số tài khoản của chính cô.",
          "Ben không thể nhận ra. Lời hứa bị phá là <b>toàn vẹn</b>: tin nhắn đến đúng y như lúc gửi."
        ],
        "metrics": [
          {
            "label": "Toàn vẹn",
            "value": "bị phá"
          },
          {
            "label": "Ben trả",
            "value": "$5.000"
          }
        ],
        "flows": [
          "$500",
          "sửa",
          "$5.000"
        ]
      },
      {
        "title": "Ổ khóa: mã hóa",
        "text": [
          "Ana và Ben dùng chung một key bí mật. Ana xáo trộn hóa đơn bằng nó: <b>mã hóa</b>. Giờ Eve chỉ chép được nhiễu.",
          "Cẩn thận: ổ khóa che nội dung, nhưng tự nó không chứng minh được không ai can thiệp."
        ],
        "subs": {
          "ana": "mã hóa bằng key",
          "eve": "chỉ thấy nhiễu",
          "tools": "khóa: bí mật"
        },
        "metrics": [
          {
            "label": "Bảo mật",
            "value": "giữ được"
          }
        ],
        "flows": [
          "9f3a…",
          "9f3a…"
        ],
        "callout": "9f3a 1c77 e0b2 … (nhiễu)"
      },
      {
        "title": "Dấu vân tay: hash",
        "text": [
          "Ana đính kèm <b>hash</b> của hóa đơn, một dấu vân tay ngắn. Mọi thay đổi trên hóa đơn đều làm nó đổi theo.",
          "Nhưng ai cũng tính được hash. Mallory sửa số tiền, tính một dấu vân tay mới, và phép kiểm tra của Ben vẫn qua."
        ],
        "subs": {
          "tools": "khóa: bí mật · hash: thay đổi"
        },
        "metrics": [
          {
            "label": "Thay đổi vô tình",
            "value": "bắt được"
          },
          {
            "label": "Mallory",
            "value": "không bị chặn"
          }
        ],
        "flows": [
          "$5.000 + hash mới",
          "kiểm tra qua"
        ]
      },
      {
        "title": "Con dấu: MAC hoặc chữ ký",
        "text": [
          "Con dấu là dấu vân tay mà chỉ người giữ key mới tạo được. <b>MAC</b> trộn key chung vào tag; chữ ký số dùng private key của Ana.",
          "Mallory không tính lại được con dấu cho $5.000, nên Ben từ chối bản sửa."
        ],
        "takeaway": "Chỉ con dấu có key mới chặn được kẻ tấn công biết sửa và tính lại.",
        "subs": {
          "ben": "từ chối dấu sai",
          "mal": "bản sửa bị từ chối",
          "tools": "khóa: bí mật · hash: thay đổi · dấu: người gửi"
        },
        "metrics": [
          {
            "label": "Toàn vẹn",
            "value": "giữ được"
          },
          {
            "label": "Xác thực",
            "value": "giữ được"
          }
        ],
        "flows": [
          "$5.000, dấu cũ",
          "dấu sai"
        ]
      },
      {
        "title": "Mỗi công cụ giữ một lời hứa",
        "text": [
          "Hệ thống thật như HTTPS kết hợp cả ba: mã hóa để giữ bí mật, đóng dấu để đảm bảo toàn vẹn và nguồn gốc.",
          "Khi chọn công cụ, trước hết hãy hỏi bạn cần <b>lời hứa nào</b>. Phần lớn lỗi mật mã đến từ việc dùng ổ khóa ở chỗ cần con dấu, hoặc ngược lại."
        ],
        "takeaway": "Ổ khóa che giấu, vân tay phát hiện thay đổi, con dấu chứng minh ai gửi.",
        "subs": {
          "ben": "trả $500"
        },
        "metrics": [
          {
            "label": "Bí mật",
            "value": "ổ khóa"
          },
          {
            "label": "Toàn vẹn",
            "value": "con dấu"
          },
          {
            "label": "Nguồn gốc",
            "value": "con dấu"
          }
        ],
        "flows": [
          "đã khóa + đóng dấu",
          "$500"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một công ty mã hóa bản sao lưu nhưng không thêm MAC hay chữ ký. Kiểu tấn công nào KHÔNG bị ngăn chặn?",
        "options": [
          "Ai đó đọc các file sao lưu",
          "Ai đó lặng lẽ sửa các file sao lưu",
          "Ai đó đoán nội dung file từ ciphertext"
        ],
        "why": "Mã hóa cho tính bí mật. Phát hiện thay đổi cần bảo vệ toàn vẹn: MAC, chữ ký, hoặc cipher có xác thực."
      },
      {
        "q": "Một trang tải về ghi hash SHA-256 cạnh file, cả hai đều được phục vụ từ cùng một server đã bị hack. Hash chứng minh được gì?",
        "options": [
          "Rằng file là bản gốc",
          "Không có gì hữu ích: kẻ tấn công thay được cả hai",
          "Rằng server là thật"
        ],
        "why": "Hash không có key, nên ai sửa được file cũng công bố được hash khớp. Chứng minh nguồn gốc cần con dấu: MAC hoặc chữ ký."
      }
    ]
  },
  "kerckhoffs": {
    "title": "Key bí mật, thiết kế công khai",
    "summary": "Kẻ tấn công có toàn bộ đặc tả AES và ciphertext; chỉ thiếu key 128 bit, và thử mọi key sẽ mất khoảng 10¹⁹ năm.",
    "nodes": {
      "design": {
        "label": "Thiết kế AES",
        "sub": "công bố, đã kiểm duyệt",
        "tag": "công khai"
      },
      "key": {
        "label": "Key bí mật",
        "sub": "128 bit ngẫu nhiên",
        "tag": "bí mật"
      },
      "enc": {
        "label": "Mã hóa",
        "sub": "AES-128",
        "tag": "cipher"
      },
      "ct": {
        "label": "Ciphertext",
        "sub": "gửi công khai"
      },
      "atk": {
        "label": "Kẻ tấn công",
        "sub": "biết AES, không biết key",
        "tag": "kẻ tấn công"
      },
      "rig": {
        "label": "Máy bẻ khóa",
        "sub": "10¹² key / giây",
        "tag": "kẻ tấn công"
      }
    },
    "edges": {
      "d-e": "thuật toán",
      "k-e": "key",
      "e-c": "ciphertext",
      "d-a": "đọc đặc tả",
      "r-c": "thử một key"
    },
    "steps": [
      {
        "title": "Hai đầu vào: thiết kế và key",
        "text": [
          "Một cipher như AES có hai phần: thuật toán, là công khai, và một key, chỉ bạn biết.",
          "<b>Nguyên lý Kerckhoffs</b>: một hệ thống phải an toàn ngay cả khi mọi thứ trừ key đều công khai."
        ],
        "metrics": [
          {
            "label": "Công khai",
            "value": "thuật toán"
          },
          {
            "label": "Bí mật",
            "value": "chỉ key"
          }
        ],
        "flows": [
          "AES",
          "key",
          "9f3a…"
        ]
      },
      {
        "title": "Giả sử kẻ tấn công biết thiết kế",
        "text": [
          "Kẻ tấn công đọc đặc tả AES, tải code mã nguồn mở và bắt được ciphertext. Không sao cả.",
          "Còn giấu thuật toán, tức <b>security through obscurity</b>, sẽ thất bại khi có người dịch ngược nó, và một thiết kế bí mật không bao giờ được cộng đồng kiểm duyệt."
        ],
        "flows": [
          "đặc tả"
        ],
        "callout": "Tôi có đặc tả, code và ciphertext. Không có key."
      },
      {
        "title": "Chỉ còn một cách: đoán key",
        "text": [
          "Nếu AES không có lỗ hổng, cách tấn công duy nhất là <b>brute force</b>: thử từng key đến khi ciphertext giải mã ra thứ có nghĩa.",
          "Cỗ máy này thử một nghìn tỷ (10¹²) key mỗi giây."
        ],
        "metrics": [
          {
            "label": "Số key có thể",
            "value": "2¹²⁸ ≈ 3,4×10³⁸"
          },
          {
            "label": "Tốc độ",
            "value": "10¹² / s"
          }
        ],
        "flows": [
          "key #1",
          "key #2",
          "key #3"
        ]
      },
      {
        "title": "10¹⁹ năm",
        "text": [
          "3,4×10³⁸ key với tốc độ 10¹² mỗi giây là khoảng 3,4×10²⁶ giây: cỡ <b>10¹⁹ năm</b> để thử hết.",
          "Vũ trụ mới khoảng 1,4×10¹⁰ năm tuổi. Một tỷ cỗ máy như vậy vẫn cần mười tỷ năm."
        ],
        "takeaway": "Key 128 bit không thể brute force. Kẻ tấn công sẽ tìm điểm yếu khác.",
        "metrics": [
          {
            "label": "Thời gian thử hết",
            "value": "≈ 10¹⁹ năm"
          },
          {
            "label": "Tuổi vũ trụ",
            "value": "1,4×10¹⁰ năm"
          }
        ],
        "flows": [
          "vẫn đang đoán"
        ]
      },
      {
        "title": "Key 40 bit gục trong một giây",
        "text": [
          "Vào thập niên 1990, luật xuất khẩu của Mỹ giới hạn một số sản phẩm ở key 40 bit, gọi là mật mã <b>export-grade</b>.",
          "2⁴⁰ là khoảng 1,1×10¹² key: cùng cỗ máy này thử hết trong khoảng một giây."
        ],
        "subs": {
          "key": "40 bit (export grade)"
        },
        "metrics": [
          {
            "label": "Số key có thể",
            "value": "2⁴⁰ ≈ 1,1×10¹²"
          },
          {
            "label": "Thời gian thử hết",
            "value": "≈ 1 giây"
          }
        ],
        "flows": [
          "tìm ra rồi"
        ]
      },
      {
        "title": "Mỗi bit nhân đôi công sức",
        "text": [
          "Từ 40 lên 128 bit không làm cuộc tấn công khó hơn 3 lần: nó khó hơn 2⁸⁸ lần, vì mỗi bit thêm vào <b>nhân đôi</b> số key.",
          "Vậy hãy giữ thiết kế công khai, key bí mật, và key dài."
        ],
        "takeaway": "Thuật toán công khai, key bí mật, key dài.",
        "subs": {
          "key": "128 bit ngẫu nhiên"
        },
        "metrics": [
          {
            "label": "40 → 128 bit",
            "value": "gấp 2⁸⁸ công sức"
          }
        ],
        "flows": [
          "key 128 bit",
          "9f3a…"
        ]
      }
    ],
    "quiz": [
      {
        "q": "DES dùng key 56 bit. Với 10¹² key mỗi giây, thử hết tất cả mất khoảng bao lâu?",
        "options": [
          "Khoảng 20 giờ",
          "Khoảng 2.000 năm",
          "Khoảng 10¹⁹ năm",
          "Khoảng một giây"
        ],
        "why": "2⁵⁶ ≈ 7,2×10¹⁶ key ÷ 10¹² mỗi giây ≈ 72.000 giây, khoảng 20 giờ. Đó là lý do DES bị loại bỏ."
      },
      {
        "q": "Một nhà cung cấp nói: \"Cipher của chúng tôi độc quyền và bí mật, nên an toàn hơn AES.\" Câu trả lời tốt nhất là gì?",
        "options": [
          "Đồng ý: kẻ tấn công không tấn công được thứ họ không thấy",
          "Thiết kế bí mật sớm muộn cũng lộ và chưa từng được kiểm duyệt công khai; chỉ key mới nên bí mật",
          "Chỉ khi key của nó dài hơn 128 bit"
        ],
        "why": "Nguyên lý Kerckhoffs: giả định kẻ tấn công biết thuật toán. Các cipher công khai, được nghiên cứu kỹ được tin cậy chính vì nhiều chuyên gia đã thử phá mà thất bại."
      }
    ]
  }
});
