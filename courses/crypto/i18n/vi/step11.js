// Tiếng Việt: lessons for roadmap step 11. Translated from lessons/step11.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "certificates": {
    "title": "Chứng chỉ và chuỗi tin cậy",
    "summary": "Trình duyệt mở bank.example kiểm tra một chuỗi chứng chỉ đã ký lên tới một root mà nó vốn đã tin, và một chứng chỉ giả làm đứt chuỗi.",
    "nodes": {
      "browser": {
        "label": "Trình duyệt",
        "sub": "đang mở bank.example"
      },
      "leaf": {
        "label": "bank.example",
        "sub": "tên + public key",
        "tag": "cert lá"
      },
      "forged": {
        "label": "bank.example",
        "sub": "key kẻ tấn công",
        "tag": "cert giả"
      },
      "inter": {
        "label": "CA cấp phát",
        "sub": "ký cert của site",
        "tag": "trung gian"
      },
      "root": {
        "label": "Root CA",
        "sub": "ký cert trung gian",
        "tag": "cert root"
      },
      "store": {
        "label": "Trust store của OS",
        "sub": "~150 root có sẵn"
      }
    },
    "edges": {
      "l-b": "từ server",
      "l-i": "ký bởi",
      "i-r": "ký bởi",
      "r-s": "có trong?",
      "f-s": "ai cấp?"
    },
    "steps": [
      {
        "title": "Public key này là của ai?",
        "text": [
          "Bạn mở bank.example và server gửi một public key. Trên Wi-Fi quán cà phê, kẻ tấn công có thể gửi key của họ thay vào.",
          "Vì vậy key đến bên trong một <b>chứng chỉ</b>: tên, public key và ngày tháng, được ký bởi một certificate authority (CA)."
        ],
        "flows": [
          "cert"
        ]
      },
      {
        "title": "Kiểm tra chữ ký trên đó",
        "text": [
          "Chứng chỉ ghi ai đã ký nó: một <b>CA trung gian</b>. Server gửi luôn chứng chỉ của CA đó.",
          "Trình duyệt xác minh chữ ký của cert lá bằng public key của CA trung gian. Khớp."
        ],
        "flows": [
          "xác minh"
        ]
      },
      {
        "title": "Leo lên một root bạn vốn đã tin",
        "text": [
          "CA trung gian đến lượt nó được một root CA ký. Trình duyệt xác minh luôn chữ ký đó.",
          "Chứng chỉ của root đã có sẵn trong trust store của OS, được cài cùng hệ thống, không tải từ mạng. Root đó là <b>trust anchor</b> (điểm neo tin cậy)."
        ],
        "metrics": [
          {
            "label": "Chuỗi",
            "value": "3 cert"
          },
          {
            "label": "Root tin cậy",
            "value": "~150"
          }
        ],
        "flows": [
          "xác minh",
          "tìm thấy"
        ]
      },
      {
        "title": "Rồi đến chi tiết",
        "text": [
          "Một <b>chuỗi tin cậy</b> hợp lệ là chưa đủ. Tên phải khớp bank.example, hôm nay phải nằm trong thời hạn hiệu lực, và chứng chỉ không được bị thu hồi.",
          "Tất cả đều qua: trình duyệt dùng public key này cho handshake."
        ],
        "takeaway": "Mỗi chứng chỉ được chứng chỉ bên trên bảo đảm, lên tới một root bạn đã có sẵn.",
        "callout": "tên OK · hiệu lực 90 ngày · chưa bị thu hồi"
      },
      {
        "title": "Chứng chỉ giả thất bại",
        "text": [
          "Kẻ tấn công tạo một chứng chỉ cho bank.example bằng key của họ và ký bằng CA của chính họ.",
          "Bên cấp đó không có trong trust store nào, nên chuỗi không bao giờ tới được một <b>root tin cậy</b>. Trình duyệt dừng lại với cảnh báo toàn trang."
        ],
        "subs": {
          "browser": "kết nối bị chặn"
        },
        "metrics": [
          {
            "label": "Chuỗi tới root",
            "value": "không có"
          }
        ],
        "flows": [
          "cert giả",
          "không thấy"
        ],
        "callout": "Kết nối của bạn không riêng tư"
      }
    ],
    "quiz": [
      {
        "q": "Vì sao chứng chỉ của root CA không thể đơn giản là do server gửi, như CA trung gian?",
        "options": [
          "Nó quá lớn để gửi",
          "Mọi thứ server gửi đều có thể đến từ kẻ tấn công; điểm neo phải có sẵn trên thiết bị của bạn",
          "Root là bí mật",
          "Trình duyệt không hỗ trợ ba chứng chỉ"
        ],
        "why": "Niềm tin phải bắt đầu ở chỗ kẻ tấn công không chạm tới được. Trust store đi kèm OS hoặc trình duyệt, nên chuỗi kết thúc ở một key bạn đã có."
      },
      {
        "q": "Bạn mở bank.example và nhận một chứng chỉ hợp lệ, còn hạn cho shop.example, nối tới một root tin cậy. Trình duyệt làm gì?",
        "options": [
          "Chấp nhận: chuỗi và chữ ký đều hợp lệ",
          "Từ chối: tên trong chứng chỉ phải khớp với trang",
          "Chấp nhận nếu cả hai trang dùng cùng CA",
          "Hỏi root CA trực tuyến để bảo đảm"
        ],
        "why": "Một chứng chỉ thật cho trang khác không chứng minh gì về trang này. Trình duyệt kiểm tra tên cũng như chữ ký, ngày tháng và thu hồi; chỉ cần một cái trượt là kết nối bị ngắt."
      }
    ]
  },
  "tls13-handshake": {
    "title": "Handshake TLS 1.3",
    "summary": "Trình duyệt mở shop.example: key share trong hai tin nhắn đầu, một chứng chỉ và một chữ ký, và request đầu tiên đi sau một vòng khứ hồi.",
    "nodes": {
      "browser": {
        "label": "Trình duyệt",
        "sub": "đang mở shop.example"
      },
      "server": {
        "label": "Web server",
        "sub": "shop.example"
      },
      "keys": {
        "label": "Cùng bí mật",
        "sub": "X25519 → HKDF → key",
        "tag": "cả hai bên"
      },
      "cert": {
        "label": "Chứng chỉ",
        "sub": "shop.example, CA đã ký"
      }
    },
    "edges": {
      "c-s": "ClientHello",
      "s-c": "ServerHello"
    },
    "steps": [
      {
        "title": "ClientHello mang theo key share",
        "text": [
          "Trình duyệt mở shop.example, cách 50 ms. Tin nhắn đầu tiên liệt kê các cipher nó hỗ trợ và đã kèm sẵn một <b>key share</b> X25519: một điểm công khai 32 byte.",
          "Nó đoán server sẽ chọn X25519, nên không cần thêm vòng khứ hồi."
        ],
        "metrics": [
          {
            "label": "Vòng khứ hồi",
            "value": "50 ms"
          }
        ],
        "flows": [
          "hello + share"
        ]
      },
      {
        "title": "ServerHello: giờ cả hai chung một bí mật",
        "text": [
          "Server chọn AES-128-GCM, trả lời bằng key share của nó, và cả hai bên tính ra cùng một bí mật ECDHE.",
          "HKDF biến nó thành <b>handshake key</b>. Mọi thứ sau ServerHello đều được mã hóa."
        ],
        "flows": [
          "share",
          null,
          null
        ]
      },
      {
        "title": "Server chứng minh nó là ai",
        "text": [
          "Trong cùng lượt gửi, server gửi chứng chỉ và <b>CertificateVerify</b>: một chữ ký trên toàn bộ handshake tới lúc đó, tạo bằng private key của chứng chỉ.",
          "Một MAC Finished niêm phong bản ghi handshake."
        ],
        "labels": {
          "s-c": "đã mã hóa"
        },
        "flows": [
          "cert",
          "cert + chữ ký + Finished"
        ]
      },
      {
        "title": "Một vòng khứ hồi, rồi đến request",
        "text": [
          "Trình duyệt kiểm tra chuỗi chứng chỉ và chữ ký, rồi gửi Finished của nó cùng với HTTP request đầu tiên.",
          "Dữ liệu chảy chỉ sau <b>một vòng khứ hồi</b> (TLS 1.2 cần hai)."
        ],
        "takeaway": "Key share đi trong hai tin nhắn đầu, nên handshake chỉ tốn một vòng khứ hồi.",
        "labels": {
          "c-s": "đã mã hóa"
        },
        "metrics": [
          {
            "label": "TLS 1.3",
            "value": "1 RTT · 50 ms"
          },
          {
            "label": "TLS 1.2",
            "value": "2 RTT · 100 ms"
          }
        ],
        "flows": [
          "Finished + GET"
        ]
      },
      {
        "title": "Traffic AEAD, key bị vứt bỏ",
        "text": [
          "Giờ các trang chảy dưới <b>AEAD</b> (AES-GCM hoặc ChaCha20-Poly1305) với traffic key từ cùng bí mật đó.",
          "Các bí mật ECDHE bị xóa sau handshake, nên bản ghi vẫn an toàn kể cả khi key của server bị lộ về sau."
        ],
        "subs": {
          "keys": "bí mật ECDHE đã xóa"
        },
        "metrics": [
          {
            "label": "Forward secrecy",
            "value": "luôn luôn"
          }
        ],
        "flows": [
          "trang",
          "GET"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Vì sao một client TLS 1.3 gửi được HTTP request đầu tiên chỉ sau một vòng khứ hồi?",
        "options": [
          "Nó bỏ qua kiểm tra chứng chỉ",
          "Nó gửi key share trong ClientHello, nên key có ngay khi ServerHello tới",
          "Nó dùng lại private key của server",
          "Nó gửi request không mã hóa"
        ],
        "why": "Trao đổi key đi nhờ trên các tin nhắn hello. Sau một vòng khứ hồi, cả hai bên có key và server đã chứng minh danh tính."
      },
      {
        "q": "CertificateVerify chứng minh điều gì mà riêng chứng chỉ không làm được?",
        "options": [
          "Rằng CA đáng tin",
          "Rằng server đang giữ private key của chứng chỉ, ngay lúc này, cho handshake này",
          "Rằng trang web không độc hại"
        ],
        "why": "Ai cũng chép được một chứng chỉ công khai. Chỉ server thật mới ký được bản ghi của handshake này bằng private key tương ứng."
      }
    ]
  },
  "totp": {
    "title": "Mật khẩu dùng một lần (TOTP)",
    "summary": "Một app authenticator và một server đăng nhập tính ra cùng mã 6 chữ số từ một secret chung và đồng hồ, mà không cần nói chuyện với nhau.",
    "nodes": {
      "phone": {
        "label": "Authenticator",
        "sub": "app trên điện thoại"
      },
      "server": {
        "label": "Server đăng nhập",
        "sub": "có cùng secret"
      },
      "secret": {
        "label": "Secret chung",
        "sub": "20 byte ngẫu nhiên"
      },
      "clock": {
        "label": "Đồng hồ",
        "sub": "T = ⌊unix time / 30⌋"
      }
    },
    "edges": {
      "qr": "mã QR, một lần",
      "p-s": "mã đã gõ",
      "c-p": "T",
      "c-s": "T"
    },
    "steps": [
      {
        "title": "Thiết lập một lần: chia sẻ secret",
        "text": [
          "Khi bạn bật 2FA, server tạo một secret ngẫu nhiên 20 byte và hiển thị nó dưới dạng mã QR. App của bạn quét và lưu lại.",
          "Giờ cả hai bên giữ cùng một <b>secret chung</b>. Đây là lần duy nhất nó đi trên đường."
        ],
        "metrics": [
          {
            "label": "Secret",
            "value": "20 B"
          }
        ],
        "flows": [
          "secret"
        ]
      },
      {
        "title": "Cả hai đọc đồng hồ",
        "text": [
          "Mỗi bên chia thời gian Unix hiện tại cho 30 và bỏ phần dư. Con số đó là <b>bước thời gian</b> T.",
          "Ở 1.765.000.000 s, T = 58.833.333 trên điện thoại cũng như trên server."
        ],
        "flows": [
          "T",
          "T"
        ],
        "callout": "T = 58.833.333 (hiệu lực 30 s)"
      },
      {
        "title": "HMAC, rồi cắt còn 6 chữ số",
        "text": [
          "App tính HMAC-SHA1(secret, T): 20 byte. <b>Dynamic truncation</b> chọn 4 trong số đó dựa vào byte cuối làm offset, biến chúng thành một số, và giữ 6 chữ số cuối.",
          "Kết quả ví dụ: 492 039."
        ],
        "subs": {
          "phone": "hiện 492 039"
        },
        "metrics": [
          {
            "label": "Mã",
            "value": "492 039"
          },
          {
            "label": "Chữ số",
            "value": "6"
          }
        ]
      },
      {
        "title": "Server tự kiểm tra",
        "text": [
          "Bạn gõ 492 039. Server chạy cùng HMAC với bản secret của nó và đồng hồ của nó, và ra cùng mã: đăng nhập OK.",
          "Điện thoại và server chưa từng nói chuyện. Server thường chấp nhận lệch một bước mỗi phía cho <b>độ trôi đồng hồ</b>."
        ],
        "takeaway": "Cùng secret + cùng đồng hồ = cùng mã, không cần tin nhắn nào giữa hai bên.",
        "subs": {
          "server": "tính 492 039 · khớp"
        },
        "flows": [
          "492 039"
        ]
      },
      {
        "title": "30 giây sau, mã hết hạn",
        "text": [
          "T nhảy lên 58.833.334 và app hiện mã mới. Mã cũ không còn khớp, và một server tốt từ chối nhận một mã hai lần.",
          "Mã bị đánh cắp chỉ có giá trị vài giây, không phải vài ngày. Nhưng một trang đăng nhập giả vẫn chuyển tiếp nó ngay lập tức được: TOTP không <b>chống được phishing</b>."
        ],
        "takeaway": "TOTP = HMAC(secret, khung thời gian), cắt còn 6 chữ số.",
        "subs": {
          "phone": "hiện 817 254",
          "server": "mã cũ bị từ chối"
        },
        "metrics": [
          {
            "label": "Tuổi thọ mã",
            "value": "30 s"
          }
        ],
        "flows": [
          "T + 1",
          "mã cũ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Đồng hồ điện thoại của bạn nhanh 4 phút. Mã TOTP của bạn sẽ ra sao?",
        "options": [
          "Không sao, mã chỉ phụ thuộc vào secret",
          "Chúng thất bại: điện thoại đi trước server 8 bước thời gian",
          "Chúng chạy được, nhưng chỉ 5 chữ số"
        ],
        "why": "Bước thời gian là một phần đầu vào của HMAC. Server chịu được khoảng một bước (30 s) độ trôi, không phải tám."
      },
      {
        "q": "Kẻ tấn công chép database của server, gồm cả TOTP secret của mọi người dùng. Họ làm được gì?",
        "options": [
          "Không gì cả: mã đổi mỗi 30 s",
          "Tạo mã hợp lệ cho bất kỳ người dùng nào, bất cứ lúc nào",
          "Chỉ đọc được mã cũ"
        ],
        "why": "Secret cộng đồng hồ là đủ. Khác với hash mật khẩu, TOTP secret phải được lưu ở dạng server dùng được, nên chúng cần được bảo vệ mạnh."
      }
    ]
  }
});
