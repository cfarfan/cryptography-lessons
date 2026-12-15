// Tiếng Việt: roadmap step titles, phases and intros. Translated from roadmap.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.roadmap, {
  "steps": {
    "step-0": {
      "title": "Bắt đầu",
      "phase": "Bắt đầu",
      "intro": [
        "Mật mã cho bạn vài lời hứa khác nhau, và mỗi công cụ chỉ giữ được một số trong đó. Nhầm lẫn chúng là lỗi phổ biến nhất.",
        "• **Bảo mật**: chỉ đúng người mới đọc được (mã hóa).",
        "• **Toàn vẹn**: không ai sửa nó trên đường đi (hash, MAC).",
        "• **Xác thực**: nó thật sự đến từ người nó tự nhận (MAC, chữ ký).",
        "• Thuật toán là công khai; chỉ **key** là bí mật (nguyên lý Kerckhoffs)."
      ]
    },
    "step-1": {
      "title": "Hash",
      "phase": "Toàn vẹn",
      "intro": [
        "Một **hash mật mã** biến mọi đầu vào thành một dấu vân tay ngắn, kích thước cố định. Tính nhanh, nhưng trên thực tế không thể đảo ngược hay tạo va chạm.",
        "• Cùng đầu vào, cùng digest; đổi một bit thì khoảng một nửa đầu ra đổi theo.",
        "• Độ an toàn trước va chạm chỉ bằng nửa kích thước đầu ra (giới hạn ngày sinh).",
        "• MD5 và SHA-1 đã bị phá về va chạm; hãy dùng SHA-256, SHA-3 hoặc BLAKE2."
      ]
    },
    "step-2": {
      "title": "MAC",
      "phase": "Toàn vẹn",
      "intro": [
        "Hash không chứng minh được ai gửi tin nhắn: ai cũng tính lại được. **MAC** trộn thêm một key bí mật, nên chỉ người giữ key mới tạo được tag hợp lệ.",
        "• Dùng HMAC (hoặc tag có sẵn của cipher), đừng bao giờ tự chế hash(key + message).",
        "• Kiểm tra tag bằng phép so sánh constant-time.",
        "• MAC chứng minh toàn vẹn và nguồn gốc giữa các bên dùng chung một key."
      ]
    },
    "step-3": {
      "title": "Mật khẩu",
      "phase": "Toàn vẹn",
      "intro": [
        "Mật khẩu là bí mật có entropy thấp mà người ta dùng lại. Khi database bị lộ, cách bạn lưu chúng quyết định kẻ tấn công lấy lại hàng triệu hay gần như không cái nào.",
        "• Đừng bao giờ lưu mật khẩu hay hash nhanh của chúng.",
        "• Thêm một **salt** ngẫu nhiên riêng cho mỗi người dùng.",
        "• Dùng hash mật khẩu chậm: Argon2id hoặc scrypt (memory-hard), nếu không thì bcrypt."
      ]
    },
    "step-4": {
      "title": "Ngẫu nhiên",
      "phase": "Key",
      "intro": [
        "Mọi key, nonce và token đều bắt đầu từ các bit ngẫu nhiên. Nếu kẻ tấn công đoán trước được chúng, cipher mạnh nhất cũng vô ích.",
        "• Dùng **CSPRNG** của hệ điều hành, đừng bao giờ dùng PRNG đa dụng.",
        "• Độ mạnh tính bằng bit entropy: mỗi bit nhân đôi số lần phải đoán."
      ]
    },
    "step-5": {
      "title": "Trao đổi key",
      "phase": "Key",
      "intro": [
        "Hai bên chưa từng gặp nhau vẫn thống nhất được một bí mật chung trong khi mọi người đều nghe. **Diffie–Hellman** làm điều đó khả thi, và nó nằm trong gần như mọi kết nối an toàn.",
        "• Mỗi bên giữ một số bí mật và công bố một giá trị suy ra từ nó.",
        "• Cả hai đến cùng một bí mật; kẻ nghe lén phải giải bài toán logarit rời rạc.",
        "• Trao đổi key không xác thực sẽ thua man-in-the-middle."
      ]
    },
    "step-6": {
      "title": "Cipher đối xứng",
      "phase": "Mã hóa",
      "intro": [
        "Một **cipher đối xứng** dùng cùng một key để mã hóa và giải mã. Nó đủ nhanh cho hàng gigabyte, nên nó mang gần như toàn bộ dữ liệu mã hóa.",
        "• AES mã hóa từng khối 16 byte; **mode** quyết định các khối nối với nhau ra sao.",
        "• ECB làm lộ mẫu; CTR và GCM cần một nonce duy nhất cho mỗi tin nhắn.",
        "• Dùng lại nonce với cùng key có thể làm lộ plaintext."
      ]
    },
    "step-7": {
      "title": "Mã hóa xác thực",
      "phase": "Mã hóa",
      "intro": [
        "Mã hóa che dữ liệu nhưng không chặn được việc sửa đổi. **Mã hóa xác thực** (AEAD) thêm một tag, nên mọi thay đổi trên ciphertext bị từ chối trước khi giải mã.",
        "• Dùng AES-GCM hoặc ChaCha20-Poly1305, không dùng mode trần.",
        "• Thông báo lỗi và thời gian phản hồi có thể làm lộ plaintext (padding oracle)."
      ]
    },
    "step-8": {
      "title": "RSA",
      "phase": "Khóa công khai",
      "intro": [
        "**RSA** cho mọi người một public key để mã hóa và giữ private key để giải mã. Độ an toàn của nó dựa trên việc phân tích một số khổng lồ ra thừa số khó đến mức nào.",
        "• RSA thô ('textbook') là tất định và không an toàn; hãy dùng padding OAEP.",
        "• RSA chậm, nên nó bảo vệ một key ngẫu nhiên nhỏ còn AES mã hóa dữ liệu."
      ]
    },
    "step-9": {
      "title": "Đường cong elliptic",
      "phase": "Khóa công khai",
      "intro": [
        "**Mật mã đường cong elliptic** cho độ an toàn như RSA với key nhỏ hơn nhiều: một key đường cong 256 bit mạnh cỡ key RSA 3072 bit.",
        "• Nhân một điểm với một số thì dễ; đảo ngược thì không.",
        "• ECDH (X25519) thống nhất key; ECIES mã hóa tới một public key."
      ]
    },
    "step-10": {
      "title": "Chữ ký",
      "phase": "Khóa công khai",
      "intro": [
        "Một **chữ ký số** được tạo bằng private key và kiểm tra bằng public key. Ai cũng xác minh được, không ai khác giả mạo được, và đổi một byte là nó hỏng.",
        "• RSA, ECDSA và EdDSA đều ký lên hash của tin nhắn.",
        "• ECDSA cần một nonce bí mật mới cho mỗi chữ ký; Ed25519 suy ra nó một cách an toàn."
      ]
    },
    "step-11": {
      "title": "Ngoài thực tế",
      "phase": "Giao thức",
      "intro": [
        "Hệ thống thật ghép các mảnh lại: chứng chỉ gắn tên với key, TLS kết hợp trao đổi key, chữ ký và AEAD trong một handshake, còn mã dùng một lần tái sử dụng HMAC.",
        "• Trình duyệt tin một trang web qua một chuỗi chứng chỉ đã ký.",
        "• TLS 1.3 thiết lập kết nối mã hóa trong một vòng khứ hồi."
      ]
    },
    "step-12": {
      "title": "Danh tính và media",
      "phase": "Giao thức",
      "intro": [
        "Đăng nhập, cấp quyền truy cập và bảo vệ một bộ phim đều dùng lại cùng các công cụ: chữ ký, challenge ngẫu nhiên, hash và AES.",
        "• Passkey ký một challenge mới bằng key riêng cho từng trang, nên không có mật khẩu nào để bị phishing hay bị lộ.",
        "• OAuth cho app một access token giới hạn, sống ngắn thay vì mật khẩu của bạn; PKCE buộc mã dùng một lần vào đúng app đã xin nó.",
        "• OpenID Connect thêm một ID token: một JWT đã ký cho biết bạn là ai, mà app phải xác minh trước khi tin.",
        "• DRM video mã hóa phim một lần bằng AES và trao cho mỗi player content key trong một license được bọc cho thiết bị của nó."
      ]
    },
    "step-13": {
      "title": "Hậu lượng tử",
      "phase": "Giao thức",
      "intro": [
        "Một máy tính lượng tử lớn sẽ phá được RSA và đường cong elliptic, nhưng không phá được AES-256 hay SHA-256. Dữ liệu ghi lại hôm nay có thể bị giải mã sau này, nên việc chuyển đổi đã bắt đầu.",
        "• NIST đã chuẩn hóa ML-KEM (trao đổi key) và ML-DSA (chữ ký) vào năm 2024.",
        "• Trình duyệt kết hợp X25519 với ML-KEM để phá một trong hai là chưa đủ."
      ]
    }
  }
});
