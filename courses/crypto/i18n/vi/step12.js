// Tiếng Việt: lessons for roadmap step 12. Translated from lessons/step12.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "passkeys": {
    "title": "Passkey: đăng nhập bằng chữ ký",
    "summary": "Ana đăng nhập bank.example bằng điện thoại: một cặp key riêng cho từng trang ký một challenge mới gắn với origin, nên không có mật khẩu nào để bị phishing hay bị lộ.",
    "nodes": {
      "phone": {
        "label": "Điện thoại Ana",
        "sub": "mỗi trang một key",
        "tag": "authenticator"
      },
      "priv": {
        "label": "Private key",
        "sub": "phần cứng bảo mật",
        "tag": "bank.example"
      },
      "bio": {
        "label": "Face ID",
        "sub": "kiểm tra trên máy"
      },
      "browser": {
        "label": "Trình duyệt",
        "sub": "thấy origin thật"
      },
      "server": {
        "label": "bank.example",
        "sub": "xác minh chữ ký",
        "tag": "relying party"
      },
      "db": {
        "label": "DB người dùng",
        "sub": "public key + credential ID"
      },
      "mal": {
        "label": "bank-example.co",
        "sub": "bản nhái của Mallory",
        "tag": "kẻ tấn công"
      },
      "atk": {
        "label": "Kẻ tấn công",
        "sub": "có DB bị lộ",
        "tag": "kẻ tấn công"
      }
    },
    "edges": {
      "s-d": "lưu",
      "bio-p": "mở khóa",
      "m-b": "đăng nhập?"
    },
    "steps": [
      {
        "title": "Đăng ký: cặp key mới cho trang này",
        "text": [
          "Ana thêm một passkey trên bank.example. Điện thoại của cô, <b>authenticator</b>, tạo một cặp key hoàn toàn mới chỉ cho trang này.",
          "Private key nằm lại trong phần cứng bảo mật của điện thoại. Ngân hàng, tức relying party, chỉ lưu public key và một credential ID."
        ],
        "metrics": [
          {
            "label": "Public key (P-256)",
            "value": "65 B"
          },
          {
            "label": "Mật khẩu được lưu",
            "value": "0"
          }
        ],
        "flows": [
          "public key",
          "public key",
          null
        ]
      },
      {
        "title": "Đăng nhập bắt đầu bằng một challenge mới",
        "text": [
          "Sáng hôm sau Ana đăng nhập. Server gửi một <b>challenge</b>: 32 byte ngẫu nhiên, tạo riêng cho lần đăng nhập này.",
          "Thứ trả lời nó không thể dùng lại về sau, vì lần đăng nhập sau sẽ có challenge khác."
        ],
        "metrics": [
          {
            "label": "Challenge",
            "value": "32 B"
          },
          {
            "label": "Dùng",
            "value": "một lần"
          }
        ],
        "flows": [
          "challenge",
          "challenge"
        ],
        "callout": "challenge: 7f3c 09e1 … a91e (32 B)"
      },
      {
        "title": "Face ID mở khóa key, ngay trên điện thoại",
        "text": [
          "Điện thoại yêu cầu Ana nhìn vào nó. Bước <b>user verification</b> này (Face ID, vân tay hoặc PIN thiết bị) mở khóa private key tại chỗ.",
          "Bản quét khuôn mặt không bao giờ rời điện thoại. Ngân hàng chỉ biết việc xác minh đã diễn ra, không biết mặt Ana trông thế nào."
        ],
        "metrics": [
          {
            "label": "Sinh trắc gửi ngân hàng",
            "value": "không có"
          }
        ]
      },
      {
        "title": "Ký challenge cùng origin",
        "text": [
          "Trình duyệt thêm <b>origin</b> mà nó thực sự đã tải, https://bank.example. Điện thoại ký challenge cùng với nó, thường bằng ES256 (ECDSA P-256); Ed25519 cũng được phép.",
          "Server kiểm tra chữ ký bằng public key đã lưu. Hợp lệ: Ana đã vào."
        ],
        "takeaway": "Đăng nhập = ký một challenge mới, gắn với origin của trang.",
        "subs": {
          "server": "Ana đã đăng nhập"
        },
        "labels": {
          "s-d": "tra key"
        },
        "metrics": [
          {
            "label": "Chữ ký (ES256)",
            "value": "≈ 70 B"
          },
          {
            "label": "Đăng nhập",
            "value": "OK"
          }
        ],
        "flows": [
          "chữ ký",
          "chữ ký"
        ],
        "callout": "ký: challenge + origin bank.example"
      },
      {
        "title": "Phishing: không có gì để gõ, không có gì để trộm",
        "text": [
          "Mallory dẫn Ana tới bank-example.co, một bản sao hoàn hảo. Trình duyệt báo đúng origin thật đó, và điện thoại không có passkey nào cho nó, nên không đưa ra passkey nào.",
          "Kể cả một chữ ký bị chuyển tiếp cũng ghi sai origin, nên ngân hàng sẽ từ chối. Passkey <b>chống được phishing</b>."
        ],
        "subs": {
          "phone": "không có key cho trang này"
        },
        "metrics": [
          {
            "label": "Key cho bank-example.co",
            "value": "0"
          }
        ],
        "flows": [
          null,
          "origin: bank-example.co"
        ]
      },
      {
        "title": "Vụ lộ dữ liệu chẳng lộ gì hữu ích",
        "text": [
          "Vài tháng sau, bảng dữ liệu của ngân hàng bị lộ. Kẻ tấn công có public key và credential ID: không có <b>hash mật khẩu</b> nào để bẻ, không có gì để đăng nhập.",
          "Passkey đồng bộ (trong keychain của nền tảng) là các bản sao mã hóa đầu cuối của cùng những private key đó; ngân hàng không bao giờ thấy chúng."
        ],
        "takeaway": "Passkey thay một bí mật chung bằng cặp key riêng cho từng trang: server không giữ gì đáng để trộm.",
        "subs": {
          "phone": "mỗi trang một key"
        },
        "metrics": [
          {
            "label": "Hash để bẻ",
            "value": "0"
          },
          {
            "label": "Đăng nhập được",
            "value": "0"
          }
        ],
        "flows": [
          "public key"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Ana mở một bản sao hoàn hảo của ngân hàng tại bank-examp1e.com và bấm \"Đăng nhập bằng passkey\". Vì sao kẻ tấn công không vào được tài khoản của cô?",
        "options": [
          "Face ID nhận ra trang là giả",
          "Challenge được mã hóa, nên bản sao không đọc được",
          "Trình duyệt báo origin giả, nên passkey ngân hàng của cô không được dùng",
          "Bản sao không tải được chứng chỉ của ngân hàng"
        ],
        "why": "Passkey gắn với trang đã đăng ký nó, và chính trình duyệt, không phải trang web, báo origin. Chữ ký cho origin này vô dụng ở origin khác."
      },
      {
        "q": "Một cửa hàng chỉ dùng passkey bị đánh cắp bảng người dùng. Kẻ trộm được gì?",
        "options": [
          "Public key và credential ID, không đăng nhập được",
          "Hash mật khẩu mà GPU bẻ được offline",
          "Private key, mã hóa bằng PIN của từng người dùng",
          "Dữ liệu Face ID dùng được trên điện thoại khác"
        ],
        "why": "Server chỉ lưu public key. Đăng nhập cần private key, thứ chưa từng rời thiết bị của người dùng."
      }
    ]
  },
  "oauth-pkce": {
    "title": "OAuth: một chiếc chìa, không phải mật khẩu",
    "summary": "Một app in ảnh nhận một token giới hạn, sống ngắn để đọc ảnh của Ana mà không bao giờ thấy mật khẩu của cô, và PKCE làm một mã dùng một lần bị đánh cắp trở nên vô giá trị.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "trong trình duyệt"
      },
      "as": {
        "label": "photos.example",
        "sub": "đăng nhập + đồng ý",
        "tag": "authorization server"
      },
      "app": {
        "label": "prints.example",
        "sub": "muốn ảnh của Ana",
        "tag": "client"
      },
      "api": {
        "label": "Photos API",
        "sub": "2.400 ảnh của Ana",
        "tag": "resource server"
      },
      "mal": {
        "label": "Mallory",
        "sub": "app giả trên điện thoại",
        "tag": "kẻ tấn công"
      },
      "ver": {
        "label": "code_verifier",
        "sub": "64 ký tự ngẫu nhiên",
        "tag": "app giữ"
      }
    },
    "edges": {
      "p-a": "chuyển hướng",
      "a-s": "cấp quyền?",
      "s-a": "chuyển hướng",
      "a-p": "code",
      "p-s": "code",
      "s-p": "token",
      "p-r": "Bearer token",
      "r-p": "ảnh",
      "a-m": "code bị trộm",
      "m-s": "đổi code"
    },
    "steps": [
      {
        "title": "Đừng giao mật khẩu của bạn",
        "text": [
          "prints.example muốn in ảnh của Ana từ photos.example. Gõ mật khẩu ảnh vào app in sẽ cho nó toàn quyền, mãi mãi.",
          "Với OAuth, app, gọi là <b>client</b>, thay vào đó đưa trình duyệt của Ana tới authorization server của photos.example."
        ],
        "metrics": [
          {
            "label": "App thấy mật khẩu",
            "value": "không bao giờ"
          }
        ],
        "callout": "client_id=prints · scope=photos.read"
      },
      {
        "title": "Ana đăng nhập và chấp thuận một scope",
        "text": [
          "Ana đăng nhập trên chính trang của photos.example, nên app in không thấy gì. Rồi cô chấp thuận một <b>scope</b>: <code>photos.read</code>.",
          "App chỉ nhận được đúng vậy: đọc ảnh của cô, không xóa, không đổi tài khoản."
        ],
        "subs": {
          "as": "Ana đã duyệt photos.read"
        },
        "metrics": [
          {
            "label": "Scope",
            "value": "photos.read"
          }
        ],
        "flows": [
          "Cho phép"
        ],
        "callout": "prints.example muốn xem ảnh của bạn. [Cho phép]"
      },
      {
        "title": "Quay lại với một mã dùng một lần",
        "text": [
          "photos.example chuyển hướng trình duyệt về prints.example với một <b>authorization code</b> trong URL.",
          "Code chưa phải quyền truy cập. Nó dùng được một lần và hết hạn trong vài phút, vì URL sẽ nằm lại trong lịch sử và log."
        ],
        "metrics": [
          {
            "label": "Số lần dùng code",
            "value": "1"
          },
          {
            "label": "Tuổi thọ code",
            "value": "≤ 10 phút"
          }
        ],
        "callout": "prints.example/cb?code=Q7xK…"
      },
      {
        "title": "Đổi code lấy access token",
        "text": [
          "App gửi code thẳng tới authorization server qua TLS và nhận một <b>access token</b>: hiệu lực 3.600 s, chỉ cho <code>photos.read</code>.",
          "Nó gọi Photos API, tức resource server, bằng token đó. Ana có thể thu hồi nó bất cứ lúc nào mà không cần đổi mật khẩu."
        ],
        "takeaway": "Access token là một chiếc chìa giới hạn, có hạn dùng, không phải mật khẩu của người dùng.",
        "subs": {
          "app": "đọc được ảnh, 1 giờ"
        },
        "labels": {
          "s-p": "access token"
        },
        "metrics": [
          {
            "label": "Token hết hạn",
            "value": "3.600 s"
          },
          {
            "label": "Xóa được ảnh",
            "value": "không"
          }
        ]
      },
      {
        "title": "Cái bẫy: Mallory chộp lấy code",
        "text": [
          "Trên điện thoại, app in không giấu được client secret: ai cũng giải nén được nó. App giả của Mallory đăng ký cùng callback và nhận được lượt chuyển hướng.",
          "Với <b>code interception</b>, cô đổi code trước và ra về với một token."
        ],
        "subs": {
          "as": "code trông hợp lệ"
        },
        "metrics": [
          {
            "label": "Token Mallory có",
            "value": "1"
          }
        ]
      },
      {
        "title": "PKCE: cam kết một bí mật trước",
        "text": [
          "Cách sửa: trước khi chuyển hướng, app tạo một <b>code_verifier</b> ngẫu nhiên và giữ lại. Nó chỉ gửi <code>code_challenge = BASE64URL(SHA-256(verifier))</code>, phương thức S256.",
          "Challenge đi kèm request; server lưu nó cạnh code."
        ],
        "subs": {
          "as": "lưu challenge"
        },
        "labels": {
          "p-a": "+ code_challenge",
          "a-s": "+ code_challenge"
        },
        "metrics": [
          {
            "label": "Đã gửi verifier",
            "value": "chưa"
          }
        ],
        "callout": "đã lưu: challenge E9Mel… (S256)"
      },
      {
        "title": "Chỉ app thật mới đổi được",
        "text": [
          "Lúc đổi, app gửi code cộng verifier. Server hash verifier và so với challenge đã lưu: khớp, cấp token.",
          "Mallory có code nhưng không có verifier, và SHA-256 không chạy ngược được: <b>invalid_grant</b>."
        ],
        "takeaway": "PKCE: ai bắt đầu luồng thì giữ verifier, nên code bị trộm là vô dụng.",
        "subs": {
          "as": "hash khớp challenge"
        },
        "labels": {
          "m-s": "chỉ có code",
          "p-s": "code + verifier"
        },
        "metrics": [
          {
            "label": "Token Mallory có",
            "value": "0"
          },
          {
            "label": "Phương thức",
            "value": "S256"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bạn cho một app TV đọc ảnh của bạn (scope photos.read). Vài tháng sau access token của nó bị lộ. Kẻ trộm làm được gì?",
        "options": [
          "Đọc ảnh của bạn tới khi token hết hạn hoặc bạn thu hồi nó",
          "Đăng nhập photos.example bằng mật khẩu của bạn",
          "Xóa ảnh của bạn, vì token gắn với tài khoản của bạn",
          "Không gì cả, vì token được mã hóa cho đúng chiếc TV đó"
        ],
        "why": "Access token chỉ mang scope bạn đã duyệt và một hạn dùng. Mật khẩu chưa từng rời photos.example, và ai giữ bearer token cũng dùng được, nên tuổi thọ ngắn là quan trọng."
      },
      {
        "q": "Một app điện thoại dùng PKCE với S256. Một app độc hại chặn được lượt chuyển hướng và có authorization code. Vì sao nó không lấy được token?",
        "options": [
          "Code được mã hóa bằng public key của app thật",
          "Nó không gửi được verifier có SHA-256 khớp với challenge",
          "Code hết hạn trước khi app thứ hai kịp dùng",
          "Server chỉ nhận code từ cùng địa chỉ IP"
        ],
        "why": "Server đã lưu challenge, tức hash của verifier. Đổi code cần chính verifier, thứ chỉ app bắt đầu luồng mới từng có."
      }
    ]
  },
  "oidc-id-token": {
    "title": "OpenID Connect: ID token",
    "summary": "Ana dùng \"Đăng nhập bằng accounts.example\" trên shop.example: cửa hàng nhận một JWT đã ký cho biết cô là ai, và chỉ tin nó sau khi kiểm tra chữ ký và các claim.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "trong trình duyệt"
      },
      "prov": {
        "label": "accounts.example",
        "sub": "ký ID token",
        "tag": "OpenID provider"
      },
      "jwks": {
        "label": "JWKS",
        "sub": "public key, theo kid"
      },
      "shop": {
        "label": "shop.example",
        "sub": "đây là ai?",
        "tag": "client"
      },
      "mal": {
        "label": "Mallory",
        "sub": "giả mạo token",
        "tag": "kẻ tấn công"
      },
      "hdr": {
        "label": "Header",
        "sub": "eyJhbGci…"
      },
      "pay": {
        "label": "Payload",
        "sub": "eyJpc3Mi…"
      },
      "sig": {
        "label": "Chữ ký",
        "sub": "SflKxw…"
      }
    },
    "edges": {
      "s-a": "chuyển hướng",
      "a-p": "đăng nhập",
      "p-s": "id_token",
      "j-s": "public key",
      "j-g": "xác minh",
      "m-s": "giả"
    },
    "groups": {
      "jwt": "ID token = header . payload . chữ ký"
    },
    "steps": [
      {
        "title": "OAuth nói cái gì, không nói ai",
        "text": [
          "Ana bấm \"Đăng nhập bằng accounts.example\" trên shop.example. OAuth thuần sẽ đưa cửa hàng một token cho API nào đó, không phải câu trả lời đáng tin cho \"đây là ai?\".",
          "<b>OpenID Connect</b> (OIDC) bổ sung câu trả lời đó: cửa hàng xin scope <code>openid</code>."
        ],
        "metrics": [
          {
            "label": "Shop thấy mật khẩu",
            "value": "không bao giờ"
          }
        ],
        "callout": "scope=openid email · nonce=n-0S6…"
      },
      {
        "title": "Trả về một ID token",
        "text": [
          "Ana đăng nhập tại accounts.example. Sau cùng bước đổi code như OAuth, cửa hàng nhận một access token cộng một <b>ID token</b>.",
          "Đó là lời tuyên bố của provider: ai vừa đăng nhập, khi nào, và cho app nào."
        ],
        "metrics": [
          {
            "label": "Token nhận được",
            "value": "2"
          }
        ]
      },
      {
        "title": "Một JWT: ba phần và hai dấu chấm",
        "text": [
          "ID token là một <b>JWT</b>: header.payload.signature, mỗi phần mã hóa base64url. Header ghi tên thuật toán, RS256, và key ID.",
          "Encode không phải là mã hóa: ai giữ token cũng decode và đọc được payload. Đừng bao giờ đặt bí mật vào đó."
        ],
        "subs": {
          "hdr": "alg RS256 · kid k1"
        },
        "metrics": [
          {
            "label": "Phần",
            "value": "3"
          },
          {
            "label": "Payload mã hóa",
            "value": "không"
          }
        ],
        "callout": "base64url-decode → JSON thuần"
      },
      {
        "title": "Claim: ai, từ ai, cho ai",
        "text": [
          "Payload chứa các <b>claim</b>. iss: ai phát hành. sub: ID cố định của Ana tại provider này (dùng nó, không dùng email). aud: app mà token được tạo cho.",
          "exp: khi nào hết hạn. nonce: giá trị ngẫu nhiên cửa hàng đã gửi lúc đầu."
        ],
        "subs": {
          "pay": "iss · sub · aud · exp · nonce"
        },
        "metrics": [
          {
            "label": "exp",
            "value": "now + 3.600 s"
          }
        ],
        "callout": "iss accounts.example · sub 24400320 · aud shop-123"
      },
      {
        "title": "Xác minh chữ ký bằng JWKS",
        "text": [
          "Cửa hàng lấy public key của provider, tức <b>JWKS</b>, chọn key có kid là k1, và xác minh chữ ký RS256, như ở bước 10.",
          "Nó dùng thuật toán nó mong đợi, không phải thứ header tự nhận. Hợp lệ: accounts.example đã tạo đúng token này."
        ],
        "subs": {
          "sig": "RS256 · hợp lệ"
        },
        "metrics": [
          {
            "label": "Chữ ký",
            "value": "hợp lệ"
          },
          {
            "label": "Key",
            "value": "kid k1"
          }
        ]
      },
      {
        "title": "Rồi kiểm tra các claim",
        "text": [
          "Chữ ký hợp lệ chỉ chứng minh ai đã viết nó. Cửa hàng còn kiểm tra: iss là accounts.example, aud là client ID của chính nó, exp còn ở tương lai.",
          "Và nonce khớp với thứ nó đã gửi, nên token cũ không thể bị <b>phát lại</b>. Tất cả đều qua: Ana đã đăng nhập."
        ],
        "takeaway": "Chỉ tin ID token sau khi chữ ký và iss, aud, exp, nonce đều qua kiểm tra.",
        "subs": {
          "shop": "Ana = sub 24400320"
        },
        "metrics": [
          {
            "label": "iss · aud · exp · nonce",
            "value": "4 / 4"
          }
        ]
      },
      {
        "title": "Những lỗi kinh điển",
        "text": [
          "Mallory gửi một token với <b>alg: none</b> và chữ ký rỗng. Cửa hàng nào tin header, hoặc chỉ decode, sẽ để cô vào dưới danh nghĩa bất kỳ ai. Cửa hàng này mong đợi RS256 và từ chối nó.",
          "Cũng đừng bao giờ coi access token là bằng chứng ai đã đăng nhập, hay bỏ qua kiểm tra aud."
        ],
        "takeaway": "Decode không phải xác minh: kiểm tra chữ ký trước, bằng thuật toán bạn mong đợi.",
        "subs": {
          "shop": "từ chối: không ký"
        },
        "metrics": [
          {
            "label": "Đăng nhập giả",
            "value": "0"
          }
        ],
        "callout": "{\"alg\":\"none\"} . {\"sub\":\"24400320\"} . (rỗng)"
      }
    ],
    "quiz": [
      {
        "q": "quiz.example cũng dùng \"Đăng nhập bằng accounts.example\". Chủ của nó phát lại ID token của Ana, có chữ ký hợp lệ, tới shop.example. Kiểm tra nào chặn được?",
        "options": [
          "Kiểm tra chữ ký, vì token đã bị chép",
          "Kiểm tra aud: token ghi client ID của quiz.example",
          "Kiểm tra exp, vì token bị chép luôn hết hạn",
          "Không cái nào: token có chữ ký hợp lệ thì phải chấp nhận"
        ],
        "why": "Chữ ký là thật, và token có thể vẫn còn mới. aud cho biết token được cấp cho app nào; token cho app khác phải bị từ chối."
      },
      {
        "q": "Một lập trình viên base64url-decode ID token và tin sub miễn là exp còn ở tương lai. Sai ở đâu?",
        "options": [
          "sub đổi mỗi lần đăng nhập, nên không định danh được Ana",
          "Chỉ provider mới được kiểm tra exp, app thì không",
          "Ai cũng viết được payload đó; chưa xác minh thì nó chẳng chứng minh gì",
          "base64url không chở JSON an toàn được, nên claim bị mất"
        ],
        "why": "Decode không cần key, nên ai cũng dựng được payload với sub và exp bất kỳ. Chỉ chữ ký, kiểm tra bằng public key của provider, mới cho thấy nó thật sự đến từ provider."
      }
    ]
  },
  "video-drm": {
    "title": "DRM video: Widevine và media mã hóa",
    "summary": "Ana xem phim từ stream.example: một file mã hóa AES cho mọi người, và một license trao key cho CDM trên thiết bị của cô, không bao giờ cho trang web.",
    "nodes": {
      "pack": {
        "label": "Packager",
        "sub": "mã hóa một lần",
        "tag": "stream.example"
      },
      "cdn": {
        "label": "CDN",
        "sub": "film.mp4, đã mã hóa"
      },
      "player": {
        "label": "Player của Ana",
        "sub": "web app trong trình duyệt",
        "tag": "JavaScript"
      },
      "lic": {
        "label": "License server",
        "sub": "giữ content key",
        "tag": "stream.example"
      },
      "cdm": {
        "label": "Widevine CDM",
        "sub": "module đóng",
        "tag": "trong trình duyệt / OS"
      },
      "disp": {
        "label": "Màn hình",
        "sub": "Ana xem"
      },
      "mal": {
        "label": "Mallory",
        "sub": "muốn một bản sao",
        "tag": "kẻ tấn công"
      }
    },
    "edges": {
      "p-c": "ciphertext",
      "p-l": "key",
      "c-pl": "segment",
      "m-d": "khung hình",
      "d-x": "camera",
      "m-x": "key?"
    },
    "steps": [
      {
        "title": "Một file, mã hóa một lần",
        "text": [
          "stream.example mã hóa bộ phim một lần bằng AES-128 và một content key ngẫu nhiên, theo <b>Common Encryption</b> (CENC, ISO/IEC 23001-7): scheme <code>cenc</code> là AES-CTR, <code>cbcs</code> là AES-CBC trên một mẫu khối.",
          "Mọi người tải cùng các byte từ CDN. File ghi một key ID, không bao giờ ghi key."
        ],
        "metrics": [
          {
            "label": "Content key",
            "value": "128 bit"
          },
          {
            "label": "Bản mã hóa",
            "value": "1"
          }
        ],
        "callout": "scheme cenc · KID 3f2a…9c (16 B)"
      },
      {
        "title": "Bấm play gặp file bị khóa",
        "text": [
          "Ana bấm play. App player tải các segment 4 giây và thấy chúng được mã hóa dưới KID 3f2a…9c.",
          "Qua <b>Encrypted Media Extensions</b> (EME) của trình duyệt, một API của W3C, trang web trao key ID đó cho một CDM. Bản thân trang không bao giờ giải mã gì."
        ],
        "metrics": [
          {
            "label": "Segment",
            "value": "4 s"
          }
        ],
        "flows": [
          null,
          "KID"
        ]
      },
      {
        "title": "CDM xin license",
        "text": [
          "<b>CDM</b> (Content Decryption Module), ở đây là Widevine, là một module đóng đi kèm trình duyệt hoặc OS. Nó dựng một license request cho key ID đó.",
          "App chỉ chuyển khối dữ liệu mờ đục này tới license server; nó không đọc hay sửa được."
        ],
        "metrics": [
          {
            "label": "App đọc được request",
            "value": "không"
          }
        ],
        "flows": [
          "request",
          "request"
        ]
      },
      {
        "title": "Một license, bọc cho thiết bị này",
        "text": [
          "Server kiểm tra gói đăng ký của Ana, rồi trả về một <b>license</b>: content key được mã hóa sao cho chỉ CDM của cô mở được, cộng các quy tắc như hạn dùng.",
          "App đưa nó vào bằng <code>session.update()</code>. Nó đã cầm license, nhưng chưa bao giờ cầm key dùng được."
        ],
        "takeaway": "Mã hóa một lần cho mọi người; gửi mỗi thiết bị một license chỉ nó mở được.",
        "subs": {
          "lic": "gói đăng ký còn hạn",
          "cdm": "có content key"
        },
        "metrics": [
          {
            "label": "App thấy key",
            "value": "không"
          }
        ],
        "flows": [
          "license",
          "license"
        ]
      },
      {
        "title": "L1: giải mã và decode bằng phần cứng",
        "text": [
          "Trên thiết bị Widevine <b>L1</b>, giải mã và decode diễn ra trong một môi trường thực thi tin cậy (TEE), và khung hình đi thẳng ra màn hình.",
          "Key và khung hình đã decode không bao giờ tới được app hay OS thông thường. Các dịch vụ stream tới 4K ở đây."
        ],
        "subs": {
          "cdm": "L1 · trong TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Mức bảo mật",
            "value": "L1"
          },
          {
            "label": "Chất lượng tối đa",
            "value": "4K"
          }
        ]
      },
      {
        "title": "L3: chỉ phần mềm, trần thấp hơn",
        "text": [
          "Không có phần cứng đó, như trên nhiều trình duyệt desktop, CDM chạy ở mức <b>L3</b>: phần mềm trong bộ nhớ thường, được bảo vệ chủ yếu bằng làm rối code.",
          "Key của nó dễ moi ra hơn, nên các dịch vụ thường giới hạn L3 ở 480p đến 720p."
        ],
        "subs": {
          "cdm": "L3 · phần mềm",
          "disp": "720p"
        },
        "metrics": [
          {
            "label": "Mức bảo mật",
            "value": "L3"
          },
          {
            "label": "Chất lượng tối đa",
            "value": "720p"
          }
        ]
      },
      {
        "title": "Kết thật lòng: DRM tăng chi phí",
        "text": [
          "Mallory vẫn có thể chĩa camera vào màn hình, và key L3 đã từng bị trích xuất. DRM không làm việc sao chép thành bất khả.",
          "Nó <b>tăng chi phí</b>: không copy-paste được file, key riêng theo thiết bị, và chất lượng tốt nhất chỉ có trên thiết bị được phần cứng bảo vệ."
        ],
        "takeaway": "DRM = AES + giao key cho code tin cậy; nó làm chậm việc sao chép, không chặn được.",
        "subs": {
          "cdm": "L1 · trong TEE",
          "disp": "4K"
        },
        "metrics": [
          {
            "label": "Sao chép",
            "value": "khó hơn, vẫn làm được"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một dịch vụ có 2 triệu người đăng ký. Với CENC, nó lưu bao nhiêu bản mã hóa của một bộ phim?",
        "options": [
          "Mỗi người đăng ký một bản, mỗi bản một key riêng",
          "Mỗi loại thiết bị một bản: TV, điện thoại và trình duyệt",
          "Một bản, dùng chung cho tất cả; mỗi thiết bị nhận license riêng",
          "Không bản nào: CDN mã hóa từng luồng ngay khi phát"
        ],
        "why": "Common Encryption mã hóa file một lần dưới một content key. Việc kiểm soát theo người dùng và thiết bị nằm ở license, thứ bọc key đó cho một CDM."
      },
      {
        "q": "Một trang streaming dùng EME với Widevine. Trên thiết bị L1, video đã giải mã tồn tại ở đâu?",
        "options": [
          "Trong JavaScript của trang, thứ chuyển khung hình cho thẻ video",
          "Bên trong môi trường tin cậy, trên đường tới màn hình",
          "Trên license server, nơi stream khung hình đã giải mã",
          "Trong cache trình duyệt, được giải mã sau lần xem đầu"
        ],
        "why": "App chỉ chuyển tiếp các request và license mờ đục. Ở L1, CDM giải mã và decode bên trong TEE, nên cả key lẫn khung hình đều không tới được trang hay OS."
      }
    ]
  }
});
