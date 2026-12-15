// Tiếng Việt: lessons for roadmap step 1. Translated from lessons/step01.js; see scripts/i18n.js (course crypto).
Object.assign(FR_I18N.lessons, {
  "hash-fingerprint": {
    "title": "Hash là một dấu vân tay",
    "summary": "Bạn tải một file ISO Linux 4 GB và đối chiếu với SHA-256 đã công bố: 32 byte thay đổi hoàn toàn nếu chỉ một bit của file thay đổi.",
    "nodes": {
      "iso": {
        "label": "linux.iso",
        "sub": "tải về 4 GB"
      },
      "bad": {
        "label": "Bản bị hỏng",
        "sub": "lật một bit"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "hàm hash",
        "tag": "hash"
      },
      "dig": {
        "label": "Digest của bạn",
        "sub": "32 byte"
      },
      "pub": {
        "label": "Hash công bố",
        "sub": "trang release, HTTPS"
      }
    },
    "edges": {
      "i-s": "đọc 4 GB",
      "s-d": "digest",
      "p-d": "so sánh",
      "b-s": "đọc 4 GB",
      "d-i": "đảo ngược?"
    },
    "steps": [
      {
        "title": "File 4 GB này có phải bản thật?",
        "text": [
          "Bạn tải bộ cài Linux 4 GB từ một mirror. Vài bit có thể bị hỏng, hoặc mirror có thể phục vụ một file đã bị sửa.",
          "Một <b>hàm hash</b> như SHA-256 đọc từng byte và cho ra một digest ngắn: dấu vân tay của file."
        ],
        "metrics": [
          {
            "label": "Đầu vào",
            "value": "4 GB"
          },
          {
            "label": "Digest",
            "value": "32 byte"
          }
        ],
        "flows": [
          "4 GB",
          "e3b7…41fa"
        ]
      },
      {
        "title": "Cùng đầu vào, cùng digest, cỡ cố định",
        "text": [
          "Hash lại cùng file đó và bạn nhận đúng 64 ký tự hex như cũ. Hash là <b>tất định</b>.",
          "File 1 byte và file 4 GB đều cho ra 256 bit. Kích thước digest không bao giờ phụ thuộc vào đầu vào."
        ],
        "subs": {
          "dig": "256 bit · e3b7…41fa"
        },
        "flows": [
          "cùng 4 GB",
          "e3b7…41fa"
        ],
        "callout": "Lần 1: e3b7…41fa · Lần 2: e3b7…41fa"
      },
      {
        "title": "So với hash đã công bố",
        "text": [
          "Dự án công bố SHA-256 của mỗi bản release trên trang của chính họ. Bạn so digest của mình với nó.",
          "Cả 64 ký tự đều khớp, nên file của bạn giống bản release đến từng bit. Phép kiểm tra đó là xác minh <b>toàn vẹn</b>."
        ],
        "takeaway": "Digest bằng nhau, trên thực tế, nghĩa là file bằng nhau.",
        "metrics": [
          {
            "label": "Khớp",
            "value": "64 / 64 hex"
          }
        ],
        "flows": [
          "e3b7…41fa"
        ]
      },
      {
        "title": "Lật một bit, đổi nửa digest",
        "text": [
          "Giờ hash một bản sao bị lật một bit trong 32 tỷ bit. Digest mới trông chẳng liên quan gì.",
          "Khoảng một nửa trong 256 bit đầu ra thay đổi. Đây là <b>hiệu ứng thác lũ</b>: không có digest nào \"gần khớp\"."
        ],
        "subs": {
          "dig": "256 bit · 07c2…b19e"
        },
        "metrics": [
          {
            "label": "Bit đầu vào đổi",
            "value": "1 / 3,2×10¹⁰"
          },
          {
            "label": "Bit digest đổi",
            "value": "≈ 128 / 256"
          }
        ],
        "flows": [
          "lệch 1 bit",
          "07c2…b19e"
        ]
      },
      {
        "title": "Bạn không thể chạy ngược",
        "text": [
          "Ai đó có dựng lại được file 4 GB từ digest 32 byte không? Không: hash là một chiều.",
          "Tìm bất kỳ đầu vào nào cho một digest cho trước cần khoảng 2²⁵⁶ lần thử. Đó là <b>kháng tiền ảnh</b> (preimage resistance)."
        ],
        "takeaway": "Hash: cùng đầu vào, cùng digest cỡ cố định; đổi chút xíu, digest mới hoàn toàn; không có đường về.",
        "subs": {
          "dig": "256 bit · e3b7…41fa"
        },
        "metrics": [
          {
            "label": "Đảo ngược digest",
            "value": "≈ 2²⁵⁶ lần thử"
          }
        ],
        "flows": [
          "đảo ngược?"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Bạn hash một file 10 byte và một file 10 GB bằng SHA-256. Hai digest dài bao nhiêu?",
        "options": [
          "10 byte và khoảng 10 GB",
          "Cả hai đều 32 byte (256 bit)",
          "Cả hai đều 64 byte",
          "Tùy vào nội dung"
        ],
        "why": "Hàm hash luôn cho đầu ra cỡ cố định. SHA-256 cho 256 bit, hiển thị thành 64 ký tự hex."
      },
      {
        "q": "Hai bản tải về có digest chỉ khác nhau ở ký tự hex cuối cùng. Điều đó cho bạn biết gì?",
        "options": [
          "Hai file gần như giống hệt nhau",
          "Hai file khác nhau; không đọc được gì thêm từ digest",
          "Chỉ byte cuối của file là khác"
        ],
        "why": "Do hiệu ứng thác lũ, digest giống nhau không có nghĩa là file giống nhau. Digest khác chỉ cho biết đầu vào khác."
      }
    ]
  },
  "hash-collisions": {
    "title": "Va chạm và giới hạn ngày sinh",
    "summary": "Trong một phòng 23 người, có hai người trùng ngày sinh là chuyện năm ăn năm thua. Cùng phép toán đó khiến hash n bit chỉ kháng va chạm được khoảng 2^(n/2) lần thử.",
    "nodes": {
      "room": {
        "label": "Tiệc 23 người",
        "sub": "365 ngày sinh có thể"
      },
      "pairs": {
        "label": "Cặp",
        "sub": "23 × 22 / 2 = 253"
      },
      "match": {
        "label": "Trùng ngày sinh",
        "sub": "xác suất: ?"
      },
      "hash": {
        "label": "Hash n bit",
        "sub": "2ⁿ digest có thể",
        "tag": "hash"
      },
      "atk": {
        "label": "Săn va chạm",
        "sub": "hash đầu vào ngẫu nhiên",
        "tag": "kẻ tấn công"
      },
      "real": {
        "label": "Hash thực tế",
        "sub": "MD5 · 128 bit"
      }
    },
    "edges": {
      "r-p": "so tất cả",
      "p-m": "có trùng?",
      "r-m": "đoán"
    },
    "steps": [
      {
        "title": "23 người, 365 ngày sinh",
        "text": [
          "Ở một bữa tiệc 23 người, xác suất hai khách trùng ngày sinh là bao nhiêu? Đa số đoán khoảng 6%, vì 23 nhỏ so với 365.",
          "Đáp án thật gây bất ngờ, và nó là chìa khóa của <b>nghịch lý ngày sinh</b>."
        ],
        "metrics": [
          {
            "label": "Khách",
            "value": "23"
          },
          {
            "label": "Ngày",
            "value": "365"
          }
        ],
        "flows": [
          "6%?"
        ]
      },
      {
        "title": "Quan trọng là số cặp, không phải số người",
        "text": [
          "Hai khách bất kỳ đều có thể trùng, và 23 khách tạo thành 253 <b>cặp</b>. Mỗi cặp có xác suất 1 trên 365.",
          "Với ngần ấy cơ hội, xác suất có ít nhất một cặp trùng lên tới 50,7%. Đại khái: trùng xuất hiện sau khoảng √365 ≈ 19 người."
        ],
        "subs": {
          "match": "xác suất: 50,7%"
        },
        "metrics": [
          {
            "label": "Cặp",
            "value": "253"
          },
          {
            "label": "P(trùng)",
            "value": "50,7%"
          }
        ],
        "flows": [
          "253 cặp",
          "trùng!"
        ]
      },
      {
        "title": "Hash cũng có ngày sinh",
        "text": [
          "Một <b>va chạm</b> là hai đầu vào khác nhau có cùng digest. Kẻ tấn công hash các đầu vào ngẫu nhiên và chờ hai cái bất kỳ trùng nhau.",
          "Với hash n bit, việc đó mất khoảng 2<sup>n/2</sup> lần thử, căn bậc hai của 2ⁿ, giống √365 với ngày sinh."
        ],
        "takeaway": "Hash n bit chỉ cho khoảng n/2 bit kháng va chạm.",
        "metrics": [
          {
            "label": "Trúng một digest định sẵn",
            "value": "≈ 2ⁿ"
          },
          {
            "label": "Tìm cặp bất kỳ",
            "value": "≈ 2^(n/2)"
          }
        ],
        "flows": [
          "digest"
        ]
      },
      {
        "title": "MD5: 128 bit, đã bị phá",
        "text": [
          "MD5 có digest 128 bit, nên kể cả thiết kế hoàn hảo cũng chỉ kháng va chạm ở mức 2⁶⁴.",
          "Tệ hơn, năm 2004 các nhà nghiên cứu tìm ra đường tắt. Ngày nay một laptop tìm va chạm MD5 trong vài giây. MD5 đã <b>bị phá</b> cho mọi mục đích bảo mật."
        ],
        "metrics": [
          {
            "label": "Giới hạn MD5",
            "value": "2⁶⁴"
          },
          {
            "label": "Tấn công thật",
            "value": "vài giây"
          }
        ],
        "flows": [
          "vài giây"
        ]
      },
      {
        "title": "SHA-1: 160 bit, SHAttered",
        "text": [
          "SHA-1 có digest 160 bit: giới hạn 2⁸⁰. Năm 2017, tấn công <b>SHAttered</b> tạo ra hai file PDF khác nhau có cùng SHA-1.",
          "Nó tốn khoảng 2⁶³ phép tính SHA-1, khổng lồ nhưng vừa túi tiền với phần cứng tầm Google. Các trình duyệt khi đó đã dần bỏ chứng chỉ SHA-1."
        ],
        "subs": {
          "real": "SHA-1 · 160 bit"
        },
        "metrics": [
          {
            "label": "Giới hạn SHA-1",
            "value": "2⁸⁰"
          },
          {
            "label": "SHAttered (2017)",
            "value": "≈ 2⁶³"
          }
        ],
        "flows": [
          "≈ 2⁶³ công"
        ]
      },
      {
        "title": "SHA-256: 2¹²⁸ và vẫn đứng vững",
        "text": [
          "SHA-256 có digest 256 bit, nên một va chạm cần khoảng 2¹²⁸ lần thử, bằng với brute force một key 128 bit.",
          "Chưa ai biết đường tắt nào. Hãy dùng <b>SHA-256</b>, SHA-3 hoặc BLAKE2 bất cứ khi nào va chạm là vấn đề: chứng chỉ, chữ ký, ID file."
        ],
        "takeaway": "Muốn an toàn va chạm 128 bit? Bạn cần hash 256 bit.",
        "subs": {
          "hash": "256 bit · 2²⁵⁶ digest",
          "real": "SHA-256 · 256 bit"
        },
        "metrics": [
          {
            "label": "Giới hạn SHA-256",
            "value": "2¹²⁸"
          },
          {
            "label": "Tấn công đã biết",
            "value": "không có"
          }
        ],
        "flows": [
          "digest",
          "cần 2¹²⁸"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một hệ thống dùng hash 64 bit làm ID duy nhất cho file tải lên. Khoảng bao nhiêu file thì va chạm trở nên dễ xảy ra?",
        "options": [
          "Khoảng 2⁶⁴ file",
          "Khoảng 2³² file, cỡ 4 tỷ",
          "Khoảng 64 file",
          "Không bao giờ: 64 bit là dư dả"
        ],
        "why": "Theo giới hạn ngày sinh, va chạm trở nên dễ xảy ra sau khoảng 2^(n/2) phần tử: 2³² với hash 64 bit."
      },
      {
        "q": "Vì sao MD5 và SHA-1 bị coi là đã bị phá, còn SHA-256 thì không?",
        "options": [
          "Chúng tính chậm hơn",
          "Đã có tấn công va chạm thực tế với chúng; với SHA-256 thì chưa có",
          "Digest của chúng đảo ngược được ra đầu vào gốc"
        ],
        "why": "Các nhà nghiên cứu đã tạo ra đầu vào va chạm thật cho MD5 (2004) và SHA-1 (SHAttered, 2017). SHA-256 chưa có đường tắt nào dưới giới hạn ngày sinh 2¹²⁸."
      }
    ]
  },
  "proof-of-work": {
    "title": "Proof of work",
    "summary": "Thợ đào phải tìm một nonce có digest SHA-256 bắt đầu bằng 0000: trung bình khoảng 65.536 lần thử, trong khi ai cũng kiểm tra được đáp án bằng một lần hash.",
    "nodes": {
      "blk": {
        "label": "Dữ liệu block",
        "sub": "giao dịch + nonce 0"
      },
      "sha": {
        "label": "SHA-256",
        "sub": "một hash mỗi lần thử",
        "tag": "hash"
      },
      "chk": {
        "label": "Đầu là 0000?",
        "sub": "mục tiêu",
        "tag": "kiểm tra"
      },
      "ver": {
        "label": "Node bất kỳ",
        "sub": "kiểm tra đáp án"
      }
    },
    "edges": {
      "b-s": "dữ liệu + nonce",
      "s-c": "digest",
      "c-b": "không: nonce + 1"
    },
    "steps": [
      {
        "title": "Câu đố chỉ brute force giải được",
        "text": [
          "Một thợ đào muốn công bố một block. Luật: SHA-256 của block, kể cả một bộ đếm gọi là <b>nonce</b>, phải bắt đầu bằng bốn số 0 hex.",
          "Với nonce 0, digest bắt đầu bằng 8c1f. Chưa đạt."
        ],
        "metrics": [
          {
            "label": "Mục tiêu",
            "value": "0000…"
          },
          {
            "label": "Lần thử",
            "value": "1"
          }
        ],
        "flows": [
          "nonce 0",
          "8c1f…"
        ]
      },
      {
        "title": "Thử, trượt, cộng một, lặp lại",
        "text": [
          "Hash không đoán trước được, nên <b>không có đường tắt</b>: thợ đào tăng nonce lên và hash lại.",
          "Mỗi chữ số hex là 0 với xác suất 1 trên 16, nên bốn số 0 xuất hiện một lần trong 16⁴ lần thử."
        ],
        "subs": {
          "blk": "giao dịch + nonce 1, 2, 3…"
        },
        "metrics": [
          {
            "label": "Xác suất mỗi lần",
            "value": "1 / 65.536"
          },
          {
            "label": "Lần thử",
            "value": "3"
          }
        ],
        "flows": [
          "nonce 1",
          "3a07…",
          "nonce + 1"
        ]
      },
      {
        "title": "Khoảng 65.536 lần thử sau",
        "text": [
          "Trung bình mất 16⁴ = 65.536 lần thử. Trong lần chạy minh họa này, nonce 71.284 cho digest bắt đầu bằng 0000a91c.",
          "Nonce đó là <b>proof of work</b>: bằng chứng có người đã bỏ ra công tính toán thật."
        ],
        "subs": {
          "blk": "giao dịch + nonce 71.284"
        },
        "metrics": [
          {
            "label": "Trung bình",
            "value": "65.536"
          },
          {
            "label": "Lần chạy này",
            "value": "71.285"
          }
        ],
        "flows": [
          "nonce 71.284",
          "0000a91c…"
        ],
        "callout": "Tìm được 0000a91c… (minh họa)"
      },
      {
        "title": "Thêm một số 0: gấp 16 lần công",
        "text": [
          "Nâng mục tiêu lên năm số 0 thì trung bình thành 16⁵ ≈ 1 triệu lần thử; sáu số 0, khoảng 16,8 triệu.",
          "Núm vặn này là <b>độ khó</b>. Bitcoin vặn nó lên sao cho cả mạng cần khoảng 10 phút cho mỗi block."
        ],
        "subs": {
          "chk": "mục tiêu: 5 số 0"
        },
        "labels": {
          "c-b": "không: thử tiếp"
        },
        "metrics": [
          {
            "label": "4 số 0",
            "value": "65.536"
          },
          {
            "label": "5 số 0",
            "value": "1.048.576"
          },
          {
            "label": "6 số 0",
            "value": "16,8 tr"
          }
        ],
        "flows": [
          "0000f3…",
          "chưa đủ"
        ]
      },
      {
        "title": "Kiểm tra chỉ tốn một hash",
        "text": [
          "Ai cũng xác minh được công sức đó: hash block với nonce đã công bố một lần và nhìn các chữ số đầu.",
          "Khó tìm, dễ kiểm tra: chính <b>sự bất đối xứng</b> này làm proof of work hữu ích để chống spam và trong blockchain."
        ],
        "takeaway": "Proof of work: tốn kém để tìm, một hash để xác minh; mỗi số 0 hex thêm vào là gấp 16 lần công.",
        "subs": {
          "chk": "mục tiêu: 4 số 0",
          "ver": "1 hash: hợp lệ"
        },
        "metrics": [
          {
            "label": "Thợ đào",
            "value": "≈ 65.536 hash"
          },
          {
            "label": "Người kiểm",
            "value": "1 hash"
          }
        ],
        "flows": [
          "nonce 71.284"
        ]
      }
    ],
    "quiz": [
      {
        "q": "Một câu đố cần digest bắt đầu bằng 3 số 0 hex. Trung bình mất khoảng bao nhiêu lần thử?",
        "options": [
          "3",
          "48",
          "4.096",
          "65.536"
        ],
        "why": "Mỗi chữ số hex là 0 với xác suất 1/16, nên ba số 0 cần khoảng 16³ = 4.096 lần thử."
      },
      {
        "q": "Vì sao người xác minh kiểm tra proof of work rẻ đến vậy?",
        "options": [
          "Nó dùng lại GPU của thợ đào",
          "Nó chỉ hash block một lần với nonce đã cho",
          "Nó tin chữ ký của thợ đào",
          "Nó kiểm tra một mẫu ngẫu nhiên các lần thử"
        ],
        "why": "Tìm nonce cần nhiều lần thử, nhưng kiểm tra chỉ cần một hash của block với nonce đó."
      }
    ]
  }
});
