// Tiếng Việt: lessons for roadmap step 10. Translated from lessons/step10.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "sign-verify": {
    "title": "Ký bằng private, xác minh bằng public",
    "summary": "Một nhà cung cấp ký một bản cập nhật phần mềm; mọi laptop kiểm tra nó bằng public key của nhà cung cấp, nên mirror nào sửa một byte cũng bị bắt.",
    "nodes": {
      "upd": {
        "label": "Bản cập nhật 2.4",
        "sub": "app-2.4.pkg · 80 MB"
      },
      "hash": {
        "label": "SHA-256",
        "sub": "digest 32 byte",
        "tag": "hash"
      },
      "sign": {
        "label": "Ký",
        "sub": "private key nhà cung cấp",
        "tag": "nhà cung cấp"
      },
      "mirror": {
        "label": "Mirror tải về",
        "sub": "do bên thứ ba chạy",
        "tag": "mirror"
      },
      "laptop": {
        "label": "Laptop",
        "sub": "có public key nhà cc"
      },
      "verify": {
        "label": "Xác minh",
        "sub": "hash file, kiểm chữ ký",
        "tag": "updater"
      }
    },
    "edges": {
      "u-m": "file",
      "s-m": "chữ ký",
      "m-l": "file + chữ ký"
    },
    "steps": [
      {
        "title": "Bản cập nhật đi qua tay người lạ",
        "text": [
          "Một nhà cung cấp phát hành bản cập nhật 80 MB. Nó tới hàng triệu laptop qua các mirror mà nhà cung cấp không vận hành.",
          "Mỗi laptop chỉ được cài nó nếu nó <b>đúng y</b> như thứ nhà cung cấp đã build."
        ],
        "metrics": [
          {
            "label": "Bản cập nhật",
            "value": "80 MB"
          }
        ],
        "flows": [
          "file",
          "file"
        ]
      },
      {
        "title": "Hash file trước",
        "text": [
          "Ký thẳng 80 MB sẽ chậm, nên nhà cung cấp hash nó bằng SHA-256 trước.",
          "<b>Digest</b> 32 byte đại diện cho cả file: đổi bất kỳ byte nào là digest đổi hoàn toàn."
        ],
        "metrics": [
          {
            "label": "Digest",
            "value": "32 B"
          }
        ],
        "flows": [
          "80 MB"
        ]
      },
      {
        "title": "Ký digest bằng private key",
        "text": [
          "Nhà cung cấp ký digest bằng private key của mình. Kết quả là một <b>chữ ký</b>: 64 byte với Ed25519 hoặc ECDSA P-256.",
          "Chỉ private key mới tạo được nó. Chữ ký được gửi kèm file."
        ],
        "metrics": [
          {
            "label": "Chữ ký",
            "value": "64 B"
          }
        ],
        "flows": [
          "digest",
          "chữ ký"
        ]
      },
      {
        "title": "Ai có public key cũng xác minh được",
        "text": [
          "Laptop có sẵn public key của nhà cung cấp. Nó hash file nhận được và kiểm tra chữ ký với digest đó.",
          "Chúng khớp, nên bản cập nhật là <b>thật</b> và được cài."
        ],
        "takeaway": "Private key ký, public key xác minh. Ai cũng kiểm được; chỉ một người ký được.",
        "flows": [
          "file + chữ ký",
          "hợp lệ"
        ]
      },
      {
        "title": "Đổi một byte, xác minh thất bại",
        "text": [
          "Một mirror bị hack nhét malware vào, làm file thay đổi. Digest của laptop không còn khớp với digest đã ký, nên kiểm tra thất bại và bản cập nhật bị <b>từ chối</b>.",
          "Kẻ tấn công không ký được file mới: việc đó cần private key của nhà cung cấp."
        ],
        "takeaway": "Chữ ký gắn chặt đúng các byte đó với người giữ key. Đổi gì cũng làm nó hỏng.",
        "subs": {
          "mirror": "bị hack · lệch 1 byte",
          "verify": "không hợp lệ · từ chối"
        },
        "metrics": [
          {
            "label": "Byte bị đổi",
            "value": "1"
          },
          {
            "label": "Đã cài",
            "value": "không"
          }
        ],
        "flows": [
          "bị sửa",
          "không hợp lệ"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Kẻ tấn công trên mirror tráo cả bản cập nhật lẫn chữ ký, ký bản giả bằng private key của chính cô. Laptop làm gì?",
        "options": [
          "Cài nó: file và chữ ký khớp nhau",
          "Từ chối nó: chữ ký không xác minh được với public key của nhà cung cấp có sẵn trong laptop",
          "Cài nó nếu hash SHA-256 trong bản tải về khớp",
          "Hỏi mirror xem key nào đã ký"
        ],
        "why": "Chữ ký chỉ có giá trị nếu nó xác minh được với một key bạn đã tin từ trước. Laptop kiểm tra với public key của nhà cung cấp, không phải key bất kỳ đi kèm bản tải về."
      },
      {
        "q": "Một mirror công bố bản cập nhật của nhà cung cấp kèm hash SHA-256 khớp bên cạnh, nhưng không có chữ ký. Vì sao như vậy yếu hơn?",
        "options": [
          "SHA-256 đã bị phá",
          "Ai sửa được file cũng sửa được hash đã công bố",
          "Hash quá dài để so sánh"
        ],
        "why": "Hash trần không có key nào đứng sau. Chữ ký chỉ tạo được bằng private key, nên kẻ tấn công không tạo lại được."
      }
    ]
  },
  "ecdsa-nonce": {
    "title": "Dùng lại nonce ECDSA làm lộ private key",
    "summary": "Server ký của một hãng máy chơi game dùng cùng một nonce bí mật cho mọi chữ ký; hai chữ ký là đủ để giải ra private key.",
    "nodes": {
      "signer": {
        "label": "Server ký",
        "sub": "key d · nonce k",
        "tag": "hãng console"
      },
      "sig1": {
        "label": "Chữ ký 1",
        "sub": "game A · (r, s₁)"
      },
      "sig2": {
        "label": "Chữ ký 2",
        "sub": "game B · (r, s₂)"
      },
      "eve": {
        "label": "Kẻ tấn công",
        "sub": "thu chữ ký công khai",
        "tag": "kẻ tấn công"
      },
      "kn": {
        "label": "Nonce k",
        "sub": "minh họa: k = 17",
        "tag": "đã lấy lại"
      },
      "dn": {
        "label": "Private key d",
        "sub": "minh họa: d = 42",
        "tag": "đã lấy lại"
      }
    },
    "edges": {
      "e-k": "trừ",
      "k-d": "giải"
    },
    "steps": [
      {
        "title": "Mỗi chữ ký ECDSA cần một bí mật mới",
        "text": [
          "Một chữ ký ECDSA là hai số (r, s). r đến từ điểm k·G; s trộn k, hash tin nhắn h và private key d: s = (h + r·d) / k.",
          "k là <b>nonce</b>. Nó phải ngẫu nhiên, bí mật và không bao giờ dùng hai lần."
        ],
        "metrics": [
          {
            "label": "Số minh họa",
            "value": "mod 101"
          }
        ]
      },
      {
        "title": "Một server ký lỗi dùng lại k",
        "text": [
          "Server ký này dùng cùng k cho mọi chữ ký. Cùng k nghĩa là cùng điểm k·G, nên cùng r xuất hiện trong mỗi chữ ký.",
          "Ai cũng nhận ra <b>r lặp lại</b>. Giá trị minh họa: r = 23, s₁ = 99 (game A), s₂ = 66 (game B)."
        ],
        "subs": {
          "sig1": "A · r = 23, s₁ = 99",
          "sig2": "B · r = 23, s₂ = 66"
        },
        "flows": [
          "r = 23",
          "r = 23"
        ]
      },
      {
        "title": "Chữ ký là công khai",
        "text": [
          "Chữ ký đi kèm trong mọi game, và hash của game A và B thì dễ tính: minh họa h₁ = 10, h₂ = 55.",
          "Giờ kẻ tấn công có hai phương trình với cùng hai ẩn, k và d. Đó là một <b>hệ giải được</b>."
        ],
        "subs": {
          "eve": "h₁ = 10, h₂ = 55"
        },
        "flows": [
          "r, s₁, h₁",
          "r, s₂, h₂"
        ]
      },
      {
        "title": "Trừ để ra k",
        "text": [
          "Trừ hai phương trình cho nhau và d triệt tiêu: s₁ − s₂ = (h₁ − h₂) / k.",
          "Vậy k = (h₁ − h₂) / (s₁ − s₂). Minh họa: (10 − 55) / (99 − 66) mod 101 = 17. <b>Nonce</b> bí mật đã lộ."
        ],
        "flows": [
          "k = 17"
        ],
        "callout": "k = (h₁ − h₂) / (s₁ − s₂)"
      },
      {
        "title": "Rồi đến private key",
        "text": [
          "Biết k rồi, biến đổi một trong hai chữ ký: d = (s·k − h) / r.",
          "Minh họa: (99·17 − 10) / 23 mod 101 = 42. Đó là <b>private key</b>. Giờ kẻ tấn công ký được bất cứ thứ gì dưới danh nghĩa hãng console."
        ],
        "metrics": [
          {
            "label": "Số chữ ký cần",
            "value": "2"
          }
        ],
        "flows": [
          "d = 42"
        ],
        "callout": "d = (s₁·k − h₁) / r"
      },
      {
        "title": "Chuyện này đã xảy ra với một máy chơi game",
        "text": [
          "Năm 2010, các nhà nghiên cứu cho thấy server ký code của một máy chơi game dùng k cố định. Họ lấy lại được key, và ai cũng ký được phần mềm mà máy sẽ chạy.",
          "Thậm chí chỉ vài <b>bit thiên lệch</b> trong k cũng làm lộ d qua nhiều chữ ký, bằng tấn công lattice."
        ],
        "takeaway": "ECDSA: một nonce lặp lại làm lộ private key. k phải duy nhất và bí mật.",
        "subs": {
          "signer": "key d đã lộ"
        }
      }
    ],
    "quiz": [
      {
        "q": "Bạn thấy hai chữ ký ECDSA từ cùng một key có cùng giá trị r. Điều đó cho bạn biết gì?",
        "options": [
          "Không gì cả; r vốn là công khai",
          "Cùng nonce k đã bị dùng lại, nên tính được private key",
          "Hai tin nhắn giống hệt nhau",
          "Các chữ ký không hợp lệ"
        ],
        "why": "r chỉ phụ thuộc vào k. r lặp lại nghĩa là k lặp lại, và hai chữ ký cùng k cho hai phương trình giải ra k rồi d."
      },
      {
        "q": "Một nhóm tạo k từ một counter (1, 2, 3, …) để nó không bao giờ lặp. Như vậy có an toàn không?",
        "options": [
          "Có, k không bao giờ lặp",
          "Không, k còn phải bí mật và không đoán trước được; biết k là lộ d chỉ từ một chữ ký",
          "Chỉ khi counter bắt đầu từ một số lớn"
        ],
        "why": "Biết k thì d = (s·k − h)/r chỉ từ một chữ ký. Nonce phải duy nhất, bí mật và ngẫu nhiên đều (hoặc suy ra một cách tất định, như RFC 6979 và EdDSA làm)."
      }
    ]
  },
  "ed25519": {
    "title": "Ed25519",
    "summary": "Bạn tạo SSH key bằng ssh-keygen -t ed25519: nonce đến từ một hash thay vì bộ sinh số ngẫu nhiên, key dài 32 byte và chữ ký 64.",
    "nodes": {
      "priv": {
        "label": "Private key",
        "sub": "seed 32 byte",
        "tag": "bí mật"
      },
      "msg": {
        "label": "Dữ liệu đăng nhập",
        "sub": "phiên SSH cần ký"
      },
      "rng": {
        "label": "Bộ sinh ngẫu nhiên",
        "sub": "ECDSA cần mỗi lần ký"
      },
      "nonce": {
        "label": "Nonce",
        "sub": "ECDSA: k ngẫu nhiên",
        "tag": "mỗi chữ ký"
      },
      "sig": {
        "label": "Chữ ký",
        "sub": "R ‖ S · 64 byte"
      },
      "server": {
        "label": "SSH server",
        "sub": "authorized_keys"
      }
    },
    "edges": {
      "r-n": "k ngẫu nhiên",
      "n-s": "r"
    },
    "steps": [
      {
        "title": "ECDSA đặt cược vào bộ sinh ngẫu nhiên",
        "text": [
          "ECDSA cần một nonce ngẫu nhiên mới cho mỗi chữ ký. Một bộ sinh yếu (VM nhân bản, thư viện lỗi) có thể làm lộ key.",
          "Bạn đang tạo SSH key và muốn loại bỏ hoàn toàn <b>kiểu hỏng</b> đó."
        ]
      },
      {
        "title": "EdDSA dùng hash để ra nonce",
        "text": [
          "Ed25519 tính nonce bằng SHA-512 của một nửa bí mật từ key đã hash cộng với tin nhắn. Không cần bộ sinh ngẫu nhiên lúc ký.",
          "Cùng tin nhắn, cùng nonce; khác tin nhắn, khác nonce. <b>Nonce tất định</b> này không thể vô tình lặp lại."
        ],
        "takeaway": "Không có ngẫu nhiên khi ký, nên không có lỗi ngẫu nhiên kém.",
        "subs": {
          "nonce": "SHA-512(nửa key ‖ msg)",
          "rng": "không cần"
        },
        "labels": {
          "r-n": "không dùng"
        },
        "flows": [
          "nửa key",
          "msg"
        ]
      },
      {
        "title": "Key nhỏ, chữ ký nhỏ",
        "text": [
          "Nonce cho ra điểm R; chữ ký là R cộng một số S: tổng cộng 64 byte.",
          "Public key dài 32 byte. Ed25519 cho khoảng 128 bit an toàn trên đường cong <b>edwards25519</b>, cùng trường với X25519."
        ],
        "metrics": [
          {
            "label": "Public key",
            "value": "32 B"
          },
          {
            "label": "Chữ ký",
            "value": "64 B"
          },
          {
            "label": "An toàn",
            "value": "~128 bit"
          }
        ],
        "flows": [
          "R"
        ]
      },
      {
        "title": "Đăng nhập SSH bằng ssh-ed25519",
        "text": [
          "<code>ssh-keygen -t ed25519</code> ghi ra một dòng public như <code>ssh-ed25519 AAAAC3Nz…</code> mà bạn thêm vào <b>authorized_keys</b> của server.",
          "Khi đăng nhập, laptop ký dữ liệu phiên; server kiểm tra bằng key 32 byte đó."
        ],
        "subs": {
          "server": "authorized_keys · OK"
        },
        "flows": [
          "chữ ký"
        ],
        "callout": "ssh-ed25519 AAAAC3Nz… you@laptop"
      },
      {
        "title": "Nhanh và khó dùng sai",
        "text": [
          "Ed25519 ký và xác minh nhanh và được thiết kế để chạy <b>constant-time</b>, nên thời gian không làm lộ key.",
          "Với signing key mới, nó là lựa chọn mặc định trong SSH, và được dùng rộng rãi để ký package và commit."
        ],
        "takeaway": "Ed25519: nonce tất định, key 32 byte, chữ ký 64 byte."
      }
    ],
    "quiz": [
      {
        "q": "Bạn ký cùng một tin nhắn hai lần bằng cùng một key Ed25519. Bạn nhận được gì?",
        "options": [
          "Hai chữ ký khác nhau, do nonce ngẫu nhiên",
          "Cùng một chữ ký cả hai lần",
          "Lỗi: mỗi tin nhắn chỉ ký được một lần"
        ],
        "why": "Nonce là hash của key và tin nhắn, nên cùng đầu vào cho cùng nonce và cùng chữ ký."
      },
      {
        "q": "Một loạt VM được nhân bản từ một snapshot, nên bộ sinh ngẫu nhiên của chúng bắt đầu cùng trạng thái. Signing key nào gặp rủi ro cao nhất?",
        "options": [
          "Key Ed25519",
          "Key ECDSA ký bằng nonce ngẫu nhiên",
          "Cả hai như nhau"
        ],
        "why": "Bộ sinh bị nhân bản có thể cho hai chữ ký cùng k, và khi đó ECDSA làm lộ key. Ed25519 không dùng bộ sinh khi ký."
      }
    ]
  }
});
