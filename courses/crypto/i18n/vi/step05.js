// Tiếng Việt: lessons for roadmap step 5. Translated from lessons/step05.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "dh-paint": {
    "title": "Diffie–Hellman bằng sơn",
    "summary": "Ana và Ben thống nhất một màu bí mật qua Wi-Fi quán cà phê trong khi Eve thấy mọi lon sơn họ gửi: pha thì dễ, tách ra thì không.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "laptop ở quán"
      },
      "wifi": {
        "label": "Wi-Fi quán",
        "sub": "ai cũng nghe được",
        "tag": "mạng"
      },
      "ben": {
        "label": "Ben",
        "sub": "laptop ở quán"
      },
      "base": {
        "label": "Màu nền chung",
        "sub": "vàng · ai cũng biết"
      },
      "eve": {
        "label": "Eve",
        "sub": "chép mọi hỗn hợp",
        "tag": "kẻ tấn công"
      }
    },
    "edges": {
      "w-e": "bản sao"
    },
    "steps": [
      {
        "title": "Hai người lạ, một mạng mở",
        "text": [
          "Ana và Ben muốn mã hóa cuộc chat, nên họ cần cùng một key bí mật. Họ chưa từng gặp nhau, và mọi thứ họ gửi đều đi qua Wi-Fi của quán.",
          "Hai người có thể thống nhất một bí mật khi ai cũng đang nghe không? Đó là <b>trao đổi key</b>."
        ],
        "metrics": [
          {
            "label": "Bí mật chung",
            "value": "chưa có"
          },
          {
            "label": "Kênh riêng",
            "value": "không có"
          }
        ]
      },
      {
        "title": "Bắt đầu từ một màu công khai",
        "text": [
          "Hãy coi bí mật như sơn. Cả hai thống nhất công khai một <b>màu nền</b>: vàng.",
          "Chưa có gì bị giấu. Ai trong quán cũng có thể biết màu nền."
        ],
        "flows": [
          "vàng",
          "vàng"
        ]
      },
      {
        "title": "Mỗi người pha thêm một màu riêng",
        "text": [
          "Ana thêm một <b>màu riêng</b>, đỏ, mà cô không bao giờ gửi đi. Ben thêm xanh dương. Giờ Ana có màu cam, Ben có màu xanh lá.",
          "Pha màu mất một giây. Tách một hỗn hợp ra lại thành các màu gốc thì gần như không thể."
        ],
        "takeaway": "Một chiều dễ, chiều ngược khó: sự bất đối xứng đó là toàn bộ mánh.",
        "subs": {
          "ana": "đỏ bí mật · pha ra cam",
          "ben": "xanh dương bí mật · ra xanh lá"
        }
      },
      {
        "title": "Trao đổi hỗn hợp công khai",
        "text": [
          "Họ gửi hỗn hợp của mình qua Wi-Fi. Eve chép cả hai: giờ cô có vàng, cam và xanh lá.",
          "Không sao cả. Các <b>giá trị công khai</b> vốn để người khác thấy."
        ],
        "subs": {
          "eve": "có vàng, cam, xanh lá"
        },
        "flows": [
          "cam",
          "cam",
          "xanh lá",
          "xanh lá",
          "chép"
        ]
      },
      {
        "title": "Thêm bí mật của mình lần nữa",
        "text": [
          "Ana đổ màu đỏ của cô vào màu xanh lá của Ben. Ben đổ xanh dương của anh vào màu cam của Ana.",
          "Giờ cả hai lon đều là vàng + đỏ + xanh dương: cùng một màu nâu. Màu nâu đó là <b>bí mật chung</b> của họ."
        ],
        "takeaway": "Cùng ba màu, khác thứ tự, cùng kết quả.",
        "subs": {
          "ana": "xanh lá + đỏ = nâu",
          "ben": "cam + xanh dương = nâu"
        },
        "metrics": [
          {
            "label": "Bí mật chung",
            "value": "nâu"
          }
        ]
      },
      {
        "title": "Eve có mọi lon trừ lon đúng",
        "text": [
          "Eve có thể pha cam với xanh lá, nhưng như thế có hai phần vàng: sai sắc. Để ra màu nâu, cô phải tách đỏ hoặc xanh dương ra khỏi một hỗn hợp, điều cô không làm được.",
          "Trong Diffie–Hellman thật, sơn là các con số và việc tách màu là một <b>bài toán khó</b>."
        ],
        "takeaway": "Diffie–Hellman: công bố hỗn hợp, giữ nguyên liệu, cả hai đến cùng một bí mật.",
        "subs": {
          "eve": "cam + xanh lá = sai sắc"
        },
        "metrics": [
          {
            "label": "Bí mật chung",
            "value": "nâu"
          },
          {
            "label": "Eve",
            "value": "bế tắc"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trong phiên bản sơn, Ana tuyệt đối không được gửi thứ gì qua Wi-Fi?",
        "options": [
          "Màu nền vàng",
          "Hỗn hợp cam của cô",
          "Màu đỏ riêng của cô",
          "Hỗn hợp xanh lá của Ben"
        ],
        "why": "Màu nền và các hỗn hợp vốn là công khai. Chỉ nguyên liệu riêng ở lại nhà; đó là thứ Eve cần."
      },
      {
        "q": "Vì sao Eve không thể pha hai hỗn hợp công khai để ra bí mật?",
        "options": [
          "Kết quả chứa màu nền hai lần, nên sai giá trị",
          "Pha màu quá chậm với cô",
          "Wi-Fi mã hóa các hỗn hợp",
          "Cô không biết màu nền"
        ],
        "why": "cam + xanh lá = vàng + vàng + đỏ + xanh dương. Bí mật cần đúng một phần nền, nên cô phải tách màu, mà đó là chiều khó."
      }
    ]
  },
  "dh-numbers": {
    "title": "Diffie–Hellman bằng con số",
    "summary": "Sơn trở thành lũy thừa modulo: với số minh họa p = 23 và g = 5, Ana và Ben đều ra bí mật 2, còn Eve phải đối mặt với logarit rời rạc.",
    "nodes": {
      "params": {
        "label": "Tham số chung",
        "sub": "p = 23 (số nguyên tố) · g = 5"
      },
      "ana": {
        "label": "Ana",
        "sub": "bí mật a = 6"
      },
      "ben": {
        "label": "Ben",
        "sub": "bí mật b = 15"
      },
      "eve": {
        "label": "Eve",
        "sub": "biết p và g",
        "tag": "kẻ tấn công"
      }
    },
    "edges": {
      "a-b": "A = 8",
      "b-a": "B = 19",
      "a-e": "nghe lén",
      "b-e": "nghe lén"
    },
    "steps": [
      {
        "title": "Số công khai, số bí mật",
        "text": [
          "Sơn trở thành số học. Ai cũng biết một số nguyên tố <code>p = 23</code> và một cơ số <code>g = 5</code>. Đây là cỡ minh họa để bạn kiểm tra phép tính.",
          "Ana chọn một <b>số mũ bí mật</b> <code>a = 6</code>; Ben chọn <code>b = 15</code>. Không số nào được gửi đi."
        ],
        "metrics": [
          {
            "label": "p (minh họa)",
            "value": "23"
          },
          {
            "label": "p thật",
            "value": "2048+ bit"
          }
        ],
        "flows": [
          "p, g",
          "p, g"
        ]
      },
      {
        "title": "Pha: nâng g lên lũy thừa bí mật",
        "text": [
          "Ana tính <code>A = g^a mod p</code>: 5<sup>6</sup> = 15.625, và 15.625 mod 23 = 8. Ben được <code>B = 5^15 mod 23 = 19</code>.",
          "<b>mod p</b> chỉ giữ phần dư, nên các số không bao giờ vượt quá p và số mũ được giấu kín."
        ],
        "subs": {
          "ana": "a = 6 · A = 8",
          "ben": "b = 15 · B = 19"
        },
        "callout": [
          "5⁶ = 15.625 → mod 23 = 8",
          "5¹⁵ mod 23 = 19"
        ]
      },
      {
        "title": "Trao đổi A và B công khai",
        "text": [
          "Ana gửi 8, Ben gửi 19. Eve ghi lại cả hai. Đây là các <b>public key</b> của lần trao đổi này.",
          "Giờ Eve biết p, g, A và B: mọi thứ trừ a và b."
        ],
        "subs": {
          "eve": "biết 23, 5, 8, 19"
        },
        "flows": [
          null,
          null,
          "chép",
          "chép"
        ]
      },
      {
        "title": "Cả hai ra cùng một số",
        "text": [
          "Ana tính <code>B^a = 19^6 mod 23 = 2</code>. Ben tính <code>A^b = 8^15 mod 23 = 2</code>.",
          "Cả hai đều bằng <code>g^(a·b) mod p</code>, chỉ khác thứ tự. 2 là <b>bí mật chung</b>; hash của nó trở thành key AES."
        ],
        "takeaway": "(g^b)^a = (g^a)^b: cùng bí mật, mỗi bên tự tính.",
        "subs": {
          "ana": "19⁶ mod 23 = 2",
          "ben": "8¹⁵ mod 23 = 2"
        },
        "metrics": [
          {
            "label": "Bí mật chung",
            "value": "2"
          },
          {
            "label": "Gửi qua mạng",
            "value": "không bao giờ"
          }
        ]
      },
      {
        "title": "Eve phải đảo ngược một lũy thừa",
        "text": [
          "Để có bí mật, Eve cần a: số thỏa <code>5^a mod 23 = 8</code>. Tìm nó là bài toán <b>logarit rời rạc</b>.",
          "Với p = 23 cô chỉ việc thử cả 22 số mũ. Số minh họa gục ngay lập tức."
        ],
        "subs": {
          "eve": "tìm a: 5^a mod 23 = 8"
        },
        "metrics": [
          {
            "label": "Lần thử với p = 23",
            "value": "≤ 22"
          }
        ],
        "callout": "5, 2, 10, 4, 20, 8 ✓ → a = 6"
      },
      {
        "title": "Cỡ thật khiến nó vô vọng",
        "text": [
          "Diffie–Hellman thật dùng số nguyên tố <b>2048 bit</b> hoặc lớn hơn: một số có 617 chữ số. Kể cả thuật toán tốt nhất đã biết cũng không lấy được logarit đó trong thời gian có ích.",
          "Diffie–Hellman trên đường cong elliptic (X25519) đạt cùng độ an toàn với key nhỏ hơn nhiều."
        ],
        "takeaway": "Diffie–Hellman an toàn vì lũy thừa mod p thì dễ còn phép ngược, logarit rời rạc, thì không.",
        "subs": {
          "eve": "p có 617 chữ số: bế tắc"
        },
        "metrics": [
          {
            "label": "p (thật)",
            "value": "2048 bit"
          },
          {
            "label": "Độ an toàn",
            "value": "≈ 112 bit"
          }
        ]
      }
    ],
    "quiz": [
      {
        "q": "Lần chạy minh họa: p = 23, g = 5, a của Ana = 2, b của Ben = 3. A, giá trị Ana gửi, là bao nhiêu?",
        "options": [
          "10",
          "2",
          "25",
          "8"
        ],
        "why": "A = g^a mod p = 5² mod 23 = 25 mod 23 = 2. Phần dư sau khi chia cho p là thứ được gửi đi."
      },
      {
        "q": "Eve có p, g, A và B. Cô phải giải bài toán nào để có bí mật chung?",
        "options": [
          "Phân tích p ra thừa số nguyên tố",
          "Tìm a từ g^a mod p = A (logarit rời rạc)",
          "Đảo ngược một hàm hash",
          "Đoán thẳng key AES"
        ],
        "why": "Biết a (hoặc b) là cô tính được bí mật. Khôi phục số mũ từ g^a mod p là bài toán logarit rời rạc, bất khả thi ở 2048 bit."
      }
    ]
  },
  "mitm": {
    "title": "Man in the middle",
    "summary": "Trên một hotspot khách sạn giả, Mallory chạy một lần trao đổi Diffie–Hellman với Ana và một lần khác với Ben, rồi đọc mọi thứ ở giữa, cho đến khi Ben ký phần của mình.",
    "nodes": {
      "ana": {
        "label": "Ana",
        "sub": "gửi A"
      },
      "mal": {
        "label": "Mallory",
        "sub": "chạy hotspot",
        "tag": "kẻ tấn công"
      },
      "ben": {
        "label": "Ben",
        "sub": "gửi B"
      },
      "cert": {
        "label": "Chứng chỉ của Ben",
        "sub": "bảo đảm key ký của anh"
      }
    },
    "edges": {
      "c-a": "xác minh"
    },
    "steps": [
      {
        "title": "Nửa của Ana đi nhầm chỗ",
        "text": [
          "Ana kết nối Wi-Fi \"Hotel_Guest\". Đó là laptop của Mallory. Ana bắt đầu Diffie–Hellman với Ben và gửi giá trị A của cô.",
          "Diffie–Hellman trần là <b>không xác thực</b>: không có gì trong A hay B cho biết ai đã gửi nó."
        ],
        "metrics": [
          {
            "label": "Bằng chứng ai gửi A",
            "value": "không có"
          }
        ],
        "flows": [
          "A"
        ]
      },
      {
        "title": "Mallory đóng vai Ana",
        "text": [
          "Mallory giữ A lại và gửi cho Ben giá trị của chính cô, M, như thể nó đến từ Ana.",
          "Ben không có cách nào phân biệt M với A thật: cả hai chỉ là con số. <b>Sự đánh tráo</b> này là cốt lõi của cuộc tấn công."
        ],
        "subs": {
          "ben": "tưởng M là của Ana"
        },
        "flows": [
          "M (giả Ana)"
        ]
      },
      {
        "title": "Mallory đóng vai Ben",
        "text": [
          "Ben trả lời bằng B. Mallory giữ lại và gửi M cho Ana như thể nó là của Ben.",
          "Mỗi bên hoàn tất một <b>lần trao đổi trông bình thường</b>. Không có lỗi nào xuất hiện."
        ],
        "subs": {
          "ana": "tưởng M là của Ben"
        },
        "flows": [
          "B",
          "M (giả Ben)"
        ]
      },
      {
        "title": "Hai key, một kẻ ở giữa",
        "text": [
          "Ana chung key K1 với Mallory; Ben chung K2 với Mallory. Ana và Ben chẳng chung gì cả.",
          "Mallory giữ cả hai key: cô là <b>man in the middle</b>."
        ],
        "takeaway": "Phép toán chạy hoàn hảo. Chỉ là chạy với nhầm người.",
        "subs": {
          "ana": "key K1 (với Mallory)",
          "ben": "key K2 (với Mallory)",
          "mal": "giữ K1 và K2"
        },
        "metrics": [
          {
            "label": "Số key tạo ra",
            "value": "2"
          },
          {
            "label": "Ana và Ben chung",
            "value": "0"
          }
        ]
      },
      {
        "title": "Giải mã, đọc, mã hóa lại, chuyển tiếp",
        "text": [
          "Ana gửi một tin nhắn mã bằng K1. Mallory giải mã, đọc hoặc sửa, mã hóa lại bằng K2 rồi chuyển đi.",
          "Cả hai bên thấy một cuộc chat mã hóa chạy bình thường. Cuộc <b>chuyển tiếp</b> im lặng này có thể kéo dài hàng giờ."
        ],
        "flows": [
          "tin nhắn K1",
          "tin nhắn K2"
        ],
        "callout": "\"Mã cửa là 4417\": bị đọc, rồi chuyển tiếp"
      },
      {
        "title": "Cách sửa: Ben ký phần của mình",
        "text": [
          "Ben ký B bằng một private key dài hạn, và <b>chứng chỉ</b> của anh cho Ana biết key nào thật sự là của anh. Mallory không ký được M dưới tên Ben, nên Ana từ chối nó.",
          "Chữ ký và chứng chỉ sẽ có ở bước 10 và 11."
        ],
        "takeaway": "Trao đổi key cho bạn bí mật; chỉ xác thực mới cho biết bạn chia sẻ nó với ai.",
        "subs": {
          "ana": "từ chối M: Ben không ký",
          "ben": "ký B"
        },
        "metrics": [
          {
            "label": "Bằng chứng ai gửi B",
            "value": "chữ ký"
          }
        ],
        "flows": [
          "key của Ben",
          "M, chữ ký sai"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một lần trao đổi Diffie–Hellman hoàn tất không lỗi ở cả hai bên. Điều đó chứng minh gì?",
        "options": [
          "Không ai nghe lén",
          "Mỗi bên chung key với ai đó, không nhất thiết là với nhau",
          "Key chung dài 2048 bit",
          "Kết nối đã được xác thực"
        ],
        "why": "Man in the middle tạo ra hai lần trao đổi hoàn toàn hợp lệ. Không có chữ ký, thành công chẳng nói gì về người ở đầu bên kia."
      },
      {
        "q": "Thay đổi nào chặn được man in the middle?",
        "options": [
          "Dùng số nguyên tố p lớn hơn",
          "Chạy trao đổi hai lần",
          "Hash bí mật chung trước khi dùng",
          "Ký các giá trị DH bằng key mà bên kia xác minh được"
        ],
        "why": "Cuộc tấn công đánh tráo giá trị công khai. Chữ ký gắn với danh tính đã biết làm giá trị bị tráo lộ ra; số lớn hơn hay hash thêm thì không."
      }
    ]
  }
});
