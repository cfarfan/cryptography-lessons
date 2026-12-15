// Tiếng Việt: lessons for roadmap step 8. Translated from lessons/step08.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "rsa-keys": {
    "title": "Một cặp key RSA",
    "summary": "Với hai số nguyên tố minh họa 61 và 53, Ben dựng một cặp key RSA, Ana mã hóa 65 thành 2790, và chỉ số mũ bí mật mới biến nó trở lại.",
    "nodes": {
      "primes": {
        "label": "Số nguyên tố bí mật",
        "sub": "p = 61, q = 53"
      },
      "pub": {
        "label": "Public key",
        "sub": "n = 3233, e = 17"
      },
      "priv": {
        "label": "Private key",
        "sub": "d = 2753"
      },
      "eve": {
        "label": "Eve",
        "sub": "thấy n và e",
        "tag": "kẻ tấn công"
      },
      "ana": {
        "label": "Ana",
        "sub": "tin nhắn m = 65"
      },
      "ct": {
        "label": "Ciphertext",
        "sub": "c = 2790"
      },
      "ben": {
        "label": "Ben",
        "sub": "tạo các key"
      }
    },
    "edges": {
      "pr-pub": "n = p·q",
      "pr-priv": "qua φ",
      "pub-ana": "công bố",
      "ana-ct": "m¹⁷ mod n",
      "ct-ben": "c^d mod n"
    },
    "steps": [
      {
        "title": "Bắt đầu với hai số nguyên tố bí mật",
        "text": [
          "Ben muốn ai cũng gửi bí mật cho anh được. Anh chọn hai <b>số nguyên tố</b> ngẫu nhiên, p = 61 và q = 53, và không nói cho ai.",
          "Đây là cỡ minh họa để phép tính vừa màn hình. Số nguyên tố RSA thật mỗi số dài 1.024 bit trở lên."
        ],
        "metrics": [
          {
            "label": "p, q (minh họa)",
            "value": "61, 53"
          },
          {
            "label": "p, q thật",
            "value": "mỗi số 1.024+ bit"
          }
        ]
      },
      {
        "title": "Public key: n và e",
        "text": [
          "Ben nhân chúng: n = 61 × 53 = 3233. Với một số mũ nhỏ e = 17, cặp (n, e) là <b>public key</b> của anh.",
          "Anh có thể đăng nó ở bất cứ đâu. Phép nhân thì dễ; đi ngược từ 3233 về 61 và 53 là chiều khó."
        ],
        "metrics": [
          {
            "label": "n",
            "value": "3233"
          },
          {
            "label": "e",
            "value": "17"
          }
        ],
        "flows": [
          "61 × 53"
        ]
      },
      {
        "title": "Private key: d",
        "text": [
          "Ben tính φ = (p − 1)(q − 1) = 60 × 52 = 3120, rồi số d thỏa e·d ≡ 1 (mod φ): d = 2753.",
          "Số d đó là <b>private key</b>. Tính nó cần φ, và φ cần p và q."
        ],
        "metrics": [
          {
            "label": "φ",
            "value": "3120"
          },
          {
            "label": "d",
            "value": "2753"
          }
        ],
        "flows": [
          "φ = 3120"
        ],
        "callout": "17 × 2753 = 46.801 = 15 × 3120 + 1"
      },
      {
        "title": "Ana mã hóa bằng public key",
        "text": [
          "Ana lấy (3233, 17) và mã hóa tin nhắn m = 65: <code>c = m^e mod n</code> = 65<sup>17</sup> mod 3233 = 2790.",
          "Ai cũng làm được bước này. Đó chính là ý nghĩa của <b>mã hóa khóa công khai</b>."
        ],
        "metrics": [
          {
            "label": "m",
            "value": "65"
          },
          {
            "label": "c",
            "value": "2790"
          }
        ],
        "flows": [
          "(3233, 17)",
          "65"
        ]
      },
      {
        "title": "Chỉ Ben giải mã được",
        "text": [
          "Ben tính <code>m = c^d mod n</code> = 2790<sup>2753</sup> mod 3233 = 65. Tin nhắn đã trở lại.",
          "Nâng lên mũ e rồi mũ d tự triệt tiêu nhau vì e·d ≡ 1 (mod φ). Đây là <b>cửa sập</b> (trapdoor) của RSA."
        ],
        "takeaway": "Mã hóa bằng (n, e); giải mã bằng d. Cùng n, khác số mũ.",
        "subs": {
          "ben": "lấy lại m = 65"
        },
        "flows": [
          "d",
          "2790"
        ]
      },
      {
        "title": "Độ an toàn dựa vào phân tích thừa số",
        "text": [
          "Eve thấy n = 3233 và e = 17. Nếu cô <b>phân tích</b> được n thành 61 × 53, cô dựng lại được φ và d. Với số minh họa thì cô làm được, ngay lập tức.",
          "n thật dài 2048 đến 4096 bit (617 đến 1.234 chữ số). Chưa có cách nào đã biết phân tích được nó trong thời gian có ích."
        ],
        "takeaway": "Ai phân tích được n là có private key. n lớn giữ điều đó ngoài tầm với.",
        "subs": {
          "eve": "3233 = 61 × 53 (minh họa: dễ)"
        },
        "metrics": [
          {
            "label": "n minh họa",
            "value": "phân tích ngay"
          },
          {
            "label": "n thật",
            "value": "2048–4096 bit"
          }
        ],
        "flows": [
          "3233"
        ]
      }
    ],
    "quiz": [
      {
        "q": "RSA minh họa với p = 5, q = 11 và e = 3. n bằng bao nhiêu, φ bằng bao nhiêu?",
        "options": [
          "n = 55, φ = 40",
          "n = 16, φ = 40",
          "n = 55, φ = 54",
          "n = 40, φ = 55"
        ],
        "why": "n = p·q = 55. φ = (p − 1)(q − 1) = 4 × 10 = 40. Khi đó d là nghịch đảo của 3 mod 40, tức 27."
      },
      {
        "q": "Ben có thể công bố an toàn thứ nào trong số này?",
        "options": [
          "p và q",
          "d",
          "φ",
          "n và e"
        ],
        "why": "Public key là (n, e). Bất kỳ p, q, φ hay d nào cũng cho phép ai đó tính ra private key."
      }
    ]
  },
  "textbook-rsa": {
    "title": "RSA sách giáo khoa đã hỏng",
    "summary": "Một lá phiếu \"yes\"/\"no\" mã hóa bằng RSA thô bị bất kỳ ai đọc được, chỉ cần mã hóa cả hai đáp án bằng public key rồi so sánh; tính ngẫu nhiên của OAEP chặn điều đó.",
    "nodes": {
      "pub": {
        "label": "Public key bầu cử",
        "sub": "(n, e): ai cũng lấy được"
      },
      "voter": {
        "label": "Cử tri",
        "sub": "bầu \"yes\""
      },
      "enc": {
        "label": "Mã hóa RSA",
        "sub": "c = m^e mod n, thô"
      },
      "box": {
        "label": "Server phiếu bầu",
        "sub": "lưu c"
      },
      "eve": {
        "label": "Eve",
        "sub": "thấy phiếu trên đường",
        "tag": "kẻ tấn công"
      },
      "table": {
        "label": "Bảng đoán của Eve",
        "sub": "\"yes\" → 5c1f… · \"no\" → 0e73…"
      }
    },
    "edges": {
      "e-eve": "chép",
      "eve-t": "so sánh"
    },
    "steps": [
      {
        "title": "Phiếu bầu kín bằng RSA",
        "text": [
          "Một cuộc bầu chọn online mã hóa mỗi lá phiếu bằng RSA public key của cuộc bầu, thẳng theo công thức: <code>c = m^e mod n</code>, không padding.",
          "Đó là <b>textbook RSA</b> (RSA sách giáo khoa). Chỉ có hai tin nhắn có thể: \"yes\" và \"no\"."
        ],
        "metrics": [
          {
            "label": "Số phiếu có thể",
            "value": "2"
          }
        ],
        "flows": [
          "(n, e)",
          "\"yes\"",
          "5c1f…"
        ]
      },
      {
        "title": "Cùng phiếu, cùng ciphertext",
        "text": [
          "Không có gì ngẫu nhiên đi vào công thức. Mọi \"yes\" đều mã hóa thành đúng <code>5c1f…</code>, lần nào cũng vậy, với mọi cử tri.",
          "Textbook RSA là <b>tất định</b>."
        ],
        "flows": [
          "\"yes\"",
          "5c1f…"
        ],
        "callout": "\"yes\" → 5c1f…, lặp đi lặp lại"
      },
      {
        "title": "Eve mã hóa mọi phiếu có thể",
        "text": [
          "Public key là công khai, nên Eve tự mã hóa \"yes\" và \"no\". Hai lần mã hóa là đủ dựng cả <b>bảng đoán</b> của cô.",
          "Cô không bao giờ cần private key."
        ],
        "metrics": [
          {
            "label": "Số lần mã hóa Eve cần",
            "value": "2"
          }
        ],
        "flows": [
          "\"yes\", \"no\""
        ]
      },
      {
        "title": "Khớp, và phiếu bị lộ",
        "text": [
          "Eve chép một lá phiếu trên mạng và tra: <code>5c1f…</code> là \"yes\". Mọi lá phiếu đều đọc được theo cùng cách.",
          "Với ít tin nhắn có thể, một cipher tất định chỉ là một <b>bảng tra</b>."
        ],
        "takeaway": "Mã hóa tất định + tập tin nhắn nhỏ = không có bí mật.",
        "subs": {
          "table": "5c1f… = \"yes\" ✓"
        },
        "metrics": [
          {
            "label": "Phiếu bị đọc",
            "value": "tất cả"
          }
        ],
        "flows": [
          "5c1f…",
          "khớp: \"yes\""
        ]
      },
      {
        "title": "OAEP thêm tính ngẫu nhiên",
        "text": [
          "Padding <b>OAEP</b> trộn các byte ngẫu nhiên mới vào tin nhắn trước bước RSA. Cùng một \"yes\" giờ cho ra ciphertext khác nhau mỗi lần.",
          "Bảng của Eve không khớp gì cả, và OAEP còn chặn các mánh sửa đổi khác."
        ],
        "takeaway": "Đừng bao giờ dùng RSA thô. Mã hóa bằng RSA-OAEP (và ký bằng RSA-PSS).",
        "subs": {
          "enc": "RSA-OAEP: padding ngẫu nhiên",
          "table": "91a4… → không khớp"
        },
        "metrics": [
          {
            "label": "Cùng phiếu, cùng ciphertext",
            "value": "không bao giờ"
          }
        ],
        "flows": [
          "\"yes\"",
          "91a4…",
          "91a4…",
          "không khớp"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một bệnh viện mã hóa nhóm máu của mỗi bệnh nhân (8 giá trị có thể) bằng RSA thô dưới một key đã công bố. Đọc hết chúng khó đến đâu?",
        "options": [
          "Không thể nếu không có private key",
          "Dễ: mã hóa cả 8 giá trị rồi so sánh",
          "Cần phân tích n ra thừa số",
          "Chỉ làm được bằng máy tính lượng tử"
        ],
        "why": "RSA thô là tất định và key là công khai, nên 8 lần mã hóa cho ra một bảng tra hoàn chỉnh."
      },
      {
        "q": "OAEP thay đổi điều gì?",
        "options": [
          "Nó làm key dài hơn",
          "Nó giấu public key",
          "Nó trộn byte ngẫu nhiên vào mỗi tin nhắn, nên ciphertext không bao giờ lặp lại",
          "Nó thay RSA bằng AES"
        ],
        "why": "OAEP là padding ngẫu nhiên áp dụng trước phép RSA. Cùng tin nhắn, mỗi lần một ciphertext khác, nên đoán-rồi-so-sánh thất bại."
      }
    ]
  },
  "hybrid-encryption": {
    "title": "Mã hóa lai",
    "summary": "Để gửi một bản sao lưu 2 GB tới RSA public key của ai đó, hãy mã hóa dữ liệu bằng một key AES-GCM mới và chỉ dùng RSA để bọc key 32 byte đó.",
    "nodes": {
      "backup": {
        "label": "Sao lưu",
        "sub": "2 GB"
      },
      "aes": {
        "label": "AES-256-GCM",
        "sub": "nhanh, mọi kích thước"
      },
      "key": {
        "label": "Key AES",
        "sub": "32 byte ngẫu nhiên"
      },
      "rsa": {
        "label": "RSA-OAEP",
        "sub": "public key người nhận"
      },
      "pkg": {
        "label": "Gói đã mã hóa",
        "sub": "trống"
      },
      "rcpt": {
        "label": "Người nhận",
        "sub": "giữ private key"
      }
    },
    "edges": {
      "b-r": "cả 2 GB?"
    },
    "steps": [
      {
        "title": "RSA không chở nổi 2 GB",
        "text": [
          "Bạn phải gửi bản sao lưu 2 GB cho một đối tác chỉ đưa bạn RSA-2048 public key. RSA-OAEP với SHA-256 chứa tối đa <b>190 byte</b> mỗi phép tính.",
          "Như vậy cần hơn 10 triệu phép RSA, mỗi phép chậm hơn AES hàng nghìn lần trên cùng lượng byte."
        ],
        "metrics": [
          {
            "label": "Giới hạn RSA-2048 OAEP",
            "value": "190 byte"
          },
          {
            "label": "Số phép cần",
            "value": "> 10 triệu"
          }
        ],
        "flows": [
          "2 GB"
        ]
      },
      {
        "title": "Tạo một key AES mới",
        "text": [
          "Thay vào đó, hãy tạo một key AES 256 bit ngẫu nhiên chỉ cho bản sao lưu này: 32 byte từ một bộ sinh số ngẫu nhiên an toàn.",
          "Key dùng một lần này là <b>data key</b> (hay session key)."
        ],
        "metrics": [
          {
            "label": "Data key",
            "value": "32 byte"
          }
        ]
      },
      {
        "title": "AES-GCM mã hóa dữ liệu",
        "text": [
          "AES-256-GCM mã hóa toàn bộ 2 GB bằng data key và thêm một tag 16 byte. Có phần cứng AES thì mất khoảng một giây.",
          "Phần này gánh khối lượng lớn: tốc độ <b>đối xứng</b> cho dữ liệu lớn."
        ],
        "subs": {
          "pkg": "2 GB ciphertext + tag"
        },
        "flows": [
          "key",
          "2 GB",
          "ciphertext"
        ]
      },
      {
        "title": "RSA chỉ bọc key",
        "text": [
          "Giờ RSA-OAEP chỉ mã hóa key AES 32 byte bằng public key của người nhận. Kết quả là 256 byte: <b>key đã bọc</b>.",
          "Một phép RSA, thừa sức dưới giới hạn 190 byte."
        ],
        "takeaway": "Bất đối xứng cho key, đối xứng cho dữ liệu.",
        "subs": {
          "pkg": "2 GB ciphertext + key bọc 256 byte"
        },
        "metrics": [
          {
            "label": "Số phép RSA",
            "value": "1"
          },
          {
            "label": "Phần thêm",
            "value": "256 + 16 byte"
          }
        ],
        "flows": [
          "32 B",
          "256 B"
        ]
      },
      {
        "title": "Người nhận làm ngược lại",
        "text": [
          "Private key của người nhận mở bọc key AES; AES-GCM kiểm tra tag và giải mã 2 GB.",
          "Đây là <b>mã hóa lai</b>, mô thức đằng sau PGP, S/MIME và \"envelope encryption\" trên cloud."
        ],
        "takeaway": "Mật mã khóa công khai chuyển một bí mật nhỏ; AEAD đối xứng chuyển dữ liệu.",
        "subs": {
          "rcpt": "mở bọc key → giải mã 2 GB"
        },
        "flows": [
          "gói"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Trong mã hóa lai, RSA public key thực sự mã hóa cái gì?",
        "options": [
          "Cả file, theo từng mẩu 190 byte",
          "Chỉ một key đối xứng ngẫu nhiên",
          "Hash của file",
          "Tag AES-GCM"
        ],
        "why": "RSA bọc data key ngẫu nhiên ngắn. Bản thân dữ liệu đi qua AEAD đối xứng nhanh."
      },
      {
        "q": "Bạn gửi cùng bản sao lưu 2 GB cho ba người nhận. Cách đúng rẻ nhất là gì?",
        "options": [
          "Mã hóa bản sao lưu ba lần với ba key AES",
          "Mã hóa một lần với một key AES, rồi bọc key đó ba lần, mỗi lần bằng RSA key của một người nhận",
          "Mã hóa nó bằng RSA ba lần",
          "Gửi key AES dạng plaintext kèm file"
        ],
        "why": "Việc mã hóa khối lớn chỉ làm một lần. Mỗi người nhận chỉ cần bản bọc 256 byte riêng của cùng data key."
      }
    ]
  }
});
