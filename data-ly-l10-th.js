window.SUBJECT_DATA = window.SUBJECT_DATA || {};

(function () {
  const ly = window.SUBJECT_DATA.ly;
  if (!ly || !Array.isArray(ly.questions)) return;

  const L10_TH_QUESTIONS = [
  {
    "id": "ly-th-1",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN I. Chương 1: Mở đầu",
    "partShort": "L10 CKI TH • Ch1",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Đối tượng nghiên cứu chủ yếu của Vật lí học tập trung vào",
    "options": [
      {
        "key": "A",
        "text": "cấu tạo thành phần hóa học và phản ứng biến đổi của các chất."
      },
      {
        "key": "B",
        "text": "sự hình thành và phát triển của các loài sinh vật trên Trái Đất."
      },
      {
        "key": "C",
        "text": "quy luật biến đổi khí hậu và cấu trúc địa chất của vỏ Trái Đất."
      },
      {
        "key": "D",
        "text": "các dạng vận động của vật chất (chất, trường) và năng lượng."
      }
    ],
    "correctKey": "D",
    "explanation": "Đối tượng nghiên cứu của Vật lí là các dạng vận động của vật chất (chất, trường) và năng lượng."
  },
  {
    "id": "ly-th-2",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN I. Chương 1: Mở đầu",
    "partShort": "L10 CKI TH • Ch1",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Thành tựu nghiên cứu nào sau đây của Vật lí được ứng dụng trực tiếp trong việc chụp cộng hưởng từ (MRI) và chụp X-quang để chẩn đoán hình ảnh y khoa?",
    "options": [
      {
        "key": "A",
        "text": "Quang hình học và thấu kính hội tụ."
      },
      {
        "key": "B",
        "text": "Nhiệt động lực học và động cơ nhiệt."
      },
      {
        "key": "C",
        "text": "Vật lí hạt nhân và bức xạ điện từ."
      },
      {
        "key": "D",
        "text": "Cơ học chất lưu và thủy tĩnh học."
      }
    ],
    "correctKey": "C",
    "explanation": "Chụp MRI và chụp X-quang ứng dụng thành tựu của Vật lí hạt nhân và bức xạ điện từ."
  },
  {
    "id": "ly-th-3",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN I. Chương 1: Mở đầu",
    "partShort": "L10 CKI TH • Ch1",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Trên vỏ một thiết bị biến áp nguồn trong phòng thí nghiệm Vật lí có in kí hiệu dấu ngã (~) hoặc chữ AC. Kí hiệu này cho biết thiết bị sử dụng hoặc cung cấp",
    "options": [
      {
        "key": "A",
        "text": "dòng điện một chiều."
      },
      {
        "key": "B",
        "text": "đầu nối dây tiếp đất an toàn."
      },
      {
        "key": "C",
        "text": "cực dương của nguồn điện."
      },
      {
        "key": "D",
        "text": "dòng điện xoay chiều."
      }
    ],
    "correctKey": "D",
    "explanation": "Kí hiệu (~) hoặc AC biểu thị dòng điện xoay chiều."
  },
  {
    "id": "ly-th-4",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN I. Chương 1: Mở đầu",
    "partShort": "L10 CKI TH • Ch1",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Hành động nào sau đây vi phạm quy tắc an toàn khi thực hành thí nghiệm Vật lí?",
    "options": [
      {
        "key": "A",
        "text": "Kiểm tra dây dẫn và vỏ cách điện trước khi đóng công tắc nguồn."
      },
      {
        "key": "B",
        "text": "Tắt nguồn điện của thiết bị trước khi tháo lắp hoặc thay đổi mạch điện."
      },
      {
        "key": "C",
        "text": "Cắm trực tiếp phích cắm điện bằng tay ướt để thử nguồn điện."
      },
      {
        "key": "D",
        "text": "Đeo kính bảo hộ khi làm thí nghiệm có sử dụng tia laser hoặc hóa chất."
      }
    ],
    "correctKey": "C",
    "explanation": "Cắm phích điện bằng tay ướt rất nguy hiểm, dễ gây điện giật."
  },
  {
    "id": "ly-th-5",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN I. Chương 1: Mở đầu",
    "partShort": "L10 CKI TH • Ch1",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Phép đo nào sau đây là phép đo gián tiếp?",
    "options": [
      {
        "key": "A",
        "text": "Đo chiều dài quyển sách giáo khoa bằng thước thẳng có độ chia nhỏ nhất 1 mm."
      },
      {
        "key": "B",
        "text": "Đo khối lượng của quả nặng bằng cân đồng hồ hoặc cân điện tử."
      },
      {
        "key": "C",
        "text": "Đo thời gian rơi của vật bằng đồng hồ bấm giây hiện số."
      },
      {
        "key": "D",
        "text": "Đo tốc độ trung bình của viên bi bằng cách đo quãng đường và thời gian chuyển động."
      }
    ],
    "correctKey": "D",
    "explanation": "Đo tốc độ trung bình thông qua công thức v = s/t là phép đo gián tiếp."
  },
  {
    "id": "ly-th-6",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN I. Chương 1: Mở đầu",
    "partShort": "L10 CKI TH • Ch1",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Một học sinh dùng thước thẳng có độ chia nhỏ nhất (ĐCNN) là 1 mm để đo chiều dài một thanh kim loại. Nếu lấy sai số dụng cụ bằng một nửa ĐCNN thì sai số dụng cụ của phép đo này là",
    "options": [
      {
        "key": "A",
        "text": "1,0 mm."
      },
      {
        "key": "B",
        "text": "2,0 mm."
      },
      {
        "key": "C",
        "text": "0,1 mm."
      },
      {
        "key": "D",
        "text": "0,5 mm."
      }
    ],
    "correctKey": "D",
    "explanation": "Sai số dụng cụ bằng một nửa ĐCNN: 1 / 2 = 0,5 mm."
  },
  {
    "id": "ly-th-7",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Một vận động viên bơi lội thi đấu cự li 200 m trong bể bơi tiêu chuẩn có chiều dài 50 m (bơi 4 chiều đi và về, xuất phát và về đích tại cùng một đầu bể). Khi hoàn thành cuộc thi, quãng đường và độ lớn độ dịch chuyển của vận động viên lần lượt là",
    "options": [
      {
        "key": "A",
        "text": "0 m và 200 m."
      },
      {
        "key": "B",
        "text": "200 m và 200 m."
      },
      {
        "key": "C",
        "text": "200 m và 0 m."
      },
      {
        "key": "D",
        "text": "50 m và 0 m."
      }
    ],
    "correctKey": "C",
    "explanation": "Tổng quãng đường s = 4 × 50 = 200 m; xuất phát và về đích tại cùng một đầu bể nên độ dịch chuyển d = 0 m."
  },
  {
    "id": "ly-th-8",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Một chất điểm chuyển động trên một đường thẳng. Độ lớn độ dịch chuyển và quãng đường đi được của chất điểm bằng nhau khi chất điểm chuyển động",
    "options": [
      {
        "key": "A",
        "text": "tròn đều hết một vòng."
      },
      {
        "key": "B",
        "text": "theo quỹ đạo cong bất kì."
      },
      {
        "key": "C",
        "text": "thẳng và không đổi chiều."
      },
      {
        "key": "D",
        "text": "thẳng nhưng có một lần quay đầu."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ lớn độ dịch chuyển bằng quãng đường khi vật chuyển động thẳng và không đổi chiều."
  },
  {
    "id": "ly-th-9",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một người đi xe máy từ nhà đến siêu thị theo hướng Đông được 3 km, sau đó rẽ theo hướng Bắc đi tiếp 4 km thì đến nơi. Độ lớn độ dịch chuyển của người đó từ nhà đến siêu thị là",
    "options": [
      {
        "key": "A",
        "text": "5 km."
      },
      {
        "key": "B",
        "text": "1 km."
      },
      {
        "key": "C",
        "text": "7 km."
      },
      {
        "key": "D",
        "text": "3,5 km."
      }
    ],
    "correctKey": "A",
    "explanation": "Hai đoạn vuông góc nhau (Đông và Bắc) nên d = √(3² + 4²) = 5 km."
  },
  {
    "id": "ly-th-10",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Một ô tô đi nửa quãng đường đầu với tốc độ không đổi 40 km/h và nửa quãng đường sau với tốc độ không đổi 60 km/h. Tốc độ trung bình của ô tô trên cả quãng đường là",
    "options": [
      {
        "key": "A",
        "text": "45 km/h."
      },
      {
        "key": "B",
        "text": "52 km/h."
      },
      {
        "key": "C",
        "text": "48 km/h."
      },
      {
        "key": "D",
        "text": "50 km/h."
      }
    ],
    "correctKey": "C",
    "explanation": "v_tb = (2 · v₁ · v₂) / (v₁ + v₂) = (2 × 40 × 60) / (40 + 60) = 48 km/h."
  },
  {
    "id": "ly-th-11",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Một ca nô chạy xuôi dòng từ bến A đến bến B. Biết tốc độ của ca nô đối với nước yên lặng là 25 km/h và tốc độ của dòng nước đối với bờ sông là 5 km/h. Tốc độ của ca nô đối với bờ sông khi xuôi dòng là:",
    "options": [
      {
        "key": "A",
        "text": "25 km/h."
      },
      {
        "key": "B",
        "text": "20 km/h."
      },
      {
        "key": "C",
        "text": "125 km/h."
      },
      {
        "key": "D",
        "text": "30 km/h."
      }
    ],
    "correctKey": "D",
    "explanation": "Xuôi dòng: v = v_cn/n + v_n/b = 25 + 5 = 30 km/h."
  },
  {
    "id": "ly-th-12",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Cho đồ thị độ dịch chuyển – thời gian (d – t) của một vật chuyển động thẳng là một đường thẳng xiên góc đi lên, đi qua gốc tọa độ O(0; 0) và điểm M(4 s; 20 m). Vận tốc của vật là",
    "options": [
      {
        "key": "A",
        "text": "20 m/s."
      },
      {
        "key": "B",
        "text": "0,2 m/s."
      },
      {
        "key": "C",
        "text": "80 m/s."
      },
      {
        "key": "D",
        "text": "5 m/s."
      }
    ],
    "correctKey": "D",
    "explanation": "v = Δd / Δt = (20 − 0) / (4 − 0) = 5 m/s."
  },
  {
    "id": "ly-th-13",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Trên đồ thị độ dịch chuyển – thời gian (d – t), giai đoạn vật đứng yên tại một vị trí được biểu diễn bằng",
    "options": [
      {
        "key": "A",
        "text": "một đoạn thẳng dốc xuống cắt trục thời gian Ot."
      },
      {
        "key": "B",
        "text": "một đoạn thẳng đi qua gốc tọa độ O và chếch lên trên."
      },
      {
        "key": "C",
        "text": "một đoạn thẳng song song với trục thời gian Ot."
      },
      {
        "key": "D",
        "text": "một đoạn đường cong parabol hướng bề lõm lên trên."
      }
    ],
    "correctKey": "C",
    "explanation": "Vật đứng yên thì d không đổi theo t nên đồ thị là đoạn thẳng song song trục thời gian Ot."
  },
  {
    "id": "ly-th-14",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Trong hệ đơn vị đo lường quốc tế (SI), đơn vị của gia tốc là",
    "options": [
      {
        "key": "A",
        "text": "N/m."
      },
      {
        "key": "B",
        "text": "kg.m/s."
      },
      {
        "key": "C",
        "text": "m/s."
      },
      {
        "key": "D",
        "text": "m/s²."
      }
    ],
    "correctKey": "D",
    "explanation": "Đơn vị gia tốc trong hệ SI là m/s²."
  },
  {
    "id": "ly-th-15",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Khi một xe ô tô đang chạy trên đường thẳng thì thấy đèn đỏ phía trước, tài xế đạp phanh cho xe chuyển động thẳng chậm dần đều cho đến khi dừng hẳn. Nhận xét nào sau đây đúng về vectơ gia tốc a⃗ và vectơ vận tốc v⃗ của xe trong quá trình phanh?",
    "options": [
      {
        "key": "A",
        "text": "a⃗ và v⃗ ngược chiều nhau."
      },
      {
        "key": "B",
        "text": "a⃗ và v⃗ cùng phương, cùng chiều."
      },
      {
        "key": "C",
        "text": "a⃗ vuông góc với v⃗."
      },
      {
        "key": "D",
        "text": "a⃗ luôn bằng không vì xe đi thẳng."
      }
    ],
    "correctKey": "A",
    "explanation": "Chuyển động thẳng chậm dần đều có vectơ gia tốc ngược chiều vectơ vận tốc."
  },
  {
    "id": "ly-th-16",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Một đoàn tàu đang chạy với vận tốc 10 m/s thì tăng tốc chuyển động thẳng nhanh dần đều với gia tốc 0,5 m/s². Sau 20 s kể từ lúc tăng tốc, vận tốc của đoàn tàu là",
    "options": [
      {
        "key": "A",
        "text": "15 m/s."
      },
      {
        "key": "B",
        "text": "20 m/s."
      },
      {
        "key": "C",
        "text": "30 m/s."
      },
      {
        "key": "D",
        "text": "10 m/s."
      }
    ],
    "correctKey": "B",
    "explanation": "v = v₀ + at = 10 + 0,5 × 20 = 20 m/s."
  },
  {
    "id": "ly-th-17",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Một xe máy đang đi với vận tốc 15 m/s thì hãm phanh chuyển động thẳng chậm dần đều với gia tốc có độ lớn 2,5 m/s². Quãng đường xe đi được kể từ lúc hãm phanh đến khi dừng hẳn là",
    "options": [
      {
        "key": "A",
        "text": "90 m."
      },
      {
        "key": "B",
        "text": "30 m."
      },
      {
        "key": "C",
        "text": "22,5 m."
      },
      {
        "key": "D",
        "text": "45 m."
      }
    ],
    "correctKey": "D",
    "explanation": "v² − v₀² = 2as ⇒ s = (0 − 15²) / (2 × (−2,5)) = 45 m."
  },
  {
    "id": "ly-th-18",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Chuyển động rơi tự do của một vật là chuyển động",
    "options": [
      {
        "key": "A",
        "text": "thẳng đều theo phương thẳng đứng với gia tốc bằng không."
      },
      {
        "key": "B",
        "text": "cong parabol dưới tác dụng của trọng lực và lực cản không khí."
      },
      {
        "key": "C",
        "text": "thẳng nhanh dần đều theo phương thẳng đứng, chiều từ trên xuống dưới."
      },
      {
        "key": "D",
        "text": "thẳng chậm dần đều theo phương thẳng đứng từ trên xuống."
      }
    ],
    "correctKey": "C",
    "explanation": "Rơi tự do là chuyển động thẳng nhanh dần đều theo phương thẳng đứng, chiều từ trên xuống dưới."
  },
  {
    "id": "ly-th-19",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Trong bài thực hành đo gia tốc rơi tự do g tại phòng thí nghiệm, để giảm thiểu sai số do lực cản của không khí gây ra, ta nên chọn vật rơi có đặc điểm nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Chiếc lông chim khô thả rơi từ độ cao 1 m."
      },
      {
        "key": "B",
        "text": "Quả bóng bàn bằng nhựa rỗng, khối lượng rất nhẹ."
      },
      {
        "key": "C",
        "text": "Tờ giấy mỏng phẳng có diện tích bề mặt lớn."
      },
      {
        "key": "D",
        "text": "Viên bi bằng thép đặc, nhỏ gọn, khối lượng đủ lớn."
      }
    ],
    "correctKey": "D",
    "explanation": "Viên bi thép đặc, nhỏ gọn, khối lượng đủ lớn giúp giảm tối đa ảnh hưởng của lực cản không khí."
  },
  {
    "id": "ly-th-20",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Thả rơi tự do một hòn đá từ độ cao 45 m xuống mặt đất tại nơi có gia tốc rơi tự do g = 10 m/s². Thời gian rơi và tốc độ của hòn đá ngay trước khi chạm đất lần lượt là",
    "options": [
      {
        "key": "A",
        "text": "3 s và 30 m/s."
      },
      {
        "key": "B",
        "text": "4,5 s và 45 m/s."
      },
      {
        "key": "C",
        "text": "3 s và 15 m/s."
      },
      {
        "key": "D",
        "text": "9 s và 30 m/s."
      }
    ],
    "correctKey": "A",
    "explanation": "t = √(2h/g) = √(2×45/10) = 3 s; v = gt = 10 × 3 = 30 m/s."
  },
  {
    "id": "ly-th-21",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 21",
    "question": "Trong thí nghiệm khảo sát chuyển động ném ngang, nếu thả một viên bi từ các độ cao khác nhau trên máng nghiêng để viên bi rời khỏi mép bàn nằm ngang với các tốc độ ban đầu v₀ khác nhau (giữ nguyên độ cao mặt bàn h), thì tầm xa L của viên bi",
    "options": [
      {
        "key": "A",
        "text": "tỉ lệ thuận với tốc độ ban đầu v₀."
      },
      {
        "key": "B",
        "text": "không phụ thuộc vào tốc độ ban đầu v₀."
      },
      {
        "key": "C",
        "text": "tỉ lệ thuận với bình phương tốc độ v₀²."
      },
      {
        "key": "D",
        "text": "tỉ lệ nghịch với tốc độ ban đầu v₀."
      }
    ],
    "correctKey": "A",
    "explanation": "Tầm xa L = v₀√(2h/g); khi h không đổi thì L tỉ lệ thuận với v₀."
  },
  {
    "id": "ly-th-22",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 22",
    "question": "Một quả bóng được ném theo phương nằm ngang từ độ cao 20 m so với mặt đất với tốc độ ban đầu 15 m/s. Lấy g = 10 m/s² và bỏ qua sức cản không khí. Tầm xa của quả bóng đạt được là",
    "options": [
      {
        "key": "A",
        "text": "30 m."
      },
      {
        "key": "B",
        "text": "45 m."
      },
      {
        "key": "C",
        "text": "60 m."
      },
      {
        "key": "D",
        "text": "15 m."
      }
    ],
    "correctKey": "A",
    "explanation": "t = √(2×20/10) = 2 s ⇒ L = v₀t = 15 × 2 = 30 m."
  },
  {
    "id": "ly-th-23",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 23",
    "question": "Một máy bay bay ngang ở độ cao 80 m với tốc độ 50 m/s thả một gói hàng cứu trợ (bỏ qua sức cản không khí, lấy g = 10 m/s²). Độ lớn vận tốc của gói hàng ngay trước khi chạm đất xấp xỉ bằng",
    "options": [
      {
        "key": "A",
        "text": "50 m/s."
      },
      {
        "key": "B",
        "text": "90 m/s."
      },
      {
        "key": "C",
        "text": "40 m/s."
      },
      {
        "key": "D",
        "text": "64 m/s."
      }
    ],
    "correctKey": "D",
    "explanation": "v_x = 50 m/s; v_y = √(2gh) = √(2×10×80) = 40 m/s ⇒ v = √(50² + 40²) ≈ 64,03 m/s."
  },
  {
    "id": "ly-th-24",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN II. Chương 2: Động học",
    "partShort": "L10 CKI TH • Ch2",
    "type": "mcq",
    "numberLabel": "Câu 24",
    "question": "Trong một pha phát bóng thể thao, vận động viên đánh quả bóng rời tay ở tầm thấp với tốc độ ban đầu v₀ = 20 m/s theo phương hợp với phương ngang một góc α = 30° (chuyển động ném xiên, bỏ qua sức cản không khí). Lấy g = 10 m/s². Thời gian kể từ lúc bóng rời tay đến khi bóng đạt độ cao cực đại là",
    "options": [
      {
        "key": "A",
        "text": "1,73 s."
      },
      {
        "key": "B",
        "text": "0,5 s."
      },
      {
        "key": "C",
        "text": "1,0 s."
      },
      {
        "key": "D",
        "text": "2,0 s."
      }
    ],
    "correctKey": "C",
    "explanation": "Thời gian lên đến độ cao cực đại: t = (v₀·sin 30°) / g = (20 × 0,5) / 10 = 1,0 s."
  },
  {
    "id": "ly-th-25",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 25",
    "question": "Hai lực đồng quy có độ lớn lần lượt là F₁ = 6 N và F₂ = 8 N. Độ lớn của hợp lực F của hai lực này không thể nhận giá trị nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "10 N."
      },
      {
        "key": "B",
        "text": "16 N."
      },
      {
        "key": "C",
        "text": "2 N."
      },
      {
        "key": "D",
        "text": "14 N."
      }
    ],
    "correctKey": "B",
    "explanation": "|F₂ − F₁| ≤ F ≤ F₁ + F₂ ⇔ 2 N ≤ F ≤ 14 N ⇒ 16 N không thể là độ lớn hợp lực."
  },
  {
    "id": "ly-th-26",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 26",
    "question": "Hai lực đồng quy có độ lớn bằng nhau F₁ = F₂ = 20 N hợp với nhau một góc α = 120°. Độ lớn của hợp lực tác dụng lên vật là",
    "options": [
      {
        "key": "A",
        "text": "40 N."
      },
      {
        "key": "B",
        "text": "0 N."
      },
      {
        "key": "C",
        "text": "20 N."
      },
      {
        "key": "D",
        "text": "20√3 N."
      }
    ],
    "correctKey": "C",
    "explanation": "Hai lực bằng nhau hợp góc 120° thì F = F₁ = F₂ = 20 N."
  },
  {
    "id": "ly-th-27",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 27",
    "question": "Một xe cứu hộ dùng dây cáp kéo một ô tô trên mặt đường nằm ngang bằng lực kéo F = 2000 N theo phương hợp với phương ngang một góc α = 60°. Thành phần lực kéo theo phương ngang làm ô tô chuyển động có độ lớn là",
    "options": [
      {
        "key": "A",
        "text": "500 N."
      },
      {
        "key": "B",
        "text": "2000 N."
      },
      {
        "key": "C",
        "text": "1000√3 N."
      },
      {
        "key": "D",
        "text": "1000 N."
      }
    ],
    "correctKey": "D",
    "explanation": "F_x = F·cos 60° = 2000 × 0,5 = 1000 N."
  },
  {
    "id": "ly-th-28",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 28",
    "question": "Theo Định luật I Newton, nếu một vật đang chuyển động thẳng đều mà bỗng nhiên tất cả các lực tác dụng lên vật biến mất thì vật sẽ",
    "options": [
      {
        "key": "A",
        "text": "dừng lại ngay lập tức vì không còn lực đẩy."
      },
      {
        "key": "B",
        "text": "chuyển sang chuyển động tròn đều."
      },
      {
        "key": "C",
        "text": "tiếp tục chuyển động thẳng đều mãi mãi."
      },
      {
        "key": "D",
        "text": "chuyển động chậm dần đều rồi dừng lại."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định luật I Newton, vật đang chuyển động thẳng đều sẽ tiếp tục chuyển động thẳng đều mãi mãi."
  },
  {
    "id": "ly-th-29",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 29",
    "question": "Đại lượng vật lí nào sau đây đặc trưng cho mức quán tính của một vật?",
    "options": [
      {
        "key": "A",
        "text": "Trọng lượng riêng của vật."
      },
      {
        "key": "B",
        "text": "Vận tốc của vật."
      },
      {
        "key": "C",
        "text": "Khối lượng của vật."
      },
      {
        "key": "D",
        "text": "Thể tích của vật."
      }
    ],
    "correctKey": "C",
    "explanation": "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật."
  },
  {
    "id": "ly-th-30",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 30",
    "question": "Hành khách đang đứng trên xe buýt chuyển động thẳng đều thì xe đột ngột tăng tốc về phía trước. Theo quán tính, hành khách có xu hướng bị",
    "options": [
      {
        "key": "A",
        "text": "ngả người về phía sau."
      },
      {
        "key": "B",
        "text": "chúi người về phía trước."
      },
      {
        "key": "C",
        "text": "nghiêng người sang bên trái."
      },
      {
        "key": "D",
        "text": "nghiêng người sang bên phải."
      }
    ],
    "correctKey": "A",
    "explanation": "Xe đột ngột tăng tốc về phía trước thì theo quán tính hành khách ngả người về phía sau."
  },
  {
    "id": "ly-th-31",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 31",
    "question": "Dưới tác dụng của hợp lực không đổi có độ lớn F = 12 N, một vật có khối lượng m = 4 kg thu được gia tốc có độ lớn bằng",
    "options": [
      {
        "key": "A",
        "text": "0,33 m/s²."
      },
      {
        "key": "B",
        "text": "3 m/s²."
      },
      {
        "key": "C",
        "text": "16 m/s²."
      },
      {
        "key": "D",
        "text": "48 m/s²."
      }
    ],
    "correctKey": "B",
    "explanation": "a = F / m = 12 / 4 = 3 m/s²."
  },
  {
    "id": "ly-th-32",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 32",
    "question": "Một vật có khối lượng 2 kg đang nằm yên trên mặt sàn nằm ngang không ma sát thì chịu tác dụng của lực kéo ngang không đổi F = 5 N. Quãng đường vật đi được sau 4 s là",
    "options": [
      {
        "key": "A",
        "text": "20 m."
      },
      {
        "key": "B",
        "text": "5 m."
      },
      {
        "key": "C",
        "text": "40 m."
      },
      {
        "key": "D",
        "text": "10 m."
      }
    ],
    "correctKey": "A",
    "explanation": "a = 5 / 2 = 2,5 m/s² ⇒ s = 0,5 · a · t² = 0,5 × 2,5 × 4² = 20 m."
  },
  {
    "id": "ly-th-33",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 33",
    "question": "Khi xét cặp lực và phản lực xuất hiện trong tương tác giữa hai vật A và B theo Định luật III Newton, phát biểu nào sau đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "Lực và phản lực luôn cùng giá, cùng độ lớn, ngược chiều và đặt vào hai vật khác nhau."
      },
      {
        "key": "B",
        "text": "Lực và phản lực là hai lực cân bằng nên triệt tiêu lẫn nhau."
      },
      {
        "key": "C",
        "text": "Lực tác dụng luôn xuất hiện trước, phản lực xuất hiện sau một khoảng thời gian ngắn."
      },
      {
        "key": "D",
        "text": "Lực và phản lực có độ lớn khác nhau nếu khối lượng hai vật khác nhau."
      }
    ],
    "correctKey": "A",
    "explanation": "Lực và phản lực luôn cùng giá, cùng độ lớn, ngược chiều và đặt vào hai vật khác nhau."
  },
  {
    "id": "ly-th-34",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 34",
    "question": "Một người có trọng lượng 600 N đứng yên trên mặt sàn nằm ngang. Lực nâng (phản lực pháp tuyến) của mặt sàn tác dụng lên người này có độ lớn là",
    "options": [
      {
        "key": "A",
        "text": "0 N."
      },
      {
        "key": "B",
        "text": "1200 N."
      },
      {
        "key": "C",
        "text": "600 N."
      },
      {
        "key": "D",
        "text": "300 N."
      }
    ],
    "correctKey": "C",
    "explanation": "Người đứng yên trên sàn ngang nên phản lực cân bằng trọng lực: N = P = 600 N."
  },
  {
    "id": "ly-th-35",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 35",
    "question": "Một vận động viên nhảy cao dùng chân đạp mạnh xuống mặt đất để bật người lên cao. Lực trực tiếp đẩy vận động viên bay lên trên là",
    "options": [
      {
        "key": "A",
        "text": "lực của bàn chân vận động viên đạp xuống mặt đất."
      },
      {
        "key": "B",
        "text": "trọng lực của Trái Đất tác dụng lên vận động viên."
      },
      {
        "key": "C",
        "text": "phản lực của mặt đất tác dụng lên bàn chân vận động viên."
      },
      {
        "key": "D",
        "text": "lực cản của không khí tác dụng lên cơ thể vận động viên."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định luật III Newton, phản lực của mặt đất tác dụng lên bàn chân đẩy vận động viên bật lên."
  },
  {
    "id": "ly-th-36",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 36",
    "question": "Trọng lực tác dụng lên một vật có khối lượng m tại nơi có gia tốc rơi tự do g là lực hút của Trái Đất, có điểm đặt tại",
    "options": [
      {
        "key": "A",
        "text": "mặt tiếp xúc giữa vật và sàn."
      },
      {
        "key": "B",
        "text": "điểm cao nhất của vật."
      },
      {
        "key": "C",
        "text": "tâm của Trái Đất."
      },
      {
        "key": "D",
        "text": "trọng tâm của vật."
      }
    ],
    "correctKey": "D",
    "explanation": "Điểm đặt của trọng lực là trọng tâm của vật."
  },
  {
    "id": "ly-th-37",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 37",
    "question": "Treo một vật nặng có khối lượng 1,5 kg vào đầu dưới của một sợi dây nhẹ, không dãn, đầu trên buộc cố định vào trần nhà. Lấy g = 10 m/s². Khi vật nằm cân bằng, lực căng của sợi dây tác dụng lên vật có độ lớn là",
    "options": [
      {
        "key": "A",
        "text": "1,5 N."
      },
      {
        "key": "B",
        "text": "15 N."
      },
      {
        "key": "C",
        "text": "150 N."
      },
      {
        "key": "D",
        "text": "0 N."
      }
    ],
    "correctKey": "B",
    "explanation": "Vật cân bằng: T = P = mg = 1,5 × 10 = 15 N."
  },
  {
    "id": "ly-th-38",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 38",
    "question": "Một sợi dây nhẹ, không dãn vắt qua một ròng rọc cố định lí tưởng (bỏ qua khối lượng ròng rọc và ma sát ở trục). Nếu đầu bên trái sợi dây chịu lực kéo 25 N thì lực căng tại đầu bên phải của sợi dây có độ lớn là",
    "options": [
      {
        "key": "A",
        "text": "25 N."
      },
      {
        "key": "B",
        "text": "12,5 N."
      },
      {
        "key": "C",
        "text": "50 N."
      },
      {
        "key": "D",
        "text": "0 N."
      }
    ],
    "correctKey": "A",
    "explanation": "Dây nhẹ, không dãn qua ròng rọc lí tưởng nên lực căng dọc dây như nhau: T = 25 N."
  },
  {
    "id": "ly-th-39",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 39",
    "question": "Một thùng hàng đặt trên mặt sàn nằm ngang. Dùng lực đẩy ngang F = 40 N tác dụng vào thùng nhưng thùng vẫn đứng yên. Lực ma sát nghỉ tác dụng lên thùng lúc này có",
    "options": [
      {
        "key": "A",
        "text": "độ lớn nhỏ hơn 40 N và cùng chiều với lực đẩy."
      },
      {
        "key": "B",
        "text": "độ lớn bằng 40 N và ngược chiều với lực đẩy."
      },
      {
        "key": "C",
        "text": "độ lớn lớn hơn 40 N và hướng thẳng đứng lên trên."
      },
      {
        "key": "D",
        "text": "độ lớn bằng 0 N vì thùng chưa chuyển động."
      }
    ],
    "correctKey": "B",
    "explanation": "Thùng vẫn đứng yên nên lực ma sát nghỉ cân bằng với lực đẩy: độ lớn 40 N, ngược chiều lực đẩy."
  },
  {
    "id": "ly-th-40",
    "testGroup": "de-l10-th",
    "part": "Đề L10 2026 CKI TH • Vật lí 10 • PHẦN III. Chương 3: Động lực học",
    "partShort": "L10 CKI TH • Ch3",
    "type": "mcq",
    "numberLabel": "Câu 40",
    "question": "Một khối gỗ có khối lượng 5 kg trượt trên mặt sàn nằm ngang dưới tác dụng của lực kéo ngang F = 25 N. Biết hệ số ma sát trượt giữa khối gỗ và mặt sàn là μ = 0,2 và g = 10 m/s². Độ lớn lực ma sát trượt và gia tốc của khối gỗ lần lượt là",
    "options": [
      {
        "key": "A",
        "text": "5 N và 4 m/s²."
      },
      {
        "key": "B",
        "text": "10 N và 5 m/s²."
      },
      {
        "key": "C",
        "text": "25 N và 3 m/s²."
      },
      {
        "key": "D",
        "text": "10 N và 3 m/s²."
      }
    ],
    "correctKey": "D",
    "explanation": "F_mst = μmg = 0,2 × 5 × 10 = 10 N; gia tốc a = (F − F_mst) / m = (25 − 10) / 5 = 3 m/s²."
  }
];

  const existingIds = new Set(ly.questions.map((q) => q.id));
  L10_TH_QUESTIONS.forEach((q) => {
    if (!existingIds.has(q.id)) {
      ly.questions.push(q);
      existingIds.add(q.id);
    }
  });

  ly.testGroups = Array.isArray(ly.testGroups) ? ly.testGroups : [];
  if (!ly.testGroups.some((g) => g.id === "de-l10-th")) {
    ly.testGroups.push({
      id: "de-l10-th",
      label: "Đề L10 • 2026 CKI TH (40 câu)"
    });
  }

  ly.subtitle = "Đề cương gốc (77 câu) + 20 đề Drive (541 câu) + IPclass (464 câu) + Đề L10 2026 CKI TH (40 câu • Tổng " + ly.questions.length + " câu)";
})();
