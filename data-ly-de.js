window.SUBJECT_DATA = window.SUBJECT_DATA || {};

(function () {
  const ly = window.SUBJECT_DATA.ly;
  if (!ly || !Array.isArray(ly.questions)) return;

  ly.questions.forEach((q) => {
    if (!q.testGroup) q.testGroup = "de-cuong";
  });

  const DRIVE_QUESTIONS = [
  {
    "id": "ly-de-1-p1-1",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.1) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN I. (3 điểm) Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 1 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Trong tiết thực hành Vật lí, một nhóm học sinh được yêu cầu thiết kế phương án đo độ lớn của gia tốc rơi tự do g⃗ dựa trên công thức xác định quãng đường đi được S của chuyển động thẳng biến đổi đều không có vận tốc đầu trong thời gian t: S = (1/2)gt² từ bộ thí nghiệm như hình 1. Khi thảo luận về việc chọn vật thả rơi cho bài thực hành, ý kiến nào sau đây là đúng để kết quả đo độ lớn của gia tốc rơi tự do g⃗ chính xác?",
    "options": [
      {
        "key": "A",
        "text": "Chọn một chiếc lông chim để quan sát chuyển động chậm dần."
      },
      {
        "key": "B",
        "text": "Chọn một tờ giấy phẳng vì nó nhẹ, dễ rơi."
      },
      {
        "key": "C",
        "text": "Chọn một quả bóng bàn vì nó có kích thước lớn, dễ đi qua cổng quang."
      },
      {
        "key": "D",
        "text": "Chọn một viên bi thép nhỏ, nặng để giảm thiểu tác động của lực cản không khí."
      }
    ],
    "correctKey": "D",
    "explanation": "Để phép đo gia tốc rơi tự do chính xác, sự rơi của vật phải gần với sự rơi tự do nhất (lực cản không khí rất nhỏ so với trọng lực). Vì vậy cần chọn viên bi thép nhỏ, nặng (D).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 215\" class=\"w-full max-w-[340px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"35\" y=\"190\" width=\"160\" height=\"14\" rx=\"3\" fill=\"#475569\"/>\n      <rect x=\"64\" y=\"20\" width=\"12\" height=\"170\" fill=\"#94a3b8\" stroke=\"#334155\"/>\n      <rect x=\"52\" y=\"20\" width=\"76\" height=\"8\" fill=\"#334155\"/>\n      <rect x=\"96\" y=\"28\" width=\"22\" height=\"14\" rx=\"2\" fill=\"#1e293b\"/>\n      <circle cx=\"107\" cy=\"50\" r=\"6\" fill=\"#0f172a\"/>\n      <text x=\"122\" y=\"54\" font-size=\"10\" font-weight=\"700\">(1) Bi sắt</text>\n      <text x=\"122\" y=\"38\" font-size=\"10\" font-weight=\"700\">(2) Nam châm</text>\n      <text x=\"132\" y=\"25\" font-size=\"10\" font-weight=\"700\">(3)</text>\n      <rect x=\"88\" y=\"80\" width=\"38\" height=\"14\" rx=\"3\" fill=\"#2563eb\"/>\n      <text x=\"132\" y=\"91\" font-size=\"10\" font-weight=\"700\">(4) Cổng quang 1</text>\n      <rect x=\"88\" y=\"138\" width=\"38\" height=\"14\" rx=\"3\" fill=\"#2563eb\"/>\n      <text x=\"132\" y=\"149\" font-size=\"10\" font-weight=\"700\">(5) Cổng quang 2</text>\n      <rect x=\"210\" y=\"128\" width=\"90\" height=\"58\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n      <rect x=\"222\" y=\"138\" width=\"66\" height=\"22\" rx=\"3\" fill=\"#0f172a\"/>\n      <text x=\"255\" y=\"153\" text-anchor=\"middle\" font-size=\"11\" fill=\"#38bdf8\" font-family=\"monospace\">0.318 s</text>\n      <text x=\"255\" y=\"177\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\">(6) Đồng hồ</text>\n      <text x=\"90\" y=\"185\" font-size=\"10\" font-weight=\"700\">(7) Đế đỡ</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-1-p1-2",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.1) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN I. (3 điểm) Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 1 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Gọi v₀ là vận tốc ban đầu, v là vận tốc tại thời điểm đang xét, a là gia tốc và d là độ dịch chuyển của một vật chuyển động thẳng biến đổi đều. Công thức liên hệ giữa độ dịch chuyển, vận tốc và gia tốc của chuyển động thẳng biến đổi đều là",
    "options": [
      {
        "key": "A",
        "text": "v - v₀ = 2ad."
      },
      {
        "key": "B",
        "text": "v² - v₀² = ad."
      },
      {
        "key": "C",
        "text": "v² - v₀² = 2ad."
      },
      {
        "key": "D",
        "text": "v₀² - v² = 2ad."
      }
    ],
    "correctKey": "C",
    "explanation": "Công thức độc lập với thời gian của chuyển động thẳng biến đổi đều: v² - v₀² = 2ad."
  },
  {
    "id": "ly-de-1-p1-3",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.1) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN I. (3 điểm) Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 1 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Một học sinh xuất phát từ điểm O di chuyển để đi đến trường tại điểm E (hình 2) thì độ dịch chuyển của em học sinh là",
    "options": [
      {
        "key": "A",
        "text": "2,5 km theo hướng Đông."
      },
      {
        "key": "B",
        "text": "2,0 km theo hướng Đông."
      },
      {
        "key": "C",
        "text": "1,5 km theo hướng Bắc."
      },
      {
        "key": "D",
        "text": "1,5 km theo hướng Đông."
      }
    ],
    "correctKey": "C",
    "explanation": "Trên hình 2, đoạn OE gồm 3 đoạn nhỏ hướng thẳng lên trên (hướng Bắc theo la bàn). Mỗi đoạn ứng với 0,5 km nên độ lớn độ dịch chuyển là 3 × 0,5 = 1,5 km theo hướng Bắc.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 310 205\" class=\"w-full max-w-[330px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"125\" x2=\"290\" y2=\"125\" stroke=\"#cbd5e1\" stroke-width=\"14\"/>\n      <line x1=\"155\" y1=\"15\" x2=\"155\" y2=\"195\" stroke=\"#cbd5e1\" stroke-width=\"14\"/>\n      <circle cx=\"155\" cy=\"125\" r=\"11\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <text x=\"142\" y=\"114\" font-size=\"11\" font-weight=\"700\">O</text>\n      <circle cx=\"110\" cy=\"125\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"117\" y=\"129\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0f172a\">A</text><circle cx=\"200\" cy=\"125\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"207\" y=\"129\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0f172a\">B</text><circle cx=\"155\" cy=\"95\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"162\" y=\"99\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0f172a\">C</text><circle cx=\"155\" cy=\"65\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"162\" y=\"69\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0f172a\">D</text><circle cx=\"155\" cy=\"35\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"162\" y=\"39\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0f172a\">E</text><circle cx=\"155\" cy=\"160\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"162\" y=\"164\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0f172a\">H</text>\n      <text x=\"24\" y=\"65\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">Sân vận động</text>\n      <text x=\"195\" y=\"42\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">Trường học</text>\n      <text x=\"180\" y=\"166\" font-size=\"10\" font-weight=\"700\" fill=\"#15803d\">Siêu thị</text>\n      <text x=\"45\" y=\"175\" font-size=\"10\" font-weight=\"700\">B↑ N↓ T← Đ→</text>\n      <text x=\"200\" y=\"190\" font-size=\"9.5\" fill=\"#475569\">1 khoảng = 0,5 km</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-1-p1-4",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.1) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN I. (3 điểm) Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 1 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Ví dụ nào sau đây là vận dụng kiến thức và kĩ năng Vật lí trong các lĩnh vực khác nhau của đời sống?",
    "options": [
      {
        "key": "A",
        "text": "Ứng dụng kiến thức về lực và chuyển động trong thiết kế cầu, đường."
      },
      {
        "key": "B",
        "text": "Ghi nhớ nội quy phòng học để giữ trật tự lớp học."
      },
      {
        "key": "C",
        "text": "Ứng dụng kiến thức về sự phân chia tế bào trong quá trình sinh trưởng của thực vật."
      },
      {
        "key": "D",
        "text": "Sử dụng quy tắc an toàn giao thông để điều khiển phương tiện."
      }
    ],
    "correctKey": "A",
    "explanation": "Lực và chuyển động là kiến thức Vật lí (cơ học) được vận dụng trực tiếp trong kĩ thuật xây dựng, thiết kế cầu đường (A). Câu C thuộc Sinh học, B và D thuộc nội quy/luật lệ."
  },
  {
    "id": "ly-de-1-p1-5",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.1) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN I. (3 điểm) Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 1 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Một người có trọng lượng 500 N đứng trên mặt đất. Lực mà mặt đất tác dụng lên người đó có độ lớn",
    "options": [
      {
        "key": "A",
        "text": "bằng 500 N."
      },
      {
        "key": "B",
        "text": "nhỏ hơn 500 N."
      },
      {
        "key": "C",
        "text": "lớn hơn 500 N."
      },
      {
        "key": "D",
        "text": "Chưa xác định được."
      }
    ],
    "correctKey": "A",
    "explanation": "Người đứng yên trên mặt đất nên chịu tác dụng của hai lực cân bằng là trọng lực P = 500 N và phản lực N của mặt đất. Do đó N = P = 500 N."
  },
  {
    "id": "ly-de-1-p2-1",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.2) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN I. (3 điểm) Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 1 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Trong một tiết học Vật lí, nhóm bạn thực hiện thí nghiệm đơn giản ném các quả bóng nhựa cứng theo phương ngang từ các độ cao khác nhau. Sau khi thảo luận và làm thí nghiệm, nhóm bạn rút ra kết luận: Đối với hai vật được ném ngang, vật có tầm bay xa lớn hơn nếu vật đó có",
    "options": [
      {
        "key": "A",
        "text": "thời gian rơi ngắn hơn."
      },
      {
        "key": "B",
        "text": "vận tốc đầu nhỏ hơn."
      },
      {
        "key": "C",
        "text": "vận tốc đầu và độ cao ban đầu lớn hơn."
      },
      {
        "key": "D",
        "text": "khối lượng nhỏ hơn."
      }
    ],
    "correctKey": "C",
    "explanation": "Tầm bay xa của vật ném ngang là L = v₀√(2h/g). Khi vật có cả vận tốc đầu v₀ và độ cao ban đầu h lớn hơn thì tầm bay xa L chắc chắn lớn hơn."
  },
  {
    "id": "ly-de-1-p2-2",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.2) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN I. (3 điểm) Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 1 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Một bạn học sinh đang cố gắng đẩy một chiếc hòm gỗ nặng đặt trên sàn nhà nằm ngang bằng lực đẩy theo phương song song với mặt sàn, nhưng chiếc hòm vẫn nằm yên. Chiều của lực ma sát nghỉ do mặt sàn tác dụng lên hòm lúc này",
    "options": [
      {
        "key": "A",
        "text": "hướng lên cao."
      },
      {
        "key": "B",
        "text": "cùng chiều đẩy."
      },
      {
        "key": "C",
        "text": "vuông góc với mặt tiếp xúc."
      },
      {
        "key": "D",
        "text": "ngược chiều đẩy."
      }
    ],
    "correctKey": "D",
    "explanation": "Chiếc hòm vẫn nằm yên nên theo phương ngang, lực ma sát nghỉ cân bằng với lực đẩy, do đó lực ma sát nghỉ có chiều ngược chiều đẩy."
  },
  {
    "id": "ly-de-1-p2-3",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.2) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN I. (3 điểm) Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 1 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Theo định luật III Newton thì lực và phản lực là cặp lực",
    "options": [
      {
        "key": "A",
        "text": "luôn cân bằng."
      },
      {
        "key": "B",
        "text": "xuất hiện và mất đi đồng thời."
      },
      {
        "key": "C",
        "text": "cùng phương, cùng chiều và cùng độ lớn."
      },
      {
        "key": "D",
        "text": "tác dụng vào cùng một vật."
      }
    ],
    "correctKey": "B",
    "explanation": "Theo định luật III Newton, lực và phản lực luôn xuất hiện và mất đi đồng thời, cùng phương, ngược chiều, cùng độ lớn và đặt vào hai vật khác nhau (nên không cân bằng nhau)."
  },
  {
    "id": "ly-de-1-p2-4",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.2) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN I. (3 điểm) Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 1 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Đại lượng Vật lí nào sau đây đặc trưng cho mức quán tính của một vật?",
    "options": [
      {
        "key": "A",
        "text": "Khối lượng."
      },
      {
        "key": "B",
        "text": "Gia tốc."
      },
      {
        "key": "C",
        "text": "Lực tác dụng."
      },
      {
        "key": "D",
        "text": "Vận tốc."
      }
    ],
    "correctKey": "A",
    "explanation": "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật."
  },
  {
    "id": "ly-de-1-p2-5",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.2) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN I. (3 điểm) Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 1 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Quy tắc nào sau đây sai khi học tập và nghiên cứu môn Vật lý trong phòng thí nghiệm?",
    "options": [
      {
        "key": "A",
        "text": "Tuân thủ hướng dẫn của giáo viên và nội quy phòng thí nghiệm."
      },
      {
        "key": "B",
        "text": "Bố trí dây điện thí nghiệm băng qua lối đi chính để dùng chung giữa nhiều nhóm."
      },
      {
        "key": "C",
        "text": "Kiểm tra thiết bị, phương tiện, dụng cụ thí nghiệm trước khi sử dụng."
      },
      {
        "key": "D",
        "text": "Thu dọn gọn gàng, bỏ chất thải thí nghiệm đúng nơi quy định sau khi kết thúc thí nghiệm."
      }
    ],
    "correctKey": "B",
    "explanation": "Bố trí dây điện băng qua lối đi chính gây nguy hiểm vấp ngã và mất an toàn điện, vi phạm quy tắc an toàn phòng thí nghiệm."
  },
  {
    "id": "ly-de-1-p2-6",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.2) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN I. (3 điểm) Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 1 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Trong hệ thống đo lường quốc tế SI, đơn vị của gia tốc là",
    "options": [
      {
        "key": "A",
        "text": "m/s."
      },
      {
        "key": "B",
        "text": "km/h."
      },
      {
        "key": "C",
        "text": "m.s²."
      },
      {
        "key": "D",
        "text": "m/s²."
      }
    ],
    "correctKey": "D",
    "explanation": "Đơn vị của gia tốc trong hệ SI là m/s²."
  },
  {
    "id": "ly-de-1-p2-7",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.2) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN I. (3 điểm) Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 1 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Theo định luật I Newton, nếu một vật không chịu tác dụng của lực nào hoặc chịu tác dụng của các lực có hợp lực bằng không, thì vật đang đứng yên sẽ",
    "options": [
      {
        "key": "A",
        "text": "chuyển động chậm dần rồi dừng lại."
      },
      {
        "key": "B",
        "text": "tiếp tục đứng yên."
      },
      {
        "key": "C",
        "text": "chuyển động thẳng đều."
      },
      {
        "key": "D",
        "text": "bắt đầu chuyển động nhanh dần đều."
      }
    ],
    "correctKey": "B",
    "explanation": "Theo định luật I Newton, nếu hợp lực tác dụng lên vật bằng không thì vật đang đứng yên sẽ tiếp tục đứng yên."
  },
  {
    "id": "ly-de-1-p2-8",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.2) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN II. (2 điểm) Câu trắc nghiệm đúng sai",
    "partShort": "Đề 1 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Một ô tô xuất phát lúc 6h, di chuyển trên quốc lộ theo quỹ đạo thẳng từ điểm A đến B. Hình 3 là đồ thị độ dịch chuyển - thời gian (d-t) của ô tô đó.",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Trong 5 giờ độ dịch chuyển của nó là 450 km.",
        "answer": "S",
        "explanation": "Sai. Tại t = 0, vật ở A có tọa độ d_A = 180 km (2 ô); tại t = 5 h, vật ở B có tọa độ d_B = 5 × 90 = 450 km (5 ô). Độ dịch chuyển trong 5 giờ là Δd = 450 - 180 = 270 km."
      },
      {
        "label": "b)",
        "statement": "Ô tô chuyển động thẳng đều.",
        "answer": "Đ",
        "explanation": "Đúng. Đồ thị d-t là đoạn thẳng xiên không song song với trục thời gian nên ô tô chuyển động thẳng đều."
      },
      {
        "label": "c)",
        "statement": "Tốc độ chuyển động của xe là 54 km/h.",
        "answer": "Đ",
        "explanation": "Đúng. Tốc độ v = Δd / Δt = (450 - 180) / (5 - 0) = 270 / 5 = 54 km/h."
      },
      {
        "label": "d)",
        "statement": "Ô tô đến điểm B lúc 11h.",
        "answer": "Đ",
        "explanation": "Đúng. Ô tô xuất phát lúc 6h và đi hết 5 giờ nên đến B lúc 6h + 5h = 11h."
      }
    ],
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"92.3\" y1=\"22\" x2=\"92.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"136.7\" y1=\"22\" x2=\"136.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"181.0\" y1=\"22\" x2=\"181.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"225.3\" y1=\"22\" x2=\"225.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"269.7\" y1=\"22\" x2=\"269.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"158.7\" x2=\"314\" y2=\"158.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"131.3\" x2=\"314\" y2=\"131.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"104.0\" x2=\"314\" y2=\"104.0\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"76.7\" x2=\"314\" y2=\"76.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"49.3\" x2=\"314\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (h)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (km)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"92.3\" y1=\"183.0\" x2=\"92.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"92.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1</text><line x1=\"136.7\" y1=\"183.0\" x2=\"136.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"136.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"181.0\" y1=\"183.0\" x2=\"181.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"181.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">3</text><line x1=\"225.3\" y1=\"183.0\" x2=\"225.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"225.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"269.7\" y1=\"183.0\" x2=\"269.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"269.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">5</text><line x1=\"45.0\" y1=\"158.7\" x2=\"51.0\" y2=\"158.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"162.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\"></text><line x1=\"45.0\" y1=\"131.3\" x2=\"51.0\" y2=\"131.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"134.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">180</text><line x1=\"45.0\" y1=\"104.0\" x2=\"51.0\" y2=\"104.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"107.5\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\"></text><line x1=\"45.0\" y1=\"76.7\" x2=\"51.0\" y2=\"76.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"80.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\"></text><line x1=\"45.0\" y1=\"49.3\" x2=\"51.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">450</text><line x1=\"269.7\" y1=\"49.3\" x2=\"269.7\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"269.7\" y1=\"49.3\" x2=\"48.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,131.3 269.7,49.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"131.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"269.7\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"54.0\" y=\"125.3\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"273.7\" y=\"43.3\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">B</text></svg></div>"
  },
  {
    "id": "ly-de-1-p2-9",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.2) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN II. (2 điểm) Câu trắc nghiệm đúng sai",
    "partShort": "Đề 1 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Một người công nhân đang kéo chậm một thùng hàng có khối lượng 15 kg từ mặt đất lên cao bằng hệ thống ròng rọc cố định như hình 4.",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Trọng lực tác dụng lên thùng hàng có phương thẳng đứng và chiều hướng từ dưới lên trên.",
        "answer": "S",
        "explanation": "Sai. Trọng lực có phương thẳng đứng và chiều hướng từ trên xuống dưới (hướng về tâm Trái Đất)."
      },
      {
        "label": "b)",
        "statement": "Lực căng dây tác dụng lên thùng có phương dọc theo sợi dây.",
        "answer": "Đ",
        "explanation": "Đúng. Lực căng dây luôn có phương trùng (dọc) theo sợi dây."
      },
      {
        "label": "c)",
        "statement": "Khi mệt, người công nhân giữ thùng đứng yên, lúc này độ lớn của lực căng dây bằng trọng lượng của nó.",
        "answer": "Đ",
        "explanation": "Đúng. Khi thùng đứng yên, hợp lực bằng không: P⃗ + T⃗ = 0⃗ ⇒ T = P."
      },
      {
        "label": "d)",
        "statement": "Tại đây gia tốc rơi tự do là 9,8m/s² thì trọng lượng của thùng hàng là 150N.",
        "answer": "S",
        "explanation": "Sai. Trọng lượng thùng hàng là P = m.g = 15 × 9,8 = 147 N (không phải 150 N)."
      }
    ],
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 300 180\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"20\" y=\"155\" width=\"260\" height=\"12\" fill=\"#94a3b8\"/>\n      <line x1=\"185\" y1=\"20\" x2=\"185\" y2=\"155\" stroke=\"#475569\" stroke-width=\"5\"/>\n      <line x1=\"150\" y1=\"24\" x2=\"215\" y2=\"24\" stroke=\"#475569\" stroke-width=\"5\"/>\n      <circle cx=\"165\" cy=\"40\" r=\"13\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <line x1=\"165\" y1=\"24\" x2=\"165\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <line x1=\"178\" y1=\"40\" x2=\"178\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n      <line x1=\"154\" y1=\"44\" x2=\"68\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n      <rect x=\"158\" y=\"108\" width=\"40\" height=\"34\" rx=\"3\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/>\n      <text x=\"178\" y=\"129\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\">15 kg</text>\n      <circle cx=\"58\" cy=\"116\" r=\"8\" fill=\"#0f172a\"/>\n      <line x1=\"58\" y1=\"124\" x2=\"58\" y2=\"155\" stroke=\"#0f172a\" stroke-width=\"3.5\"/>\n      <text x=\"192\" y=\"96\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">T⃗</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-1-p3-1",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.3) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN III. (2 điểm) Câu trắc nghiệm trả lời ngắn",
    "partShort": "Đề 1 • TL",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Khi sử dụng thước đo chiều dài trong các bài thí nghiệm, em dùng thước có độ chia nhỏ nhất là 1 mm. Giá trị sai số dụng cụ trong phép đo này là bao nhiêu milimet (mm)?",
    "acceptedAnswers": [
      "0,5",
      "0.5"
    ],
    "displayAnswer": "0,5",
    "placeholder": "Nhập đáp án...",
    "explanation": "Sai số dụng cụ của thước đo chiều dài thường được lấy bằng nửa độ chia nhỏ nhất: Δl_dc = ĐCNN / 2 = 1 / 2 = 0,5 mm."
  },
  {
    "id": "ly-de-1-p3-2",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.3) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN III. (2 điểm) Câu trắc nghiệm trả lời ngắn",
    "partShort": "Đề 1 • TL",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "An đi thang máy từ tầng G xuống tầng hầm cách tầng G 3,5m. Sau đó An lên tới tầng cao nhất của tòa nhà cách tầng G 35 m. Độ dịch chuyển của An trong cả chuyến đi là bao nhiêu mét (m) nếu chọn chiều dương hướng lên?",
    "acceptedAnswers": [
      "35",
      "+35"
    ],
    "displayAnswer": "35",
    "placeholder": "Nhập đáp án...",
    "explanation": "Chọn gốc tọa độ tại tầng G (x₀ = 0), chiều dương hướng lên. Vị trí cuối ở tầng cao nhất có tọa độ x = +35 m. Độ dịch chuyển d = x - x₀ = 35 - 0 = 35 m."
  },
  {
    "id": "ly-de-1-p3-3",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.3) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN III. (2 điểm) Câu trắc nghiệm trả lời ngắn",
    "partShort": "Đề 1 • TL",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Tại kỳ Sea Games 33, kình ngư Nguyễn Huy Hoàng đã xuất sắc lập kỳ tích 5 lần liên tiếp vô địch SEA Games nội dung 1500m. Dưới đây là bảng phân tích thời gian bơi của Huy Hoàng qua các chặng khác nhau. Để đạt được thành tích này, tốc độ trung bình của Huy Hoàng là bao nhiêu m/s? (Làm tròn đến hàng phần trăm)\n\n| Chặng đường | Quãng đường (m) | Thời gian mỗi chặng (s) |\n|---|---|---|\n| Chặng 1 | 500 m đầu | 302,10 |\n| Chặng 2 | 900 m giữa | 558,80 |\n| Chặng 3 | 50 m tiếp theo | 29,80 |\n| Chặng 4 | 50 m cuối | 28,88 |",
    "acceptedAnswers": [
      "1,63",
      "1.63"
    ],
    "displayAnswer": "1,63",
    "placeholder": "Nhập đáp án...",
    "explanation": "Tổng quãng đường: s = 500 + 900 + 50 + 50 = 1500 m. Tổng thời gian: t = 302,10 + 558,80 + 29,80 + 28,88 = 919,58 s. Tốc độ trung bình: v_tb = s / t = 1500 / 919,58 ≈ 1,6312 m/s ≈ 1,63 m/s."
  },
  {
    "id": "ly-de-1-p3-4",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.3) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • PHẦN III. (2 điểm) Câu trắc nghiệm trả lời ngắn",
    "partShort": "Đề 1 • TL",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Trong trận chung kết bóng đá nam Sea Games 33, thủ môn Trần Trung Kiên thực hiện một pha phát bóng mạnh bằng chân từ mặt đất để triển khai phản công nhanh cho tiền đạo. Quả bóng rời chân thủ môn với vận tốc đầu 20m/s và hợp với mặt sân một góc 45°. Với g = 9,8m/s². Sau thời gian bao nhiêu giây thì quả bóng đạt đến độ cao lớn nhất? (Làm tròn đến hàng phần trăm).",
    "acceptedAnswers": [
      "1,44",
      "1.44"
    ],
    "displayAnswer": "1,44",
    "placeholder": "Nhập đáp án...",
    "explanation": "Thành phần vận tốc ban đầu theo phương thẳng đứng: v₀y = v₀.sin45° = 20 × (√2/2) = 10√2 m/s. Tại độ cao cực đại, v_y = 0 ⇒ t = v₀y / g = 10√2 / 9,8 ≈ 1,443 s ≈ 1,44 s."
  },
  {
    "id": "ly-de-1-p3-5",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.3) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • Phần IV: (3 điểm) Tự luận",
    "partShort": "Đề 1 • TL",
    "type": "short",
    "numberLabel": "Câu 1a",
    "question": "Bạn Phương đi xe gắn máy đang chuyển động với vận tốc 10m/s trong một khu phố đông dân cư. Khi xe còn cách vạch dừng đèn đỏ một khoảng 40m, Phương bất ngờ thấy đèn tín hiệu chuyển sang màu đỏ. Phương phanh xe ngay lập tức và xe chuyển động thẳng chậm dần đều dừng lại vừa đúng vạch. Chọn chiều dương là chiều chuyển động.\na, Tính gia tốc của xe?",
    "acceptedAnswers": [
      "-1,25",
      "-1.25",
      "-1,25 m/s^2",
      "-1.25 m/s^2",
      "-1,25 m/s²",
      "-1.25 m/s²"
    ],
    "displayAnswer": "-1,25 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Ta có v₀ = 10 m/s, v = 0 m/s, d = 40 m. Áp dụng công thức v² - v₀² = 2ad ⇒ 0² - 10² = 2.a.40 ⇒ a = -100 / 80 = -1,25 m/s²."
  },
  {
    "id": "ly-de-1-p3-6",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.3) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • Phần IV: (3 điểm) Tự luận",
    "partShort": "Đề 1 • TL",
    "type": "short",
    "numberLabel": "Câu 1b",
    "question": "Bạn Phương đi xe gắn máy đang chuyển động với vận tốc 10m/s trong một khu phố đông dân cư. Khi xe còn cách vạch dừng đèn đỏ một khoảng 40m, Phương bất ngờ thấy đèn tín hiệu chuyển sang màu đỏ. Phương phanh xe ngay lập tức và xe chuyển động thẳng chậm dần đều dừng lại vừa đúng vạch. Chọn chiều dương là chiều chuyển động.\nb, Sau thời gian bao lâu thì xe dừng hẳn kể từ khi hãm phanh?",
    "acceptedAnswers": [
      "8",
      "8 s",
      "8s"
    ],
    "displayAnswer": "8 s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Từ v = v₀ + at và a = -1,25 m/s², khi xe dừng hẳn (v = 0): t = (v - v₀) / a = (0 - 10) / (-1,25) = 8 s."
  },
  {
    "id": "ly-de-1-p3-7",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.3) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • Phần IV: (3 điểm) Tự luận",
    "partShort": "Đề 1 • TL",
    "type": "short",
    "numberLabel": "Câu 2a",
    "question": "Xe ô tô con đang đi trên đường thì chết máy. Một xe tải cứu hộ lưu động đến và kéo ô tô bằng dây cáp về gara sửa chữa. Ô tô con được kéo chuyển động trên mặt đường nằm ngang từ trạng thái đứng yên, sau 100s ô tô đạt vận tốc 43,2km/h. Khối lượng ô tô là 1000 kg. Bỏ qua lực ma sát. Chọn chiều dương là chiều chuyển động.\na, Tính gia tốc của xe ô tô con?",
    "acceptedAnswers": [
      "0,12",
      "0.12",
      "0,12 m/s^2",
      "0.12 m/s^2",
      "0,12 m/s²",
      "0.12 m/s²"
    ],
    "displayAnswer": "0,12 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Đổi v = 43,2 km/h = 12 m/s; xe đi từ trạng thái đứng yên nên v₀ = 0. Gia tốc của ô tô con: a = (v - v₀) / t = (12 - 0) / 100 = 0,12 m/s²."
  },
  {
    "id": "ly-de-1-p3-8",
    "testGroup": "de-1",
    "part": "Đề 1 (Tr.3) • THPT Nguyễn Khuyến Đà Nẵng (2025–2026) • Mã 101 • Phần IV: (3 điểm) Tự luận",
    "partShort": "Đề 1 • TL",
    "type": "short",
    "numberLabel": "Câu 2b",
    "question": "Xe ô tô con đang đi trên đường thì chết máy. Một xe tải cứu hộ lưu động đến và kéo ô tô bằng dây cáp về gara sửa chữa. Ô tô con được kéo chuyển động trên mặt đường nằm ngang từ trạng thái đứng yên, sau 100s ô tô đạt vận tốc 43,2km/h. Khối lượng ô tô là 1000 kg. Bỏ qua lực ma sát. Chọn chiều dương là chiều chuyển động.\nb, Tính lực kéo của xe tải trong thời gian trên, biết dây kéo hợp với phương ngang một góc 30°?",
    "acceptedAnswers": [
      "138,56",
      "138.56",
      "138,6",
      "138.6",
      "80√3",
      "138,56 N",
      "138.56 N",
      "80√3 N ≈ 138,56 N",
      "80√3 N ≈ 138.56 N"
    ],
    "displayAnswer": "80√3 N ≈ 138,56 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Bỏ qua ma sát. Chiếu phương trình định luật II Newton lên phương ngang (chiều chuyển động): F.cos30° = m.a ⇒ F = (m.a) / cos30° = (1000 × 0,12) / (√3/2) = 240 / √3 = 80√3 ≈ 138,56 N."
  },
  {
    "id": "ly-de-2-p4-1",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.4) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Khi vật chuyển động có độ dịch chuyển d⃗ trong khoảng thời gian t. Véctơ vận tốc của vật có biểu thức là",
    "options": [
      {
        "key": "A",
        "text": "v⃗ = d⃗.t"
      },
      {
        "key": "B",
        "text": "v⃗ = d⃗ + t."
      },
      {
        "key": "C",
        "text": "v⃗ = d⃗/t."
      },
      {
        "key": "D",
        "text": "v⃗ = t/d⃗."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định nghĩa, vectơ vận tốc v⃗ = d⃗/t."
  },
  {
    "id": "ly-de-2-p4-2",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.4) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Một thuyền đi từ bến A đến bến B với vận tốc trong nước yên lặng là 5 km/h, vận tốc nước chảy là 1 km/h. Vận tốc của thuyền so với bờ khi thuyền đi xuôi dòng là",
    "options": [
      {
        "key": "A",
        "text": "4 km/h."
      },
      {
        "key": "B",
        "text": "4 m/s."
      },
      {
        "key": "C",
        "text": "6 km/h."
      },
      {
        "key": "D",
        "text": "6 m/s."
      }
    ],
    "correctKey": "C",
    "explanation": "Khi đi xuôi dòng, vận tốc thuyền so với bờ: v_tb = v_tn + v_nb = 5 + 1 = 6 km/h."
  },
  {
    "id": "ly-de-2-p4-3",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.4) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Cho đồ thị như hình 1, vị trí của xe so với điểm xuất phát của xe ở giây thứ 4 là",
    "options": [
      {
        "key": "A",
        "text": "cách điểm xuất phát 340m."
      },
      {
        "key": "B",
        "text": "cách điểm xuất phát 255m."
      },
      {
        "key": "C",
        "text": "cách điểm xuất phát 85m."
      },
      {
        "key": "D",
        "text": "cách điểm xuất phát 170m."
      }
    ],
    "correctKey": "A",
    "explanation": "Từ đồ thị hình 1, tại t = 4,0 s thì d = 340 m, nên xe cách điểm xuất phát 340 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"107.1\" y1=\"22\" x2=\"107.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"166.2\" y1=\"22\" x2=\"166.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"225.3\" y1=\"22\" x2=\"225.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"284.4\" y1=\"22\" x2=\"284.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"149.3\" x2=\"314\" y2=\"149.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"112.6\" x2=\"314\" y2=\"112.6\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"75.9\" x2=\"314\" y2=\"75.9\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"39.3\" x2=\"314\" y2=\"39.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (m)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"107.1\" y1=\"183.0\" x2=\"107.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"107.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1,0</text><line x1=\"166.2\" y1=\"183.0\" x2=\"166.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"166.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">2,0</text><line x1=\"225.3\" y1=\"183.0\" x2=\"225.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"225.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">3,0</text><line x1=\"284.4\" y1=\"183.0\" x2=\"284.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"284.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4,0</text><line x1=\"45.0\" y1=\"149.3\" x2=\"51.0\" y2=\"149.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"152.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">85</text><line x1=\"45.0\" y1=\"112.6\" x2=\"51.0\" y2=\"112.6\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"116.1\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">170</text><line x1=\"45.0\" y1=\"75.9\" x2=\"51.0\" y2=\"75.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"79.4\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">255</text><line x1=\"45.0\" y1=\"39.3\" x2=\"51.0\" y2=\"39.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"42.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">340</text><line x1=\"284.4\" y1=\"39.3\" x2=\"284.4\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"284.4\" y1=\"39.3\" x2=\"48.0\" y2=\"39.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 284.4,39.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"284.4\" cy=\"39.3\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"290.4\" y=\"37.3\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">A</text></svg></div>"
  },
  {
    "id": "ly-de-2-p4-4",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.4) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Đối tượng nghiên cứu nào sau đây thuộc lĩnh vực Vật lí?",
    "options": [
      {
        "key": "A",
        "text": "Sự sinh trưởng và phát triển của các loài trong thế giới tự nhiên."
      },
      {
        "key": "B",
        "text": "Hiện tượng quang hợp."
      },
      {
        "key": "C",
        "text": "Sự cấu tạo và biến đổi các chất."
      },
      {
        "key": "D",
        "text": "Dòng điện không đổi."
      }
    ],
    "correctKey": "D",
    "explanation": "Dòng điện không đổi thuộc đối tượng nghiên cứu của Vật lí (Điện học); A và B thuộc Sinh học, C thuộc Hóa học."
  },
  {
    "id": "ly-de-2-p4-5",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.4) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Đồ thị độ dịch chuyển – thời gian của một chuyển động thẳng như hình 2. Vận tốc của vật là",
    "options": [
      {
        "key": "A",
        "text": "7,5 km/h."
      },
      {
        "key": "B",
        "text": "20 km/h."
      },
      {
        "key": "C",
        "text": "10 km/h."
      },
      {
        "key": "D",
        "text": "12,5 km/h."
      }
    ],
    "correctKey": "C",
    "explanation": "Vận tốc là hệ số góc của đồ thị d-t: v = (50 - 20) / (4 - 1) = 30 / 3 = 10 km/h.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"101.2\" y1=\"22\" x2=\"101.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"260.8\" y1=\"22\" x2=\"260.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"158.7\" x2=\"314\" y2=\"158.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"131.3\" x2=\"314\" y2=\"131.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"49.3\" x2=\"314\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (h)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (km)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"101.2\" y1=\"183.0\" x2=\"101.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"101.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1</text><line x1=\"260.8\" y1=\"183.0\" x2=\"260.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"260.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"45.0\" y1=\"158.7\" x2=\"51.0\" y2=\"158.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"162.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"45.0\" y1=\"131.3\" x2=\"51.0\" y2=\"131.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"134.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"45.0\" y1=\"49.3\" x2=\"51.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">50</text><line x1=\"101.2\" y1=\"131.3\" x2=\"101.2\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"101.2\" y1=\"131.3\" x2=\"48.0\" y2=\"131.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"260.8\" y1=\"49.3\" x2=\"260.8\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"260.8\" y1=\"49.3\" x2=\"48.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,158.7 260.8,49.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"158.7\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"260.8\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-2-p4-6",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.4) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Trọng tâm của vật là điểm đặt của",
    "options": [
      {
        "key": "A",
        "text": "lực từ trường Trái Đất tác dụng vào vật."
      },
      {
        "key": "B",
        "text": "lực đàn hồi tác dụng vào vật."
      },
      {
        "key": "C",
        "text": "trọng lực tác dụng vào vật."
      },
      {
        "key": "D",
        "text": "lực hướng tâm tác dụng vào vật."
      }
    ],
    "correctKey": "C",
    "explanation": "Trọng tâm của vật là điểm đặt của trọng lực tác dụng lên vật."
  },
  {
    "id": "ly-de-2-p4-7",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.4) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Độ dịch chuyển và quãng đường đi được của vật có độ lớn bằng nhau khi vật",
    "options": [
      {
        "key": "A",
        "text": "chuyển động thẳng và chỉ đổi chiều 1 lần."
      },
      {
        "key": "B",
        "text": "chuyển động thẳng và chỉ đổi chiều 2 lần."
      },
      {
        "key": "C",
        "text": "chuyển động tròn."
      },
      {
        "key": "D",
        "text": "chuyển động thẳng và không đổi chiều."
      }
    ],
    "correctKey": "D",
    "explanation": "Độ lớn độ dịch chuyển bằng quãng đường đi được khi và chỉ khi vật chuyển động thẳng và không đổi chiều."
  },
  {
    "id": "ly-de-2-p4-8",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.4) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Chọn phát biểu sai ?",
    "options": [
      {
        "key": "A",
        "text": "Phép đo trực tiếp là phép so sánh trực tiếp qua dụng cụ đo."
      },
      {
        "key": "B",
        "text": "Các đại lượng vật lý luôn có thể đo trực tiếp."
      },
      {
        "key": "C",
        "text": "Phép đo gián tiếp là phép đo thông qua công thức liên hệ với các đại lượng có thể đo trực tiếp."
      },
      {
        "key": "D",
        "text": "Phép đo gián tiếp là phép đo thông qua từ hai phép đo trực tiếp trở lên."
      }
    ],
    "correctKey": "B",
    "explanation": "Phát biểu B sai vì nhiều đại lượng vật lí không thể đo trực tiếp mà phải đo gián tiếp thông qua công thức liên hệ với các đại lượng đo trực tiếp."
  },
  {
    "id": "ly-de-2-p5-1",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.5) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Khi vật 1 tác dụng lên vật 2 một lực F⃗₁₂ thì vật 2 cũng tác dụng trở lại vật 1 một lực F⃗₂₁. Hệ thức nào sau đây đúng?",
    "options": [
      {
        "key": "A",
        "text": "|F⃗₂₁| < |F⃗₁₂|."
      },
      {
        "key": "B",
        "text": "F⃗₂₁ = -F⃗₁₂."
      },
      {
        "key": "C",
        "text": "|F⃗₂₁| > |F⃗₁₂|."
      },
      {
        "key": "D",
        "text": "F⃗₂₁ = F⃗₁₂."
      }
    ],
    "correctKey": "B",
    "explanation": "Theo định luật III Newton, lực và phản lực cùng phương, ngược chiều, cùng độ lớn: F⃗₂₁ = -F⃗₁₂."
  },
  {
    "id": "ly-de-2-p5-2",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.5) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Kí hiệu AC hoặc dấu \"~\" mang ý nghĩa là",
    "options": [
      {
        "key": "A",
        "text": "dòng điện 1 chiều"
      },
      {
        "key": "B",
        "text": "dòng điện xoay chiều."
      },
      {
        "key": "C",
        "text": "cực âm."
      },
      {
        "key": "D",
        "text": "cực dương"
      }
    ],
    "correctKey": "B",
    "explanation": "AC (Alternating Current) hoặc dấu \"~\" kí hiệu dòng điện xoay chiều (còn DC hoặc dấu \"-\" là dòng điện một chiều)."
  },
  {
    "id": "ly-de-2-p5-3",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.5) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Câu nào sau đây sai khi nói về lực căng dây?",
    "options": [
      {
        "key": "A",
        "text": "Lực căng có thể là lực kéo hoặc lực nén."
      },
      {
        "key": "B",
        "text": "Lực căng có phương trùng với chính sợi dây, chiều hướng từ hai đầu vào phần giữa của dây."
      },
      {
        "key": "C",
        "text": "Lực căng dây có điểm đặt là điểm mà đầu dây tiếp xúc với vật."
      },
      {
        "key": "D",
        "text": "Lực căng dây có bản chất là lực đàn hồi."
      }
    ],
    "correctKey": "A",
    "explanation": "Sợi dây chỉ chịu lực kéo, không thể đẩy/nén vật nên lực căng dây luôn là lực kéo. Do đó câu A sai."
  },
  {
    "id": "ly-de-2-p5-4",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.5) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Gia tốc là một đại lượng",
    "options": [
      {
        "key": "A",
        "text": "vectơ, cho biết sự thay đổi nhanh chậm của chuyển động."
      },
      {
        "key": "B",
        "text": "đại số, cho biết tính chất không đổi của vận tốc."
      },
      {
        "key": "C",
        "text": "đại số, cho biết sự thay đổi nhanh chậm của chuyển động."
      },
      {
        "key": "D",
        "text": "vectơ, cho biết sự thay đổi nhanh chậm của vận tốc."
      }
    ],
    "correctKey": "D",
    "explanation": "Gia tốc a⃗ = Δv⃗/Δt là đại lượng vectơ đặc trưng cho sự thay đổi nhanh hay chậm của vận tốc."
  },
  {
    "id": "ly-de-2-p5-5",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.5) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Một vật bắt đầu chuyển động từ điểm O đến điểm A, sau đó chuyển động về điểm B (hình 3). Quãng đường và độ dịch chuyển của vật tương ứng bằng",
    "options": [
      {
        "key": "A",
        "text": "8m; -8m."
      },
      {
        "key": "B",
        "text": "2m; -2m."
      },
      {
        "key": "C",
        "text": "2m; 2m."
      },
      {
        "key": "D",
        "text": "8m; -2m."
      }
    ],
    "correctKey": "D",
    "explanation": "Quãng đường: s = OA + AB = 3 + |(-2) - 3| = 3 + 5 = 8 m. Độ dịch chuyển: d = x_B - x_O = -2 - 0 = -2 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 440 96\" class=\"w-full max-w-[440px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"28\" y1=\"54\" x2=\"418\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"424,54 416,50 416,58\" fill=\"#0f172a\"/><text x=\"426\" y=\"72\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\">x (m)</text><line x1=\"38.0\" y1=\"49\" x2=\"38.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"38.0\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">-2</text><line x1=\"110.8\" y1=\"49\" x2=\"110.8\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"110.8\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">-1</text><line x1=\"183.6\" y1=\"49\" x2=\"183.6\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"183.6\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">0</text><line x1=\"256.4\" y1=\"49\" x2=\"256.4\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"256.4\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">1</text><line x1=\"329.2\" y1=\"49\" x2=\"329.2\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"329.2\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">2</text><line x1=\"402.0\" y1=\"49\" x2=\"402.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"402.0\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">3</text><circle cx=\"38.0\" cy=\"54\" r=\"4\" fill=\"#dc2626\"/><text x=\"38.0\" y=\"34\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">B</text><circle cx=\"183.6\" cy=\"54\" r=\"4\" fill=\"#dc2626\"/><text x=\"183.6\" y=\"34\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">O</text><circle cx=\"402.0\" cy=\"54\" r=\"4\" fill=\"#dc2626\"/><text x=\"402.0\" y=\"34\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">A</text></svg></div>"
  },
  {
    "id": "ly-de-2-p5-6",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.5) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Hãy chọn đáp án đúng.\nNếu một vật đang chuyển động mà tất cả các lực tác dụng vào nó bỗng nhiên ngừng tác dụng thì",
    "options": [
      {
        "key": "A",
        "text": "Vật chuyển động thẳng đều."
      },
      {
        "key": "B",
        "text": "Vật lập tức dừng lại."
      },
      {
        "key": "C",
        "text": "Vật chuyển động chậm dần rồi dừng lại."
      },
      {
        "key": "D",
        "text": "Vật chuyển động chậm dần trong một thời gian, sau đó sẽ chuyển động thẳng đều."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật I Newton, vật đang chuyển động mà không còn chịu lực tác dụng thì sẽ tiếp tục chuyển động thẳng đều."
  },
  {
    "id": "ly-de-2-p5-7",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.5) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Khi một ô tô đột ngột tăng tốc thì người ngồi trong xe",
    "options": [
      {
        "key": "A",
        "text": "chúi người về phía trước."
      },
      {
        "key": "B",
        "text": "ngả người sang bên cạnh."
      },
      {
        "key": "C",
        "text": "ngả người về sau."
      },
      {
        "key": "D",
        "text": "dừng lại ngay."
      }
    ],
    "correctKey": "C",
    "explanation": "Do quán tính, phần thân trên của người có xu hướng giữ nguyên vận tốc cũ trong khi xe đột ngột tăng tốc về phía trước nên người bị ngả về sau."
  },
  {
    "id": "ly-de-2-p5-8",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.5) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • A. TRẮC NGHIỆM - PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 2 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Chọn ý sai. Lực và phản lực",
    "options": [
      {
        "key": "A",
        "text": "cùng độ lớn."
      },
      {
        "key": "B",
        "text": "là hai lực trực đối."
      },
      {
        "key": "C",
        "text": "ngược chiều nhau."
      },
      {
        "key": "D",
        "text": "có thể tác dụng vào cùng một vật."
      }
    ],
    "correctKey": "D",
    "explanation": "Lực và phản lực luôn tác dụng lên hai vật khác nhau, không bao giờ tác dụng vào cùng một vật. Do đó D sai."
  },
  {
    "id": "ly-de-2-p5-9",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.5) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • PHẦN II. CÂU TRẮC NGHIỆM ĐÚNG SAI",
    "partShort": "Đề 2 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Một ô tô tải đang chạy trên đường thẳng với vận tốc 18km/h thì tăng dần đều vận tốc. Sau 20s ô tô đạt được vận tốc 54km/h.",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Gia tốc của ô tô được xác định bằng biểu thức a = (v - v₀).t.",
        "answer": "S",
        "explanation": "Sai. Công thức đúng là a = (v - v₀) / t."
      },
      {
        "label": "b)",
        "statement": "Trong quá trình chuyển động kể từ lúc tăng tốc thì vectơ gia tốc cùng hướng với vectơ vận tốc.",
        "answer": "Đ",
        "explanation": "Đúng. Ô tô chuyển động thẳng nhanh dần đều nên a⃗ cùng hướng với v⃗."
      },
      {
        "label": "c)",
        "statement": "Gia tốc của ô tô là 0,5m/s².",
        "answer": "Đ",
        "explanation": "Đúng. Đổi v₀ = 18 km/h = 5 m/s, v = 54 km/h = 15 m/s ⇒ a = (15 - 5) / 20 = 0,5 m/s²."
      },
      {
        "label": "d)",
        "statement": "Vận tốc ô tô đạt được sau 40s kể từ khi tăng tốc là 20m/s.",
        "answer": "S",
        "explanation": "Sai. Vận tốc sau 40 s là v₂ = v₀ + a.t₂ = 5 + 0,5 × 40 = 25 m/s."
      }
    ]
  },
  {
    "id": "ly-de-2-p5-10",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.5) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • PHẦN II. CÂU TRẮC NGHIỆM ĐÚNG SAI",
    "partShort": "Đề 2 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Một vật được thả rơi tự do từ độ cao 20 m xuống đất, lấy g = 10 m/s².",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Vật chuyển động nhanh dần đều.",
        "answer": "Đ",
        "explanation": "Đúng. Rơi tự do là chuyển động thẳng nhanh dần đều không vận tốc đầu."
      },
      {
        "label": "b)",
        "statement": "Vận tốc của vật được xác định theo công thức v = s/t.",
        "answer": "S",
        "explanation": "Sai. Công thức vận tốc rơi tự do là v = g.t (s/t là tốc độ trung bình)."
      },
      {
        "label": "c)",
        "statement": "Thời gian vật rơi là 2 s.",
        "answer": "Đ",
        "explanation": "Đúng. t = √(2h/g) = √(2×20/10) = 2 s."
      },
      {
        "label": "d)",
        "statement": "Vận tốc của vật vừa chạm đất là 20 m/s.",
        "answer": "Đ",
        "explanation": "Đúng. v = g.t = 10 × 2 = 20 m/s (hoặc √(2gh) = √(2×10×20) = 20 m/s)."
      }
    ]
  },
  {
    "id": "ly-de-2-p5-11",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.5) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • PHẦN II. CÂU TRẮC NGHIỆM ĐÚNG SAI",
    "partShort": "Đề 2 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 3",
    "lead": "Cho hai lực đồng quy có độ lớn F₁ = 16N, F₂ = 12N",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Độ lớn hợp hai lực nằm trong khoảng 4N đến 28N.",
        "answer": "Đ",
        "explanation": "Đúng. |F₁ - F₂| ≤ F ≤ F₁ + F₂ ⇒ 4 N ≤ F ≤ 28 N."
      },
      {
        "label": "b)",
        "statement": "Nếu hai lực cùng phương cùng chiều thì độ lớn hợp lực bằng 4N.",
        "answer": "S",
        "explanation": "Sai. Nếu cùng phương cùng chiều thì F = F₁ + F₂ = 16 + 12 = 28 N (4 N là trường hợp ngược chiều)."
      },
      {
        "label": "c)",
        "statement": "Độ lớn hợp lực là 27,07N thì góc hợp bởi hai lực F⃗₁ và F⃗₂ là 30°.",
        "answer": "Đ",
        "explanation": "Đúng. Với α = 30°: F = √(16² + 12² + 2×16×12×cos30°) = √(400 + 192√3) ≈ 27,066 N ≈ 27,07 N."
      },
      {
        "label": "d)",
        "statement": "Để góc hợp bởi hai lực F⃗₁ và F⃗₂ là 90° thì độ lớn của hợp lực là 22N.",
        "answer": "S",
        "explanation": "Sai. Khi α = 90°: F = √(16² + 12²) = √400 = 20 N."
      }
    ]
  },
  {
    "id": "ly-de-2-p6-1",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.6) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • PHẦN III. CÂU TRẮC NGHIỆM TRẢ LỜI NGẮN",
    "partShort": "Đề 2 • TL",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Một máy bay chở hàng đang bay ngang ở độ cao 500 m với vận tốc 100 m/s thì thả một gói hàng cứu trợ xuống một làng đang bị lũ lụt. Lấy g = 10 m/s² và bỏ qua sức cản của không khí.\nTính tầm xa của gói hàng (tính theo đơn vị m).",
    "acceptedAnswers": [
      "1000",
      "1000 m",
      "1000m"
    ],
    "displayAnswer": "1000",
    "placeholder": "Nhập đáp án...",
    "explanation": "Thời gian rơi của gói hàng: t = √(2h/g) = √(2×500/10) = 10 s. Tầm xa: L = v₀.t = 100 × 10 = 1000 m."
  },
  {
    "id": "ly-de-2-p6-2",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.6) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • PHẦN III. CÂU TRẮC NGHIỆM TRẢ LỜI NGẮN",
    "partShort": "Đề 2 • TL",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Một máy bay chở hàng đang bay ngang ở độ cao 500 m với vận tốc 100 m/s thì thả một gói hàng cứu trợ xuống một làng đang bị lũ lụt. Lấy g = 10 m/s² và bỏ qua sức cản của không khí.\nTính vận tốc của gói hàng khi vừa chạm đất (tính theo đơn vị m/s). Kết quả lấy đến chữ số hàng đơn vị.",
    "acceptedAnswers": [
      "141",
      "141 m/s",
      "141m/s"
    ],
    "displayAnswer": "141",
    "placeholder": "Nhập đáp án...",
    "explanation": "Khi chạm đất, v_x = v₀ = 100 m/s, v_y = g.t = 10 × 10 = 100 m/s. Vận tốc chạm đất: v = √(v_x² + v_y²) = √(100² + 100²) = 100√2 ≈ 141,42 m/s. Làm tròn đến chữ số hàng đơn vị được 141 m/s."
  },
  {
    "id": "ly-de-2-p6-3",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.6) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • B. TỰ LUẬN",
    "partShort": "Đề 2 • TL",
    "type": "short",
    "numberLabel": "Bài Tự luận a",
    "question": "Một vật có khối lượng 5 kg đang đặt trên mặt sàn nằm ngang thì được kéo chuyển động bởi một lực F⃗ có độ lớn 22,5 N và có phương song song với mặt sàn. Cho hệ số ma sát trượt giữa vật và sàn là 0,25. Lấy g = 10 m/s².\na) Tính gia tốc của vật.",
    "acceptedAnswers": [
      "2",
      "2 m/s^2",
      "2m/s^2",
      "2 m/s²"
    ],
    "displayAnswer": "2 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Phản lực N = P = m.g = 5 × 10 = 50 N. Lực ma sát trượt: F_ms = μ.N = 0,25 × 50 = 12,5 N. Gia tốc của vật theo định luật II Newton: a = (F - F_ms) / m = (22,5 - 12,5) / 5 = 2 m/s²."
  },
  {
    "id": "ly-de-2-p6-4",
    "testGroup": "de-2",
    "part": "Đề 2 (Tr.6) • THPT Nguyễn Khuyến Quảng Nam (2024–2025) • Mã 102 • B. TỰ LUẬN",
    "partShort": "Đề 2 • TL",
    "type": "short",
    "numberLabel": "Bài Tự luận b",
    "question": "Một vật có khối lượng 5 kg đang đặt trên mặt sàn nằm ngang thì được kéo chuyển động bởi một lực F⃗ có độ lớn 22,5 N và có phương song song với mặt sàn. Cho hệ số ma sát trượt giữa vật và sàn là 0,25. Lấy g = 10 m/s².\nb) Sau thời gian 2s thì lực F⃗ ngừng tác dụng. Tính quãng đường tổng cộng mà vật đi được trên sàn.",
    "acceptedAnswers": [
      "7,2",
      "7.2",
      "7,2 m",
      "7.2 m",
      "7,2m",
      "7.2m"
    ],
    "displayAnswer": "7,2 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Giai đoạn 1 (2 s đầu, a₁ = 2 m/s²): s₁ = (1/2)a₁t₁² = 0,5 × 2 × 2² = 4 m; vận tốc cuối giai đoạn 1 là v₁ = a₁t₁ = 2 × 2 = 4 m/s. Giai đoạn 2 (sau khi lực F⃗ ngừng tác dụng, chỉ còn lực ma sát cản trở): a₂ = -F_ms / m = -μg = -2,5 m/s². Vật đi thêm đến khi dừng (v₂ = 0): s₂ = (0 - v₁²) / (2a₂) = -16 / (-5) = 3,2 m. Tổng quãng đường: s = s₁ + s₂ = 4 + 3,2 = 7,2 m."
  },
  {
    "id": "ly-de-3-p7-1",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.7) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Biển báo [hình biển báo lối thoát hiểm] mang ý nghĩa:",
    "options": [
      {
        "key": "A",
        "text": "Phải rời khỏi đây ngay."
      },
      {
        "key": "B",
        "text": "Lối đi vào phòng thí nghiệm."
      },
      {
        "key": "C",
        "text": "Lối thoát hiểm."
      },
      {
        "key": "D",
        "text": "Phòng thực hành ở bên trái."
      }
    ],
    "correctKey": "C",
    "explanation": "Đây là biển báo chỉ dẫn lối thoát hiểm trong phòng thí nghiệm và tòa nhà.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 flex justify-center\">\n      <svg viewBox=\"0 0 180 86\" class=\"w-44 h-auto block\" xmlns=\"http://www.w3.org/2000/svg\">\n        <rect x=\"4\" y=\"4\" width=\"172\" height=\"78\" rx=\"8\" fill=\"#15803d\" stroke=\"#14532d\" stroke-width=\"2.5\"/>\n        <rect x=\"14\" y=\"14\" width=\"38\" height=\"58\" fill=\"#ffffff\" rx=\"2\"/>\n        <polygon points=\"88,43 60,43 72,30 65,24 44,43 65,62 72,56 60,43\" fill=\"#ffffff\"/>\n        <circle cx=\"122\" cy=\"24\" r=\"7\" fill=\"#ffffff\"/>\n        <path d=\"M118 33 L105 45 L97 44 M118 35 L134 42 L144 37 M118 35 L112 52 L100 66 M112 52 L127 56 L133 69\" stroke=\"#ffffff\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-3-p7-2",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.7) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Vật có khối lượng m thu được gia tốc a khi chịu tác dụng của lực F⃗ thì hệ thức nào sau đây đúng?",
    "options": [
      {
        "key": "A",
        "text": "-F⃗ = ma⃗"
      },
      {
        "key": "B",
        "text": "F⃗ = ma"
      },
      {
        "key": "C",
        "text": "F⃗ = -ma⃗"
      },
      {
        "key": "D",
        "text": "F⃗ = ma⃗"
      }
    ],
    "correctKey": "D",
    "explanation": "Theo định luật II Newton, biểu thức vectơ đúng là F⃗ = ma⃗."
  },
  {
    "id": "ly-de-3-p7-3",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.7) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Một ngọn đèn có khối lượng 0,5 kg được treo dưới trần nhà bằng một sợi dây. Lấy g = 9,8 m/s². Dây chỉ chịu được lực căng lớn nhất là 4 N. Nếu treo ngọn đèn này vào một đầu dây thì lực căng sợi dây là",
    "options": [
      {
        "key": "A",
        "text": "9,8 N và sợi dây sẽ bị đứt."
      },
      {
        "key": "B",
        "text": "4,9 N và sợi dây sẽ bị đứt."
      },
      {
        "key": "C",
        "text": "4,9 N và sợi dây không bị đứt."
      },
      {
        "key": "D",
        "text": "9,8 N và sợi dây không bị đứt."
      }
    ],
    "correctKey": "B",
    "explanation": "Trọng lượng của đèn là P = m.g = 0,5 × 9,8 = 4,9 N. Để giữ đèn, lực căng dây cần bằng 4,9 N > 4 N (giới hạn chịu lực của dây) nên sợi dây sẽ bị đứt."
  },
  {
    "id": "ly-de-3-p7-4",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.7) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Một người có trọng lượng 500N đứng trên mặt đất. Lực mà mặt đất tác dụng lên người đó có độ lớn",
    "options": [
      {
        "key": "A",
        "text": "bằng 500N."
      },
      {
        "key": "B",
        "text": "bé hơn 500N."
      },
      {
        "key": "C",
        "text": "lớn hơn 500N."
      },
      {
        "key": "D",
        "text": "phụ thuộc vào nơi mà người đó đứng trên Trái Đất."
      }
    ],
    "correctKey": "A",
    "explanation": "Người đứng yên trên mặt đất nên phản lực mặt đất tác dụng lên người cân bằng với trọng lượng của người và có độ lớn bằng 500 N."
  },
  {
    "id": "ly-de-3-p7-5",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.7) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Muốn cho một chất điểm cân bằng thì hợp lực của các lực tác dụng lên nó phải",
    "options": [
      {
        "key": "A",
        "text": "bằng không."
      },
      {
        "key": "B",
        "text": "không đổi."
      },
      {
        "key": "C",
        "text": "thay đổi."
      },
      {
        "key": "D",
        "text": "khác không."
      }
    ],
    "correctKey": "A",
    "explanation": "Điều kiện cân bằng của chất điểm là hợp lực của tất cả các lực tác dụng lên nó phải bằng không."
  },
  {
    "id": "ly-de-3-p7-6",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.7) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Độ dịch chuyển của một vật là",
    "options": [
      {
        "key": "A",
        "text": "quỹ đạo chuyển động của vật."
      },
      {
        "key": "B",
        "text": "đại lượng vectơ hoặc vô hướng."
      },
      {
        "key": "C",
        "text": "đại lượng vectơ nối vị trí điểm đầu đến điểm cuối của chuyển động."
      },
      {
        "key": "D",
        "text": "đại lượng vô hướng."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ dịch chuyển là đại lượng vectơ cho biết độ dài và hướng của sự thay đổi vị trí, nối từ điểm đầu đến điểm cuối của chuyển động."
  },
  {
    "id": "ly-de-3-p7-7",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.7) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Lực ma sát trượt",
    "options": [
      {
        "key": "A",
        "text": "tỉ lệ nghịch với hệ số ma sát giữa vật và bề mặt tiếp xúc."
      },
      {
        "key": "B",
        "text": "phụ thuộc vào độ lớn của áp lực."
      },
      {
        "key": "C",
        "text": "chỉ xuất hiện khi vật đang chuyển động chậm dần."
      },
      {
        "key": "D",
        "text": "phụ thuộc vào diện tích mặt tiếp xúc."
      }
    ],
    "correctKey": "B",
    "explanation": "Công thức lực ma sát trượt F_mst = μ_t.N: tỉ lệ thuận với hệ số ma sát trượt và độ lớn áp lực N, không phụ thuộc vào diện tích mặt tiếp xúc."
  },
  {
    "id": "ly-de-3-p7-8",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.7) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Bản tin dự báo thời tiết như sau: “Dự báo trong 24 giờ tới, bão di chuyển theo hướng tây bắc, mỗi giờ đi được 10-15km”. Đại lượng nào được nhắc đến trong bản tin trên?",
    "options": [
      {
        "key": "A",
        "text": "Tốc độ trung bình."
      },
      {
        "key": "B",
        "text": "Vận tốc trung bình."
      },
      {
        "key": "C",
        "text": "Vận tốc tức thời."
      },
      {
        "key": "D",
        "text": "Tốc độ tức thời."
      }
    ],
    "correctKey": "B",
    "explanation": "Bản tin cho biết cả hướng di chuyển (tây bắc) và độ lớn trung bình mỗi giờ trong khoảng thời gian 24 giờ, do đó đại lượng được nhắc đến là vận tốc trung bình."
  },
  {
    "id": "ly-de-3-p7-9",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.7) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Ở gần Trái Đất, trọng lực không có đặc điểm nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Độ lớn không đổi."
      },
      {
        "key": "B",
        "text": "Điểm đặt tại trọng tâm của vật."
      },
      {
        "key": "C",
        "text": "Chiều từ trên xuống dưới."
      },
      {
        "key": "D",
        "text": "Phương thẳng đứng."
      }
    ],
    "correctKey": "A",
    "explanation": "Trọng lực có phương thẳng đứng, chiều từ trên xuống dưới, điểm đặt tại trọng tâm vật. Độ lớn P = mg phụ thuộc vào gia tốc rơi tự do g (thay đổi theo độ cao và vĩ độ) nên không có đặc điểm 'độ lớn không đổi' ở mọi vị trí gần Trái Đất."
  },
  {
    "id": "ly-de-3-p7-10",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.7) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Cho đồ thị độ dịch chuyển – thời gian của một vật như hình. Chọn phát biểu đúng.",
    "options": [
      {
        "key": "A",
        "text": "Vật đang chuyển động thẳng đều theo chiều âm."
      },
      {
        "key": "B",
        "text": "Vật đang đứng yên."
      },
      {
        "key": "C",
        "text": "Vật chuyển động thẳng đều theo chiều dương rồi đổi chiều chuyển động ngược lại."
      },
      {
        "key": "D",
        "text": "Vật đang chuyển động thẳng đều theo chiều dương."
      }
    ],
    "correctKey": "B",
    "explanation": "Độ dịch chuyển d không đổi theo thời gian (đường thẳng song song trục Ot) chứng tỏ v = 0, vật đang đứng yên.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 260 140\" class=\"w-full max-w-[240px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"40\" y1=\"115\" x2=\"235\" y2=\"115\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"238,115 230,111 230,119\" fill=\"#0f172a\"/>\n        <line x1=\"40\" y1=\"115\" x2=\"40\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"40,14 36,22 44,22\" fill=\"#0f172a\"/>\n        <text x=\"230\" y=\"131\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">t</text>\n        <text x=\"24\" y=\"24\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">d</text>\n        <text x=\"27\" y=\"124\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">O</text>\n        <line x1=\"40\" y1=\"55\" x2=\"215\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-3-p8-1",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.8) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Đồ thị nào trong các hình sau đây cho thấy vật chịu tác dụng của những lực không cân bằng nhau?",
    "options": [
      {
        "key": "A",
        "text": "Hình 1."
      },
      {
        "key": "B",
        "text": "Hình 3."
      },
      {
        "key": "C",
        "text": "Hình 4."
      },
      {
        "key": "D",
        "text": "Hình 2."
      }
    ],
    "correctKey": "C",
    "explanation": "Vật chịu tác dụng của các lực không cân bằng khi hợp lực khác 0, tức gia tốc a ≠ 0. Hình 1 (v = 0), Hình 2 (v không đổi), Hình 3 (v không đổi) đều có a = 0. Chỉ Hình 4 có a > 0 không đổi (hợp lực khác 0).",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 560 135\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Hình 1: d-t ngang -->\n        <g transform=\"translate(8,6)\">\n          <rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"112\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"22\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"44\" x2=\"104\" y2=\"44\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n          <text x=\"11\" y=\"22\" font-size=\"11\" font-weight=\"700\">d</text>\n          <text x=\"108\" y=\"84\" font-size=\"11\" font-weight=\"700\">t</text>\n          <text x=\"12\" y=\"98\" font-size=\"10\">O</text>\n          <text x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình 1</text>\n        </g>\n        <!-- Hình 2: d-t xiên -->\n        <g transform=\"translate(146,6)\">\n          <rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"112\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"22\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"98\" y2=\"28\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n          <text x=\"11\" y=\"22\" font-size=\"11\" font-weight=\"700\">d</text>\n          <text x=\"108\" y=\"84\" font-size=\"11\" font-weight=\"700\">t</text>\n          <text x=\"12\" y=\"98\" font-size=\"10\">O</text>\n          <text x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình 2</text>\n        </g>\n        <!-- Hình 3: v-t ngang -->\n        <g transform=\"translate(284,6)\">\n          <rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"112\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"22\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"44\" x2=\"104\" y2=\"44\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n          <text x=\"11\" y=\"22\" font-size=\"11\" font-weight=\"700\">v</text>\n          <text x=\"108\" y=\"84\" font-size=\"11\" font-weight=\"700\">t</text>\n          <text x=\"12\" y=\"98\" font-size=\"10\">O</text>\n          <text x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình 3</text>\n        </g>\n        <!-- Hình 4: a-t ngang khác 0 -->\n        <g transform=\"translate(422,6)\">\n          <rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"112\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"22\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"44\" x2=\"104\" y2=\"44\" stroke=\"#dc2626\" stroke-width=\"2.2\"/>\n          <text x=\"11\" y=\"22\" font-size=\"11\" font-weight=\"700\">a</text>\n          <text x=\"108\" y=\"84\" font-size=\"11\" font-weight=\"700\">t</text>\n          <text x=\"12\" y=\"98\" font-size=\"10\">O</text>\n          <text x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình 4</text>\n        </g>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-3-p8-2",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.8) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Các lực cân bằng là các lực",
    "options": [
      {
        "key": "A",
        "text": "tác dụng đồng thời vào một vật thì không gây ra gia tốc cho vật."
      },
      {
        "key": "B",
        "text": "khác nhau về độ lớn, ngược chiều và tác dụng vào một vật."
      },
      {
        "key": "C",
        "text": "bằng nhau về độ lớn, ngược chiều và tác dụng vào hai vật khác nhau."
      },
      {
        "key": "D",
        "text": "bằng nhau về độ lớn và tác dụng vào hai vật khác nhau."
      }
    ],
    "correctKey": "A",
    "explanation": "Các lực cân bằng khi tác dụng đồng thời vào cùng một vật có hợp lực bằng không nên không gây ra gia tốc cho vật."
  },
  {
    "id": "ly-de-3-p8-3",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.8) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Đâu là phương trình vận tốc của một vật chuyển động thẳng chậm dần đều, với v là vận tốc của vật, t là thời gian vật chuyển động? Chọn chiều dương là chiều chuyển động.",
    "options": [
      {
        "key": "A",
        "text": "v = 10 + 5t + 2t²."
      },
      {
        "key": "B",
        "text": "v = 5t"
      },
      {
        "key": "C",
        "text": "v = 20 - 0,5t²."
      },
      {
        "key": "D",
        "text": "v = 15 - 3t."
      }
    ],
    "correctKey": "D",
    "explanation": "Phương trình vận tốc chuyển động thẳng biến đổi đều có dạng bậc nhất theo thời gian v = v₀ + at. Chuyển động chậm dần đều theo chiều dương cần v₀ > 0 và a < 0, phù hợp với v = 15 - 3t (v₀ = 15, a = -3)."
  },
  {
    "id": "ly-de-3-p8-4",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.8) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Đối tượng nghiên cứu nào sau đây không thuộc lĩnh vực Vật lí?",
    "options": [
      {
        "key": "A",
        "text": "Vũ trụ (các hành tinh, ngôi sao...)."
      },
      {
        "key": "B",
        "text": "Vật chất và sự vận động, năng lượng."
      },
      {
        "key": "C",
        "text": "Trái Đất."
      },
      {
        "key": "D",
        "text": "Phương trình phản ứng của các chất trong tự nhiên."
      }
    ],
    "correctKey": "D",
    "explanation": "Phương trình phản ứng hóa học của các chất thuộc lĩnh vực Hóa học, không thuộc Vật lí."
  },
  {
    "id": "ly-de-3-p8-5",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.8) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Lực tổng hợp của hai lực đồng quy có độ lớn lớn nhất khi hai lực thành phần",
    "options": [
      {
        "key": "A",
        "text": "cùng phương, cùng chiều."
      },
      {
        "key": "B",
        "text": "vuông góc với nhau."
      },
      {
        "key": "C",
        "text": "hợp với nhau một góc khác không."
      },
      {
        "key": "D",
        "text": "cùng phương, ngược chiều."
      }
    ],
    "correctKey": "A",
    "explanation": "Độ lớn hợp lực F_max = F₁ + F₂ đạt được khi hai lực thành phần cùng phương, cùng chiều (góc α = 0°)."
  },
  {
    "id": "ly-de-3-p8-6",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.8) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Trong chuyển động thẳng biến đổi đều, véc tơ gia tốc của vật có",
    "options": [
      {
        "key": "A",
        "text": "hướng và độ lớn thay đổi."
      },
      {
        "key": "B",
        "text": "hướng không đổi, độ lớn thay đổi."
      },
      {
        "key": "C",
        "text": "hướng và độ lớn không đổi."
      },
      {
        "key": "D",
        "text": "hướng không đổi, độ lớn không đổi."
      }
    ],
    "correctKey": "C",
    "explanation": "Trong chuyển động thẳng biến đổi đều, vectơ gia tốc a⃗ là hằng số nên có hướng và độ lớn không đổi (C). (Lưu ý: đề gốc in lỗi phương án D trùng nghĩa với C, đáng lẽ D là 'hướng thay đổi, độ lớn không đổi')."
  },
  {
    "id": "ly-de-3-p8-7",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.8) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Quán tính là tính chất của các vật có",
    "options": [
      {
        "key": "A",
        "text": "xu hướng bảo toàn vận tốc của chúng."
      },
      {
        "key": "B",
        "text": "xu hướng giữ nguyên tốc độ chuyển động của chúng."
      },
      {
        "key": "C",
        "text": "xu hướng giữ nguyên trạng thái chuyển động thẳng đều."
      },
      {
        "key": "D",
        "text": "tính ì, chống lại sự chuyển động."
      }
    ],
    "correctKey": "A",
    "explanation": "Quán tính là tính chất của mọi vật có xu hướng bảo toàn vận tốc của chúng (cả về hướng và độ lớn)."
  },
  {
    "id": "ly-de-3-p8-8",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.8) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Bạn Minh thực hiện một hành trình trên một đường thẳng như hình vẽ. Chọn chiều dương là chiều từ nhà đến trường. Khi đi từ nhà đến trường,",
    "options": [
      {
        "key": "A",
        "text": "độ dịch chuyển bằng -1000 m."
      },
      {
        "key": "B",
        "text": "sau đó quay về chợ thì quãng đường bằng 1200 m."
      },
      {
        "key": "C",
        "text": "sau đó quay về chợ thì độ dịch chuyển bằng -8000 m."
      },
      {
        "key": "D",
        "text": "quãng đường bằng -1000 m."
      }
    ],
    "correctKey": "B",
    "explanation": "Đi từ Nhà (0 m) đến Trường học (1000 m) được 1000 m, sau đó quay về Chợ (800 m) đi thêm 200 m. Tổng quãng đường đi được là 1000 + 200 = 1200 m (B). (Độ dịch chuyển lúc đó là +800 m; quãng đường không âm).",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 520 110\" class=\"w-full max-w-[500px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"35\" y1=\"68\" x2=\"485\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n        <polygon points=\"490,68 480,63 480,73\" fill=\"#0f172a\"/>\n        <!-- Ticks: 0, 200, 400, 600, 800, 1000 -->\n        <g stroke=\"#0f172a\" stroke-width=\"1.6\">\n          <line x1=\"50\" y1=\"62\" x2=\"50\" y2=\"74\"/>\n          <line x1=\"132\" y1=\"62\" x2=\"132\" y2=\"74\"/>\n          <line x1=\"214\" y1=\"62\" x2=\"214\" y2=\"74\"/>\n          <line x1=\"296\" y1=\"62\" x2=\"296\" y2=\"74\"/>\n          <line x1=\"378\" y1=\"62\" x2=\"378\" y2=\"74\"/>\n          <line x1=\"460\" y1=\"62\" x2=\"460\" y2=\"74\"/>\n        </g>\n        <text x=\"50\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">0 m</text>\n        <text x=\"132\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\">200 m</text>\n        <text x=\"214\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\">400 m</text>\n        <text x=\"296\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\">600 m</text>\n        <text x=\"378\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">800 m</text>\n        <text x=\"460\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">1000 m</text>\n        <!-- Labels -->\n        <rect x=\"24\" y=\"20\" width=\"52\" height=\"28\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\"/>\n        <text x=\"50\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#1e3a8a\">Nhà</text>\n        <rect x=\"352\" y=\"20\" width=\"52\" height=\"28\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/>\n        <text x=\"378\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#92400e\">Chợ</text>\n        <rect x=\"422\" y=\"20\" width=\"76\" height=\"28\" rx=\"6\" fill=\"#fee2e2\" stroke=\"#dc2626\"/>\n        <text x=\"460\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#991b1b\">Trường học</text>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-3-p8-9",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.8) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Tốc độ trung bình của một chuyển động cho biết",
    "options": [
      {
        "key": "A",
        "text": "mốc thời gian đã được chọn."
      },
      {
        "key": "B",
        "text": "mức độ nhanh, chậm của chuyển động."
      },
      {
        "key": "C",
        "text": "thời gian chuyển động dài hay ngắn."
      },
      {
        "key": "D",
        "text": "hình dạng quỹ đạo chuyển động."
      }
    ],
    "correctKey": "B",
    "explanation": "Tốc độ trung bình v_tb = s/t đặc trưng cho mức độ nhanh hay chậm của chuyển động."
  },
  {
    "id": "ly-de-3-p9-1",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Bếp từ là thiết bị có ứng dụng kiến thức Vật lí nào sau đây là chủ yếu?",
    "options": [
      {
        "key": "A",
        "text": "Cơ học"
      },
      {
        "key": "B",
        "text": "Từ học"
      },
      {
        "key": "C",
        "text": "Nhiệt học"
      },
      {
        "key": "D",
        "text": "Quang học."
      }
    ],
    "correctKey": "B",
    "explanation": "Bếp từ hoạt động chủ yếu dựa trên hiện tượng cảm ứng điện từ (dòng điện Fu-cô sinh nhiệt ở đáy nồi), thuộc lĩnh vực Từ học."
  },
  {
    "id": "ly-de-3-p9-2",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 21",
    "question": "Hình bên là đồ thị độ dịch chuyển - thời gian của hai vật chuyển động thẳng ngược hướng. Tỉ lệ tốc độ của hai vật v_A / v_B là",
    "options": [
      {
        "key": "A",
        "text": "1:1."
      },
      {
        "key": "B",
        "text": "2:1."
      },
      {
        "key": "C",
        "text": "1:4"
      },
      {
        "key": "D",
        "text": "4:1."
      }
    ],
    "correctKey": "A",
    "explanation": "Tốc độ vật A: v_A = (6 - 0) / (1,5 - 0) = 4 km/h. Vật B bắt đầu chuyển động từ t = 0,5 h tại d = 10 km đến t = 1,5 h tại d = 6 km nên tốc độ v_B = |6 - 10| / (1,5 - 0,5) = 4 / 1 = 4 km/h. Vậy v_A / v_B = 4 / 4 = 1:1.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"121.9\" y1=\"22\" x2=\"121.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"195.8\" y1=\"22\" x2=\"195.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"269.7\" y1=\"22\" x2=\"269.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"156.2\" x2=\"314\" y2=\"156.2\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"126.4\" x2=\"314\" y2=\"126.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"96.5\" x2=\"314\" y2=\"96.5\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"66.7\" x2=\"314\" y2=\"66.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"36.9\" x2=\"314\" y2=\"36.9\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (h)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (km)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"121.9\" y1=\"183.0\" x2=\"121.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"121.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0,5</text><line x1=\"195.8\" y1=\"183.0\" x2=\"195.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"195.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1</text><line x1=\"269.7\" y1=\"183.0\" x2=\"269.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"269.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1,5</text><line x1=\"45.0\" y1=\"156.2\" x2=\"51.0\" y2=\"156.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"159.7\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"45.0\" y1=\"126.4\" x2=\"51.0\" y2=\"126.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"129.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"45.0\" y1=\"96.5\" x2=\"51.0\" y2=\"96.5\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"100.0\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"45.0\" y1=\"66.7\" x2=\"51.0\" y2=\"66.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"70.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"45.0\" y1=\"36.9\" x2=\"51.0\" y2=\"36.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"40.4\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"269.7\" y1=\"96.5\" x2=\"269.7\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"269.7\" y1=\"96.5\" x2=\"48.0\" y2=\"96.5\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 269.7,96.5\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"269.7\" cy=\"96.5\" r=\"3.2\" fill=\"#2563eb\"/><polyline points=\"48.0,36.9 121.9,36.9 269.7,96.5\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"36.9\" r=\"3.2\" fill=\"#dc2626\"/><circle cx=\"121.9\" cy=\"36.9\" r=\"3.2\" fill=\"#dc2626\"/><circle cx=\"269.7\" cy=\"96.5\" r=\"3.2\" fill=\"#dc2626\"/><text x=\"229.3\" y=\"123.5\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">d_A</text><text x=\"157.4\" y=\"42.8\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">d_B</text></svg></div>"
  },
  {
    "id": "ly-de-3-p9-3",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 22",
    "question": "Một vật có khối lượng m đang chuyển động với vận tốc v không đổi tại nơi có gia tốc trọng trường g. Độ lớn tổng hợp lực F tác dụng vào vật lúc đó được tính bằng",
    "options": [
      {
        "key": "A",
        "text": "F = mv."
      },
      {
        "key": "B",
        "text": "F = mg."
      },
      {
        "key": "C",
        "text": "F = 0."
      },
      {
        "key": "D",
        "text": "F = m.(v - g)."
      }
    ],
    "correctKey": "C",
    "explanation": "Vật chuyển động với vận tốc v không đổi (chuyển động thẳng đều) nên gia tốc a = 0. Theo định luật I và II Newton, hợp lực tác dụng lên vật bằng F = m.a = 0."
  },
  {
    "id": "ly-de-3-p9-4",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 23",
    "question": "Điều nào sau đây sai khi nói về lực và phản lực?",
    "options": [
      {
        "key": "A",
        "text": "Lực và phản lực luôn xuất hiện và mất đi đồng thời."
      },
      {
        "key": "B",
        "text": "Lực và phản lực là hai lực trực đối nên cân bằng nhau."
      },
      {
        "key": "C",
        "text": "Lực tác dụng là lực đàn hồi thì phản lực cũng là lực đàn hồi."
      },
      {
        "key": "D",
        "text": "Những lực tương tác giữa hai vật là lực trực đối."
      }
    ],
    "correctKey": "B",
    "explanation": "Lực và phản lực là hai lực trực đối nhưng tác dụng vào hai vật khác nhau nên KHÔNG cân bằng nhau. Do đó B sai."
  },
  {
    "id": "ly-de-3-p9-5",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 24",
    "question": "Phát biểu nào sau đây sai khi nói về chuyển động thẳng nhanh dần đều?",
    "options": [
      {
        "key": "A",
        "text": "Quãng đường đi được của vật luôn tỉ lệ thuận với thời gian vật đi."
      },
      {
        "key": "B",
        "text": "Vận tốc có độ lớn tăng theo hàm bậc nhất đối với thời gian."
      },
      {
        "key": "C",
        "text": "Quỹ đạo là đường thẳng."
      },
      {
        "key": "D",
        "text": "Vectơ gia tốc của vật có độ lớn là một hằng số."
      }
    ],
    "correctKey": "A",
    "explanation": "Trong chuyển động thẳng nhanh dần đều, s = v₀t + (1/2)at² là hàm bậc hai theo thời gian, không tỉ lệ thuận với thời gian t (chỉ chuyển động thẳng đều mới tỉ lệ thuận). Do đó A sai."
  },
  {
    "id": "ly-de-3-p9-6",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 25",
    "question": "Chọn câu trả lời sai khi nói về chuyển động rơi tự do tại nơi có gia tốc trọng trường g?",
    "options": [
      {
        "key": "A",
        "text": "Công thức tính quãng đường s đi được trong thời gian t là: s = (1/2)gt²."
      },
      {
        "key": "B",
        "text": "Là chuyển động thẳng nhanh dần đều với gia tốc g và vận tốc đầu v₀ > 0."
      },
      {
        "key": "C",
        "text": "Công thức tính vận tốc v ở thời điểm t là v = gt."
      },
      {
        "key": "D",
        "text": "Phương của chuyển động là phương thẳng đứng, chiều từ trên xuống dưới."
      }
    ],
    "correctKey": "B",
    "explanation": "Chuyển động rơi tự do là chuyển động thẳng nhanh dần đều không vận tốc đầu (v₀ = 0), không phải v₀ > 0. Do đó B sai."
  },
  {
    "id": "ly-de-3-p9-7",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 26",
    "question": "Gia tốc là một đại lượng",
    "options": [
      {
        "key": "A",
        "text": "vectơ, đặc trưng cho sự biến đổi nhanh hay chậm của chuyển động."
      },
      {
        "key": "B",
        "text": "vectơ, đặc trưng cho sự biến đổi nhanh hay chậm của vận tốc."
      },
      {
        "key": "C",
        "text": "đại số, đặc trưng cho tính không đổi của vận tốc."
      },
      {
        "key": "D",
        "text": "đại số, đặc trưng cho sự biến đổi nhanh hay chậm của chuyển động."
      }
    ],
    "correctKey": "B",
    "explanation": "Gia tốc là đại lượng vectơ đặc trưng cho sự biến đổi nhanh hay chậm của vận tốc."
  },
  {
    "id": "ly-de-3-p9-8",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 27",
    "question": "Phép đo gián tiếp là phép đo",
    "options": [
      {
        "key": "A",
        "text": "nhiệt độ cơ thể."
      },
      {
        "key": "B",
        "text": "thời gian em đi từ nhà đến trường."
      },
      {
        "key": "C",
        "text": "diện tích của mảnh đất hình chữ nhật."
      },
      {
        "key": "D",
        "text": "khối lượng cơ thể mình."
      }
    ],
    "correctKey": "C",
    "explanation": "Để đo diện tích mảnh đất hình chữ nhật ta đo trực tiếp chiều dài và chiều rộng rồi tính diện tích qua công thức S = a.b nên đây là phép đo gián tiếp."
  },
  {
    "id": "ly-de-3-p9-9",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • I. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 3 • TN",
    "type": "mcq",
    "numberLabel": "Câu 28",
    "question": "Chuyển động nào được xem là rơi tự do?",
    "options": [
      {
        "key": "A",
        "text": "Máy bay đang bay gặp tai nạn và lao xuống."
      },
      {
        "key": "B",
        "text": "Quả táo rơi từ trên cây xuống."
      },
      {
        "key": "C",
        "text": "Phi công đang nhảy dù."
      },
      {
        "key": "D",
        "text": "Viên đạn đang bay trên không trung."
      }
    ],
    "correctKey": "B",
    "explanation": "Quả táo nhỏ, nặng, rơi không vận tốc đầu từ độ cao thấp nên lực cản không khí rất nhỏ so với trọng lực, có thể coi gần đúng là rơi tự do."
  },
  {
    "id": "ly-de-3-p9-10",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • II. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 3 • TL",
    "type": "short",
    "numberLabel": "Bài 1a",
    "question": "Một vật được ném ngang ở độ cao 45m với vận tốc ban đầu là 4m/s. Bỏ qua sức cản của không khí và lấy g = 10m/s².\na) Tính thời gian vật rơi cho tới khi chạm đất ?",
    "acceptedAnswers": [
      "3",
      "3 s",
      "3s"
    ],
    "displayAnswer": "3 s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Thời gian vật rơi từ độ cao h = 45 m đến khi chạm đất: t = √(2h/g) = √(2×45/10) = √9 = 3 s."
  },
  {
    "id": "ly-de-3-p9-11",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • II. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 3 • TL",
    "type": "short",
    "numberLabel": "Bài 1b",
    "question": "Một vật được ném ngang ở độ cao 45m với vận tốc ban đầu là 4m/s. Bỏ qua sức cản của không khí và lấy g = 10m/s².\nb) Tính tầm xa mà vật đạt được ?",
    "acceptedAnswers": [
      "12",
      "12 m",
      "12m"
    ],
    "displayAnswer": "12 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Tầm bay xa của vật: L = v₀.t = 4 × 3 = 12 m."
  },
  {
    "id": "ly-de-3-p9-12",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • II. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 3 • TL",
    "type": "short",
    "numberLabel": "Bài 2a",
    "question": "Một vật có khối lượng 500g đang ở trạng thái nghỉ trên một mặt sàn nằm ngang được truyền một hợp lực có độ lớn 3N làm vật trượt không ma sát trên mặt sàn nằm ngang.\nTính: a) Gia tốc chuyển động của vật?",
    "acceptedAnswers": [
      "6",
      "6 m/s^2",
      "6m/s^2",
      "6 m/s²"
    ],
    "displayAnswer": "6 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Đổi m = 500 g = 0,5 kg. Theo định luật II Newton: a = F / m = 3 / 0,5 = 6 m/s²."
  },
  {
    "id": "ly-de-3-p9-13",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.9) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • II. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 3 • TL",
    "type": "short",
    "numberLabel": "Bài 2b",
    "question": "Một vật có khối lượng 500g đang ở trạng thái nghỉ trên một mặt sàn nằm ngang được truyền một hợp lực có độ lớn 3N làm vật trượt không ma sát trên mặt sàn nằm ngang.\nTính: b) Vận tốc của vật đạt được sau 40 s?",
    "acceptedAnswers": [
      "240",
      "240 m/s",
      "240m/s"
    ],
    "displayAnswer": "240 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vật xuất phát từ trạng thái nghỉ (v₀ = 0) với gia tốc a = 6 m/s²: v = v₀ + a.t = 0 + 6 × 40 = 240 m/s."
  },
  {
    "id": "ly-de-3-p10-1",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.10) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • II. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 3 • TL",
    "type": "short",
    "numberLabel": "Bài 3a",
    "question": "Hai hộp có khối lượng 40 kg và 50 kg được đặt tiếp xúc nhau trên một mặt nằm ngang như hình. Người ta tác dụng một lực đẩy có độ lớn 350 N theo phương ngang vào hộp 1 làm cả hai chuyển động. Biết hệ số ma sát trượt giữa 2 vật và mặt phẳng nằm ngang là như nhau và bằng 0,20. Lấy g = 9,8 m/s².\na) Hãy xác định gia tốc của mỗi hộp?",
    "acceptedAnswers": [
      "1,93",
      "1.93",
      "1,93 m/s^2",
      "1.93 m/s^2",
      "1,93 m/s²",
      "1.93 m/s²",
      "1,929",
      "1.929",
      "434/225"
    ],
    "displayAnswer": "1,93 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Xét hệ hai hộp chuyển động cùng gia tốc a theo phương ngang. Tổng lực ma sát trượt: F_ms = μ(m₁ + m₂)g = 0,20 × (40 + 50) × 9,8 = 176,4 N. Định luật II Newton cho hệ: a = (F - F_ms) / (m₁ + m₂) = (350 - 176,4) / 90 = 173,6 / 90 ≈ 1,9289 m/s² ≈ 1,93 m/s².",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 310 140\" class=\"w-full max-w-[330px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"120\" x2=\"290\" y2=\"120\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <line x1=\"65\" y1=\"95\" x2=\"110\" y2=\"95\" stroke=\"#dc2626\" stroke-width=\"2.6\"/>\n      <polygon points=\"116,95 107,91 107,99\" fill=\"#dc2626\"/>\n      <text x=\"68\" y=\"84\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">F = 350 N</text>\n      <rect x=\"116\" y=\"75\" width=\"52\" height=\"45\" fill=\"#bae6fd\" stroke=\"#0369a1\" stroke-width=\"2\"/>\n      <text x=\"142\" y=\"102\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">m₁=40kg</text>\n      <rect x=\"168\" y=\"55\" width=\"68\" height=\"65\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/>\n      <text x=\"202\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">m₂=50kg</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-3-p10-2",
    "testGroup": "de-3",
    "part": "Đề 3 (Tr.10) • THPT Nguyễn Khuyến Quảng Nam (2023–2024) • Mã 107 • II. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 3 • TL",
    "type": "short",
    "numberLabel": "Bài 3b",
    "question": "Hai hộp có khối lượng 40 kg và 50 kg được đặt tiếp xúc nhau trên một mặt nằm ngang như hình. Người ta tác dụng một lực đẩy có độ lớn 350 N theo phương ngang vào hộp 1 làm cả hai chuyển động. Biết hệ số ma sát trượt giữa 2 vật và mặt phẳng nằm ngang là như nhau và bằng 0,20. Lấy g = 9,8 m/s².\nb) Lực mà mỗi hộp tác dụng lên hộp bên cạnh?",
    "acceptedAnswers": [
      "194,44",
      "194.44",
      "194,4",
      "194.4",
      "194,5",
      "194.5",
      "194,44 N",
      "194.44 N",
      "1750/9"
    ],
    "displayAnswer": "194,44 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Theo định luật III Newton, lực hộp 1 đẩy hộp 2 và lực hộp 2 đẩy lại hộp 1 có độ lớn bằng nhau: Q = F₁₂ = F₂₁. Xét riêng hộp 2 theo phương ngang: Q - F_ms2 = m₂.a ⇒ Q = μm₂g + m₂.a = m₂(μg + F/(m₁+m₂) - μg) = (m₂ / (m₁ + m₂)).F = (50 / 90) × 350 = 1750 / 9 ≈ 194,44 N (nếu thay a làm tròn 1,93 m/s² thu được 98 + 50×1,93 = 194,5 N).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 310 140\" class=\"w-full max-w-[330px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"120\" x2=\"290\" y2=\"120\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <line x1=\"65\" y1=\"95\" x2=\"110\" y2=\"95\" stroke=\"#dc2626\" stroke-width=\"2.6\"/>\n      <polygon points=\"116,95 107,91 107,99\" fill=\"#dc2626\"/>\n      <text x=\"68\" y=\"84\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">F = 350 N</text>\n      <rect x=\"116\" y=\"75\" width=\"52\" height=\"45\" fill=\"#bae6fd\" stroke=\"#0369a1\" stroke-width=\"2\"/>\n      <text x=\"142\" y=\"102\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">m₁=40kg</text>\n      <rect x=\"168\" y=\"55\" width=\"68\" height=\"65\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/>\n      <text x=\"202\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">m₂=50kg</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-4-p11-1",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.11) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM: 5 ĐIỂM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Bạn Phương lái xe đi 5 km về phía bắc. Bạn dừng lại để ăn trưa và sau đó lái xe 10 km về phía tây. Phát biểu nào sau đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "Quãng đường đi được của bạn là 5 km."
      },
      {
        "key": "B",
        "text": "Độ dịch chuyển của bạn là 15 km, có hướng tây bắc."
      },
      {
        "key": "C",
        "text": "Độ dịch chuyển của bạn là 11,2 km, có hướng tây bắc."
      },
      {
        "key": "D",
        "text": "Quãng đường bạn đi được là 11,2 km."
      }
    ],
    "correctKey": "C",
    "explanation": "Hai đoạn đường vuông góc nhau (Bắc và Tây). Quãng đường s = 5 + 10 = 15 km. Độ dịch chuyển d = √(5² + 10²) = √125 ≈ 11,2 km theo hướng Tây Bắc."
  },
  {
    "id": "ly-de-4-p11-2",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.11) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM: 5 ĐIỂM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Nếu một vật đang chuyển động có gia tốc mà độ lớn lực tác dụng lên vật tăng lên thì gia tốc của vật sẽ",
    "options": [
      {
        "key": "A",
        "text": "tăng lên."
      },
      {
        "key": "B",
        "text": "tăng lên hoặc giảm xuống."
      },
      {
        "key": "C",
        "text": "giảm xuống."
      },
      {
        "key": "D",
        "text": "không đổi."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật II Newton a = F/m, với khối lượng m không đổi, gia tốc tỉ lệ thuận với độ lớn lực tác dụng nên khi lực tăng thì gia tốc tăng lên."
  },
  {
    "id": "ly-de-4-p11-3",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.11) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM: 5 ĐIỂM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Vectơ gia tốc của chuyển động thẳng biến đổi đều",
    "options": [
      {
        "key": "A",
        "text": "có độ lớn không đổi."
      },
      {
        "key": "B",
        "text": "cùng hướng với vectơ vận tốc."
      },
      {
        "key": "C",
        "text": "có phương vuông góc với vectơ vận tốc."
      },
      {
        "key": "D",
        "text": "ngược hướng với vectơ vận tốc."
      }
    ],
    "correctKey": "A",
    "explanation": "Trong chuyển động thẳng biến đổi đều, vectơ gia tốc không đổi cả về phương, chiều và độ lớn (chỉ cùng hướng v⃗ khi nhanh dần đều và ngược hướng v⃗ khi chậm dần đều)."
  },
  {
    "id": "ly-de-4-p11-4",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.11) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM: 5 ĐIỂM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Một vật chuyển động dọc theo trục Ox theo phương trình: d = t² + 2t (d:m; t:s). Giá trị gia tốc của chuyển động là",
    "options": [
      {
        "key": "A",
        "text": "2m/s²."
      },
      {
        "key": "B",
        "text": "4 m/s²."
      },
      {
        "key": "C",
        "text": "5m/s²."
      },
      {
        "key": "D",
        "text": "1 m/s²."
      }
    ],
    "correctKey": "A",
    "explanation": "So sánh d = t² + 2t với công thức d = v₀t + (1/2)at² ta có (1/2)a = 1 ⇒ a = 2 m/s²."
  },
  {
    "id": "ly-de-4-p11-5",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.11) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM: 5 ĐIỂM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Có hai lực đồng quy có độ lớn bằng 2N và 8N. Trong số các giá trị sau đây, giá trị nào là độ lớn của hợp lực?",
    "options": [
      {
        "key": "A",
        "text": "9 N."
      },
      {
        "key": "B",
        "text": "15 N."
      },
      {
        "key": "C",
        "text": "5 N."
      },
      {
        "key": "D",
        "text": "1 N."
      }
    ],
    "correctKey": "A",
    "explanation": "Độ lớn hợp lực thỏa mãn |F₁ - F₂| ≤ F ≤ F₁ + F₂ ⇒ 6 N ≤ F ≤ 10 N. Trong các đáp án chỉ có 9 N thỏa mãn."
  },
  {
    "id": "ly-de-4-p11-6",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.11) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM: 5 ĐIỂM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Đâu không phải là phương pháp nghiên cứu của Vật lí?",
    "options": [
      {
        "key": "A",
        "text": "Phương pháp thực nghiệm."
      },
      {
        "key": "B",
        "text": "Phương pháp mô hình lí thuyết."
      },
      {
        "key": "C",
        "text": "Phương pháp nuôi cấy."
      },
      {
        "key": "D",
        "text": "Phương pháp mô hình toán học."
      }
    ],
    "correctKey": "C",
    "explanation": "Phương pháp nuôi cấy là phương pháp nghiên cứu của Sinh học, không phải của Vật lí."
  },
  {
    "id": "ly-de-4-p11-7",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.11) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM: 5 ĐIỂM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Hình 1 là đồ thị độ dịch chuyển - thời gian của chất điểm trên một đường thẳng. Vận tốc của chất điểm trong khoảng thời gian từ giây thứ 12 đến giây thứ 20 bằng",
    "options": [
      {
        "key": "A",
        "text": "0,75m/s."
      },
      {
        "key": "B",
        "text": "-0,75m/s."
      },
      {
        "key": "C",
        "text": "-0,5m/s."
      },
      {
        "key": "D",
        "text": "0,5m/s."
      }
    ],
    "correctKey": "B",
    "explanation": "Từ t = 12 s (d = 10 m) đến t = 20 s (d = 4 m), đồ thị là đoạn thẳng đi xuống qua (16; 7). Vận tốc v = (4 - 10) / (20 - 12) = -6 / 8 = -0,75 m/s.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"98.7\" y1=\"22\" x2=\"98.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"149.3\" y1=\"22\" x2=\"149.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"200.0\" y1=\"22\" x2=\"200.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"250.7\" y1=\"22\" x2=\"250.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"301.3\" y1=\"22\" x2=\"301.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"156.2\" x2=\"314\" y2=\"156.2\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"126.4\" x2=\"314\" y2=\"126.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"96.5\" x2=\"314\" y2=\"96.5\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"81.6\" x2=\"314\" y2=\"81.6\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"66.7\" x2=\"314\" y2=\"66.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"36.9\" x2=\"314\" y2=\"36.9\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (m)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"98.7\" y1=\"183.0\" x2=\"98.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"98.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"149.3\" y1=\"183.0\" x2=\"149.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"149.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"200.0\" y1=\"183.0\" x2=\"200.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"200.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">12</text><line x1=\"250.7\" y1=\"183.0\" x2=\"250.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"250.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">16</text><line x1=\"301.3\" y1=\"183.0\" x2=\"301.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"301.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"45.0\" y1=\"156.2\" x2=\"51.0\" y2=\"156.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"159.7\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"45.0\" y1=\"126.4\" x2=\"51.0\" y2=\"126.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"129.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"45.0\" y1=\"96.5\" x2=\"51.0\" y2=\"96.5\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"100.0\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"45.0\" y1=\"81.6\" x2=\"51.0\" y2=\"81.6\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"85.1\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">7</text><line x1=\"45.0\" y1=\"66.7\" x2=\"51.0\" y2=\"66.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"70.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"45.0\" y1=\"36.9\" x2=\"51.0\" y2=\"36.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"40.4\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"98.7\" y1=\"126.4\" x2=\"98.7\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"98.7\" y1=\"126.4\" x2=\"48.0\" y2=\"126.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"149.3\" y1=\"126.4\" x2=\"149.3\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"149.3\" y1=\"126.4\" x2=\"48.0\" y2=\"126.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"200.0\" y1=\"36.9\" x2=\"200.0\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"200.0\" y1=\"36.9\" x2=\"48.0\" y2=\"36.9\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"250.7\" y1=\"81.6\" x2=\"250.7\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"250.7\" y1=\"81.6\" x2=\"48.0\" y2=\"81.6\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"301.3\" y1=\"126.4\" x2=\"301.3\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"301.3\" y1=\"126.4\" x2=\"48.0\" y2=\"126.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 98.7,126.4 149.3,126.4 200.0,36.9 301.3,126.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"98.7\" cy=\"126.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"149.3\" cy=\"126.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"200.0\" cy=\"36.9\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"301.3\" cy=\"126.4\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-4-p11-8",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.11) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM: 5 ĐIỂM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Chọn cách viết sai kết quả của phép đo?",
    "options": [
      {
        "key": "A",
        "text": "t = (0,208 ± 0,02)s."
      },
      {
        "key": "B",
        "text": "s = (4,011 ± 0,001)m."
      },
      {
        "key": "C",
        "text": "g = (9,860 ± 0,022)m/s²."
      },
      {
        "key": "D",
        "text": "m = (5,02 ± 0,01)kg."
      }
    ],
    "correctKey": "A",
    "explanation": "Quy tắc viết kết quả đo A = A_tb ± ΔA: chữ số cuối cùng của giá trị trung bình phải cùng hàng thập phân với chữ số có nghĩa cuối cùng của sai số tuyệt đối. Ở A, 0,208 có 3 chữ số thập phân còn 0,02 chỉ có 2 chữ số thập phân (không khớp bậc thập phân) nên viết sai."
  },
  {
    "id": "ly-de-4-p11-9",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.11) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM: 5 ĐIỂM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Nếu một vật đang chuyển động mà tất cả các lực tác dụng vào nó bỗng nhiên ngừng tác dụng thì vật",
    "options": [
      {
        "key": "A",
        "text": "lập tức dừng lại."
      },
      {
        "key": "B",
        "text": "chuyển động chậm dần trong một thời gian, sau đó sẽ chuyển động thẳng đều."
      },
      {
        "key": "C",
        "text": "chuyển động chậm dần rồi dừng lại."
      },
      {
        "key": "D",
        "text": "chuyển động thẳng đều."
      }
    ],
    "correctKey": "D",
    "explanation": "Theo định luật I Newton, vật đang chuyển động mà không chịu lực tác dụng nào nữa sẽ tiếp tục chuyển động thẳng đều."
  },
  {
    "id": "ly-de-4-p11-10",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.11) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM: 5 ĐIỂM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Biển báo [hình biển báo tránh ánh nắng chiếu trực tiếp] mang ý nghĩa gì?",
    "options": [
      {
        "key": "A",
        "text": "Tránh ánh nắng chiếu trực tiếp."
      },
      {
        "key": "B",
        "text": "Nhà máy điện năng lượng mặt trời."
      },
      {
        "key": "C",
        "text": "Nơi nguy hiểm về điện."
      },
      {
        "key": "D",
        "text": "Cảnh báo tia laser."
      }
    ],
    "correctKey": "A",
    "explanation": "Biểu tượng mặt trời chiếu trên mái che vật là kí hiệu cảnh báo 'Tránh ánh nắng chiếu trực tiếp'.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 160 132\" class=\"w-full max-w-[180px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <polygon points=\"80,8 148,122 12,122\" fill=\"#fef08a\" stroke=\"#0f172a\" stroke-width=\"4\" stroke-linejoin=\"round\"/>\n      <circle cx=\"80\" cy=\"48\" r=\"10\" fill=\"#f59e0b\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <line x1=\"93\" y1=\"48\" x2=\"98\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"89.19238815542512\" y1=\"57.19238815542512\" x2=\"92.72792206135786\" y2=\"60.72792206135786\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"80\" y1=\"61\" x2=\"80\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"70.80761184457488\" y1=\"57.19238815542512\" x2=\"67.27207793864214\" y2=\"60.72792206135786\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"67\" y1=\"48\" x2=\"62\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"70.80761184457488\" y1=\"38.80761184457488\" x2=\"67.27207793864214\" y2=\"35.27207793864214\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"80\" y1=\"35\" x2=\"80\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"89.19238815542512\" y1=\"38.80761184457488\" x2=\"92.72792206135784\" y2=\"35.27207793864214\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <polyline points=\"42,84 80,68 118,84\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"4\"/>\n      <rect x=\"62\" y=\"88\" width=\"36\" height=\"24\" fill=\"#0f172a\" rx=\"2\"/>\n    </svg></div>"
  },
  {
    "id": "ly-de-4-p11-11",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.11) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM: 5 ĐIỂM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Trong các phép đo dưới đây, đâu là phép đo trực tiếp?\n(1) Đo chiều cao.   (3) Đo gia tốc rơi tự do.\n(2) Đo thời gian.   (4) Đo khối lượng của vật.",
    "options": [
      {
        "key": "A",
        "text": "(1), (2), (4)."
      },
      {
        "key": "B",
        "text": "(2), (3), (4)."
      },
      {
        "key": "C",
        "text": "(2), (4)."
      },
      {
        "key": "D",
        "text": "(1), (2)."
      }
    ],
    "correctKey": "A",
    "explanation": "Chiều cao, thời gian và khối lượng được đo trực tiếp bằng thước, đồng hồ, cân; gia tốc rơi tự do phải tính gián tiếp qua công thức g = 2s/t²."
  },
  {
    "id": "ly-de-4-p12-1",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.12) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Cho đồ thị độ dịch chuyển - thời gian của một chất điểm chuyển động như Hình 2. Mô tả chuyển động của chất điểm từ giây thứ 8 đến giây thứ 12?",
    "options": [
      {
        "key": "A",
        "text": "Chuyển động thẳng đều."
      },
      {
        "key": "B",
        "text": "Chuyển động thẳng nhanh dần đều."
      },
      {
        "key": "C",
        "text": "Chuyển động thẳng chậm dần đều."
      },
      {
        "key": "D",
        "text": "Đứng yên."
      }
    ],
    "correctKey": "A",
    "explanation": "Trên đồ thị độ dịch chuyển – thời gian (d - t), đoạn từ t = 8 s đến t = 12 s là một đoạn thẳng xiên góc có độ dốc không đổi v = (10 - 4)/(12 - 8) = 1,5 m/s, nên chất điểm chuyển động thẳng đều.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"98.7\" y1=\"22\" x2=\"98.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"149.3\" y1=\"22\" x2=\"149.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"200.0\" y1=\"22\" x2=\"200.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"250.7\" y1=\"22\" x2=\"250.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"301.3\" y1=\"22\" x2=\"301.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"156.2\" x2=\"314\" y2=\"156.2\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"126.4\" x2=\"314\" y2=\"126.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"96.5\" x2=\"314\" y2=\"96.5\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"81.6\" x2=\"314\" y2=\"81.6\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"66.7\" x2=\"314\" y2=\"66.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"36.9\" x2=\"314\" y2=\"36.9\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (m)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"98.7\" y1=\"183.0\" x2=\"98.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"98.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"149.3\" y1=\"183.0\" x2=\"149.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"149.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"200.0\" y1=\"183.0\" x2=\"200.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"200.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">12</text><line x1=\"250.7\" y1=\"183.0\" x2=\"250.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"250.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">16</text><line x1=\"301.3\" y1=\"183.0\" x2=\"301.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"301.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"45.0\" y1=\"156.2\" x2=\"51.0\" y2=\"156.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"159.7\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"45.0\" y1=\"126.4\" x2=\"51.0\" y2=\"126.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"129.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"45.0\" y1=\"96.5\" x2=\"51.0\" y2=\"96.5\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"100.0\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"45.0\" y1=\"81.6\" x2=\"51.0\" y2=\"81.6\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"85.1\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">7</text><line x1=\"45.0\" y1=\"66.7\" x2=\"51.0\" y2=\"66.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"70.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"45.0\" y1=\"36.9\" x2=\"51.0\" y2=\"36.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"40.4\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"98.7\" y1=\"126.4\" x2=\"98.7\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"98.7\" y1=\"126.4\" x2=\"48.0\" y2=\"126.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"149.3\" y1=\"126.4\" x2=\"149.3\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"149.3\" y1=\"126.4\" x2=\"48.0\" y2=\"126.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"200.0\" y1=\"36.9\" x2=\"200.0\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"200.0\" y1=\"36.9\" x2=\"48.0\" y2=\"36.9\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"250.7\" y1=\"81.6\" x2=\"250.7\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"250.7\" y1=\"81.6\" x2=\"48.0\" y2=\"81.6\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"301.3\" y1=\"126.4\" x2=\"301.3\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"301.3\" y1=\"126.4\" x2=\"48.0\" y2=\"126.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 98.7,126.4 149.3,126.4 200.0,36.9 301.3,126.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"98.7\" cy=\"126.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"149.3\" cy=\"126.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"200.0\" cy=\"36.9\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"301.3\" cy=\"126.4\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-4-p12-2",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.12) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Tốc độ là đại lượng đặc trưng cho",
    "options": [
      {
        "key": "A",
        "text": "khả năng duy trì chuyển động của vật."
      },
      {
        "key": "B",
        "text": "sự thay đổi hướng của chuyển động."
      },
      {
        "key": "C",
        "text": "tính chất nhanh hay chậm của chuyển động."
      },
      {
        "key": "D",
        "text": "sự thay đổi vị trí của vật trong không gian."
      }
    ],
    "correctKey": "C",
    "explanation": "Tốc độ là đại lượng vô hướng đặc trưng cho tính chất nhanh hay chậm của chuyển động."
  },
  {
    "id": "ly-de-4-p12-3",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.12) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Điều nào sau đây là sai khi nói về trọng lực? Trọng lực",
    "options": [
      {
        "key": "A",
        "text": "tác dụng lên vật tỉ lệ thuận với khối lượng của chúng."
      },
      {
        "key": "B",
        "text": "được xác định bởi biểu thức P = mg."
      },
      {
        "key": "C",
        "text": "là lực hút của trái đất tác dụng lên vật."
      },
      {
        "key": "D",
        "text": "tác dụng lên vật thay đổi theo vị trí của vật trên trái đất."
      }
    ],
    "correctKey": "B",
    "explanation": "Trọng lực là một đại lượng vectơ được xác định bởi biểu thức vectơ P⃗ = m.g⃗; còn P = mg chỉ là biểu thức tính độ lớn của trọng lực (trọng lượng). Các phát biểu A, C, D đều đúng."
  },
  {
    "id": "ly-de-4-p12-4",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.12) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 4 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "\"Lực và phản lực\" có đặc điểm nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Là hai lực cùng giá, cùng chiều và cùng độ lớn"
      },
      {
        "key": "B",
        "text": "Là hai lực cân bằng."
      },
      {
        "key": "C",
        "text": "Cùng điểm đặt."
      },
      {
        "key": "D",
        "text": "Luôn xuất hiện hoặc mất đi đồng thời."
      }
    ],
    "correctKey": "D",
    "explanation": "Theo định luật III Newton, lực và phản lực cùng giá, cùng độ lớn, ngược chiều, đặt vào hai vật khác nhau (không phải hai lực cân bằng) và luôn xuất hiện hoặc mất đi đồng thời."
  },
  {
    "id": "ly-de-4-p12-5",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.12) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • II. PHẦN TỰ LUẬN (5 điểm)",
    "partShort": "Đề 4 • TL",
    "type": "short",
    "numberLabel": "Câu 1a",
    "question": "Một vật khối lượng 2 kg đang đứng yên thì chịu tác dụng bởi một lực có độ lớn 4,0 N làm vật chuyển động thẳng nhanh dần đều. a) Tính gia tốc của vật đạt được?",
    "acceptedAnswers": [
      "2",
      "2,0",
      "2.0",
      "2 m/s^2",
      "2 m/s²"
    ],
    "displayAnswer": "2 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Áp dụng định luật II Newton: a = F / m = 4,0 / 2 = 2 m/s²."
  },
  {
    "id": "ly-de-4-p12-6",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.12) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • II. PHẦN TỰ LUẬN (5 điểm)",
    "partShort": "Đề 4 • TL",
    "type": "short",
    "numberLabel": "Câu 1b",
    "question": "Một vật khối lượng 2 kg đang đứng yên thì chịu tác dụng bởi một lực có độ lớn 4,0 N làm vật chuyển động thẳng nhanh dần đều. b) Tính quãng đường mà vật đi được trong 3 s?",
    "acceptedAnswers": [
      "9",
      "9 m",
      "9m"
    ],
    "displayAnswer": "9 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vật bắt đầu từ trạng thái đứng yên (v₀ = 0), gia tốc a = F / m = 2 m/s². Quãng đường đi được trong t = 3 s là: s = v₀.t + (1/2).a.t² = 0 + (1/2).2.3² = 9 m."
  },
  {
    "id": "ly-de-4-p12-7",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.12) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • II. PHẦN TỰ LUẬN (5 điểm)",
    "partShort": "Đề 4 • TL",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Một vật được ném ngang ở độ cao 12 m so với mặt đất, vận tốc ban đầu là 10 m/s. Cho g = 10 m/s². Xác định tầm bay xa của vật?",
    "acceptedAnswers": [
      "15,5",
      "15.5",
      "15,49",
      "15.49",
      "15,5 m",
      "15.5 m",
      "15,49 m",
      "15.49 m",
      "4√15",
      "4√15 m",
      "15,49 m (≈ 15,5 m)",
      "15.49 m (≈ 15.5 m)"
    ],
    "displayAnswer": "15,49 m (≈ 15,5 m)",
    "placeholder": "Nhập đáp án...",
    "explanation": "Thời gian rơi của vật ném ngang: t = √(2h/g) = √(2.12/10) = √2,4 ≈ 1,549 s. Tầm bay xa: L = v₀.t = 10.√2,4 = 4√15 ≈ 15,49 m (≈ 15,5 m)."
  },
  {
    "id": "ly-de-4-p12-8",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.12) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • II. PHẦN TỰ LUẬN (5 điểm)",
    "partShort": "Đề 4 • TL",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Hai lực đồng quy F⃗₁, F⃗₂ có độ lớn bằng 10 N và 6 N. Tìm độ lớn và hướng của hợp lực F⃗ khi góc hợp bởi hướng của F⃗₁, F⃗₂ là 0°?",
    "acceptedAnswers": [
      "16",
      "16 N",
      "16N",
      "16 N, cùng hướng với F1 và F2",
      "16 N. cùng hướng với F1 và F2",
      "16 N; cùng hướng với F⃗₁ và F⃗₂"
    ],
    "displayAnswer": "16 N; cùng hướng với F⃗₁ và F⃗₂",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vì góc giữa F⃗₁ và F⃗₂ bằng 0° nên hai lực cùng phương, cùng chiều. Độ lớn hợp lực: F = F₁ + F₂ = 10 + 6 = 16 N. Hợp lực F⃗ cùng hướng với hai lực thành phần F⃗₁ và F⃗₂."
  },
  {
    "id": "ly-de-4-p12-9",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.12) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • II. PHẦN TỰ LUẬN (5 điểm)",
    "partShort": "Đề 4 • TL",
    "type": "short",
    "numberLabel": "Câu 4a",
    "question": "Một vật được thả rơi tự do từ độ cao 80 m so với mặt đất. Lấy g = 10 m/s². a) Tìm vận tốc của vật khi chạm đất?",
    "acceptedAnswers": [
      "40",
      "40 m/s",
      "40m/s"
    ],
    "displayAnswer": "40 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vận tốc của vật rơi tự do khi chạm đất: v = √(2gh) = √(2.10.80) = √1600 = 40 m/s (tương đương t = √(2h/g) = 4 s ⇒ v = g.t = 40 m/s)."
  },
  {
    "id": "ly-de-4-p12-10",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.12) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • II. PHẦN TỰ LUẬN (5 điểm)",
    "partShort": "Đề 4 • TL",
    "type": "short",
    "numberLabel": "Câu 4b",
    "question": "Một vật được thả rơi tự do từ độ cao 80 m so với mặt đất. Lấy g = 10 m/s². b) Sau khi rơi được 2 s thì vật còn cách mặt đất bao nhiêu?",
    "acceptedAnswers": [
      "60",
      "60 m",
      "60m"
    ],
    "displayAnswer": "60 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Quãng đường vật rơi được sau t = 2 s: s = (1/2).g.t² = (1/2).10.2² = 20 m. Độ cao còn cách mặt đất: h' = h - s = 80 - 20 = 60 m."
  },
  {
    "id": "ly-de-4-p12-11",
    "testGroup": "de-4",
    "part": "Đề 4 (Tr.12) • THPT Nguyễn Khuyến Quảng Nam (2022–2023) • Mã 113 • II. PHẦN TỰ LUẬN (5 điểm)",
    "partShort": "Đề 4 • TL",
    "type": "short",
    "numberLabel": "Câu 5",
    "question": "Tìm vận tốc ban đầu và gia tốc của một chất điểm chuyển động biến đổi đều? Biết giây đầu tiên chất điểm đi được 8 m, giây cuối cùng (trước khi dừng hẳn) đi được 1 m.",
    "acceptedAnswers": [
      "v0 = 9 m/s, a = -2 m/s^2",
      "v0 = 9 m/s. a = -2 m/s^2",
      "9 m/s; -2 m/s²",
      "9; -2",
      "v₀ = 9 m/s; a = -2 m/s²"
    ],
    "displayAnswer": "v₀ = 9 m/s; a = -2 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vì chất điểm dừng hẳn ở cuối chuyển động nên chuyển động thẳng chậm dần đều (chọn chiều dương là chiều chuyển động ⇒ v₀ > 0, a < 0). Gọi T là tổng thời gian đến khi dừng (v = v₀ + aT = 0). Quãng đường đi trong giây cuối cùng: s_cuối = s(T) - s(T - 1) = v₀ + aT - (1/2)a = -(1/2)a = 1 m ⇒ a = -2 m/s². Quãng đường đi trong giây đầu tiên: s₁ = v₀.1 + (1/2).a.1² = v₀ - 1 = 8 m ⇒ v₀ = 9 m/s (kiểm tra: T = 4,5 s > 1 s, thỏa mãn)."
  },
  {
    "id": "ly-de-5-p13-1",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.13) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • A. PHẦN TRẮC NGHIỆM - PHẦN I. (3,0 điểm) Câu trắc nghiệm nhiều lựa chọn",
    "partShort": "Đề 5 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Cho các đồ thị như hình bên dưới. Đồ thị độ dịch chuyển – thời gian của chuyển động thẳng đều có dạng là các hình",
    "options": [
      {
        "key": "A",
        "text": "(1), (3) và (4)."
      },
      {
        "key": "B",
        "text": "(1), (2) và (4)."
      },
      {
        "key": "C",
        "text": "(1), (2) và (3)."
      },
      {
        "key": "D",
        "text": "(2), (3) và (4)."
      }
    ],
    "correctKey": "B",
    "explanation": "Đồ thị độ dịch chuyển – thời gian của chuyển động thẳng đều có dạng d = d₀ + v.t (v ≠ 0), là đường thẳng xiên góc với trục thời gian t. Do đó các hình (1), (2) và (4) đúng; hình (3) là đường thẳng đứng (t = const) không phải đồ thị chuyển động.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 560 136\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(8,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"88\" x2=\"100\" y2=\"26\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">(1)</text></g><g transform=\"translate(146,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"68\" x2=\"100\" y2=\"24\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">(2)</text></g><g transform=\"translate(284,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"60\" y1=\"88\" x2=\"60\" y2=\"22\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">(3)</text></g><g transform=\"translate(422,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"28\" x2=\"96\" y2=\"96\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">(4)</text></g></svg></div>"
  },
  {
    "id": "ly-de-5-p13-2",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.13) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • A. PHẦN TRẮC NGHIỆM - PHẦN I. (3,0 điểm) Câu trắc nghiệm nhiều lựa chọn",
    "partShort": "Đề 5 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Khi thực hành đo một đại lượng Vật lí A, nhóm học sinh thu được các kết quả: Ā là giá trị trung bình, ΔA' là sai số dụng cụ, ΔĀ là sai số ngẫu nhiên, ΔA là sai số tuyệt đối. Sai số tỉ đối của phép đo đại lượng A được xác định bởi công thức",
    "options": [
      {
        "key": "A",
        "text": "δA = (ΔĀ / Ā).100%"
      },
      {
        "key": "B",
        "text": "δA = (ΔA' / Ā).100%"
      },
      {
        "key": "C",
        "text": "δA = (Ā / ΔA).100%"
      },
      {
        "key": "D",
        "text": "δA = (ΔA / Ā).100%"
      }
    ],
    "correctKey": "D",
    "explanation": "Sai số tỉ đối của phép đo được tính bằng tỉ số phần trăm giữa sai số tuyệt đối ΔA và giá trị trung bình Ā: δA = (ΔA / Ā).100%."
  },
  {
    "id": "ly-de-5-p13-3",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.13) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • A. PHẦN TRẮC NGHIỆM - PHẦN I. (3,0 điểm) Câu trắc nghiệm nhiều lựa chọn",
    "partShort": "Đề 5 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Hai anh em Hùng (đi xe đạp) và Lan (đi bộ) cùng xuất phát từ nhà (A) để đến trường học (B). Khi đi đến tiệm tạp hóa (C), Hùng nhớ ra là quên tập sách nên quay về nhà lấy rồi lại tiếp tục đến trường, còn Lan vẫn đi học bình thường. Khi nói về độ dịch chuyển và quãng đường đi được của Hùng và Lan trong cả chuyến đi, nhận định nào sau đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "Quãng đường đi được của Hùng lớn hơn quãng đường đi được của Lan."
      },
      {
        "key": "B",
        "text": "Độ dịch chuyển của Hùng lớn hơn độ dịch chuyển của Lan."
      },
      {
        "key": "C",
        "text": "Quãng đường đi được của Hùng và Lan bằng nhau."
      },
      {
        "key": "D",
        "text": "Độ dịch chuyển của Hùng và Lan khác nhau."
      }
    ],
    "correctKey": "A",
    "explanation": "Cả hai đều có điểm đầu A và điểm cuối B nên độ dịch chuyển của Hùng và Lan bằng nhau (d⃗ = AB⃗). Hùng quay về nhà rồi mới đi tiếp nên quãng đường s_Hùng = AC + CA + AB > AB = s_Lan.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 110\" class=\"w-full max-w-[340px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"24\" y1=\"70\" x2=\"296\" y2=\"70\" stroke=\"#475569\" stroke-width=\"4\"/>\n      <circle cx=\"44\" cy=\"70\" r=\"5\" fill=\"#dc2626\"/><text x=\"44\" y=\"54\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">Nhà (A)</text>\n      <circle cx=\"160\" cy=\"70\" r=\"5\" fill=\"#2563eb\"/><text x=\"160\" y=\"54\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">Tạp hóa (C)</text>\n      <circle cx=\"276\" cy=\"70\" r=\"5\" fill=\"#16a34a\"/><text x=\"276\" y=\"54\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">Trường (B)</text>\n      <text x=\"160\" y=\"96\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">Lan đi bộ, Hùng đi xe đạp trên đường thẳng A → C → B</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-5-p13-4",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.13) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • A. PHẦN TRẮC NGHIỆM - PHẦN I. (3,0 điểm) Câu trắc nghiệm nhiều lựa chọn",
    "partShort": "Đề 5 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Đại lượng vật lí cho biết sự thay đổi nhanh, chậm của vận tốc trong chuyển động được gọi là",
    "options": [
      {
        "key": "A",
        "text": "tốc độ tức thời."
      },
      {
        "key": "B",
        "text": "độ dịch chuyển."
      },
      {
        "key": "C",
        "text": "quãng đường đi được."
      },
      {
        "key": "D",
        "text": "gia tốc."
      }
    ],
    "correctKey": "D",
    "explanation": "Gia tốc là đại lượng vật lí cho biết sự thay đổi nhanh hay chậm của vận tốc theo thời gian."
  },
  {
    "id": "ly-de-5-p13-5",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.13) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • A. PHẦN TRẮC NGHIỆM - PHẦN I. (3,0 điểm) Câu trắc nghiệm nhiều lựa chọn",
    "partShort": "Đề 5 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Trong giờ thực hành bài \"Đo tốc độ của vật chuyển động\", giáo viên cho học sinh lên phòng thực hành Vật lí để thực hiện. Để đảm bảo an toàn trong giờ thực hành, giáo viên đã căn dặn học sinh không được",
    "options": [
      {
        "key": "A",
        "text": "tắt công tắc nguồn thiết bị điện trước khi cắm hoặc tháo thiết bị điện."
      },
      {
        "key": "B",
        "text": "bố trí dây điện gọn gàng, không bị vướng khi qua lại."
      },
      {
        "key": "C",
        "text": "kiểm tra cẩn thận thiết bị, phương tiện, dụng cụ thí nghiệm trước khi sử dụng."
      },
      {
        "key": "D",
        "text": "cắm phích / giắc cắm của thiết bị điện vào ổ cắm khi hiệu điện thế của nguồn điện không tương ứng với hiệu điện thế định mức của dụng cụ."
      }
    ],
    "correctKey": "D",
    "explanation": "Không được cắm thiết bị điện vào nguồn điện có hiệu điện thế không phù hợp với hiệu điện thế định mức của dụng cụ vì có thể gây hỏng thiết bị, chập cháy hoặc mất an toàn điện."
  },
  {
    "id": "ly-de-5-p13-6",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.13) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • A. PHẦN TRẮC NGHIỆM - PHẦN I. (3,0 điểm) Câu trắc nghiệm nhiều lựa chọn",
    "partShort": "Đề 5 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Một vật chuyển động thẳng biến đổi đều có đồ thị vận tốc – thời gian được biểu diễn như hình bên dưới. Vật chuyển động thẳng chậm dần đều trong khoảng thời gian",
    "options": [
      {
        "key": "A",
        "text": "từ t₂ đến t₃."
      },
      {
        "key": "B",
        "text": "từ 0 đến t₂."
      },
      {
        "key": "C",
        "text": "từ t₁ đến t₂."
      },
      {
        "key": "D",
        "text": "từ 0 đến t₁."
      }
    ],
    "correctKey": "A",
    "explanation": "Trên đồ thị v - t: từ 0 đến t₁ vận tốc tăng đều (nhanh dần đều); từ t₁ đến t₂ vận tốc không đổi (thẳng đều); từ t₂ đến t₃ vận tốc giảm đều về 0 (chuyển động thẳng chậm dần đều).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"122.5\" y1=\"22\" x2=\"122.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"207.6\" y1=\"22\" x2=\"207.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"282.1\" y1=\"22\" x2=\"282.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"122.5\" y1=\"183.0\" x2=\"122.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"122.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₁</text><line x1=\"207.6\" y1=\"183.0\" x2=\"207.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"207.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₂</text><line x1=\"282.1\" y1=\"183.0\" x2=\"282.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"282.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₃</text><line x1=\"122.5\" y1=\"71.2\" x2=\"122.5\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"122.5\" y1=\"71.2\" x2=\"48.0\" y2=\"71.2\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"207.6\" y1=\"71.2\" x2=\"207.6\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"207.6\" y1=\"71.2\" x2=\"48.0\" y2=\"71.2\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 122.5,71.2 207.6,71.2 282.1,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"122.5\" cy=\"71.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"207.6\" cy=\"71.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"282.1\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-5-p14-1",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.14) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • A. PHẦN TRẮC NGHIỆM - PHẦN I. (3,0 điểm) Câu trắc nghiệm nhiều lựa chọn",
    "partShort": "Đề 5 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Các lĩnh vực nghiên cứu của Vật lí rất đa dạng, trong đó có",
    "options": [
      {
        "key": "A",
        "text": "Cơ học, Điện học, Điện từ học, Môi trường và sinh thái, Biển và đảo."
      },
      {
        "key": "B",
        "text": "Cơ học, Điện học, Điện từ học, Di truyền học, Sinh lí học, Sinh học phân tử."
      },
      {
        "key": "C",
        "text": "Cơ học, Điện học, Điện từ học, Quang học, Nhiệt học, Nhiệt động lực học."
      },
      {
        "key": "D",
        "text": "Cơ học, Điện học, Điện từ học, Hóa lý, Hóa phân tích, Hóa sinh."
      }
    ],
    "correctKey": "C",
    "explanation": "Cơ học, Điện học, Điện từ học, Quang học, Nhiệt học, Nhiệt động lực học đều là các lĩnh vực nghiên cứu của Vật lí (A chứa Sinh thái/Địa lí, B chứa Sinh học, D chứa Hóa học)."
  },
  {
    "id": "ly-de-5-p14-2",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.14) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • A. PHẦN TRẮC NGHIỆM - PHẦN I. (3,0 điểm) Câu trắc nghiệm nhiều lựa chọn",
    "partShort": "Đề 5 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Khi nghiên cứu chuyển động của một ô tô đang chạy trên đường dài, người ta coi ô tô là một \"chất điểm\". Trong phương pháp nghiên cứu Vật lí người ta gọi \"chất điểm\" là",
    "options": [
      {
        "key": "A",
        "text": "mô hình lí thuyết."
      },
      {
        "key": "B",
        "text": "mô hình vật chất."
      },
      {
        "key": "C",
        "text": "mô hình toán học."
      },
      {
        "key": "D",
        "text": "mô hình thực tế."
      }
    ],
    "correctKey": "A",
    "explanation": "Trong phương pháp mô hình của Vật lí, \"chất điểm\" (cũng như \"tia sáng\") là mô hình lí thuyết được xây dựng bằng cách bỏ qua những yếu tố không quan trọng như kích thước của vật."
  },
  {
    "id": "ly-de-5-p14-3",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.14) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • A. PHẦN TRẮC NGHIỆM - PHẦN I. (3,0 điểm) Câu trắc nghiệm nhiều lựa chọn",
    "partShort": "Đề 5 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một vật chuyển động thẳng nhanh dần đều với vận tốc đầu v₀ và gia tốc a. Nếu ở thời điểm ban đầu t₀ = 0, độ dịch chuyển của vật được xác định bởi công thức d = v₀.t + (1/2).a.t². Trong công thức này có",
    "options": [
      {
        "key": "A",
        "text": "a.v₀ > 0"
      },
      {
        "key": "B",
        "text": "a > 0, v₀ < 0"
      },
      {
        "key": "C",
        "text": "a < 0, v₀ > 0"
      },
      {
        "key": "D",
        "text": "a.v₀ < 0"
      }
    ],
    "correctKey": "A",
    "explanation": "Trong chuyển động thẳng nhanh dần đều, vectơ gia tốc cùng chiều với vectơ vận tốc nên a và v₀ cùng dấu, tức là a.v₀ > 0."
  },
  {
    "id": "ly-de-5-p14-4",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.14) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • A. PHẦN TRẮC NGHIỆM - PHẦN I. (3,0 điểm) Câu trắc nghiệm nhiều lựa chọn",
    "partShort": "Đề 5 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Khi nghiên cứu chuyển động của các vật, người ta dùng thương số của độ dịch chuyển và thời gian dịch chuyển để xác định độ nhanh, chậm của chuyển động theo một hướng xác định. Đại lượng này được gọi là",
    "options": [
      {
        "key": "A",
        "text": "tốc độ trung bình."
      },
      {
        "key": "B",
        "text": "vận tốc trung bình."
      },
      {
        "key": "C",
        "text": "độ dịch chuyển."
      },
      {
        "key": "D",
        "text": "quãng đường đi được."
      }
    ],
    "correctKey": "B",
    "explanation": "Vận tốc trung bình được xác định bằng thương số giữa độ dịch chuyển và thời gian dịch chuyển: v = d / t."
  },
  {
    "id": "ly-de-5-p14-5",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.14) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • A. PHẦN TRẮC NGHIỆM - PHẦN I. (3,0 điểm) Câu trắc nghiệm nhiều lựa chọn",
    "partShort": "Đề 5 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Trong vật lí, mét trên giây bình phương (m/s²) là đơn vị của",
    "options": [
      {
        "key": "A",
        "text": "tốc độ."
      },
      {
        "key": "B",
        "text": "gia tốc."
      },
      {
        "key": "C",
        "text": "quãng đường."
      },
      {
        "key": "D",
        "text": "vận tốc."
      }
    ],
    "correctKey": "B",
    "explanation": "Trong hệ SI, m/s² là đơn vị của gia tốc (a = Δv / Δt)."
  },
  {
    "id": "ly-de-5-p14-6",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.14) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • A. PHẦN TRẮC NGHIỆM - PHẦN I. (3,0 điểm) Câu trắc nghiệm nhiều lựa chọn",
    "partShort": "Đề 5 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Một vật chuyển động thẳng biến đổi đều với vận tốc đầu v₀ và gia tốc a. Nếu ở thời điểm ban đầu t₀ = 0, vận tốc của vật tại thời điểm t được xác định bởi công thức",
    "options": [
      {
        "key": "A",
        "text": "v = v₀ - a.t"
      },
      {
        "key": "B",
        "text": "v = v₀.t + a.t"
      },
      {
        "key": "C",
        "text": "v = v₀ + a.t"
      },
      {
        "key": "D",
        "text": "v = v₀.t + a"
      }
    ],
    "correctKey": "C",
    "explanation": "Công thức liên hệ vận tốc – thời gian trong chuyển động thẳng biến đổi đều với t₀ = 0 là v = v₀ + a.t."
  },
  {
    "id": "ly-de-5-p14-7",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.14) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • PHẦN II. (2,0 điểm) Câu trắc nghiệm đúng sai",
    "partShort": "Đề 5 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Một người đi xe đạp chuyển động trên đường thẳng có đồ thị độ dịch chuyển – thời gian được biểu diễn như hình vẽ bên dưới.",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Xe đạp chuyển động thẳng chậm dần đều.",
        "answer": "S",
        "explanation": "Đồ thị độ dịch chuyển – thời gian là đường thẳng xiên góc có độ dốc không đổi nên xe đạp chuyển động thẳng đều, không phải chậm dần đều."
      },
      {
        "label": "b)",
        "statement": "Xe đạp đang chuyển động theo chiều dương đã chọn.",
        "answer": "Đ",
        "explanation": "Độ dịch chuyển d tăng đều theo thời gian t (v > 0) nên xe đang chuyển động theo chiều dương."
      },
      {
        "label": "c)",
        "statement": "Độ dốc của đồ thị là tan α cho biết quãng đường đi được của xe đạp.",
        "answer": "S",
        "explanation": "Độ dốc của đồ thị d - t là tan α = Δd / Δt cho biết vận tốc của xe đạp, không phải quãng đường đi được."
      },
      {
        "label": "d)",
        "statement": "Vận tốc của xe đạp trong chuyển động trên có giá trị là 4 m/s.",
        "answer": "Đ",
        "explanation": "v = Δd / Δt = (80 - 0) / (20 - 0) = 4 m/s."
      }
    ],
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"269.7\" y1=\"22\" x2=\"269.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"47.9\" x2=\"314\" y2=\"47.9\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (m)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"269.7\" y1=\"183.0\" x2=\"269.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"269.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"45.0\" y1=\"47.9\" x2=\"51.0\" y2=\"47.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"51.4\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">80</text><line x1=\"269.7\" y1=\"47.9\" x2=\"269.7\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"269.7\" y1=\"47.9\" x2=\"48.0\" y2=\"47.9\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 269.7,47.9\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"269.7\" cy=\"47.9\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"86.8\" y=\"172.2\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">α</text></svg></div>"
  },
  {
    "id": "ly-de-5-p14-8",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.14) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • PHẦN II. (2,0 điểm) Câu trắc nghiệm đúng sai",
    "partShort": "Đề 5 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Bạn An đi từ nhà đến trường theo lộ trình ABC như hình (1) hết thời gian t. Sơ đồ dịch chuyển của bạn An được biểu diễn trong hệ tọa độ địa lí như hình (2).",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Vectơ BC⃗ là độ dịch chuyển của bạn An theo hướng Bắc.",
        "answer": "Đ",
        "explanation": "Theo Hình (2) và la bàn, vectơ BC⃗ hướng thẳng lên trên tức là hướng Bắc."
      },
      {
        "label": "b)",
        "statement": "Vectơ AC⃗ là mô hình vật chất biểu diễn độ dịch chuyển tổng hợp của bạn An khi đi từ nhà đến trường.",
        "answer": "S",
        "explanation": "Vectơ AC⃗ là mô hình toán học (biểu diễn đại lượng vật lí bằng mũi tên/vectơ), không phải mô hình vật chất."
      },
      {
        "label": "c)",
        "statement": "Quãng đường bạn An đi được trong cả hành trình trên là s = AC.",
        "answer": "S",
        "explanation": "Quãng đường đi được là tổng độ dài quỹ đạo s = AB + BC > AC; còn AC chỉ là độ lớn độ dịch chuyển tổng hợp."
      },
      {
        "label": "d)",
        "statement": "Vận tốc trung bình của bạn An khi đi từ nhà đến trường có độ lớn là v = AC / t.",
        "answer": "Đ",
        "explanation": "Độ lớn vận tốc trung bình bằng độ lớn độ dịch chuyển chia thời gian: v = d / t = AC / t."
      }
    ],
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 360 162\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"8\" y=\"8\" width=\"160\" height=\"145\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n      <text x=\"88\" y=\"24\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình (1)</text>\n      <polyline points=\"26,125 110,125 110,45\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"6\"/>\n      <circle cx=\"26\" cy=\"125\" r=\"4\" fill=\"#dc2626\"/><text x=\"18\" y=\"142\" font-size=\"10\" font-weight=\"700\">A (Nhà)</text>\n      <circle cx=\"110\" cy=\"125\" r=\"4\" fill=\"#0f172a\"/><text x=\"118\" y=\"138\" font-size=\"10\" font-weight=\"700\">B</text>\n      <circle cx=\"110\" cy=\"45\" r=\"4\" fill=\"#16a34a\"/><text x=\"118\" y=\"48\" font-size=\"10\" font-weight=\"700\">C (Trường)</text>\n      <rect x=\"180\" y=\"8\" width=\"170\" height=\"145\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/>\n      <text x=\"265\" y=\"24\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình (2)</text>\n      <line x1=\"205\" y1=\"125\" x2=\"310\" y2=\"125\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n      <line x1=\"310\" y1=\"125\" x2=\"310\" y2=\"45\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n      <line x1=\"205\" y1=\"125\" x2=\"310\" y2=\"45\" stroke=\"#dc2626\" stroke-width=\"2.6\"/>\n      <rect x=\"300\" y=\"115\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.2\"/>\n      <text x=\"195\" y=\"138\" font-size=\"10.5\" font-weight=\"700\">A</text>\n      <text x=\"315\" y=\"136\" font-size=\"10.5\" font-weight=\"700\">B</text>\n      <text x=\"315\" y=\"48\" font-size=\"10.5\" font-weight=\"700\">C</text>\n      <text x=\"215\" y=\"60\" font-size=\"10\" font-weight=\"700\" fill=\"#475569\">B↑ N↓ T← Đ→</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-5-p15-1",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.15) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • PHẦN III. (2,0 điểm) Câu trắc nghiệm trả lời ngắn",
    "partShort": "Đề 5 • TL",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Khi tiến hành bài thực hành \"đo gia tốc rơi tự do\", một nhóm học sinh đã đo được kết quả gia tốc rơi tự do của một vật hình trụ nhỏ bằng thép trong thí nghiệm là g = 9,876 ± 0,258 m/s². Hãy cho biết sai số tỉ đối của phép đo gia tốc rơi tự do trên là bao nhiêu phần trăm (%)? (Làm tròn kết quả đến chữ số hàng phần trăm).",
    "acceptedAnswers": [
      "2,61",
      "2.61",
      "2,61%",
      "2.61%"
    ],
    "displayAnswer": "2,61%",
    "placeholder": "Nhập đáp án...",
    "explanation": "Sai số tỉ đối: δg = (Δg / ḡ).100% = (0,258 / 9,876).100% ≈ 2,6124% ≈ 2,61%.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"96.4\" y1=\"22\" x2=\"96.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"144.7\" y1=\"22\" x2=\"144.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"193.1\" y1=\"22\" x2=\"193.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"241.5\" y1=\"22\" x2=\"241.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"289.8\" y1=\"22\" x2=\"289.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"160.8\" x2=\"314\" y2=\"160.8\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"135.5\" x2=\"314\" y2=\"135.5\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"85.1\" x2=\"314\" y2=\"85.1\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"34.6\" x2=\"314\" y2=\"34.6\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"96.4\" y1=\"183.0\" x2=\"96.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"96.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"144.7\" y1=\"183.0\" x2=\"144.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"144.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"193.1\" y1=\"183.0\" x2=\"193.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"193.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"241.5\" y1=\"183.0\" x2=\"241.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"241.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">40</text><line x1=\"289.8\" y1=\"183.0\" x2=\"289.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"289.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">50</text><line x1=\"45.0\" y1=\"160.8\" x2=\"51.0\" y2=\"160.8\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"164.3\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"45.0\" y1=\"135.5\" x2=\"51.0\" y2=\"135.5\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"139.0\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"45.0\" y1=\"85.1\" x2=\"51.0\" y2=\"85.1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"88.6\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"45.0\" y1=\"34.6\" x2=\"51.0\" y2=\"34.6\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"38.1\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">12</text><line x1=\"96.4\" y1=\"135.5\" x2=\"96.4\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"96.4\" y1=\"135.5\" x2=\"48.0\" y2=\"135.5\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"193.1\" y1=\"85.1\" x2=\"193.1\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"193.1\" y1=\"85.1\" x2=\"48.0\" y2=\"85.1\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"289.8\" y1=\"34.6\" x2=\"289.8\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"289.8\" y1=\"34.6\" x2=\"48.0\" y2=\"34.6\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,160.8 96.4,135.5 193.1,85.1 289.8,34.6\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"160.8\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"96.4\" cy=\"135.5\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"193.1\" cy=\"85.1\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"289.8\" cy=\"34.6\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-5-p15-2",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.15) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • PHẦN III. (2,0 điểm) Câu trắc nghiệm trả lời ngắn",
    "partShort": "Đề 5 • TL",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Một ô tô xuất phát từ địa điểm M đi thẳng theo hướng Tây, sau khi đi được 120 km trong thời gian 1,5 giờ thì ô tô rẽ trái đi theo hướng Nam, đi thêm được quãng đường 60 km trong 1 giờ thì dừng lại. Tốc độ trung bình của ô tô từ lúc xuất phát đến lúc dừng lại bằng bao nhiêu km/h? (Làm tròn kết quả đến chữ số hàng đơn vị).",
    "acceptedAnswers": [
      "72",
      "72 km/h"
    ],
    "displayAnswer": "72 km/h",
    "placeholder": "Nhập đáp án...",
    "explanation": "Tổng quãng đường: s = 120 + 60 = 180 km. Tổng thời gian: t = 1,5 + 1 = 2,5 h. Tốc độ trung bình: v_tb = s / t = 180 / 2,5 = 72 km/h."
  },
  {
    "id": "ly-de-5-p15-3",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.15) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • PHẦN III. (2,0 điểm) Câu trắc nghiệm trả lời ngắn",
    "partShort": "Đề 5 • TL",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Một chiếc ca nô chuyển động thẳng ngược dòng nước từ bến A tới bến B. Biết rằng tốc độ của dòng nước không đổi là 4 km/h và tốc độ của ca nô khi nước yên lặng là 22 km/h. Tốc độ của ca nô so với bờ là bao nhiêu km/h? (Làm tròn kết quả đến chữ số hàng đơn vị).",
    "acceptedAnswers": [
      "18",
      "18 km/h"
    ],
    "displayAnswer": "18 km/h",
    "placeholder": "Nhập đáp án...",
    "explanation": "Ca nô chuyển động ngược dòng nên tốc độ của ca nô so với bờ: v₁₃ = v₁₂ - v₂₃ = 22 - 4 = 18 km/h."
  },
  {
    "id": "ly-de-5-p15-4",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.15) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • PHẦN III. (2,0 điểm) Câu trắc nghiệm trả lời ngắn",
    "partShort": "Đề 5 • TL",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Bạn Nam đi xe đạp điện từ nhà ở Đại Phong theo hướng Đông 2 km đến ngã tư Đại Minh, sau đó rẽ phải theo hướng Nam đi thêm 4 km tới trường THPT Đỗ Đăng Tuyển (Hình vẽ). Coi quỹ đạo bạn Nam đã đi là thẳng. Tính độ dịch chuyển tổng hợp của bạn Nam theo đơn vị km. (Làm tròn kết quả đến chữ số hàng phần mười).",
    "acceptedAnswers": [
      "4,5",
      "4.5",
      "4,5 km",
      "4.5 km"
    ],
    "displayAnswer": "4,5 km",
    "placeholder": "Nhập đáp án...",
    "explanation": "Hai đoạn đường theo hướng Đông (2 km) và hướng Nam (4 km) vuông góc với nhau nên độ lớn độ dịch chuyển tổng hợp: d = √(2² + 4²) = √20 ≈ 4,472 km ≈ 4,5 km.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 290 172\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"20\" y=\"18\" width=\"52\" height=\"28\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/>\n      <text x=\"46\" y=\"36\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">Nhà</text>\n      <line x1=\"72\" y1=\"32\" x2=\"180\" y2=\"32\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n      <polygon points=\"184,32 175,28 175,36\" fill=\"#2563eb\"/>\n      <text x=\"128\" y=\"24\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">2 km (Đông)</text>\n      <line x1=\"184\" y1=\"32\" x2=\"184\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n      <polygon points=\"184,132 180,123 188,123\" fill=\"#2563eb\"/>\n      <text x=\"225\" y=\"84\" font-size=\"11\" font-weight=\"700\">4 km (Nam)</text>\n      <rect x=\"150\" y=\"134\" width=\"68\" height=\"28\" rx=\"4\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"1.8\"/>\n      <text x=\"184\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">Trường</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-5-p15-5",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.15) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • B. PHẦN TỰ LUẬN (3,0 điểm)",
    "partShort": "Đề 5 • TL",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Một chất điểm chuyển động thẳng biến đổi đều có đồ thị vận tốc – thời gian như hình vẽ. Tính độ dịch chuyển của chất điểm trong 50 s đầu kể từ lúc khảo sát (t = 0).",
    "acceptedAnswers": [
      "350",
      "350 m",
      "350m"
    ],
    "displayAnswer": "350 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Từ đồ thị: tại t = 0 thì v₀ = 2 m/s; tại t = 50 s thì v = 12 m/s (kiểm tra độ dốc a = (12 - 2)/50 = 0,2 m/s², khớp các điểm (10; 4) và (30; 8)). Độ dịch chuyển trong 50 s đầu bằng diện tích hình thang giới hạn bởi đồ thị và trục thời gian: d = (v₀ + v).t / 2 = (2 + 12).50 / 2 = 350 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"96.4\" y1=\"22\" x2=\"96.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"144.7\" y1=\"22\" x2=\"144.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"193.1\" y1=\"22\" x2=\"193.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"241.5\" y1=\"22\" x2=\"241.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"289.8\" y1=\"22\" x2=\"289.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"160.8\" x2=\"314\" y2=\"160.8\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"135.5\" x2=\"314\" y2=\"135.5\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"85.1\" x2=\"314\" y2=\"85.1\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"34.6\" x2=\"314\" y2=\"34.6\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"96.4\" y1=\"183.0\" x2=\"96.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"96.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"144.7\" y1=\"183.0\" x2=\"144.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"144.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"193.1\" y1=\"183.0\" x2=\"193.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"193.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"241.5\" y1=\"183.0\" x2=\"241.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"241.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">40</text><line x1=\"289.8\" y1=\"183.0\" x2=\"289.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"289.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">50</text><line x1=\"45.0\" y1=\"160.8\" x2=\"51.0\" y2=\"160.8\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"164.3\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"45.0\" y1=\"135.5\" x2=\"51.0\" y2=\"135.5\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"139.0\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"45.0\" y1=\"85.1\" x2=\"51.0\" y2=\"85.1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"88.6\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"45.0\" y1=\"34.6\" x2=\"51.0\" y2=\"34.6\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"38.1\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">12</text><line x1=\"96.4\" y1=\"135.5\" x2=\"96.4\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"96.4\" y1=\"135.5\" x2=\"48.0\" y2=\"135.5\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"193.1\" y1=\"85.1\" x2=\"193.1\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"193.1\" y1=\"85.1\" x2=\"48.0\" y2=\"85.1\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"289.8\" y1=\"34.6\" x2=\"289.8\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"289.8\" y1=\"34.6\" x2=\"48.0\" y2=\"34.6\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,160.8 96.4,135.5 193.1,85.1 289.8,34.6\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"160.8\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"96.4\" cy=\"135.5\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"193.1\" cy=\"85.1\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"289.8\" cy=\"34.6\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-5-p15-6",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.15) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • B. PHẦN TỰ LUẬN (3,0 điểm)",
    "partShort": "Đề 5 • TL",
    "type": "short",
    "numberLabel": "Câu 2a",
    "question": "Một máy bay khi tiếp đất ở đường băng có vận tốc 60 m/s và bắt đầu hãm phanh chuyển động thẳng chậm dần đều để dừng lại. Sau khi hãm phanh được 15 s, máy bay đạt vận tốc 24 m/s. Chọn mốc thời gian lúc máy bay bắt đầu hãm phanh, chiều dương là chiều chuyển động của máy bay. a) Tính gia tốc của máy bay.",
    "acceptedAnswers": [
      "-2,4",
      "-2.4",
      "-2,4 m/s^2",
      "-2.4 m/s^2",
      "-2,4 m/s²",
      "-2.4 m/s²"
    ],
    "displayAnswer": "-2,4 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Gia tốc của máy bay: a = (v - v₀) / (t - t₀) = (24 - 60) / (15 - 0) = -36 / 15 = -2,4 m/s²."
  },
  {
    "id": "ly-de-5-p15-7",
    "testGroup": "de-5",
    "part": "Đề 5 (Tr.15) • THPT Đỗ Đăng Tuyển Đà Nẵng (2025–2026) • Mã 1021 • B. PHẦN TỰ LUẬN (3,0 điểm)",
    "partShort": "Đề 5 • TL",
    "type": "short",
    "numberLabel": "Câu 2b",
    "question": "Một máy bay khi tiếp đất ở đường băng có vận tốc 60 m/s và bắt đầu hãm phanh chuyển động thẳng chậm dần đều để dừng lại. Sau khi hãm phanh được 15 s, máy bay đạt vận tốc 24 m/s. Chọn mốc thời gian lúc máy bay bắt đầu hãm phanh, chiều dương là chiều chuyển động của máy bay. b) Tính quãng đường và thời gian máy bay đi tiếp kể từ lúc đạt vận tốc 24 m/s cho đến khi dừng hẳn.",
    "acceptedAnswers": [
      "s = 120 m; t = 10 s",
      "120 m và 10 s",
      "120 m; 10 s",
      "120; 10"
    ],
    "displayAnswer": "s = 120 m; t = 10 s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Kể từ lúc v₁ = 24 m/s đến khi dừng hẳn (v₂ = 0) với gia tốc a = -2,4 m/s²: Thời gian đi tiếp Δt = (v₂ - v₁) / a = (0 - 24) / (-2,4) = 10 s. Quãng đường đi tiếp s = (v₂² - v₁²) / (2a) = (0 - 24²) / (2.(-2,4)) = -576 / (-4,8) = 120 m."
  },
  {
    "id": "ly-de-6-p16-1",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.16) • THPT Quế Sơn • Mã 202 • PHẦN I. (3 điểm) Câu hỏi trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 6 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Muốn cho một vật chịu tác dụng của hai lực ở trạng thái cân bằng thì hai lực đó phải",
    "options": [
      {
        "key": "A",
        "text": "cùng phương, ngược chiều và độ lớn khác nhau."
      },
      {
        "key": "B",
        "text": "cùng phương, cùng độ lớn và ngược chiều."
      },
      {
        "key": "C",
        "text": "cùng phương, cùng chiều và cùng độ lớn."
      },
      {
        "key": "D",
        "text": "khác phương, cùng độ lớn và ngược chiều."
      }
    ],
    "correctKey": "B",
    "explanation": "Điều kiện cân bằng của vật chịu tác dụng của hai lực là hai lực đó phải cùng giá (cùng phương), cùng độ lớn và ngược chiều."
  },
  {
    "id": "ly-de-6-p16-2",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.16) • THPT Quế Sơn • Mã 202 • PHẦN I. (3 điểm) Câu hỏi trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 6 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Một người có trọng lượng 500 N đứng trên mặt đất. Lực mà mặt đất tác dụng lên người đó có độ lớn",
    "options": [
      {
        "key": "A",
        "text": "phụ thuộc vào nơi mà người đó đứng trên Trái Đất."
      },
      {
        "key": "B",
        "text": "Lớn hơn 500 N."
      },
      {
        "key": "C",
        "text": "nhỏ hơn 500 N."
      },
      {
        "key": "D",
        "text": "bằng 500 N."
      }
    ],
    "correctKey": "D",
    "explanation": "Người đứng yên cân bằng trên mặt đất nên phản lực N của mặt đất cân bằng với trọng lực P: N = P = 500 N."
  },
  {
    "id": "ly-de-6-p16-3",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.16) • THPT Quế Sơn • Mã 202 • PHẦN I. (3 điểm) Câu hỏi trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 6 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Theo định luật 1 Newton, một vật đang chuyển động, nếu không có lực nào tác dụng lên vật thì vật sẽ",
    "options": [
      {
        "key": "A",
        "text": "tiếp tục chuyển động thẳng đều."
      },
      {
        "key": "B",
        "text": "chuyển động chậm dần rồi dừng lại."
      },
      {
        "key": "C",
        "text": "tiếp tục chuyển động có gia tốc."
      },
      {
        "key": "D",
        "text": "dừng lại ngay lập tức."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật I Newton, nếu không chịu tác dụng của lực nào thì vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều."
  },
  {
    "id": "ly-de-6-p16-4",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.16) • THPT Quế Sơn • Mã 202 • PHẦN I. (3 điểm) Câu hỏi trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 6 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Công thức tính độ lớn của trọng lực là:",
    "options": [
      {
        "key": "A",
        "text": "P = mN."
      },
      {
        "key": "B",
        "text": "P = ma."
      },
      {
        "key": "C",
        "text": "P = mg."
      },
      {
        "key": "D",
        "text": "P = μN."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ lớn của trọng lực (trọng lượng) được tính bằng công thức P = mg."
  },
  {
    "id": "ly-de-6-p16-5",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.16) • THPT Quế Sơn • Mã 202 • PHẦN I. (3 điểm) Câu hỏi trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 6 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Khi vật A tác dụng lên vật B một lực F⃗_AB thì vật B cũng tác dụng trở lại vật A một lực F⃗_BA. Hệ thức đúng là",
    "options": [
      {
        "key": "A",
        "text": "F⃗_AB = F⃗_BA."
      },
      {
        "key": "B",
        "text": "F⃗_AB = -F⃗_BA."
      },
      {
        "key": "C",
        "text": "F⃗_AB = 1 / F⃗_BA."
      },
      {
        "key": "D",
        "text": "F⃗_AB = -1 / F⃗_BA."
      }
    ],
    "correctKey": "B",
    "explanation": "Theo định luật III Newton, hai lực tương tác giữa A và B cùng giá, cùng độ lớn, ngược chiều: F⃗_AB = -F⃗_BA."
  },
  {
    "id": "ly-de-6-p16-6",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.16) • THPT Quế Sơn • Mã 202 • PHẦN I. (3 điểm) Câu hỏi trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 6 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Cặp \"lực và phản lực\" trong định luật III Niutơn",
    "options": [
      {
        "key": "A",
        "text": "ngược chiều nhưng không bằng nhau về độ lớn."
      },
      {
        "key": "B",
        "text": "bằng nhau về độ lớn nhưng cùng chiều."
      },
      {
        "key": "C",
        "text": "tác dụng vào cùng một vật."
      },
      {
        "key": "D",
        "text": "tác dụng vào hai vật khác nhau."
      }
    ],
    "correctKey": "D",
    "explanation": "Lực và phản lực luôn tác dụng vào hai vật khác nhau, cùng giá, cùng độ lớn và ngược chiều."
  },
  {
    "id": "ly-de-6-p16-7",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.16) • THPT Quế Sơn • Mã 202 • PHẦN I. (3 điểm) Câu hỏi trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 6 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Trong thời gian chuyển động là t, một vật đi được quãng đường là s. Công thức tính quãng đường trong chuyển động rơi tự do không vận tốc ban đầu?",
    "options": [
      {
        "key": "A",
        "text": "s = g.t."
      },
      {
        "key": "B",
        "text": "s = gt² / 2."
      },
      {
        "key": "C",
        "text": "s = g.t²."
      },
      {
        "key": "D",
        "text": "s = g².t."
      }
    ],
    "correctKey": "B",
    "explanation": "Chuyển động rơi tự do không vận tốc đầu có gia tốc g nên quãng đường s = (1/2).g.t² = gt² / 2."
  },
  {
    "id": "ly-de-6-p16-8",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.16) • THPT Quế Sơn • Mã 202 • PHẦN I. (3 điểm) Câu hỏi trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 6 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Một vật đang chuyển động trên mặt đường nằm ngang nhờ lực kéo F⃗. Sau khi ngừng tác dụng lực kéo F⃗, thì vật vẫn tiếp tục chuyển động, vì có:",
    "options": [
      {
        "key": "A",
        "text": "Lực tác dụng ban đầu."
      },
      {
        "key": "B",
        "text": "Lực ma sát."
      },
      {
        "key": "C",
        "text": "Trọng lực."
      },
      {
        "key": "D",
        "text": "Quán tính."
      }
    ],
    "correctKey": "D",
    "explanation": "Do có quán tính (tính chất bảo toàn trạng thái chuyển động), vật không thể dừng ngay khi ngừng tác dụng lực kéo mà vẫn tiếp tục chuyển động thêm một đoạn."
  },
  {
    "id": "ly-de-6-p17-1",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.17) • THPT Quế Sơn • Mã 202 • PHẦN I. (3 điểm) Câu hỏi trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 6 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một vật trượt có ma sát trên một mặt tiếp xúc nằm ngang. Nếu diện tích tiếp xúc của vật đó tăng 3 lần thì độ lớn lực ma sát trượt giữa vật và mặt tiếp xúc sẽ",
    "options": [
      {
        "key": "A",
        "text": "tăng 3 lần."
      },
      {
        "key": "B",
        "text": "giảm 3 lần."
      },
      {
        "key": "C",
        "text": "không thay đổi."
      },
      {
        "key": "D",
        "text": "giảm 6 lần."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ lớn lực ma sát trượt F_ms = μ.N không phụ thuộc vào diện tích mặt tiếp xúc nên lực ma sát trượt không thay đổi."
  },
  {
    "id": "ly-de-6-p17-2",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.17) • THPT Quế Sơn • Mã 202 • PHẦN I. (3 điểm) Câu hỏi trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 6 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Theo định luật 2 Newton, vectơ gia tốc của vật",
    "options": [
      {
        "key": "A",
        "text": "cùng hướng với lực tác dụng lên vật."
      },
      {
        "key": "B",
        "text": "có độ lớn tỉ lệ thuận với khối lượng của vật."
      },
      {
        "key": "C",
        "text": "ngược hướng với lực tác dụng lên vật."
      },
      {
        "key": "D",
        "text": "có độ lớn tỉ lệ nghịch với độ lớn của lực tác dụng lên vật."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật II Newton a⃗ = F⃗ / m, vì m > 0 nên vectơ gia tốc luôn cùng hướng với hợp lực tác dụng lên vật."
  },
  {
    "id": "ly-de-6-p17-3",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.17) • THPT Quế Sơn • Mã 202 • PHẦN I. (3 điểm) Câu hỏi trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 6 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Trong chuyển động thẳng không đổi chiều thì",
    "options": [
      {
        "key": "A",
        "text": "quãng đường lớn hơn độ dịch chuyển."
      },
      {
        "key": "B",
        "text": "quãng đường bằng độ lớn độ dịch chuyển."
      },
      {
        "key": "C",
        "text": "quãng đường lớn hơn độ lớn độ dịch chuyển."
      },
      {
        "key": "D",
        "text": "quãng đường bằng độ dịch chuyển."
      }
    ],
    "correctKey": "B",
    "explanation": "Trong chuyển động thẳng không đổi chiều, quãng đường đi được bằng độ lớn của độ dịch chuyển (s = |d|)."
  },
  {
    "id": "ly-de-6-p17-4",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.17) • THPT Quế Sơn • Mã 202 • PHẦN I. (3 điểm) Câu hỏi trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "Đề 6 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Trong chuyển động thẳng chậm dần đều thì vectơ gia tốc và vectơ vận tốc của chất điểm",
    "options": [
      {
        "key": "A",
        "text": "có giá trị dương."
      },
      {
        "key": "B",
        "text": "có giá trị âm."
      },
      {
        "key": "C",
        "text": "ngược chiều."
      },
      {
        "key": "D",
        "text": "cùng chiều."
      }
    ],
    "correctKey": "C",
    "explanation": "Trong chuyển động thẳng chậm dần đều, vectơ gia tốc và vectơ vận tốc luôn ngược chiều nhau."
  },
  {
    "id": "ly-de-6-p17-5",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.17) • THPT Quế Sơn • Mã 202 • PHẦN II. (2 điểm) Câu hỏi trắc nghiệm đúng sai",
    "partShort": "Đề 6 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Đồ thị ở dưới mô tả sự thay đổi vận tốc theo thời gian trong chuyển động của một vật.",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Vật chuyển động nhanh dần đều từ lúc bắt đầu t = 0 đến t = 3 s.",
        "answer": "Đ",
        "explanation": "Từ t = 0 đến t = 3 s, vận tốc tăng đều tuyến tính từ 0 đến 20 m/s nên vật chuyển động thẳng nhanh dần đều."
      },
      {
        "label": "b)",
        "statement": "Trong khoảng thời gian từ t = 3 s đến t = 4 s vật đứng yên.",
        "answer": "S",
        "explanation": "Từ t = 3 s đến t = 4 s, vận tốc không đổi v = 20 m/s ≠ 0 nên vật chuyển động thẳng đều, không phải đứng yên."
      },
      {
        "label": "c)",
        "statement": "Gia tốc chuyển động của vật từ t = 4 s đến t = 5 s là 5 m/s².",
        "answer": "S",
        "explanation": "Gia tốc từ t = 4 s đến t = 5 s là a = (15 - 20) / (5 - 4) = -5 m/s² (chậm dần đều, gia tốc mang dấu âm), không phải +5 m/s²."
      },
      {
        "label": "d)",
        "statement": "Quãng đường vật đi được từ lúc bắt đầu t = 0 đến t = 3 s là 30 m.",
        "answer": "Đ",
        "explanation": "Quãng đường bằng diện tích tam giác dưới đồ thị v - t từ 0 đến 3 s: s = (1/2).3.20 = 30 m."
      }
    ],
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 360 205\" class=\"w-full max-w-[340px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- x: t=0..5 -> 55..305 (50px/s); y: v=0..20 -> 165..45 (6px per m/s) -->\n        <g stroke=\"#cbd5e1\" stroke-width=\"1\">\n          <line x1=\"105\" y1=\"45\" x2=\"105\" y2=\"165\"/><line x1=\"155\" y1=\"45\" x2=\"155\" y2=\"165\"/>\n          <line x1=\"205\" y1=\"45\" x2=\"205\" y2=\"165\"/><line x1=\"255\" y1=\"45\" x2=\"255\" y2=\"165\"/>\n          <line x1=\"305\" y1=\"45\" x2=\"305\" y2=\"165\"/>\n          <line x1=\"55\" y1=\"135\" x2=\"305\" y2=\"135\"/><line x1=\"55\" y1=\"105\" x2=\"305\" y2=\"105\"/>\n          <line x1=\"55\" y1=\"75\" x2=\"305\" y2=\"75\"/><line x1=\"55\" y1=\"45\" x2=\"305\" y2=\"45\"/>\n        </g>\n        <line x1=\"55\" y1=\"165\" x2=\"330\" y2=\"165\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"334,165 326,161 326,169\" fill=\"#0f172a\"/>\n        <line x1=\"55\" y1=\"165\" x2=\"55\" y2=\"22\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"55,18 51,26 59,26\" fill=\"#0f172a\"/>\n        <text x=\"320\" y=\"182\" font-size=\"11\" font-weight=\"700\">t (s)</text>\n        <text x=\"12\" y=\"24\" font-size=\"11\" font-weight=\"700\">v (m/s)</text>\n        <text x=\"44\" y=\"178\" font-size=\"10\" font-weight=\"600\">O</text>\n        <text x=\"102\" y=\"179\" font-size=\"10\" font-weight=\"600\">1</text>\n        <text x=\"152\" y=\"179\" font-size=\"10\" font-weight=\"600\">2</text>\n        <text x=\"202\" y=\"179\" font-size=\"10\" font-weight=\"600\">3</text>\n        <text x=\"252\" y=\"179\" font-size=\"10\" font-weight=\"600\">4</text>\n        <text x=\"302\" y=\"179\" font-size=\"10\" font-weight=\"600\">5</text>\n        <text x=\"38\" y=\"139\" font-size=\"10\" font-weight=\"600\">5</text>\n        <text x=\"33\" y=\"109\" font-size=\"10\" font-weight=\"600\">10</text>\n        <text x=\"33\" y=\"79\" font-size=\"10\" font-weight=\"600\">15</text>\n        <text x=\"33\" y=\"49\" font-size=\"10\" font-weight=\"600\">20</text>\n        <polyline points=\"55,165 205,45 255,45 305,75\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n        <circle cx=\"55\" cy=\"165\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"205\" cy=\"45\" r=\"3.5\" fill=\"#1d4ed8\"/>\n        <circle cx=\"255\" cy=\"45\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"305\" cy=\"75\" r=\"3.5\" fill=\"#1d4ed8\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-6-p17-6",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.17) • THPT Quế Sơn • Mã 202 • PHẦN II. (2 điểm) Câu hỏi trắc nghiệm đúng sai",
    "partShort": "Đề 6 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Một vật khối lượng m, chịu tác dụng của hợp lực có độ lớn F thì chuyển động có gia tốc a.",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Khi tăng độ lớn của hợp lực lên gấp đôi thì gia tốc của vật có độ lớn tăng gấp đôi.",
        "answer": "Đ",
        "explanation": "Vì a = F / m (với m không đổi) nên độ lớn gia tốc tỉ lệ thuận với độ lớn hợp lực."
      },
      {
        "label": "b)",
        "statement": "Gia tốc của vật luôn cùng hướng với hợp lực tác dụng lên vật.",
        "answer": "Đ",
        "explanation": "Theo định luật II Newton a⃗ = F⃗ / m, m > 0 nên a⃗ luôn cùng hướng với F⃗."
      },
      {
        "label": "c)",
        "statement": "Hợp lực F là nguyên nhân duy trì chuyển động của một vật.",
        "answer": "S",
        "explanation": "Lực là nguyên nhân làm thay đổi vận tốc (gây ra gia tốc), không phải nguyên nhân duy trì chuyển động."
      },
      {
        "label": "d)",
        "statement": "Nếu m = 200 g, F = 10 N thì gia tốc vật thu được là 200 m/s².",
        "answer": "S",
        "explanation": "Đổi m = 200 g = 0,2 kg ⇒ a = F / m = 10 / 0,2 = 50 m/s² ≠ 200 m/s²."
      }
    ]
  },
  {
    "id": "ly-de-6-p17-7",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.17) • THPT Quế Sơn • Mã 202 • PHẦN III. (2 điểm) Câu trắc nghiệm trả lời ngắn",
    "partShort": "Đề 6 • TL",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Một người bắt đầu cho xe máy chạy trên một đoạn đường thẳng: trong 10 giây đầu xe chạy được quãng đường 100 m, trong 10 giây tiếp theo xe chạy được 150 m. Tốc độ trung bình của xe máy trong 20 giây đầu tiên là bao nhiêu m/s?",
    "acceptedAnswers": [
      "12,5",
      "12.5",
      "12,5 m/s",
      "12.5 m/s"
    ],
    "displayAnswer": "12,5 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "v_tb = (s₁ + s₂) / (t₁ + t₂) = (100 + 150) / (10 + 10) = 250 / 20 = 12,5 m/s.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 360 205\" class=\"w-full max-w-[340px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- x: t=0..5 -> 55..305 (50px/s); y: v=0..20 -> 165..45 (6px per m/s) -->\n        <g stroke=\"#cbd5e1\" stroke-width=\"1\">\n          <line x1=\"105\" y1=\"45\" x2=\"105\" y2=\"165\"/><line x1=\"155\" y1=\"45\" x2=\"155\" y2=\"165\"/>\n          <line x1=\"205\" y1=\"45\" x2=\"205\" y2=\"165\"/><line x1=\"255\" y1=\"45\" x2=\"255\" y2=\"165\"/>\n          <line x1=\"305\" y1=\"45\" x2=\"305\" y2=\"165\"/>\n          <line x1=\"55\" y1=\"135\" x2=\"305\" y2=\"135\"/><line x1=\"55\" y1=\"105\" x2=\"305\" y2=\"105\"/>\n          <line x1=\"55\" y1=\"75\" x2=\"305\" y2=\"75\"/><line x1=\"55\" y1=\"45\" x2=\"305\" y2=\"45\"/>\n        </g>\n        <line x1=\"55\" y1=\"165\" x2=\"330\" y2=\"165\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"334,165 326,161 326,169\" fill=\"#0f172a\"/>\n        <line x1=\"55\" y1=\"165\" x2=\"55\" y2=\"22\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"55,18 51,26 59,26\" fill=\"#0f172a\"/>\n        <text x=\"320\" y=\"182\" font-size=\"11\" font-weight=\"700\">t (s)</text>\n        <text x=\"12\" y=\"24\" font-size=\"11\" font-weight=\"700\">v (m/s)</text>\n        <text x=\"44\" y=\"178\" font-size=\"10\" font-weight=\"600\">O</text>\n        <text x=\"102\" y=\"179\" font-size=\"10\" font-weight=\"600\">1</text>\n        <text x=\"152\" y=\"179\" font-size=\"10\" font-weight=\"600\">2</text>\n        <text x=\"202\" y=\"179\" font-size=\"10\" font-weight=\"600\">3</text>\n        <text x=\"252\" y=\"179\" font-size=\"10\" font-weight=\"600\">4</text>\n        <text x=\"302\" y=\"179\" font-size=\"10\" font-weight=\"600\">5</text>\n        <text x=\"38\" y=\"139\" font-size=\"10\" font-weight=\"600\">5</text>\n        <text x=\"33\" y=\"109\" font-size=\"10\" font-weight=\"600\">10</text>\n        <text x=\"33\" y=\"79\" font-size=\"10\" font-weight=\"600\">15</text>\n        <text x=\"33\" y=\"49\" font-size=\"10\" font-weight=\"600\">20</text>\n        <polyline points=\"55,165 205,45 255,45 305,75\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n        <circle cx=\"55\" cy=\"165\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"205\" cy=\"45\" r=\"3.5\" fill=\"#1d4ed8\"/>\n        <circle cx=\"255\" cy=\"45\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"305\" cy=\"75\" r=\"3.5\" fill=\"#1d4ed8\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-6-p17-8",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.17) • THPT Quế Sơn • Mã 202 • PHẦN III. (2 điểm) Câu trắc nghiệm trả lời ngắn",
    "partShort": "Đề 6 • TL",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Cho hai lực đồng quy có độ lớn F₁ = 60 N, F₂ = 30 N. Độ lớn của hợp lực, khi hai lực cùng phương, ngược chiều là bao nhiêu N?",
    "acceptedAnswers": [
      "30",
      "30 N",
      "30N"
    ],
    "displayAnswer": "30 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Khi hai lực cùng phương, ngược chiều: F = |F₁ - F₂| = |60 - 30| = 30 N."
  },
  {
    "id": "ly-de-6-p17-9",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.17) • THPT Quế Sơn • Mã 202 • PHẦN III. (2 điểm) Câu trắc nghiệm trả lời ngắn",
    "partShort": "Đề 6 • TL",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Một vật được ném ngang ở độ cao h = 180 m với vận tốc đầu v₀ = 10 m/s. Lấy g = 10 m/s². Bỏ qua lực cản không khí. Tầm bay xa của vật là bao nhiêu m?",
    "acceptedAnswers": [
      "60",
      "60 m",
      "60m"
    ],
    "displayAnswer": "60 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Thời gian rơi: t = √(2h/g) = √(2.180/10) = √36 = 6 s. Tầm bay xa: L = v₀.t = 10.6 = 60 m."
  },
  {
    "id": "ly-de-6-p17-10",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.17) • THPT Quế Sơn • Mã 202 • PHẦN III. (2 điểm) Câu trắc nghiệm trả lời ngắn",
    "partShort": "Đề 6 • TL",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Một vật được ném xiên từ mặt đất lên với vận tốc ban đầu là v₀ = 6 m/s theo phương hợp với phương ngang góc 45°. Cho g = 10 m/s². Tầm bay xa của vật là bao nhiêu m?",
    "acceptedAnswers": [
      "3,6",
      "3.6",
      "3,6 m",
      "3.6 m"
    ],
    "displayAnswer": "3,6 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Tầm bay xa của vật ném xiên từ mặt đất: L = v₀².sin(2α) / g = 6².sin(90°) / 10 = 36.1 / 10 = 3,6 m."
  },
  {
    "id": "ly-de-6-p18-1",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.18) • THPT Quế Sơn • Mã 202 • PHẦN IV. (3 Điểm) Tự luận",
    "partShort": "Đề 6 • TL",
    "type": "short",
    "numberLabel": "Bài 1a",
    "question": "Một người thả rơi tự do một hòn bi từ trên cao xuống đất và đo được thời gian rơi là 10 giây. Bỏ qua sức cản không khí. Lấy g = 9,8 m/s². a) Tính độ cao của nơi thả hòn bi so với mặt đất?",
    "acceptedAnswers": [
      "490",
      "490 m",
      "490m"
    ],
    "displayAnswer": "490 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Độ cao nơi thả hòn bi: h = (1/2).g.t² = (1/2).9,8.10² = 490 m."
  },
  {
    "id": "ly-de-6-p18-2",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.18) • THPT Quế Sơn • Mã 202 • PHẦN IV. (3 Điểm) Tự luận",
    "partShort": "Đề 6 • TL",
    "type": "short",
    "numberLabel": "Bài 1b",
    "question": "Một người thả rơi tự do một hòn bi từ trên cao xuống đất và đo được thời gian rơi là 10 giây. Bỏ qua sức cản không khí. Lấy g = 9,8 m/s². b) Tính vận tốc của hòn bi lúc vừa chạm đất?",
    "acceptedAnswers": [
      "98",
      "98 m/s",
      "98m/s"
    ],
    "displayAnswer": "98 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vận tốc của hòn bi lúc vừa chạm đất: v = g.t = 9,8.10 = 98 m/s."
  },
  {
    "id": "ly-de-6-p18-3",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.18) • THPT Quế Sơn • Mã 202 • PHẦN IV. (3 Điểm) Tự luận",
    "partShort": "Đề 6 • TL",
    "type": "short",
    "numberLabel": "Bài 2a",
    "question": "Một vật khối lượng 5 kg bắt đầu chuyển động thẳng nhanh dần đều trên mặt phẳng nằm ngang dưới tác dụng của lực kéo F⃗ theo phương ngang. Sau 5 giây thì vật đi được quãng đường 25 m. Chọn chiều dương là chiều chuyển động của vật. a) Tính độ lớn lực kéo F⃗ tác dụng vào vật?",
    "acceptedAnswers": [
      "10",
      "10 N",
      "10N"
    ],
    "displayAnswer": "10 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vật bắt đầu chuyển động (v₀ = 0), trong 5 s đầu chưa có ma sát: s = (1/2).a₁.t₁² ⇒ 25 = (1/2).a₁.5² ⇒ a₁ = 2 m/s². Độ lớn lực kéo: F = m.a₁ = 5.2 = 10 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 128\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"108\" x2=\"260\" y2=\"108\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <rect x=\"70\" y=\"64\" width=\"68\" height=\"44\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n      <text x=\"104\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\">m</text>\n      <line x1=\"138\" y1=\"86\" x2=\"215\" y2=\"86\" stroke=\"#dc2626\" stroke-width=\"2.8\"/>\n      <polygon points=\"222,86 212,81 212,91\" fill=\"#dc2626\"/>\n      <text x=\"185\" y=\"76\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">F⃗</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-6-p18-4",
    "testGroup": "de-6",
    "part": "Đề 6 (Tr.18) • THPT Quế Sơn • Mã 202 • PHẦN IV. (3 Điểm) Tự luận",
    "partShort": "Đề 6 • TL",
    "type": "short",
    "numberLabel": "Bài 2b",
    "question": "Một vật khối lượng 5 kg bắt đầu chuyển động thẳng nhanh dần đều trên mặt phẳng nằm ngang dưới tác dụng của lực kéo F⃗ theo phương ngang. Sau 5 giây thì vật đi được quãng đường 25 m. Chọn chiều dương là chiều chuyển động của vật. b) Sau 5 giây đó, vật chịu thêm một lực ma sát, biết hệ số ma sát giữa vật và mặt tiếp xúc là 0,1. Hãy tìm vận tốc của vật đạt được sau 20 giây tiếp theo? Lấy g = 10 m/s².",
    "acceptedAnswers": [
      "30",
      "30 m/s",
      "30m/s"
    ],
    "displayAnswer": "30 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vận tốc sau 5 s đầu: v₁ = a₁.t₁ = 2.5 = 10 m/s. Lực ma sát trượt: F_ms = μ.m.g = 0,1.5.10 = 5 N. Gia tốc trong giai đoạn tiếp theo: a₂ = (F - F_ms) / m = (10 - 5) / 5 = 1 m/s². Vận tốc sau 20 s tiếp theo: v₂ = v₁ + a₂.t₂ = 10 + 1.20 = 30 m/s.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 128\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"108\" x2=\"260\" y2=\"108\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <rect x=\"70\" y=\"64\" width=\"68\" height=\"44\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n      <text x=\"104\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\">m</text>\n      <line x1=\"138\" y1=\"86\" x2=\"215\" y2=\"86\" stroke=\"#dc2626\" stroke-width=\"2.8\"/>\n      <polygon points=\"222,86 212,81 212,91\" fill=\"#dc2626\"/>\n      <text x=\"185\" y=\"76\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">F⃗</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-7-p19-1",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.19) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Một ô tô đang chuyển động với vận tốc 10 m/s thì bắt đầu tăng tốc. Biết rằng sau 10 s kể từ khi tăng tốc, xe đạt vận tốc là 15 m/s. Gia tốc của xe là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "0,7 m/s²."
      },
      {
        "key": "B",
        "text": "0,6 m/s²."
      },
      {
        "key": "C",
        "text": "0,4 m/s²."
      },
      {
        "key": "D",
        "text": "0,5 m/s²."
      }
    ],
    "correctKey": "D",
    "explanation": "a = (v - v₀) / Δt = (15 - 10) / 10 = 0,5 m/s²."
  },
  {
    "id": "ly-de-7-p19-2",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.19) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Một vật trượt có ma sát trên một mặt tiếp xúc nằm ngang. Nếu diện tích tiếp xúc của vật đó giảm 3 lần thì độ lớn lực ma sát trượt giữa vật và mặt tiếp xúc sẽ",
    "options": [
      {
        "key": "A",
        "text": "giảm 3 lần."
      },
      {
        "key": "B",
        "text": "tăng 3 lần."
      },
      {
        "key": "C",
        "text": "giảm 6 lần."
      },
      {
        "key": "D",
        "text": "không thay đổi."
      }
    ],
    "correctKey": "D",
    "explanation": "Lực ma sát trượt không phụ thuộc vào diện tích mặt tiếp xúc nên độ lớn lực ma sát trượt không thay đổi."
  },
  {
    "id": "ly-de-7-p19-3",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.19) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Bi A có khối lượng lớn gấp 4 lần bi B. Tại cùng một lúc và ở cùng một độ cao, bi A được thả rơi còn bi B được ném theo phương nằm ngang. Nếu coi sức cản của không khí là không đáng kể thì",
    "options": [
      {
        "key": "A",
        "text": "bi A rơi chạm đất trước bi B."
      },
      {
        "key": "B",
        "text": "bi A rơi chạm đất sau bi B."
      },
      {
        "key": "C",
        "text": "cả hai bi đều rơi chạm đất cùng một lúc với vận tốc bằng nhau."
      },
      {
        "key": "D",
        "text": "cả hai bi đều rơi chạm đất cùng một lúc với vận tốc khác nhau."
      }
    ],
    "correctKey": "D",
    "explanation": "Thời gian rơi của cả hai bi đều bằng t = √(2h/g) nên chạm đất cùng lúc. Khi chạm đất, v_A = √(2gh) theo phương thẳng đứng còn v_B = √(v₀² + 2gh) > v_A (hướng xiên), nên vận tốc khác nhau."
  },
  {
    "id": "ly-de-7-p19-4",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.19) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Nếu một vật đang chuyển động có gia tốc mà lực tác dụng lên vật tăng lên thì vật sẽ thu được gia tốc",
    "options": [
      {
        "key": "A",
        "text": "lớn hơn."
      },
      {
        "key": "B",
        "text": "không đổi."
      },
      {
        "key": "C",
        "text": "nhỏ hơn."
      },
      {
        "key": "D",
        "text": "bằng 0."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật II Newton a = F / m, với khối lượng m không đổi, khi lực F tăng lên thì gia tốc a lớn hơn."
  },
  {
    "id": "ly-de-7-p19-5",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.19) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Khi móc một vật vào lực kế trong không khí thì lực kế chỉ 50 N. Nếu nhúng chìm vật đó vào trong nước, số chỉ lực kế sẽ:",
    "options": [
      {
        "key": "A",
        "text": "giảm đi."
      },
      {
        "key": "B",
        "text": "chỉ số 0."
      },
      {
        "key": "C",
        "text": "không đổi."
      },
      {
        "key": "D",
        "text": "tăng lên."
      }
    ],
    "correctKey": "A",
    "explanation": "Khi nhúng chìm vào nước, vật chịu thêm lực đẩy Archimedes hướng lên nên số chỉ lực kế T = P - F_A < P (giảm đi)."
  },
  {
    "id": "ly-de-7-p19-6",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.19) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Điều nào sau đây sai khi nói về đặc điểm của hai lực cân bằng?",
    "options": [
      {
        "key": "A",
        "text": "Cùng giá."
      },
      {
        "key": "B",
        "text": "Cùng độ lớn."
      },
      {
        "key": "C",
        "text": "Cùng chiều."
      },
      {
        "key": "D",
        "text": "Ngược chiều."
      }
    ],
    "correctKey": "C",
    "explanation": "Hai lực cân bằng phải cùng đặt lên một vật, cùng giá, cùng độ lớn và ngược chiều (không thể cùng chiều)."
  },
  {
    "id": "ly-de-7-p19-7",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.19) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Trong chuyển động thẳng nhanh dần đều theo chiều dương điều kiện nào dưới đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "a < 0; v > v₀."
      },
      {
        "key": "B",
        "text": "a > 0; v < v₀."
      },
      {
        "key": "C",
        "text": "a < 0; v < v₀."
      },
      {
        "key": "D",
        "text": "a > 0; v > v₀."
      }
    ],
    "correctKey": "D",
    "explanation": "Chuyển động theo chiều dương (v > 0) và nhanh dần đều nên gia tốc a > 0 và vận tốc tăng theo thời gian (v > v₀)."
  },
  {
    "id": "ly-de-7-p19-8",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.19) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Một xe ô tô đang chuyển động thẳng với vận tốc không đổi là 20 m/s. Hợp lực tác dụng lên ô tô có độ lớn bằng",
    "options": [
      {
        "key": "A",
        "text": "10 N."
      },
      {
        "key": "B",
        "text": "-20 N."
      },
      {
        "key": "C",
        "text": "0."
      },
      {
        "key": "D",
        "text": "20 N."
      }
    ],
    "correctKey": "C",
    "explanation": "Ô tô chuyển động thẳng với vận tốc không đổi (thẳng đều) nên a = 0 ⇒ hợp lực F = m.a = 0."
  },
  {
    "id": "ly-de-7-p19-9",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.19) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một xe khách đang chuyển động thẳng thì hãm phanh đột ngột, các hành khách ngồi trên xe sẽ",
    "options": [
      {
        "key": "A",
        "text": "đổ người về phía trước"
      },
      {
        "key": "B",
        "text": "ngả người về phía sau."
      },
      {
        "key": "C",
        "text": "ngả người sang bên phải."
      },
      {
        "key": "D",
        "text": "ngả người sang bên trái."
      }
    ],
    "correctKey": "A",
    "explanation": "Khi xe hãm phanh đột ngột, phần thân dưới dừng lại cùng xe còn phần thân trên theo quán tính vẫn tiếp tục chuyển động về phía trước nên hành khách bị đổ người về phía trước."
  },
  {
    "id": "ly-de-7-p19-10",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.19) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Độ dịch chuyển là",
    "options": [
      {
        "key": "A",
        "text": "một đại lượng vectơ, cho biết độ dài và hướng của sự thay đổi vị trí của vật."
      },
      {
        "key": "B",
        "text": "một đại lượng vectơ, cho biết hướng của sự thay đổi vị trí của vật."
      },
      {
        "key": "C",
        "text": "một đại lượng vô hướng, cho biết hướng của sự thay đổi vị trí của vật."
      },
      {
        "key": "D",
        "text": "một đại lượng vô hướng, cho biết độ dài và hướng của sự thay đổi vị trí của vật."
      }
    ],
    "correctKey": "A",
    "explanation": "Độ dịch chuyển là đại lượng vectơ cho biết cả độ dài và hướng của sự thay đổi vị trí của vật."
  },
  {
    "id": "ly-de-7-p20-1",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.20) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Theo đồ thị sau đây, vật chuyển động thẳng đều trong khoảng thời gian",
    "options": [
      {
        "key": "A",
        "text": "từ 0 đến t₂."
      },
      {
        "key": "B",
        "text": "từ 0 đến t₃."
      },
      {
        "key": "C",
        "text": "từ t₁ đến t₂."
      },
      {
        "key": "D",
        "text": "từ 0 đến t₁ và từ t₂ đến t₃."
      }
    ],
    "correctKey": "D",
    "explanation": "Đây là đồ thị độ dịch chuyển – thời gian (d - t): đoạn 0 → t₁ (độ dốc dương không đổi) và t₂ → t₃ (độ dốc âm không đổi) là chuyển động thẳng đều; đoạn t₁ → t₂ nằm ngang (d không đổi) là đứng yên.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 300 150\" class=\"w-full max-w-[280px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"40\" y1=\"120\" x2=\"275\" y2=\"120\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"279,120 271,116 271,124\" fill=\"#0f172a\"/>\n        <line x1=\"40\" y1=\"120\" x2=\"40\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"40,14 36,22 44,22\" fill=\"#0f172a\"/>\n        <text x=\"268\" y=\"136\" font-size=\"11\" font-weight=\"700\">t</text>\n        <text x=\"25\" y=\"24\" font-size=\"11\" font-weight=\"700\">d</text>\n        <text x=\"28\" y=\"132\" font-size=\"10\" font-weight=\"600\">O</text>\n        <g stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\">\n          <line x1=\"95\" y1=\"40\" x2=\"95\" y2=\"120\"/>\n          <line x1=\"185\" y1=\"40\" x2=\"185\" y2=\"120\"/>\n        </g>\n        <polyline points=\"40,120 95,40 185,40 245,120\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n        <text x=\"90\" y=\"135\" font-size=\"11\" font-weight=\"700\">t₁</text>\n        <text x=\"180\" y=\"135\" font-size=\"11\" font-weight=\"700\">t₂</text>\n        <text x=\"240\" y=\"135\" font-size=\"11\" font-weight=\"700\">t₃</text>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-7-p20-2",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.20) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Quy tắc nào sau đây không phải là quy tắc an toàn trong phòng thực hành Vật lí?",
    "options": [
      {
        "key": "A",
        "text": "Kiểm tra cẩn thận thiết bị, phương tiện, dụng cụ thí nghiệm trước khi sử dụng."
      },
      {
        "key": "B",
        "text": "Tắt công tắc nguồn thiết bị điện trước khi cắm hoặc tháo thiết bị điện."
      },
      {
        "key": "C",
        "text": "Chỉ tiến hành thí nghiệm khi được sự cho phép của giáo viên hướng dẫn thí nghiệm."
      },
      {
        "key": "D",
        "text": "Tiếp xúc trực tiếp với các vật và các thiết bị thí nghiệm có nhiệt độ cao."
      }
    ],
    "correctKey": "D",
    "explanation": "Không được tiếp xúc trực tiếp với các vật và thiết bị thí nghiệm có nhiệt độ cao để tránh bị bỏng."
  },
  {
    "id": "ly-de-7-p20-3",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.20) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Khi vật treo trên sợi dây nhẹ cân bằng thì trọng lực tác dụng lên vật",
    "options": [
      {
        "key": "A",
        "text": "cùng hướng với lực căng dây."
      },
      {
        "key": "B",
        "text": "cân bằng với lực căng dây."
      },
      {
        "key": "C",
        "text": "hợp với lực căng dây một góc 90°."
      },
      {
        "key": "D",
        "text": "bằng không."
      }
    ],
    "correctKey": "B",
    "explanation": "Vật đứng yên cân bằng dưới tác dụng của hai lực là trọng lực và lực căng dây nên trọng lực cân bằng với lực căng dây."
  },
  {
    "id": "ly-de-7-p20-4",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.20) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Đặc điểm nào sau đây không phải là của chuyển động rơi tự do?",
    "options": [
      {
        "key": "A",
        "text": "Chuyển động theo phương thẳng đứng, chiều từ trên xuống."
      },
      {
        "key": "B",
        "text": "Tại một vị trí xác định và ở gần mặt đất, mọi vật rơi tự do như nhau."
      },
      {
        "key": "C",
        "text": "Chuyển động nhanh dần đều."
      },
      {
        "key": "D",
        "text": "Chuyển động thẳng chậm dần đều."
      }
    ],
    "correctKey": "D",
    "explanation": "Chuyển động rơi tự do là chuyển động thẳng nhanh dần đều theo phương thẳng đứng, chiều từ trên xuống, không phải chậm dần đều."
  },
  {
    "id": "ly-de-7-p20-5",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.20) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Biểu thức nào sau đây là biểu thức của định luật II Newton khi vật có khối lượng không đổi?",
    "options": [
      {
        "key": "A",
        "text": "a⃗ = (v⃗ - v⃗₀) / (t - t₀)."
      },
      {
        "key": "B",
        "text": "F = m · a."
      },
      {
        "key": "C",
        "text": "a⃗ = F⃗ / m."
      },
      {
        "key": "D",
        "text": "a = (v - v₀) / (t - t₀)."
      }
    ],
    "correctKey": "C",
    "explanation": "Biểu thức đầy đủ dạng vectơ của định luật II Newton là a⃗ = F⃗ / m."
  },
  {
    "id": "ly-de-7-p20-6",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.20) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Dùng một lực kế như hình bên, biết rằng khi treo vật vào phía dưới thì số chỉ lực kế cho biết",
    "options": [
      {
        "key": "A",
        "text": "trọng lượng tác dụng vào vật là 3 N."
      },
      {
        "key": "B",
        "text": "trọng lượng vật là 2 N."
      },
      {
        "key": "C",
        "text": "khối lượng của vật là 2 kg."
      },
      {
        "key": "D",
        "text": "khối lượng vật là 3 N."
      }
    ],
    "correctKey": "B",
    "explanation": "Quả nặng có khối lượng m = 200 g = 0,2 kg nên trọng lượng P = m.g = 0,2.10 = 2 N, đúng bằng số chỉ 2 N trên mặt lực kế.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 flex justify-center\">\n      <svg viewBox=\"0 0 180 155\" class=\"w-40 h-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <circle cx=\"90\" cy=\"52\" r=\"40\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"2.2\"/>\n        <circle cx=\"90\" cy=\"52\" r=\"14\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n        <text x=\"90\" y=\"24\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\">0</text>\n        <text x=\"116\" y=\"42\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\">1</text>\n        <text x=\"115\" y=\"70\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#dc2626\">2</text>\n        <text x=\"90\" y=\"86\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\">3</text>\n        <text x=\"64\" y=\"70\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\">4</text>\n        <text x=\"64\" y=\"42\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\">5</text>\n        <!-- Kim chỉ đúng vạch 2 N -->\n        <line x1=\"90\" y1=\"52\" x2=\"112\" y2=\"65\" stroke=\"#dc2626\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n        <line x1=\"90\" y1=\"92\" x2=\"90\" y2=\"115\" stroke=\"#334155\" stroke-width=\"2\"/>\n        <rect x=\"68\" y=\"115\" width=\"44\" height=\"30\" rx=\"5\" fill=\"#475569\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n        <text x=\"90\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#ffffff\">200 g</text>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-7-p20-7",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.20) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Phát biểu nào sau đây là đúng khi nói về trọng lực?",
    "options": [
      {
        "key": "A",
        "text": "Điểm đặt của trọng lực là trọng tâm của vật."
      },
      {
        "key": "B",
        "text": "Trọng lực được xác định bởi biểu thức P⃗ = g⃗ / m."
      },
      {
        "key": "C",
        "text": "Trọng lực là lực đẩy của Trái Đất tác dụng lên vật."
      },
      {
        "key": "D",
        "text": "Trọng lực có phương nằm thẳng đứng và có chiều hướng ra xa Trái Đất."
      }
    ],
    "correctKey": "A",
    "explanation": "Trọng lực là lực hút của Trái Đất tác dụng lên vật, có điểm đặt tại trọng tâm của vật, phương thẳng đứng, chiều hướng về tâm Trái Đất và biểu thức P⃗ = m.g⃗."
  },
  {
    "id": "ly-de-7-p20-8",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.20) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN I. CÂU TRẮC NGHIỆM PHƯƠNG ÁN NHIỀU LỰA CHỌN",
    "partShort": "Đề 7 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Một chiếc thuyền xuôi dòng sông chuyển động theo hướng đông 4 km, sau đó vượt sông chuyển động 3 km về hướng nam. Độ dịch chuyển của thuyền là",
    "options": [
      {
        "key": "A",
        "text": "5 km."
      },
      {
        "key": "B",
        "text": "9 km."
      },
      {
        "key": "C",
        "text": "1 km."
      },
      {
        "key": "D",
        "text": "8 km."
      }
    ],
    "correctKey": "A",
    "explanation": "Hướng Đông và hướng Nam vuông góc với nhau nên độ lớn độ dịch chuyển: d = √(4² + 3²) = 5 km."
  },
  {
    "id": "ly-de-7-p20-9",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.20) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN II. CÂU TRẮC NGHIỆM ĐÚNG SAI",
    "partShort": "Đề 7 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Vật có m = 1 kg đang đứng yên. Tác dụng một lực F = 5 N hợp với phương ngang một góc là 30°. Sau khi chuyển động 4 s, vật đi được một quãng đường là 4 m. Sau 4 s, ngừng tác dụng lực kéo. Lấy g = 10 m/s².",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Gia tốc của vật chuyển động là 0,5 m/s²",
        "answer": "Đ",
        "explanation": "Trong 4 s đầu (v₀ = 0): s = (1/2).a.t² ⇒ 4 = (1/2).a.4² ⇒ a = 0,5 m/s²."
      },
      {
        "label": "b)",
        "statement": "Hệ số ma sát là 0,51",
        "answer": "Đ",
        "explanation": "Chiếu theo phương thẳng đứng: N = mg - F.sin 30° = 10 - 2,5 = 7,5 N. Chiếu theo phương ngang: F.cos 30° - μN = m.a ⇒ μ = (5.(√3/2) - 0,5) / 7,5 ≈ 0,5107 ≈ 0,51."
      },
      {
        "label": "c)",
        "statement": "Sau khi chuyển động được 4 s thì lực kéo bằng 0 vật đi thêm được quãng đường 5 m thì dừng lại.",
        "answer": "S",
        "explanation": "Tại t = 4 s, v₁ = a.t = 0,5.4 = 2 m/s. Khi ngừng kéo, N' = mg = 10 N ⇒ a' = -μg ≈ -5,11 m/s² ⇒ quãng đường đi thêm s' = (0 - v₁²) / (2a') = -4 / (-10,21) ≈ 0,39 m ≠ 5 m."
      },
      {
        "label": "d)",
        "statement": "Vật chuyển động thẳng chậm dần đều.",
        "answer": "S",
        "explanation": "Vật xuất phát từ trạng thái đứng yên nên trong 4 s đầu vật chuyển động thẳng nhanh dần đều (a = 0,5 m/s²); chỉ sau khi ngừng lực kéo mới chuyển động chậm dần đều."
      }
    ]
  },
  {
    "id": "ly-de-7-p21-1",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.21) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN II. CÂU TRẮC NGHIỆM ĐÚNG SAI",
    "partShort": "Đề 7 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Một vật rơi tự do không vận tốc đầu từ độ cao 80 m xuống đất. Lấy g = 10 m/s².",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Chuyển động rơi tự do là chuyển động có vận tốc ban đầu khác 0.",
        "answer": "S",
        "explanation": "Chuyển động rơi tự do không có vận tốc ban đầu (v₀ = 0)."
      },
      {
        "label": "b)",
        "statement": "Chuyển động rơi tự do là chuyển động chỉ dưới tác dụng của trọng lực.",
        "answer": "Đ",
        "explanation": "Đúng theo định nghĩa sự rơi tự do."
      },
      {
        "label": "c)",
        "statement": "Thời gian vật rơi đến khi chạm đất là 8 s.",
        "answer": "S",
        "explanation": "t = √(2h/g) = √(2.80/10) = √16 = 4 s ≠ 8 s."
      },
      {
        "label": "d)",
        "statement": "Đến khi chạm đất vật rơi với vận tốc 40 m/s.",
        "answer": "Đ",
        "explanation": "v = g.t = 10.4 = 40 m/s."
      }
    ]
  },
  {
    "id": "ly-de-7-p21-2",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.21) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN II. CÂU TRẮC NGHIỆM ĐÚNG SAI",
    "partShort": "Đề 7 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 3",
    "lead": "Một quả bóng đang nằm yên trên mặt đất thì bị một cầu thủ đá bằng một lực 13,5 N theo phương ngang và bóng lăn trên sân thu được gia tốc 6,5 m/s². Bỏ qua mọi ma sát, lấy g = 10 m/s².",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Hướng của gia tốc cùng hướng với lực tác dụng.",
        "answer": "Đ",
        "explanation": "Theo định luật II Newton a⃗ = F⃗ / m, gia tốc luôn cùng hướng với hợp lực tác dụng."
      },
      {
        "label": "b)",
        "statement": "Phản lực của mặt đất tác dụng lên quả bóng là 20 N.",
        "answer": "S",
        "explanation": "Khối lượng quả bóng m = F / a = 13,5 / 6,5 = 27/13 ≈ 2,08 kg ⇒ phản lực N = P = m.g ≈ 20,77 N ≠ 20 N."
      },
      {
        "label": "c)",
        "statement": "Trọng lượng của quả bóng có đơn vị là N.",
        "answer": "Đ",
        "explanation": "Đơn vị của trọng lượng (độ lớn trọng lực) trong hệ SI là Newton (N)."
      },
      {
        "label": "d)",
        "statement": "Khối lượng của quả bóng là 2 kg.",
        "answer": "S",
        "explanation": "m = F / a = 13,5 / 6,5 ≈ 2,08 kg ≠ 2 kg."
      }
    ]
  },
  {
    "id": "ly-de-7-p21-3",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.21) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN II. CÂU TRẮC NGHIỆM ĐÚNG SAI",
    "partShort": "Đề 7 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 4",
    "lead": "Một xe đạp chuyển động có đồ thị vận tốc – thời gian như hình vẽ bên:",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Gia tốc của xe là -0,1 m/s².",
        "answer": "Đ",
        "explanation": "a = (0 - 3) / (30 - 0) = -0,1 m/s²."
      },
      {
        "label": "b)",
        "statement": "Quãng đường xe đi được từ thời điểm ban đầu đến khi dừng lại là 135 m.",
        "answer": "S",
        "explanation": "Quãng đường bằng diện tích tam giác dưới đồ thị v - t: s = (1/2).3.30 = 45 m ≠ 135 m."
      },
      {
        "label": "c)",
        "statement": "Vận tốc ban đầu của xe là v₀ = 3 m/s.",
        "answer": "Đ",
        "explanation": "Tại t = 0, đồ thị cắt trục tung tại v₀ = 3 m/s."
      },
      {
        "label": "d)",
        "statement": "Xe chuyển động thẳng nhanh dần đều.",
        "answer": "S",
        "explanation": "Vận tốc giảm đều từ 3 m/s về 0 nên xe chuyển động thẳng chậm dần đều."
      }
    ],
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 360 195\" class=\"w-full max-w-[340px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- x: t=0..30 -> 50..320 (9px/s -> 45px per 5s); y: v=0..4 -> 155..35 (30px per m/s) -->\n        <g stroke=\"#cbd5e1\" stroke-width=\"1\">\n          <line x1=\"95\" y1=\"35\" x2=\"95\" y2=\"155\"/><line x1=\"140\" y1=\"35\" x2=\"140\" y2=\"155\"/>\n          <line x1=\"185\" y1=\"35\" x2=\"185\" y2=\"155\"/><line x1=\"230\" y1=\"35\" x2=\"230\" y2=\"155\"/>\n          <line x1=\"275\" y1=\"35\" x2=\"275\" y2=\"155\"/><line x1=\"320\" y1=\"35\" x2=\"320\" y2=\"155\"/>\n          <line x1=\"50\" y1=\"125\" x2=\"320\" y2=\"125\"/><line x1=\"50\" y1=\"95\" x2=\"320\" y2=\"95\"/>\n          <line x1=\"50\" y1=\"65\" x2=\"320\" y2=\"65\"/><line x1=\"50\" y1=\"35\" x2=\"320\" y2=\"35\"/>\n        </g>\n        <line x1=\"50\" y1=\"155\" x2=\"342\" y2=\"155\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"346,155 338,151 338,159\" fill=\"#0f172a\"/>\n        <line x1=\"50\" y1=\"155\" x2=\"50\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"50,14 46,22 54,22\" fill=\"#0f172a\"/>\n        <text x=\"330\" y=\"175\" font-size=\"11\" font-weight=\"700\">t (s)</text>\n        <text x=\"10\" y=\"22\" font-size=\"11\" font-weight=\"700\">v (m/s)</text>\n        <text x=\"41\" y=\"170\" font-size=\"10\">O</text>\n        <text x=\"92\" y=\"170\" font-size=\"10\">5</text><text x=\"134\" y=\"170\" font-size=\"10\">10</text>\n        <text x=\"179\" y=\"170\" font-size=\"10\">15</text><text x=\"224\" y=\"170\" font-size=\"10\">20</text>\n        <text x=\"269\" y=\"170\" font-size=\"10\">25</text><text x=\"314\" y=\"170\" font-size=\"10\">30</text>\n        <text x=\"37\" y=\"129\" font-size=\"10\">1</text><text x=\"37\" y=\"99\" font-size=\"10\">2</text>\n        <text x=\"37\" y=\"69\" font-size=\"10\">3</text><text x=\"37\" y=\"39\" font-size=\"10\">4</text>\n        <line x1=\"50\" y1=\"65\" x2=\"320\" y2=\"155\" stroke=\"#dc2626\" stroke-width=\"2.6\"/>\n        <circle cx=\"50\" cy=\"65\" r=\"3.5\" fill=\"#b91c1c\"/><circle cx=\"320\" cy=\"155\" r=\"3.5\" fill=\"#b91c1c\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-7-p21-4",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.21) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN III. CÂU TỰ LUẬN",
    "partShort": "Đề 7 • TL",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Một xe ô tô chạy trên một đoạn đường trong 5 h. Biết 2 h đầu xe chạy với tốc độ trung bình 60 km/h và 3 h sau xe chạy với vận tốc 40 km/h. Tính tốc độ trung bình của xe trong 5 h trên ra đơn vị km/h?",
    "acceptedAnswers": [
      "48",
      "48 km/h"
    ],
    "displayAnswer": "48 km/h",
    "placeholder": "Nhập đáp án...",
    "explanation": "Quãng đường 2 h đầu: s₁ = 60.2 = 120 km. Quãng đường 3 h sau: s₂ = 40.3 = 120 km. Tốc độ trung bình: v_tb = (120 + 120) / (2 + 3) = 240 / 5 = 48 km/h."
  },
  {
    "id": "ly-de-7-p21-5",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.21) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN III. CÂU TỰ LUẬN",
    "partShort": "Đề 7 • TL",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Một vật có khối lượng 8 kg đang nằm yên trên mặt phẳng ngang. Lấy g = 9,81 m/s². Trọng lượng của vật có độ lớn bằng bao nhiêu? (Kết quả làm tròn đến hàng phần mười)",
    "acceptedAnswers": [
      "78,5",
      "78.5",
      "78,5 N",
      "78.5 N"
    ],
    "displayAnswer": "78,5 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Trọng lượng của vật: P = m.g = 8.9,81 = 78,48 N ≈ 78,5 N."
  },
  {
    "id": "ly-de-7-p21-6",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.21) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN III. CÂU TỰ LUẬN",
    "partShort": "Đề 7 • TL",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Một toa tàu đang chuyển động thẳng với tốc độ không đổi. Lực cản tác dụng lên toa tàu có độ lớn 2000 N. Lực kéo toa tàu đó có độ lớn bằng bao nhiêu N?",
    "acceptedAnswers": [
      "2000",
      "2000 N",
      "2000N"
    ],
    "displayAnswer": "2000 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Toa tàu chuyển động thẳng đều (a = 0) nên lực kéo cân bằng với lực cản: F_k = F_c = 2000 N."
  },
  {
    "id": "ly-de-7-p21-7",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.21) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN III. CÂU TỰ LUẬN",
    "partShort": "Đề 7 • TL",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Xe ô tô đang chuyển động thẳng với vận tốc 20 m/s thì bị hãm phanh chuyển động chậm dần đều. Quãng đường xe đi được từ lúc hãm phanh đến khi xe dừng hẳn là 100 m. Gia tốc của xe là bao nhiêu m/s²?",
    "acceptedAnswers": [
      "-2",
      "-2 m/s^2",
      "-2 m/s²"
    ],
    "displayAnswer": "-2 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Chọn chiều dương là chiều chuyển động (v₀ = 20 m/s, v = 0, s = 100 m): v² - v₀² = 2.a.s ⇒ 0 - 20² = 2.a.100 ⇒ a = -400 / 200 = -2 m/s².",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 360 195\" class=\"w-full max-w-[340px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- x: t=0..30 -> 50..320 (9px/s -> 45px per 5s); y: v=0..4 -> 155..35 (30px per m/s) -->\n        <g stroke=\"#cbd5e1\" stroke-width=\"1\">\n          <line x1=\"95\" y1=\"35\" x2=\"95\" y2=\"155\"/><line x1=\"140\" y1=\"35\" x2=\"140\" y2=\"155\"/>\n          <line x1=\"185\" y1=\"35\" x2=\"185\" y2=\"155\"/><line x1=\"230\" y1=\"35\" x2=\"230\" y2=\"155\"/>\n          <line x1=\"275\" y1=\"35\" x2=\"275\" y2=\"155\"/><line x1=\"320\" y1=\"35\" x2=\"320\" y2=\"155\"/>\n          <line x1=\"50\" y1=\"125\" x2=\"320\" y2=\"125\"/><line x1=\"50\" y1=\"95\" x2=\"320\" y2=\"95\"/>\n          <line x1=\"50\" y1=\"65\" x2=\"320\" y2=\"65\"/><line x1=\"50\" y1=\"35\" x2=\"320\" y2=\"35\"/>\n        </g>\n        <line x1=\"50\" y1=\"155\" x2=\"342\" y2=\"155\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"346,155 338,151 338,159\" fill=\"#0f172a\"/>\n        <line x1=\"50\" y1=\"155\" x2=\"50\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"50,14 46,22 54,22\" fill=\"#0f172a\"/>\n        <text x=\"330\" y=\"175\" font-size=\"11\" font-weight=\"700\">t (s)</text>\n        <text x=\"10\" y=\"22\" font-size=\"11\" font-weight=\"700\">v (m/s)</text>\n        <text x=\"41\" y=\"170\" font-size=\"10\">O</text>\n        <text x=\"92\" y=\"170\" font-size=\"10\">5</text><text x=\"134\" y=\"170\" font-size=\"10\">10</text>\n        <text x=\"179\" y=\"170\" font-size=\"10\">15</text><text x=\"224\" y=\"170\" font-size=\"10\">20</text>\n        <text x=\"269\" y=\"170\" font-size=\"10\">25</text><text x=\"314\" y=\"170\" font-size=\"10\">30</text>\n        <text x=\"37\" y=\"129\" font-size=\"10\">1</text><text x=\"37\" y=\"99\" font-size=\"10\">2</text>\n        <text x=\"37\" y=\"69\" font-size=\"10\">3</text><text x=\"37\" y=\"39\" font-size=\"10\">4</text>\n        <line x1=\"50\" y1=\"65\" x2=\"320\" y2=\"155\" stroke=\"#dc2626\" stroke-width=\"2.6\"/>\n        <circle cx=\"50\" cy=\"65\" r=\"3.5\" fill=\"#b91c1c\"/><circle cx=\"320\" cy=\"155\" r=\"3.5\" fill=\"#b91c1c\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-7-p21-8",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.21) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN III. CÂU TỰ LUẬN",
    "partShort": "Đề 7 • TL",
    "type": "short",
    "numberLabel": "Câu 5",
    "question": "Một vật có khối lượng 500 g chuyển động nhanh dần đều với vận tốc ban đầu 2 m/s. Sau thời gian 4 s, vật di chuyển được quãng đường 24 m. Biết vật luôn chịu tác dụng của lực kéo F_k và lực cản F_c = 0,5 N (lực cản luôn ngược chiều lực kéo). Giá trị của F_k là bao nhiêu N?",
    "acceptedAnswers": [
      "1,5",
      "1.5",
      "1,5 N",
      "1.5 N"
    ],
    "displayAnswer": "1,5 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Đổi m = 500 g = 0,5 kg. Từ s = v₀.t + (1/2).a.t² ⇒ 24 = 2.4 + (1/2).a.4² ⇒ 8a = 16 ⇒ a = 2 m/s². Theo định luật II Newton: F_k - F_c = m.a ⇒ F_k = 0,5.2 + 0,5 = 1,5 N."
  },
  {
    "id": "ly-de-7-p21-9",
    "testGroup": "de-7",
    "part": "Đề 7 (Tr.21) • THPT Phả Lại Hải Dương • Mã 102 • PHẦN III. CÂU TỰ LUẬN",
    "partShort": "Đề 7 • TL",
    "type": "short",
    "numberLabel": "Câu 6",
    "question": "Một quả cầu có thể tích 20 cm³ lơ lửng trong nước, khối lượng riêng của nước là 1 g/cm³. Lấy g = 9,8 m/s², lực đẩy Archimedes tác dụng lên quả cầu là bao nhiêu N?",
    "acceptedAnswers": [
      "0,196",
      "0.196",
      "0,196 N",
      "0.196 N"
    ],
    "displayAnswer": "0,196 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Quả cầu lơ lửng nên chìm hoàn toàn: V = 20 cm³ = 2.10⁻⁵ m³, ρ = 1 g/cm³ = 1000 kg/m³. Lực đẩy Archimedes: F_A = ρ.g.V = 1000.9,8.2.10⁻⁵ = 0,196 N."
  },
  {
    "id": "ly-de-8-p22-1",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.22) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (5đ)",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Đồ thị độ dịch chuyển theo thời gian của chuyển động thẳng đều là một",
    "options": [
      {
        "key": "A",
        "text": "đoạn thẳng."
      },
      {
        "key": "B",
        "text": "đường parabol."
      },
      {
        "key": "C",
        "text": "đường hypebol."
      },
      {
        "key": "D",
        "text": "hình tròn."
      }
    ],
    "correctKey": "A",
    "explanation": "Độ dịch chuyển trong chuyển động thẳng đều là hàm bậc nhất theo thời gian d = d₀ + v.t nên đồ thị là một đoạn thẳng (đường thẳng)."
  },
  {
    "id": "ly-de-8-p22-2",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.22) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (5đ)",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Bi A có khối lượng lớn gấp 4 lần bi B. Tại cùng một lúc và ở cùng một độ cao, bi A được thả rơi còn bi B được ném theo phương nằm ngang. Nếu coi sức cản của không khí là không đáng kể thì",
    "options": [
      {
        "key": "A",
        "text": "cả hai bi đều rơi chạm đất cùng một lúc với vận tốc bằng nhau."
      },
      {
        "key": "B",
        "text": "cả hai bi đều rơi chạm đất cùng một lúc với vận tốc khác nhau."
      },
      {
        "key": "C",
        "text": "bi A rơi chạm đất sau bi B"
      },
      {
        "key": "D",
        "text": "bi A rơi chạm đất trước bi B"
      }
    ],
    "correctKey": "B",
    "explanation": "Cả hai bi có cùng thời gian rơi t = √(2h/g) nên chạm đất cùng lúc, nhưng bi B có thêm vận tốc ngang v₀ nên vận tốc chạm đất khác nhau."
  },
  {
    "id": "ly-de-8-p22-3",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.22) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (5đ)",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Chọn đáp án đúng. Khi đang đi xe đạp trên đường nằm ngang, nếu ta ngừng đạp, xe vẫn đi tiếp chứ chưa dừng ngay. Đó là nhờ",
    "options": [
      {
        "key": "A",
        "text": "Phản lực của mặt đường."
      },
      {
        "key": "B",
        "text": "Quán tính của xe."
      },
      {
        "key": "C",
        "text": "Lực ma sát."
      },
      {
        "key": "D",
        "text": "Trọng lực của xe."
      }
    ],
    "correctKey": "B",
    "explanation": "Do quán tính, xe đạp có xu hướng bảo toàn vận tốc nên vẫn tiếp tục chuyển động khi ngừng đạp."
  },
  {
    "id": "ly-de-8-p22-4",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.22) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (5đ)",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Một hành khách ngồi trong xe A, nhìn qua cửa sổ thấy xe B bên cạnh và sân ga đều chuyển động như nhau. Như vậy",
    "options": [
      {
        "key": "A",
        "text": "xe A đứng yên, xe B chuyển động."
      },
      {
        "key": "B",
        "text": "xe A và xe B chạy ngược chiều."
      },
      {
        "key": "C",
        "text": "xe A và xe B chạy cùng chiều."
      },
      {
        "key": "D",
        "text": "xe A chạy, xe B đứng yên."
      }
    ],
    "correctKey": "D",
    "explanation": "Hành khách trên xe A thấy xe B và sân ga chuyển động như nhau chứng tỏ xe B đứng yên so với sân ga, còn xe A đang chạy."
  },
  {
    "id": "ly-de-8-p22-5",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.22) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (5đ)",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Gia tốc là một đại lượng",
    "options": [
      {
        "key": "A",
        "text": "vectơ, đặc trưng cho sự biến thiên nhanh hay chậm của chuyển động."
      },
      {
        "key": "B",
        "text": "đại số, đặc trưng cho tính không đổi của vận tốc."
      },
      {
        "key": "C",
        "text": "vectơ, đặc trưng cho sự biến thiên nhanh hay chậm của vận tốc."
      },
      {
        "key": "D",
        "text": "đại số, đặc trưng cho sự biến thiên nhanh hay chậm của chuyển động."
      }
    ],
    "correctKey": "C",
    "explanation": "Gia tốc là đại lượng vectơ đặc trưng cho sự biến thiên nhanh hay chậm của vận tốc theo thời gian."
  },
  {
    "id": "ly-de-8-p22-6",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.22) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (5đ)",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Một ô tô chuyển động thẳng chậm dần đều với vận tốc ban đầu 10 m/s và gia tốc 2 m/s². Vận tốc ô tô khi đi được 10 m đầu tiên là",
    "options": [
      {
        "key": "A",
        "text": "4,5 m/s."
      },
      {
        "key": "B",
        "text": "13,6 m/s."
      },
      {
        "key": "C",
        "text": "11,8 m/s."
      },
      {
        "key": "D",
        "text": "7,7 m/s."
      }
    ],
    "correctKey": "D",
    "explanation": "Chuyển động chậm dần đều: v₀ = 10 m/s, a = -2 m/s², s = 10 m. Ta có v² - v₀² = 2.a.s ⇒ v² = 10² + 2.(-2).10 = 60 ⇒ v = √60 ≈ 7,75 m/s ≈ 7,7 m/s."
  },
  {
    "id": "ly-de-8-p22-7",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.22) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (5đ)",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Chọn phát biểu đúng? Người ta dùng búa đóng một cây đinh vào một khối gỗ thì",
    "options": [
      {
        "key": "A",
        "text": "lực của búa tác dụng vào đinh lớn hơn lực đinh tác dụng vào búa."
      },
      {
        "key": "B",
        "text": "lực của búa tác dụng vào đinh nhỏ hơn lực đinh tác dụng vào búa."
      },
      {
        "key": "C",
        "text": "lực của búa tác dụng vào đinh về độ lớn bằng lực của đinh tác dụng vào búa."
      },
      {
        "key": "D",
        "text": "tùy thuộc đinh di chuyển nhiều hay ít mà lực do đinh tác dụng vào búa lớn hơn hay nhỏ hơn lực do búa tác dụng vào đinh."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định luật III Newton, lực búa tác dụng vào đinh và lực đinh tác dụng lại vào búa là cặp lực – phản lực nên luôn có cùng độ lớn.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 260 150\" class=\"w-full max-w-[260px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"30\" y=\"110\" width=\"200\" height=\"28\" rx=\"3\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2\"/>\n      <polygon points=\"126,74 134,74 132,110 128,110\" fill=\"#64748b\"/>\n      <rect x=\"122\" y=\"70\" width=\"16\" height=\"5\" fill=\"#334155\"/>\n      <rect x=\"115\" y=\"25\" width=\"38\" height=\"24\" rx=\"3\" fill=\"#475569\"/>\n      <rect x=\"153\" y=\"32\" width=\"76\" height=\"10\" rx=\"2\" fill=\"#92400e\"/>\n      <line x1=\"130\" y1=\"53\" x2=\"130\" y2=\"66\" stroke=\"#dc2626\" stroke-width=\"2.2\"/>\n      <polygon points=\"130,69 126,62 134,62\" fill=\"#dc2626\"/>\n    </svg></div>"
  },
  {
    "id": "ly-de-8-p22-8",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.22) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (5đ)",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Khi đo chiều dài L của chiếc bàn học, một học sinh viết được kết quả là L = 120 ± 2 (cm). Giá trị trung bình của L là",
    "options": [
      {
        "key": "A",
        "text": "2 cm."
      },
      {
        "key": "B",
        "text": "116 cm."
      },
      {
        "key": "C",
        "text": "118 cm."
      },
      {
        "key": "D",
        "text": "120 cm."
      }
    ],
    "correctKey": "D",
    "explanation": "Cách ghi kết quả phép đo L = L̄ ± ΔL ⇒ giá trị trung bình L̄ = 120 cm (và sai số tuyệt đối ΔL = 2 cm)."
  },
  {
    "id": "ly-de-8-p22-9",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.22) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (5đ)",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một vật bắt đầu chuyển động từ điểm O đến điểm B, sau đó chuyển động về điểm A (hình vẽ). Quãng đường và độ dời của vật tương ứng bằng",
    "options": [
      {
        "key": "A",
        "text": "7m; -3m."
      },
      {
        "key": "B",
        "text": "6m; -3m."
      },
      {
        "key": "C",
        "text": "7m; 3m."
      },
      {
        "key": "D",
        "text": "8m; -2m."
      }
    ],
    "correctKey": "C",
    "explanation": "Vật đi từ O (x = 0) đến B (x = -2 m) rồi về A (x = 3 m). Quãng đường: s = |0 - (-2)| + |3 - (-2)| = 2 + 5 = 7 m. Độ dịch chuyển (độ dời): d = x_A - x_O = 3 - 0 = 3 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 440 96\" class=\"w-full max-w-[440px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"28\" y1=\"54\" x2=\"418\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"424,54 416,50 416,58\" fill=\"#0f172a\"/><text x=\"426\" y=\"72\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\">x (m)</text><line x1=\"38.0\" y1=\"49\" x2=\"38.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"38.0\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">-2</text><line x1=\"110.8\" y1=\"49\" x2=\"110.8\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"110.8\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">-1</text><line x1=\"183.6\" y1=\"49\" x2=\"183.6\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"183.6\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">0</text><line x1=\"256.4\" y1=\"49\" x2=\"256.4\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"256.4\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">1</text><line x1=\"329.2\" y1=\"49\" x2=\"329.2\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"329.2\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">2</text><line x1=\"402.0\" y1=\"49\" x2=\"402.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"402.0\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">3</text><circle cx=\"38.0\" cy=\"54\" r=\"4\" fill=\"#dc2626\"/><text x=\"38.0\" y=\"34\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">B</text><circle cx=\"183.6\" cy=\"54\" r=\"4\" fill=\"#dc2626\"/><text x=\"183.6\" y=\"34\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">O</text><circle cx=\"402.0\" cy=\"54\" r=\"4\" fill=\"#dc2626\"/><text x=\"402.0\" y=\"34\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">A</text></svg></div>"
  },
  {
    "id": "ly-de-8-p22-10",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.22) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (5đ)",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Trong các hoạt động dưới đây, hoạt động nào tuân thủ theo nguyên tắc an toàn khi làm việc với các nguồn phóng xạ",
    "options": [
      {
        "key": "A",
        "text": "Tiếp xúc trực tiếp với chất phóng xạ."
      },
      {
        "key": "B",
        "text": "Sử dụng phương tiện phòng hộ cá nhân như quần áo phòng hộ, găng tay, mũ, áo chì."
      },
      {
        "key": "C",
        "text": "Đổ rác thải phóng xạ ra khu vực rác thải sinh hoạt."
      },
      {
        "key": "D",
        "text": "[Tiếp tục ở trang 23]"
      }
    ],
    "correctKey": "B",
    "explanation": "Khi làm việc với nguồn phóng xạ cần sử dụng đầy đủ phương tiện phòng hộ cá nhân (quần áo phòng hộ, găng tay, mũ, áo chì) để che chắn và hạn chế phơi nhiễm bức xạ."
  },
  {
    "id": "ly-de-8-p23-1",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.23) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Lực đẩy Archimedes tác dụng lên một vật nhúng trong chất lỏng bằng:",
    "options": [
      {
        "key": "A",
        "text": "trọng lượng phần chất lỏng bị vật chiếm chỗ."
      },
      {
        "key": "B",
        "text": "trọng lượng của vật."
      },
      {
        "key": "C",
        "text": "trọng lượng của chất lỏng."
      },
      {
        "key": "D",
        "text": "trọng lượng của phần vật nằm dưới mặt chất lỏng."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật Archimedes, lực đẩy Archimedes tác dụng lên một vật nhúng trong chất lỏng có độ lớn bằng trọng lượng phần chất lỏng bị vật chiếm chỗ: F_A = ρ·g·V_chìm."
  },
  {
    "id": "ly-de-8-p23-2",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.23) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Trong một bài thực hành, gia tốc rơi tự do được tính theo công thức g = 2h / t². Sai số tuyệt đối của phép đo được tính theo công thức",
    "options": [
      {
        "key": "A",
        "text": "Δg = ḡ·(Δh/h̄ + 2·Δt/t̄)."
      },
      {
        "key": "B",
        "text": "Δg = ḡ·(Δh/h + (2·Δt/t))."
      },
      {
        "key": "C",
        "text": "Δg = ḡ·(2·Δh/h̄ + (Δt/t̄)²)."
      },
      {
        "key": "D",
        "text": "Δg = ḡ·(2·Δh/h + (Δt/t)²)."
      }
    ],
    "correctKey": "A",
    "explanation": "Từ g = 2h/t², sai số tỉ đối là δg = Δg/ḡ = Δh/h̄ + 2·Δt/t̄, suy ra sai số tuyệt đối Δg = ḡ·(Δh/h̄ + 2·Δt/t̄) (dùng giá trị trung bình h̄, t̄, ḡ)."
  },
  {
    "id": "ly-de-8-p23-3",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.23) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Khi vật được ném theo phương ngang thì trên phương ngang Ox",
    "options": [
      {
        "key": "A",
        "text": "phương trình chuyển động y = v₀t + (1/2)gt²."
      },
      {
        "key": "B",
        "text": "vật chuyển động nhanh dần đều."
      },
      {
        "key": "C",
        "text": "vật chuyển động thẳng đều."
      },
      {
        "key": "D",
        "text": "vật có gia tốc a = g."
      }
    ],
    "correctKey": "C",
    "explanation": "Bỏ qua sức cản không khí, theo phương ngang Ox không có lực tác dụng nên gia tốc a_x = 0 và v_x = v₀ không đổi; vật chuyển động thẳng đều."
  },
  {
    "id": "ly-de-8-p23-4",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.23) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Chọn câu khẳng định đúng. Một phi hành gia đứng ở Mặt Trăng sẽ thấy:",
    "options": [
      {
        "key": "A",
        "text": "Mặt Trời và Trái Đất đứng yên, Mặt Trăng quay quanh Trái Đất."
      },
      {
        "key": "B",
        "text": "Mặt Trời đứng yên, Trái Đất quay quanh Mặt Trời, Mặt Trăng quay quanh Trái Đất."
      },
      {
        "key": "C",
        "text": "Mặt trăng đứng yên, Mặt Trời và Trái Đất quay quanh Mặt trăng."
      },
      {
        "key": "D",
        "text": "Mặt Trời đứng yên, Trái Đất và Mặt Trăng quay quanh Mặt Trời."
      }
    ],
    "correctKey": "C",
    "explanation": "Khi chọn hệ quy chiếu gắn với Mặt Trăng (nơi phi hành gia đứng), Mặt Trăng đứng yên còn Mặt Trời và Trái Đất chuyển động tương đối quanh Mặt Trăng."
  },
  {
    "id": "ly-de-8-p23-5",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.23) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Ý nghĩa của biển báo như hình vẽ là gì?",
    "options": [
      {
        "key": "A",
        "text": "Khu vực có hóa chất."
      },
      {
        "key": "B",
        "text": "Khu vực có chất phóng xạ."
      },
      {
        "key": "C",
        "text": "Khu vực được sử dụng lửa."
      },
      {
        "key": "D",
        "text": "Khu vực rửa dụng cụ thí nghiệm."
      }
    ],
    "correctKey": "B",
    "explanation": "Biểu tượng ba cánh quạt đen trong tam giác cảnh báo là kí hiệu quốc tế của khu vực có chất phóng xạ.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 flex justify-center\">\n      <svg viewBox=\"0 0 120 106\" class=\"w-28 h-auto block\" xmlns=\"http://www.w3.org/2000/svg\">\n        <polygon points=\"60,6 114,98 6,98\" fill=\"#facc15\" stroke=\"#0f172a\" stroke-width=\"4\" stroke-linejoin=\"round\"/>\n        <circle cx=\"60\" cy=\"64\" r=\"6\" fill=\"#0f172a\"/>\n        <path d=\"M60 55 L46 35 A24 24 0 0 1 74 35 Z\" fill=\"#0f172a\" transform=\"rotate(0 60 64)\"/>\n        <path d=\"M60 55 L46 35 A24 24 0 0 1 74 35 Z\" fill=\"#0f172a\" transform=\"rotate(120 60 64)\"/>\n        <path d=\"M60 55 L46 35 A24 24 0 0 1 74 35 Z\" fill=\"#0f172a\" transform=\"rotate(240 60 64)\"/>\n        <circle cx=\"60\" cy=\"64\" r=\"9\" fill=\"none\" stroke=\"#facc15\" stroke-width=\"3\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-8-p23-6",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.23) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Chỉ ra phát biểu sai. Độ lớn của lực ma sát trượt",
    "options": [
      {
        "key": "A",
        "text": "tỉ lệ với độ lớn của áp lực."
      },
      {
        "key": "B",
        "text": "phụ thuộc vào vật liệu và tính chất của hai mặt tiếp xúc."
      },
      {
        "key": "C",
        "text": "không phụ thuộc vào tốc độ của vật."
      },
      {
        "key": "D",
        "text": "phụ thuộc vào diện tích tiếp xúc của vật."
      }
    ],
    "correctKey": "D",
    "explanation": "Lực ma sát trượt F_mst = μ_t·N không phụ thuộc vào diện tích tiếp xúc và tốc độ của vật, tỉ lệ với độ lớn áp lực N và phụ thuộc vào vật liệu, tình trạng hai bề mặt tiếp xúc. Do đó D sai."
  },
  {
    "id": "ly-de-8-p23-7",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.23) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Một vật rơi tự do từ độ cao 10m xuống đất. Vận tốc khi chạm đất của vật là bao nhiêu ? Lấy g = 9,8 m/s²",
    "options": [
      {
        "key": "A",
        "text": "14,14 m/s"
      },
      {
        "key": "B",
        "text": "14,25 m/s"
      },
      {
        "key": "C",
        "text": "14m/s"
      },
      {
        "key": "D",
        "text": "196 m/s"
      }
    ],
    "correctKey": "C",
    "explanation": "Vận tốc chạm đất của vật rơi tự do: v = √(2gh) = √(2 × 9,8 × 10) = √196 = 14 m/s."
  },
  {
    "id": "ly-de-8-p23-8",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.23) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Lĩnh vực nghiên cứu nào sau đây là của Vật lí?",
    "options": [
      {
        "key": "A",
        "text": "Nghiên cứu về sự thay đổi của các chất khi kết hợp với nhau."
      },
      {
        "key": "B",
        "text": "Nghiên cứu về các dạng chuyển động và các dạng năng lượng khác nhau."
      },
      {
        "key": "C",
        "text": "Nghiên cứu sự phát minh và phát triển của các vi khuẩn."
      },
      {
        "key": "D",
        "text": "Nghiên cứu về sự hình thành và phát triển của các tầng lớp, giai cấp trong xã hội."
      }
    ],
    "correctKey": "B",
    "explanation": "Đối tượng nghiên cứu của Vật lí là các dạng vận động của vật chất (chuyển động) và năng lượng. A thuộc Hóa học, C thuộc Sinh học, D thuộc Xã hội học/Lịch sử."
  },
  {
    "id": "ly-de-8-p23-9",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.23) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Phương pháp nghiên cứu của Khoa học nói chung và Vật lí nói riêng được hình thành qua các thời kì phát triển của nền văn minh nhân loại, bao gồm hai phương pháp chính là gì?",
    "options": [
      {
        "key": "A",
        "text": "Phương pháp định tính và phương pháp định lượng."
      },
      {
        "key": "B",
        "text": "Phương pháp thực nghiệm và phương pháp thí nghiệm."
      },
      {
        "key": "C",
        "text": "Phương pháp thử nghiệm và phương pháp mô hình."
      },
      {
        "key": "D",
        "text": "Phương pháp lí thuyết và phương pháp thực nghiệm."
      }
    ],
    "correctKey": "D",
    "explanation": "Hai phương pháp nghiên cứu chính trong Khoa học và Vật lí là phương pháp lí thuyết và phương pháp thực nghiệm (lưu ý đáp án C ghi nhầm 'thử nghiệm' thay vì 'thực nghiệm')."
  },
  {
    "id": "ly-de-8-p23-10",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.23) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN I",
    "partShort": "Đề 8 • TN",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Phép đo nào sau đây là phép đo gián tiếp.",
    "options": [
      {
        "key": "A",
        "text": "Đo chiều cao của học sinh trong lớp."
      },
      {
        "key": "B",
        "text": "Đo tốc độ trung bình đi xe đạp từ nhà đến trường."
      },
      {
        "key": "C",
        "text": "Đo thời gian đi từ nhà đến trường."
      },
      {
        "key": "D",
        "text": "Đo cân nặng của học sinh trong lớp."
      }
    ],
    "correctKey": "B",
    "explanation": "Đo tốc độ trung bình cần đo trực tiếp quãng đường s và thời gian t rồi tính qua công thức v_tb = s/t, nên là phép đo gián tiếp. Các phép đo còn lại đều đo trực tiếp bằng thước, đồng hồ, cân."
  },
  {
    "id": "ly-de-8-p24-1",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.24) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN II. Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu 2. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.(2đ)",
    "partShort": "Đề 8 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Một lực F₁ tác dụng lên vật có khối lượng m₁ làm cho vật chuyển động với gia tốc a₁. Lực F₂ tác dụng lên vật có khối lượng m₂ làm cho vật chuyển động với gia tốc a₂.",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Nếu m₁ > m₂ thì a₁ < a₂",
        "answer": "S",
        "explanation": "Sai. Ta có a₁ = F₁/m₁ và a₂ = F₂/m₂. Chưa có điều kiện F₁ = F₂ nên không thể suy ra a₁ < a₂ chỉ từ m₁ > m₂."
      },
      {
        "label": "b)",
        "statement": "Độ lớn của lực F₁ là : F₁ = m₁.a₁",
        "answer": "Đ",
        "explanation": "Đúng. Theo định luật II Newton, khi chỉ có lực F₁ tác dụng lên vật m₁ thì F₁ = m₁·a₁."
      },
      {
        "label": "c)",
        "statement": "Nếu F₁ = F₂ = F tác dụng lên vật có khối lượng m₁ làm cho vật chuyển động với gia tốc 2 m/s², tác dụng lên vật có khối lượng m₂ làm cho vật chuyển động với gia tốc 6m/s². Lực F tác dụng lên vật có khối lượng m = 4m₁ + 3m₂ làm cho vật chuyển động với gia tốc 0,4 m/s².",
        "answer": "Đ",
        "explanation": "Đúng. Ta có m₁ = F/2, m₂ = F/6 ⇒ m = 4m₁ + 3m₂ = 4·(F/2) + 3·(F/6) = 2F + 0,5F = 2,5F. Suy ra a = F/m = F/(2,5F) = 0,4 m/s²."
      },
      {
        "label": "d)",
        "statement": "Nếu F₂ = 2N tác dụng vào một vật có khối lượng m₂ = 2kg lúc đầu đứng yên, trong khoảng thời gian 2s. Đoạn đường mà vật đó đi được trong khoảng thời gian đó là 2m.",
        "answer": "Đ",
        "explanation": "Đúng. Gia tốc a₂ = F₂/m₂ = 2/2 = 1 m/s². Quãng đường đi được từ trạng thái nghỉ: s = (1/2)·a₂·t² = (1/2)·1·2² = 2 m."
      }
    ]
  },
  {
    "id": "ly-de-8-p24-2",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.24) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN II. Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu 2. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.(2đ)",
    "partShort": "Đề 8 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Phương trình quỹ đạo của một vật được ném theo phương nằm ngang có dạng y = x²/20 (m). Biết g = 10m/s².",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Quỹ đạo chuyển động của vật là một đường cong.",
        "answer": "Đ",
        "explanation": "Đúng. Phương trình y = x²/20 là một nhánh parabol nên quỹ đạo chuyển động là đường cong."
      },
      {
        "label": "b)",
        "statement": "Vận tốc ban đầu là 10 m/s",
        "answer": "Đ",
        "explanation": "Đúng. So sánh y = (g / 2v₀²)·x² với y = x²/20 ⇒ 10/(2v₀²) = 1/20 ⇒ v₀² = 100 ⇒ v₀ = 10 m/s."
      },
      {
        "label": "c)",
        "statement": "Nếu tầm xa là 20m thì độ cao nơi ném cũng là 20m",
        "answer": "Đ",
        "explanation": "Đúng. Thay x = L = 20 m vào phương trình quỹ đạo: h = y = 20²/20 = 20 m."
      },
      {
        "label": "d)",
        "statement": "Vận tốc của vật sau 1 s kể từ lúc ném là 12m/s.",
        "answer": "S",
        "explanation": "Sai. Sau t = 1 s: v_x = v₀ = 10 m/s, v_y = gt = 10·1 = 10 m/s ⇒ v = √(v_x² + v_y²) = √(10² + 10²) = 10√2 ≈ 14,14 m/s ≠ 12 m/s."
      }
    ]
  },
  {
    "id": "ly-de-8-p24-3",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.24) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN III. Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu 6.(3đ)",
    "partShort": "Đề 8 • TL",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Một vật được ném ngang ở độ cao h so với mặt đất. Bỏ qua sức cản của không khí và lấy g = 10 m/s². Sau 5s vật chạm đất. Độ cao h bằng bao nhiêu m?",
    "acceptedAnswers": [
      "125",
      "125 m",
      "125m"
    ],
    "displayAnswer": "125 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Thời gian rơi của vật ném ngang chỉ phụ thuộc độ cao h: t = √(2h/g) ⇒ h = (1/2)gt² = (1/2) × 10 × 5² = 125 m."
  },
  {
    "id": "ly-de-8-p24-4",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.24) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN III. Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu 6.(3đ)",
    "partShort": "Đề 8 • TL",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Một xe đang chạy thẳng đều thì hãm phanh chuyển động chậm dần đều sau 20 giây dừng hẳn. Trong thời gian đó xe chạy được 120m. Xác định vận tốc lúc xe bắt đầu hãm phanh theo đơn vị m/s?",
    "acceptedAnswers": [
      "12",
      "12 m/s",
      "12m/s"
    ],
    "displayAnswer": "12 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Trong chuyển động chậm dần đều đến khi dừng hẳn (v = 0), quãng đường s = ((v₀ + v)/2)·t = (v₀/2)·20 = 10v₀ = 120 m ⇒ v₀ = 12 m/s."
  },
  {
    "id": "ly-de-8-p24-5",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.24) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN III. Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu 6.(3đ)",
    "partShort": "Đề 8 • TL",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Một vật rơi tự do từ độ cao h = 125 m với gia tốc g = 10 m/s². Quãng đường vật đi được trong giây thứ 3 là bao nhiêu m?",
    "acceptedAnswers": [
      "25",
      "25 m",
      "25m"
    ],
    "displayAnswer": "25 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Tổng thời gian rơi t = √(2h/g) = √(250/10) = 5 s (> 3 s). Quãng đường vật rơi trong giây thứ 3 là Δs₃ = s(3) - s(2) = (1/2)·10·(3² - 2²) = 5 × 5 = 25 m."
  },
  {
    "id": "ly-de-8-p24-6",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.24) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN III. Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu 6.(3đ)",
    "partShort": "Đề 8 • TL",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Một vật có trọng lượng riêng 22000N/m³. Treo vật vào một lực kế rồi nhúng ngập trong nước thì lực kế chỉ 30N. Hỏi nếu treo vật ở ngoài không khí thì lực kế chỉ bao nhiêu N ? Lấy trọng lượng riêng của nước là 10000N/m³.",
    "acceptedAnswers": [
      "55",
      "55 N",
      "55N"
    ],
    "displayAnswer": "55 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Khi nhúng ngập trong nước, số chỉ lực kế là T = P - F_A = (d_v - d_n)·V ⇒ (22000 - 10000)·V = 30 ⇒ V = 30/12000 = 0,0025 m³. Khi treo ngoài không khí, lực kế chỉ trọng lượng P = d_v·V = 22000 × 0,0025 = 55 N."
  },
  {
    "id": "ly-de-8-p24-7",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.24) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN III. Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu 6.(3đ)",
    "partShort": "Đề 8 • TL",
    "type": "short",
    "numberLabel": "Câu 5",
    "question": "Một vật có khối lượng m = 2,5kg đang nằm yên trên mặt bàn nằm ngang thì được kéo bằng một lực có độ lớn F = 10 N theo hướng tạo với mặt phẳng ngang một góc 30°. Biết lực ma sát giữa vật và mặt sàn là F_ms = 6,5N. Vận tốc của vật sau 5 giây kể từ lúc bắt đầu chịu lực tác dụng là bao nhiêu m/s? cho √3 = 1,73.",
    "acceptedAnswers": [
      "4.3",
      "4,3",
      "4.3 m/s",
      "4,3 m/s"
    ],
    "displayAnswer": "4,3 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Thành phần lực kéo theo phương ngang: F_x = F·cos30° = 10·(√3/2) = 5 × 1,73 = 8,65 N. Gia tốc vật: a = (F_x - F_ms)/m = (8,65 - 6,5)/2,5 = 2,15/2,5 = 0,86 m/s². Sau t = 5 s (v₀ = 0): v = a·t = 0,86 × 5 = 4,3 m/s."
  },
  {
    "id": "ly-de-8-p24-8",
    "testGroup": "de-8",
    "part": "Đề 8 (Tr.24) • THPT Tân Thông Hội TP.HCM • Mã 101 • PHẦN III. Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu 6.(3đ)",
    "partShort": "Đề 8 • TL",
    "type": "short",
    "numberLabel": "Câu 6",
    "question": "Hai quả bóng có khối lượng lần lượt là m₁ và m₂, dùng tay ép sát hai quả bóng vào nhau trên mặt phẳng ngang. Khi buông tay, quả bóng có khối lượng m₁ lăn được quãng đường S₁=16(m) và quả bóng có khối lượng m₂ lăn được quãng đường S₂=4(m) rồi dừng lại. Biết sau khi rời nhau, hai quả bóng chuyển động chậm dần đều với gia tốc không đổi. Tính tỉ số khối lượng m₂/m₁?",
    "acceptedAnswers": [
      "2"
    ],
    "displayAnswer": "2",
    "placeholder": "Nhập đáp án...",
    "explanation": "Khi tương tác đẩy nhau, theo định luật III Newton F₁₂ = F₂₁ ⇒ m₁a₁' = m₂a₂' ⇒ m₁v₁ = m₂v₂ (do cùng thời gian tương tác Δt và ban đầu đứng yên), suy ra m₂/m₁ = v₁/v₂. Sau khi rời nhau, hai quả bóng chuyển động chậm dần đều với cùng gia tốc hãm a đến khi dừng: v₁² = 2aS₁ và v₂² = 2aS₂ ⇒ m₂/m₁ = v₁/v₂ = √(S₁/S₂) = √(16/4) = 2."
  },
  {
    "id": "ly-de-9-p25-1",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.25) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I (4,5 điểm). Câu trắc nghiệm phương án nhiều lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Một người khảo sát chuyển động thẳng của ô tô trong 5 giờ. Biết ô tô chạy trên một đoạn đường thẳng từ A đến B và đồ thị độ dịch chuyển (d) theo thời gian (t) như hình vẽ. Độ dịch chuyển của xe trong suốt quá trình chuyển động là",
    "options": [
      {
        "key": "A",
        "text": "100km."
      },
      {
        "key": "B",
        "text": "120km."
      },
      {
        "key": "C",
        "text": "30km."
      },
      {
        "key": "D",
        "text": "150km."
      }
    ],
    "correctKey": "B",
    "explanation": "Tại t = 0 h, tọa độ ban đầu d₀ = 30 km. Tại t = 5 h, tọa độ cuối d₅ = 150 km. Độ dịch chuyển của xe trong suốt quá trình chuyển động là Δd = d₅ - d₀ = 150 - 30 = 120 km.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 340 195\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- x: t=0..5 -> 55..280 (45px/h); y: d=0..150 -> 160..35 (0.833px/km -> 25px per 30km) -->\n        <g stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\">\n          <line x1=\"100\" y1=\"35\" x2=\"100\" y2=\"160\"/><line x1=\"145\" y1=\"35\" x2=\"145\" y2=\"160\"/>\n          <line x1=\"190\" y1=\"35\" x2=\"190\" y2=\"160\"/><line x1=\"235\" y1=\"35\" x2=\"235\" y2=\"160\"/>\n          <line x1=\"280\" y1=\"35\" x2=\"280\" y2=\"160\"/>\n          <line x1=\"55\" y1=\"135\" x2=\"280\" y2=\"135\"/><line x1=\"55\" y1=\"110\" x2=\"280\" y2=\"110\"/>\n          <line x1=\"55\" y1=\"85\" x2=\"280\" y2=\"85\"/><line x1=\"55\" y1=\"60\" x2=\"280\" y2=\"60\"/>\n          <line x1=\"55\" y1=\"35\" x2=\"280\" y2=\"35\"/>\n        </g>\n        <line x1=\"55\" y1=\"160\" x2=\"310\" y2=\"160\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"314,160 306,156 306,164\" fill=\"#0f172a\"/>\n        <line x1=\"55\" y1=\"160\" x2=\"55\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"55,14 51,22 59,22\" fill=\"#0f172a\"/>\n        <text x=\"300\" y=\"178\" font-size=\"11\" font-weight=\"700\">t (h)</text>\n        <text x=\"10\" y=\"22\" font-size=\"11\" font-weight=\"700\">d (km)</text>\n        <text x=\"44\" y=\"173\" font-size=\"10\">O</text>\n        <text x=\"97\" y=\"175\" font-size=\"10\">1</text><text x=\"142\" y=\"175\" font-size=\"10\">2</text>\n        <text x=\"187\" y=\"175\" font-size=\"10\">3</text><text x=\"232\" y=\"175\" font-size=\"10\">4</text>\n        <text x=\"277\" y=\"175\" font-size=\"10\">5</text>\n        <text x=\"35\" y=\"139\" font-size=\"10\">30</text><text x=\"35\" y=\"89\" font-size=\"10\">90</text>\n        <text x=\"28\" y=\"39\" font-size=\"10\">150</text>\n        <polyline points=\"55,135 100,135 280,35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n        <circle cx=\"55\" cy=\"135\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"100\" cy=\"135\" r=\"3.5\" fill=\"#1d4ed8\"/>\n        <circle cx=\"280\" cy=\"35\" r=\"3.5\" fill=\"#1d4ed8\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-9-p25-2",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.25) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I (4,5 điểm). Câu trắc nghiệm phương án nhiều lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Hiện nay trên một số tuyến đường được gắn hệ thống đo tốc độ có ghi hình ảnh nhằm giúp cảnh sát Giao thông phát hiện và phạt nguội các phương tiện chạy quá tốc độ cho phép. Đại lượng Vật lí mà hệ thống này ghi nhận đó là",
    "options": [
      {
        "key": "A",
        "text": "tốc độ tức thời của phương tiện."
      },
      {
        "key": "B",
        "text": "vận tốc trung bình và hướng di chuyển của phương tiện."
      },
      {
        "key": "C",
        "text": "quãng đường và thời gian mà phương tiện chạy qua khu vực gắn hệ thống đo."
      },
      {
        "key": "D",
        "text": "tốc độ trung bình của phương tiện."
      }
    ],
    "correctKey": "A",
    "explanation": "Hệ thống camera bắn tốc độ ghi nhận tốc độ của phương tiện tại thời điểm đi qua vị trí đặt máy, tức là tốc độ tức thời của phương tiện."
  },
  {
    "id": "ly-de-9-p25-3",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.25) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I (4,5 điểm). Câu trắc nghiệm phương án nhiều lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Trong một pha đá phạt trực tiếp, bóng khi rời chân cầu thủ Lionel Messi đạt tốc độ 95 km/h và sau đó chuyển động theo quỹ đạo parabol. Đúng thời điểm vận tốc quả bóng có phương ngang thì nó đập vào xà ngang rồi dội ra theo phương ngang. Biết chiều cao khung thành là 2,44 m và vận tốc quả bóng lúc dội ngược ra bị giảm 15,79% so với lúc bóng rời chân cầu thủ. Đoạn đường xa nhất mà quả bóng có thể bay được so với khung thành sau khi dội ngược gần nhất với giá trị nào sau đây? Lấy g = 10m/s².",
    "options": [
      {
        "key": "A",
        "text": "16,8 m."
      },
      {
        "key": "B",
        "text": "15,5 m."
      },
      {
        "key": "C",
        "text": "18,4 m."
      },
      {
        "key": "D",
        "text": "10,5 m."
      }
    ],
    "correctKey": "B",
    "explanation": "Vận tốc bóng lúc dội ngang ra từ xà ngang: v₀ = 95 × (1 - 15,79%) = 95 × 0,8421 ≈ 80 km/h = 200/9 m/s ≈ 22,22 m/s. Sau khi dội ra theo phương ngang ở độ cao h = 2,44 m, bóng chuyển động ném ngang với tầm xa: L = v₀·√(2h/g) = (200/9)·√(2 × 2,44 / 10) ≈ 22,222 × 0,6986 ≈ 15,52 m, gần nhất với 15,5 m."
  },
  {
    "id": "ly-de-9-p25-4",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.25) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I (4,5 điểm). Câu trắc nghiệm phương án nhiều lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Một quả cầu bằng đồng có thể tích 8 cm³ được nhúng chìm trong nước, biết khối lượng riêng của nước 1000kg/m³. Lấy g = 10 m/s². Lực đẩy Archimedes tác dụng lên quả cầu là:",
    "options": [
      {
        "key": "A",
        "text": "80 N."
      },
      {
        "key": "B",
        "text": "0,08 N."
      },
      {
        "key": "C",
        "text": "12,5 N."
      },
      {
        "key": "D",
        "text": "80000 N."
      }
    ],
    "correctKey": "B",
    "explanation": "Đổi V = 8 cm³ = 8 × 10⁻⁶ m³. Lực đẩy Archimedes: F_A = ρ·g·V = 1000 × 10 × 8 × 10⁻⁶ = 0,08 N."
  },
  {
    "id": "ly-de-9-p25-5",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.25) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I (4,5 điểm). Câu trắc nghiệm phương án nhiều lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Bạn Nam đo chiều dài của sân trường có kết quả được ghi lại: d = 85 ± 0,2 (m). Sai số tỉ đối của phép đo chiều dài sân trường gần đúng bằng",
    "options": [
      {
        "key": "A",
        "text": "0,25%."
      },
      {
        "key": "B",
        "text": "25%."
      },
      {
        "key": "C",
        "text": "24%."
      },
      {
        "key": "D",
        "text": "0,24%."
      }
    ],
    "correctKey": "D",
    "explanation": "Sai số tỉ đối: δd = (Δd / d̄) × 100% = (0,2 / 85) × 100% ≈ 0,2353% ≈ 0,24%."
  },
  {
    "id": "ly-de-9-p25-6",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.25) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I (4,5 điểm). Câu trắc nghiệm phương án nhiều lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Tổ hợp các đại lượng vật lí nào dưới đây đều là các đại lượng vectơ?",
    "options": [
      {
        "key": "A",
        "text": "Khối lượng, trọng lượng và thời gian."
      },
      {
        "key": "B",
        "text": "Gia tốc, trọng lượng và lực."
      },
      {
        "key": "C",
        "text": "Độ dịch chuyển, vận tốc và lực."
      },
      {
        "key": "D",
        "text": "Quãng đường, tốc độ và gia tốc."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ dịch chuyển, vận tốc và lực đều là đại lượng vectơ. Khối lượng, thời gian, trọng lượng (độ lớn của trọng lực), quãng đường, tốc độ đều là đại lượng vô hướng."
  },
  {
    "id": "ly-de-9-p25-7",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.25) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I (4,5 điểm). Câu trắc nghiệm phương án nhiều lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Cuối một cuộc chạy đua, một người chạy tăng tốc với gia tốc 0,3 m/s² trong 12 s để đạt tốc độ 6,6 m/s. Tìm vận tốc của người chạy khi bắt đầu tăng tốc.",
    "options": [
      {
        "key": "A",
        "text": "3 m/s"
      },
      {
        "key": "B",
        "text": "6 m/s"
      },
      {
        "key": "C",
        "text": "5 m/s"
      },
      {
        "key": "D",
        "text": "4 m/s"
      }
    ],
    "correctKey": "A",
    "explanation": "Từ v = v₀ + a·t ⇒ v₀ = v - a·t = 6,6 - 0,3 × 12 = 6,6 - 3,6 = 3 m/s."
  },
  {
    "id": "ly-de-9-p26-1",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.26) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Một vật có trọng lượng 10 N được treo lên trần nhà bởi hai sợi dây có phương vuông góc với nhau. Nếu lực căng của một dây bằng 8 N thì lực căng của dây kia bằng",
    "options": [
      {
        "key": "A",
        "text": "2 N."
      },
      {
        "key": "B",
        "text": "4 N."
      },
      {
        "key": "C",
        "text": "6 N."
      },
      {
        "key": "D",
        "text": "18 N."
      }
    ],
    "correctKey": "C",
    "explanation": "Vật cân bằng nên hợp lực của hai lực căng dây cân bằng với trọng lực: T₁² + T₂² = P² (vì T₁ ⊥ T₂) ⇒ T₂ = √(P² - T₁²) = √(10² - 8²) = 6 N."
  },
  {
    "id": "ly-de-9-p26-2",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.26) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một sợi dây không dãn có thể chịu được lực căng tối đa là 8 N. Ở gần mặt đất có thể lấy gia tốc trọng trường g = 9,8 m/s². Nếu cố định một đầu sợi dây này lên trần nhà còn đầu kia treo một lồng đèn trang trí có khối lượng m = 1 kg thì",
    "options": [
      {
        "key": "A",
        "text": "sợi dây có bị đứt hay không phải treo lên mới biết."
      },
      {
        "key": "B",
        "text": "sợi dây sẽ không bị đứt."
      },
      {
        "key": "C",
        "text": "sợi dây sẽ bị đứt ngay."
      },
      {
        "key": "D",
        "text": "một vài năm sau sợi dây hết hạn sử dụng sẽ bị đứt."
      }
    ],
    "correctKey": "C",
    "explanation": "Trọng lượng lồng đèn: P = m·g = 1 × 9,8 = 9,8 N. Vì P = 9,8 N > T_max = 8 N nên sợi dây sẽ bị đứt ngay.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 220 140\" class=\"w-full max-w-[220px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"40\" y1=\"20\" x2=\"180\" y2=\"20\" stroke=\"#0f172a\" stroke-width=\"4\"/>\n      <line x1=\"110\" y1=\"20\" x2=\"110\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <polygon points=\"94,75 126,75 142,115 78,115\" fill=\"#fef08a\" stroke=\"#b45309\" stroke-width=\"2\"/>\n      <circle cx=\"110\" cy=\"118\" r=\"7\" fill=\"#facc15\"/>\n    </svg></div>"
  },
  {
    "id": "ly-de-9-p26-3",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.26) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Đồ thị vận tốc theo thời gian của một vật chuyển động thẳng được cho như hình vẽ bên. Hợp lực tác dụng lên vật bằng không khi vật chuyển động trên đoạn",
    "options": [
      {
        "key": "A",
        "text": "PQ."
      },
      {
        "key": "B",
        "text": "NO."
      },
      {
        "key": "C",
        "text": "NO và PQ."
      },
      {
        "key": "D",
        "text": "OP và MN."
      }
    ],
    "correctKey": "D",
    "explanation": "Hợp lực tác dụng lên vật bằng không khi gia tốc a = 0, tức là vận tốc không đổi theo thời gian (đồ thị v(t) nằm ngang). Trên hình vẽ đó là hai đoạn MN và OP.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t(s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v(m/s)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><polyline points=\"48.0,71.2 105.6,71.2 167.7,140.1 220.9,140.1 283.0,84.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"71.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"105.6\" cy=\"71.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"167.7\" cy=\"140.1\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"220.9\" cy=\"140.1\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"283.0\" cy=\"84.3\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"34.0\" y=\"75.2\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">M</text><text x=\"107.6\" y=\"65.2\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">N</text><text x=\"159.7\" y=\"154.1\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">O</text><text x=\"222.9\" y=\"154.1\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">P</text><text x=\"287.0\" y=\"80.3\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">Q</text></svg></div>"
  },
  {
    "id": "ly-de-9-p26-4",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.26) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Nếu bạn đang chèo thuyền trên hồ như hình bên, muốn thuyền tiến lên và quay sang bên trái thì bạn phải",
    "options": [
      {
        "key": "A",
        "text": "dùng mái chèo bên trái đẩy nước về phía trước."
      },
      {
        "key": "B",
        "text": "dùng mái chèo bên phải đẩy nước về phía trước."
      },
      {
        "key": "C",
        "text": "dùng mái chèo bên trái đẩy nước về phía sau."
      },
      {
        "key": "D",
        "text": "dùng mái chèo bên phải đẩy nước về phía sau."
      }
    ],
    "correctKey": "D",
    "explanation": "Theo định luật III Newton, khi dùng mái chèo bên phải đẩy nước về phía sau, nước tác dụng phản lực hướng về phía trước lên mạn phải thuyền, vừa đẩy thuyền tiến lên vừa tạo momen quay mũi thuyền sang bên trái.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 145\" class=\"w-full max-w-[280px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"10\" y=\"95\" width=\"260\" height=\"45\" fill=\"#bae6fd\"/>\n      <path d=\"M55,95 L225,95 L205,114 L75,114 Z\" fill=\"#f59e0b\" stroke=\"#92400e\" stroke-width=\"2\"/>\n      <line x1=\"115\" y1=\"68\" x2=\"82\" y2=\"128\" stroke=\"#475569\" stroke-width=\"3\"/>\n      <line x1=\"165\" y1=\"68\" x2=\"198\" y2=\"128\" stroke=\"#475569\" stroke-width=\"3\"/>\n      <circle cx=\"140\" cy=\"66\" r=\"10\" fill=\"#1e293b\"/>\n      <text x=\"140\" y=\"34\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">Chèo thuyền quay sang trái</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-9-p26-5",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.26) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Lực không phải là nguyên nhân làm cho",
    "options": [
      {
        "key": "A",
        "text": "hình dạng của vật thay đổi."
      },
      {
        "key": "B",
        "text": "hướng chuyển động của vật thay đổi."
      },
      {
        "key": "C",
        "text": "độ lớn vận tốc của vật thay đổi."
      },
      {
        "key": "D",
        "text": "một vật chuyển động."
      }
    ],
    "correctKey": "D",
    "explanation": "Theo định luật I Newton, lực không phải là nguyên nhân duy trì hay gây ra chuyển động mà là nguyên nhân làm thay đổi vận tốc (hướng hoặc độ lớn) hoặc làm biến dạng vật."
  },
  {
    "id": "ly-de-9-p26-6",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.26) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Ở gần Trái Đất trọng lực có đặc điểm nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Điểm đặt tại trọng tâm của vật."
      },
      {
        "key": "B",
        "text": "Phương thẳng đứng."
      },
      {
        "key": "C",
        "text": "Chiều từ trên xuống dưới."
      },
      {
        "key": "D",
        "text": "Cả A, B, C đều đúng."
      }
    ],
    "correctKey": "D",
    "explanation": "Ở gần mặt đất, trọng lực tác dụng lên vật có điểm đặt tại trọng tâm của vật, phương thẳng đứng và chiều hướng từ trên xuống dưới (về tâm Trái Đất)."
  },
  {
    "id": "ly-de-9-p26-7",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.26) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Chuyển động rơi tự do là một chuyển động có",
    "options": [
      {
        "key": "A",
        "text": "vận tốc tức thời tăng đều theo thời gian."
      },
      {
        "key": "B",
        "text": "gia tốc tăng đều theo thời gian."
      },
      {
        "key": "C",
        "text": "vận tốc tức thời không đổi theo thời gian."
      },
      {
        "key": "D",
        "text": "vận tốc tức thời giảm đều theo thời gian."
      }
    ],
    "correctKey": "A",
    "explanation": "Rơi tự do là chuyển động thẳng nhanh dần đều với gia tốc không đổi g nên vận tốc tức thời v = gt tăng đều theo thời gian."
  },
  {
    "id": "ly-de-9-p26-8",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.26) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Một vật có khối lượng m đang trượt trên mặt phẳng nằm ngang. Nếu ta đặt thêm lên vật một gia trọng có khối lượng m' sao cho vật vẫn tiếp tục chuyển động thì hệ số ma sát giữa vật và mặt phẳng",
    "options": [
      {
        "key": "A",
        "text": "không đổi."
      },
      {
        "key": "B",
        "text": "sẽ giảm đi."
      },
      {
        "key": "C",
        "text": "tăng lên rồi giảm xuống."
      },
      {
        "key": "D",
        "text": "sẽ tăng lên."
      }
    ],
    "correctKey": "A",
    "explanation": "Hệ số ma sát trượt μ chỉ phụ thuộc vào bản chất vật liệu và tình trạng của hai bề mặt tiếp xúc, không phụ thuộc vào khối lượng hay áp lực. Do đó hệ số ma sát không đổi."
  },
  {
    "id": "ly-de-9-p26-9",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.26) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Các tàu ngầm thường được thiết kế giống với hình dạng của cá heo để",
    "options": [
      {
        "key": "A",
        "text": "tiết kiệm chi phí chế tạo."
      },
      {
        "key": "B",
        "text": "tăng thể tích khoang chứa."
      },
      {
        "key": "C",
        "text": "giảm thiểu lực cản."
      },
      {
        "key": "D",
        "text": "đẹp mắt."
      }
    ],
    "correctKey": "C",
    "explanation": "Thiết kế tàu ngầm theo hình dạng thuôn dài khí/thủy động học giống cá heo giúp giảm thiểu lực cản của nước khi chuyển động."
  },
  {
    "id": "ly-de-9-p26-10",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.26) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Lĩnh vực nào dưới đây không phải là lĩnh vực nghiên cứu của Vật lí?",
    "options": [
      {
        "key": "A",
        "text": "Sinh học."
      },
      {
        "key": "B",
        "text": "Điện học."
      },
      {
        "key": "C",
        "text": "Cơ học."
      },
      {
        "key": "D",
        "text": "Quang học."
      }
    ],
    "correctKey": "A",
    "explanation": "Cơ học, Điện học và Quang học đều là các phân ngành của Vật lí; Sinh học là ngành khoa học nghiên cứu sự sống, không phải lĩnh vực của Vật lí."
  },
  {
    "id": "ly-de-9-p27-1",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.27) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần I",
    "partShort": "Đề 9 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Đơn vị nào sau đây không phải là đơn vị của lực?",
    "options": [
      {
        "key": "A",
        "text": "N"
      },
      {
        "key": "B",
        "text": "kg.m/s²"
      },
      {
        "key": "C",
        "text": "kg.m/s"
      },
      {
        "key": "D",
        "text": "mN"
      }
    ],
    "correctKey": "C",
    "explanation": "1 N = 1 kg·m/s², 1 mN = 10⁻³ N đều là đơn vị lực. Còn kg·m/s là đơn vị của động lượng, không phải đơn vị của lực."
  },
  {
    "id": "ly-de-9-p27-2",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.27) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần II (4,00 điểm). Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.",
    "partShort": "Đề 9 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Một quả bóng chày có khối lượng 500 g bay với vận tốc 30 m/s đến đập vuông góc với tường và bật ngược trở lại theo phương cũ với vận tốc 20 m/s. Thời gian va chạm với bức tường là 0,05 s. Chọn chiều dương cùng chiều chuyển động ban đầu của quả bóng.",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Quả bóng bị bật ngược trở lại theo phương cũ là do tường tác dụng lực lên nó.",
        "answer": "Đ",
        "explanation": "Đúng. Lực tương tác từ bức tường tác dụng lên bóng làm đổi chiều vận tốc khiến bóng bật ngược lại."
      },
      {
        "label": "b)",
        "statement": "Lực do bóng tác dụng lên tường và lực do tường tác dụng lên bóng là hai lực cân bằng.",
        "answer": "S",
        "explanation": "Sai. Hai lực này tác dụng vào hai vật khác nhau (tường và bóng) nên là cặp lực trực đối (lực và phản lực), không phải hai lực cân bằng."
      },
      {
        "label": "c)",
        "statement": "Gia tốc quả bóng thu được khi va chạm là -100 m/s².",
        "answer": "S",
        "explanation": "Sai. Với v₀ = +30 m/s và v = -20 m/s: a = (v - v₀)/Δt = (-20 - 30)/0,05 = -50/0,05 = -1000 m/s² ≠ -100 m/s²."
      },
      {
        "label": "d)",
        "statement": "Độ lớn lực do tường tác dụng vào quả bóng 500 N.",
        "answer": "Đ",
        "explanation": "Đúng. Đổi m = 500 g = 0,5 kg. Độ lớn lực tường tác dụng lên bóng: F = m·|a| = 0,5 × 1000 = 500 N."
      }
    ]
  },
  {
    "id": "ly-de-9-p27-3",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.27) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần II (4,00 điểm). Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.",
    "partShort": "Đề 9 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Một vật có khối lượng 20 kg bắt đầu trượt trên mặt sàn nằm ngang dưới tác dụng của lực F = 200 N theo phương ngang. Hệ số ma sát giữa vật và mặt sàn là 0,4. Lấy g = 10 m/s².",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Khi vật trượt trên sàn nhà, vật chỉ chịu tác dụng đồng thời của các lực: Trọng lực, lực ma sát và lực kéo.",
        "answer": "S",
        "explanation": "Sai. Vật chịu tác dụng đồng thời của 4 lực: trọng lực P, phản lực pháp tuyến N của mặt sàn, lực kéo F và lực ma sát F_ms (ý này thiếu phản lực N)."
      },
      {
        "label": "b)",
        "statement": "Lực ma sát giữa vật và mặt sàn cản trở chuyển động của vật.",
        "answer": "Đ",
        "explanation": "Đúng. Lực ma sát trượt luôn ngược chiều chuyển động trượt, có tác dụng cản trở chuyển động của vật."
      },
      {
        "label": "c)",
        "statement": "Gia tốc của vật là 10 m/s².",
        "answer": "S",
        "explanation": "Sai. F_ms = μmg = 0,4 × 20 × 10 = 80 N ⇒ a = (F - F_ms)/m = (200 - 80)/20 = 6 m/s² ≠ 10 m/s²."
      },
      {
        "label": "d)",
        "statement": "Vận tốc của vật sau khi trượt được 2s là 12 m/s.",
        "answer": "Đ",
        "explanation": "Đúng. Bắt đầu trượt (v₀ = 0) với gia tốc a = 6 m/s², sau t = 2 s: v = a·t = 6 × 2 = 12 m/s."
      }
    ],
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 165\" class=\"w-full max-w-[280px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"30\" y1=\"145\" x2=\"250\" y2=\"145\" stroke=\"#0f172a\" stroke-width=\"2.5\"/>\n      <rect x=\"75\" y=\"115\" width=\"130\" height=\"30\" fill=\"#fed7aa\" stroke=\"#c2410c\" stroke-width=\"2\"/>\n      <text x=\"140\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">Quyển 3 (12 N)</text>\n      <rect x=\"85\" y=\"85\" width=\"110\" height=\"30\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/>\n      <text x=\"140\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">Quyển 2 (10 N)</text>\n      <rect x=\"95\" y=\"55\" width=\"90\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0369a1\" stroke-width=\"2\"/>\n      <text x=\"140\" y=\"74\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">Quyển 1 (5 N)</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-9-p27-4",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.27) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần II (4,00 điểm). Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.",
    "partShort": "Đề 9 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 3",
    "lead": "Hai người A và B đứng trên ván trượt băng (như hình vẽ bên). Người A dùng tay đẩy người B với một lực không đổi gọi là lực tác dụng",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Lực của tay người B tác dụng lên tay người A gọi là phản lực.",
        "answer": "Đ",
        "explanation": "Đúng. Nếu lực tay A tác dụng lên B là lực tác dụng thì lực tay B tác dụng ngược lại lên A là phản lực."
      },
      {
        "label": "b)",
        "statement": "Lực của tay người A tác dụng vào tay người B và lực của tay người B tác dụng vào tay người A có cùng điểm đặt.",
        "answer": "S",
        "explanation": "Sai. Lực tác dụng đặt vào tay người B còn phản lực đặt vào tay người A (hai vật khác nhau nên không cùng điểm đặt)."
      },
      {
        "label": "c)",
        "statement": "Sau khi người A ngừng tác dụng lực thì phản lực của tay người B tác dụng lên tay người A cũng không còn.",
        "answer": "Đ",
        "explanation": "Đúng. Cặp lực và phản lực luôn xuất hiện và mất đi đồng thời."
      },
      {
        "label": "d)",
        "statement": "Người nào có khối lượng nhỏ hơn sẽ chịu lực tác dụng của người kia lớn hơn.",
        "answer": "S",
        "explanation": "Sai. Theo định luật III Newton, hai lực tương tác luôn có độ lớn bằng nhau không phụ thuộc khối lượng (người có khối lượng nhỏ hơn chỉ có gia tốc lớn hơn)."
      }
    ],
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 300 155\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"138\" x2=\"280\" y2=\"138\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <circle cx=\"112\" cy=\"48\" r=\"11\" fill=\"#93c5fd\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><text x=\"112\" y=\"52\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">A</text>\n      <line x1=\"112\" y1=\"59\" x2=\"112\" y2=\"108\" stroke=\"#1d4ed8\" stroke-width=\"3\"/>\n      <line x1=\"112\" y1=\"75\" x2=\"146\" y2=\"75\" stroke=\"#1d4ed8\" stroke-width=\"3\"/>\n      <circle cx=\"188\" cy=\"48\" r=\"11\" fill=\"#fca5a5\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"188\" y=\"52\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">B</text>\n      <line x1=\"188\" y1=\"59\" x2=\"188\" y2=\"108\" stroke=\"#dc2626\" stroke-width=\"3\"/>\n      <line x1=\"188\" y1=\"75\" x2=\"154\" y2=\"75\" stroke=\"#dc2626\" stroke-width=\"3\"/>\n      <rect x=\"92\" y=\"124\" width=\"40\" height=\"6\" rx=\"3\" fill=\"#334155\"/>\n      <rect x=\"168\" y=\"124\" width=\"40\" height=\"6\" rx=\"3\" fill=\"#334155\"/>\n    </svg></div>"
  },
  {
    "id": "ly-de-9-p27-5",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.27) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần II (4,00 điểm). Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.",
    "partShort": "Đề 9 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 4",
    "lead": "Hình bên biểu diễn hợp lực F⃗ của hai lực đồng quy F⃗₁ và F⃗₂. Trong các phát biểu sau, phát biểu nào đúng, phát biểu nào sai?",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "F⃗ = F⃗₁ + F⃗₂",
        "answer": "Đ",
        "explanation": "Đúng. Hợp lực bằng tổng vectơ của hai lực thành phần."
      },
      {
        "label": "b)",
        "statement": "F² = F₁² + F₂² - 2F₁F₂cosα",
        "answer": "S",
        "explanation": "Sai. Theo quy tắc hình bình hành, công thức đúng phải mang dấu cộng: F² = F₁² + F₂² + 2F₁F₂cosα."
      },
      {
        "label": "c)",
        "statement": "F₁ = 4N, F = 5N, α = 90°, thì F₂ = 3N.",
        "answer": "Đ",
        "explanation": "Đúng. Khi α = 90° thì F² = F₁² + F₂² ⇒ F₂ = √(5² - 4²) = 3 N."
      },
      {
        "label": "d)",
        "statement": "F₁ = 12N, F₂ = 13N, F = 5N. Góc giữa (F⃗₁, F⃗₂) = 60°.",
        "answer": "S",
        "explanation": "Sai. Thay vào F² = F₁² + F₂² + 2F₁F₂cosα: 5² = 12² + 13² + 2·12·13·cosα ⇒ 25 = 313 + 312·cosα ⇒ cosα = -288/312 = -12/13 ⇒ α ≈ 157,4° ≠ 60°."
      }
    ],
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 290 150\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"50\" y1=\"80\" x2=\"150\" y2=\"38\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n      <line x1=\"50\" y1=\"80\" x2=\"160\" y2=\"122\" stroke=\"#16a34a\" stroke-width=\"2.5\"/>\n      <line x1=\"150\" y1=\"38\" x2=\"260\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/>\n      <line x1=\"160\" y1=\"122\" x2=\"260\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/>\n      <line x1=\"50\" y1=\"80\" x2=\"260\" y2=\"80\" stroke=\"#dc2626\" stroke-width=\"3\"/>\n      <polygon points=\"266,80 256,76 256,84\" fill=\"#dc2626\"/>\n      <text x=\"95\" y=\"48\" font-size=\"11.5\" font-weight=\"700\" fill=\"#2563eb\">F⃗₁</text>\n      <text x=\"95\" y=\"118\" font-size=\"11.5\" font-weight=\"700\" fill=\"#16a34a\">F⃗₂</text>\n      <text x=\"195\" y=\"72\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">F⃗</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-9-p27-6",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.27) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần III (1,5 điểm). Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu 6.",
    "partShort": "Đề 9 • TL",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Một vận động viên chạy từ điểm xuất phát lên một quả đồi với tốc độ không đổi là 5 m/s. Khi chạy được một đoạn đường s thì vận động viên này lập tức chạy ngược lại theo đường cũ về điểm xuất phát với tốc độ không đổi là 4 m/s. Ở cả hành trình trên, tốc độ trung bình của vận động viên là bao nhiêu m/s? (Làm tròn kết quả đến 2 chữ số sau dấu phẩy thập phân)",
    "acceptedAnswers": [
      "4.44",
      "4,44",
      "4.44 m/s",
      "4,44 m/s"
    ],
    "displayAnswer": "4,44 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Tổng quãng đường S = 2s. Tổng thời gian t = s/5 + s/4 = 9s/20. Tốc độ trung bình v_tb = S/t = 2s / (9s/20) = 40/9 ≈ 4,44 m/s."
  },
  {
    "id": "ly-de-9-p27-7",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.27) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần III (1,5 điểm). Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu 6.",
    "partShort": "Đề 9 • TL",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Trên mặt bàn nằm ngang có ba quyển sách đặt chồng lên nhau và tất cả nằm yên trên bàn như hình vẽ. Trọng lượng của mỗi quyển ghi rõ trên hình. Hợp lực tác dụng lên quyển sách dưới cùng có độ lớn bằng bao nhiêu Niu tơn ?",
    "acceptedAnswers": [
      "0",
      "0 N",
      "0N"
    ],
    "displayAnswer": "0 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vì tất cả các quyển sách đều nằm yên (trạng thái cân bằng) nên theo định luật I Newton, hợp lực tác dụng lên quyển sách dưới cùng bằng 0 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 165\" class=\"w-full max-w-[280px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"30\" y1=\"145\" x2=\"250\" y2=\"145\" stroke=\"#0f172a\" stroke-width=\"2.5\"/>\n      <rect x=\"75\" y=\"115\" width=\"130\" height=\"30\" fill=\"#fed7aa\" stroke=\"#c2410c\" stroke-width=\"2\"/>\n      <text x=\"140\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">Quyển 3 (12 N)</text>\n      <rect x=\"85\" y=\"85\" width=\"110\" height=\"30\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/>\n      <text x=\"140\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">Quyển 2 (10 N)</text>\n      <rect x=\"95\" y=\"55\" width=\"90\" height=\"30\" fill=\"#bae6fd\" stroke=\"#0369a1\" stroke-width=\"2\"/>\n      <text x=\"140\" y=\"74\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">Quyển 1 (5 N)</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-9-p28-1",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.28) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần III",
    "partShort": "Đề 9 • TL",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Một ô tô có khối lượng 1,5 tấn đang chạy với tốc độ 15 m/s thì bị hãm phanh và chuyển động thẳng chậm dần đều sau 5 s thì dừng lại. Độ lớn lực hãm có giá trị bằng bao nhiêu Niu tơn ?",
    "acceptedAnswers": [
      "4500",
      "4500 N",
      "4500N"
    ],
    "displayAnswer": "4500 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Đổi m = 1,5 tấn = 1500 kg. Gia tốc hãm: a = (0 - 15)/5 = -3 m/s². Độ lớn lực hãm: F_h = m·|a| = 1500 × 3 = 4500 N."
  },
  {
    "id": "ly-de-9-p28-2",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.28) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần III",
    "partShort": "Đề 9 • TL",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Từ tầng cao của một tòa nhà cao tầng tại nơi có gia tốc trọng trường g = 10 m/s². Một vật rơi tự do chạm mặt đất hết thời gian 7,5 s (Lúc t = 0 vật bắt đầu rơi, chiều dương là chiều chuyển động). Vận tốc của vật khi chạm đất bằng bao nhiêu m/s?",
    "acceptedAnswers": [
      "75",
      "75 m/s",
      "75m/s"
    ],
    "displayAnswer": "75 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vận tốc của vật rơi tự do khi chạm đất: v = g·t = 10 × 7,5 = 75 m/s."
  },
  {
    "id": "ly-de-9-p28-3",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.28) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần III",
    "partShort": "Đề 9 • TL",
    "type": "short",
    "numberLabel": "Câu 5",
    "question": "Tàu hải quân Trần Hưng Đạo (HQ 015) đang di chuyển dọc theo sông Hàn, Đà Nẵng theo hướng từ Bắc vào Nam. Lực đẩy động cơ là F_d = 7532N, lực ma sát giữa tàu và mặt nước là F_ms = 1200 N, lực cản giữa tàu và không khí là F_c = 720 N. Tổng hợp lực tác dụng lên tàu có độ lớn bằng bao nhiêu Niu tơn ?",
    "acceptedAnswers": [
      "5612",
      "5612 N",
      "5612N"
    ],
    "displayAnswer": "5612 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Theo phương thẳng đứng trọng lực cân bằng lực đẩy Archimedes. Theo phương chuyển động: F_hl = F_d - F_ms - F_c = 7532 - 1200 - 720 = 5612 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 300 145\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"10\" y=\"102\" width=\"280\" height=\"38\" fill=\"#bae6fd\"/>\n      <path d=\"M40,102 L245,102 L265,78 L75,78 L58,64 L40,64 Z\" fill=\"#94a3b8\" stroke=\"#334155\" stroke-width=\"2\"/>\n      <rect x=\"105\" y=\"54\" width=\"60\" height=\"24\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n      <text x=\"160\" y=\"95\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">HQ 015 • Trần Hưng Đạo</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-9-p28-4",
    "testGroup": "de-9",
    "part": "Đề 9 (Tr.28) • THPT Nam Đông Quan Thái Bình (2024–2025) • Mã 101 • Phần III",
    "partShort": "Đề 9 • TL",
    "type": "short",
    "numberLabel": "Câu 6",
    "question": "Một chiếc xe mô hình khối lượng m₁ = 7 kg và quả nặng có khối lượng m₂ = 3 kg được nối với nhau bằng một sợi dây vắt qua ròng rọc như hình vẽ. Biết rằng sợi dây không dãn, khối lượng của dây và ròng rọc không đáng kể. Hệ số ma sát μ = 0,05, lấy g = 10 m/s², góc α = 30°. Độ lớn gia tốc chuyển động của hệ là bao nhiêu m/s²? (Làm tròn kết quả đến 2 chữ số sau dấu phẩy thập phân)",
    "acceptedAnswers": [
      "0.20",
      "0,20",
      "0.2",
      "0,2",
      "0.20 m/s²",
      "0,20 m/s²"
    ],
    "displayAnswer": "0,20 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Thành phần trọng lực kéo xe trượt xuống dốc: P₁x = m₁g·sin30° = 7 × 10 × 0,5 = 35 N. Trọng lượng quả nặng: P₂ = m₂g = 3 × 10 = 30 N. Vì P₁x > P₂ nên xe m₁ có xu hướng trượt xuống dốc, lực ma sát hướng lên dốc: F_ms = μ·m₁g·cos30° = 0,05 × 70 × (√3/2) = 1,75√3 ≈ 3,031 N. Do P₁x - P₂ = 5 N > F_ms nên hệ chuyển động theo chiều xe trượt xuống: a = (P₁x - P₂ - F_ms)/(m₁ + m₂) = (35 - 30 - 3,031)/(7 + 3) = 1,969/10 ≈ 0,1969 ≈ 0,20 m/s².",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 168\" class=\"w-full max-w-[290px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <polygon points=\"50,150 250,150 50,55\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <circle cx=\"50\" cy=\"48\" r=\"9\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <polygon points=\"105,78 145,97 136,116 96,97\" fill=\"#bae6fd\" stroke=\"#0369a1\" stroke-width=\"2\"/>\n      <text x=\"122\" y=\"99\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\">m₁</text>\n      <line x1=\"56\" y1=\"42\" x2=\"105\" y2=\"78\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <line x1=\"41\" y1=\"48\" x2=\"41\" y2=\"108\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <rect x=\"27\" y=\"108\" width=\"28\" height=\"26\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/>\n      <text x=\"41\" y=\"125\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\">m₂</text>\n      <text x=\"200\" y=\"142\" font-size=\"10.5\" font-weight=\"700\">α=30°</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-10-p29-1",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.29) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Thành tựu Vật lí thuộc cuộc cách mạng công nghiệp lần thứ nhất là",
    "options": [
      {
        "key": "A",
        "text": "động cơ hơi nước."
      },
      {
        "key": "B",
        "text": "điện thoại."
      },
      {
        "key": "C",
        "text": "ô tô không người lái."
      },
      {
        "key": "D",
        "text": "robot."
      }
    ],
    "correctKey": "A",
    "explanation": "Cuộc cách mạng công nghiệp lần thứ nhất (thế kỉ XVIII) gắn liền với phát minh động cơ hơi nước."
  },
  {
    "id": "ly-de-10-p29-2",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.29) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Cho các dữ kiện sau:\n1. Tiến hành thí nghiệm kiểm tra giả thuyết.\n2. Đưa ra dự đoán, giả thuyết.\n3. Rút ra kết luận.\n4. Quan sát, thu thập thông tin.\n5. Xác định vấn đề cần nghiên cứu.\nSắp xếp theo thứ tự đúng các bước của phương pháp thực nghiệm trong nghiên cứu Vật lí.",
    "options": [
      {
        "key": "A",
        "text": "1 – 2 – 3 – 4 – 5."
      },
      {
        "key": "B",
        "text": "2 – 1 – 5 – 4 – 3."
      },
      {
        "key": "C",
        "text": "5 – 2 – 1 – 4 – 3."
      },
      {
        "key": "D",
        "text": "5 – 4 – 2 – 1 – 3."
      }
    ],
    "correctKey": "D",
    "explanation": "Thứ tự chuẩn của phương pháp thực nghiệm: (5) Xác định vấn đề cần nghiên cứu → (4) Quan sát, thu thập thông tin → (2) Đưa ra dự đoán, giả thuyết → (1) Tiến hành thí nghiệm kiểm tra giả thuyết → (3) Rút ra kết luận."
  },
  {
    "id": "ly-de-10-p29-3",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.29) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Các hiện tượng Vật lí nào sau đây liên quan đến phương pháp thực nghiệm?",
    "options": [
      {
        "key": "A",
        "text": "Ô tô khi chạy đường dài có thể xem ô tô như là một chất điểm."
      },
      {
        "key": "B",
        "text": "Thả rơi một vật từ trên cao xuống mặt đất."
      },
      {
        "key": "C",
        "text": "Quả địa cầu là mô hình thu nhỏ của Trái đất."
      },
      {
        "key": "D",
        "text": "Để biểu diễn đường truyền của ánh sáng người ta dùng tia sáng."
      }
    ],
    "correctKey": "B",
    "explanation": "Thả rơi một vật từ trên cao xuống đất để quan sát, đo đạc (như thí nghiệm Galilei) thuộc phương pháp thực nghiệm. Các đáp án A, C, D thuộc phương pháp mô hình."
  },
  {
    "id": "ly-de-10-p29-4",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.29) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Kí hiệu [hình thùng rác bị gạch chéo] có ý nghĩa là",
    "options": [
      {
        "key": "A",
        "text": "tránh ánh nắng chiếu trực tiếp."
      },
      {
        "key": "B",
        "text": "dụng cụ dễ vỡ."
      },
      {
        "key": "C",
        "text": "dụng cụ đặt đứng."
      },
      {
        "key": "D",
        "text": "không được phép bỏ vào thùng rác."
      }
    ],
    "correctKey": "D",
    "explanation": "Biểu tượng thùng rác có dấu gạch chéo quy định vật/thiết bị không được phép bỏ vào thùng rác thông thường.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 flex justify-center\">\n      <svg viewBox=\"0 0 110 110\" class=\"w-24 h-auto block\" xmlns=\"http://www.w3.org/2000/svg\">\n        <rect x=\"33\" y=\"30\" width=\"44\" height=\"58\" rx=\"4\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n        <line x1=\"27\" y1=\"30\" x2=\"83\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n        <rect x=\"46\" y=\"20\" width=\"18\" height=\"8\" rx=\"2\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n        <circle cx=\"38\" cy=\"92\" r=\"5\" fill=\"#0f172a\"/>\n        <line x1=\"16\" y1=\"16\" x2=\"94\" y2=\"94\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n        <line x1=\"94\" y1=\"16\" x2=\"16\" y2=\"94\" stroke=\"#dc2626\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-10-p29-5",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.29) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Một học sinh sử dụng Vôn kế để đo hiệu điện thế. Tuy nhiên, chưa hiệu chỉnh kim của Vôn kế về vạch số 0 dẫn đến phép đo gặp sai số. Loại sai số này gọi là sai số",
    "options": [
      {
        "key": "A",
        "text": "tuyệt đối."
      },
      {
        "key": "B",
        "text": "hệ thống."
      },
      {
        "key": "C",
        "text": "tương đối."
      },
      {
        "key": "D",
        "text": "ngẫu nhiên."
      }
    ],
    "correctKey": "B",
    "explanation": "Sai số do chưa hiệu chỉnh điểm 0 của dụng cụ đo lặp lại có tính quy luật nên gọi là sai số hệ thống."
  },
  {
    "id": "ly-de-10-p29-6",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.29) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Bạn Duy dùng thước đo chiều dài của một cây bút chì. Kết quả phép đo chiều dài nào sau đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "6,20 ± 0,05(cm)."
      },
      {
        "key": "B",
        "text": "6,10 ± 0,01(cm)."
      },
      {
        "key": "C",
        "text": "6,10 ± 0,05(cm)."
      },
      {
        "key": "D",
        "text": "6,20 ± 0,01(cm)."
      }
    ],
    "correctKey": "A",
    "explanation": "Trên thước, đầu bút chì chỉ đúng vạch 6,2 cm (6,20 cm). Thước có ĐCNN = 1 mm = 0,1 cm nên sai số dụng cụ lấy bằng nửa ĐCNN: Δl = 0,1/2 = 0,05 cm. Kết quả phép đo là 6,20 ± 0,05 (cm).",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 540 120\" class=\"w-full max-w-[520px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- Bút chì từ 0 đến 6,2 cm (mỗi 1 cm = 48px, gốc 0 tại x=28 -> 6,2 cm = 28 + 297.6 = 325.6) -->\n        <rect x=\"28\" y=\"16\" width=\"240\" height=\"22\" rx=\"4\" fill=\"#64748b\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <rect x=\"28\" y=\"16\" width=\"32\" height=\"22\" rx=\"4\" fill=\"#f472b6\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <rect x=\"60\" y=\"16\" width=\"14\" height=\"22\" fill=\"#cbd5e1\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <polygon points=\"268,16 325.6,27 268,38\" fill=\"#fde68a\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n        <polygon points=\"308,23.5 325.6,27 308,30.5\" fill=\"#0f172a\"/>\n        <!-- Thước chia mm 0..10 cm -->\n        <rect x=\"24\" y=\"44\" width=\"496\" height=\"62\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <line x1=\"325.6\" y1=\"30\" x2=\"325.6\" y2=\"66\" stroke=\"#dc2626\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/>\n        <line x1=\"28.0\" y1=\"44\" x2=\"28.0\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"32.8\" y1=\"44\" x2=\"32.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"37.6\" y1=\"44\" x2=\"37.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"42.4\" y1=\"44\" x2=\"42.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"47.2\" y1=\"44\" x2=\"47.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"52.0\" y1=\"44\" x2=\"52.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"56.8\" y1=\"44\" x2=\"56.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"61.6\" y1=\"44\" x2=\"61.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"66.4\" y1=\"44\" x2=\"66.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"71.2\" y1=\"44\" x2=\"71.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"76.0\" y1=\"44\" x2=\"76.0\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"80.8\" y1=\"44\" x2=\"80.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"85.6\" y1=\"44\" x2=\"85.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"90.4\" y1=\"44\" x2=\"90.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"95.2\" y1=\"44\" x2=\"95.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"100.0\" y1=\"44\" x2=\"100.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"104.8\" y1=\"44\" x2=\"104.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"109.6\" y1=\"44\" x2=\"109.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"114.4\" y1=\"44\" x2=\"114.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"119.2\" y1=\"44\" x2=\"119.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"124.0\" y1=\"44\" x2=\"124.0\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"128.8\" y1=\"44\" x2=\"128.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"133.6\" y1=\"44\" x2=\"133.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"138.4\" y1=\"44\" x2=\"138.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"143.2\" y1=\"44\" x2=\"143.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"148.0\" y1=\"44\" x2=\"148.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"152.8\" y1=\"44\" x2=\"152.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"157.6\" y1=\"44\" x2=\"157.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"162.4\" y1=\"44\" x2=\"162.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"167.2\" y1=\"44\" x2=\"167.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"172.0\" y1=\"44\" x2=\"172.0\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"176.8\" y1=\"44\" x2=\"176.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"181.6\" y1=\"44\" x2=\"181.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"186.4\" y1=\"44\" x2=\"186.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"191.2\" y1=\"44\" x2=\"191.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"196.0\" y1=\"44\" x2=\"196.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"200.8\" y1=\"44\" x2=\"200.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"205.6\" y1=\"44\" x2=\"205.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"210.4\" y1=\"44\" x2=\"210.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"215.2\" y1=\"44\" x2=\"215.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"220.0\" y1=\"44\" x2=\"220.0\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"224.8\" y1=\"44\" x2=\"224.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"229.6\" y1=\"44\" x2=\"229.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"234.4\" y1=\"44\" x2=\"234.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"239.2\" y1=\"44\" x2=\"239.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"244.0\" y1=\"44\" x2=\"244.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"248.8\" y1=\"44\" x2=\"248.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"253.6\" y1=\"44\" x2=\"253.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"258.4\" y1=\"44\" x2=\"258.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"263.2\" y1=\"44\" x2=\"263.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"268.0\" y1=\"44\" x2=\"268.0\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"272.8\" y1=\"44\" x2=\"272.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"277.6\" y1=\"44\" x2=\"277.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"282.4\" y1=\"44\" x2=\"282.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"287.2\" y1=\"44\" x2=\"287.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"292.0\" y1=\"44\" x2=\"292.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"296.8\" y1=\"44\" x2=\"296.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"301.6\" y1=\"44\" x2=\"301.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"306.4\" y1=\"44\" x2=\"306.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"311.2\" y1=\"44\" x2=\"311.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"316.0\" y1=\"44\" x2=\"316.0\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"320.8\" y1=\"44\" x2=\"320.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"325.6\" y1=\"44\" x2=\"325.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"330.4\" y1=\"44\" x2=\"330.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"335.2\" y1=\"44\" x2=\"335.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"340.0\" y1=\"44\" x2=\"340.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"344.8\" y1=\"44\" x2=\"344.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"349.6\" y1=\"44\" x2=\"349.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"354.4\" y1=\"44\" x2=\"354.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"359.2\" y1=\"44\" x2=\"359.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"364.0\" y1=\"44\" x2=\"364.0\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"368.8\" y1=\"44\" x2=\"368.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"373.6\" y1=\"44\" x2=\"373.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"378.4\" y1=\"44\" x2=\"378.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"383.2\" y1=\"44\" x2=\"383.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"388.0\" y1=\"44\" x2=\"388.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"392.8\" y1=\"44\" x2=\"392.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"397.6\" y1=\"44\" x2=\"397.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"402.4\" y1=\"44\" x2=\"402.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"407.2\" y1=\"44\" x2=\"407.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"412.0\" y1=\"44\" x2=\"412.0\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"416.8\" y1=\"44\" x2=\"416.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"421.6\" y1=\"44\" x2=\"421.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"426.4\" y1=\"44\" x2=\"426.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"431.2\" y1=\"44\" x2=\"431.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"436.0\" y1=\"44\" x2=\"436.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"440.8\" y1=\"44\" x2=\"440.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"445.6\" y1=\"44\" x2=\"445.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"450.4\" y1=\"44\" x2=\"450.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"455.2\" y1=\"44\" x2=\"455.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"460.0\" y1=\"44\" x2=\"460.0\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><line x1=\"464.8\" y1=\"44\" x2=\"464.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"469.6\" y1=\"44\" x2=\"469.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"474.4\" y1=\"44\" x2=\"474.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"479.2\" y1=\"44\" x2=\"479.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"484.0\" y1=\"44\" x2=\"484.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"488.8\" y1=\"44\" x2=\"488.8\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"493.6\" y1=\"44\" x2=\"493.6\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"498.4\" y1=\"44\" x2=\"498.4\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"503.2\" y1=\"44\" x2=\"503.2\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"0.9\"/><line x1=\"508.0\" y1=\"44\" x2=\"508.0\" y2=\"66\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n        <text x=\"28\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">0</text><text x=\"76\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">1</text><text x=\"124\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">2</text><text x=\"172\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">3</text><text x=\"220\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">4</text><text x=\"268\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">5</text><text x=\"316\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">6</text><text x=\"364\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">7</text><text x=\"412\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">8</text><text x=\"460\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">9</text><text x=\"508\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">10</text>\n        <text x=\"34\" y=\"100\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">cm</text>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-10-p30-1",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.30) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Độ dịch chuyển là đại lượng",
    "options": [
      {
        "key": "A",
        "text": "vô hướng, có thể âm, dương hoặc bằng 0."
      },
      {
        "key": "B",
        "text": "có hướng, luôn luôn dương hoặc bằng 0."
      },
      {
        "key": "C",
        "text": "có hướng, có thể âm, dương hoặc bằng 0."
      },
      {
        "key": "D",
        "text": "vô hướng, luôn luôn dương hoặc bằng 0."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ dịch chuyển là đại lượng vectơ (có hướng), giá trị đại số trên một trục tọa độ có thể dương, âm hoặc bằng 0."
  },
  {
    "id": "ly-de-10-p30-2",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.30) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Khi nhìn vào tốc kế của ô tô đang chạy, số chỉ trên tốc kế cho ta biết",
    "options": [
      {
        "key": "A",
        "text": "tốc độ trung bình của ô tô."
      },
      {
        "key": "B",
        "text": "tốc độ tức thời của ô tô."
      },
      {
        "key": "C",
        "text": "vận tốc tức thời của ô tô."
      },
      {
        "key": "D",
        "text": "gia tốc tức thời của ô tô."
      }
    ],
    "correctKey": "B",
    "explanation": "Số chỉ của tốc kế cho biết độ lớn vận tốc tại thời điểm đang xét (không cho biết hướng), tức là tốc độ tức thời của ô tô."
  },
  {
    "id": "ly-de-10-p30-3",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.30) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một người chuyển động thẳng có độ dịch chuyển d₁ tại thời điểm t₁ và độ dịch chuyển d₂ tại thời điểm t₂. Vận tốc trung bình của vật trong khoảng thời gian từ t₁ đến t₂ là",
    "options": [
      {
        "key": "A",
        "text": "v_tb = (d₁ - d₂) / (t₁ + t₂)."
      },
      {
        "key": "B",
        "text": "v_tb = (d₂ - d₁) / (t₂ - t₁)."
      },
      {
        "key": "C",
        "text": "v_tb = (1/2)·(d₁/t₁ - d₂/t₂)."
      },
      {
        "key": "D",
        "text": "v_tb = (1/2)·(d₁/t₁ + d₂/t₂)."
      }
    ],
    "correctKey": "B",
    "explanation": "Theo định nghĩa vận tốc trung bình: v_tb = Δd / Δt = (d₂ - d₁) / (t₂ - t₁)."
  },
  {
    "id": "ly-de-10-p30-4",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.30) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Đồ thị độ dịch chuyển – thời gian của một vật chuyển động như hình bên dưới. Trong những khoảng thời gian nào vật chuyển động thẳng đều?",
    "options": [
      {
        "key": "A",
        "text": "Trong khoảng thời gian từ 0 đến t₁ và từ t₁ đến t₂."
      },
      {
        "key": "B",
        "text": "Trong khoảng thời gian từ t₁ đến t₂."
      },
      {
        "key": "C",
        "text": "Trong khoảng thời gian từ 0 đến t₃."
      },
      {
        "key": "D",
        "text": "Trong khoảng thời gian từ 0 đến t₁ và từ t₂ đến t₃."
      }
    ],
    "correctKey": "D",
    "explanation": "Đây là đồ thị d(t): đoạn từ 0 đến t₁ xiên lên là chuyển động thẳng đều theo chiều dương; đoạn từ t₁ đến t₂ nằm ngang (d không đổi) là vật đứng yên; đoạn từ t₂ đến t₃ xiên xuống là chuyển động thẳng đều theo chiều âm. Vậy vật chuyển động thẳng đều trong khoảng từ 0 đến t₁ và từ t₂ đến t₃.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"92.3\" y1=\"22\" x2=\"92.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"225.3\" y1=\"22\" x2=\"225.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"269.7\" y1=\"22\" x2=\"269.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"92.3\" y1=\"183.0\" x2=\"92.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"92.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₁</text><line x1=\"225.3\" y1=\"183.0\" x2=\"225.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"225.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₂</text><line x1=\"269.7\" y1=\"183.0\" x2=\"269.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"269.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₃</text><line x1=\"92.3\" y1=\"64.2\" x2=\"92.3\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"92.3\" y1=\"64.2\" x2=\"48.0\" y2=\"64.2\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"225.3\" y1=\"64.2\" x2=\"225.3\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"225.3\" y1=\"64.2\" x2=\"48.0\" y2=\"64.2\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 92.3,64.2 225.3,64.2 269.7,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"92.3\" cy=\"64.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"225.3\" cy=\"64.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"269.7\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-10-p30-5",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.30) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Xét một vật chuyển động trên một đường thẳng và không đổi hướng. Gọi a là gia tốc, v₀ là vận tốc ban đầu, v_t là vận tốc tại thời điểm t. Kết luận nào sau đây đúng?",
    "options": [
      {
        "key": "A",
        "text": "Nếu tích số a.v₀ < 0 thì vật chuyển động nhanh dần đều."
      },
      {
        "key": "B",
        "text": "Nếu tích số a.v₀ > 0 thì vật chuyển động chậm dần đều."
      },
      {
        "key": "C",
        "text": "Nếu a < 0 và v₀ < v_t thì vật chuyển động chậm dần đều."
      },
      {
        "key": "D",
        "text": "Nếu a > 0 và v₀ < v_t thì vật chuyển động nhanh dần đều."
      }
    ],
    "correctKey": "D",
    "explanation": "A và B ngược dấu (a·v₀ > 0 mới là nhanh dần đều, a·v₀ < 0 là chậm dần đều). C mâu thuẫn vì a < 0 thì v_t = v₀ + at < v₀. Chọn chiều dương cùng chiều chuyển động (v₀ ≥ 0) thì a > 0 và v₀ < v_t tương ứng với chuyển động nhanh dần đều nên D đúng."
  },
  {
    "id": "ly-de-10-p30-6",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.30) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Một vật được ném từ độ cao H với vận tốc ban đầu v₀ theo phương nằm ngang. Bỏ qua sức cản của không khí. Tầm xa L sẽ",
    "options": [
      {
        "key": "A",
        "text": "tăng 4 lần khi v₀ tăng 2 lần."
      },
      {
        "key": "B",
        "text": "tăng 2 lần khi H tăng 2 lần."
      },
      {
        "key": "C",
        "text": "giảm 2 lần khi H giảm 4 lần."
      },
      {
        "key": "D",
        "text": "giảm 2 lần khi v₀ giảm 4 lần."
      }
    ],
    "correctKey": "C",
    "explanation": "Tầm xa L = v₀·√(2H/g) tỉ lệ thuận với v₀ và √H. Khi H giảm 4 lần thì √H giảm √4 = 2 lần nên L giảm 2 lần."
  },
  {
    "id": "ly-de-10-p30-7",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.30) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Một xe khách tăng tốc độ đột ngột thì các hành khách ngồi trên xe sẽ",
    "options": [
      {
        "key": "A",
        "text": "ngả người sang bên trái."
      },
      {
        "key": "B",
        "text": "ngả người về phía sau."
      },
      {
        "key": "C",
        "text": "chúi người về phía trước."
      },
      {
        "key": "D",
        "text": "ngả người sang bên phải."
      }
    ],
    "correctKey": "B",
    "explanation": "Do quán tính, phần thân trên của hành khách có xu hướng giữ nguyên vận tốc cũ nhỏ hơn khi xe tăng tốc đột ngột, làm hành khách ngả người về phía sau."
  },
  {
    "id": "ly-de-10-p30-8",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.30) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Theo định luật III Newton. Hai lực trực đối là hai lực",
    "options": [
      {
        "key": "A",
        "text": "cùng độ lớn, cùng chiều, tác dụng vào hai vật khác nhau."
      },
      {
        "key": "B",
        "text": "nằm trên cùng đường thẳng, cùng độ lớn, ngược chiều, tác dụng vào hai vật khác nhau."
      },
      {
        "key": "C",
        "text": "cùng độ lớn, ngược chiều, tác dụng vào cùng một vật."
      },
      {
        "key": "D",
        "text": "nằm trên cùng đường thẳng, cùng độ lớn, cùng chiều, tác dụng vào hai vật khác nhau."
      }
    ],
    "correctKey": "B",
    "explanation": "Hai lực trực đối theo định luật III Newton có cùng giá (nằm trên cùng một đường thẳng), cùng độ lớn, ngược chiều và đặt vào hai vật khác nhau."
  },
  {
    "id": "ly-de-10-p30-9",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.30) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Cho hai lực đồng quy có độ lớn F₁ = 40 N, F₂ = 30 N. Độ lớn hợp lực F khi hai lực F⃗₁ và F⃗₂ cùng phương cùng chiều là",
    "options": [
      {
        "key": "A",
        "text": "70 N."
      },
      {
        "key": "B",
        "text": "50 N."
      },
      {
        "key": "C",
        "text": "60 N."
      },
      {
        "key": "D",
        "text": "40 N."
      }
    ],
    "correctKey": "A",
    "explanation": "Khi hai lực cùng phương cùng chiều: F = F₁ + F₂ = 40 + 30 = 70 N."
  },
  {
    "id": "ly-de-10-p31-1",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.31) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Một quả bóng có khối lượng 500 g bay với tốc độ 20 m/s đập vuông góc vào bức tường và bay ngược lại với tốc độ 20 m/s. Thời gian va đập là 0,02 s. Chọn chiều dương là chiều bóng đập vào tường. Lực do tường tác dụng vào quả bóng có độ lớn và hướng là",
    "options": [
      {
        "key": "A",
        "text": "1000 N, cùng hướng chuyển động ban đầu của bóng."
      },
      {
        "key": "B",
        "text": "500 N, cùng hướng chuyển động ban đầu của bóng."
      },
      {
        "key": "C",
        "text": "1000 N, ngược hướng chuyển động ban đầu của bóng."
      },
      {
        "key": "D",
        "text": "500 N, ngược hướng chuyển động ban đầu của bóng."
      }
    ],
    "correctKey": "C",
    "explanation": "Đổi m = 500 g = 0,5 kg. Chọn chiều dương theo chiều bóng đập vào tường: v₀ = +20 m/s, v = -20 m/s. Gia tốc a = (v - v₀)/Δt = (-20 - 20)/0,02 = -2000 m/s². Lực tác dụng F = m·a = 0,5 × (-2000) = -1000 N, tức độ lớn 1000 N và ngược hướng chuyển động ban đầu của bóng."
  },
  {
    "id": "ly-de-10-p31-2",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.31) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Hai vật A và B đặt trên mặt đất có khối lượng lần lượt là m_A, m_B với m_A < m_B. Khi đó",
    "options": [
      {
        "key": "A",
        "text": "trọng lực do Trái Đất tác dụng lên vật A nhỏ hơn trọng lực do Trái Đất tác dụng lên vật B."
      },
      {
        "key": "B",
        "text": "trọng lực do Trái Đất tác dụng lên vật B nhỏ hơn trọng lực do Trái Đất tác dụng lên vật A."
      },
      {
        "key": "C",
        "text": "lực do vật A hút vật B lớn hơn lực do vật B hút vật A."
      },
      {
        "key": "D",
        "text": "lực do vật A hút vật B nhỏ hơn lực do vật B hút vật A."
      }
    ],
    "correctKey": "A",
    "explanation": "Tại cùng một nơi trên mặt đất (cùng g), trọng lực P = m·g tỉ lệ thuận với khối lượng nên m_A < m_B ⇒ P_A < P_B. Lực hấp dẫn giữa A và B luôn bằng nhau về độ lớn theo định luật III Newton nên C, D sai."
  },
  {
    "id": "ly-de-10-p31-3",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.31) • THPT Vĩnh Thạnh • Mã 201 • PHẦN I",
    "partShort": "Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Khi tăng độ lớn áp lực giữa hai vật thì hệ số ma sát giữa hai mặt tiếp xúc",
    "options": [
      {
        "key": "A",
        "text": "tăng lên."
      },
      {
        "key": "B",
        "text": "giảm đi."
      },
      {
        "key": "C",
        "text": "không đổi."
      },
      {
        "key": "D",
        "text": "tăng rồi giảm."
      }
    ],
    "correctKey": "C",
    "explanation": "Hệ số ma sát chỉ phụ thuộc vào vật liệu và tình trạng bề mặt tiếp xúc, không phụ thuộc vào độ lớn áp lực N (áp lực tăng chỉ làm lực ma sát tăng, còn hệ số ma sát không đổi)."
  },
  {
    "id": "ly-de-10-p31-4",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.31) • THPT Vĩnh Thạnh • Mã 201 • PHẦN II. Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.",
    "partShort": "Đề 10 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Bạn An chuyển động thẳng đều từ nhà (N) qua trạm xăng (X), tới siêu thị (S) và tới trường (T) như hình vẽ bên dưới. Chọn hệ toạ độ có gốc O là vị trí nhà bạn An, trục Ox trùng với đường đi từ nhà bạn An tới trường. Xem chuyển động của bạn An là chuyển động thẳng đều.",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Quãng đường bạn An đi từ nhà (N) đến trạm xăng (X) là 400 m.",
        "answer": "Đ",
        "explanation": "Đúng. Từ x = 0 m đến x = 400 m nên quãng đường s = 400 m."
      },
      {
        "label": "b)",
        "statement": "Độ dịch chuyển của bạn An khi đi từ nhà (N) đến trường (T) rồi quay về trạm xăng (X) là 2000 m.",
        "answer": "S",
        "explanation": "Sai. Quãng đường đi được là 1200 + (1200 - 400) = 2000 m, nhưng độ dịch chuyển là d = x_X - x_N = 400 - 0 = 400 m ≠ 2000 m."
      },
      {
        "label": "c)",
        "statement": "Quãng đường đi được và độ dịch chuyển khi bạn An đi từ nhà (N) đến trường (T) rồi trở lại siêu thị (S) là bằng nhau.",
        "answer": "S",
        "explanation": "Sai. Chuyển động có đổi chiều nên quãng đường s = 1200 + 400 = 1600 m khác độ dịch chuyển d = 800 - 0 = 800 m."
      },
      {
        "label": "d)",
        "statement": "Nếu cứ 20 s bạn An đi được 100 m thì vận tốc trung bình khi bạn An đi từ nhà (N) đến trường (T) là 5 m/s.",
        "answer": "Đ",
        "explanation": "Đúng. An đi thẳng đều theo chiều dương từ N đến T nên v_tb = Δd/Δt = 100/20 = 5 m/s."
      }
    ],
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 520 110\" class=\"w-full max-w-[500px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"35\" y1=\"68\" x2=\"485\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n        <polygon points=\"490,68 480,63 480,73\" fill=\"#0f172a\"/>\n        <!-- Ticks: 0, 200, 400, 600, 800, 1000 -->\n        <g stroke=\"#0f172a\" stroke-width=\"1.6\">\n          <line x1=\"50\" y1=\"62\" x2=\"50\" y2=\"74\"/>\n          <line x1=\"132\" y1=\"62\" x2=\"132\" y2=\"74\"/>\n          <line x1=\"214\" y1=\"62\" x2=\"214\" y2=\"74\"/>\n          <line x1=\"296\" y1=\"62\" x2=\"296\" y2=\"74\"/>\n          <line x1=\"378\" y1=\"62\" x2=\"378\" y2=\"74\"/>\n          <line x1=\"460\" y1=\"62\" x2=\"460\" y2=\"74\"/>\n        </g>\n        <text x=\"50\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">0 m</text>\n        <text x=\"132\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\">200 m</text>\n        <text x=\"214\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\">400 m</text>\n        <text x=\"296\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\">600 m</text>\n        <text x=\"378\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">800 m</text>\n        <text x=\"460\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">1000 m</text>\n        <!-- Labels -->\n        <rect x=\"24\" y=\"20\" width=\"52\" height=\"28\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\"/>\n        <text x=\"50\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#1e3a8a\">Nhà</text>\n        <rect x=\"352\" y=\"20\" width=\"52\" height=\"28\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/>\n        <text x=\"378\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#92400e\">Chợ</text>\n        <rect x=\"422\" y=\"20\" width=\"76\" height=\"28\" rx=\"6\" fill=\"#fee2e2\" stroke=\"#dc2626\"/>\n        <text x=\"460\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#991b1b\">Trường học</text>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-10-p31-5",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.31) • THPT Vĩnh Thạnh • Mã 201 • PHẦN II. Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.",
    "partShort": "Đề 10 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Một vật rơi không vận tốc đầu từ độ cao 80 m xuống đất. Bỏ qua sức cản của không khí. Lấy g = 10 m/s².",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Chuyển động của vật là chuyển động thẳng nhanh dần đều.",
        "answer": "Đ",
        "explanation": "Đúng. Rơi tự do không vận tốc đầu dưới tác dụng của trọng lực là chuyển động thẳng nhanh dần đều với gia tốc g."
      },
      {
        "label": "b)",
        "statement": "Khi chạm đất vận tốc của vật được xác định bằng công thức v = g.t.",
        "answer": "Đ",
        "explanation": "Đúng. Với rơi tự do không vận tốc đầu (v₀ = 0), vận tốc tại thời điểm chạm đất t là v = g·t (tương đương v = √(2gh))."
      },
      {
        "label": "c)",
        "statement": "Thời gian vật rơi hết quãng đường 80 m trên là 5 s.",
        "answer": "S",
        "explanation": "Sai. Thời gian rơi t = √(2h/g) = √(2 × 80 / 10) = √16 = 4 s ≠ 5 s."
      },
      {
        "label": "d)",
        "statement": "Quãng đường vật rơi được trong 0,5 s cuối là 18,57 m.",
        "answer": "S",
        "explanation": "Sai. Tổng thời gian rơi là 4 s. Quãng đường rơi trong 3,5 s đầu là s(3,5) = (1/2)·10·(3,5)² = 61,25 m ⇒ quãng đường rơi trong 0,5 s cuối là Δs = 80 - 61,25 = 18,75 m ≠ 18,57 m (đề in đảo hai chữ số cuối 18,57 m)."
      }
    ]
  },
  {
    "id": "ly-de-10-p31-6",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.31) • THPT Vĩnh Thạnh • Mã 201 • PHẦN II. Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu 4. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.",
    "partShort": "Đề 10 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 3",
    "lead": "Hai quả cầu chuyển động trên mặt phẳng nằm ngang, quả cầu A chuyển động với vận tốc 4 m/s đến va chạm vào quả cầu B đang đứng yên. Sau thời gian va chạm 0,2 s, cả hai quả cầu cùng chuyển động theo hướng cũ của quả cầu A với cùng vận tốc 2 m/s.",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Sau va chạm quả cầu A chuyển động chậm dần.",
        "answer": "S",
        "explanation": "Sai về mặt vật lí chặt chẽ: quả cầu A chỉ chuyển động chậm dần trong thời gian va chạm 0,2 s (tốc độ giảm từ 4 m/s xuống 2 m/s); còn sau va chạm, không còn lực tương tác nên cả hai quả cầu chuyển động đều với vận tốc không đổi 2 m/s."
      },
      {
        "label": "b)",
        "statement": "Gia tốc của quả cầu A là 10 m/s².",
        "answer": "S",
        "explanation": "Sai. Chọn chiều dương là chiều chuyển động ban đầu của A: a_A = (v_A - v₀A)/Δt = (2 - 4)/0,2 = -10 m/s² (không phải +10 m/s²)."
      },
      {
        "label": "c)",
        "statement": "Quả cầu A tác dụng lên quả cầu B một lực bằng lực do quả cầu B tác dụng lên quả cầu A.",
        "answer": "Đ",
        "explanation": "Đúng (xét về độ lớn). Theo định luật III Newton, hai lực tương tác giữa A và B luôn có độ lớn bằng nhau F_AB = F_BA (và ngược chiều nhau: F⃗_AB = -F⃗_BA)."
      },
      {
        "label": "d)",
        "statement": "Tỉ số khối lượng của hai quả cầu bằng 1.",
        "answer": "Đ",
        "explanation": "Đúng. Độ lớn gia tốc của A là |a_A| = |2 - 4|/0,2 = 10 m/s², của B là |a_B| = |2 - 0|/0,2 = 10 m/s². Vì F_AB = F_BA ⇒ m_A·|a_A| = m_B·|a_B| ⇒ m_A/m_B = |a_B|/|a_A| = 10/10 = 1."
      }
    ]
  },
  {
    "id": "ly-de-10-p32-1",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.32) • THPT Vĩnh Thạnh • Mã 201 • PHẦN II",
    "partShort": "Đề 10 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 4",
    "lead": "Một bóng đèn có khối lượng 500 g được treo thẳng đứng vào trần nhà bằng một sợi dây và đang ở trạng thái cân bằng. Dây treo chịu tác dụng của một lực căng giới hạn là 5,5 N. Gia tốc trọng trường là 10 m/s².",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Lực căng dây cùng chiều với chiều của trọng lực tác dụng lên bóng đèn.",
        "answer": "S",
        "explanation": "Sai. Trọng lực hướng thẳng đứng xuống dưới còn lực căng dây tác dụng lên bóng đèn hướng thẳng đứng lên trên (ngược chiều nhau)."
      },
      {
        "label": "b)",
        "statement": "Trọng lực tác dụng lên bóng đèn có độ lớn là 5 N.",
        "answer": "Đ",
        "explanation": "Đúng. Đổi m = 500 g = 0,5 kg ⇒ P = m·g = 0,5 × 10 = 5 N."
      },
      {
        "label": "c)",
        "statement": "Khi treo bóng đèn lực căng dây có độ lớn là 5,5 N.",
        "answer": "S",
        "explanation": "Sai. Vì bóng đèn ở trạng thái cân bằng nên T = P = 5 N (5,5 N chỉ là lực căng giới hạn tối đa mà dây chịu được)."
      },
      {
        "label": "d)",
        "statement": "Dây không bị đứt khi treo bóng đèn.",
        "answer": "Đ",
        "explanation": "Đúng. Do lực căng dây T = 5 N nhỏ hơn lực căng giới hạn 5,5 N nên dây không bị đứt."
      }
    ],
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 220 140\" class=\"w-full max-w-[220px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"40\" y1=\"20\" x2=\"180\" y2=\"20\" stroke=\"#0f172a\" stroke-width=\"4\"/>\n      <line x1=\"110\" y1=\"20\" x2=\"110\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <polygon points=\"94,75 126,75 142,115 78,115\" fill=\"#fef08a\" stroke=\"#b45309\" stroke-width=\"2\"/>\n      <circle cx=\"110\" cy=\"118\" r=\"7\" fill=\"#facc15\"/>\n    </svg></div>"
  },
  {
    "id": "ly-de-10-p32-2",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.32) • THPT Vĩnh Thạnh • Mã 201 • PHẦN III. Câu hỏi tự luận",
    "partShort": "Đề 10 • TL",
    "type": "short",
    "numberLabel": "Câu 1a",
    "question": "Đồ thị vận tốc theo thời gian của một vật chuyển động được mô tả như hình bên. a. Hãy dựa vào đồ thị mô tả chuyển động của vật trên đoạn OA.",
    "acceptedAnswers": [
      "chuyển động thẳng nhanh dần đều",
      "nhanh dần đều",
      "chuyển động nhanh dần đều",
      "Chuyển động thẳng nhanh dần đều (từ trạng thái nghỉ với gia tốc a = 1 m/s²)"
    ],
    "displayAnswer": "Chuyển động thẳng nhanh dần đều (từ trạng thái nghỉ với gia tốc a = 1 m/s²)",
    "placeholder": "Nhập đáp án...",
    "explanation": "Trên đoạn OA (t từ 0 đến 10 s), vận tốc tăng đều theo hàm bậc nhất từ 0 m/s lên 10 m/s, gia tốc không đổi a_OA = (10 - 0)/(10 - 0) = 1 m/s². Vậy vật chuyển động thẳng nhanh dần đều từ trạng thái nghỉ.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"108.5\" y1=\"22\" x2=\"108.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"168.9\" y1=\"22\" x2=\"168.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"229.4\" y1=\"22\" x2=\"229.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"289.8\" y1=\"22\" x2=\"289.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"117.7\" x2=\"314\" y2=\"117.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"49.3\" x2=\"314\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"108.5\" y1=\"183.0\" x2=\"108.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"108.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"168.9\" y1=\"183.0\" x2=\"168.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"168.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"229.4\" y1=\"183.0\" x2=\"229.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"229.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"289.8\" y1=\"183.0\" x2=\"289.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"289.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">40</text><line x1=\"45.0\" y1=\"117.7\" x2=\"51.0\" y2=\"117.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"121.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">5</text><line x1=\"45.0\" y1=\"49.3\" x2=\"51.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"108.5\" y1=\"49.3\" x2=\"108.5\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"108.5\" y1=\"49.3\" x2=\"48.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"168.9\" y1=\"49.3\" x2=\"168.9\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"168.9\" y1=\"49.3\" x2=\"48.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 108.5,49.3 168.9,49.3 289.8,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"108.5\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"168.9\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"289.8\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"104.5\" y=\"41.3\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"172.9\" y=\"41.3\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"293.8\" y=\"178.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg></div>"
  },
  {
    "id": "ly-de-10-p32-3",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.32) • THPT Vĩnh Thạnh • Mã 201 • PHẦN III. Câu hỏi tự luận",
    "partShort": "Đề 10 • TL",
    "type": "short",
    "numberLabel": "Câu 1b",
    "question": "Đồ thị vận tốc theo thời gian của một vật chuyển động được mô tả như hình bên. b. Tính quãng đường đi được trên đoạn AB?",
    "acceptedAnswers": [
      "100",
      "100 m",
      "100m"
    ],
    "displayAnswer": "100 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Trên đoạn AB (từ t = 10 s đến t = 20 s), vật chuyển động thẳng đều với vận tốc v = 10 m/s. Quãng đường đi được là: s_AB = v·(t_B - t_A) = 10 × (20 - 10) = 100 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"108.5\" y1=\"22\" x2=\"108.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"168.9\" y1=\"22\" x2=\"168.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"229.4\" y1=\"22\" x2=\"229.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"289.8\" y1=\"22\" x2=\"289.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"117.7\" x2=\"314\" y2=\"117.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"49.3\" x2=\"314\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"108.5\" y1=\"183.0\" x2=\"108.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"108.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"168.9\" y1=\"183.0\" x2=\"168.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"168.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"229.4\" y1=\"183.0\" x2=\"229.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"229.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"289.8\" y1=\"183.0\" x2=\"289.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"289.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">40</text><line x1=\"45.0\" y1=\"117.7\" x2=\"51.0\" y2=\"117.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"121.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">5</text><line x1=\"45.0\" y1=\"49.3\" x2=\"51.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"108.5\" y1=\"49.3\" x2=\"108.5\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"108.5\" y1=\"49.3\" x2=\"48.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"168.9\" y1=\"49.3\" x2=\"168.9\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"168.9\" y1=\"49.3\" x2=\"48.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 108.5,49.3 168.9,49.3 289.8,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"108.5\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"168.9\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"289.8\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"104.5\" y=\"41.3\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"172.9\" y=\"41.3\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"293.8\" y=\"178.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg></div>"
  },
  {
    "id": "ly-de-10-p32-4",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.32) • THPT Vĩnh Thạnh • Mã 201 • PHẦN III. Câu hỏi tự luận",
    "partShort": "Đề 10 • TL",
    "type": "short",
    "numberLabel": "Câu 1c",
    "question": "Đồ thị vận tốc theo thời gian của một vật chuyển động được mô tả như hình bên. c. Tính gia tốc của vật trên đoạn BC?",
    "acceptedAnswers": [
      "-0.5",
      "-0,5",
      "-0.5 m/s²",
      "-0,5 m/s²",
      "-0.5 m/s^2",
      "-0,5 m/s^2"
    ],
    "displayAnswer": "-0,5 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Trên đoạn BC, vận tốc giảm đều từ v_B = 10 m/s (tại t_B = 20 s) xuống v_C = 0 m/s (tại t_C = 40 s). Gia tốc của vật là: a_BC = (v_C - v_B)/(t_C - t_B) = (0 - 10)/(40 - 20) = -10/20 = -0,5 m/s².",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"108.5\" y1=\"22\" x2=\"108.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"168.9\" y1=\"22\" x2=\"168.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"229.4\" y1=\"22\" x2=\"229.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"289.8\" y1=\"22\" x2=\"289.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"117.7\" x2=\"314\" y2=\"117.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"49.3\" x2=\"314\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"108.5\" y1=\"183.0\" x2=\"108.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"108.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"168.9\" y1=\"183.0\" x2=\"168.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"168.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"229.4\" y1=\"183.0\" x2=\"229.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"229.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"289.8\" y1=\"183.0\" x2=\"289.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"289.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">40</text><line x1=\"45.0\" y1=\"117.7\" x2=\"51.0\" y2=\"117.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"121.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">5</text><line x1=\"45.0\" y1=\"49.3\" x2=\"51.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"108.5\" y1=\"49.3\" x2=\"108.5\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"108.5\" y1=\"49.3\" x2=\"48.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"168.9\" y1=\"49.3\" x2=\"168.9\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"168.9\" y1=\"49.3\" x2=\"48.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 108.5,49.3 168.9,49.3 289.8,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"108.5\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"168.9\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"289.8\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"104.5\" y=\"41.3\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"172.9\" y=\"41.3\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"293.8\" y=\"178.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg></div>"
  },
  {
    "id": "ly-de-10-p32-5",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.32) • THPT Vĩnh Thạnh • Mã 201 • PHẦN III. Câu hỏi tự luận",
    "partShort": "Đề 10 • TL",
    "type": "short",
    "numberLabel": "Câu 2a",
    "question": "Người ta đẩy một cái thùng có khối lượng 40 kg theo phương ngang với lực đẩy 200 N làm thùng chuyển động trên mặt phẳng ngang. Biết hệ số ma sát giữa thùng và mặt phẳng là 0,3. Lấy g = 10 m/s². a. Vẽ hình phân tích các lực tác dụng lên thùng.",
    "acceptedAnswers": [
      "Trọng lực, phản lực, lực đẩy, lực ma sát",
      "Trọng lực. phản lực. lực đẩy. lực ma sát",
      "P, N, F, Fms",
      "P. N. F. Fms",
      "4 lực tác dụng lên thùng: Trọng lực P⃗ (thẳng đứng hướng xuống, 400 N), Phản lực N⃗ (thẳng đứng hướng lên, 400 N), Lực đẩy F⃗ (nằm ngang cùng chiều chuyển động, 200 N), Lực ma sát trượt F⃗_ms (nằm ngang ngược chiều chuyển động, 120 N)",
      "4 lực tác dụng lên thùng: Trọng lực P⃗ (thẳng đứng hướng xuống. 400 N). Phản lực N⃗ (thẳng đứng hướng lên. 400 N). Lực đẩy F⃗ (nằm ngang cùng chiều chuyển động. 200 N). Lực ma sát trượt F⃗_ms (nằm ngang ngược chiều chuyển động. 120 N)"
    ],
    "displayAnswer": "4 lực tác dụng lên thùng: Trọng lực P⃗ (thẳng đứng hướng xuống, 400 N), Phản lực N⃗ (thẳng đứng hướng lên, 400 N), Lực đẩy F⃗ (nằm ngang cùng chiều chuyển động, 200 N), Lực ma sát trượt F⃗_ms (nằm ngang ngược chiều chuyển động, 120 N)",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vật trượt trên mặt phẳng ngang chịu 4 lực đồng quy tại trọng tâm (hoặc điểm đặt trên vật): P⃗ thẳng đứng xuống dưới (P = mg = 400 N), N⃗ thẳng đứng lên trên (N = P = 400 N), F⃗ theo phương ngang cùng chiều chuyển động (200 N) và F⃗_ms theo phương ngang ngược chiều chuyển động (F_ms = μN = 0,3 × 400 = 120 N)."
  },
  {
    "id": "ly-de-10-p32-6",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.32) • THPT Vĩnh Thạnh • Mã 201 • PHẦN III. Câu hỏi tự luận",
    "partShort": "Đề 10 • TL",
    "type": "short",
    "numberLabel": "Câu 2b",
    "question": "Người ta đẩy một cái thùng có khối lượng 40 kg theo phương ngang với lực đẩy 200 N làm thùng chuyển động trên mặt phẳng ngang. Biết hệ số ma sát giữa thùng và mặt phẳng là 0,3. Lấy g = 10 m/s². b. Tính gia tốc của thùng.",
    "acceptedAnswers": [
      "2",
      "2 m/s²",
      "2 m/s^2",
      "2m/s²"
    ],
    "displayAnswer": "2 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Theo phương thẳng đứng: N = P = mg = 40 × 10 = 400 N. Lực ma sát trượt: F_ms = μN = 0,3 × 400 = 120 N. Theo phương ngang (định luật II Newton): F - F_ms = m·a ⇒ a = (200 - 120)/40 = 80/40 = 2 m/s²."
  },
  {
    "id": "ly-de-10-p32-7",
    "testGroup": "de-10",
    "part": "Đề 10 (Tr.32) • THPT Vĩnh Thạnh • Mã 201 • PHẦN III. Câu hỏi tự luận",
    "partShort": "Đề 10 • TL",
    "type": "short",
    "numberLabel": "Câu 2c",
    "question": "Người ta đẩy một cái thùng có khối lượng 40 kg theo phương ngang với lực đẩy 200 N làm thùng chuyển động trên mặt phẳng ngang. Biết hệ số ma sát giữa thùng và mặt phẳng là 0,3. Lấy g = 10 m/s². c. Tính quãng đường thùng đi được trong khoảng thời gian 2 giây kể từ lúc bắt đầu chuyển động?",
    "acceptedAnswers": [
      "4",
      "4 m",
      "4m"
    ],
    "displayAnswer": "4 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Thùng bắt đầu chuyển động (v₀ = 0) với gia tốc a = 2 m/s². Quãng đường đi được trong t = 2 s là: s = v₀t + (1/2)at² = 0 + (1/2) × 2 × 2² = 4 m."
  },
  {
    "id": "ly-de-11-p33-1",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.33) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Chọn câu sai. Khi một vật được ném lên cao theo phương thẳng đứng thì",
    "options": [
      {
        "key": "A",
        "text": "vận tốc của vật có thể tăng dần rồi giảm dần trong suốt quá trình chuyển động."
      },
      {
        "key": "B",
        "text": "quỹ đạo chuyển động của vật là một đường thẳng."
      },
      {
        "key": "C",
        "text": "vận tốc của vật không đổi."
      },
      {
        "key": "D",
        "text": "vận tốc của vật có thể giảm dần rồi tăng dần trong suốt quá trình chuyển động."
      }
    ],
    "correctKey": "C",
    "explanation": "Vật ném thẳng đứng lên cao chịu gia tốc trọng trường g không đổi nên vận tốc thay đổi liên tục theo thời gian, do đó C ('vận tốc của vật không đổi') chắc chắn sai. (Lưu ý: theo văn bản in trên đề, ý A cũng sai về mặt vật lí vì khi ném lên trên, tốc độ giảm dần đến 0 ở đỉnh rồi mới tăng dần khi rơi xuống — khả năng đề gốc in nhầm 'gia tốc của vật không đổi' ở C hoặc lỗi biên tập câu hỏi)."
  },
  {
    "id": "ly-de-11-p33-2",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.33) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Hành động nào sau đây không đảm bảo an toàn trong phòng thực hành vật lí?",
    "options": [
      {
        "key": "A",
        "text": "Tắt công tắc nguồn thiết bị trước khi cắm điện và sau khi tháo điện."
      },
      {
        "key": "B",
        "text": "Đọc kĩ hướng dẫn sử dụng thiết bị."
      },
      {
        "key": "C",
        "text": "Tuân thủ sự hướng dẫn của giáo viên."
      },
      {
        "key": "D",
        "text": "Tiếp xúc với nơi có cảnh báo nguy hiểm về điện."
      }
    ],
    "correctKey": "D",
    "explanation": "Tiếp xúc với nơi có cảnh báo nguy hiểm về điện dễ gây điện giật, không đảm bảo an toàn trong phòng thực hành."
  },
  {
    "id": "ly-de-11-p33-3",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.33) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Một bóng đèn có khối lượng 2kg được treo vào trần nhà nhờ một sợi dây nhẹ, không dãn như hình vẽ dưới. Lấy g = 10 m/s². Độ lớn lực căng của dây bằng bao nhiêu Newton?",
    "options": [
      {
        "key": "A",
        "text": "80 N."
      },
      {
        "key": "B",
        "text": "40 N."
      },
      {
        "key": "C",
        "text": "25 N."
      },
      {
        "key": "D",
        "text": "20 N."
      }
    ],
    "correctKey": "D",
    "explanation": "Bóng đèn nằm cân bằng nên lực căng dây có độ lớn bằng trọng lượng: T = P = m·g = 2 × 10 = 20 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 220 140\" class=\"w-full max-w-[220px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"40\" y1=\"20\" x2=\"180\" y2=\"20\" stroke=\"#0f172a\" stroke-width=\"4\"/>\n      <line x1=\"110\" y1=\"20\" x2=\"110\" y2=\"75\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <polygon points=\"94,75 126,75 142,115 78,115\" fill=\"#fef08a\" stroke=\"#b45309\" stroke-width=\"2\"/>\n      <circle cx=\"110\" cy=\"118\" r=\"7\" fill=\"#facc15\"/>\n    </svg></div>"
  },
  {
    "id": "ly-de-11-p33-4",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.33) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Một vật được ném xiên từ mặt đất lên với vận tốc ban đầu là v₀ = 10 m/s theo phương ngang góc 30°. Cho g = 10 m/s², vật đạt đến độ cao cực đại là",
    "options": [
      {
        "key": "A",
        "text": "45 m."
      },
      {
        "key": "B",
        "text": "1,25 m."
      },
      {
        "key": "C",
        "text": "60 m."
      },
      {
        "key": "D",
        "text": "22,5 m."
      }
    ],
    "correctKey": "B",
    "explanation": "Độ cao cực đại của vật ném xiên: H = (v₀²·sin²α)/(2g) = (10² × sin²30°)/(2 × 10) = (100 × 0,25)/20 = 1,25 m."
  },
  {
    "id": "ly-de-11-p33-5",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.33) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Một vật chuyển động thẳng chậm dần đều theo chiều dương của trục tọa độ, nhận xét nào sau đây không đúng?",
    "options": [
      {
        "key": "A",
        "text": "gia tốc a < 0."
      },
      {
        "key": "B",
        "text": "vectơ gia tốc ngược hướng với vận tốc."
      },
      {
        "key": "C",
        "text": "tốc độ giảm đều theo thời gian."
      },
      {
        "key": "D",
        "text": "gia tốc cùng dấu với vận tốc."
      }
    ],
    "correctKey": "D",
    "explanation": "Trong chuyển động chậm dần đều theo chiều dương, v > 0 và a < 0 nên gia tốc ngược dấu với vận tốc. Phát biểu D ('gia tốc cùng dấu với vận tốc') là không đúng."
  },
  {
    "id": "ly-de-11-p33-6",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.33) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Bạn Nam đo chiều dài của sân trường có kết quả được ghi lại: d = 85 ± 0,2m. Sai số tỉ đối của phép đo chiều dài sân trường là",
    "options": [
      {
        "key": "A",
        "text": "0,24%."
      },
      {
        "key": "B",
        "text": "23%."
      },
      {
        "key": "C",
        "text": "24%."
      },
      {
        "key": "D",
        "text": "0,23%."
      }
    ],
    "correctKey": "A",
    "explanation": "Sai số tỉ đối của phép đo: δd = (Δd / d̄) × 100% = (0,2 / 85) × 100% ≈ 0,2353% ≈ 0,24%."
  },
  {
    "id": "ly-de-11-p33-7",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.33) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Chọn phát biểu sai về rơi tự do.",
    "options": [
      {
        "key": "A",
        "text": "Khi rơi tự do tốc độ của vật tăng dần."
      },
      {
        "key": "B",
        "text": "Vật rơi tự do khi lực cản không khí rất nhỏ so với trọng lực."
      },
      {
        "key": "C",
        "text": "Rơi tự do có quỹ đạo là đường thẳng."
      },
      {
        "key": "D",
        "text": "Vận động viên nhảy dù từ máy bay xuống mặt đất sẽ rơi tự do."
      }
    ],
    "correctKey": "D",
    "explanation": "Vận động viên nhảy dù chịu lực cản rất lớn của không khí lên dù nên chuyển động không phải là rơi tự do. Do đó D sai."
  },
  {
    "id": "ly-de-11-p33-8",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.33) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu 18. Mỗi câu hỏi thí sinh chỉ chọn một phương án.",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Thả rơi tự do một vật từ độ cao 80 m. Lấy g = 10m/s². Thời gian để vật rơi 35 m cuối cùng là",
    "options": [
      {
        "key": "A",
        "text": "1s."
      },
      {
        "key": "B",
        "text": "2s."
      },
      {
        "key": "C",
        "text": "3s."
      },
      {
        "key": "D",
        "text": "1,5s."
      }
    ],
    "correctKey": "A",
    "explanation": "Tổng thời gian rơi 80 m: t = √(2h/g) = √(160/10) = 4 s. Thời gian rơi 80 - 35 = 45 m đầu: t₁ = √(2×45/10) = √9 = 3 s. Thời gian rơi 35 m cuối cùng là Δt = t - t₁ = 4 - 3 = 1 s."
  },
  {
    "id": "ly-de-11-p34-1",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.34) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Trong các đồ thị vận tốc – thời gian dưới đây, đồ thị nào mô tả chuyển động thẳng biến đổi đều?",
    "options": [
      {
        "key": "A",
        "text": "Hình vẽ 2."
      },
      {
        "key": "B",
        "text": "Hình vẽ 2."
      },
      {
        "key": "C",
        "text": "Hình vẽ 3."
      },
      {
        "key": "D",
        "text": "Hình vẽ 1."
      }
    ],
    "correctKey": "C",
    "explanation": "Đồ thị v-t của chuyển động thẳng biến đổi đều là đường thẳng xiên góc (Hình vẽ 3).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 560 136\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(8,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">v</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"54\" x2=\"102\" y2=\"54\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình vẽ 1</text></g><g transform=\"translate(146,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">v</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><path d=\"M20 82 Q 58 18 98 86\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình vẽ 2</text></g><g transform=\"translate(284,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">v</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"68\" x2=\"100\" y2=\"22\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình vẽ 3</text></g><g transform=\"translate(422,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">v</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><path d=\"M26 22 Q 40 72 104 82\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình vẽ 4</text></g></svg></div>"
  },
  {
    "id": "ly-de-11-p34-2",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.34) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Cho đồ thị độ dịch chuyển - thời gian của một vật chuyển động thẳng. Vận tốc trung bình của vật trong 6s đầu là",
    "options": [
      {
        "key": "A",
        "text": "15m/s."
      },
      {
        "key": "B",
        "text": "40/3 m/s."
      },
      {
        "key": "C",
        "text": "10 m/s."
      },
      {
        "key": "D",
        "text": "20/3 m/s."
      }
    ],
    "correctKey": "D",
    "explanation": "v_tb = d / t = 40 / 6 = 20/3 m/s.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"200.0\" y1=\"22\" x2=\"200.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"276.0\" y1=\"22\" x2=\"276.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"49.3\" x2=\"314\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t(s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d(m)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"200.0\" y1=\"183.0\" x2=\"200.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"200.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"276.0\" y1=\"183.0\" x2=\"276.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"276.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"45.0\" y1=\"49.3\" x2=\"51.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">40</text><line x1=\"200.0\" y1=\"49.3\" x2=\"200.0\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"200.0\" y1=\"49.3\" x2=\"48.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"276.0\" y1=\"49.3\" x2=\"276.0\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"276.0\" y1=\"49.3\" x2=\"48.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 200.0,49.3 276.0,49.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"200.0\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"276.0\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-11-p34-3",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.34) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Hai người đi xe đạp từ A đến C, người thứ nhất đi theo đường từ A đến B, rồi từ B đến C; người thứ hai đi thẳng từ A đến C (Hình vẽ). Hãy chọn kết luận sai.",
    "options": [
      {
        "key": "A",
        "text": "Độ dịch chuyển và quãng đường đi được của người thứ nhất bằng nhau."
      },
      {
        "key": "B",
        "text": "Độ dịch chuyển của người thứ nhất và người thứ hai bằng nhau."
      },
      {
        "key": "C",
        "text": "Độ dịch chuyển của người thứ nhất là 5,7km, hướng 45° Đông – Bắc."
      },
      {
        "key": "D",
        "text": "Người thứ nhất đi được quãng đường 8 km."
      }
    ],
    "correctKey": "A",
    "explanation": "Người thứ nhất đi đường gấp khúc A-B-C nên quãng đường (8 km) lớn hơn độ lớn độ dịch chuyển (4√2 ≈ 5,7 km).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 250 170\" class=\"w-full max-w-[270px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"40\" y1=\"140\" x2=\"190\" y2=\"140\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n      <line x1=\"190\" y1=\"140\" x2=\"190\" y2=\"30\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n      <line x1=\"40\" y1=\"140\" x2=\"190\" y2=\"30\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n      <rect x=\"178\" y=\"128\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n      <text x=\"30\" y=\"152\" font-size=\"11\" font-weight=\"700\">A</text>\n      <text x=\"195\" y=\"152\" font-size=\"11\" font-weight=\"700\">B</text>\n      <text x=\"195\" y=\"30\" font-size=\"11\" font-weight=\"700\">C</text>\n      <text x=\"115\" y=\"155\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\">4 km</text>\n      <text x=\"200\" y=\"88\" font-size=\"10.5\" font-weight=\"700\">4 km</text>\n      <text x=\"35\" y=\"42\" font-size=\"10\" font-weight=\"700\">B↑ N↓ T← Đ→</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-11-p34-4",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.34) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Lĩnh vực nào dưới đây không phải là lĩnh vực nghiên cứu của Vật lí?",
    "options": [
      {
        "key": "A",
        "text": "Quang học."
      },
      {
        "key": "B",
        "text": "Cơ học."
      },
      {
        "key": "C",
        "text": "Điện học."
      },
      {
        "key": "D",
        "text": "Sinh học."
      }
    ],
    "correctKey": "D",
    "explanation": "Sinh học là ngành khoa học nghiên cứu về sinh vật sống, không phải lĩnh vực của Vật lí."
  },
  {
    "id": "ly-de-11-p34-5",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.34) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Một vật rơi tự do khi chạm đất thì vật đạt vận tốc 40 m/s. Hỏi vật được thả rơi từ độ cao nào? Biết g = 10 m/s².",
    "options": [
      {
        "key": "A",
        "text": "20 m."
      },
      {
        "key": "B",
        "text": "80 m."
      },
      {
        "key": "C",
        "text": "70 m."
      },
      {
        "key": "D",
        "text": "60 m."
      }
    ],
    "correctKey": "B",
    "explanation": "h = v² / (2g) = 40² / (2×10) = 80 m."
  },
  {
    "id": "ly-de-11-p34-6",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.34) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "\"Lúc 15h30p hôm qua, xe chúng tôi đang chạy trên quốc lộ 5, cách Hải Dương 10 km\". Việc xác định tọa độ của ôtô như trên còn thiếu yếu tố gì?",
    "options": [
      {
        "key": "A",
        "text": "Vật làm mốc."
      },
      {
        "key": "B",
        "text": "Chiều dương trên đường đi."
      },
      {
        "key": "C",
        "text": "Thước đo và đồng hồ."
      },
      {
        "key": "D",
        "text": "Mốc thời gian."
      }
    ],
    "correctKey": "B",
    "explanation": "Đã có vật mốc (Hải Dương) và thời điểm (15h30p) nhưng chưa nêu hướng/chiều dương trên quốc lộ 5."
  },
  {
    "id": "ly-de-11-p34-7",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.34) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Chọn câu sai. Khi vật chịu tác dụng của ba lực cân bằng thì",
    "options": [
      {
        "key": "A",
        "text": "hợp vectơ của hai lực là vectơ cùng phương, ngược chiều với vectơ lực còn lại."
      },
      {
        "key": "B",
        "text": "F₁ + F₂ + F₃ = 0"
      },
      {
        "key": "C",
        "text": "vật đang chuyển động sẽ chuyển động thẳng đều."
      },
      {
        "key": "D",
        "text": "vật đang đứng yên sẽ tiếp tục đứng yên."
      }
    ],
    "correctKey": "B",
    "explanation": "Điều kiện cân bằng là tổng vectơ F₁→ + F₂→ + F₃→ = 0→, không phải tổng độ lớn đại số F₁ + F₂ + F₃ = 0."
  },
  {
    "id": "ly-de-11-p35-1",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.35) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Chọn câu đúng. Trường hợp nào sau đây nói đến vận tốc trung bình?",
    "options": [
      {
        "key": "A",
        "text": "Số chỉ của tốc kế gắn trên xe máy là 60km/h."
      },
      {
        "key": "B",
        "text": "Khi đi qua điểm A, vận tốc của ô tô là 10m/s."
      },
      {
        "key": "C",
        "text": "Khi ra khỏi nòng súng, vận tốc của viên đạn là 400m/s."
      },
      {
        "key": "D",
        "text": "Vận tốc của một ô tô đi từ Hà Nội đến Hải Phòng là 72km/h."
      }
    ],
    "correctKey": "D",
    "explanation": "Trên cả hành trình từ Hà Nội đến Hải Phòng (có hướng xác định) là vận tốc trung bình; A, B, C đều là tốc độ/vận tốc tức thời."
  },
  {
    "id": "ly-de-11-p35-2",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.35) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Cách sắp xếp nào sau đây trong 5 bước của phương pháp thực nghiệm là đúng?",
    "options": [
      {
        "key": "A",
        "text": "Quan sát, xác định vấn đề cần nghiên cứu, thí nghiệm, dự đoán, kết luận."
      },
      {
        "key": "B",
        "text": "Xác định vấn đề cần nghiên cứu, dự đoán, quan sát, thí nghiệm, kết luận."
      },
      {
        "key": "C",
        "text": "Xác định vấn đề cần nghiên cứu, quan sát, dự đoán, thí nghiệm, kết luận."
      },
      {
        "key": "D",
        "text": "Thí nghiệm, xác định vấn đề cần nghiên cứu, dự đoán, quan sát, kết luận."
      }
    ],
    "correctKey": "C",
    "explanation": "5 bước phương pháp thực nghiệm: Xác định vấn đề -> Quan sát -> Dự đoán -> Thí nghiệm kiểm tra -> Kết luận."
  },
  {
    "id": "ly-de-11-p35-3",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.35) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • I. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 11 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Phân tích lực F→ thành hai lực thành phần F₁→ và F₂→ vuông góc nhau. Biết độ lớn của lực F→ bằng 100N, độ lớn của lực F₁→ bằng 60N thì độ lớn của lực F₂→ bằng",
    "options": [
      {
        "key": "A",
        "text": "640N."
      },
      {
        "key": "B",
        "text": "√13600 N."
      },
      {
        "key": "C",
        "text": "40N."
      },
      {
        "key": "D",
        "text": "80N."
      }
    ],
    "correctKey": "D",
    "explanation": "F₂ = √(F² - F₁²) = √(100² - 60²) = 80 N."
  },
  {
    "id": "ly-de-11-p35-4",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.35) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN II. Câu trắc nghiệm đúng sai (4,0 điểm)",
    "partShort": "Đề 11 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Trong bài thực hành đo gia tốc rơi tự do tại phòng thí nghiệm, một học sinh đo quãng đường vật rơi là s = 798 ± 12 mm và thời gian rơi là t = 0,404 ± 0,005 s.",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Sai số tỉ đối của phép đo thời gian là 1,2%.",
        "answer": "Đ",
        "explanation": "δt = (0,005 / 0,404)×100% ≈ 1,24% ≈ 1,2%."
      },
      {
        "label": "b)",
        "statement": "Kết quả của phép đo là g = 9,78 ± 0,42 m/s²",
        "answer": "S",
        "explanation": "δg = δs + 2δt = 12/798 + 2×(0,005/0,404) ≈ 3,98% => Δg = 9,78 × 0,0398 ≈ 0,39 m/s²."
      },
      {
        "label": "c)",
        "statement": "Sai số tỉ đối của phép đo quãng đường là 1,5%.",
        "answer": "Đ",
        "explanation": "δs = (12 / 798)×100% ≈ 1,50%."
      },
      {
        "label": "d)",
        "statement": "Giá trị trung bình của gia tốc rơi tự do là 9,87 m/s².",
        "answer": "S",
        "explanation": "ḡ = 2s̄ / t̄² = 2×0,798 / 0,404² ≈ 9,78 m/s² (không phải 9,87)."
      }
    ]
  },
  {
    "id": "ly-de-11-p35-5",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.35) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN II. Câu trắc nghiệm đúng sai (4,0 điểm)",
    "partShort": "Đề 11 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Một ô tô chuyển động thẳng, bắt đầu tăng tốc từ trạng thái nghỉ để đạt tới tốc độ 28,0 m/s. Bảng sau cho biết tốc độ của ô tô thay đổi như thế nào trong 20s chuyển động:\nThời gian (s): 0 | 4,0 | 8,0 | 12,0 | 16,0 | 20,0\nTốc độ (m/s): 0 | 5,6 | 11,2 | 16,8 | 22,4 | 28,0",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Tốc độ của ô tô tại thời điểm 15s kể từ lúc bắt đầu tăng tốc là 22 m/s.",
        "answer": "S",
        "explanation": "a = 5,6 / 4 = 1,4 m/s² => v(15) = 1,4 × 15 = 21 m/s."
      },
      {
        "label": "b)",
        "statement": "Gia tốc chuyển động của xe ô tô có đơn vị là m/s².",
        "answer": "Đ",
        "explanation": "Đơn vị chuẩn SI của gia tốc là m/s²."
      },
      {
        "label": "c)",
        "statement": "Xe ô tô chuyển động thẳng nhanh dần trong khoảng thời gian 20s.",
        "answer": "Đ",
        "explanation": "Tốc độ tăng đều từ 0 đến 28,0 m/s với gia tốc không đổi 1,4 m/s²."
      },
      {
        "label": "d)",
        "statement": "Quãng đường ô tô đi được trong khoảng thời gian 20s kể từ lúc bắt đầu tăng tốc là 300m.",
        "answer": "S",
        "explanation": "s = 1/2 × 1,4 × 20² = 280 m ≠ 300 m."
      }
    ],
    "table": {
      "headers": [
        "Đại lượng",
        "t₀ = 0",
        "4,0 s",
        "8,0 s",
        "12,0 s",
        "16,0 s",
        "20,0 s"
      ],
      "rows": [
        [
          "Tốc độ (m/s)",
          "0",
          "5,6",
          "11,2",
          "16,8",
          "22,4",
          "28,0"
        ]
      ]
    }
  },
  {
    "id": "ly-de-11-p35-6",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.35) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN II. Câu trắc nghiệm đúng sai (4,0 điểm)",
    "partShort": "Đề 11 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 3",
    "lead": "Một vật khối lượng m = 4 kg nằm cân bằng trên một mặt phẳng nghiêng nhờ một sợi dây song song với mặt phẳng nghiêng như hình vẽ. Góc nghiêng α = 30°. Bỏ qua ma sát giữa vật và mặt phẳng nghiêng. Lấy g = 10 m/s².",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Phản lực do mặt nghiêng tác dụng lên vật có độ lớn 30 N.",
        "answer": "S",
        "explanation": "N = mg.cos30° = 40 × (√3/2) = 20√3 ≈ 34,64 N ≠ 30 N."
      },
      {
        "label": "b)",
        "statement": "Các lực tác dụng lên vật gồm: trọng lực, phản lực, lực căng dây.",
        "answer": "Đ",
        "explanation": "Bỏ qua ma sát nên vật chỉ chịu 3 lực: P⃗, N⃗, T⃗."
      },
      {
        "label": "c)",
        "statement": "Lực căng của dây là 20 N.",
        "answer": "Đ",
        "explanation": "T = mg.sin30° = 40 × 0,5 = 20 N."
      },
      {
        "label": "d)",
        "statement": "Vật nằm cân bằng nên hợp lực tác dụng lên vật bằng 0 N.",
        "answer": "Đ",
        "explanation": "Theo điều kiện cân bằng chất điểm, hợp lực bằng 0."
      }
    ],
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 270 162\" class=\"w-full max-w-[280px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <polygon points=\"40,145 240,145 40,48\" fill=\"#f1f5f9\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <polygon points=\"95,75 135,94 126,113 86,94\" fill=\"#bae6fd\" stroke=\"#0369a1\" stroke-width=\"2\"/>\n      <line x1=\"40\" y1=\"48\" x2=\"95\" y2=\"75\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n      <text x=\"112\" y=\"96\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\">m</text>\n      <text x=\"190\" y=\"138\" font-size=\"10.5\" font-weight=\"700\">α = 30°</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-11-p36-1",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.36) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN II. Câu trắc nghiệm đúng sai",
    "partShort": "Đề 11 • Đ/S",
    "type": "tf",
    "numberLabel": "Câu 4",
    "lead": "Hai viên bi cùng kích thước là viên bi 1 và viên bi 2. Viên bi 1 rơi tự do còn viên bi 2 bị ném ngang ở cùng một độ cao so với mặt đất và bắt đầu chuyển động cùng lúc.",
    "prompt": "Chọn Đúng (Đ) hoặc Sai (S) cho từng nhận định sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Tại mỗi thời điểm bất kì trong quá trình chuyển động viên bi 1 và viên bi 2 đều có cùng độ cao.",
        "answer": "Đ",
        "explanation": "Theo phương thẳng đứng cả hai đều rơi tự do y = (1/2)gt²."
      },
      {
        "label": "b)",
        "statement": "Viên bi 1 và viên bi 2 chạm đất cùng một lúc.",
        "answer": "Đ",
        "explanation": "Cùng độ cao h và gia tốc g nên thời gian rơi t = √(2h/g) như nhau."
      },
      {
        "label": "c)",
        "statement": "Quỹ đạo của viên bi 2 là một nhánh parabol và quỹ đạo của viên bi 1 là đường thẳng.",
        "answer": "Đ",
        "explanation": "Rơi tự do có quỹ đạo thẳng đứng; ném ngang có quỹ đạo nhánh parabol."
      },
      {
        "label": "d)",
        "statement": "Hai viên bi có cùng tốc độ khi chạm đất.",
        "answer": "S",
        "explanation": "Bi 1 chạm đất với v₁ = gt; bi 2 chạm đất với v₂ = √(v₀² + (gt)²) > v₁."
      }
    ],
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 168\" class=\"w-full max-w-[280px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"20\" y=\"15\" width=\"240\" height=\"145\" rx=\"6\" fill=\"#0f172a\"/>\n      <circle cx=\"70\" cy=\"28\" r=\"5.5\" fill=\"#fde047\"/><circle cx=\"86\" cy=\"28\" r=\"5.5\" fill=\"#38bdf8\"/><circle cx=\"70\" cy=\"44\" r=\"5.5\" fill=\"#fde047\"/><circle cx=\"118\" cy=\"44\" r=\"5.5\" fill=\"#38bdf8\"/><circle cx=\"70\" cy=\"68\" r=\"5.5\" fill=\"#fde047\"/><circle cx=\"150\" cy=\"68\" r=\"5.5\" fill=\"#38bdf8\"/><circle cx=\"70\" cy=\"100\" r=\"5.5\" fill=\"#fde047\"/><circle cx=\"182\" cy=\"100\" r=\"5.5\" fill=\"#38bdf8\"/><circle cx=\"70\" cy=\"142\" r=\"5.5\" fill=\"#fde047\"/><circle cx=\"214\" cy=\"142\" r=\"5.5\" fill=\"#38bdf8\"/>\n      <text x=\"70\" y=\"153\" text-anchor=\"middle\" font-size=\"10\" fill=\"#fde047\" font-weight=\"700\">Bi 1 (rơi tự do)</text>\n      <text x=\"180\" y=\"153\" text-anchor=\"middle\" font-size=\"10\" fill=\"#38bdf8\" font-weight=\"700\">Bi 2 (ném ngang)</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-11-p36-2",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.36) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN III: Câu trắc nghiệm trả lời ngắn (1,5 điểm)",
    "partShort": "Đề 11 • TL",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Một quả cam có khối lượng 200g đặt ở nơi có gia tốc rơi tự do là g = 10m/s². Trọng lượng của quả cam là bao nhiêu N?",
    "acceptedAnswers": [
      "2",
      "2.0",
      "2,0",
      "2 N"
    ],
    "displayAnswer": "2 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "P = m.g = 0,2 × 10 = 2 N."
  },
  {
    "id": "ly-de-11-p36-3",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.36) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN III: Câu trắc nghiệm trả lời ngắn (1,5 điểm)",
    "partShort": "Đề 11 • TL",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Bạn A đi xe đạp từ nhà (N) qua trạm xăng (C), tới siêu thị (S) mua đồ rồi quay về nhà cất đồ, sau đó đi xe đến trường (T) theo lộ trình như hình vẽ dưới (N ở 0, C ở 400 m, S ở 800 m, T ở 1200 m). Chọn hệ tọa độ có gốc là vị trí nhà bạn A, trục Ox trùng với đường đi, chiều dương trục Ox theo chiều từ nhà bạn A tới trường. Độ dịch chuyển của bạn A trong suốt hành trình là bao nhiêu m?",
    "acceptedAnswers": [
      "1200",
      "1200 m",
      "+1200"
    ],
    "displayAnswer": "1200 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Điểm đầu là Nhà (0 m), điểm cuối là Trường (1200 m) => độ dịch chuyển d = 1200 - 0 = 1200 m.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 520 110\" class=\"w-full max-w-[500px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"35\" y1=\"68\" x2=\"485\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n        <polygon points=\"490,68 480,63 480,73\" fill=\"#0f172a\"/>\n        <!-- Ticks: 0, 200, 400, 600, 800, 1000 -->\n        <g stroke=\"#0f172a\" stroke-width=\"1.6\">\n          <line x1=\"50\" y1=\"62\" x2=\"50\" y2=\"74\"/>\n          <line x1=\"132\" y1=\"62\" x2=\"132\" y2=\"74\"/>\n          <line x1=\"214\" y1=\"62\" x2=\"214\" y2=\"74\"/>\n          <line x1=\"296\" y1=\"62\" x2=\"296\" y2=\"74\"/>\n          <line x1=\"378\" y1=\"62\" x2=\"378\" y2=\"74\"/>\n          <line x1=\"460\" y1=\"62\" x2=\"460\" y2=\"74\"/>\n        </g>\n        <text x=\"50\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\">0 m</text>\n        <text x=\"132\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\">200 m</text>\n        <text x=\"214\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\">400 m</text>\n        <text x=\"296\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\">600 m</text>\n        <text x=\"378\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">800 m</text>\n        <text x=\"460\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">1000 m</text>\n        <!-- Labels -->\n        <rect x=\"24\" y=\"20\" width=\"52\" height=\"28\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\"/>\n        <text x=\"50\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#1e3a8a\">Nhà</text>\n        <rect x=\"352\" y=\"20\" width=\"52\" height=\"28\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\"/>\n        <text x=\"378\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#92400e\">Chợ</text>\n        <rect x=\"422\" y=\"20\" width=\"76\" height=\"28\" rx=\"6\" fill=\"#fee2e2\" stroke=\"#dc2626\"/>\n        <text x=\"460\" y=\"38\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#991b1b\">Trường học</text>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-11-p36-4",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.36) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN III: Câu trắc nghiệm trả lời ngắn (1,5 điểm)",
    "partShort": "Đề 11 • TL",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Một vật đứng yên dưới tác dụng của ba lực 12N, 16N và 20N. Nếu ngừng tác dụng lực 20N lên vật thì hợp lực của hai lực còn lại tác dụng lên vật có độ lớn bằng bao nhiêu N?",
    "acceptedAnswers": [
      "20",
      "20 N"
    ],
    "displayAnswer": "20 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vật cân bằng nên hợp lực của hai lực còn lại cân bằng với lực 20 N, suy ra độ lớn bằng 20 N."
  },
  {
    "id": "ly-de-11-p36-5",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.36) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN III: Câu trắc nghiệm trả lời ngắn (1,5 điểm)",
    "partShort": "Đề 11 • TL",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Đồ thị vận tốc - thời gian của một xe ô tô chuyển động theo một đường thẳng được biểu diễn như hình vẽ (tại t = 0 v = 6 m/s; qua (8s; 18m/s) - mỗi ô ngang 4s, mỗi ô dọc 6 m/s). Thời gian để xe đạt vận tốc 86,4 km/h kể từ lúc t = 0 là bao nhiêu giây?",
    "acceptedAnswers": [
      "12",
      "12 s",
      "12 giây"
    ],
    "displayAnswer": "12 s",
    "placeholder": "Nhập đáp án...",
    "explanation": "v₀ = 6 m/s; tại t = 8s có v = 18 m/s => a = (18 - 6)/8 = 1,5 m/s². Đổi v = 86,4 km/h = 24 m/s => t = (24 - 6)/1,5 = 12 s.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"107.1\" y1=\"22\" x2=\"107.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"166.2\" y1=\"22\" x2=\"166.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"225.3\" y1=\"22\" x2=\"225.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"284.4\" y1=\"22\" x2=\"284.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"157.1\" x2=\"314\" y2=\"157.1\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"128.1\" x2=\"314\" y2=\"128.1\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"99.2\" x2=\"314\" y2=\"99.2\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"70.2\" x2=\"314\" y2=\"70.2\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"41.3\" x2=\"314\" y2=\"41.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t(s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v(m/s)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"107.1\" y1=\"183.0\" x2=\"107.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"107.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"166.2\" y1=\"183.0\" x2=\"166.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"166.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"225.3\" y1=\"183.0\" x2=\"225.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"225.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">12</text><line x1=\"284.4\" y1=\"183.0\" x2=\"284.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"284.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">16</text><line x1=\"45.0\" y1=\"157.1\" x2=\"51.0\" y2=\"157.1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"160.6\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"45.0\" y1=\"128.1\" x2=\"51.0\" y2=\"128.1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"131.6\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">12</text><line x1=\"45.0\" y1=\"99.2\" x2=\"51.0\" y2=\"99.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"102.7\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">18</text><line x1=\"45.0\" y1=\"70.2\" x2=\"51.0\" y2=\"70.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"73.7\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">24</text><line x1=\"45.0\" y1=\"41.3\" x2=\"51.0\" y2=\"41.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"44.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"166.2\" y1=\"99.2\" x2=\"166.2\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"166.2\" y1=\"99.2\" x2=\"48.0\" y2=\"99.2\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"284.4\" y1=\"41.3\" x2=\"284.4\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"284.4\" y1=\"41.3\" x2=\"48.0\" y2=\"41.3\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,157.1 166.2,99.2 284.4,41.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"157.1\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"166.2\" cy=\"99.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"284.4\" cy=\"41.3\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-11-p36-6",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.36) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN III: Câu trắc nghiệm trả lời ngắn (1,5 điểm)",
    "partShort": "Đề 11 • TL",
    "type": "short",
    "numberLabel": "Câu 5",
    "question": "Một người lái ô tô đi thẳng 6 km theo hướng Tây, sau đó rẽ trái đi thẳng theo hướng Nam 4 km rồi quay sang hướng Đông đi 3 km. Độ lớn độ dịch chuyển của ô tô là bao nhiêu km?",
    "acceptedAnswers": [
      "5",
      "5 km"
    ],
    "displayAnswer": "5 km",
    "placeholder": "Nhập đáp án...",
    "explanation": "Độ dịch chuyển ngang về Tây: 6 - 3 = 3 km; về Nam: 4 km => d = √(3² + 4²) = 5 km."
  },
  {
    "id": "ly-de-11-p36-7",
    "testGroup": "de-11",
    "part": "Đề 11 (Tr.36) • THPT Tam Đảo II Vĩnh Phúc (2024–2025) • Mã 101 • PHẦN III: Câu trắc nghiệm trả lời ngắn (1,5 điểm)",
    "partShort": "Đề 11 • TL",
    "type": "short",
    "numberLabel": "Câu 6",
    "question": "Đồ thị độ dịch chuyển - thời gian của một chuyển động thẳng được biểu diễn như hình sau: (0;0) -> (2;-2) -> (3;-2) -> (7;3) -> (9;0). Vận tốc trung bình của vật sau khi bắt đầu chuyển động được 9s là bao nhiêu m/s?",
    "acceptedAnswers": [
      "0",
      "0 m/s"
    ],
    "displayAnswer": "0 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Tại t = 9s vật trở về d = 0 m => độ dịch chuyển d = 0 => v_tb = 0 / 9 = 0 m/s.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"101.2\" y1=\"22\" x2=\"101.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"127.8\" y1=\"22\" x2=\"127.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"234.2\" y1=\"22\" x2=\"234.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"287.4\" y1=\"22\" x2=\"287.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"162.6\" x2=\"314\" y2=\"162.6\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"45.4\" x2=\"314\" y2=\"45.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"115.7\" x2=\"324\" y2=\"115.7\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,115.7 320,112.2 320,119.2\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"130.7\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t(s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d(m)</text><line x1=\"48.0\" y1=\"112.7\" x2=\"48.0\" y2=\"118.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"129.7\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"101.2\" y1=\"112.7\" x2=\"101.2\" y2=\"118.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"101.2\" y=\"129.7\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"127.8\" y1=\"112.7\" x2=\"127.8\" y2=\"118.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"127.8\" y=\"129.7\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">3</text><line x1=\"234.2\" y1=\"112.7\" x2=\"234.2\" y2=\"118.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"234.2\" y=\"129.7\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">7</text><line x1=\"287.4\" y1=\"112.7\" x2=\"287.4\" y2=\"118.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"287.4\" y=\"129.7\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">9</text><line x1=\"45.0\" y1=\"162.6\" x2=\"51.0\" y2=\"162.6\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"166.1\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">-2</text><line x1=\"45.0\" y1=\"45.4\" x2=\"51.0\" y2=\"45.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"48.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">3</text><line x1=\"101.2\" y1=\"162.6\" x2=\"101.2\" y2=\"115.7\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"101.2\" y1=\"162.6\" x2=\"48.0\" y2=\"162.6\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"127.8\" y1=\"162.6\" x2=\"127.8\" y2=\"115.7\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"127.8\" y1=\"162.6\" x2=\"48.0\" y2=\"162.6\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"234.2\" y1=\"45.4\" x2=\"234.2\" y2=\"115.7\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"234.2\" y1=\"45.4\" x2=\"48.0\" y2=\"45.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,115.7 101.2,162.6 127.8,162.6 234.2,45.4 287.4,115.7\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"115.7\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"101.2\" cy=\"162.6\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"127.8\" cy=\"162.6\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"234.2\" cy=\"45.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"287.4\" cy=\"115.7\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-12-p37-1",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.37) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Người ta thường dùng quãng đường đi được trong cùng một đơn vị thời gian để xác định độ nhanh, chậm của chuyển động. Đại lượng này gọi là",
    "options": [
      {
        "key": "A",
        "text": "tốc độ trung bình."
      },
      {
        "key": "B",
        "text": "vận tốc trung bình."
      },
      {
        "key": "C",
        "text": "tốc độ tức thời."
      },
      {
        "key": "D",
        "text": "vận tốc tức thời."
      }
    ],
    "correctKey": "A",
    "explanation": "Quãng đường đi được trong một đơn vị thời gian là tốc độ trung bình."
  },
  {
    "id": "ly-de-12-p37-2",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.37) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Một vật đang nằm yên trên mặt đất, lực hấp dẫn do Trái đất tác dụng vào vật có độ lớn",
    "options": [
      {
        "key": "A",
        "text": "nhỏ hơn trọng lượng của vật."
      },
      {
        "key": "B",
        "text": "bằng 0."
      },
      {
        "key": "C",
        "text": "lớn hơn trọng lượng của vật."
      },
      {
        "key": "D",
        "text": "bằng trọng lượng của vật."
      }
    ],
    "correctKey": "D",
    "explanation": "Ở gần mặt đất, trọng lượng của vật bằng độ lớn trọng lực (lực hấp dẫn do Trái Đất tác dụng lên vật)."
  },
  {
    "id": "ly-de-12-p37-3",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.37) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Nếu từ các độ cao khác nhau ném ngang các vật với cùng vận tốc thì vật nào ném ở độ cao lớn hơn sẽ có tầm xa",
    "options": [
      {
        "key": "A",
        "text": "bé hơn."
      },
      {
        "key": "B",
        "text": "còn phụ thuộc vào khối lượng của các vật."
      },
      {
        "key": "C",
        "text": "lớn hơn."
      },
      {
        "key": "D",
        "text": "bằng nhau."
      }
    ],
    "correctKey": "C",
    "explanation": "Tầm xa L = v₀√(2h/g) nên cùng v₀, độ cao h càng lớn thì tầm xa càng lớn."
  },
  {
    "id": "ly-de-12-p37-4",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.37) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Đại lượng đặc trưng cho mức quán tính của một vật là",
    "options": [
      {
        "key": "A",
        "text": "khối lượng."
      },
      {
        "key": "B",
        "text": "trọng lượng."
      },
      {
        "key": "C",
        "text": "lực."
      },
      {
        "key": "D",
        "text": "vận tốc."
      }
    ],
    "correctKey": "A",
    "explanation": "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật."
  },
  {
    "id": "ly-de-12-p37-5",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.37) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Câu nào sau đây sai khi nói về lực căng dây?",
    "options": [
      {
        "key": "A",
        "text": "Lực căng có phương trùng với chính sợi dây, chiều ngược với chiều của lực do vật kéo dãn dây."
      },
      {
        "key": "B",
        "text": "Lực căng dây có phương trùng với sợi dây."
      },
      {
        "key": "C",
        "text": "Lực căng có thể là lực kéo hoặc lực nén."
      },
      {
        "key": "D",
        "text": "Lực căng dây có điểm đặt là điểm mà đầu dây tiếp xúc với vật."
      }
    ],
    "correctKey": "C",
    "explanation": "Lực căng dây chỉ có thể là lực kéo, không bao giờ là lực nén."
  },
  {
    "id": "ly-de-12-p37-6",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.37) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Đồ thị vận tốc - thời gian nào sau đây mô tả chuyển động có độ lớn của gia tốc là lớn nhất?",
    "options": [
      {
        "key": "A",
        "text": "Đồ thị 3."
      },
      {
        "key": "B",
        "text": "Đồ thị 2."
      },
      {
        "key": "C",
        "text": "Đồ thị 1."
      },
      {
        "key": "D",
        "text": "Đồ thị 4."
      }
    ],
    "correctKey": "D",
    "explanation": "Độ dốc đồ thị 4 lớn nhất nên độ lớn gia tốc lớn nhất.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 360 86\" class=\"w-full max-w-[340px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"28\" y1=\"48\" x2=\"328\" y2=\"48\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n        <polygon points=\"334,48 324,43 324,53\" fill=\"#0f172a\"/>\n        <text x=\"322\" y=\"34\" font-size=\"12\" font-weight=\"700\">x (m)</text>\n        <line x1=\"68\" y1=\"43\" x2=\"68\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"68\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\">-2</text><line x1=\"112\" y1=\"43\" x2=\"112\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"112\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\">-1</text><line x1=\"156\" y1=\"43\" x2=\"156\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"156\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\">0</text><line x1=\"200\" y1=\"43\" x2=\"200\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"200\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\">1</text><line x1=\"244\" y1=\"43\" x2=\"244\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"244\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\">2</text><line x1=\"288\" y1=\"43\" x2=\"288\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"288\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\">3</text>\n        <circle cx=\"68\" cy=\"48\" r=\"4.5\" fill=\"#dc2626\"/><text x=\"68\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#dc2626\">B</text>\n        <circle cx=\"156\" cy=\"48\" r=\"4.5\" fill=\"#0f172a\"/><text x=\"156\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\">O</text>\n        <circle cx=\"288\" cy=\"48\" r=\"4.5\" fill=\"#2563eb\"/><text x=\"288\" y=\"33\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#2563eb\">A</text>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-12-p37-7",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.37) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Dựa vào đồ thị dịch chuyển – thời gian của một chuyển động thẳng đều có thể xác định được vận tốc của chuyển động bằng biểu thức",
    "options": [
      {
        "key": "A",
        "text": "v = (d₂ - d₁) / (t₁ - t₂)."
      },
      {
        "key": "B",
        "text": "v = (d₁ + d₂) / (t₂ - t₁)."
      },
      {
        "key": "C",
        "text": "v = (d₂ - d₁) / (t₂ - t₁)."
      },
      {
        "key": "D",
        "text": "v = (d₁ + d₂) / (t₁ + t₂)."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ dốc đường d(t) là v = (d₂ - d₁) / (t₂ - t₁)."
  },
  {
    "id": "ly-de-12-p37-8",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.37) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Khi có hỏa hoạn trong phòng thực hành cần xử lí theo cách nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Sử dụng nước để dập đám cháy nơi có các thiết bị điện."
      },
      {
        "key": "B",
        "text": "Không cần ngắt hệ thống điện, phải dập đám cháy trước."
      },
      {
        "key": "C",
        "text": "Bình tĩnh, sử dụng các biện pháp dập tắt ngọn lửa theo hướng dẫn của phòng thực hành như: ngắt toàn bộ hệ thống điện, đưa toàn bộ các hóa chất, các chất dễ cháy ra khu vực an toàn..."
      },
      {
        "key": "D",
        "text": "Sử dụng bình khí để dập đám cháy quần áo trên người."
      }
    ],
    "correctKey": "C",
    "explanation": "Quy tắc an toàn phòng thí nghiệm khi xảy ra hỏa hoạn là bình tĩnh ngắt điện, di dời chất dễ cháy và dập lửa đúng quy định."
  },
  {
    "id": "ly-de-12-p37-9",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.37) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một người kéo xe hàng trên mặt sàn nằm ngang, lực tác dụng lên người để làm người chuyển động về phía trước là lực mà",
    "options": [
      {
        "key": "A",
        "text": "xe tác dụng vào người."
      },
      {
        "key": "B",
        "text": "người tác dụng vào mặt đất."
      },
      {
        "key": "C",
        "text": "người tác dụng vào xe."
      },
      {
        "key": "D",
        "text": "mặt đất tác dụng vào người."
      }
    ],
    "correctKey": "D",
    "explanation": "Khi chân đạp mặt đất về phía sau, phản lực (ma sát nghỉ) do mặt đất tác dụng vào người hướng về phía trước làm người tiến lên."
  },
  {
    "id": "ly-de-12-p38-1",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.38) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Chuyển động nhanh dần có",
    "options": [
      {
        "key": "A",
        "text": "a > 0, v < 0."
      },
      {
        "key": "B",
        "text": "a < 0, v > 0."
      },
      {
        "key": "C",
        "text": "a.v < 0."
      },
      {
        "key": "D",
        "text": "a.v > 0."
      }
    ],
    "correctKey": "D",
    "explanation": "Chuyển động nhanh dần có gia tốc và vận tốc cùng dấu (a.v > 0)."
  },
  {
    "id": "ly-de-12-p38-2",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.38) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Vận tốc trung bình là đại lượng được đo bởi",
    "options": [
      {
        "key": "A",
        "text": "thương số của độ dịch chuyển và thời gian dịch chuyển."
      },
      {
        "key": "B",
        "text": "thương số của quãng đường đi được và khoảng thời gian đi hết quãng đường."
      },
      {
        "key": "C",
        "text": "tích của độ dịch chuyển và thời gian dịch chuyển."
      },
      {
        "key": "D",
        "text": "tích của quãng đường đi được và thời gian dịch chuyển."
      }
    ],
    "correctKey": "A",
    "explanation": "v⃗_tb = d⃗ / t."
  },
  {
    "id": "ly-de-12-p38-3",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.38) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Nhờ việc khám phá ra hiện tượng nào sau đây của nhà vật lí Faraday mà sau đó các máy phát điện ra đời, mở đầu cho kỉ nguyên sử dụng điện năng của nhân loại?",
    "options": [
      {
        "key": "A",
        "text": "Sự nở vì nhiệt của vật rắn."
      },
      {
        "key": "B",
        "text": "Hiện tượng biến dạng cơ của vật rắn."
      },
      {
        "key": "C",
        "text": "Hiện tượng cảm ứng điện từ."
      },
      {
        "key": "D",
        "text": "Hiện tượng hóa hơi."
      }
    ],
    "correctKey": "C",
    "explanation": "Hiện tượng cảm ứng điện từ do Michael Faraday phát hiện."
  },
  {
    "id": "ly-de-12-p38-4",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.38) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Một chất điểm chịu tác dụng đồng thời của hai lực F₁→ và F₂→ thì hợp lực F→ của chúng luôn có độ lớn thoả mãn hệ thức",
    "options": [
      {
        "key": "A",
        "text": "F = F₁ + F₂."
      },
      {
        "key": "B",
        "text": "F = F₁ - F₂."
      },
      {
        "key": "C",
        "text": "F² = F₁² + F₂²."
      },
      {
        "key": "D",
        "text": "|F₁ - F₂| ≤ F ≤ F₁ + F₂."
      }
    ],
    "correctKey": "D",
    "explanation": "Bất đẳng thức hợp lực hai lực đồng quy: |F₁ - F₂| ≤ F ≤ F₁ + F₂."
  },
  {
    "id": "ly-de-12-p38-5",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.38) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Gọi ΔA là sai số tuyệt đối và Ā là giá trị trung bình. Đâu là cách viết kết quả đo đúng của một phép đo đại lượng A?",
    "options": [
      {
        "key": "A",
        "text": "A = Ā + ΔA."
      },
      {
        "key": "B",
        "text": "A = Ā ± ΔA."
      },
      {
        "key": "C",
        "text": "A = Ā : ΔA."
      },
      {
        "key": "D",
        "text": "A = Ā - ΔA."
      }
    ],
    "correctKey": "B",
    "explanation": "Cách viết kết quả phép đo chuẩn: A = Ā ± ΔA."
  },
  {
    "id": "ly-de-12-p38-6",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.38) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Vectơ gia tốc trong chuyển động thẳng nhanh dần đều",
    "options": [
      {
        "key": "A",
        "text": "cùng hướng với chuyển động và độ lớn thay đổi."
      },
      {
        "key": "B",
        "text": "cùng hướng với chuyển động và độ lớn không đổi."
      },
      {
        "key": "C",
        "text": "ngược hướng với chuyển động và độ lớn không đổi."
      },
      {
        "key": "D",
        "text": "ngược hướng với chuyển động và độ lớn thay đổi."
      }
    ],
    "correctKey": "B",
    "explanation": "Trong chuyển động thẳng nhanh dần đều, a→ cùng hướng chuyển động và có độ lớn không đổi."
  },
  {
    "id": "ly-de-12-p38-7",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.38) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Chuyển động nào dưới đây có thể coi như là chuyển động rơi tự do? Chuyển động của một viên bi sắt được",
    "options": [
      {
        "key": "A",
        "text": "ném theo phương nằm ngang."
      },
      {
        "key": "B",
        "text": "ném lên cao."
      },
      {
        "key": "C",
        "text": "thả rơi."
      },
      {
        "key": "D",
        "text": "ném theo phương xiên góc."
      }
    ],
    "correctKey": "C",
    "explanation": "Viên bi sắt thả rơi không vận tốc đầu có lực cản rất nhỏ so với trọng lực -> rơi tự do."
  },
  {
    "id": "ly-de-12-p38-8",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.38) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Biết d₁→ là độ dịch chuyển 3 m về phía Đông còn d₂→ là độ dịch chuyển 4 m về phía Bắc. Độ lớn của độ dịch chuyển d→ là?",
    "options": [
      {
        "key": "A",
        "text": "10 m."
      },
      {
        "key": "B",
        "text": "7 m."
      },
      {
        "key": "C",
        "text": "1 m."
      },
      {
        "key": "D",
        "text": "5 m."
      }
    ],
    "correctKey": "D",
    "explanation": "Đông vuông góc Bắc => d = √(3² + 4²) = 5 m."
  },
  {
    "id": "ly-de-12-p38-9",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.38) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Độ dịch chuyển và quãng đường đi được của vật có độ lớn bằng nhau khi vật",
    "options": [
      {
        "key": "A",
        "text": "chuyển động thẳng và chỉ đổi chiều 2 lần."
      },
      {
        "key": "B",
        "text": "chuyển động thẳng và không đổi chiều."
      },
      {
        "key": "C",
        "text": "chuyển động tròn."
      },
      {
        "key": "D",
        "text": "chuyển động thẳng và chỉ đổi chiều 1 lần."
      }
    ],
    "correctKey": "B",
    "explanation": "Chuyển động thẳng không đổi chiều thì |d| = s."
  },
  {
    "id": "ly-de-12-p38-10",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.38) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Theo định luật 1 Newton thì",
    "options": [
      {
        "key": "A",
        "text": "mọi vật đang chuyển động đều có xu hướng dừng lại do quán tính."
      },
      {
        "key": "B",
        "text": "một vật sẽ giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều nếu nó không chịu tác dụng của lực nào."
      },
      {
        "key": "C",
        "text": "một vật không thể chuyển động được nếu hợp lực tác dụng lên nó bằng 0."
      },
      {
        "key": "D",
        "text": "lực là nguyên nhân duy trì chuyển động."
      }
    ],
    "correctKey": "B",
    "explanation": "Định luật I Newton."
  },
  {
    "id": "ly-de-12-p38-11",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.38) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TRẮC NGHIỆM (20 Câu, 5 điểm)",
    "partShort": "Đề 12 • TN",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Lực tổng hợp của hai lực đồng quy có độ lớn lớn nhất khi hai lực thành phần",
    "options": [
      {
        "key": "A",
        "text": "cùng phương, ngược chiều."
      },
      {
        "key": "B",
        "text": "cùng phương, cùng chiều."
      },
      {
        "key": "C",
        "text": "hợp với nhau một góc khác không."
      },
      {
        "key": "D",
        "text": "vuông góc với nhau."
      }
    ],
    "correctKey": "B",
    "explanation": "Hai lực cùng phương, cùng chiều cho hợp lực lớn nhất F = F₁ + F₂."
  },
  {
    "id": "ly-de-12-p39-1",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.39) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TỰ LUẬN (3 câu, 5 điểm)",
    "partShort": "Đề 12 • TL",
    "type": "short",
    "numberLabel": "Bài 1 (Tốc độ trung bình)",
    "question": "Một bạn đi từ nhà đến trường theo lộ trình ABC vuông tại B như hình vẽ. Biết bạn đi đoạn AB = 200m hết 5 phút, đoạn đường BC = 600m hết 7 phút. Tính tốc độ trung bình của bạn khi đi từ nhà đến trường (đơn vị m/s, làm tròn 2 chữ số thập phân)?",
    "acceptedAnswers": [
      "1.11",
      "1,11",
      "10/9",
      "4 km/h",
      "1,11 m/s (10/9 m/s)",
      "1.11 m/s (10/9 m/s)"
    ],
    "displayAnswer": "1,11 m/s (10/9 m/s)",
    "placeholder": "Nhập đáp án...",
    "explanation": "s = 200 + 600 = 800 m; t = (5 + 7)×60 = 720 s => v_tb = 800 / 720 = 10/9 ≈ 1,11 m/s.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 flex justify-center\">\n      <svg viewBox=\"0 0 280 120\" class=\"w-64 h-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"45\" y1=\"22\" x2=\"45\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n        <line x1=\"45\" y1=\"95\" x2=\"245\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n        <line x1=\"45\" y1=\"22\" x2=\"245\" y2=\"95\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n        <rect x=\"45\" y=\"83\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n        <text x=\"30\" y=\"26\" font-size=\"13\" font-weight=\"800\">A</text>\n        <text x=\"30\" y=\"108\" font-size=\"13\" font-weight=\"800\">B</text>\n        <text x=\"248\" y=\"108\" font-size=\"13\" font-weight=\"800\">C</text>\n        <text x=\"8\" y=\"64\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">200m</text>\n        <text x=\"140\" y=\"112\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">600m</text>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-12-p39-2",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.39) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TỰ LUẬN (3 câu, 5 điểm)",
    "partShort": "Đề 12 • TL",
    "type": "short",
    "numberLabel": "Bài 1 (Vận tốc trung bình)",
    "question": "Tiếp Bài 1 (AB = 200m hết 5 phút, BC = 600m hết 7 phút, vuông tại B): Tính độ lớn vận tốc trung bình của bạn khi đi từ nhà đến trường (đơn vị m/s, làm tròn 2 chữ số thập phân)?",
    "acceptedAnswers": [
      "0.88",
      "0,88",
      "0.878",
      "0,878",
      "0,88 m/s",
      "0.88 m/s"
    ],
    "displayAnswer": "0,88 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "d = √(200² + 600²) = 200√10 ≈ 632,46 m => v = 632,46 / 720 ≈ 0,88 m/s.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 flex justify-center\">\n      <svg viewBox=\"0 0 280 120\" class=\"w-64 h-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"45\" y1=\"22\" x2=\"45\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n        <line x1=\"45\" y1=\"95\" x2=\"245\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n        <line x1=\"45\" y1=\"22\" x2=\"245\" y2=\"95\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n        <rect x=\"45\" y=\"83\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n        <text x=\"30\" y=\"26\" font-size=\"13\" font-weight=\"800\">A</text>\n        <text x=\"30\" y=\"108\" font-size=\"13\" font-weight=\"800\">B</text>\n        <text x=\"248\" y=\"108\" font-size=\"13\" font-weight=\"800\">C</text>\n        <text x=\"8\" y=\"64\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">200m</text>\n        <text x=\"140\" y=\"112\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">600m</text>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-12-p39-3",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.39) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TỰ LUẬN (3 câu, 5 điểm)",
    "partShort": "Đề 12 • TL",
    "type": "short",
    "numberLabel": "Bài 2",
    "question": "Một vật được thả rơi tự do từ độ cao 200m so với mặt đất, lấy g = 10m/s². Tính thời gian vật rơi chạm đất (đơn vị s, làm tròn 2 chữ số thập phân)?",
    "acceptedAnswers": [
      "6.32",
      "6,32",
      "2√10",
      "6,32 s (2√10 s)",
      "6.32 s (2√10 s)"
    ],
    "displayAnswer": "6,32 s (2√10 s)",
    "placeholder": "Nhập đáp án...",
    "explanation": "t = √(2h/g) = √(400/10) = 2√10 ≈ 6,32 s."
  },
  {
    "id": "ly-de-12-p39-4",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.39) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TỰ LUẬN (3 câu, 5 điểm)",
    "partShort": "Đề 12 • TL",
    "type": "short",
    "numberLabel": "Bài 3a",
    "question": "Một vật có khối lượng m = 2kg có thể coi là một chất điểm đang đứng yên trên mặt phẳng nằm ngang. Tác dụng vào vật một lực F = 4N có phương nằm ngang. Bỏ qua ma sát giữa vật và mặt phẳng.\na) Tính gia tốc chuyển động của vật (đơn vị m/s²)?",
    "acceptedAnswers": [
      "2",
      "2 m/s²"
    ],
    "displayAnswer": "2 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "a = F / m = 4 / 2 = 2 m/s²."
  },
  {
    "id": "ly-de-12-p39-5",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.39) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TỰ LUẬN (3 câu, 5 điểm)",
    "partShort": "Đề 12 • TL",
    "type": "short",
    "numberLabel": "Bài 3b",
    "question": "Tiếp Bài 3 (m = 2kg đứng yên, F = 4N, không ma sát, a = 2 m/s²):\nb) Tính vận tốc tại thời điểm t = 10s kể từ khi vật bắt đầu chuyển động (đơn vị m/s)?",
    "acceptedAnswers": [
      "20",
      "20 m/s"
    ],
    "displayAnswer": "20 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "v = 0 + 2×10 = 20 m/s."
  },
  {
    "id": "ly-de-12-p39-6",
    "testGroup": "de-12",
    "part": "Đề 12 (Tr.39) • THPT Võ Nguyên Giáp Quảng Nam (2022–2023) • Mã 001 • PHẦN TỰ LUẬN (3 câu, 5 điểm)",
    "partShort": "Đề 12 • TL",
    "type": "short",
    "numberLabel": "Bài 3c",
    "question": "Tiếp Bài 3 (sau 10s đạt v = 20 m/s):\nc) Sau 10s lực F ngừng tác dụng. Vật sẽ chuyển động như thế nào? Tính quãng đường vật đi được sau 1h (đơn vị km)?",
    "acceptedAnswers": [
      "72",
      "72 km",
      "72000",
      "72000 m",
      "Chuyển động thẳng đều; s = 72 km (72000 m)"
    ],
    "displayAnswer": "Chuyển động thẳng đều; s = 72 km (72000 m)",
    "placeholder": "Nhập đáp án...",
    "explanation": "Không ma sát và F = 0 nên vật chuyển động thẳng đều với v = 20 m/s. Sau 1h = 3600s: s = 20×3600 = 72000 m = 72 km."
  },
  {
    "id": "ly-de-13-p40-1",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.40) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Đối với hai vật bị ném ngang thì vật nào có",
    "options": [
      {
        "key": "A",
        "text": "vận tốc ban đầu lớn hơn và khối lượng lớn hơn thì bay xa hơn."
      },
      {
        "key": "B",
        "text": "khối lượng nhỏ hơn thì bay xa hơn."
      },
      {
        "key": "C",
        "text": "khối lượng lớn hơn thì bay xa hơn."
      },
      {
        "key": "D",
        "text": "vận tốc ban đầu và độ cao ban đầu lớn hơn thì bay xa hơn."
      }
    ],
    "correctKey": "D",
    "explanation": "L = v₀√(2h/g) tăng khi v₀ và h tăng, không phụ thuộc khối lượng."
  },
  {
    "id": "ly-de-13-p40-2",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.40) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Một vật bắt đầu chuyển động từ điểm O đến điểm A, sau đó chuyển động về điểm B (hình vẽ). Quãng đường và độ dịch chuyển của vật tương ứng bằng",
    "options": [
      {
        "key": "A",
        "text": "2 m; 2 m."
      },
      {
        "key": "B",
        "text": "8 m; -2 m."
      },
      {
        "key": "C",
        "text": "8 m; -8 m."
      },
      {
        "key": "D",
        "text": "2 m; -2 m."
      }
    ],
    "correctKey": "B",
    "explanation": "s = 3 + 5 = 8 m; d = -2 - 0 = -2 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 440 96\" class=\"w-full max-w-[440px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"28\" y1=\"54\" x2=\"418\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><polygon points=\"424,54 416,50 416,58\" fill=\"#0f172a\"/><text x=\"426\" y=\"72\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\">x (m)</text><line x1=\"38.0\" y1=\"49\" x2=\"38.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"38.0\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">-2</text><line x1=\"110.8\" y1=\"49\" x2=\"110.8\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"110.8\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">-1</text><line x1=\"183.6\" y1=\"49\" x2=\"183.6\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"183.6\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">0</text><line x1=\"256.4\" y1=\"49\" x2=\"256.4\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"256.4\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">1</text><line x1=\"329.2\" y1=\"49\" x2=\"329.2\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"329.2\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">2</text><line x1=\"402.0\" y1=\"49\" x2=\"402.0\" y2=\"59\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><text x=\"402.0\" y=\"74\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">3</text><circle cx=\"38.0\" cy=\"54\" r=\"4\" fill=\"#dc2626\"/><text x=\"38.0\" y=\"34\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">B</text><circle cx=\"183.6\" cy=\"54\" r=\"4\" fill=\"#dc2626\"/><text x=\"183.6\" y=\"34\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">O</text><circle cx=\"402.0\" cy=\"54\" r=\"4\" fill=\"#dc2626\"/><text x=\"402.0\" y=\"34\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">A</text></svg></div>"
  },
  {
    "id": "ly-de-13-p40-3",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.40) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Kết luận nào sau đây chính xác nhất?",
    "options": [
      {
        "key": "A",
        "text": "Khối lượng riêng của một vật phụ thuộc vào khối lượng vật đó."
      },
      {
        "key": "B",
        "text": "Vật có khối lượng càng lớn càng khó thay đổi vận tốc."
      },
      {
        "key": "C",
        "text": "Để đo khối lượng người ta dùng lực kế."
      },
      {
        "key": "D",
        "text": "Vật có khối lượng càng lớn thì rơi càng nhanh."
      }
    ],
    "correctKey": "B",
    "explanation": "Khối lượng đặc trưng cho mức quán tính, vật có khối lượng càng lớn càng khó thay đổi vận tốc."
  },
  {
    "id": "ly-de-13-p40-4",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.40) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Để xách một túi đựng thức ăn, một người tác dụng vào túi một lực bằng 40 N hướng lên trên. Độ lớn của phản lực và hướng của phản lực (theo định luật III) đạt giá trị bằng bao nhiêu và được xác định như thế nào?",
    "options": [
      {
        "key": "A",
        "text": "50N, hướng lên trên (ngược với chiều người tác dụng)."
      },
      {
        "key": "B",
        "text": "40N, hướng xuống dưới (ngược với chiều người tác dụng)."
      },
      {
        "key": "C",
        "text": "50N, hướng xuống dưới (ngược với chiều người tác dụng)."
      },
      {
        "key": "D",
        "text": "40N, hướng lên trên (cùng với chiều người tác dụng)."
      }
    ],
    "correctKey": "B",
    "explanation": "Phản lực cùng độ lớn 40 N và ngược chiều hướng xuống dưới."
  },
  {
    "id": "ly-de-13-p40-5",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.40) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Đối tượng nghiên cứu của Vật lí là gì?",
    "options": [
      {
        "key": "A",
        "text": "Các dạng vận động của vật chất và năng lượng."
      },
      {
        "key": "B",
        "text": "Qui luật tương tác của các dạng năng lượng."
      },
      {
        "key": "C",
        "text": "Nghiên cứu về nhiệt động lực học."
      },
      {
        "key": "D",
        "text": "Các dạng vận động và tương tác của vật chất."
      }
    ],
    "correctKey": "A",
    "explanation": "Đối tượng nghiên cứu của Vật lí là các dạng vận động của vật chất và năng lượng."
  },
  {
    "id": "ly-de-13-p40-6",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.40) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Một quả cam có khối lượng 200g đặt ở nơi có gia tốc rơi tự do là g = 10 m/s². Trọng lượng của quả cam là",
    "options": [
      {
        "key": "A",
        "text": "2 N."
      },
      {
        "key": "B",
        "text": "2000 N."
      },
      {
        "key": "C",
        "text": "20 N."
      },
      {
        "key": "D",
        "text": "200 N."
      }
    ],
    "correctKey": "A",
    "explanation": "P = 0,2 × 10 = 2 N."
  },
  {
    "id": "ly-de-13-p41-1",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.41) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Một chất điểm chịu tác dụng của hai lực thành phần có độ lớn 6 N và 8 N. Biết hợp lực của hai lực này có giá trị 10 N, góc tạo bởi hai lực này là",
    "options": [
      {
        "key": "A",
        "text": "90°."
      },
      {
        "key": "B",
        "text": "30°."
      },
      {
        "key": "C",
        "text": "60°."
      },
      {
        "key": "D",
        "text": "45°."
      }
    ],
    "correctKey": "A",
    "explanation": "6² + 8² = 10² nên hai lực vuông góc với nhau (90°)."
  },
  {
    "id": "ly-de-13-p41-2",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.41) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Một ô tô chuyển động thẳng biến đổi đều từ trạng thái nghỉ, đạt vận tốc 20 m/s sau 5s chuyển động. Gia tốc của ô tô là",
    "options": [
      {
        "key": "A",
        "text": "0,1 m/s²."
      },
      {
        "key": "B",
        "text": "100 m/s²."
      },
      {
        "key": "C",
        "text": "4 m/s²."
      },
      {
        "key": "D",
        "text": "2 m/s²."
      }
    ],
    "correctKey": "C",
    "explanation": "a = (20 - 0) / 5 = 4 m/s²."
  },
  {
    "id": "ly-de-13-p41-3",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.41) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Lực không phải là nguyên nhân làm cho",
    "options": [
      {
        "key": "A",
        "text": "độ lớn vận tốc của vật thay đổi."
      },
      {
        "key": "B",
        "text": "hình dạng của vật thay đổi."
      },
      {
        "key": "C",
        "text": "hướng chuyển động của vật thay đổi."
      },
      {
        "key": "D",
        "text": "vật chuyển động."
      }
    ],
    "correctKey": "D",
    "explanation": "Lực làm biến dạng hoặc thay đổi vận tốc, không phải nguyên nhân duy trì chuyển động."
  },
  {
    "id": "ly-de-13-p41-4",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.41) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Đơn vị của lực căng là gì?",
    "options": [
      {
        "key": "A",
        "text": "Mét (m)"
      },
      {
        "key": "B",
        "text": "Kilogam (Kg)"
      },
      {
        "key": "C",
        "text": "Niuton (N)"
      },
      {
        "key": "D",
        "text": "Lít (l)"
      }
    ],
    "correctKey": "C",
    "explanation": "Đơn vị của lực trong hệ SI là Niuton (N)."
  },
  {
    "id": "ly-de-13-p41-5",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.41) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Một xe chạy từ điểm A đến điểm B ở phía Bắc, cách A 300 km. Rồi sau đó chạy về điểm C ở phía Đông cách B 400 km. Độ dịch chuyển của xe là",
    "options": [
      {
        "key": "A",
        "text": "300 km"
      },
      {
        "key": "B",
        "text": "500 m"
      },
      {
        "key": "C",
        "text": "500 km"
      },
      {
        "key": "D",
        "text": "700 km"
      }
    ],
    "correctKey": "C",
    "explanation": "d = √(300² + 400²) = 500 km."
  },
  {
    "id": "ly-de-13-p41-6",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.41) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Hình vẽ nào sau đây biểu diễn đúng lực tổng hợp F→ của hai lực F₁→, F₂→",
    "options": [
      {
        "key": "A",
        "text": "Hình 3."
      },
      {
        "key": "B",
        "text": "Hình 2."
      },
      {
        "key": "C",
        "text": "Hình 4."
      },
      {
        "key": "D",
        "text": "Hình 1."
      }
    ],
    "correctKey": "B",
    "explanation": "Hình 2 vẽ đúng quy tắc hình bình hành.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 560 136\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(8,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"25\" y1=\"80\" x2=\"25\" y2=\"30\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"25\" y1=\"80\" x2=\"95\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"95\" y1=\"80\" x2=\"25\" y2=\"30\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình 1</text></g><g transform=\"translate(146,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"25\" y1=\"80\" x2=\"25\" y2=\"30\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"25\" y1=\"80\" x2=\"95\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"25\" y1=\"80\" x2=\"95\" y2=\"30\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình 2</text></g><g transform=\"translate(284,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"25\" y1=\"60\" x2=\"100\" y2=\"60\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình 3</text></g><g transform=\"translate(422,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"25\" y1=\"80\" x2=\"95\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"95\" y1=\"80\" x2=\"25\" y2=\"30\" stroke=\"#16a34a\" stroke-width=\"2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình 4</text></g></svg></div>"
  },
  {
    "id": "ly-de-13-p41-7",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.41) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Kí hiệu cảnh báo khu vực nguy hiểm có đặc điểm nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Hình tròn, viền đỏ, nền trắng."
      },
      {
        "key": "B",
        "text": "Hình chữ nhật nền xanh hoặc đỏ."
      },
      {
        "key": "C",
        "text": "Hình tam giác đều, viền đen hoặc viền đỏ, nền vàng."
      },
      {
        "key": "D",
        "text": "Hình vuông, viền đen, nền đỏ cam."
      }
    ],
    "correctKey": "C",
    "explanation": "Biển cảnh báo khu vực nguy hiểm là hình tam giác đều nền vàng, viền đen hoặc đỏ."
  },
  {
    "id": "ly-de-13-p41-8",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.41) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Nhận xét nào sau đây là sai?",
    "options": [
      {
        "key": "A",
        "text": "Tại cùng một nơi trên Trái Đất gia tốc rơi tự do không đổi."
      },
      {
        "key": "B",
        "text": "Vectơ gia tốc rơi tự do có phương thẳng đứng, hướng xuống."
      },
      {
        "key": "C",
        "text": "Gia tốc rơi tự do thay đổi theo vĩ độ."
      },
      {
        "key": "D",
        "text": "Gia tốc rơi tự do là 9,8 m/s² tại mọi nơi."
      }
    ],
    "correctKey": "D",
    "explanation": "g thay đổi theo vĩ độ và độ cao, không phải 9,8 m/s² tại mọi nơi."
  },
  {
    "id": "ly-de-13-p41-9",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.41) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Chọn câu đúng: Những dụng cụ chính để đo tốc độ tức thời của viên bi gồm:",
    "options": [
      {
        "key": "A",
        "text": "Đồng hồ đo thời gian hiện số, cổng quang điện, viên bi, máng và thước kẹp."
      },
      {
        "key": "B",
        "text": "Băng giấy, cổng quang điện, viên bi, máng và thước thẳng."
      },
      {
        "key": "C",
        "text": "Đồng hồ đo thời gian hiện số, cổng quang điện, viên bi, máng và thước thẳng."
      },
      {
        "key": "D",
        "text": "Băng giấy, cổng quang điện, viên bi, máng và thước kẹp."
      }
    ],
    "correctKey": "A",
    "explanation": "Đo đường kính bi bằng thước kẹp và thời gian chắn sáng qua cổng quang điện bằng đồng hồ hiện số."
  },
  {
    "id": "ly-de-13-p41-10",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.41) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Theo định luật 3 Newton thì lực và phản lực là cặp lực",
    "options": [
      {
        "key": "A",
        "text": "có cùng điểm đặt."
      },
      {
        "key": "B",
        "text": "xuất hiện và mất đi đồng thời."
      },
      {
        "key": "C",
        "text": "cùng phương, cùng chiều và cùng độ lớn."
      },
      {
        "key": "D",
        "text": "cân bằng."
      }
    ],
    "correctKey": "B",
    "explanation": "Lực và phản lực xuất hiện và mất đi đồng thời."
  },
  {
    "id": "ly-de-13-p41-11",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.41) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Một vật rơi tự do không vận tốc ban đầu, từ độ cao 5 m so với mặt đất. Lấy g = 10 m/s². Vận tốc của vật ngay trước khi chạm đất là",
    "options": [
      {
        "key": "A",
        "text": "5 m/s."
      },
      {
        "key": "B",
        "text": "2 m/s."
      },
      {
        "key": "C",
        "text": "10 m/s."
      },
      {
        "key": "D",
        "text": "8,899 m/s."
      }
    ],
    "correctKey": "C",
    "explanation": "v = √(2gh) = √(2×10×5) = 10 m/s."
  },
  {
    "id": "ly-de-13-p42-1",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.42) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Một đoàn tàu đang chạy với vận tốc 72km/h thì hãm phanh xe chuyển động chậm dần đều sau 5s thì dừng hẳn. Quãng đường mà tàu đi được từ lúc bắt đầu hãm phanh đến lúc dừng lại là",
    "options": [
      {
        "key": "A",
        "text": "14,4 m."
      },
      {
        "key": "B",
        "text": "18 m."
      },
      {
        "key": "C",
        "text": "50 m."
      },
      {
        "key": "D",
        "text": "4 m."
      }
    ],
    "correctKey": "C",
    "explanation": "v₀ = 20 m/s => s = (20 + 0)/2 × 5 = 50 m."
  },
  {
    "id": "ly-de-13-p42-2",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.42) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Vectơ gia tốc của chuyển động thẳng biến đổi đều",
    "options": [
      {
        "key": "A",
        "text": "có độ lớn không đổi."
      },
      {
        "key": "B",
        "text": "có phương vuông góc với vectơ vận tốc."
      },
      {
        "key": "C",
        "text": "ngược hướng với vectơ vận tốc."
      },
      {
        "key": "D",
        "text": "cùng hướng với vectơ vận tốc."
      }
    ],
    "correctKey": "A",
    "explanation": "Gia tốc trong chuyển động thẳng biến đổi đều có độ lớn không đổi."
  },
  {
    "id": "ly-de-13-p42-3",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.42) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Trọng lực tác dụng lên vật có",
    "options": [
      {
        "key": "A",
        "text": "điểm đặt tại trọng tâm của vật, phương thẳng đứng, chiều từ trên xuống."
      },
      {
        "key": "B",
        "text": "điểm đặt bất kỳ trên vật, phương thẳng đứng, chiều từ trên xuống."
      },
      {
        "key": "C",
        "text": "độ lớn luôn thay đổi."
      },
      {
        "key": "D",
        "text": "điểm đặt tại trọng tâm của vật, phương thẳng đứng, chiều từ dưới lên."
      }
    ],
    "correctKey": "A",
    "explanation": "Trọng lực đặt tại trọng tâm vật, phương thẳng đứng, chiều từ trên xuống."
  },
  {
    "id": "ly-de-13-p42-4",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.42) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 21",
    "question": "Vận tốc tức thời là",
    "options": [
      {
        "key": "A",
        "text": "vận tốc tại một thời điểm xác định trong quá trình chuyển động."
      },
      {
        "key": "B",
        "text": "vận tốc của một vật được tính rất nhanh."
      },
      {
        "key": "C",
        "text": "vận tốc của một vật chuyển động rất nhanh."
      },
      {
        "key": "D",
        "text": "vận tốc của vật trong một quãng đường rất ngắn."
      }
    ],
    "correctKey": "A",
    "explanation": "Vận tốc tức thời là vận tốc tại một thời điểm xác định."
  },
  {
    "id": "ly-de-13-p42-5",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.42) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 22",
    "question": "Một vật được ném ngang ở độ cao 45 m. Bỏ qua sức cản của không khí và lấy g = 10 m/s². Thời gian vật rơi tới khi chạm đất là",
    "options": [
      {
        "key": "A",
        "text": "3 s."
      },
      {
        "key": "B",
        "text": "4,5 s."
      },
      {
        "key": "C",
        "text": "9 s."
      },
      {
        "key": "D",
        "text": "√3 s."
      }
    ],
    "correctKey": "A",
    "explanation": "t = √(2h/g) = √(90/10) = 3 s."
  },
  {
    "id": "ly-de-13-p42-6",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.42) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 23",
    "question": "Hai lực có giá đồng quy có độ lớn 7 N và 13 N. Độ lớn hợp lực của hai lực này không thể có giá trị nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "22 N."
      },
      {
        "key": "B",
        "text": "7 N."
      },
      {
        "key": "C",
        "text": "13 N."
      },
      {
        "key": "D",
        "text": "20 N."
      }
    ],
    "correctKey": "A",
    "explanation": "6 N ≤ F ≤ 20 N => không thể có giá trị 22 N."
  },
  {
    "id": "ly-de-13-p42-7",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.42) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 24",
    "question": "Chỉ ra phát biểu sai.",
    "options": [
      {
        "key": "A",
        "text": "Độ dịch chuyển có thể có giá trị âm, dương, hoặc bằng không."
      },
      {
        "key": "B",
        "text": "Véc tơ độ dịch chuyển có độ lớn luôn bằng quãng đường đi được của vật."
      },
      {
        "key": "C",
        "text": "Véc tơ độ dịch chuyển là một véc tơ nối vị trí đầu và vị trí cuối của vật chuyển động."
      },
      {
        "key": "D",
        "text": "Khi vật đi từ điểm A đến điểm B, sau đó đến điểm C, rồi quay về A thì độ dịch chuyển của vật có độ lớn bằng 0."
      }
    ],
    "correctKey": "B",
    "explanation": "Độ lớn độ dịch chuyển chỉ bằng quãng đường khi chuyển động thẳng không đổi chiều."
  },
  {
    "id": "ly-de-13-p42-8",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.42) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 25",
    "question": "Tính chất nào sau đây là của vận tốc, không phải của tốc độ của một chuyển động?",
    "options": [
      {
        "key": "A",
        "text": "Có đơn vị là km/h."
      },
      {
        "key": "B",
        "text": "Đặc trưng cho sự nhanh chậm của chuyển động."
      },
      {
        "key": "C",
        "text": "Có phương xác định."
      },
      {
        "key": "D",
        "text": "Không thể có độ lớn bằng 0."
      }
    ],
    "correctKey": "C",
    "explanation": "Vận tốc là đại lượng vectơ nên có phương xác định."
  },
  {
    "id": "ly-de-13-p42-9",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.42) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 26",
    "question": "Hai lực đồng quy F₁→ và F₂→ hợp với nhau một góc α, hợp lực của hai lực này có độ lớn được tính bằng công thức:",
    "options": [
      {
        "key": "A",
        "text": "F = √(F₁² + F₂² + 2F₁F₂ cosα)."
      },
      {
        "key": "B",
        "text": "F = √(F₁² + F₂²)."
      },
      {
        "key": "C",
        "text": "F = F₁² + F₂²."
      },
      {
        "key": "D",
        "text": "F = F₁ - F₂."
      }
    ],
    "correctKey": "A",
    "explanation": "F = √(F₁² + F₂² + 2F₁F₂ cosα)."
  },
  {
    "id": "ly-de-13-p42-10",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.42) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 27",
    "question": "Dùng thước đo milimet có độ chia nhỏ nhất là 2 mm để đo 5 lần khoảng cách giữa hai điểm A và B đều cho một giá trị như nhau là 79mm. Kết quả của phép đo được viết",
    "options": [
      {
        "key": "A",
        "text": "79mm ± 1mm."
      },
      {
        "key": "B",
        "text": "79mm ± 3mm."
      },
      {
        "key": "C",
        "text": "79mm ± 0."
      },
      {
        "key": "D",
        "text": "79mm ± 2mm."
      }
    ],
    "correctKey": "A",
    "explanation": "Sai số dụng cụ = ĐCNN/2 = 1 mm, sai số ngẫu nhiên = 0 => 79mm ± 1mm."
  },
  {
    "id": "ly-de-13-p43-1",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.43) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 13 • TN",
    "type": "mcq",
    "numberLabel": "Câu 28",
    "question": "Cho các phát biểu sau:\n(1). Định luật I Niu-tơn còn được gọi là định luật phi quán tính.\n(2). Mọi vật đều có xu hướng bảo toàn vận tốc của mình.\n(3). Chuyển động thẳng đều được gọi là chuyển động theo quán tính.\n(4). Quán tính là tính chất của mọi vật có xu hướng bảo toàn vận tốc cả về hướng và độ lớn.\nPhát biểu đúng là",
    "options": [
      {
        "key": "A",
        "text": "2,4."
      },
      {
        "key": "B",
        "text": "1,2,3,4."
      },
      {
        "key": "C",
        "text": "2,3,4."
      },
      {
        "key": "D",
        "text": "1,3,4."
      }
    ],
    "correctKey": "C",
    "explanation": "Định luật I Newton gọi là định luật quán tính (không phải 'phi quán tính'), nên (1) sai; (2), (3), (4) đều đúng."
  },
  {
    "id": "ly-de-13-p43-2",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.43) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • II. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 13 • TL",
    "type": "short",
    "numberLabel": "Bài 1a",
    "question": "Một vật được thả rơi tự do không vận tốc đầu từ độ cao 1280 m xuống đất. Lấy g = 10 m/s². Bỏ qua sức cản của không khí.\na) Tìm thời gian để vật rơi đến đất (đơn vị s)?",
    "acceptedAnswers": [
      "16",
      "16 s"
    ],
    "displayAnswer": "16 s",
    "placeholder": "Nhập đáp án...",
    "explanation": "t = √(2h/g) = √(2×1280/10) = √256 = 16 s."
  },
  {
    "id": "ly-de-13-p43-3",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.43) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • II. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 13 • TL",
    "type": "short",
    "numberLabel": "Bài 1b",
    "question": "Tiếp Bài 1 (rơi tự do từ độ cao 1280 m, g = 10 m/s²):\nb) Tính quãng đường vật rơi trong 10 giây đầu tiên (đơn vị m)?",
    "acceptedAnswers": [
      "500",
      "500 m"
    ],
    "displayAnswer": "500 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "s = (1/2)gt² = 0,5 × 10 × 10² = 500 m."
  },
  {
    "id": "ly-de-13-p43-4",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.43) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • II. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 13 • TL",
    "type": "short",
    "numberLabel": "Bài 2",
    "question": "Một vật được ném với vận tốc ban đầu v₀ theo phương nằm ngang từ độ cao 5 m so với mặt đất, có tầm xa trên mặt đất L = 10√3 m. Bỏ qua sức cản của không khí. Lấy g = 10 m/s². Xác định độ lớn vận tốc của vật ngay trước khi chạm đất (đơn vị m/s)?",
    "acceptedAnswers": [
      "20",
      "20 m/s"
    ],
    "displayAnswer": "20 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "t = √(2h/g) = √(10/10) = 1 s => v₀ = L/t = 10√3 m/s; v_y = g.t = 10 m/s => v = √((10√3)² + 10²) = √400 = 20 m/s."
  },
  {
    "id": "ly-de-13-p43-5",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.43) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • II. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 13 • TL",
    "type": "short",
    "numberLabel": "Bài 3a",
    "question": "Một vật (được coi là chất điểm) có khối lượng 0,5 kg chuyển động nhanh dần đều với vận tốc ban đầu 2 m/s. Sau thời gian 4 giây nó đi được quãng đường 24 m. Biết rằng vật luôn chịu tác dụng của lực kéo F_K và lực cản F_C = 0,5 N.\na. Tính độ lớn của lực kéo F_K (đơn vị N)?",
    "acceptedAnswers": [
      "1.5",
      "1,5",
      "1.5 N",
      "1,5 N"
    ],
    "displayAnswer": "1,5 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "24 = 2×4 + 0,5.a.4² => 8a = 16 => a = 2 m/s². F_K - F_C = m.a => F_K = 0,5 + 0,5×2 = 1,5 N."
  },
  {
    "id": "ly-de-13-p43-6",
    "testGroup": "de-13",
    "part": "Đề 13 (Tr.43) • THPT Lương Ngọc Quyến Thái Nguyên (2023–2024) • Mã 101 • II. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 13 • TL",
    "type": "short",
    "numberLabel": "Bài 3b",
    "question": "Tiếp Bài 3 (m = 0,5 kg, v₀ = 2 m/s, t = 4s, s = 24 m, a = 2 m/s², F_C = 0,5 N):\nb. Nếu sau thời gian 4 giây đó, lực kéo ngưng tác dụng thì sau bao lâu vật dừng lại (đơn vị s)?",
    "acceptedAnswers": [
      "10",
      "10 s"
    ],
    "displayAnswer": "10 s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vận tốc cuối giai đoạn 1: v₁ = 2 + 2×4 = 10 m/s. Sau khi ngừng lực kéo: a' = -F_C/m = -0,5/0,5 = -1 m/s² => thời gian dừng lại: t' = (0 - 10)/(-1) = 10 s."
  },
  {
    "id": "ly-de-14-p44-1",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.44) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Cho m, V lần lượt là khối lượng và thể tích của một vật. Công thức xác định khối lượng riêng của chất tạo thành vật là:",
    "options": [
      {
        "key": "A",
        "text": "ρ = m / V"
      },
      {
        "key": "B",
        "text": "ρ = p.V"
      },
      {
        "key": "C",
        "text": "ρ = mV"
      },
      {
        "key": "D",
        "text": "ρ = V / m"
      }
    ],
    "correctKey": "A",
    "explanation": "Khối lượng riêng ρ = m / V."
  },
  {
    "id": "ly-de-14-p44-2",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.44) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Một vật chịu tác dụng đồng thời của hai lực F₁→ và F₂→ có cùng giá, cùng chiều. Biết F₁ = 2F₂ = 10N. Hợp lực của hai lực trên có độ lớn là",
    "options": [
      {
        "key": "A",
        "text": "25 N."
      },
      {
        "key": "B",
        "text": "15 N."
      },
      {
        "key": "C",
        "text": "20 N."
      },
      {
        "key": "D",
        "text": "30 N."
      }
    ],
    "correctKey": "B",
    "explanation": "F₁ = 10 N, F₂ = 5 N, cùng chiều => F = 10 + 5 = 15 N."
  },
  {
    "id": "ly-de-14-p44-3",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.44) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Trong một tai nạn giao thông, một ôtô tải va chạm vào một ôtô con đang chạy ngược chiều. Ôtô nào chịu lực lớn hơn? Ô tô nào nhận được gia tốc lớn hơn?",
    "options": [
      {
        "key": "A",
        "text": "Hai ôtô chịu lực như nhau, ô tô con thu được gia tốc lớn hơn."
      },
      {
        "key": "B",
        "text": "Hai ôtô chịu lực như nhau, ô tô con thu được gia tốc nhỏ hơn."
      },
      {
        "key": "C",
        "text": "Ôtô con chịu lực lớn hơn, hai ô tô có cùng gia tốc."
      },
      {
        "key": "D",
        "text": "Ôtô con chịu lực nhỏ hơn, hai ô tô có cùng gia tốc."
      }
    ],
    "correctKey": "A",
    "explanation": "Lực tương tác bằng nhau theo định luật III Newton; ô tô con nhẹ hơn nên gia tốc lớn hơn."
  },
  {
    "id": "ly-de-14-p44-4",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.44) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Độ lớn gia tốc của một vật có khối lượng xác định có mối quan hệ thế nào với độ lớn của hợp lực gây ra gia tốc cho vật?",
    "options": [
      {
        "key": "A",
        "text": "Tỉ lệ thuận với độ lớn của hợp lực gây ra gia tốc cho vật."
      },
      {
        "key": "B",
        "text": "Tăng khi độ lớn lực tăng"
      },
      {
        "key": "C",
        "text": "Tỉ lệ nghịch với độ lớn của hợp lực gây ra gia tốc cho vật."
      },
      {
        "key": "D",
        "text": "Không thay đổi dù độ lớn của lực thay đổi."
      }
    ],
    "correctKey": "A",
    "explanation": "Định luật II Newton: a tỉ lệ thuận với F."
  },
  {
    "id": "ly-de-14-p44-5",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.44) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Công thức tính trọng lượng của vật?",
    "options": [
      {
        "key": "A",
        "text": "P = m.g."
      },
      {
        "key": "B",
        "text": "P→ = m.g."
      },
      {
        "key": "C",
        "text": "P = m.g→"
      },
      {
        "key": "D",
        "text": "P = m/g."
      }
    ],
    "correctKey": "A",
    "explanation": "Trọng lượng P = m.g."
  },
  {
    "id": "ly-de-14-p44-6",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.44) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Đồ thị vận tốc - thời gian nào sau đây mô tả chuyển động có độ lớn gia tốc lớn nhất?",
    "options": [
      {
        "key": "A",
        "text": "(II)"
      },
      {
        "key": "B",
        "text": "(IV)"
      },
      {
        "key": "C",
        "text": "(III)"
      },
      {
        "key": "D",
        "text": "(I)"
      }
    ],
    "correctKey": "B",
    "explanation": "Độ dốc đường (IV) lớn nhất nên độ lớn gia tốc lớn nhất.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 560 135\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <g transform=\"translate(8,6)\">\n          <rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"112\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"22\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"52\" x2=\"104\" y2=\"52\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n          <text x=\"10\" y=\"22\" font-size=\"11\" font-weight=\"700\">v</text><text x=\"108\" y=\"84\" font-size=\"11\" font-weight=\"700\">t</text>\n          <text x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\">(I)</text>\n        </g>\n        <g transform=\"translate(146,6)\">\n          <rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"112\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"22\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"56\" x2=\"102\" y2=\"34\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n          <text x=\"10\" y=\"22\" font-size=\"11\" font-weight=\"700\">v</text><text x=\"108\" y=\"84\" font-size=\"11\" font-weight=\"700\">t</text>\n          <text x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\">(II)</text>\n        </g>\n        <g transform=\"translate(284,6)\">\n          <rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"112\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"22\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"56\" x2=\"102\" y2=\"44\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n          <text x=\"10\" y=\"22\" font-size=\"11\" font-weight=\"700\">v</text><text x=\"108\" y=\"84\" font-size=\"11\" font-weight=\"700\">t</text>\n          <text x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\">(III)</text>\n        </g>\n        <g transform=\"translate(422,6)\">\n          <rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"112\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"22\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"32\" x2=\"52\" y2=\"82\" stroke=\"#dc2626\" stroke-width=\"2.4\"/>\n          <text x=\"10\" y=\"22\" font-size=\"11\" font-weight=\"700\">v</text><text x=\"108\" y=\"84\" font-size=\"11\" font-weight=\"700\">t</text>\n          <text x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\">(IV)</text>\n        </g>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-14-p44-7",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.44) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Câu nào sau đây sai khi nói về lực căng dây?",
    "options": [
      {
        "key": "A",
        "text": "Lực căng có thể là lực kéo hoặc lực nén."
      },
      {
        "key": "B",
        "text": "Lực căng dây có điểm đặt là điểm mà đầu dây tiếp xúc với vật."
      },
      {
        "key": "C",
        "text": "Lực căng có phương trùng với chính sợi dây, chiều hướng từ hai đầu vào phần giữa của dây."
      },
      {
        "key": "D",
        "text": "Lực căng dây có bản chất là lực đàn hồi."
      }
    ],
    "correctKey": "A",
    "explanation": "Lực căng dây luôn là lực kéo, không phải lực nén."
  },
  {
    "id": "ly-de-14-p44-8",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.44) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM (7 điểm)",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Một vật có thể tích V khi chìm trong chất lỏng, khối lượng riêng chất lỏng là ρ. Biểu thức lực đẩy Archimedes tác dụng lên vật là:",
    "options": [
      {
        "key": "A",
        "text": "F_A = hgV"
      },
      {
        "key": "B",
        "text": "F_A = ρhV"
      },
      {
        "key": "C",
        "text": "F_A = ρgh"
      },
      {
        "key": "D",
        "text": "F_A = ρgV"
      }
    ],
    "correctKey": "D",
    "explanation": "F_A = ρgV."
  },
  {
    "id": "ly-de-14-p45-1",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.45) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Hợp của hai lực F₁→ và F₂→ (F₂ > F₁) cùng giá, ngược chiều đồng thời tác dụng vào vật có",
    "options": [
      {
        "key": "A",
        "text": "cùng giá, ngược chiều với F₁→"
      },
      {
        "key": "B",
        "text": "cùng giá, ngược chiều với F₁→ và F₂→"
      },
      {
        "key": "C",
        "text": "cùng giá, cùng chiều với F₁→ và F₂→"
      },
      {
        "key": "D",
        "text": "cùng giá, cùng chiều với F₁→"
      }
    ],
    "correctKey": "A",
    "explanation": "F₂ > F₁ nên hợp lực cùng chiều với F₂→, tức ngược chiều với F₁→."
  },
  {
    "id": "ly-de-14-p45-2",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.45) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Đại lượng đặc trưng cho độ nhanh hay chậm của chuyển động, được đo bằng thương số giữa quãng đường đi được và thời gian thực hiện quãng đường đó là",
    "options": [
      {
        "key": "A",
        "text": "Thời gian"
      },
      {
        "key": "B",
        "text": "Quãng đường"
      },
      {
        "key": "C",
        "text": "Tốc độ"
      },
      {
        "key": "D",
        "text": "Vận tốc"
      }
    ],
    "correctKey": "C",
    "explanation": "Tốc độ v = s / t."
  },
  {
    "id": "ly-de-14-p45-3",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.45) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Công thức tính quãng đường đi được của chuyển động thẳng nhanh dần đều là:",
    "options": [
      {
        "key": "A",
        "text": "s = x₀ + v₀t + 1/2.at² (a và v₀ trái dấu)."
      },
      {
        "key": "B",
        "text": "s = v₀t + 1/2.at² (a và v₀ cùng dấu)."
      },
      {
        "key": "C",
        "text": "s = v₀t + 1/2.at² (a và v₀ trái dấu)."
      },
      {
        "key": "D",
        "text": "s = x₀ + v₀t + 1/2.at² (a và v₀ cùng dấu)."
      }
    ],
    "correctKey": "B",
    "explanation": "Chuyển động thẳng nhanh dần đều: s = v₀t + 1/2.at² với a và v₀ cùng dấu."
  },
  {
    "id": "ly-de-14-p45-4",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.45) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Điều nào sau đây đúng khi nói về áp suất do chất lỏng gây ra.",
    "options": [
      {
        "key": "A",
        "text": "Áp suất gây ra do trọng lượng của chất lỏng tác dụng lên một điểm tỉ lệ nghịch với độ sâu."
      },
      {
        "key": "B",
        "text": "Chất lỏng gây áp suất theo mọi phương."
      },
      {
        "key": "C",
        "text": "Nếu cùng độ sâu thì áp suất như nhau trong mọi chất lỏng khác nhau."
      },
      {
        "key": "D",
        "text": "Áp suất tác dụng lên thành bình không phụ thuộc diện tích bị ép."
      }
    ],
    "correctKey": "B",
    "explanation": "Chất lỏng gây áp suất theo mọi phương."
  },
  {
    "id": "ly-de-14-p45-5",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.45) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Độ lớn của hợp lực hai lực đồng quy hợp với nhau góc α là:",
    "options": [
      {
        "key": "A",
        "text": "F² = F₁² + F₂² + 2F₁F₂.cosα."
      },
      {
        "key": "B",
        "text": "F = F₁ + F₂ + 2F₁F₂.cosα."
      },
      {
        "key": "C",
        "text": "F² = F₁² + F₂² - 2F₁F₂.cosα."
      },
      {
        "key": "D",
        "text": "F² = F₁² + F₂² - 2F₁F₂."
      }
    ],
    "correctKey": "A",
    "explanation": "F² = F₁² + F₂² + 2F₁F₂.cosα."
  },
  {
    "id": "ly-de-14-p45-6",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.45) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Biểu thức gia tốc của một vật chuyển động thẳng có dạng tổng quát là",
    "options": [
      {
        "key": "A",
        "text": "a = Δv / Δt"
      },
      {
        "key": "B",
        "text": "a→ = Δv→ / Δt."
      },
      {
        "key": "C",
        "text": "a→ = Δv / Δt→."
      },
      {
        "key": "D",
        "text": "a = Δv→ / Δt→."
      }
    ],
    "correctKey": "B",
    "explanation": "a→ = Δv→ / Δt."
  },
  {
    "id": "ly-de-14-p45-7",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.45) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Công thức tính áp suất do chất lỏng gây ra tại đáy bình là? Biết chiều cao cột chất lỏng chứa trong bình là h.",
    "options": [
      {
        "key": "A",
        "text": "p = ρg / h"
      },
      {
        "key": "B",
        "text": "p = h / (ρg)"
      },
      {
        "key": "C",
        "text": "p = ρ.g.V."
      },
      {
        "key": "D",
        "text": "p = ρ.g.h."
      }
    ],
    "correctKey": "D",
    "explanation": "p = ρ.g.h."
  },
  {
    "id": "ly-de-14-p45-8",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.45) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Theo định luật I Niu-tơn thì",
    "options": [
      {
        "key": "A",
        "text": "với mỗi lực tác dụng luôn có một phản lực trực đối với nó."
      },
      {
        "key": "B",
        "text": "một vật không thể chuyển động được nếu hợp lực tác dụng lên nó bằng 0."
      },
      {
        "key": "C",
        "text": "mọi vật đang chuyển động đều có xu hướng dừng lại do quán tính."
      },
      {
        "key": "D",
        "text": "một vật sẽ giữ nguyên trạng thái đứng yên hoặc chuyển động thẳng đều nếu vật có hợp lực tác dụng lên nó bằng không"
      }
    ],
    "correctKey": "D",
    "explanation": "Định luật I Newton."
  },
  {
    "id": "ly-de-14-p45-9",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.45) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Lực ma sát trượt không phụ thuộc yếu tố nào?",
    "options": [
      {
        "key": "A",
        "text": "Các điều kiện về bề mặt tiếp xúc."
      },
      {
        "key": "B",
        "text": "Áp lực lên mặt tiếp xúc."
      },
      {
        "key": "C",
        "text": "Vật liệu làm mặt tiếp xúc."
      },
      {
        "key": "D",
        "text": "Diện tích tiếp xúc và ngoại lực tác dụng vào vật."
      }
    ],
    "correctKey": "D",
    "explanation": "Không phụ thuộc diện tích tiếp xúc và ngoại lực."
  },
  {
    "id": "ly-de-14-p45-10",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.45) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Một vật có khối lượng m, chịu tác dụng của vectơ lực F→ thu được gia tốc a→. Biểu thức của định luật II Niutơn là",
    "options": [
      {
        "key": "A",
        "text": "a→ = F→ / m."
      },
      {
        "key": "B",
        "text": "a = F→ / m."
      },
      {
        "key": "C",
        "text": "a = F / m."
      },
      {
        "key": "D",
        "text": "m = F→ / a."
      }
    ],
    "correctKey": "A",
    "explanation": "a→ = F→ / m."
  },
  {
    "id": "ly-de-14-p46-1",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.46) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Đồ thị mô tả độ dịch chuyển theo thời gian của một vật ở hình bên thể hiện điều gì ?",
    "options": [
      {
        "key": "A",
        "text": "Độ dốc đồ thị bằng không, vật đứng yên"
      },
      {
        "key": "B",
        "text": "Độ dốc đồ thị không đổi, vận tốc không đổi"
      },
      {
        "key": "C",
        "text": "Độ dốc đồ thị dương , vận tốc dương"
      },
      {
        "key": "D",
        "text": "Độ dốc đồ thị âm, vận tốc âm"
      }
    ],
    "correctKey": "A",
    "explanation": "Độ dốc bằng 0 nên vật đứng yên.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 260 140\" class=\"w-full max-w-[240px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"40\" y1=\"115\" x2=\"235\" y2=\"115\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"238,115 230,111 230,119\" fill=\"#0f172a\"/>\n        <line x1=\"40\" y1=\"115\" x2=\"40\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"40,14 36,22 44,22\" fill=\"#0f172a\"/>\n        <text x=\"230\" y=\"131\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">t</text>\n        <text x=\"24\" y=\"24\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">d</text>\n        <text x=\"27\" y=\"124\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">O</text>\n        <line x1=\"40\" y1=\"55\" x2=\"215\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-14-p46-2",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.46) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • A. PHẦN TRẮC NGHIỆM",
    "partShort": "Đề 14 • TN",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Một xe máy đang chạy với tốc độ 64,8 km/h bỗng người lái xe thấy có một cái hố trước mặt cách xe 36m. Người ấy phanh gấp và xe đến ngay trước miệng hố thì dừng lại. Gia tốc của xe máy là",
    "options": [
      {
        "key": "A",
        "text": "-2,25m/s²."
      },
      {
        "key": "B",
        "text": "4,5m/s²."
      },
      {
        "key": "C",
        "text": "2,25m/s²."
      },
      {
        "key": "D",
        "text": "-4,5m/s²"
      }
    ],
    "correctKey": "D",
    "explanation": "v₀ = 18 m/s => a = -18² / (2×36) = -4,5 m/s²."
  },
  {
    "id": "ly-de-14-p46-3",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.46) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • B. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 14 • TL",
    "type": "short",
    "numberLabel": "Bài 1",
    "question": "Một khối lập phương có cạnh 0,4m nổi trên mặt nước như hình bên, phần chìm dưới nước cao 0,3m. Khối lượng riêng của nước là 1000kg/m³. Tính lực đẩy Archimedes của nước tác dụng lên khối lập phương. Lấy g = 9,8m/s².",
    "acceptedAnswers": [
      "470,4",
      "470.4",
      "470,4 N",
      "470.4 N"
    ],
    "displayAnswer": "470,4 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "V_chìm = 0,4×0,4×0,3 = 0,048 m³ => F_A = 1000×9,8×0,048 = 470,4 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 165\" class=\"w-full max-w-[280px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <rect x=\"20\" y=\"75\" width=\"240\" height=\"75\" fill=\"#bae6fd\" opacity=\"0.65\"/>\n      <line x1=\"20\" y1=\"75\" x2=\"260\" y2=\"75\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n      <rect x=\"100\" y=\"48\" width=\"80\" height=\"80\" fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2.5\"/>\n      <text x=\"140\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\">0,1m</text>\n      <text x=\"140\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\">Chìm 0,3m</text>\n      <text x=\"205\" y=\"90\" font-size=\"10.5\" font-weight=\"700\">Cạnh 0,4m</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-14-p46-4",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.46) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • B. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 14 • TL",
    "type": "short",
    "numberLabel": "Bài 2a",
    "question": "Một chiếc thuyền máy đang được lái về phía tây dọc theo một con sông. Lực đẩy gây ra bởi động cơ là 500 N có hướng tây. Lực ma sát giữa thuyền và mặt nước là 150 N, lực cản của không khí lên thuyền là 50 N hướng về phía đông (Hình bên).\na) Biểu diễn các lực tác dụng lên thuyền theo phương ngang.",
    "acceptedAnswers": [
      "F_đẩy = 500 N hướng Tây; F_ms = 150 N và F_c = 50 N hướng Đông",
      "F⃗_đẩy = 500 N (hướng Tây); F⃗_ms = 150 N và F⃗_c = 50 N (hướng Đông)"
    ],
    "displayAnswer": "F⃗_đẩy = 500 N (hướng Tây); F⃗_ms = 150 N và F⃗_c = 50 N (hướng Đông)",
    "placeholder": "Nhập đáp án...",
    "explanation": "Lực đẩy hướng Tây (500 N), hai lực cản hướng Đông (150 N và 50 N).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 260 120\" class=\"w-full max-w-[270px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <path d=\"M90,70 L185,70 L200,85 L185,100 L90,100 L60,85 Z\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"2\"/>\n      <line x1=\"120\" y1=\"55\" x2=\"55\" y2=\"55\" stroke=\"#dc2626\" stroke-width=\"2.8\"/>\n      <polygon points=\"48,55 58,50 58,60\" fill=\"#dc2626\"/>\n      <text x=\"88\" y=\"45\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#dc2626\">Hướng Tây (trái)</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-14-p46-5",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.46) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • B. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 14 • TL",
    "type": "short",
    "numberLabel": "Bài 2b",
    "question": "Một chiếc thuyền máy đang được lái về phía tây dọc theo một con sông. Lực đẩy gây ra bởi động cơ là 500 N có hướng tây. Lực ma sát giữa thuyền và mặt nước là 150 N, lực cản của không khí lên thuyền là 50 N hướng về phía đông (Hình bên).\nb) Xác định độ lớn lực tổng hợp tác dụng lên thuyền máy theo phương ngang (đơn vị N).",
    "acceptedAnswers": [
      "300",
      "300 N"
    ],
    "displayAnswer": "300 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "F = 500 - 150 - 50 = 300 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 260 120\" class=\"w-full max-w-[270px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <path d=\"M90,70 L185,70 L200,85 L185,100 L90,100 L60,85 Z\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"2\"/>\n      <line x1=\"120\" y1=\"55\" x2=\"55\" y2=\"55\" stroke=\"#dc2626\" stroke-width=\"2.8\"/>\n      <polygon points=\"48,55 58,50 58,60\" fill=\"#dc2626\"/>\n      <text x=\"88\" y=\"45\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#dc2626\">Hướng Tây (trái)</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-14-p46-6",
    "testGroup": "de-14",
    "part": "Đề 14 (Tr.46) • THPT Lê Hồng Phong Đắk Lắk (2023–2024) • Mã 072 • B. PHẦN TỰ LUẬN (3 điểm)",
    "partShort": "Đề 14 • TL",
    "type": "short",
    "numberLabel": "Bài 3",
    "question": "Trên đường khô ráo, một người đang lái xe với tốc độ v thì nhìn thấy đèn xanh ở xa còn 3 giây nên quyết định hãm phanh để xe chuyển động chậm dần đều. Biết sau khi hết đèn xanh, đèn vàng sẽ hiện trong 2 giây rồi đến đèn đỏ. Khi đèn vừa chuyển sang màu đỏ thì xe dừng. Khi đường trơn trượt, để đảm bảo an toàn, người lái xe hãm phanh sao cho độ lớn của tổng hợp lực khi này bằng 5/8 lần so với khi đường khô ráo. Biết thời gian của đèn vàng sáng là không đổi. Hỏi người lái xe phải bắt đầu hãm phanh kể từ khi nhìn thấy đèn xanh còn lại bao nhiêu giây, ứng với tốc độ lúc bắt đầu hãm phanh cũng là v, để vừa dừng lại khi bắt đầu có tín hiệu đèn đỏ?",
    "acceptedAnswers": [
      "6",
      "6 s",
      "6 giây"
    ],
    "displayAnswer": "6 giây",
    "placeholder": "Nhập đáp án...",
    "explanation": "t₁ = 3 + 2 = 5 s; |a₂| = (5/8)|a₁| => t₂ = (8/5)t₁ = 8 s => t_xanh = 8 - 2 = 6 giây."
  },
  {
    "id": "ly-de-15-p47-1",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.47) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 1: TRẮC NGHIỆM (3 điểm)",
    "partShort": "Đề 15 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Cặp \"lực và phản lực\" trong định luật III Niutơn:",
    "options": [
      {
        "key": "A",
        "text": "Không cần phải bằng nhau về độ lớn."
      },
      {
        "key": "B",
        "text": "Phải bằng nhau về độ lớn nhưng không cần phải cùng giá."
      },
      {
        "key": "C",
        "text": "Tác dụng vào hai vật khác nhau."
      },
      {
        "key": "D",
        "text": "Tác dụng vào cùng một vật."
      }
    ],
    "correctKey": "C",
    "explanation": "Lực và phản lực đặt vào hai vật khác nhau."
  },
  {
    "id": "ly-de-15-p47-2",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.47) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 1: TRẮC NGHIỆM (3 điểm)",
    "partShort": "Đề 15 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Hai quả cầu được làm bằng đồng có thể tích bằng nhau, một quả đặc và một quả bị rỗng ở giữa (không có khe hở vào phần rỗng), chúng cùng được nhúng chìm trong dầu. Quả nào chịu lực đẩy Acsimet lớn hơn?",
    "options": [
      {
        "key": "A",
        "text": "Quả cầu rỗng"
      },
      {
        "key": "B",
        "text": "Quả cầu đặc"
      },
      {
        "key": "C",
        "text": "Lực đẩy Acsimet tác dụng lên hai quả cầu như nhau"
      },
      {
        "key": "D",
        "text": "Không so sánh được"
      }
    ],
    "correctKey": "C",
    "explanation": "Cùng thể tích chiếm chỗ và cùng nhúng trong dầu nên F_A = ρ.g.V như nhau."
  },
  {
    "id": "ly-de-15-p47-3",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.47) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 1: TRẮC NGHIỆM (3 điểm)",
    "partShort": "Đề 15 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Một xe máy đang đứng yên, sau đó khởi động và bắt đầu tăng tốc. Nếu chọn chiều dương là chiều chuyển động của xe, nhận xét nào sau đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "a < 0, v > 0."
      },
      {
        "key": "B",
        "text": "a > 0, v > 0."
      },
      {
        "key": "C",
        "text": "a > 0, v < 0."
      },
      {
        "key": "D",
        "text": "a < 0, v < 0."
      }
    ],
    "correctKey": "B",
    "explanation": "v > 0 và tăng tốc nên a > 0."
  },
  {
    "id": "ly-de-15-p47-4",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.47) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 1: TRẮC NGHIỆM (3 điểm)",
    "partShort": "Đề 15 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Trong chuyển động thẳng chậm dần đều thì hợp lực tác dụng vào vật",
    "options": [
      {
        "key": "A",
        "text": "ngược chiều chuyển động và có độ lớn không đổi và khác không."
      },
      {
        "key": "B",
        "text": "cùng chiều chuyển động và có độ lớn giảm dần."
      },
      {
        "key": "C",
        "text": "ngược chiều chuyển động và có độ lớn giảm dần."
      },
      {
        "key": "D",
        "text": "cùng chiều chuyển động và có độ lớn không đổi và khác không."
      }
    ],
    "correctKey": "A",
    "explanation": "Gia tốc không đổi và ngược chiều chuyển động => hợp lực F = ma ngược chiều chuyển động và có độ lớn không đổi, khác 0."
  },
  {
    "id": "ly-de-15-p47-5",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.47) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 1: TRẮC NGHIỆM (3 điểm)",
    "partShort": "Đề 15 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Vì sao khi bôi dầu mỡ lại làm giảm ma sát?",
    "options": [
      {
        "key": "A",
        "text": "Dầu mỡ có tác dụng giảm áp lực giữa các chi tiết chuyển động"
      },
      {
        "key": "B",
        "text": "Dầu mỡ có tác dụng tăng hệ số ma sát giữa các chi tiết chuyển động"
      },
      {
        "key": "C",
        "text": "Dầu mỡ có tác dụng giảm hệ số ma sát giữa các chi tiết chuyển động"
      },
      {
        "key": "D",
        "text": "Dầu mỡ có tác dụng tăng áp lực giữa các chi tiết chuyển động"
      }
    ],
    "correctKey": "C",
    "explanation": "Dầu mỡ làm giảm hệ số ma sát giữa hai bề mặt."
  },
  {
    "id": "ly-de-15-p48-1",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.48) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 1: TRẮC NGHIỆM (3 điểm)",
    "partShort": "Đề 15 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Một hòn sỏi khối lượng m, được ném ngang từ độ cao h với vận tốc ban đầu v₀. Thời gian rơi được tính theo công thức:",
    "options": [
      {
        "key": "A",
        "text": "t = √(2h / g)."
      },
      {
        "key": "B",
        "text": "t = √(g / 2h)."
      },
      {
        "key": "C",
        "text": "t = √(2g / h)."
      },
      {
        "key": "D",
        "text": "t = √(h / 2g)"
      }
    ],
    "correctKey": "A",
    "explanation": "t = √(2h / g)."
  },
  {
    "id": "ly-de-15-p48-2",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.48) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 1: TRẮC NGHIỆM (3 điểm)",
    "partShort": "Đề 15 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Một vật đang chuyển động với vận tốc v→. Nếu bỗng nhiên các lực tác dụng lên nó mất đi thì vật",
    "options": [
      {
        "key": "A",
        "text": "chuyển động chậm dần rồi dừng lại."
      },
      {
        "key": "B",
        "text": "đổi hướng chuyển động."
      },
      {
        "key": "C",
        "text": "chuyển ngay sang trạng thái chuyển động thẳng đều."
      },
      {
        "key": "D",
        "text": "dừng lại ngay."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định luật I Newton, vật tiếp tục chuyển động thẳng đều."
  },
  {
    "id": "ly-de-15-p48-3",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.48) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 1: TRẮC NGHIỆM (3 điểm)",
    "partShort": "Đề 15 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Moment lực đối với một trục quay là đại lượng đặc trưng cho tác dụng",
    "options": [
      {
        "key": "A",
        "text": "vừa làm vật quay vừa chuyển động tịnh tiến."
      },
      {
        "key": "B",
        "text": "làm vật chuyển động tịnh tiến."
      },
      {
        "key": "C",
        "text": "làm vật cân bằng."
      },
      {
        "key": "D",
        "text": "làm vật quay"
      }
    ],
    "correctKey": "D",
    "explanation": "Moment lực đặc trưng cho tác dụng làm quay vật quanh trục."
  },
  {
    "id": "ly-de-15-p48-4",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.48) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 1: TRẮC NGHIỆM (3 điểm)",
    "partShort": "Đề 15 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Khi nói về một vật chịu tác dụng của lực, phát biểu nào sau đây đúng?",
    "options": [
      {
        "key": "A",
        "text": "Gia tốc của vật luôn cùng chiều với chiều của lực tác dụng."
      },
      {
        "key": "B",
        "text": "Khi có tác dụng lực lên vật, vận tốc của vật tăng."
      },
      {
        "key": "C",
        "text": "Khi không có lực tác dụng, vật không thể chuyển động."
      },
      {
        "key": "D",
        "text": "Khi ngừng tác dụng lực lên vật, vật này sẽ dừng lại."
      }
    ],
    "correctKey": "A",
    "explanation": "a→ = F→ / m nên gia tốc luôn cùng chiều hợp lực tác dụng."
  },
  {
    "id": "ly-de-15-p48-5",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.48) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 1: TRẮC NGHIỆM (3 điểm)",
    "partShort": "Đề 15 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Hai lực cân bằng",
    "options": [
      {
        "key": "A",
        "text": "bằng nhau về độ lớn nhưng không nhất thiết phải cùng giá."
      },
      {
        "key": "B",
        "text": "không bằng nhau về độ lớn."
      },
      {
        "key": "C",
        "text": "có cùng độ lớn, cùng giá, ngược chiều, tác dụng vào cùng một vật."
      },
      {
        "key": "D",
        "text": "tác dụng vào hai vật khác nhau."
      }
    ],
    "correctKey": "C",
    "explanation": "Hai lực cân bằng cùng tác dụng vào một vật, cùng giá, ngược chiều và bằng nhau về độ lớn."
  },
  {
    "id": "ly-de-15-p48-6",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.48) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 1: TRẮC NGHIỆM (3 điểm)",
    "partShort": "Đề 15 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Phát biểu nào sau đây đúng khi nói về mối quan hệ của hợp lực F→, của hai lực F₁→ và F₂→",
    "options": [
      {
        "key": "A",
        "text": "F không bao giờ nhỏ hơn F₁ hoặc F₂."
      },
      {
        "key": "B",
        "text": "F luôn luôn lớn hơn F₁ và F₂."
      },
      {
        "key": "C",
        "text": "F không bao giờ bằng F₁ hoặc F₂."
      },
      {
        "key": "D",
        "text": "ta luôn có hệ thức |F₁ - F₂| ≤ F ≤ F₁ + F₂."
      }
    ],
    "correctKey": "D",
    "explanation": "|F₁ - F₂| ≤ F ≤ F₁ + F₂."
  },
  {
    "id": "ly-de-15-p48-7",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.48) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 1: TRẮC NGHIỆM (3 điểm)",
    "partShort": "Đề 15 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Khi vật treo trên sợi dây nhẹ cân bằng thì trọng lực tác dụng lên vật",
    "options": [
      {
        "key": "A",
        "text": "bằng không."
      },
      {
        "key": "B",
        "text": "cân bằng với lực căng dây."
      },
      {
        "key": "C",
        "text": "hợp với lực căng dây một góc 90°."
      },
      {
        "key": "D",
        "text": "cùng hướng với lực căng dây."
      }
    ],
    "correctKey": "B",
    "explanation": "Trọng lực cân bằng với lực căng dây."
  },
  {
    "id": "ly-de-15-p49-1",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.49) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 2: TỰ LUẬN (7 điểm)",
    "partShort": "Đề 15 • TL",
    "type": "short",
    "numberLabel": "Câu 1a",
    "question": "Một ôtô đang chạy với vận tốc 10 m/s trên một đoạn đường thẳng thì người lái xe tăng ga cho ôtô chạy nhanh dần đều. Chọn chiều dương là chiều chuyển động. Sau 20s, ôtô đạt vận tốc 14 m/s.\na. Tính gia tốc của ôtô (đơn vị m/s²)?",
    "acceptedAnswers": [
      "0,2",
      "0.2",
      "0,2 m/s²",
      "0.2 m/s²"
    ],
    "displayAnswer": "0,2 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "a = (14 - 10) / 20 = 0,2 m/s²."
  },
  {
    "id": "ly-de-15-p49-2",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.49) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 2: TỰ LUẬN (7 điểm)",
    "partShort": "Đề 15 • TL",
    "type": "short",
    "numberLabel": "Câu 1b",
    "question": "Tiếp Câu 1 (v₀ = 10 m/s, a = 0,2 m/s²):\nb. Tính vận tốc của ôtô sau 40s kể từ khi tăng ga (đơn vị m/s)?",
    "acceptedAnswers": [
      "18",
      "18 m/s"
    ],
    "displayAnswer": "18 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "v = 10 + 0,2 × 40 = 18 m/s."
  },
  {
    "id": "ly-de-15-p49-3",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.49) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 2: TỰ LUẬN (7 điểm)",
    "partShort": "Đề 15 • TL",
    "type": "short",
    "numberLabel": "Câu 1c",
    "question": "Tiếp Câu 1 (v₀ = 10 m/s, a = 0,2 m/s²):\nc. Tính quãng đường ôtô đi được sau 50s kể từ khi tăng ga (đơn vị m)?",
    "acceptedAnswers": [
      "750",
      "750 m"
    ],
    "displayAnswer": "750 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "s = 10×50 + 0,5×0,2×50² = 750 m."
  },
  {
    "id": "ly-de-15-p49-4",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.49) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 2: TỰ LUẬN (7 điểm)",
    "partShort": "Đề 15 • TL",
    "type": "short",
    "numberLabel": "Câu 2a (OA)",
    "question": "Một chất điểm chuyển động với đồ thị vận tốc theo thời gian dạng hình thang OABC: O(0;0) -> A(20s; 30m/s) -> B(60s; 30m/s) -> C(80s; 0).\na. Xác định gia tốc của chất điểm trong giai đoạn OA (0 đến 20s, đơn vị m/s²)?",
    "acceptedAnswers": [
      "1,5",
      "1.5",
      "1,5 m/s²",
      "1.5 m/s²",
      "1,5 m/s² (nhanh dần đều)",
      "1.5 m/s² (nhanh dần đều)"
    ],
    "displayAnswer": "1,5 m/s² (nhanh dần đều)",
    "placeholder": "Nhập đáp án...",
    "explanation": "a₁ = (30 - 0)/(20 - 0) = 1,5 m/s² (chuyển động thẳng nhanh dần đều).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"110.6\" y1=\"22\" x2=\"110.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"235.8\" y1=\"22\" x2=\"235.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"298.4\" y1=\"22\" x2=\"298.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"45.4\" x2=\"314\" y2=\"45.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t(s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v(m/s)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"110.6\" y1=\"183.0\" x2=\"110.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"110.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"235.8\" y1=\"183.0\" x2=\"235.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"235.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">60</text><line x1=\"298.4\" y1=\"183.0\" x2=\"298.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"298.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">80</text><line x1=\"45.0\" y1=\"45.4\" x2=\"51.0\" y2=\"45.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"48.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"110.6\" y1=\"45.4\" x2=\"110.6\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"110.6\" y1=\"45.4\" x2=\"48.0\" y2=\"45.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"235.8\" y1=\"45.4\" x2=\"235.8\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"235.8\" y1=\"45.4\" x2=\"48.0\" y2=\"45.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 110.6,45.4 235.8,45.4 298.4,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"110.6\" cy=\"45.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"235.8\" cy=\"45.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"298.4\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"106.6\" y=\"38.4\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"237.8\" y=\"38.4\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"302.4\" y=\"180.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg></div>"
  },
  {
    "id": "ly-de-15-p49-5",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.49) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 2: TỰ LUẬN (7 điểm)",
    "partShort": "Đề 15 • TL",
    "type": "short",
    "numberLabel": "Câu 2a (AB)",
    "question": "Tiếp đồ thị v(t) O(0;0) -> A(20;30) -> B(60;30) -> C(80;0):\na. Xác định gia tốc trong giai đoạn AB (20s đến 60s, đơn vị m/s²)?",
    "acceptedAnswers": [
      "0",
      "0 m/s²",
      "0 m/s² (chuyển động thẳng đều)"
    ],
    "displayAnswer": "0 m/s² (chuyển động thẳng đều)",
    "placeholder": "Nhập đáp án...",
    "explanation": "v = 30 m/s không đổi nên a₂ = 0 m/s² (chuyển động thẳng đều).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"110.6\" y1=\"22\" x2=\"110.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"235.8\" y1=\"22\" x2=\"235.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"298.4\" y1=\"22\" x2=\"298.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"45.4\" x2=\"314\" y2=\"45.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t(s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v(m/s)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"110.6\" y1=\"183.0\" x2=\"110.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"110.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"235.8\" y1=\"183.0\" x2=\"235.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"235.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">60</text><line x1=\"298.4\" y1=\"183.0\" x2=\"298.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"298.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">80</text><line x1=\"45.0\" y1=\"45.4\" x2=\"51.0\" y2=\"45.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"48.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"110.6\" y1=\"45.4\" x2=\"110.6\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"110.6\" y1=\"45.4\" x2=\"48.0\" y2=\"45.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"235.8\" y1=\"45.4\" x2=\"235.8\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"235.8\" y1=\"45.4\" x2=\"48.0\" y2=\"45.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 110.6,45.4 235.8,45.4 298.4,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"110.6\" cy=\"45.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"235.8\" cy=\"45.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"298.4\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"106.6\" y=\"38.4\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"237.8\" y=\"38.4\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"302.4\" y=\"180.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg></div>"
  },
  {
    "id": "ly-de-15-p49-6",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.49) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 2: TỰ LUẬN (7 điểm)",
    "partShort": "Đề 15 • TL",
    "type": "short",
    "numberLabel": "Câu 2a (BC)",
    "question": "Tiếp đồ thị v(t) O(0;0) -> A(20;30) -> B(60;30) -> C(80;0):\na. Xác định gia tốc trong giai đoạn BC (60s đến 80s, đơn vị m/s²)?",
    "acceptedAnswers": [
      "-1,5",
      "-1.5",
      "-1,5 m/s²",
      "-1.5 m/s²",
      "-1,5 m/s² (chậm dần đều)",
      "-1.5 m/s² (chậm dần đều)"
    ],
    "displayAnswer": "-1,5 m/s² (chậm dần đều)",
    "placeholder": "Nhập đáp án...",
    "explanation": "a₃ = (0 - 30)/(80 - 60) = -1,5 m/s² (chuyển động thẳng chậm dần đều).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"110.6\" y1=\"22\" x2=\"110.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"235.8\" y1=\"22\" x2=\"235.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"298.4\" y1=\"22\" x2=\"298.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"45.4\" x2=\"314\" y2=\"45.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t(s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v(m/s)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"110.6\" y1=\"183.0\" x2=\"110.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"110.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"235.8\" y1=\"183.0\" x2=\"235.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"235.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">60</text><line x1=\"298.4\" y1=\"183.0\" x2=\"298.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"298.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">80</text><line x1=\"45.0\" y1=\"45.4\" x2=\"51.0\" y2=\"45.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"48.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"110.6\" y1=\"45.4\" x2=\"110.6\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"110.6\" y1=\"45.4\" x2=\"48.0\" y2=\"45.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"235.8\" y1=\"45.4\" x2=\"235.8\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"235.8\" y1=\"45.4\" x2=\"48.0\" y2=\"45.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 110.6,45.4 235.8,45.4 298.4,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"110.6\" cy=\"45.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"235.8\" cy=\"45.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"298.4\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"106.6\" y=\"38.4\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"237.8\" y=\"38.4\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"302.4\" y=\"180.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg></div>"
  },
  {
    "id": "ly-de-15-p49-7",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.49) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 2: TỰ LUẬN (7 điểm)",
    "partShort": "Đề 15 • TL",
    "type": "short",
    "numberLabel": "Câu 2b",
    "question": "Tiếp đồ thị v(t) O(0;0) -> A(20;30) -> B(60;30) -> C(80;0):\nb. Tính tổng quãng đường chất điểm đi được trong cả 3 giai đoạn từ t = 0 đến t = 80s (đơn vị m)?",
    "acceptedAnswers": [
      "1800",
      "1800 m",
      "1800 m (OA: 300m, AB: 1200m, BC: 300m)",
      "1800 m (OA: 300m. AB: 1200m. BC: 300m)"
    ],
    "displayAnswer": "1800 m (OA: 300m, AB: 1200m, BC: 300m)",
    "placeholder": "Nhập đáp án...",
    "explanation": "s = diện tích hình thang OABC = (40 + 80)/2 × 30 = 1800 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"110.6\" y1=\"22\" x2=\"110.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"235.8\" y1=\"22\" x2=\"235.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"298.4\" y1=\"22\" x2=\"298.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"45.4\" x2=\"314\" y2=\"45.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t(s)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v(m/s)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"110.6\" y1=\"183.0\" x2=\"110.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"110.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"235.8\" y1=\"183.0\" x2=\"235.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"235.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">60</text><line x1=\"298.4\" y1=\"183.0\" x2=\"298.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"298.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">80</text><line x1=\"45.0\" y1=\"45.4\" x2=\"51.0\" y2=\"45.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"48.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"110.6\" y1=\"45.4\" x2=\"110.6\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"110.6\" y1=\"45.4\" x2=\"48.0\" y2=\"45.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"235.8\" y1=\"45.4\" x2=\"235.8\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"235.8\" y1=\"45.4\" x2=\"48.0\" y2=\"45.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 110.6,45.4 235.8,45.4 298.4,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"110.6\" cy=\"45.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"235.8\" cy=\"45.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"298.4\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"106.6\" y=\"38.4\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"237.8\" y=\"38.4\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"302.4\" y=\"180.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg></div>"
  },
  {
    "id": "ly-de-15-p49-8",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.49) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 2: TỰ LUẬN (7 điểm)",
    "partShort": "Đề 15 • TL",
    "type": "short",
    "numberLabel": "Câu 3a",
    "question": "Một quả bóng được ném theo phương ngang với vận tốc v₀ = 10 m/s, ở độ cao h = 40 m. Lấy g = 10 m/s², bỏ qua sức cản của không khí.\na. Hỏi tầm bay xa của quả bóng bằng bao nhiêu (đơn vị m, làm tròn 2 chữ số thập phân)?",
    "acceptedAnswers": [
      "28,28",
      "28.28",
      "28,3",
      "28.3",
      "20√2",
      "20√2 m ≈ 28,28 m",
      "20√2 m ≈ 28.28 m"
    ],
    "displayAnswer": "20√2 m ≈ 28,28 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "t = √(2×40/10) = 2√2 s => L = 10×2√2 = 20√2 ≈ 28,28 m."
  },
  {
    "id": "ly-de-15-p49-9",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.49) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 2: TỰ LUẬN (7 điểm)",
    "partShort": "Đề 15 • TL",
    "type": "short",
    "numberLabel": "Câu 3b",
    "question": "Tiếp Câu 3 (v₀ = 10 m/s, h = 40 m, g = 10 m/s²):\nb. Tính tốc độ của quả bóng ngay trước lúc chạm đất (đơn vị m/s)?",
    "acceptedAnswers": [
      "30",
      "30 m/s"
    ],
    "displayAnswer": "30 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "v = √(v₀² + 2gh) = √(100 + 800) = 30 m/s."
  },
  {
    "id": "ly-de-15-p49-10",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.49) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 2: TỰ LUẬN (7 điểm)",
    "partShort": "Đề 15 • TL",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Một xe ô tô khối lượng 700 kg đang chạy với vận tốc 15 m/s thì tài xế cho xe tăng tốc. Sau 25s xe đạt vận tốc 30 m/s. Biết hệ số ma sát giữa bánh xe và mặt đường là 0,2. Lấy g = 10 m/s².\nTìm lực kéo của động cơ trong quá trình ô tô tăng tốc (đơn vị N)?",
    "acceptedAnswers": [
      "1820",
      "1820 N"
    ],
    "displayAnswer": "1820 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "a = (30 - 15)/25 = 0,6 m/s². F_ms = 0,2×700×10 = 1400 N => F_k = 1400 + 700×0,6 = 1820 N."
  },
  {
    "id": "ly-de-15-p49-11",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.49) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 2: TỰ LUẬN (7 điểm)",
    "partShort": "Đề 15 • TL",
    "type": "short",
    "numberLabel": "Câu 5a",
    "question": "Một quả cầu bằng sắt nặng 12 kg và có thể tích 4 dm³ được nhúng chìm trong nước, biết khối lượng riêng của nước 1000 kg/m³. Lấy g = 10 m/s².\na. Tính lực đẩy Acsimét tác dụng lên quả cầu (đơn vị N)?",
    "acceptedAnswers": [
      "40",
      "40 N"
    ],
    "displayAnswer": "40 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "V = 4×10⁻³ m³ => F_A = 1000×10×4×10⁻³ = 40 N."
  },
  {
    "id": "ly-de-15-p49-12",
    "testGroup": "de-15",
    "part": "Đề 15 (Tr.49) • THPT Bình Chiểu TP.HCM (2023–2024) • Mã 104 • PHẦN 2: TỰ LUẬN (7 điểm)",
    "partShort": "Đề 15 • TL",
    "type": "short",
    "numberLabel": "Câu 5b",
    "question": "Tiếp Câu 5 (m = 12 kg => P = 120 N; F_A = 40 N):\nb. Vật chìm xuống đáy, lơ lửng trong nước hay nổi trên mặt nước? (nhập: Chìm / Lơ lửng / Nổi)",
    "acceptedAnswers": [
      "Chìm",
      "Chìm xuống đáy",
      "vật chìm",
      "Chìm xuống đáy (vì P = 120 N > F_A = 40 N)"
    ],
    "displayAnswer": "Chìm xuống đáy (vì P = 120 N > F_A = 40 N)",
    "placeholder": "Nhập đáp án...",
    "explanation": "P = 12×10 = 120 N > F_A = 40 N nên vật chìm xuống đáy."
  },
  {
    "id": "ly-de-16-p50-1",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.50) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (28 Câu – 7.0 điểm)",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Chọn phát biểu đúng. Tầm ném xa của một vật chuyển động ném trong không khí",
    "options": [
      {
        "key": "A",
        "text": "không phụ thuộc vào góc ném chỉ phụ thuộc vào vận tốc ban đầu"
      },
      {
        "key": "B",
        "text": "không phụ thuộc góc ném, không phụ thuộc vận tốc ban đầu"
      },
      {
        "key": "C",
        "text": "phụ thuộc vào góc ném và vận tốc ban đầu"
      },
      {
        "key": "D",
        "text": "phụ thuộc góc ném, không phụ thuộc vào vận tốc ban đầu"
      }
    ],
    "correctKey": "C",
    "explanation": "Tầm xa phụ thuộc cả vận tốc ban đầu và góc ném."
  },
  {
    "id": "ly-de-16-p50-2",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.50) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (28 Câu – 7.0 điểm)",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Xét về hiện tượng vật lí, hiện tượng người ngồi trên xe bị lao về phía trước khi xe đột ngột dừng lại là do",
    "options": [
      {
        "key": "A",
        "text": "trọng lực nhỏ"
      },
      {
        "key": "B",
        "text": "khối lượng xe lớn"
      },
      {
        "key": "C",
        "text": "ma sát nhỏ"
      },
      {
        "key": "D",
        "text": "quán tính"
      }
    ],
    "correctKey": "D",
    "explanation": "Do quán tính."
  },
  {
    "id": "ly-de-16-p50-3",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.50) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (28 Câu – 7.0 điểm)",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Một vật có khối lượng 1kg đặt tại một nơi trên Trái Đất có gia tốc rơi tự do g = 10 m/s². Trọng lượng của vật có độ lớn",
    "options": [
      {
        "key": "A",
        "text": "10 N"
      },
      {
        "key": "B",
        "text": "100 N"
      },
      {
        "key": "C",
        "text": "1000 N"
      },
      {
        "key": "D",
        "text": "10000 N"
      }
    ],
    "correctKey": "A",
    "explanation": "P = 1×10 = 10 N."
  },
  {
    "id": "ly-de-16-p50-4",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.50) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (28 Câu – 7.0 điểm)",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Chọn phát biểu đúng khi nói về trọng lực",
    "options": [
      {
        "key": "A",
        "text": "Trọng lực là lực hấp dẫn của Trái Đất tác dụng lên một vật"
      },
      {
        "key": "B",
        "text": "Trọng lực tác dụng lên mọi vật có độ lớn như nhau"
      },
      {
        "key": "C",
        "text": "Trọng lực có phương tiếp xúc với vật tác dụng"
      },
      {
        "key": "D",
        "text": "Trọng lực có độ lớn bằng khối lượng của vật"
      }
    ],
    "correctKey": "A",
    "explanation": "Trọng lực là lực hấp dẫn của Trái Đất tác dụng lên vật."
  },
  {
    "id": "ly-de-16-p50-5",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.50) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (28 Câu – 7.0 điểm)",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Nếu kí hiệu tốc độ trung bình là v_tb; quãng đường vật đi được là s; thời gian vật đi hết quãng đường s là t thì biểu thức nào sau đây đúng",
    "options": [
      {
        "key": "A",
        "text": "v_tb = s / t"
      },
      {
        "key": "B",
        "text": "v_tb = s - t"
      },
      {
        "key": "C",
        "text": "v_tb = s.t"
      },
      {
        "key": "D",
        "text": "v_tb = t / s"
      }
    ],
    "correctKey": "A",
    "explanation": "v_tb = s / t."
  },
  {
    "id": "ly-de-16-p50-6",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.50) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (28 Câu – 7.0 điểm)",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Bước nào là bước đầu tiên trong phương pháp tìm hiểu thế giới tự nhiên dưới góc độ vật lí",
    "options": [
      {
        "key": "A",
        "text": "Đề xuất vấn đề"
      },
      {
        "key": "B",
        "text": "Quan sát suy luận"
      },
      {
        "key": "C",
        "text": "Hình thành giả thuyết"
      },
      {
        "key": "D",
        "text": "Kiểm tra giả thuyết"
      }
    ],
    "correctKey": "B",
    "explanation": "Bước 1 trong SGK là Quan sát, suy luận."
  },
  {
    "id": "ly-de-16-p50-7",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.50) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (28 Câu – 7.0 điểm)",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Đặc điểm nào sau đây đúng khi nói về lực ma sát trượt. Lực ma sát trượt tác dụng lên vật có hướng",
    "options": [
      {
        "key": "A",
        "text": "cùng hướng chuyển động của vật"
      },
      {
        "key": "B",
        "text": "vuông góc với hướng chuyển động của vật"
      },
      {
        "key": "C",
        "text": "hợp với hướng chuyển động một góc 45°"
      },
      {
        "key": "D",
        "text": "ngược với hướng chuyển động của vật"
      }
    ],
    "correctKey": "D",
    "explanation": "Lực ma sát trượt ngược hướng chuyển động tương đối."
  },
  {
    "id": "ly-de-16-p50-8",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.50) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (28 Câu – 7.0 điểm)",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Xét chuyển động ném ngang của một vật trong không khí và vật rơi tự do ở cùng độ cao. Bỏ qua sức cản của không khí, vật ở gần so với mặt đất. Thời gian chuyển động của vật ném ngang",
    "options": [
      {
        "key": "A",
        "text": "nhỏ hơn thời gian chuyển động rơi tự do"
      },
      {
        "key": "B",
        "text": "lớn hơn thời gian chuyển động rơi tự do"
      },
      {
        "key": "C",
        "text": "bằng hoặc lớn hơn thời gian rơi tự do"
      },
      {
        "key": "D",
        "text": "bằng thời gian chuyển động rơi tự do"
      }
    ],
    "correctKey": "D",
    "explanation": "Cùng độ cao h => cùng thời gian rơi t = √(2h/g)."
  },
  {
    "id": "ly-de-16-p50-9",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.50) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. PHẦN TRẮC NGHIỆM (28 Câu – 7.0 điểm)",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Chọn câu đúng. Gia tốc rơi tự do của một vật rơi trên bề mặt trái đất",
    "options": [
      {
        "key": "A",
        "text": "tùy thuộc vào vị trí của vật trên trái đất"
      },
      {
        "key": "B",
        "text": "có giá trị luôn bằng 9,8 m/s²"
      },
      {
        "key": "C",
        "text": "có giá trị luôn bằng -9,8 m/s²"
      },
      {
        "key": "D",
        "text": "không phụ thuộc vào vị trí của vật trên trái đất"
      }
    ],
    "correctKey": "A",
    "explanation": "g phụ thuộc vị trí địa lí và độ cao."
  },
  {
    "id": "ly-de-16-p51-1",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.51) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Chọn phát biểu đúng. Rơi tự do là sự rơi của một vật",
    "options": [
      {
        "key": "A",
        "text": "chịu tác dụng của trọng lực và lực cản không khí"
      },
      {
        "key": "B",
        "text": "chỉ chịu tác dụng của trọng lực"
      },
      {
        "key": "C",
        "text": "chịu tác dụng của nhiều lực"
      },
      {
        "key": "D",
        "text": "chỉ chịu tác dụng của lực cản không khí"
      }
    ],
    "correctKey": "B",
    "explanation": "Sự rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực. Chọn B."
  },
  {
    "id": "ly-de-16-p51-2",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.51) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Đặc điểm nào sau đây đúng khi nói về hai lực cân bằng. Hai lực cân bằng",
    "options": [
      {
        "key": "A",
        "text": "tác dụng lên 2 vật"
      },
      {
        "key": "B",
        "text": "có cùng độ lớn"
      },
      {
        "key": "C",
        "text": "cùng chiều"
      },
      {
        "key": "D",
        "text": "khác nhau về độ lớn"
      }
    ],
    "correctKey": "B",
    "explanation": "Hai lực cân bằng là hai lực cùng tác dụng lên một vật, cùng giá, ngược chiều và có cùng độ lớn. Chọn B."
  },
  {
    "id": "ly-de-16-p51-3",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.51) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Chọn phát biểu đúng. Theo định luật I Newton, một vật chuyển động thẳng đều là do",
    "options": [
      {
        "key": "A",
        "text": "hợp lực tác dụng lên vật khác không"
      },
      {
        "key": "B",
        "text": "lực ma sát tác dụng lên vật quá nhỏ không cản trở được chuyển động"
      },
      {
        "key": "C",
        "text": "vật chịu tác dụng của trọng lực và lực ma sát"
      },
      {
        "key": "D",
        "text": "không có lực tác dụng hoặc hợp lực tác dụng vào vật bằng không"
      }
    ],
    "correctKey": "D",
    "explanation": "Theo định luật I Newton, nếu một vật không chịu tác dụng của lực nào hoặc chịu tác dụng của các lực có hợp lực bằng 0 thì vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều. Chọn D."
  },
  {
    "id": "ly-de-16-p51-4",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.51) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Trong chuyển động ném ngang của một vật trong không khí ở gần so với mặt đất, bỏ qua sức cản của không khí. Ta có thể phân tích chuyển động ném ngang thành 2 thành phần: theo phương ngang và theo phương thẳng đứng. Phát biểu nào sau đây đúng",
    "options": [
      {
        "key": "A",
        "text": "vận tốc của vật theo phương ngang không thay đổi"
      },
      {
        "key": "B",
        "text": "vận tốc của vật ngay khi vừa chạm đất bằng không"
      },
      {
        "key": "C",
        "text": "vận tốc của vật trong quá trình chuyển động không đổi"
      },
      {
        "key": "D",
        "text": "vận tốc của vật theo phương thẳng đứng không đổi"
      }
    ],
    "correctKey": "A",
    "explanation": "Chuyển động ném ngang gồm hai thành phần: chuyển động thẳng đều theo phương ngang (v_x = v₀ không đổi) và chuyển động rơi tự do theo phương thẳng đứng (v_y = gt tăng dần). Chọn A."
  },
  {
    "id": "ly-de-16-p51-5",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.51) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Một xe máy chuyển động từ hướng Bắc đến hướng Nam thì lực cản của không khí tác dụng lên xe có hướng",
    "options": [
      {
        "key": "A",
        "text": "từ hướng Bắc đến Nam"
      },
      {
        "key": "B",
        "text": "từ hướng Tây đến Đông"
      },
      {
        "key": "C",
        "text": "từ hướng Đông đến Tây"
      },
      {
        "key": "D",
        "text": "từ hướng Nam đến Bắc"
      }
    ],
    "correctKey": "D",
    "explanation": "Lực cản của không khí luôn ngược chiều chuyển động của vật, nên khi xe đi từ Bắc đến Nam thì lực cản có hướng từ Nam đến Bắc. Chọn D."
  },
  {
    "id": "ly-de-16-p51-6",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.51) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Chọn phát biểu đúng. Chuyển động thẳng biến đổi đều là chuyển động thẳng có",
    "options": [
      {
        "key": "A",
        "text": "độ dịch chuyển không đổi"
      },
      {
        "key": "B",
        "text": "vận tốc không đổi"
      },
      {
        "key": "C",
        "text": "quãng đường không đổi"
      },
      {
        "key": "D",
        "text": "gia tốc không đổi"
      }
    ],
    "correctKey": "D",
    "explanation": "Chuyển động thẳng biến đổi đều là chuyển động thẳng có gia tốc không đổi theo thời gian. Chọn D."
  },
  {
    "id": "ly-de-16-p51-7",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.51) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Chọn phát biểu đúng khi nói về gia tốc. Gia tốc là",
    "options": [
      {
        "key": "A",
        "text": "độ thay đổi độ dịch chuyển theo thời gian"
      },
      {
        "key": "B",
        "text": "độ thay đổi quãng đường trong một đơn vị thời gian"
      },
      {
        "key": "C",
        "text": "độ thay đổi thời gian theo độ dịch chuyển"
      },
      {
        "key": "D",
        "text": "độ thay đổi vận tốc trong một đơn vị thời gian"
      }
    ],
    "correctKey": "D",
    "explanation": "Gia tốc a⃗ = Δv⃗/Δt là độ thay đổi vận tốc trong một đơn vị thời gian. Chọn D."
  },
  {
    "id": "ly-de-16-p51-8",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.51) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Trong hệ đo lường quốc tế (SI). Đơn vị nào sau đây là đơn vị cơ bản",
    "options": [
      {
        "key": "A",
        "text": "giây (s)"
      },
      {
        "key": "B",
        "text": "mét/giây (m/s)"
      },
      {
        "key": "C",
        "text": "kilômét/giờ (km/h)"
      },
      {
        "key": "D",
        "text": "Niutơn (N)"
      }
    ],
    "correctKey": "A",
    "explanation": "Trong 7 đơn vị cơ bản của hệ SI (m, kg, s, K, A, mol, cd), giây (s) là đơn vị cơ bản (m/s và N là đơn vị dẫn xuất, km/h không thuộc hệ SI). Chọn A."
  },
  {
    "id": "ly-de-16-p51-9",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.51) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Gọi F_ms là độ lớn của lực ma sát trượt, μ là hệ số ma sát trượt, N là độ lớn lực ép vuông góc với bề mặt tiếp xúc giữa hai vật. Biểu thức nào sau đây đúng",
    "options": [
      {
        "key": "A",
        "text": "F_ms = μ.N"
      },
      {
        "key": "B",
        "text": "N = μ.F_ms"
      },
      {
        "key": "C",
        "text": "F_ms = N - μ"
      },
      {
        "key": "D",
        "text": "μ = N.F_ms"
      }
    ],
    "correctKey": "A",
    "explanation": "Công thức tính độ lớn lực ma sát trượt là F_ms = μ·N. Chọn A."
  },
  {
    "id": "ly-de-16-p51-10",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.51) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Phát biểu nào sau đây đúng khi nói về độ dịch chuyển",
    "options": [
      {
        "key": "A",
        "text": "Độ dịch chuyển chính là quãng đường vật đi được"
      },
      {
        "key": "B",
        "text": "Độ dịch chuyển được đo bằng tốc độ chuyển động"
      },
      {
        "key": "C",
        "text": "Độ dịch chuyển là đại lượng vô hướng"
      },
      {
        "key": "D",
        "text": "Độ dịch chuyển là đại lượng véctơ"
      }
    ],
    "correctKey": "D",
    "explanation": "Độ dịch chuyển là đại lượng vectơ cho biết độ dài và hướng của sự thay đổi vị trí của vật. Chọn D."
  },
  {
    "id": "ly-de-16-p51-11",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.51) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Phát biểu nào sau đây đúng. Độ dịch chuyển và quãng đường vật đi được",
    "options": [
      {
        "key": "A",
        "text": "cùng là đại lượng vô hướng"
      },
      {
        "key": "B",
        "text": "luôn cùng dấu"
      },
      {
        "key": "C",
        "text": "cùng đơn vị"
      },
      {
        "key": "D",
        "text": "cùng là đại lượng vectơ"
      }
    ],
    "correctKey": "C",
    "explanation": "Quãng đường là đại lượng vô hướng không âm, độ dịch chuyển là đại lượng vectơ; cả hai có cùng đơn vị đo là mét (m). Chọn C."
  },
  {
    "id": "ly-de-16-p51-12",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.51) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 21",
    "question": "Cho hai lực cùng phương, cùng chiều, có độ lớn: F₁ = 6N; F₂ = 8N. Hợp lực của hai lực có độ lớn bằng",
    "options": [
      {
        "key": "A",
        "text": "10 N"
      },
      {
        "key": "B",
        "text": "14 N"
      },
      {
        "key": "C",
        "text": "15 N"
      },
      {
        "key": "D",
        "text": "2 N"
      }
    ],
    "correctKey": "B",
    "explanation": "Hai lực cùng phương, cùng chiều nên độ lớn hợp lực F = F₁ + F₂ = 6 + 8 = 14 N. Chọn B."
  },
  {
    "id": "ly-de-16-p52-1",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.52) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 22",
    "question": "Cho lực F có độ lớn bằng 5 N. Phân tích lực F ra thành 2 lực F₁, F₂ theo hai phương vuông góc nhau. Biết F₁ = 3N, lực F₂ có độ lớn bằng",
    "options": [
      {
        "key": "A",
        "text": "2 N"
      },
      {
        "key": "B",
        "text": "8 N"
      },
      {
        "key": "C",
        "text": "4 N"
      },
      {
        "key": "D",
        "text": "3 N"
      }
    ],
    "correctKey": "C",
    "explanation": "Hai lực thành phần vuông góc nhau nên F² = F₁² + F₂² ⇒ F₂ = √(F² - F₁²) = √(5² - 3²) = √16 = 4 N. Chọn C."
  },
  {
    "id": "ly-de-16-p52-2",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.52) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 23",
    "question": "Khi vật có khối lượng 1kg trượt trên mặt phẳng ngang và lực kéo theo phương ngang. Lấy g = 10 m/s² hệ số ma sát trượt giữa vật và mặt phẳng bằng 0,1. Lực ma sát trượt tác dụng lên vật có độ lớn",
    "options": [
      {
        "key": "A",
        "text": "100 N"
      },
      {
        "key": "B",
        "text": "10 N"
      },
      {
        "key": "C",
        "text": "0,1 N"
      },
      {
        "key": "D",
        "text": "1 N"
      }
    ],
    "correctKey": "D",
    "explanation": "Trên mặt phẳng ngang và lực kéo nằm ngang, áp lực N = P = mg = 1·10 = 10 N. Lực ma sát trượt: F_ms = μN = 0,1·10 = 1 N. Chọn D.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 128\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"108\" x2=\"260\" y2=\"108\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <rect x=\"70\" y=\"64\" width=\"68\" height=\"44\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#1d4ed8\" stroke-width=\"2\"/>\n      <line x1=\"138\" y1=\"86\" x2=\"215\" y2=\"86\" stroke=\"#dc2626\" stroke-width=\"2.8\"/>\n      <polygon points=\"222,86 212,81 212,91\" fill=\"#dc2626\"/>\n      <text x=\"185\" y=\"76\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">F⃗</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-16-p52-3",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.52) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 24",
    "question": "Một vật chịu tác dụng của các lực cân bằng thì",
    "options": [
      {
        "key": "A",
        "text": "vật đứng yên hoặc chuyển động thẳng đều"
      },
      {
        "key": "B",
        "text": "vật chuyển động chậm dần đều"
      },
      {
        "key": "C",
        "text": "vật chuyển động nhanh dần đều"
      },
      {
        "key": "D",
        "text": "vật chuyển động rơi tự do"
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật I Newton, vật chịu tác dụng của các lực cân bằng (hợp lực bằng 0) sẽ đứng yên nếu đang đứng yên hoặc tiếp tục chuyển động thẳng đều nếu đang chuyển động. Chọn A."
  },
  {
    "id": "ly-de-16-p52-4",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.52) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 25",
    "question": "Chọn câu đúng. Những nghiên cứu về bức xạ ánh sáng đã giúp cho các nhà vật lí phát hiện ra",
    "options": [
      {
        "key": "A",
        "text": "pin và acquy"
      },
      {
        "key": "B",
        "text": "Kính hiển vi"
      },
      {
        "key": "C",
        "text": "tia laser"
      },
      {
        "key": "D",
        "text": "ôtô điện"
      }
    ],
    "correctKey": "C",
    "explanation": "Những nghiên cứu về bức xạ ánh sáng (hiện tượng phát xạ cảm ứng) đã dẫn đến sự phát minh và chế tạo ra tia laser. Chọn C."
  },
  {
    "id": "ly-de-16-p52-5",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.52) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 26",
    "question": "Chọn phát biểu đúng. Tàu thuyền có thể nổi và di chuyển được trên mặt nước là do",
    "options": [
      {
        "key": "A",
        "text": "lực nâng của nước cân bằng với trọng lực"
      },
      {
        "key": "B",
        "text": "trọng lực tác dụng lên thuyền không đáng kể"
      },
      {
        "key": "C",
        "text": "thuyền có trọng lượng quá lớn"
      },
      {
        "key": "D",
        "text": "thuyền có trọng lượng quá nhỏ"
      }
    ],
    "correctKey": "A",
    "explanation": "Tàu thuyền nổi được trên mặt nước vì lực nâng (lực đẩy Archimedes) của nước cân bằng với trọng lực tác dụng lên tàu thuyền. Chọn A."
  },
  {
    "id": "ly-de-16-p52-6",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.52) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 27",
    "question": "Trong chuyển động thẳng biến đổi đều, chọn gốc thời gian tại thời điểm vật bắt đầu biến đổi chuyển động (t₀ = 0). Với các kí hiệu: a là gia tốc; t là thời gian; v là vận tốc tại thời điểm t, v₀ là vận tốc ban đầu. Biểu thức nào sau đây đúng:",
    "options": [
      {
        "key": "A",
        "text": "a = v₀ + v.t"
      },
      {
        "key": "B",
        "text": "v = v₀ + at"
      },
      {
        "key": "C",
        "text": "a = v + v₀.t"
      },
      {
        "key": "D",
        "text": "v = a + v₀.t"
      }
    ],
    "correctKey": "B",
    "explanation": "Công thức tính vận tốc tức thời trong chuyển động thẳng biến đổi đều (với t₀ = 0) là v = v₀ + at. Chọn B."
  },
  {
    "id": "ly-de-16-p52-7",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.52) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • I. TRẮC NGHIỆM",
    "partShort": "Đề 16 • TN",
    "type": "mcq",
    "numberLabel": "Câu 28",
    "question": "Cách làm nào sau đây có thể làm giảm sai số ngẫu nhiên trong quá trình làm thí nghiệm",
    "options": [
      {
        "key": "A",
        "text": "Thay dụng cụ trong quá trình đo"
      },
      {
        "key": "B",
        "text": "Đo một lần duy nhất, lấy kết quả"
      },
      {
        "key": "C",
        "text": "Đo thật nhanh, đọc kết quả nhanh"
      },
      {
        "key": "D",
        "text": "Thực hiện đo lặp đi lặp lại nhiều lần"
      }
    ],
    "correctKey": "D",
    "explanation": "Để giảm sai số ngẫu nhiên, ta cần thực hiện phép đo lặp đi lặp lại nhiều lần và lấy giá trị trung bình. Chọn D."
  },
  {
    "id": "ly-de-16-p52-8",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.52) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • II. PHẦN TỰ LUẬN (3.0 điểm)",
    "partShort": "Đề 16 • TL",
    "type": "short",
    "numberLabel": "Câu 29 - a",
    "question": "Một vật chuyển động thẳng đều có đồ thị độ dịch chuyển theo thời gian như hình bên. Dựa vào đồ thị hãy tính\na. vận tốc của vật trong khoảng thời gian từ 0 đến 2h",
    "acceptedAnswers": [
      "45",
      "45 km/h",
      "45km/h"
    ],
    "displayAnswer": "45 km/h",
    "placeholder": "Nhập đáp án...",
    "explanation": "Từ đồ thị, tại t = 0 thì d = 0 km; tại t = 2 h thì d = 90 km. Vận tốc của vật trong khoảng thời gian từ 0 đến 2 h: v = Δd / Δt = (90 - 0) / (2 - 0) = 45 km/h.",
    "lead": "Câu 29 (Phần Tự luận 3.0 điểm - Mã đề 101 trang 52)",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"108.5\" y1=\"22\" x2=\"108.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"168.9\" y1=\"22\" x2=\"168.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"229.4\" y1=\"22\" x2=\"229.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"289.8\" y1=\"22\" x2=\"289.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"112.2\" x2=\"314\" y2=\"112.2\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"38.4\" x2=\"314\" y2=\"38.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (h)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (km)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"108.5\" y1=\"183.0\" x2=\"108.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"108.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0,5</text><line x1=\"168.9\" y1=\"183.0\" x2=\"168.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"168.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1</text><line x1=\"229.4\" y1=\"183.0\" x2=\"229.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"229.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1,5</text><line x1=\"289.8\" y1=\"183.0\" x2=\"289.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"289.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"45.0\" y1=\"112.2\" x2=\"51.0\" y2=\"112.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"115.7\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">45</text><line x1=\"45.0\" y1=\"38.4\" x2=\"51.0\" y2=\"38.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"41.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">90</text><line x1=\"168.9\" y1=\"112.2\" x2=\"168.9\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"168.9\" y1=\"112.2\" x2=\"48.0\" y2=\"112.2\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"289.8\" y1=\"38.4\" x2=\"289.8\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"289.8\" y1=\"38.4\" x2=\"48.0\" y2=\"38.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 289.8,38.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"289.8\" cy=\"38.4\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-16-p52-9",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.52) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • II. PHẦN TỰ LUẬN (3.0 điểm)",
    "partShort": "Đề 16 • TL",
    "type": "short",
    "numberLabel": "Câu 29 - b",
    "question": "Một vật chuyển động thẳng đều có đồ thị độ dịch chuyển theo thời gian như hình bên. Dựa vào đồ thị hãy tính\nb. Quãng đường vật đi được trong thời gian từ 0 đến 2h",
    "acceptedAnswers": [
      "90",
      "90 km",
      "90km"
    ],
    "displayAnswer": "90 km",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vì vật chuyển động thẳng đều không đổi chiều trong khoảng thời gian từ 0 đến 2 h nên quãng đường đi được bằng độ lớn độ dịch chuyển: s = d = 90 km (hoặc s = v·t = 45·2 = 90 km).",
    "lead": "Câu 29 (Phần Tự luận 3.0 điểm - Mã đề 101 trang 52)",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"108.5\" y1=\"22\" x2=\"108.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"168.9\" y1=\"22\" x2=\"168.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"229.4\" y1=\"22\" x2=\"229.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"289.8\" y1=\"22\" x2=\"289.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"112.2\" x2=\"314\" y2=\"112.2\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"48\" y1=\"38.4\" x2=\"314\" y2=\"38.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (h)</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (km)</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"108.5\" y1=\"183.0\" x2=\"108.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"108.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0,5</text><line x1=\"168.9\" y1=\"183.0\" x2=\"168.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"168.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1</text><line x1=\"229.4\" y1=\"183.0\" x2=\"229.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"229.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1,5</text><line x1=\"289.8\" y1=\"183.0\" x2=\"289.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"289.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"45.0\" y1=\"112.2\" x2=\"51.0\" y2=\"112.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"115.7\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">45</text><line x1=\"45.0\" y1=\"38.4\" x2=\"51.0\" y2=\"38.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"42.0\" y=\"41.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">90</text><line x1=\"168.9\" y1=\"112.2\" x2=\"168.9\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"168.9\" y1=\"112.2\" x2=\"48.0\" y2=\"112.2\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"289.8\" y1=\"38.4\" x2=\"289.8\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"289.8\" y1=\"38.4\" x2=\"48.0\" y2=\"38.4\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 289.8,38.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"289.8\" cy=\"38.4\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-16-p52-10",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.52) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • II. PHẦN TỰ LUẬN (3.0 điểm)",
    "partShort": "Đề 16 • TL",
    "type": "short",
    "numberLabel": "Câu 30 - Gia tốc",
    "question": "Một chiếc xe đang chạy với tốc độ 72 km/h thì hãm phanh và chuyển động thẳng chậm dần đều, sau 10 giây kể từ lúc hãm phanh thì xe dừng lại. Tính gia tốc của xe.",
    "acceptedAnswers": [
      "-2",
      "-2 m/s²",
      "-2 m/s^2",
      "-2m/s²",
      "-2m/s^2"
    ],
    "displayAnswer": "-2 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Đổi v₀ = 72 km/h = 20 m/s. Chọn chiều dương cùng chiều chuyển động của xe, t = 10 s thì v = 0 m/s. Gia tốc của xe: a = (v - v₀)/t = (0 - 20)/10 = -2 m/s².",
    "lead": "Câu 30 (Phần Tự luận 3.0 điểm - Mã đề 101 trang 52): Một chiếc xe đang chạy với tốc độ 72 km/h thì hãm phanh và chuyển động thẳng chậm dần đều, sau 10 giây kể từ lúc hãm phanh thì xe dừng lại. Tính gia tốc của xe và quãng đường xe đi được trong khoảng thời gian 1 s cuối cùng trước khi xe dừng lại."
  },
  {
    "id": "ly-de-16-p52-11",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.52) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • II. PHẦN TỰ LUẬN (3.0 điểm)",
    "partShort": "Đề 16 • TL",
    "type": "short",
    "numberLabel": "Câu 30 - Quãng đường 1s cuối",
    "question": "Một chiếc xe đang chạy với tốc độ 72 km/h thì hãm phanh và chuyển động thẳng chậm dần đều, sau 10 giây kể từ lúc hãm phanh thì xe dừng lại. Tính quãng đường xe đi được trong khoảng thời gian 1 s cuối cùng trước khi xe dừng lại.",
    "acceptedAnswers": [
      "1",
      "1 m",
      "1m"
    ],
    "displayAnswer": "1 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Với v₀ = 20 m/s và a = -2 m/s²: Quãng đường xe đi trong 10 s là s₁₀ = 20·10 + (1/2)(-2)·10² = 200 - 100 = 100 m. Quãng đường xe đi trong 9 s đầu là s₉ = 20·9 + (1/2)(-2)·9² = 180 - 81 = 99 m. Quãng đường xe đi trong 1 s cuối cùng: Δs = s₁₀ - s₉ = 100 - 99 = 1 m.",
    "lead": "Câu 30 (Phần Tự luận 3.0 điểm - Mã đề 101 trang 52): Một chiếc xe đang chạy với tốc độ 72 km/h thì hãm phanh và chuyển động thẳng chậm dần đều, sau 10 giây kể từ lúc hãm phanh thì xe dừng lại. Tính gia tốc của xe và quãng đường xe đi được trong khoảng thời gian 1 s cuối cùng trước khi xe dừng lại."
  },
  {
    "id": "ly-de-16-p52-12",
    "testGroup": "de-16",
    "part": "Đề 16 (Tr.52) • THPT Thống Nhất A Đồng Nai (2023–2024) • Mã 101 • II. PHẦN TỰ LUẬN (3.0 điểm)",
    "partShort": "Đề 16 • TL",
    "type": "short",
    "numberLabel": "Câu 31",
    "question": "Hai lực đồng quy có độ lớn F₁ = 6 N, F₂ = 8 N. Biết hai lực có phương vuông góc nhau. Hãy tìm độ lớn của hợp lực và vẽ hình biểu diễn hợp lực đó",
    "acceptedAnswers": [
      "10",
      "10 N",
      "10N"
    ],
    "displayAnswer": "10 N",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vì hai lực đồng quy vuông góc nhau (α = 90°), độ lớn hợp lực: F = √(F₁² + F₂²) = √(6² + 8²) = √(36 + 64) = √100 = 10 N. Cách vẽ hình: Chọn tỉ xích (ví dụ 1 cm ứng với 2 N), vẽ hai vectơ F⃗₁ (dài 3 cm) và F⃗₂ (dài 4 cm) chung điểm đặt O và vuông góc với nhau; dựng hình chữ nhật có hai cạnh là F⃗₁ và F⃗₂; vectơ hợp lực F⃗ là đường chéo xuất phát từ O có độ dài 5 cm (ứng với 10 N).",
    "lead": "Câu 31 (Phần Tự luận 3.0 điểm - Mã đề 101 trang 52)"
  },
  {
    "id": "ly-de-17-p53-1",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.53) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Gọi ΔA là sai số tuyệt đối của phép đo đại lượng A, Ā là giá trị trung bình của đại lượng A qua n lần đo. Khi đó, sai số tỉ đối của phép đo được xác định bởi",
    "options": [
      {
        "key": "A",
        "text": "δA = (Ā / ΔA)·100."
      },
      {
        "key": "B",
        "text": "δA = (ΔA / Ā)·100%."
      },
      {
        "key": "C",
        "text": "δA = (ΔA / Ā)·100."
      },
      {
        "key": "D",
        "text": "δA = (Ā / ΔA)·100%."
      }
    ],
    "correctKey": "B",
    "explanation": "Sai số tỉ đối của phép đo bằng tỉ số giữa sai số tuyệt đối và giá trị trung bình của đại lượng đo, tính bằng phần trăm: δA = (ΔA / Ā)·100%. Chọn B."
  },
  {
    "id": "ly-de-17-p53-2",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.53) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Phân tích lực là phép thay thế",
    "options": [
      {
        "key": "A",
        "text": "một lực bằng vectơ gia tốc có tác dụng giống hệt như lực đó."
      },
      {
        "key": "B",
        "text": "một lực bằng hai hay nhiều lực thành phần có tác dụng giống hệt như lực đó."
      },
      {
        "key": "C",
        "text": "nhiều lực tác dụng bằng một lực có tác dụng giống hệt như lực đó."
      },
      {
        "key": "D",
        "text": "các lực bằng một lực duy nhất có tác dụng giống hệt như các lực đó."
      }
    ],
    "correctKey": "B",
    "explanation": "Phân tích lực là phép thay thế một lực bằng hai hay nhiều lực thành phần có tác dụng giống hệt như lực đó. Chọn B."
  },
  {
    "id": "ly-de-17-p53-3",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.53) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Đối với một vật chuyển động, đặc điểm nào sau đây chỉ là của quãng đường đi được, không phải của độ dịch chuyển?",
    "options": [
      {
        "key": "A",
        "text": "Có thể có độ lớn bằng 0."
      },
      {
        "key": "B",
        "text": "Có phương và chiều xác định."
      },
      {
        "key": "C",
        "text": "Không thể có độ lớn bằng 0."
      },
      {
        "key": "D",
        "text": "Có đơn vị đo là mét."
      }
    ],
    "correctKey": "C",
    "explanation": "Với một vật đang chuyển động, quãng đường đi được luôn lớn hơn 0 (không thể bằng 0), còn độ dịch chuyển có thể bằng 0 khi vật quay lại vị trí ban đầu. Chọn C."
  },
  {
    "id": "ly-de-17-p53-4",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.53) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Theo định luật III Newton thì lực và phản lực là cặp lực",
    "options": [
      {
        "key": "A",
        "text": "cùng điểm đặt."
      },
      {
        "key": "B",
        "text": "cùng phương, cùng chiều và cùng độ lớn."
      },
      {
        "key": "C",
        "text": "xuất hiện và mất đi đồng thời."
      },
      {
        "key": "D",
        "text": "cân bằng."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định luật III Newton, lực và phản lực tác dụng vào hai vật khác nhau, cùng phương, ngược chiều, cùng độ lớn, không cân bằng, và luôn xuất hiện và mất đi đồng thời. Chọn C."
  },
  {
    "id": "ly-de-17-p53-5",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.53) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Hai vật (1), (2) được đồng thời ném từ mặt đất lên với vận tốc ban đầu tương ứng là v⃗₀₁, v⃗₀₂ như hình bên. Nếu bỏ qua sức cản của không khí thì",
    "options": [
      {
        "key": "A",
        "text": "hai vật chạm đất cùng một lúc."
      },
      {
        "key": "B",
        "text": "hai vật có tầm bay cao như nhau."
      },
      {
        "key": "C",
        "text": "vật (1) chạm đất trước."
      },
      {
        "key": "D",
        "text": "vật (1) có tầm bay cao hơn."
      }
    ],
    "correctKey": "C",
    "explanation": "Từ hình vẽ, đầu mút của hai vectơ v⃗₀₁ và v⃗₀₂ cùng nằm trên một đường thẳng đứng vuông góc với mặt đất, nên hình chiếu theo phương thẳng đứng thỏa mãn v₀₁y < v₀₂y. Thời gian bay t = 2v₀y / g ⇒ t₁ < t₂, tức là vật (1) chạm đất trước (và có tầm bay cao H₁ = v₀₁y²/(2g) nhỏ hơn H₂). Chọn C.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 270 150\" class=\"w-full max-w-[280px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n      <line x1=\"20\" y1=\"130\" x2=\"250\" y2=\"130\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n      <line x1=\"165\" y1=\"25\" x2=\"165\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/>\n      <line x1=\"40\" y1=\"130\" x2=\"165\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n      <polygon points=\"165,95 154,93 157,101\" fill=\"#2563eb\"/>\n      <line x1=\"40\" y1=\"130\" x2=\"165\" y2=\"38\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n      <polygon points=\"165,38 154,40 159,47\" fill=\"#dc2626\"/>\n      <text x=\"108\" y=\"102\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">v⃗₀₁</text>\n      <text x=\"95\" y=\"65\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">v⃗₀₂</text>\n    </svg></div>"
  },
  {
    "id": "ly-de-17-p53-6",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.53) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Phát biểu nào sau đây không đúng về gia tốc rơi tự do? Gia tốc rơi tự do",
    "options": [
      {
        "key": "A",
        "text": "phụ thuộc vào vĩ độ địa lí và độ cao."
      },
      {
        "key": "B",
        "text": "phụ thuộc vào khối lượng của vật."
      },
      {
        "key": "C",
        "text": "có chiều từ trên xuống."
      },
      {
        "key": "D",
        "text": "có phương thẳng đứng."
      }
    ],
    "correctKey": "B",
    "explanation": "Tại một nơi nhất định trên Trái Đất, mọi vật rơi tự do với cùng gia tốc g không phụ thuộc vào khối lượng của vật. Do đó B sai. Chọn B."
  },
  {
    "id": "ly-de-17-p53-7",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.53) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Hoạt động nào sau đây trong phòng thực hành, thí nghiệm là không an toàn?",
    "options": [
      {
        "key": "A",
        "text": "Để các dung dịch dẫn điện cách xa các thiết bị điện."
      },
      {
        "key": "B",
        "text": "Bố trí dây điện gọn gàng, không bị vướng khi qua lại."
      },
      {
        "key": "C",
        "text": "Đeo găng tay bảo hộ khi làm thí nghiệm với nhiệt độ cao."
      },
      {
        "key": "D",
        "text": "Thổi trực tiếp để tắt ngọn lửa đèn cồn."
      }
    ],
    "correctKey": "D",
    "explanation": "Không được thổi trực tiếp để tắt đèn cồn vì có thể làm cháy lan cồn gây nguy hiểm; phải dùng nắp đậy của đèn cồn để tắt lửa. Chọn D."
  },
  {
    "id": "ly-de-17-p53-8",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.53) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Công thức liên hệ giữa độ dịch chuyển d, vận tốc ban đầu v₀, vận tốc sau v và gia tốc a của chuyển động thẳng nhanh dần đều là",
    "options": [
      {
        "key": "A",
        "text": "v² - v₀² = 2ad , ( với v và a cùng dấu )."
      },
      {
        "key": "B",
        "text": "v₀² - v² = 2ad ( với v và a trái dấu )."
      },
      {
        "key": "C",
        "text": "v² - v₀² = 2ad ( với v và a trái dấu )."
      },
      {
        "key": "D",
        "text": "v₀² - v² = 2ad , ( với v và a cùng dấu )."
      }
    ],
    "correctKey": "A",
    "explanation": "Công thức độc lập thời gian của chuyển động thẳng nhanh dần đều là v² - v₀² = 2ad, trong đó v và a cùng dấu. Chọn A."
  },
  {
    "id": "ly-de-17-p53-9",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.53) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Khi một vật đang chuyển động thẳng đều theo chiều dương thì đổi chiều chuyển động. Trong khoảng thời gian chuyển động ngược chiều đó, vật có đồ thị độ dịch chuyển – thời gian là",
    "options": [
      {
        "key": "A",
        "text": "Đồ thị A (đoạn thẳng nằm dưới trục t, dốc lên)"
      },
      {
        "key": "B",
        "text": "Đồ thị B (đoạn thẳng dốc xuống bắt đầu tại t₁ > 0, d₁ > 0, không chạm trục d)"
      },
      {
        "key": "C",
        "text": "Đồ thị C (đường thẳng xuất phát từ gốc O, dốc lên)"
      },
      {
        "key": "D",
        "text": "Đồ thị D (đoạn thẳng xuất phát từ trục d tại t = 0, dốc xuống chạm trục t)"
      }
    ],
    "correctKey": "B",
    "explanation": "Trước khi đổi chiều, vật đã chuyển động thẳng đều theo chiều dương trong khoảng thời gian từ 0 đến t₁ > 0 (đạt độ dịch chuyển d₁ > 0). Do đó, trong khoảng thời gian chuyển động ngược chiều sau đó (t ≥ t₁ > 0), độ dịch chuyển d giảm đều theo thời gian t nên đồ thị (d - t) là đoạn thẳng dốc xuống (hệ số góc âm) bắt đầu tại thời điểm t₁ > 0, d₁ > 0 (không xuất phát từ trục tung t = 0 như hình D), tương ứng hình B (theo đúng SGK Vật lí 10 KNTT Bài 7). Chọn B.",
    "lead": "Ghép phần dẫn ở cuối trang 1/3 và 4 hình đồ thị A, B, C, D ở đầu trang 2/3 (Mã đề 101 THPT Hồ Nghinh).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 560 136\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(8,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"74\" x2=\"96\" y2=\"56\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">A</text></g><g transform=\"translate(146,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"50\" y1=\"26\" x2=\"98\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">B</text></g><g transform=\"translate(284,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"88\" x2=\"96\" y2=\"24\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">C</text></g><g transform=\"translate(422,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"26\" x2=\"94\" y2=\"88\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">D</text></g></svg></div>"
  },
  {
    "id": "ly-de-17-p54-1",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.54) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Người ta dùng búa đóng một cây đinh vào khối gỗ thì độ lớn của lực do búa tác dụng vào đinh",
    "options": [
      {
        "key": "A",
        "text": "bằng lực của đinh tác dụng vào búa."
      },
      {
        "key": "B",
        "text": "lớn hơn lực của đinh tác dụng vào búa."
      },
      {
        "key": "C",
        "text": "nhỏ hơn lực của đinh tác dụng vào búa."
      },
      {
        "key": "D",
        "text": "có thể lớn hơn hoặc nhỏ hơn lực của đinh tác dụng vào búa."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật III Newton, lực do búa tác dụng vào đinh và phản lực do đinh tác dụng vào búa luôn có cùng độ lớn. Chọn A."
  },
  {
    "id": "ly-de-17-p54-2",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.54) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Đại lượng cho biết sự thay đổi nhanh hay chậm của vận tốc được gọi là",
    "options": [
      {
        "key": "A",
        "text": "tốc độ."
      },
      {
        "key": "B",
        "text": "gia tốc."
      },
      {
        "key": "C",
        "text": "quãng đường."
      },
      {
        "key": "D",
        "text": "độ dịch chuyển."
      }
    ],
    "correctKey": "B",
    "explanation": "Gia tốc là đại lượng cho biết sự thay đổi nhanh hay chậm của vận tốc. Chọn B."
  },
  {
    "id": "ly-de-17-p54-3",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.54) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Tốc độ là đại lượng đặc trưng cho",
    "options": [
      {
        "key": "A",
        "text": "khả năng duy trì chuyển động của vật."
      },
      {
        "key": "B",
        "text": "tính chất nhanh hay chậm của chuyển động."
      },
      {
        "key": "C",
        "text": "sự thay đổi vị trí của vật trong không gian."
      },
      {
        "key": "D",
        "text": "sự thay đổi hướng của chuyển động."
      }
    ],
    "correctKey": "B",
    "explanation": "Tốc độ là đại lượng đặc trưng cho tính chất nhanh hay chậm của chuyển động. Chọn B."
  },
  {
    "id": "ly-de-17-p54-4",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.54) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Một vật đang chuyển động với vận tốc 4 m/s. Nếu bỗng nhiên các lực tác dụng lên nó mất đi thì",
    "options": [
      {
        "key": "A",
        "text": "vật dừng lại ngay."
      },
      {
        "key": "B",
        "text": "vật chuyển động thẳng đều theo hướng cũ với vận tốc 4 m/s."
      },
      {
        "key": "C",
        "text": "vật chuyển động chậm dần rồi mới dừng lại."
      },
      {
        "key": "D",
        "text": "vật đổi hướng chuyển động."
      }
    ],
    "correctKey": "B",
    "explanation": "Theo định luật I Newton, nếu các lực tác dụng lên vật mất đi thì vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều theo hướng cũ với vận tốc 4 m/s. Chọn B."
  },
  {
    "id": "ly-de-17-p54-5",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.54) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Trong quá trình chuyển động của một vật được ném ngang từ độ cao h so với mặt đất thì đại lượng nào sau đây không đổi?",
    "options": [
      {
        "key": "A",
        "text": "Gia tốc của vật."
      },
      {
        "key": "B",
        "text": "Vận tốc của vật."
      },
      {
        "key": "C",
        "text": "Độ cao của vật."
      },
      {
        "key": "D",
        "text": "Độ dịch chuyển của vật."
      }
    ],
    "correctKey": "A",
    "explanation": "Khi bỏ qua sức cản không khí, vật ném ngang chỉ chịu tác dụng của trọng lực nên gia tốc của vật luôn bằng gia tốc rơi tự do g⃗ không đổi trong suốt quá trình bay. Chọn A."
  },
  {
    "id": "ly-de-17-p54-6",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.54) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Một người kéo một xe hàng trên mặt sàn nằm ngang, lực tác dụng lên người làm người chuyển động về phía trước là lực mà",
    "options": [
      {
        "key": "A",
        "text": "mặt đất tác dụng vào người."
      },
      {
        "key": "B",
        "text": "người tác dụng vào mặt đất."
      },
      {
        "key": "C",
        "text": "người tác dụng vào xe."
      },
      {
        "key": "D",
        "text": "xe tác dụng vào người."
      }
    ],
    "correctKey": "A",
    "explanation": "Khi đi về phía trước, chân người đạp mặt đất về phía sau; theo định luật III Newton, mặt đất tác dụng lên chân người lực ma sát nghỉ hướng về phía trước đẩy người tiến lên. Chọn A."
  },
  {
    "id": "ly-de-17-p54-7",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.54) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Theo định luật II Newton, độ lớn gia tốc của một vật chuyển động tỉ lệ nghịch với",
    "options": [
      {
        "key": "A",
        "text": "quãng đường đi của vật."
      },
      {
        "key": "B",
        "text": "khối lượng của vật."
      },
      {
        "key": "C",
        "text": "độ lớn của lực tác dụng."
      },
      {
        "key": "D",
        "text": "vận tốc ban đầu của vật."
      }
    ],
    "correctKey": "B",
    "explanation": "Theo định luật II Newton a = F/m, độ lớn gia tốc tỉ lệ thuận với độ lớn lực tác dụng và tỉ lệ nghịch với khối lượng của vật. Chọn B."
  },
  {
    "id": "ly-de-17-p54-8",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.54) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Đặc trưng cơ bản của cuộc cách mạng công nghiệp lần thứ ba là",
    "options": [
      {
        "key": "A",
        "text": "sự xuất hiện của các thiết bị điện."
      },
      {
        "key": "B",
        "text": "sử dụng trí tuệ nhân tạo, robot, internet toàn cầu."
      },
      {
        "key": "C",
        "text": "tự động hóa các quá trình sản xuất."
      },
      {
        "key": "D",
        "text": "thay thế sức lực cơ bắp bằng sức lực máy móc."
      }
    ],
    "correctKey": "C",
    "explanation": "Cuộc cách mạng công nghiệp lần thứ ba gắn với máy tính điện tử và tự động hóa các quá trình sản xuất (lần 1: thay thế sức cơ bắp bằng máy móc; lần 2: thiết bị điện; lần 4: AI, robot, internet toàn cầu). Chọn C."
  },
  {
    "id": "ly-de-17-p54-9",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.54) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Cho hai lực đồng quy cùng phương, ngược chiều có độ lớn 6N và 14N. Hợp lực của hai lực này có độ lớn bằng",
    "options": [
      {
        "key": "A",
        "text": "10N."
      },
      {
        "key": "B",
        "text": "20N."
      },
      {
        "key": "C",
        "text": "8N."
      },
      {
        "key": "D",
        "text": "15N."
      }
    ],
    "correctKey": "C",
    "explanation": "Hai lực cùng phương, ngược chiều nên độ lớn hợp lực F = |F₁ - F₂| = |6 - 14| = 8 N. Chọn C."
  },
  {
    "id": "ly-de-17-p54-10",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.54) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Hai vật (1), (2) có đồ thị độ dịch chuyển – thời gian như hình bên. Kết luận nào sau đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "Hai vật đều chuyển động thẳng nhanh dần đều."
      },
      {
        "key": "B",
        "text": "Vật (1) đứng yên, vật (2) chuyển động thẳng đều."
      },
      {
        "key": "C",
        "text": "Hai vật có cùng vận tốc."
      },
      {
        "key": "D",
        "text": "Vật (1) chuyển động thẳng đều, vật (2) chuyển động thẳng nhanh dần đều."
      }
    ],
    "correctKey": "B",
    "explanation": "Đồ thị (1) nằm ngang song song với trục t cho thấy độ dịch chuyển không đổi theo thời gian ⇒ vật (1) đứng yên. Đồ thị (2) là đường thẳng đi qua gốc O dốc lên ⇒ vật (2) chuyển động thẳng đều theo chiều dương. Chọn B.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><polyline points=\"48.0,95.8 271.4,95.8\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"95.8\" r=\"3.2\" fill=\"#dc2626\"/><circle cx=\"271.4\" cy=\"95.8\" r=\"3.2\" fill=\"#dc2626\"/><polyline points=\"48.0,186.0 271.4,46.6\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"271.4\" cy=\"46.6\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"243.5\" y=\"89.8\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">(1)</text><text x=\"254.2\" y=\"52.9\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">(2)</text></svg></div>"
  },
  {
    "id": "ly-de-17-p54-11",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.54) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Một người treo một gói hàng vào lực kế và đọc được số chỉ của lực kế là 15 N. Biết gia tốc rơi tự do tại nơi này là g = 10 m/s². Trọng lượng của gói hàng bằng",
    "options": [
      {
        "key": "A",
        "text": "15 N."
      },
      {
        "key": "B",
        "text": "25 N."
      },
      {
        "key": "C",
        "text": "1,5 N."
      },
      {
        "key": "D",
        "text": "2,5 N."
      }
    ],
    "correctKey": "A",
    "explanation": "Khi gói hàng treo đứng yên vào lực kế, số chỉ lực kế chính bằng trọng lượng của gói hàng: P = 15 N (khối lượng m = P/g = 1,5 kg). Chọn A."
  },
  {
    "id": "ly-de-17-p54-12",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.54) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 21",
    "question": "Lực căng do sợi dây tác dụng vào vật có phương",
    "options": [
      {
        "key": "A",
        "text": "vuông góc với phương của sợi dây."
      },
      {
        "key": "B",
        "text": "nằm ngang."
      },
      {
        "key": "C",
        "text": "trùng với phương của sợi dây."
      },
      {
        "key": "D",
        "text": "thẳng đứng."
      }
    ],
    "correctKey": "C",
    "explanation": "Lực căng dây luôn có phương trùng với phương của sợi dây và có chiều hướng về phía hai đầu dây bị kéo giãn (hướng vào trong sợi dây). Chọn C.",
    "lead": "Ghép phần dẫn và phương án A, B ở cuối trang 2/3 với phương án C, D ở đầu trang 3/3 (Mã đề 101 THPT Hồ Nghinh)."
  },
  {
    "id": "ly-de-17-p55-1",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.55) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 22",
    "question": "Khi lực ép giữa hai mặt tiếp xúc giảm xuống thì hệ số ma sát giữa hai mặt tiếp xúc",
    "options": [
      {
        "key": "A",
        "text": "giảm xuống."
      },
      {
        "key": "B",
        "text": "giảm rồi tăng."
      },
      {
        "key": "C",
        "text": "tăng lên."
      },
      {
        "key": "D",
        "text": "không đổi."
      }
    ],
    "correctKey": "D",
    "explanation": "Hệ số ma sát trượt μ chỉ phụ thuộc vào vật liệu và tình trạng hai bề mặt tiếp xúc, không phụ thuộc vào lực ép N nên hệ số ma sát không đổi. Chọn D."
  },
  {
    "id": "ly-de-17-p55-2",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.55) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 23",
    "question": "Biểu thức của định luật II Newton là",
    "options": [
      {
        "key": "A",
        "text": "F⃗ = -ma⃗."
      },
      {
        "key": "B",
        "text": "F⃗ = ma."
      },
      {
        "key": "C",
        "text": "F⃗ = ma⃗."
      },
      {
        "key": "D",
        "text": "F = ma⃗."
      }
    ],
    "correctKey": "C",
    "explanation": "Biểu thức vectơ đúng của định luật II Newton là F⃗ = ma⃗ (hay a⃗ = F⃗/m). Chọn C."
  },
  {
    "id": "ly-de-17-p55-3",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.55) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 24",
    "question": "Chuyển động của vật nào dưới đây được coi là rơi tự do nếu được thả rơi?",
    "options": [
      {
        "key": "A",
        "text": "Một sợi chỉ."
      },
      {
        "key": "B",
        "text": "Một viên sỏi."
      },
      {
        "key": "C",
        "text": "Một chiếc lá khô."
      },
      {
        "key": "D",
        "text": "Một tờ giấy phẳng."
      }
    ],
    "correctKey": "B",
    "explanation": "Viên sỏi có kích thước gọn và khối lượng đủ lớn khiến lực cản không khí rất nhỏ so với trọng lực, nên sự rơi của nó trong không khí có thể coi gần đúng là rơi tự do. Chọn B."
  },
  {
    "id": "ly-de-17-p55-4",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.55) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 25",
    "question": "Khi một ô tô đột ngột phanh gấp thì người ngồi trong xe ô tô sẽ",
    "options": [
      {
        "key": "A",
        "text": "ngả người về sau."
      },
      {
        "key": "B",
        "text": "dừng lại ngay."
      },
      {
        "key": "C",
        "text": "chúi người về phía trước."
      },
      {
        "key": "D",
        "text": "ngả người sang bên cạnh."
      }
    ],
    "correctKey": "C",
    "explanation": "Do quán tính, khi xe dừng đột ngột, thân trên của hành khách vẫn giữ xu hướng chuyển động tiếp về phía trước nên bị chúi người về phía trước. Chọn C."
  },
  {
    "id": "ly-de-17-p55-5",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.55) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 26",
    "question": "Một vật có khối lượng m đặt ở nơi có gia tốc trọng trường g. Phát biểu nào sau đây sai?",
    "options": [
      {
        "key": "A",
        "text": "Điểm đặt của trọng lực là trọng tâm của vật."
      },
      {
        "key": "B",
        "text": "Trọng lực có độ lớn được xác định bởi biểu thức P = mg."
      },
      {
        "key": "C",
        "text": "Trọng lực là lực hút của Trái Đất tác dụng lên vật."
      },
      {
        "key": "D",
        "text": "Trọng lượng tỉ lệ nghịch với khối lượng của vật."
      }
    ],
    "correctKey": "D",
    "explanation": "Trọng lượng P = mg tỉ lệ thuận với khối lượng m của vật, không phải tỉ lệ nghịch. Do đó D sai. Chọn D."
  },
  {
    "id": "ly-de-17-p55-6",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.55) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 27",
    "question": "Biết d⃗₁ là độ dịch chuyển 3m về phía Bắc, d⃗₂ là độ dịch chuyển 4m về phía Nam. Gọi độ dịch chuyển tổng hợp d⃗ = d⃗₁ + d⃗₂. Khi đó, ta có",
    "options": [
      {
        "key": "A",
        "text": "d = 5m, hướng Bắc."
      },
      {
        "key": "B",
        "text": "d = 1m, hướng Nam."
      },
      {
        "key": "C",
        "text": "d = 1m, hướng Bắc."
      },
      {
        "key": "D",
        "text": "d = 7m, hướng Nam."
      }
    ],
    "correctKey": "B",
    "explanation": "Hai độ dịch chuyển ngược chiều nhau (Bắc và Nam) nên độ lớn tổng hợp d = |4 - 3| = 1 m, hướng theo độ dịch chuyển có độ lớn lớn hơn là hướng Nam. Chọn B."
  },
  {
    "id": "ly-de-17-p55-7",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.55) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • I. TRẮC NGHIỆM ( 7đ)",
    "partShort": "Đề 17 • TN",
    "type": "mcq",
    "numberLabel": "Câu 28",
    "question": "Một vật được ném từ độ cao H với vận tốc ban đầu v₀ theo phương nằm ngang. Nếu bỏ qua sức cản của không khí thì tầm xa L",
    "options": [
      {
        "key": "A",
        "text": "giảm 2 lần khi H giảm 2 lần."
      },
      {
        "key": "B",
        "text": "tăng 4 lần khi v₀ tăng 2 lần."
      },
      {
        "key": "C",
        "text": "giảm 2 lần khi v₀ giảm 4 lần."
      },
      {
        "key": "D",
        "text": "tăng 2 lần khi H tăng 4 lần."
      }
    ],
    "correctKey": "D",
    "explanation": "Tầm ném xa L = v₀√(2H/g). Tầm xa tỉ lệ thuận với v₀ và tỉ lệ thuận với √H. Khi H tăng 4 lần thì √H tăng √4 = 2 lần, nên L tăng 2 lần. Chọn D."
  },
  {
    "id": "ly-de-17-p55-8",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.55) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • II. TỰ LUẬN ( 3đ)",
    "partShort": "Đề 17 • TL",
    "type": "short",
    "numberLabel": "Bài 1 - Tốc độ trung bình",
    "question": "Một vật chuyển động thẳng đều có đồ thị độ dịch chuyển – thời gian như hình bên. Tính tốc độ trung bình của vật sau 300s.",
    "acceptedAnswers": [
      "4",
      "4 m/s",
      "4m/s"
    ],
    "displayAnswer": "4 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Từ đồ thị: từ t = 0 đến 250 s vật đi theo chiều dương quãng đường s₁ = 1000 m; từ t = 250 s đến 300 s vật quay ngược lại từ d = 1000 m về d = 800 m nên đi thêm quãng đường s₂ = |800 - 1000| = 200 m. Tổng quãng đường sau 300 s là s = 1000 + 200 = 1200 m. Tốc độ trung bình: v_tb = s / t = 1200 / 300 = 4 m/s.",
    "lead": "Bài 1 (Tự luận - Mã đề 101 THPT Hồ Nghinh): Một vật chuyển động thẳng đều có đồ thị độ dịch chuyển – thời gian như hình bên. Tính tốc độ trung bình và vận tốc trung bình của vật sau 300s.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 380 205\" class=\"w-full max-w-[360px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- x: t=0..300 -> 60..330 (45px per 50s); y: d=0..1000 -> 165..35 (26px per 200m) -->\n        <g stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\">\n          <line x1=\"105\" y1=\"35\" x2=\"105\" y2=\"165\"/><line x1=\"150\" y1=\"35\" x2=\"150\" y2=\"165\"/>\n          <line x1=\"195\" y1=\"35\" x2=\"195\" y2=\"165\"/><line x1=\"240\" y1=\"35\" x2=\"240\" y2=\"165\"/>\n          <line x1=\"285\" y1=\"35\" x2=\"285\" y2=\"165\"/><line x1=\"330\" y1=\"35\" x2=\"330\" y2=\"165\"/>\n          <line x1=\"60\" y1=\"139\" x2=\"330\" y2=\"139\"/><line x1=\"60\" y1=\"113\" x2=\"330\" y2=\"113\"/>\n          <line x1=\"60\" y1=\"87\" x2=\"330\" y2=\"87\"/><line x1=\"60\" y1=\"61\" x2=\"330\" y2=\"61\"/>\n          <line x1=\"60\" y1=\"35\" x2=\"330\" y2=\"35\"/>\n        </g>\n        <line x1=\"60\" y1=\"165\" x2=\"356\" y2=\"165\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"360,165 352,161 352,169\" fill=\"#0f172a\"/>\n        <line x1=\"60\" y1=\"165\" x2=\"60\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"60,14 56,22 64,22\" fill=\"#0f172a\"/>\n        <text x=\"342\" y=\"182\" font-size=\"11\" font-weight=\"700\">t (s)</text>\n        <text x=\"12\" y=\"22\" font-size=\"11\" font-weight=\"700\">d (m)</text>\n        <text x=\"48\" y=\"179\" font-size=\"10\">O</text>\n        <text x=\"98\" y=\"180\" font-size=\"10\">50</text><text x=\"140\" y=\"180\" font-size=\"10\">100</text>\n        <text x=\"185\" y=\"180\" font-size=\"10\">150</text><text x=\"230\" y=\"180\" font-size=\"10\">200</text>\n        <text x=\"275\" y=\"180\" font-size=\"10\">250</text><text x=\"320\" y=\"180\" font-size=\"10\">300</text>\n        <text x=\"34\" y=\"143\" font-size=\"10\">200</text><text x=\"34\" y=\"117\" font-size=\"10\">400</text>\n        <text x=\"34\" y=\"91\" font-size=\"10\">600</text><text x=\"34\" y=\"65\" font-size=\"10\">800</text>\n        <text x=\"26\" y=\"39\" font-size=\"10\">1000</text>\n        <polyline points=\"60,165 285,35 330,61\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n        <circle cx=\"60\" cy=\"165\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"285\" cy=\"35\" r=\"3.5\" fill=\"#1d4ed8\"/>\n        <circle cx=\"330\" cy=\"61\" r=\"3.5\" fill=\"#dc2626\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-17-p55-9",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.55) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • II. TỰ LUẬN ( 3đ)",
    "partShort": "Đề 17 • TL",
    "type": "short",
    "numberLabel": "Bài 1 - Vận tốc trung bình",
    "question": "Một vật chuyển động thẳng đều có đồ thị độ dịch chuyển – thời gian như hình bên. Tính vận tốc trung bình của vật sau 300s.",
    "acceptedAnswers": [
      "8/3",
      "8/3 m/s",
      "2,67",
      "2.67",
      "2,67 m/s",
      "2.67 m/s",
      "2,667",
      "2.667",
      "8/3 m/s (≈ 2,67 m/s)",
      "8/3 m/s (≈ 2.67 m/s)"
    ],
    "displayAnswer": "8/3 m/s (≈ 2,67 m/s)",
    "placeholder": "Nhập đáp án...",
    "explanation": "Sau 300 s, độ dịch chuyển của vật đọc từ đồ thị là d = 800 m (tại t = 0: d = 0 m; tại t = 300 s: d = 800 m). Vận tốc trung bình: v = d / t = 800 / 300 = 8/3 m/s ≈ 2,67 m/s.",
    "lead": "Bài 1 (Tự luận - Mã đề 101 THPT Hồ Nghinh): Một vật chuyển động thẳng đều có đồ thị độ dịch chuyển – thời gian như hình bên. Tính tốc độ trung bình và vận tốc trung bình của vật sau 300s.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 380 205\" class=\"w-full max-w-[360px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <!-- x: t=0..300 -> 60..330 (45px per 50s); y: d=0..1000 -> 165..35 (26px per 200m) -->\n        <g stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\">\n          <line x1=\"105\" y1=\"35\" x2=\"105\" y2=\"165\"/><line x1=\"150\" y1=\"35\" x2=\"150\" y2=\"165\"/>\n          <line x1=\"195\" y1=\"35\" x2=\"195\" y2=\"165\"/><line x1=\"240\" y1=\"35\" x2=\"240\" y2=\"165\"/>\n          <line x1=\"285\" y1=\"35\" x2=\"285\" y2=\"165\"/><line x1=\"330\" y1=\"35\" x2=\"330\" y2=\"165\"/>\n          <line x1=\"60\" y1=\"139\" x2=\"330\" y2=\"139\"/><line x1=\"60\" y1=\"113\" x2=\"330\" y2=\"113\"/>\n          <line x1=\"60\" y1=\"87\" x2=\"330\" y2=\"87\"/><line x1=\"60\" y1=\"61\" x2=\"330\" y2=\"61\"/>\n          <line x1=\"60\" y1=\"35\" x2=\"330\" y2=\"35\"/>\n        </g>\n        <line x1=\"60\" y1=\"165\" x2=\"356\" y2=\"165\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"360,165 352,161 352,169\" fill=\"#0f172a\"/>\n        <line x1=\"60\" y1=\"165\" x2=\"60\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"60,14 56,22 64,22\" fill=\"#0f172a\"/>\n        <text x=\"342\" y=\"182\" font-size=\"11\" font-weight=\"700\">t (s)</text>\n        <text x=\"12\" y=\"22\" font-size=\"11\" font-weight=\"700\">d (m)</text>\n        <text x=\"48\" y=\"179\" font-size=\"10\">O</text>\n        <text x=\"98\" y=\"180\" font-size=\"10\">50</text><text x=\"140\" y=\"180\" font-size=\"10\">100</text>\n        <text x=\"185\" y=\"180\" font-size=\"10\">150</text><text x=\"230\" y=\"180\" font-size=\"10\">200</text>\n        <text x=\"275\" y=\"180\" font-size=\"10\">250</text><text x=\"320\" y=\"180\" font-size=\"10\">300</text>\n        <text x=\"34\" y=\"143\" font-size=\"10\">200</text><text x=\"34\" y=\"117\" font-size=\"10\">400</text>\n        <text x=\"34\" y=\"91\" font-size=\"10\">600</text><text x=\"34\" y=\"65\" font-size=\"10\">800</text>\n        <text x=\"26\" y=\"39\" font-size=\"10\">1000</text>\n        <polyline points=\"60,165 285,35 330,61\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n        <circle cx=\"60\" cy=\"165\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"285\" cy=\"35\" r=\"3.5\" fill=\"#1d4ed8\"/>\n        <circle cx=\"330\" cy=\"61\" r=\"3.5\" fill=\"#dc2626\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-17-p55-10",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.55) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • II. TỰ LUẬN ( 3đ)",
    "partShort": "Đề 17 • TL",
    "type": "short",
    "numberLabel": "Bài 2 - a",
    "question": "Một vật được thả rơi tự do từ độ cao 125m so với mặt đất. Bỏ qua sức cản của không khí. Lấy g = 10 m/s².\na. Tính vận tốc của vật ngay khi chạm đất.",
    "acceptedAnswers": [
      "50",
      "50 m/s",
      "50m/s"
    ],
    "displayAnswer": "50 m/s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vận tốc của vật rơi tự do ngay khi chạm đất: v = √(2gh) = √(2·10·125) = √2500 = 50 m/s.",
    "lead": "Bài 2 (Tự luận - Mã đề 101 THPT Hồ Nghinh)"
  },
  {
    "id": "ly-de-17-p55-11",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.55) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • II. TỰ LUẬN ( 3đ)",
    "partShort": "Đề 17 • TL",
    "type": "short",
    "numberLabel": "Bài 2 - b",
    "question": "Một vật được thả rơi tự do từ độ cao 125m so với mặt đất. Bỏ qua sức cản của không khí. Lấy g = 10 m/s².\nb. Sau bao lâu, vật cách mặt đất 105m ?",
    "acceptedAnswers": [
      "2",
      "2 s",
      "2s"
    ],
    "displayAnswer": "2 s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Khi vật cách mặt đất 105 m thì quãng đường vật đã rơi là s = h - 105 = 125 - 105 = 20 m. Áp dụng s = (1/2)gt² ⇒ 20 = 5t² ⇒ t² = 4 ⇒ t = 2 s.",
    "lead": "Bài 2 (Tự luận - Mã đề 101 THPT Hồ Nghinh)"
  },
  {
    "id": "ly-de-17-p55-12",
    "testGroup": "de-17",
    "part": "Đề 17 (Tr.55) • THPT Hồ Nghinh Quảng Nam (2023–2024) • Mã 101 • II. TỰ LUẬN ( 3đ)",
    "partShort": "Đề 17 • TL",
    "type": "short",
    "numberLabel": "Bài 3",
    "question": "Một vật 2kg đang nằm yên trên mặt phẳng ngang thì chịu tác dụng của lực F⃗ có hướng nằm ngang và độ lớn 9N, vật bắt đầu chuyển động thẳng nhanh dần đều có ma sát trên mặt phẳng ngang ấy. Sau 10s, lực F⃗ ngừng tác dụng, vật chuyển động thẳng chậm dần đều được 37,5m thì dừng lại. Tính hệ số ma sát giữa vật và mặt phẳng ngang ấy. Lấy g = 10 m/s².",
    "acceptedAnswers": [
      "0,3",
      "0.3"
    ],
    "displayAnswer": "0,3",
    "placeholder": "Nhập đáp án...",
    "explanation": "Giai đoạn 1 (t₁ = 10 s, có lực kéo F = 9 N): F_ms = μmg = 20μ. Gia tốc a₁ = (F - F_ms)/m = (9 - 20μ)/2 = 4,5 - 10μ (điều kiện nhanh dần đều: a₁ > 0 ⇔ μ < 0,45). Vận tốc sau 10 s: v₁ = a₁t₁ = 45 - 100μ. Giai đoạn 2 (ngừng kéo, đi thêm s₂ = 37,5 m rồi dừng): a₂ = -F_ms/m = -μg = -10μ. Từ v₂² - v₁² = 2a₂s₂ ⇒ -(45 - 100μ)² = 2(-10μ)(37,5) ⇒ 10000μ² - 9000μ + 2025 = 750μ ⇒ 400μ² - 390μ + 81 = 0. Giải phương trình thu được μ = 0,675 (loại vì > 0,45) hoặc μ = 0,3 (nhận). Vậy hệ số ma sát trượt là μ = 0,3.",
    "lead": "Bài 3 (Tự luận - Mã đề 101 THPT Hồ Nghinh)"
  },
  {
    "id": "ly-de-18-p56-1",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.56) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ): Gồm 28 câu trắc nghiệm",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Những ngành nghiên cứu nào thuộc về vật lí?",
    "options": [
      {
        "key": "A",
        "text": "Cơ học, nhiệt học, điện học, quang học."
      },
      {
        "key": "B",
        "text": "Cơ học, nhiệt học, vật chất vô cơ."
      },
      {
        "key": "C",
        "text": "Điện học, quang học, vật chất hữu cơ."
      },
      {
        "key": "D",
        "text": "Nhiệt học, quang học, sinh vật học."
      }
    ],
    "correctKey": "A",
    "explanation": "Cơ học, nhiệt học, điện học, quang học đều là các phân ngành nghiên cứu của Vật lí (vật chất vô cơ/hữu cơ thuộc Hóa học, sinh vật học thuộc Sinh học). Chọn A."
  },
  {
    "id": "ly-de-18-p56-2",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.56) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ): Gồm 28 câu trắc nghiệm",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Thước có độ chia nhỏ nhất là 1 cm nên sai số dụng cụ của thước là",
    "options": [
      {
        "key": "A",
        "text": "1cm"
      },
      {
        "key": "B",
        "text": "0,5cm"
      },
      {
        "key": "C",
        "text": "1,5cm"
      },
      {
        "key": "D",
        "text": "2cm"
      }
    ],
    "correctKey": "B",
    "explanation": "Sai số dụng cụ của thước thường được lấy bằng nửa độ chia nhỏ nhất: Δl_dc = (1/2)·ĐCNN = (1/2)·1 cm = 0,5 cm. Chọn B."
  },
  {
    "id": "ly-de-18-p56-3",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.56) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ): Gồm 28 câu trắc nghiệm",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Biển báo nào dưới đây cảnh báo nguy hiểm về điện",
    "options": [
      {
        "key": "A",
        "text": "Biển báo A (hình đầu lâu xương chéo - chất độc)"
      },
      {
        "key": "B",
        "text": "Biển báo B (hình ngọn lửa - chất dễ cháy)"
      },
      {
        "key": "C",
        "text": "Biển báo C (hình tia sét - nguy hiểm về điện)"
      },
      {
        "key": "D",
        "text": "Biển báo D (hình ống nghiệm nhỏ giọt ăn mòn - chất ăn mòn)"
      }
    ],
    "correctKey": "C",
    "explanation": "Biển báo hình tam giác có biểu tượng tia sét (hình C) cảnh báo nguy hiểm về điện. (A: chất độc, B: chất dễ cháy, D: chất ăn mòn). Chọn C.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 560 136\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(8,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\"></text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\"></text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><polygon points=\"63,24 98,84 28,84\" fill=\"#fef08a\" stroke=\"#0f172a\" stroke-width=\"2\"/><text x=\"63\" y=\"72\" text-anchor=\"middle\" font-size=\"18\">☠</text><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">A (Độc)</text></g><g transform=\"translate(146,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\"></text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\"></text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><polygon points=\"63,24 98,84 28,84\" fill=\"#fef08a\" stroke=\"#0f172a\" stroke-width=\"2\"/><text x=\"63\" y=\"72\" text-anchor=\"middle\" font-size=\"18\">🔥</text><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">B (Cháy)</text></g><g transform=\"translate(284,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\"></text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\"></text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><polygon points=\"63,24 98,84 28,84\" fill=\"#fef08a\" stroke=\"#0f172a\" stroke-width=\"2\"/><text x=\"63\" y=\"72\" text-anchor=\"middle\" font-size=\"18\">⚡</text><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">C (Điện)</text></g><g transform=\"translate(422,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\"></text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\"></text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><polygon points=\"63,24 98,84 28,84\" fill=\"#fef08a\" stroke=\"#0f172a\" stroke-width=\"2\"/><text x=\"63\" y=\"72\" text-anchor=\"middle\" font-size=\"18\">🧪</text><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">D (Ăn mòn)</text></g></svg></div>"
  },
  {
    "id": "ly-de-18-p56-4",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.56) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ): Gồm 28 câu trắc nghiệm",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Năng lượng có đơn vị chuẩn là J (Joules), một động cơ tạo ra năng lượng 3,2 kJ thì đổi sang đơn vị chuẩn sẽ là",
    "options": [
      {
        "key": "A",
        "text": "3200 J"
      },
      {
        "key": "B",
        "text": "320 J"
      },
      {
        "key": "C",
        "text": "32 J"
      },
      {
        "key": "D",
        "text": "32000 J"
      }
    ],
    "correctKey": "A",
    "explanation": "1 kJ = 1000 J ⇒ 3,2 kJ = 3,2 · 1000 = 3200 J. Chọn A."
  },
  {
    "id": "ly-de-18-p56-5",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.56) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ): Gồm 28 câu trắc nghiệm",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Thứ nguyên của khối lượng riêng là M.L⁻³. Đơn vị của khối lượng riêng trong hệ đơn vị SI là.",
    "options": [
      {
        "key": "A",
        "text": "M.kg⁻³"
      },
      {
        "key": "B",
        "text": "kg/m⁻³."
      },
      {
        "key": "C",
        "text": "kg.m⁻³."
      },
      {
        "key": "D",
        "text": "kg.m³"
      }
    ],
    "correctKey": "C",
    "explanation": "Trong hệ SI, đơn vị của khối lượng (M) là kg và đơn vị của chiều dài (L) là m, nên thứ nguyên M.L⁻³ ứng với đơn vị kg.m⁻³ (hay kg/m³). Lưu ý B viết kg/m⁻³ = kg.m³ là sai. Chọn C."
  },
  {
    "id": "ly-de-18-p56-6",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.56) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ): Gồm 28 câu trắc nghiệm",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Đại lượng đặc trưng cho tính chất nhanh hay chậm của chuyển động là",
    "options": [
      {
        "key": "A",
        "text": "gia tốc."
      },
      {
        "key": "B",
        "text": "tốc độ."
      },
      {
        "key": "C",
        "text": "quãng đường đi."
      },
      {
        "key": "D",
        "text": "tọa độ"
      }
    ],
    "correctKey": "B",
    "explanation": "Tốc độ là đại lượng đặc trưng cho tính chất nhanh hay chậm của chuyển động. Chọn B."
  },
  {
    "id": "ly-de-18-p56-7",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.56) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ): Gồm 28 câu trắc nghiệm",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Chọn câu sai",
    "options": [
      {
        "key": "A",
        "text": "Chuyển động có tính chất tương đối."
      },
      {
        "key": "B",
        "text": "Hệ quy chiếu đứng yên gắn với vật mốc đứng yên."
      },
      {
        "key": "C",
        "text": "Hệ quy chiếu chuyển động gắn với vật mốc chuyển động."
      },
      {
        "key": "D",
        "text": "Độ lớn vận tốc tuyệt đối luôn lớn hơn tổng độ lớn vận tốc tương đối và vận tốc kéo theo."
      }
    ],
    "correctKey": "D",
    "explanation": "Theo công thức cộng vận tốc v⃗₁₃ = v⃗₁₂ + v⃗₂₃, ta luôn có |v₁₂ - v₂₃| ≤ v₁₃ ≤ v₁₂ + v₂₃, nên độ lớn vận tốc tuyệt đối không bao giờ lớn hơn tổng độ lớn vận tốc tương đối và vận tốc kéo theo. Chọn D."
  },
  {
    "id": "ly-de-18-p56-8",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.56) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ): Gồm 28 câu trắc nghiệm",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Vận tốc trung bình của vật được xác định bằng.",
    "options": [
      {
        "key": "A",
        "text": "d⃗/Δt"
      },
      {
        "key": "B",
        "text": "s/Δt"
      },
      {
        "key": "C",
        "text": "x₁ - x₂"
      },
      {
        "key": "D",
        "text": "Δt/s"
      }
    ],
    "correctKey": "A",
    "explanation": "Vận tốc trung bình được xác định bằng thương số giữa độ dịch chuyển và thời gian thực hiện độ dịch chuyển đó: v⃗ = d⃗/Δt (còn s/Δt là tốc độ trung bình). Chọn A."
  },
  {
    "id": "ly-de-18-p56-9",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.56) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ): Gồm 28 câu trắc nghiệm",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Công thức cộng vận tốc:",
    "options": [
      {
        "key": "A",
        "text": "v⃗₁,₃ = v⃗₁,₂ + v⃗₂,₃"
      },
      {
        "key": "B",
        "text": "v⃗₁,₂ = v⃗₁,₃ - v⃗₃,₂"
      },
      {
        "key": "C",
        "text": "v⃗₂,₃ = -(v⃗₂,₁ + v⃗₃,₂)."
      },
      {
        "key": "D",
        "text": "v⃗₂,₃ = v⃗₂,₃ + v⃗₁,₃"
      }
    ],
    "correctKey": "A",
    "explanation": "Công thức cộng vận tốc chuẩn là v⃗₁,₃ = v⃗₁,₂ + v⃗₂,₃. Kiểm tra các đáp án khác: B tương đương v⃗₁,₂ = v⃗₁,₃ + v⃗₂,₃ (sai); C tương đương v⃗₂,₃ = v⃗₁,₂ + v⃗₂,₃ = v⃗₁,₃ (sai); D sai. Chọn A."
  },
  {
    "id": "ly-de-18-p57-1",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.57) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Một chiếc xe ô tô xuất phát từ A lúc 6 giờ sáng, chuyển động thẳng đều tới B, cách A 120 km. Biết xe tới B lúc 8 giờ 30 phút sáng, vận tốc của xe là",
    "options": [
      {
        "key": "A",
        "text": "50 km/h."
      },
      {
        "key": "B",
        "text": "45 km/h."
      },
      {
        "key": "C",
        "text": "48 km/h."
      },
      {
        "key": "D",
        "text": "60 km/h."
      }
    ],
    "correctKey": "C",
    "explanation": "Thời gian chuyển động Δt = 8 h 30 min - 6 h = 2,5 h. Vận tốc của xe: v = s/Δt = 120 / 2,5 = 48 km/h. Chọn C."
  },
  {
    "id": "ly-de-18-p57-2",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.57) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Phương trình chuyển động của một chất điểm có dạng: x = 5 + 60t (x: km, t: h). Chất điểm đó xuất phát từ điểm nào và chuyển động với vận tốc bằng bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "Từ điểm O, với vận tốc 5km/h."
      },
      {
        "key": "B",
        "text": "Từ điểm O, với vận tốc 60km/h."
      },
      {
        "key": "C",
        "text": "Từ điểm M, cách O là 5km, với vận tốc 5km/h."
      },
      {
        "key": "D",
        "text": "Từ điểm M, cách O là 5km, với vận tốc 60km/h."
      }
    ],
    "correctKey": "D",
    "explanation": "So sánh với x = x₀ + vt: x₀ = 5 km (xuất phát từ điểm M cách O một đoạn 5 km) và vận tốc v = 60 km/h. Chọn D."
  },
  {
    "id": "ly-de-18-p57-3",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.57) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Trong giờ học bơi, một bạn học sinh bơi trong bể bơi thiếu niên có chiều dài 30m. Bạn đó xuất phát từ đầu bể bơi đến cuối bể bơi và quay lại bơi tiếp về đầu bể mới nghỉ. Quãng đường bơi được và độ dịch chuyển của bạn đó.",
    "options": [
      {
        "key": "A",
        "text": "50m; 50m"
      },
      {
        "key": "B",
        "text": "59m; 25m."
      },
      {
        "key": "C",
        "text": "25m; 25m."
      },
      {
        "key": "D",
        "text": "60m; 0m"
      }
    ],
    "correctKey": "D",
    "explanation": "Quãng đường đi và về: s = 30 + 30 = 60 m. Do quay về đúng vị trí xuất phát ban đầu nên độ dịch chuyển d = 0 m. Chọn D."
  },
  {
    "id": "ly-de-18-p57-4",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.57) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Một chiếc thuyền chuyển động ngược dòng với vận tốc 14km/h so với mặt nước. Nước chảy với vận tốc 3km/h so với bờ. Vận tốc của thuyền so với bờ là.",
    "options": [
      {
        "key": "A",
        "text": "14km/h."
      },
      {
        "key": "B",
        "text": "17km/h."
      },
      {
        "key": "C",
        "text": "11km/h."
      },
      {
        "key": "D",
        "text": "3km/h"
      }
    ],
    "correctKey": "C",
    "explanation": "Vì thuyền đi ngược dòng nước nên v₁₃ = v₁₂ - v₂₃ = 14 - 3 = 11 km/h. Chọn C."
  },
  {
    "id": "ly-de-18-p57-5",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.57) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Hình vẽ dưới đây là đồ thị độ dịch chuyển – thời gian của một chiếc xe chạy từ A đến B trên một đường thẳng. Xe này có tốc độ là.",
    "options": [
      {
        "key": "A",
        "text": "30km/h."
      },
      {
        "key": "B",
        "text": "60km/h."
      },
      {
        "key": "C",
        "text": "15km/h."
      },
      {
        "key": "D",
        "text": "45km/h."
      }
    ],
    "correctKey": "A",
    "explanation": "Từ đồ thị: điểm A(t = 1 h; d = 30 km) và điểm B(t = 5 h; d = 150 km). Tốc độ của xe: v = Δd / Δt = (150 - 30) / (5 - 1) = 120 / 4 = 30 km/h. Chọn A.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 340 195\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <g stroke=\"#cbd5e1\" stroke-width=\"1\" stroke-dasharray=\"3,2\">\n          <line x1=\"100\" y1=\"35\" x2=\"100\" y2=\"160\"/><line x1=\"145\" y1=\"35\" x2=\"145\" y2=\"160\"/>\n          <line x1=\"190\" y1=\"35\" x2=\"190\" y2=\"160\"/><line x1=\"235\" y1=\"35\" x2=\"235\" y2=\"160\"/>\n          <line x1=\"280\" y1=\"35\" x2=\"280\" y2=\"160\"/>\n          <line x1=\"55\" y1=\"135\" x2=\"280\" y2=\"135\"/><line x1=\"55\" y1=\"110\" x2=\"280\" y2=\"110\"/>\n          <line x1=\"55\" y1=\"85\" x2=\"280\" y2=\"85\"/><line x1=\"55\" y1=\"60\" x2=\"280\" y2=\"60\"/>\n          <line x1=\"55\" y1=\"35\" x2=\"280\" y2=\"35\"/>\n        </g>\n        <line x1=\"55\" y1=\"160\" x2=\"310\" y2=\"160\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"314,160 306,156 306,164\" fill=\"#0f172a\"/>\n        <line x1=\"55\" y1=\"160\" x2=\"55\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"55,14 51,22 59,22\" fill=\"#0f172a\"/>\n        <text x=\"300\" y=\"178\" font-size=\"11\" font-weight=\"700\">t (h)</text>\n        <text x=\"10\" y=\"22\" font-size=\"11\" font-weight=\"700\">d (km)</text>\n        <text x=\"44\" y=\"173\" font-size=\"10\">O</text>\n        <text x=\"97\" y=\"175\" font-size=\"10\">1</text><text x=\"142\" y=\"175\" font-size=\"10\">2</text>\n        <text x=\"187\" y=\"175\" font-size=\"10\">3</text><text x=\"232\" y=\"175\" font-size=\"10\">4</text>\n        <text x=\"277\" y=\"175\" font-size=\"10\">5</text>\n        <text x=\"35\" y=\"139\" font-size=\"10\">30</text><text x=\"35\" y=\"114\" font-size=\"10\">60</text>\n        <text x=\"35\" y=\"89\" font-size=\"10\">90</text><text x=\"28\" y=\"64\" font-size=\"10\">120</text>\n        <text x=\"28\" y=\"39\" font-size=\"10\">150</text>\n        <line x1=\"100\" y1=\"135\" x2=\"280\" y2=\"35\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n        <circle cx=\"100\" cy=\"135\" r=\"4\" fill=\"#1d4ed8\"/><text x=\"86\" y=\"132\" font-size=\"11\" font-weight=\"800\" fill=\"#1d4ed8\">A</text>\n        <circle cx=\"280\" cy=\"35\" r=\"4\" fill=\"#dc2626\"/><text x=\"286\" y=\"34\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\">B</text>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-18-p57-6",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.57) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Cho một xe ô tô chạy trên một quãng đường trong 5h. Biết 2h đầu xe chạy với tốc độ trung bình 60km/h và 3h sau xe chạy với tốc độ trung bình 40km/h.Tính tốc độ trung bình của xe trong suốt thời gian chuyển động.",
    "options": [
      {
        "key": "A",
        "text": "48cm"
      },
      {
        "key": "B",
        "text": "40cm"
      },
      {
        "key": "C",
        "text": "35cm"
      },
      {
        "key": "D",
        "text": "42cm"
      }
    ],
    "correctKey": "A",
    "explanation": "Quãng đường 2 h đầu: s₁ = 60·2 = 120 km. Quãng đường 3 h sau: s₂ = 40·3 = 120 km. Tốc độ trung bình cả quãng đường: v_tb = (s₁ + s₂)/(t₁ + t₂) = (120 + 120)/5 = 48 km/h (lưu ý đề gốc in nhầm đơn vị 'cm' thay vì 'km/h'). Chọn A."
  },
  {
    "id": "ly-de-18-p57-7",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.57) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Một xe máy đang đứng yên, sau đó khởi động và bắt đầu tăng tốc. Nếu chọn chiều dương là chiều chuyển động của xe, nhận xét nào sau đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "a > 0, v > 0."
      },
      {
        "key": "B",
        "text": "a < 0, v < 0."
      },
      {
        "key": "C",
        "text": "a > 0, v < 0."
      },
      {
        "key": "D",
        "text": "a < 0, v > 0."
      }
    ],
    "correctKey": "A",
    "explanation": "Xe chuyển động theo chiều dương nên v > 0. Xe tăng tốc (chuyển động nhanh dần) nên gia tốc a cùng dấu với v, suy ra a > 0. Chọn A."
  },
  {
    "id": "ly-de-18-p57-8",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.57) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Trong công tốc tính vận tốc của chuyển động thẳng chậm dần đều: v = v₀ + at thì",
    "options": [
      {
        "key": "A",
        "text": "a luôn luôn dương"
      },
      {
        "key": "B",
        "text": "a luôn luôn cùng dấu với v."
      },
      {
        "key": "C",
        "text": "a luôn ngược dấu với v."
      },
      {
        "key": "D",
        "text": "v luôn luôn dương."
      }
    ],
    "correctKey": "C",
    "explanation": "Trong chuyển động thẳng chậm dần đều, gia tốc a luôn ngược dấu với vận tốc v (a·v < 0). Lưu ý đề gốc in 'công tốc' thay vì 'công thức'. Chọn C."
  },
  {
    "id": "ly-de-18-p57-9",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.57) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Công thức tính tầm ném xa của vật ném ngang là:",
    "options": [
      {
        "key": "A",
        "text": "L = v₀√(2h/g)."
      },
      {
        "key": "B",
        "text": "L = v₀√(h/g)."
      },
      {
        "key": "C",
        "text": "L = v₀√(2h)."
      },
      {
        "key": "D",
        "text": "L = v₀√(2g)."
      }
    ],
    "correctKey": "A",
    "explanation": "Thời gian rơi t = √(2h/g), tầm ném xa L = v₀·t = v₀√(2h/g). Chọn A."
  },
  {
    "id": "ly-de-18-p57-10",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.57) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Đồ thị nào sau đây là của chuyển động thẳng chậm dần đều?",
    "options": [
      {
        "key": "A",
        "text": "Đồ thị A (đường thẳng nằm ngang v = hằng số > 0)"
      },
      {
        "key": "B",
        "text": "Đồ thị B (đường thẳng đi lên từ v₀ > 0)"
      },
      {
        "key": "C",
        "text": "Đồ thị C (đường thẳng đi xuống từ v₀ > 0 đến trục t)"
      },
      {
        "key": "D",
        "text": "Đồ thị D (đường cong lõm giảm dần)"
      }
    ],
    "correctKey": "C",
    "explanation": "Trong chuyển động thẳng chậm dần đều với v₀ > 0 và a < 0, vận tốc giảm đều bậc nhất theo thời gian v = v₀ + at nên đồ thị (v - t) là đoạn thẳng xiên góc đi xuống về phía trục t (đồ thị C). Chọn C.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 560 135\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <g transform=\"translate(8,6)\">\n          <rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"112\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"22\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"48\" x2=\"104\" y2=\"48\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n          <text x=\"10\" y=\"22\" font-size=\"11\" font-weight=\"700\">v</text><text x=\"108\" y=\"84\" font-size=\"11\" font-weight=\"700\">t</text>\n          <text x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\">Hình A</text>\n        </g>\n        <g transform=\"translate(146,6)\">\n          <rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"112\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"22\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"62\" x2=\"100\" y2=\"26\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n          <text x=\"10\" y=\"22\" font-size=\"11\" font-weight=\"700\">v</text><text x=\"108\" y=\"84\" font-size=\"11\" font-weight=\"700\">t</text>\n          <text x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\">Hình B</text>\n        </g>\n        <g transform=\"translate(284,6)\">\n          <rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"112\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"22\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"30\" x2=\"96\" y2=\"90\" stroke=\"#dc2626\" stroke-width=\"2.4\"/>\n          <text x=\"10\" y=\"22\" font-size=\"11\" font-weight=\"700\">v</text><text x=\"108\" y=\"84\" font-size=\"11\" font-weight=\"700\">t</text>\n          <text x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\">Hình C</text>\n        </g>\n        <g transform=\"translate(422,6)\">\n          <rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"112\" y2=\"90\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <line x1=\"22\" y1=\"90\" x2=\"22\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n          <path d=\"M28 24 Q 44 76 102 82\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n          <text x=\"10\" y=\"22\" font-size=\"11\" font-weight=\"700\">v</text><text x=\"108\" y=\"84\" font-size=\"11\" font-weight=\"700\">t</text>\n          <text x=\"63\" y=\"113\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\">Hình D</text>\n        </g>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-18-p58-1",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.58) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Quỹ đạo của vật ném ngang trong hệ tọa độ Oxy là",
    "options": [
      {
        "key": "A",
        "text": "một nhánh của đường Parabol."
      },
      {
        "key": "B",
        "text": "đường thẳng đi qua gốc tọa độ."
      },
      {
        "key": "C",
        "text": "là đường thẳng vuông góc với trục Oy."
      },
      {
        "key": "D",
        "text": "là đường thẳng vuông góc với trục Ox."
      }
    ],
    "correctKey": "A",
    "explanation": "Phương trình quỹ đạo của vật ném ngang là y = (g / (2v₀²))·x² (với x ≥ 0), là một nhánh của đường parabol. Chọn A."
  },
  {
    "id": "ly-de-18-p58-2",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.58) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 21",
    "question": "Một xe mô tô đang chạy thẳng đều với vận tốc 10m/s thì tăng ga chuyển động thẳng nhanh dần đều. Biết rằng sau khi chạy được quãng đường 50 m thì ô tô đạt được vận tốc 20m/s Gia tốc của ô tô là",
    "options": [
      {
        "key": "A",
        "text": "0,5 m/s²"
      },
      {
        "key": "B",
        "text": "3m/s²."
      },
      {
        "key": "C",
        "text": "0,02 m/s²."
      },
      {
        "key": "D",
        "text": "0,04 m/s²."
      }
    ],
    "correctKey": "B",
    "explanation": "Áp dụng v² - v₀² = 2as ⇒ a = (20² - 10²) / (2·50) = (400 - 100) / 100 = 3 m/s². Chọn B."
  },
  {
    "id": "ly-de-18-p58-3",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.58) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 22",
    "question": "Phương trình của một vật chuyển động thẳng biến đổi đều là: x = 20t² + 40t + 6 (cm; s). Tính gia tốc và tính chất của chuyển động.",
    "options": [
      {
        "key": "A",
        "text": "40 cm/s²; vật chuyển động nhanh dần đều."
      },
      {
        "key": "B",
        "text": "30 cm/s²; vật chuyển động chậm dần đều."
      },
      {
        "key": "C",
        "text": "20 cm/s²; vật chuyển động nhanh dần đều."
      },
      {
        "key": "D",
        "text": "10 cm/s²; vật chuyển động chậm dần đều."
      }
    ],
    "correctKey": "A",
    "explanation": "So sánh với x = x₀ + v₀t + (1/2)at²: ta có v₀ = 40 cm/s và (1/2)a = 20 ⇒ a = 40 cm/s². Vì a·v₀ = 40·40 > 0 nên vật chuyển động thẳng nhanh dần đều. Chọn A."
  },
  {
    "id": "ly-de-18-p58-4",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.58) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 23",
    "question": "Một vật rơi tự do từ độ cao h xuống mặt đất mất 5s. Quãng đường vật rơi được trong 2s cuối cùng là lấy g= 10m/s²",
    "options": [
      {
        "key": "A",
        "text": "125 m."
      },
      {
        "key": "B",
        "text": "45 m."
      },
      {
        "key": "C",
        "text": "80 m."
      },
      {
        "key": "D",
        "text": "35 m."
      }
    ],
    "correctKey": "C",
    "explanation": "Quãng đường rơi trong 5 s: s₅ = (1/2)g·5² = 5·25 = 125 m. Quãng đường rơi trong 3 s đầu: s₃ = (1/2)g·3² = 5·9 = 45 m. Quãng đường rơi trong 2 s cuối cùng: Δs = s₅ - s₃ = 125 - 45 = 80 m. Chọn C."
  },
  {
    "id": "ly-de-18-p58-5",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.58) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 24",
    "question": "Chọn ý sai. Lực và phản lực",
    "options": [
      {
        "key": "A",
        "text": "là hai lực cân bằng"
      },
      {
        "key": "B",
        "text": "luôn xuất hiện đồng thời."
      },
      {
        "key": "C",
        "text": "cùng phương."
      },
      {
        "key": "D",
        "text": "cùng bản chất."
      }
    ],
    "correctKey": "A",
    "explanation": "Lực và phản lực đặt vào hai vật khác nhau nên không phải là hai lực cân bằng. Chọn A."
  },
  {
    "id": "ly-de-18-p58-6",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.58) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 25",
    "question": "Đại lượng đặc trưng cho mức quán tính của một vật là",
    "options": [
      {
        "key": "A",
        "text": "trọng lượng."
      },
      {
        "key": "B",
        "text": "khối lượng."
      },
      {
        "key": "C",
        "text": "vận tốc."
      },
      {
        "key": "D",
        "text": "lực."
      }
    ],
    "correctKey": "B",
    "explanation": "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật. Chọn B."
  },
  {
    "id": "ly-de-18-p58-7",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.58) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 26",
    "question": "Khi một xe buy tăng tốc đột ngột thì các hành khách:",
    "options": [
      {
        "key": "A",
        "text": "Dừng lại ngay"
      },
      {
        "key": "B",
        "text": "Ngã người về phía sau"
      },
      {
        "key": "C",
        "text": "Chúi người về phía trước"
      },
      {
        "key": "D",
        "text": "Ngả người sang bên cạnh."
      }
    ],
    "correctKey": "B",
    "explanation": "Do quán tính, khi xe buýt (đề in 'xe buy') tăng tốc đột ngột, phần chân chuyển động nhanh theo sàn xe trong khi thân trên vẫn giữ vận tốc cũ nên hành khách bị ngã người về phía sau. Chọn B."
  },
  {
    "id": "ly-de-18-p58-8",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.58) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 27",
    "question": "Một lực không đổi tác dụng vào một vật có khối lượng 2,5 kg làm vận tốc của nó tăng dần từ 2 m/s đến 6 m/s trong 2 s. Lực tác dụng vào vật có độ lớn bằng",
    "options": [
      {
        "key": "A",
        "text": "7,5 N."
      },
      {
        "key": "B",
        "text": "2,5 N."
      },
      {
        "key": "C",
        "text": "0,5 N."
      },
      {
        "key": "D",
        "text": "5 N"
      }
    ],
    "correctKey": "D",
    "explanation": "Gia tốc của vật: a = (v - v₀)/t = (6 - 2)/2 = 2 m/s². Độ lớn lực tác dụng: F = m·a = 2,5·2 = 5 N. Chọn D."
  },
  {
    "id": "ly-de-18-p58-9",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.58) • THPT Lạc Long Quân Bến Tre • Mã 01 • I. TRẮC NGHIỆM (7đ)",
    "partShort": "Đề 18 • TN",
    "type": "mcq",
    "numberLabel": "Câu 28",
    "question": "Lực F truyền cho vật khối lượng m₁ gia tốc 2 m/s² truyền cho vật khối lượng m₂ gia tốc 6m/s². Lực F sẽ truyền cho vật khối lượng m = m₁ + m₂ gia tốc",
    "options": [
      {
        "key": "A",
        "text": "1,5 m/s²."
      },
      {
        "key": "B",
        "text": "2 m/s²."
      },
      {
        "key": "C",
        "text": "1,5 m/s²."
      },
      {
        "key": "D",
        "text": "8 m/s²."
      }
    ],
    "correctKey": "A",
    "explanation": "Ta có m₁ = F/a₁ = F/2 và m₂ = F/a₂ = F/6 ⇒ m = m₁ + m₂ = F(1/2 + 1/6) = (2/3)F ⇒ a = F/m = 3/2 = 1,5 m/s². Lưu ý đề gốc in trùng giá trị 1,5 m/s² ở cả đáp án A và C; chọn A."
  },
  {
    "id": "ly-de-18-p58-10",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.58) • THPT Lạc Long Quân Bến Tre • Mã 01 • II. Phần tự luận ( 3 điểm)",
    "partShort": "Đề 18 • TL",
    "type": "short",
    "numberLabel": "Tự luận - a",
    "question": "Một ôtô đang chuyển động với tốc độ 10 m/s thì người lái xe hãm phanh cho ôtô chuyển động thẳng chậm dần đều. Sau khi đi thêm được 50 m thì ôtô dừng lại. Chọn gốc thời gian lúc bắt đầu hãm phanh, chiều dương cùng chiều chuyển động.\na/ Tính gia tốc của ôtô trong thời gian hãm phanh (1,25 điểm)",
    "acceptedAnswers": [
      "-1",
      "-1 m/s²",
      "-1 m/s^2",
      "-1m/s²",
      "-1m/s^2"
    ],
    "displayAnswer": "-1 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "Chọn chiều dương cùng chiều chuyển động: v₀ = 10 m/s, v = 0 m/s, s = d = 50 m. Áp dụng công thức v² - v₀² = 2as ⇒ 0² - 10² = 2·a·50 ⇒ 100a = -100 ⇒ a = -1 m/s².",
    "lead": "Phần tự luận (3 điểm) - Mã đề 01 (THPT Lạc Long Quân)"
  },
  {
    "id": "ly-de-18-p58-11",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.58) • THPT Lạc Long Quân Bến Tre • Mã 01 • II. Phần tự luận ( 3 điểm)",
    "partShort": "Đề 18 • TL",
    "type": "short",
    "numberLabel": "Tự luận - b",
    "question": "Một ôtô đang chuyển động với tốc độ 10 m/s thì người lái xe hãm phanh cho ôtô chuyển động thẳng chậm dần đều. Sau khi đi thêm được 50 m thì ôtô dừng lại. Chọn gốc thời gian lúc bắt đầu hãm phanh, chiều dương cùng chiều chuyển động.\nb/ Tính thời gian ôtô từ lúc hãm phanh đến lúc dừng lại (1,25 điểm)",
    "acceptedAnswers": [
      "10",
      "10 s",
      "10s"
    ],
    "displayAnswer": "10 s",
    "placeholder": "Nhập đáp án...",
    "explanation": "Từ v = v₀ + at với v₀ = 10 m/s, v = 0 m/s, a = -1 m/s² ⇒ 0 = 10 + (-1)·t ⇒ t = 10 s.",
    "lead": "Phần tự luận (3 điểm) - Mã đề 01 (THPT Lạc Long Quân)"
  },
  {
    "id": "ly-de-18-p58-12",
    "testGroup": "de-18",
    "part": "Đề 18 (Tr.58) • THPT Lạc Long Quân Bến Tre • Mã 01 • II. Phần tự luận ( 3 điểm)",
    "partShort": "Đề 18 • TL",
    "type": "short",
    "numberLabel": "Tự luận - c",
    "question": "Một ôtô đang chuyển động với tốc độ 10 m/s thì người lái xe hãm phanh cho ôtô chuyển động thẳng chậm dần đều. Sau khi đi thêm được 50 m thì ôtô dừng lại. Chọn gốc thời gian lúc bắt đầu hãm phanh, chiều dương cùng chiều chuyển động.\nc/ Tính quãng đường ôtô đi được trong giây thứ 4 kể từ lúc hãm phanh (0,5 điểm)",
    "acceptedAnswers": [
      "6,5",
      "6.5",
      "6,5 m",
      "6.5 m",
      "6,5m",
      "6.5m"
    ],
    "displayAnswer": "6,5 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "Vì thời gian dừng là 10 s > 4 s nên trong giây thứ 4 (từ t = 3 s đến t = 4 s) xe vẫn đang chuyển động chậm dần đều với a = -1 m/s². Quãng đường đi được trong 4 s đầu: s₄ = v₀·4 + (1/2)a·4² = 10·4 - 0,5·16 = 32 m. Quãng đường đi được trong 3 s đầu: s₃ = v₀·3 + (1/2)a·3² = 10·3 - 0,5·9 = 25,5 m. Quãng đường đi được trong giây thứ 4: Δs₄ = s₄ - s₃ = 32 - 25,5 = 6,5 m.",
    "lead": "Phần tự luận (3 điểm) - Mã đề 01 (THPT Lạc Long Quân)"
  },
  {
    "id": "ly-de-19-p59-1",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.59) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Gọi F₁, F₂ là độ lớn của 2 lực thành phần, F là độ lớn hợp lực của chúng. Câu nào sau đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "Trong mọi trường hợp, F thỏa mãn: |F₁ - F₂| ≤ F ≤ F₁ + F₂."
      },
      {
        "key": "B",
        "text": "F không bao giờ bằng F₁ hoặc F₂."
      },
      {
        "key": "C",
        "text": "Trong mọi trường hợp, F luôn luôn lớn hơn cả F₁ và F₂."
      },
      {
        "key": "D",
        "text": "F không bao giờ nhỏ hơn cả F₁ và F₂."
      }
    ],
    "correctKey": "A",
    "explanation": "Độ lớn hợp lực của hai lực đồng quy luôn thỏa mãn bất đẳng thức |F₁ - F₂| ≤ F ≤ F₁ + F₂. Chọn A."
  },
  {
    "id": "ly-de-19-p59-2",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.59) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Khối lượng được định nghĩa là đại lượng",
    "options": [
      {
        "key": "A",
        "text": "đặc trưng cho sự biến thiên nhanh hay chậm của vận tốc."
      },
      {
        "key": "B",
        "text": "đặc trưng cho mức quán tính của vật."
      },
      {
        "key": "C",
        "text": "tùy thuộc vào lượng vật chất chứa trong vật."
      },
      {
        "key": "D",
        "text": "đặc trưng cho sự biến thiên nhanh hay chậm của gia tốc."
      }
    ],
    "correctKey": "B",
    "explanation": "Khối lượng là đại lượng vật lí đặc trưng cho mức quán tính của vật (vật có khối lượng càng lớn thì mức quán tính càng lớn). Chọn B."
  },
  {
    "id": "ly-de-19-p59-3",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.59) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Vector vận tốc tức thời của một vật",
    "options": [
      {
        "key": "A",
        "text": "cùng phương, ngược chiều với chuyển động của vật."
      },
      {
        "key": "B",
        "text": "có phương hợp với hướng chuyển động 30° và cùng hướng chuyển động của vật."
      },
      {
        "key": "C",
        "text": "cùng phương, cùng chiều với chuyển động của vật."
      },
      {
        "key": "D",
        "text": "có phương hợp với hướng chuyển động 30° và ngược hướng chuyển động của vật."
      }
    ],
    "correctKey": "C",
    "explanation": "Vectơ vận tốc tức thời tại một thời điểm luôn có phương tiếp tuyến với quỹ đạo (cùng phương) và cùng chiều với chiều chuyển động của vật tại thời điểm đó. Chọn C."
  },
  {
    "id": "ly-de-19-p59-4",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.59) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Kết luận sai về ảnh hưởng của vật lí đến một số lĩnh vực trong đời sống và kĩ thuật:",
    "options": [
      {
        "key": "A",
        "text": "Vật lí là cơ sở công nghệ."
      },
      {
        "key": "B",
        "text": "Vật lý có ảnh hưởng to lớn đến cuộc sống con người."
      },
      {
        "key": "C",
        "text": "Vật lí đem lại cho con người những lợi ích tuyệt vời và không gây ra một ảnh hưởng xấu nào."
      },
      {
        "key": "D",
        "text": "Vật lí có quan hệ với mọi ngành khoa học và thường được coi là cơ sở của khoa học tự nhiên."
      }
    ],
    "correctKey": "C",
    "explanation": "Bên cạnh lợi ích to lớn, ứng dụng của vật lí nếu không được kiểm soát đúng cách vẫn có thể gây tác hại (như ô nhiễm môi trường, biến đổi khí hậu, vũ khí hủy diệt,...). Do đó C sai. Chọn C."
  },
  {
    "id": "ly-de-19-p59-5",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.59) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Một vật được ném xiên từ mặt đất hướng lên với vận tốc ban đầu 10 m/s theo phương hợp với phương ngang góc 30°. Cho g = 10 m/s², vật đạt đến độ cao cực đại là",
    "options": [
      {
        "key": "A",
        "text": "0,125 m."
      },
      {
        "key": "B",
        "text": "2,5 m."
      },
      {
        "key": "C",
        "text": "12,5 m."
      },
      {
        "key": "D",
        "text": "1,25 m."
      }
    ],
    "correctKey": "D",
    "explanation": "Thành phần vận tốc ban đầu theo phương thẳng đứng: v₀y = v₀·sin(30°) = 10·0,5 = 5 m/s. Độ cao cực đại: H = v₀y² / (2g) = 5² / (2·10) = 25 / 20 = 1,25 m. Chọn D."
  },
  {
    "id": "ly-de-19-p59-6",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.59) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Một vật có khối lượng m = 80 kg đang chuyển động với gia tốc có độ lớn a = 2,5 m/s². Hợp lực tác dụng lên vật có độ lớn bằng bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "400N."
      },
      {
        "key": "B",
        "text": "320 N."
      },
      {
        "key": "C",
        "text": "200 N."
      },
      {
        "key": "D",
        "text": "800 N."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định luật II Newton: F = m·a = 80 · 2,5 = 200 N. Chọn C."
  },
  {
    "id": "ly-de-19-p59-7",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.59) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Một vật đang chuyển động với vận tốc 3 m/s. Nếu bỗng nhiên các lực tác dụng lên nó mất đi thì:",
    "options": [
      {
        "key": "A",
        "text": "Vật tiếp tục chuyển động theo hướng cũ với vận tốc giảm xuống còn 1 m/s."
      },
      {
        "key": "B",
        "text": "Vật tiếp tục chuyển động theo hướng cũ với vận tốc 3 m/s."
      },
      {
        "key": "C",
        "text": "Vật dừng lại ngay."
      },
      {
        "key": "D",
        "text": "Vật đổi hướng chuyển động và tiếp tục chuyển động với tốc độ 3 m/s theo hướng mới."
      }
    ],
    "correctKey": "B",
    "explanation": "Theo định luật I Newton, khi không còn lực nào tác dụng lên vật, vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều theo hướng cũ với vận tốc không đổi là 3 m/s. Chọn B.",
    "lead": "Ghép phần dẫn ở cuối trang 59 và các phương án A–D ở đầu trang 60 (mã đề 102)."
  },
  {
    "id": "ly-de-19-p60-1",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.60) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Cho hai lực đồng quy có độ lớn F₁ = 12 N; F₂ = 16 N. Tìm hợp lực của hai lực khi chúng có phương hợp nhau một góc α = 90°?",
    "options": [
      {
        "key": "A",
        "text": "10√3 N."
      },
      {
        "key": "B",
        "text": "10N."
      },
      {
        "key": "C",
        "text": "20√3N."
      },
      {
        "key": "D",
        "text": "20 N."
      }
    ],
    "correctKey": "D",
    "explanation": "Hai lực vuông góc nhau (α = 90°) nên độ lớn hợp lực: F = √(F₁² + F₂²) = √(12² + 16²) = √(144 + 256) = √400 = 20 N. Chọn D."
  },
  {
    "id": "ly-de-19-p60-2",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.60) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Chọn câu sai:",
    "options": [
      {
        "key": "A",
        "text": "Tổng hợp các độ dịch chuyển bằng cách tổng hợp véc tơ."
      },
      {
        "key": "B",
        "text": "Độ dịch chuyển có độ lớn bằng quãng đường đi được của chất điểm."
      },
      {
        "key": "C",
        "text": "Chất điểm đi trên một đường thẳng rồi quay về vị trí ban đầu thì có độ dịch chuyển bằng không."
      },
      {
        "key": "D",
        "text": "Độ dịch chuyển là véc tơ cho biết độ dài và hướng sự thay đổi vị trí của vật."
      }
    ],
    "correctKey": "B",
    "explanation": "Độ lớn độ dịch chuyển chỉ bằng quãng đường đi được khi vật chuyển động thẳng và không đổi chiều; trong trường hợp tổng quát d ≤ s. Do đó B sai. Chọn B."
  },
  {
    "id": "ly-de-19-p60-3",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.60) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Chuyển động nào sau đây là chuyển động biến đổi?",
    "options": [
      {
        "key": "A",
        "text": "Chuyển động tròn đều."
      },
      {
        "key": "B",
        "text": "Chuyển động có độ dịch chuyển tăng đều theo thời gian."
      },
      {
        "key": "C",
        "text": "Chuyển động có độ dịch chuyển không đổi theo thời gian."
      },
      {
        "key": "D",
        "text": "Chuyển động có độ dịch chuyển giảm đều theo thời gian."
      }
    ],
    "correctKey": "A",
    "explanation": "Chuyển động biến đổi là chuyển động có vectơ vận tốc thay đổi (về độ lớn hoặc hướng). Trong chuyển động tròn đều, hướng của vectơ vận tốc luôn thay đổi nên đây là chuyển động biến đổi. Các phương án B, D là chuyển động thẳng đều và C là đứng yên. Chọn A."
  },
  {
    "id": "ly-de-19-p60-4",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.60) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Chọn phát biểu đúng:",
    "options": [
      {
        "key": "A",
        "text": "Vật không thể chuyển động ngược chiều với lực tác dụng lên nó."
      },
      {
        "key": "B",
        "text": "Khi không có lực tác dụng thì các vật sẽ đứng yên."
      },
      {
        "key": "C",
        "text": "Vật chịu tác dụng của một lực có độ lớn tăng dần thì chuyển động nhanh dần."
      },
      {
        "key": "D",
        "text": "Một vật có thể chịu tác dụng đồng thời của nhiều lực mà vẫn chuyển động thẳng đều."
      }
    ],
    "correctKey": "D",
    "explanation": "Theo định luật I Newton, nếu hợp lực của các lực tác dụng lên vật bằng 0 thì vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều. A sai (vật chậm dần chuyển động ngược chiều hợp lực), B sai (đang chuyển động thì tiếp tục thẳng đều), C sai (nếu lực ngược chiều chuyển động thì vật chậm dần). Chọn D."
  },
  {
    "id": "ly-de-19-p60-5",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.60) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Gia tốc là đại lượng cho biết sự thay đổi nhanh chậm của",
    "options": [
      {
        "key": "A",
        "text": "tốc độ."
      },
      {
        "key": "B",
        "text": "vận tốc."
      },
      {
        "key": "C",
        "text": "quãng đường."
      },
      {
        "key": "D",
        "text": "độ dời."
      }
    ],
    "correctKey": "B",
    "explanation": "Gia tốc là đại lượng vectơ đặc trưng cho sự thay đổi nhanh hay chậm của vận tốc (a⃗ = Δv⃗/Δt). Chọn B."
  },
  {
    "id": "ly-de-19-p60-6",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.60) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Công thức liên hệ giữa độ dịch chuyển, vận tốc và gia tốc của vật chuyển động thẳng nhanh dần đều là:",
    "options": [
      {
        "key": "A",
        "text": "v² - v₀² = ad (a và v₀ cùng dấu)."
      },
      {
        "key": "B",
        "text": "v² - v₀² = 2a (a và v₀ trái dấu)."
      },
      {
        "key": "C",
        "text": "v - v₀ = 2ad (a và v₀ cùng dấu)."
      },
      {
        "key": "D",
        "text": "v² - v₀² = 2ad (a và v₀ cùng dấu)."
      }
    ],
    "correctKey": "D",
    "explanation": "Công thức độc lập thời gian là v² - v₀² = 2ad; trong chuyển động thẳng nhanh dần đều thì a và v₀ cùng dấu (a·v₀ > 0). Chọn D."
  },
  {
    "id": "ly-de-19-p60-7",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.60) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM 7 ĐIỂM",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Chọn ý sai. Lực và phản lực",
    "options": [
      {
        "key": "A",
        "text": "là hai lực cân bằng."
      },
      {
        "key": "B",
        "text": "tác dụng lên hai vật."
      },
      {
        "key": "C",
        "text": "cùng phương."
      },
      {
        "key": "D",
        "text": "luôn xuất hiện đồng thời."
      }
    ],
    "correctKey": "A",
    "explanation": "Lực và phản lực đặt vào hai vật khác nhau nên không thể triệt tiêu nhau và không phải là hai lực cân bằng. Chọn A."
  },
  {
    "id": "ly-de-19-p61-1",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.61) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Đồ thị độ dịch chuyển – thời gian chuyển động của một vật có dạng như hình vẽ. Vật đứng yên trong khoảng thời gian nào?",
    "options": [
      {
        "key": "A",
        "text": "từ 0 đến t₁."
      },
      {
        "key": "B",
        "text": "từ t₂ đến t₃."
      },
      {
        "key": "C",
        "text": "từ t₁ đến t₂."
      },
      {
        "key": "D",
        "text": "từ 0 đến t₁ và từ t₂ đến t₃."
      }
    ],
    "correctKey": "C",
    "explanation": "Trên đồ thị d-t, vật đứng yên ở đoạn nằm ngang song song với trục t (thông thường là từ t₁ đến t₂ — đối chiếu hình gốc Trang 61).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"48.0\" y1=\"22\" x2=\"48.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"107.1\" y1=\"22\" x2=\"107.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"195.8\" y1=\"22\" x2=\"195.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"272.6\" y1=\"22\" x2=\"272.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"44\" y1=\"186.0\" x2=\"324\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"328,186.0 320,182.5 320,189.5\" fill=\"#0f172a\"/><line x1=\"48.0\" y1=\"190\" x2=\"48.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"48.0,10 44.5,18 51.5,18\" fill=\"#0f172a\"/><text x=\"318\" y=\"201.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t</text><text x=\"34.0\" y=\"18\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d</text><line x1=\"48.0\" y1=\"183.0\" x2=\"48.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"48.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"107.1\" y1=\"183.0\" x2=\"107.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"107.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₁</text><line x1=\"195.8\" y1=\"183.0\" x2=\"195.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"195.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₂</text><line x1=\"272.6\" y1=\"183.0\" x2=\"272.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"272.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₃</text><line x1=\"107.1\" y1=\"65.7\" x2=\"107.1\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"107.1\" y1=\"65.7\" x2=\"48.0\" y2=\"65.7\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"195.8\" y1=\"65.7\" x2=\"195.8\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><line x1=\"195.8\" y1=\"65.7\" x2=\"48.0\" y2=\"65.7\" stroke=\"#64748b\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/><polyline points=\"48.0,186.0 107.1,65.7 195.8,65.7 272.6,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"48.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"107.1\" cy=\"65.7\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"195.8\" cy=\"65.7\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"272.6\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ly-de-19-p61-2",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.61) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Một vật được ném ngang từ độ cao h với vận tốc v₀. Bỏ qua sức cản của không khí. Tầm xa của vật là?",
    "options": [
      {
        "key": "A",
        "text": "v₀√(h/g)."
      },
      {
        "key": "B",
        "text": "v₀√(2h/g)."
      },
      {
        "key": "C",
        "text": "v₀·(2h/g)."
      },
      {
        "key": "D",
        "text": "v₀²/(2g)."
      }
    ],
    "correctKey": "B",
    "explanation": "Công thức tầm xa vật ném ngang: L = v₀√(2h/g)."
  },
  {
    "id": "ly-de-19-p61-3",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.61) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Một vật chuyển động thẳng chậm dần theo chiều dương. Hỏi chiều của vectơ gia tốc như thế nào?",
    "options": [
      {
        "key": "A",
        "text": "a⃗ cùng chiều với vận tốc."
      },
      {
        "key": "B",
        "text": "a⃗ ngược chiều dương."
      },
      {
        "key": "C",
        "text": "a⃗ hướng theo chiều dương."
      },
      {
        "key": "D",
        "text": "không xác định được."
      }
    ],
    "correctKey": "B",
    "explanation": "Vật đi theo chiều dương và chậm dần nên a⃗ ngược chiều vận tốc ⇒ a⃗ ngược chiều dương."
  },
  {
    "id": "ly-de-19-p61-4",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.61) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Một vật rơi tự do khi chạm đất thì vật đạt vận tốc 40 m/s. Hỏi vật được thả rơi từ độ cao nào? Biết g = 10 m/s².",
    "options": [
      {
        "key": "A",
        "text": "70 m."
      },
      {
        "key": "B",
        "text": "60 m."
      },
      {
        "key": "C",
        "text": "80 m."
      },
      {
        "key": "D",
        "text": "20 m."
      }
    ],
    "correctKey": "C",
    "explanation": "h = v² / (2g) = 40² / 20 = 80 m."
  },
  {
    "id": "ly-de-19-p61-5",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.61) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Chọn ý sai. Vật rơi tự do:",
    "options": [
      {
        "key": "A",
        "text": "khi rơi trong không khí."
      },
      {
        "key": "B",
        "text": "có chiều chuyển động hướng từ trên xuống dưới."
      },
      {
        "key": "C",
        "text": "chuyển động thẳng nhanh dần đều."
      },
      {
        "key": "D",
        "text": "có phương chuyển động là phương thẳng đứng."
      }
    ],
    "correctKey": "A",
    "explanation": "Vật rơi trong không khí còn chịu lực cản không khí, chỉ coi là rơi tự do trong chân không hoặc khi lực cản rất nhỏ so với trọng lực."
  },
  {
    "id": "ly-de-19-p61-6",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.61) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Đối tượng nghiên cứu chủ yếu của Vật lí gồm:",
    "options": [
      {
        "key": "A",
        "text": "các hiện tượng tự nhiên."
      },
      {
        "key": "B",
        "text": "các dạng vận động của vật chất, năng lượng."
      },
      {
        "key": "C",
        "text": "các chuyển động cơ học và năng lượng."
      },
      {
        "key": "D",
        "text": "vật chất và năng lượng."
      }
    ],
    "correctKey": "B",
    "explanation": "Đối tượng nghiên cứu của Vật lí là các dạng vận động của vật chất và năng lượng."
  },
  {
    "id": "ly-de-19-p61-7",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.61) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 21",
    "question": "Biết vận tốc của ca nô so với mặt nước đứng yên là 10 m/s, vận tốc của dòng nước so với bờ là 4 m/s. Vận tốc của ca nô so với bờ khi ca nô đi xuôi dòng là:",
    "options": [
      {
        "key": "A",
        "text": "9 m/s."
      },
      {
        "key": "B",
        "text": "6 m/s."
      },
      {
        "key": "C",
        "text": "5 m/s."
      },
      {
        "key": "D",
        "text": "14 m/s."
      }
    ],
    "correctKey": "D",
    "explanation": "Đi xuôi dòng: v = 10 + 4 = 14 m/s."
  },
  {
    "id": "ly-de-19-p61-8",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.61) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 22",
    "question": "Công thức nào sau đây là công thức cộng vận tốc?",
    "options": [
      {
        "key": "A",
        "text": "v⃗₂₃ = v⃗₁₂ + v⃗₁₃."
      },
      {
        "key": "B",
        "text": "v⃗₁₃ = 2(v⃗₁₂ + v⃗₂₃)."
      },
      {
        "key": "C",
        "text": "v⃗₁₂ = v⃗₁₃ + v⃗₂₃."
      },
      {
        "key": "D",
        "text": "v⃗₁₃ = v⃗₁₂ + v⃗₂₃."
      }
    ],
    "correctKey": "D",
    "explanation": "Công thức cộng vận tốc chuẩn: v⃗₁₃ = v⃗₁₂ + v⃗₂₃."
  },
  {
    "id": "ly-de-19-p61-9",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.61) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 23",
    "question": "Độ lớn của độ dịch chuyển và quãng đường đi được bằng nhau trong chuyển động nào?",
    "options": [
      {
        "key": "A",
        "text": "Chuyển động thẳng và không đổi chiều."
      },
      {
        "key": "B",
        "text": "Chuyển động tròn."
      },
      {
        "key": "C",
        "text": "Chuyển động cong bất kì."
      },
      {
        "key": "D",
        "text": "Chuyển động thẳng và chỉ đổi chiều 1 lần."
      }
    ],
    "correctKey": "A",
    "explanation": "Chuyển động thẳng và không đổi chiều thì s = |d|."
  },
  {
    "id": "ly-de-19-p61-10",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.61) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 24",
    "question": "Một vật rơi tự do từ độ cao 45 m so với mặt đất. Lấy g = 10 m/s². Thời gian rơi của vật là:",
    "options": [
      {
        "key": "A",
        "text": "3 s."
      },
      {
        "key": "B",
        "text": "9 s."
      },
      {
        "key": "C",
        "text": "4,5 s."
      },
      {
        "key": "D",
        "text": "2,5 s."
      }
    ],
    "correctKey": "A",
    "explanation": "t = √(2×45/10) = 3 s."
  },
  {
    "id": "ly-de-19-p62-1",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.62) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 25",
    "question": "Hai lực cân bằng là hai lực:",
    "options": [
      {
        "key": "A",
        "text": "bằng nhau về độ lớn, ngược chiều và tác dụng vào hai vật khác nhau."
      },
      {
        "key": "B",
        "text": "bằng nhau về độ lớn, cùng chiều và tác dụng vào một vật."
      },
      {
        "key": "C",
        "text": "tác dụng đồng thời vào một vật thì không gây ra gia tốc cho vật."
      },
      {
        "key": "D",
        "text": "bằng nhau về độ lớn và tác dụng vào hai vật khác nhau."
      }
    ],
    "correctKey": "C",
    "explanation": "Hai lực cân bằng có hợp lực bằng 0 nên tác dụng đồng thời vào một vật không gây ra gia tốc cho vật."
  },
  {
    "id": "ly-de-19-p62-2",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.62) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 26",
    "question": "Chuyển động thẳng chậm dần đều là chuyển động có:",
    "options": [
      {
        "key": "A",
        "text": "Độ lớn vận tốc giảm đều, gia tốc giảm đều."
      },
      {
        "key": "B",
        "text": "Độ lớn vận tốc không đổi, gia tốc giảm đều."
      },
      {
        "key": "C",
        "text": "Độ lớn vận tốc giảm đều, gia tốc không đổi."
      },
      {
        "key": "D",
        "text": "Độ lớn vận tốc không đổi, gia tốc không đổi."
      }
    ],
    "correctKey": "C",
    "explanation": "Chuyển động thẳng chậm dần đều có độ lớn vận tốc giảm đều theo thời gian và gia tốc không đổi."
  },
  {
    "id": "ly-de-19-p62-3",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.62) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 27",
    "question": "Gọi Ā là giá trị trung bình, ΔA' là sai số dụng cụ, ΔĀ là sai số ngẫu nhiên, ΔA là sai số tuyệt đối. Sai số tỉ đối của phép đo là:",
    "options": [
      {
        "key": "A",
        "text": "δA = (ΔĀ / Ā)·100%."
      },
      {
        "key": "B",
        "text": "δA = (ΔA' / Ā)·100%."
      },
      {
        "key": "C",
        "text": "δA = (Ā / ΔĀ)·100%."
      },
      {
        "key": "D",
        "text": "δA = (ΔA / Ā)·100%."
      }
    ],
    "correctKey": "D",
    "explanation": "Sai số tỉ đối δA = (ΔA / Ā)·100% (chọn đúng phương án viết ΔA/Ā·100% trên Trang 62)."
  },
  {
    "id": "ly-de-19-p62-4",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.62) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • I. PHẦN TRẮC NGHIỆM (7 ĐIỂM)",
    "partShort": "Đề 19 • TN",
    "type": "mcq",
    "numberLabel": "Câu 28",
    "question": "Kí hiệu “+” hoặc màu đỏ mô tả:",
    "options": [
      {
        "key": "A",
        "text": "Cực dương."
      },
      {
        "key": "B",
        "text": "Đầu vào."
      },
      {
        "key": "C",
        "text": "Cực âm."
      },
      {
        "key": "D",
        "text": "Đầu ra."
      }
    ],
    "correctKey": "A",
    "explanation": "Dấu “+” hoặc màu đỏ dùng để kí hiệu cực dương của nguồn/thiết bị điện."
  },
  {
    "id": "ly-de-19-p62-5",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.62) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • II. PHẦN TỰ LUẬN (3 ĐIỂM)",
    "partShort": "Đề 19 • TL",
    "type": "short",
    "numberLabel": "Bài 1a",
    "question": "Một ô tô đang chuyển động với vận tốc là 36 km/h thì hãm phanh, sau 20s thì ô tô dừng lại. Tính gia tốc của ô tô (đơn vị m/s²)?",
    "acceptedAnswers": [
      "-0.5",
      "-0,5",
      "-0.5 m/s²",
      "-0,5 m/s²",
      "0.5",
      "0,5"
    ],
    "displayAnswer": "-0,5 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "v₀ = 36 km/h = 10 m/s; v = 0; t = 20 s => a = (0 - 10)/20 = -0,5 m/s²."
  },
  {
    "id": "ly-de-19-p62-6",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.62) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • II. PHẦN TỰ LUẬN (3 ĐIỂM)",
    "partShort": "Đề 19 • TL",
    "type": "short",
    "numberLabel": "Bài 1b",
    "question": "Tiếp Bài 1 (v₀ = 36 km/h = 10 m/s, hãm phanh sau 20s dừng lại): Tính quãng đường ô tô đi được đến khi dừng lại (đơn vị m)?",
    "acceptedAnswers": [
      "100",
      "100 m"
    ],
    "displayAnswer": "100 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "s = v₀t + 0,5at² = 10×20 + 0,5×(-0,5)×20² = 100 m."
  },
  {
    "id": "ly-de-19-p62-7",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.62) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • II. PHẦN TỰ LUẬN (3 ĐIỂM)",
    "partShort": "Đề 19 • TL",
    "type": "short",
    "numberLabel": "Bài 2",
    "question": "Một vật được ném từ độ cao h so với mặt đất với vận tốc ban đầu 20 m/s theo phương nằm ngang. Bỏ qua sức cản của không khí, lấy g = 10 m/s². Biết tầm ném xa của vật là 60 m. Tính độ cao h (đơn vị m)?",
    "acceptedAnswers": [
      "45",
      "45 m"
    ],
    "displayAnswer": "45 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "t = L / v₀ = 60 / 20 = 3 s => h = 0,5×g×t² = 0,5×10×9 = 45 m."
  },
  {
    "id": "ly-de-19-p62-8",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.62) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • II. PHẦN TỰ LUẬN (3 ĐIỂM)",
    "partShort": "Đề 19 • TL",
    "type": "short",
    "numberLabel": "Bài 3",
    "question": "Một con nhện đang treo mình dưới một sợi tơ theo phương thẳng đứng thì bị một cơn gió thổi theo phương ngang làm dây treo lệch đi so với phương thẳng đứng một góc 30°. Biết trọng lượng của con nhện là P = 0,05 N. Xác định độ lớn của lực mà gió tác dụng lên con nhện khi nó ở vị trí cân bằng (đơn vị N, làm tròn 4 chữ số thập phân)?",
    "acceptedAnswers": [
      "0.0289",
      "0,0289",
      "0.029",
      "0,029",
      "0.05/√3",
      "0,05/√3",
      "0,0289 N (0,05/√3 N)",
      "0.0289 N (0.05/√3 N)"
    ],
    "displayAnswer": "0,0289 N (0,05/√3 N)",
    "placeholder": "Nhập đáp án...",
    "explanation": "F = P·tan(30°) = 0,05 / √3 ≈ 0,0289 N.",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 flex justify-center\">\n      <svg viewBox=\"0 0 210 155\" class=\"w-48 h-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <defs>\n          <marker id=\"arr-sp\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\">\n            <path d=\"M 0 1.5 L 10 5 L 0 8.5 z\" fill=\"#dc2626\"/>\n          </marker>\n        </defs>\n        <line x1=\"35\" y1=\"18\" x2=\"105\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n        <line x1=\"70\" y1=\"18\" x2=\"70\" y2=\"110\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/>\n        <line x1=\"70\" y1=\"18\" x2=\"118\" y2=\"96\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n        <text x=\"76\" y=\"64\" font-size=\"11\" font-weight=\"800\">30°</text>\n        <circle cx=\"118\" cy=\"96\" r=\"5\" fill=\"#0f172a\"/>\n        <line x1=\"118\" y1=\"96\" x2=\"178\" y2=\"96\" stroke=\"#dc2626\" stroke-width=\"2.2\" marker-end=\"url(#arr-sp)\"/>\n        <text x=\"166\" y=\"88\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">F</text>\n        <line x1=\"118\" y1=\"96\" x2=\"118\" y2=\"146\" stroke=\"#dc2626\" stroke-width=\"2.2\" marker-end=\"url(#arr-sp)\"/>\n        <text x=\"126\" y=\"142\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">P</text>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-19-p62-9",
    "testGroup": "de-19",
    "part": "Đề 19 (Tr.62) • THPT Lương Ngọc Quyến Thái Nguyên • Mã 102 • II. PHẦN TỰ LUẬN (3 ĐIỂM)",
    "partShort": "Đề 19 • TL",
    "type": "short",
    "numberLabel": "Bài 4",
    "question": "Dưới tác dụng của một lực F (có độ lớn F không đổi) theo phương ngang, xe chuyển động không vận tốc đầu và đi được quãng đường 2,5 m trong thời gian t. Nếu giữ nguyên lực F nhưng đặt thêm vật khối lượng 250 g lên xe thì xe chỉ đi được quãng đường 2 m trong thời gian t. Bỏ qua ma sát, tính khối lượng của xe (đơn vị kg)?",
    "acceptedAnswers": [
      "1",
      "1 kg",
      "1000 g"
    ],
    "displayAnswer": "1 kg",
    "placeholder": "Nhập đáp án...",
    "explanation": "s₁/s₂ = a₁/a₂ = (m + 0,25)/m => 2,5/2 = (m + 0,25)/m => 1,25m = m + 0,25 => m = 1 kg."
  },
  {
    "id": "ly-de-20-p63-1",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.63) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Chọn phát biểu sai khi nói về độ dịch chuyển?",
    "options": [
      {
        "key": "A",
        "text": "Độ dịch chuyển được biểu diễn bằng một mũi tên, nối vị trí đầu và vị trí cuối của chuyển động, có độ dài tỉ lệ với độ lớn của độ dịch chuyển."
      },
      {
        "key": "B",
        "text": "Độ dịch chuyển là một đại lượng vectơ."
      },
      {
        "key": "C",
        "text": "Độ dịch chuyển và quãng đường đi được có thể bằng nhau trong trường hợp đặc biệt"
      },
      {
        "key": "D",
        "text": "Độ dịch chuyển chỉ cho biết độ dài, không cho biết hướng của sự thay đổi vị trí."
      }
    ],
    "correctKey": "D",
    "explanation": "Độ dịch chuyển cho biết CẢ độ dài và hướng của sự thay đổi vị trí."
  },
  {
    "id": "ly-de-20-p63-2",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.63) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Trong công thức vận tốc của chuyển động nhanh dần đều v = v₀ + at thì:",
    "options": [
      {
        "key": "A",
        "text": "a luôn luôn dương."
      },
      {
        "key": "B",
        "text": "a luôn ngược dấu với v."
      },
      {
        "key": "C",
        "text": "a luôn cùng dấu với v."
      },
      {
        "key": "D",
        "text": "v luôn luôn dương."
      }
    ],
    "correctKey": "C",
    "explanation": "Chuyển động nhanh dần đều thì a luôn cùng dấu với v."
  },
  {
    "id": "ly-de-20-p63-3",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.63) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Vectơ gia tốc của chuyển động thẳng biến đổi đều:",
    "options": [
      {
        "key": "A",
        "text": "có độ lớn không đổi."
      },
      {
        "key": "B",
        "text": "có phương vuông góc với vectơ vận tốc."
      },
      {
        "key": "C",
        "text": "cùng hướng với vectơ vận tốc."
      },
      {
        "key": "D",
        "text": "ngược hướng với vectơ vận tốc."
      }
    ],
    "correctKey": "A",
    "explanation": "Vectơ gia tốc có phương, chiều và độ lớn không đổi."
  },
  {
    "id": "ly-de-20-p63-4",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.63) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Trang phục của các nhà du hành vũ trụ có khối lượng khoảng 50 kg tức là có trọng lượng khoảng 490 N khi ở trên Trái Đất. Tại sao họ vẫn có thể di chuyển dễ dàng trên Mặt Trăng?",
    "options": [
      {
        "key": "A",
        "text": "Vì trên Mặt Trăng nhà du hành ở trạng thái không trọng lượng."
      },
      {
        "key": "B",
        "text": "Vì trên Mặt Trăng trọng lượng bộ trang phục lớn hơn nhiều lần."
      },
      {
        "key": "C",
        "text": "Vì trên Mặt Trăng trọng lượng bộ trang phục nhỏ hơn nhiều lần."
      },
      {
        "key": "D",
        "text": "Vì trên Mặt Trăng khối lượng bộ trang phục nhỏ hơn 50 kg."
      }
    ],
    "correctKey": "C",
    "explanation": "Gia tốc trọng trường trên Mặt Trăng nhỏ hơn trên Trái Đất khoảng 6 lần nên trọng lượng bộ trang phục nhỏ hơn nhiều lần (khối lượng không đổi)."
  },
  {
    "id": "ly-de-20-p63-5",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.63) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Đại lượng đặc trưng cho mức quán tính của một vật là:",
    "options": [
      {
        "key": "A",
        "text": "Vận tốc."
      },
      {
        "key": "B",
        "text": "Lực."
      },
      {
        "key": "C",
        "text": "Khối lượng."
      },
      {
        "key": "D",
        "text": "Trọng lượng."
      }
    ],
    "correctKey": "C",
    "explanation": "Khối lượng đặc trưng cho mức quán tính."
  },
  {
    "id": "ly-de-20-p63-6",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.63) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Một vật đang chuyển động với vận tốc 4 m/s. Nếu bỗng nhiên các lực tác dụng lên nó mất đi thì:",
    "options": [
      {
        "key": "A",
        "text": "vật tiếp tục chuyển động theo hướng cũ với vận tốc 4 m/s."
      },
      {
        "key": "B",
        "text": "vật đổi hướng chuyển động."
      },
      {
        "key": "C",
        "text": "vật dừng lại ngay."
      },
      {
        "key": "D",
        "text": "vật chuyển động chậm dần rồi dừng lại."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật I Newton, vật giữ nguyên hướng và vận tốc 4 m/s."
  },
  {
    "id": "ly-de-20-p63-7",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.63) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Đối tượng nghiên cứu của Vật lí gồm:",
    "options": [
      {
        "key": "A",
        "text": "Vật chất và năng lượng."
      },
      {
        "key": "B",
        "text": "Các hiện tượng tự nhiên."
      },
      {
        "key": "C",
        "text": "Các dạng vận động của vật chất và năng lượng."
      },
      {
        "key": "D",
        "text": "Các chuyển động cơ học và năng lượng."
      }
    ],
    "correctKey": "C",
    "explanation": "Các dạng vận động của vật chất và năng lượng."
  },
  {
    "id": "ly-de-20-p63-8",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.63) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Điều nào sau đây sai khi nói về đặc điểm của hai lực cân bằng?",
    "options": [
      {
        "key": "A",
        "text": "Cùng độ lớn."
      },
      {
        "key": "B",
        "text": "Cùng chiều."
      },
      {
        "key": "C",
        "text": "Ngược chiều."
      },
      {
        "key": "D",
        "text": "Cùng giá."
      }
    ],
    "correctKey": "B",
    "explanation": "Hai lực cân bằng phải ngược chiều nhau, không thể cùng chiều."
  },
  {
    "id": "ly-de-20-p63-9",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.63) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Phép đo của một đại lượng vật lý là:",
    "options": [
      {
        "key": "A",
        "text": "những sai sót gặp phải khi đo một đại lượng vật lý."
      },
      {
        "key": "B",
        "text": "sai số gặp phải khi dụng cụ đo một đại lượng vật lý."
      },
      {
        "key": "C",
        "text": "phép so sánh nó với một đại lượng cùng loại được quy ước làm đơn vị."
      },
      {
        "key": "D",
        "text": "những công cụ đo các đại lượng vật lý như thước, cân..."
      }
    ],
    "correctKey": "C",
    "explanation": "Định nghĩa phép đo đại lượng vật lí."
  },
  {
    "id": "ly-de-20-p63-10",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.63) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Cho đồ thị độ dịch chuyển – thời gian của một vật như hình. Chọn phát biểu đúng?",
    "options": [
      {
        "key": "A",
        "text": "Vật đang đứng yên."
      },
      {
        "key": "B",
        "text": "Vật đang chuyển động thẳng đều theo chiều dương."
      },
      {
        "key": "C",
        "text": "Vật chuyển động thẳng đều theo chiều dương rồi đổi chiều chuyển động ngược lại."
      },
      {
        "key": "D",
        "text": "Vật đang chuyển động thẳng đều theo chiều âm."
      }
    ],
    "correctKey": "A",
    "explanation": "Trên đồ thị d-t, đoạn nằm ngang d = const (> 0) ứng với vật đứng yên (không đổi vị trí theo thời gian).",
    "svgHtml": "\n    <div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\">\n      <svg viewBox=\"0 0 260 140\" class=\"w-full max-w-[240px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n        <line x1=\"40\" y1=\"115\" x2=\"235\" y2=\"115\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"238,115 230,111 230,119\" fill=\"#0f172a\"/>\n        <line x1=\"40\" y1=\"115\" x2=\"40\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n        <polygon points=\"40,14 36,22 44,22\" fill=\"#0f172a\"/>\n        <text x=\"230\" y=\"131\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">t</text>\n        <text x=\"24\" y=\"24\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">d</text>\n        <text x=\"27\" y=\"124\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">O</text>\n        <line x1=\"40\" y1=\"55\" x2=\"215\" y2=\"55\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n      </svg>\n    </div>\n  "
  },
  {
    "id": "ly-de-20-p64-1",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.64) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Có hai lực đồng quy có độ lớn bằng 9N và 11N. Trong số các giá trị sau đây, giá trị nào có thể là độ lớn của hợp lực?",
    "options": [
      {
        "key": "A",
        "text": "21 N."
      },
      {
        "key": "B",
        "text": "1,5 N."
      },
      {
        "key": "C",
        "text": "14 N."
      },
      {
        "key": "D",
        "text": "25 N."
      }
    ],
    "correctKey": "C",
    "explanation": "2 N ≤ F ≤ 20 N => chỉ có 14 N thỏa mãn."
  },
  {
    "id": "ly-de-20-p64-2",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.64) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Câu nào sau đây sai khi nói về lực căng dây?",
    "options": [
      {
        "key": "A",
        "text": "Lực căng dây có chiều hướng từ hai đầu vào phần giữa của dây."
      },
      {
        "key": "B",
        "text": "Lực căng dây có phương trùng với phương của sợi dây."
      },
      {
        "key": "C",
        "text": "Lực căng dây xuất hiện khi sợi dây bị kéo dãn."
      },
      {
        "key": "D",
        "text": "Lực căng dây cùng chiều với chiều của ngoại lực kéo dãn sợi dây."
      }
    ],
    "correctKey": "D",
    "explanation": "Lực căng dây ngược chiều với ngoại lực kéo dãn sợi dây."
  },
  {
    "id": "ly-de-20-p64-3",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.64) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Phát biểu nào sau đây sai khi nói về những quy tắc an toàn khi làm việc với phóng xạ?",
    "options": [
      {
        "key": "A",
        "text": "Tăng khoảng cách từ ta đến nguồn phóng xạ"
      },
      {
        "key": "B",
        "text": "Mang áo phòng hộ và không cần đeo mặt nạ"
      },
      {
        "key": "C",
        "text": "Đảm bảo che chắn những cơ quan trọng yếu của cơ thể"
      },
      {
        "key": "D",
        "text": "Giảm thời gian tiếp xúc với nguồn phóng xạ"
      }
    ],
    "correctKey": "B",
    "explanation": "Phải mang đầy đủ áo phòng hộ và mặt nạ/kính bảo hộ khi làm việc với nguồn phóng xạ."
  },
  {
    "id": "ly-de-20-p64-4",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.64) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Trong chuyển động thẳng đều véc tơ vận tốc tức thời và véc tơ vận tốc trung bình trong khoảng thời gian bất kỳ có",
    "options": [
      {
        "key": "A",
        "text": "Cùng phương, ngược chiều và độ lớn không bằng nhau."
      },
      {
        "key": "B",
        "text": "Cùng phương, cùng chiều và độ lớn không bằng nhau."
      },
      {
        "key": "C",
        "text": "Cùng phương, ngược chiều và độ lớn không bằng nhau."
      },
      {
        "key": "D",
        "text": "Cùng phương, cùng chiều và độ lớn bằng nhau."
      }
    ],
    "correctKey": "D",
    "explanation": "Chuyển động thẳng đều có vận tốc tức thời bằng vận tốc trung bình."
  },
  {
    "id": "ly-de-20-p64-5",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.64) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • A/ TRẮC NGHIỆM: (5.0 điểm)",
    "partShort": "Đề 20 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Cặp lực và phản lực trong định luật 3 Newton",
    "options": [
      {
        "key": "A",
        "text": "không cùng bản chất."
      },
      {
        "key": "B",
        "text": "tác dụng vào cùng một vật."
      },
      {
        "key": "C",
        "text": "cùng bản chất."
      },
      {
        "key": "D",
        "text": "bằng nhau về độ lớn nhưng không cùng giá."
      }
    ],
    "correctKey": "C",
    "explanation": "Cặp lực và phản lực luôn cùng bản chất."
  },
  {
    "id": "ly-de-20-p64-6",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.64) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • B/ TỰ LUẬN (5.0 điểm)",
    "partShort": "Đề 20 • TL",
    "type": "short",
    "numberLabel": "Bài 1a",
    "question": "Một vật được thả rơi tự do không vận tốc đầu từ độ cao h so với mặt đất. Khi vừa chạm đất, vật có tốc độ 60 m/s, lấy g = 10 m/s².\na. Tính h (đơn vị m)?",
    "acceptedAnswers": [
      "180",
      "180 m"
    ],
    "displayAnswer": "180 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "h = v² / (2g) = 3600 / 20 = 180 m."
  },
  {
    "id": "ly-de-20-p64-7",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.64) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • B/ TỰ LUẬN (5.0 điểm)",
    "partShort": "Đề 20 • TL",
    "type": "short",
    "numberLabel": "Bài 1b",
    "question": "Tiếp Bài 1 (h = 180 m, g = 10 m/s²):\nb. Tính độ cao của vật so với mặt đất sau khi rơi được 4s (đơn vị m)?",
    "acceptedAnswers": [
      "100",
      "100 m"
    ],
    "displayAnswer": "100 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "s = 0,5×10×4² = 80 m => h' = 180 - 80 = 100 m."
  },
  {
    "id": "ly-de-20-p64-8",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.64) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • B/ TỰ LUẬN (5.0 điểm)",
    "partShort": "Đề 20 • TL",
    "type": "short",
    "numberLabel": "Bài 2",
    "question": "Một vật được ném xiên từ mặt đất với vận tốc ban đầu có độ lớn 50m/s. Khi lên tới điểm cao nhất, vận tốc của vật có độ lớn là 40 m/s. Bỏ qua sức cản của không khí, lấy g = 10 m/s². Tính tầm xa của vật theo phương ngang (đơn vị m)?",
    "acceptedAnswers": [
      "240",
      "240 m"
    ],
    "displayAnswer": "240 m",
    "placeholder": "Nhập đáp án...",
    "explanation": "v_x = 40 m/s => v_0y = √(50² - 40²) = 30 m/s => T = 2×30/10 = 6 s => L = 40×6 = 240 m."
  },
  {
    "id": "ly-de-20-p64-9",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.64) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • B/ TỰ LUẬN (5.0 điểm)",
    "partShort": "Đề 20 • TL",
    "type": "short",
    "numberLabel": "Bài 3a",
    "question": "Một chiếc ô tô có khối lượng 5 tấn đang chuyển động thẳng đều với vận tốc 10 m/s thì bị hãm phanh chuyển động thẳng chậm dần đều sau 2,5s thì dừng lại kể từ lúc vừa hãm phanh.\na. Xác định gia tốc của vật (đơn vị m/s²)?",
    "acceptedAnswers": [
      "-4",
      "-4 m/s²",
      "4 m/s²"
    ],
    "displayAnswer": "-4 m/s²",
    "placeholder": "Nhập đáp án...",
    "explanation": "a = (0 - 10)/2,5 = -4 m/s²."
  },
  {
    "id": "ly-de-20-p64-10",
    "testGroup": "de-20",
    "part": "Đề 20 (Tr.64) • THPT Lương Thế Vinh Quảng Nam (2022–2023) • Mã 201 • B/ TỰ LUẬN (5.0 điểm)",
    "partShort": "Đề 20 • TL",
    "type": "short",
    "numberLabel": "Bài 3b",
    "question": "Tiếp Bài 3 (m = 5 tấn = 5000 kg, a = -4 m/s²):\nb. Tìm độ lớn lực hãm phanh (đơn vị N)?",
    "acceptedAnswers": [
      "20000",
      "20000 N",
      "-20000",
      "20 kN",
      "20000 N (20 kN)"
    ],
    "displayAnswer": "20000 N (20 kN)",
    "placeholder": "Nhập đáp án...",
    "explanation": "F_h = m.|a| = 5000×4 = 20000 N."
  }
];

  ly.questions = ly.questions.concat(DRIVE_QUESTIONS);
  ly.testGroupLabel = "Chọn bộ đề Vật Lí 10 (Đề cương + Đề 1 → Đề 20)";
  ly.defaultTestGroup = "all";
  ly.testGroups = [
  {
    "id": "all",
    "label": "Tất cả (Đề cương + 20 đề)"
  },
  {
    "id": "de-cuong",
    "label": "Đề cương gốc (77 câu)"
  },
  {
    "id": "de-1",
    "label": "Đề 1 • NK Đà Nẵng (101)"
  },
  {
    "id": "de-2",
    "label": "Đề 2 • NK Q.Nam (102)"
  },
  {
    "id": "de-3",
    "label": "Đề 3 • NK Q.Nam (107)"
  },
  {
    "id": "de-4",
    "label": "Đề 4 • NK Q.Nam (113)"
  },
  {
    "id": "de-5",
    "label": "Đề 5 • Đỗ Đăng Tuyển (1021)"
  },
  {
    "id": "de-6",
    "label": "Đề 6 • Quế Sơn (202)"
  },
  {
    "id": "de-7",
    "label": "Đề 7 • Phả Lại (102)"
  },
  {
    "id": "de-8",
    "label": "Đề 8 • Tân Thông Hội (101)"
  },
  {
    "id": "de-9",
    "label": "Đề 9 • Nam Đông Quan (101)"
  },
  {
    "id": "de-10",
    "label": "Đề 10 • Vĩnh Thạnh (201)"
  },
  {
    "id": "de-11",
    "label": "Đề 11 • Tam Đảo II (101)"
  },
  {
    "id": "de-12",
    "label": "Đề 12 • Võ Nguyên Giáp (001)"
  },
  {
    "id": "de-13",
    "label": "Đề 13 • L.N.Quyến (101)"
  },
  {
    "id": "de-14",
    "label": "Đề 14 • Lê Hồng Phong (072)"
  },
  {
    "id": "de-15",
    "label": "Đề 15 • Bình Chiểu (104)"
  },
  {
    "id": "de-16",
    "label": "Đề 16 • Thống Nhất A (101)"
  },
  {
    "id": "de-17",
    "label": "Đề 17 • Hồ Nghinh (101)"
  },
  {
    "id": "de-18",
    "label": "Đề 18 • Lạc Long Quân (01)"
  },
  {
    "id": "de-19",
    "label": "Đề 19 • L.N.Quyến (102)"
  },
  {
    "id": "de-20",
    "label": "Đề 20 • Lương Thế Vinh (201)"
  }
];
  ly.subtitle = "Đầy đủ Đề cương gốc (77 câu: Câu 1 → Câu 77) + Toàn bộ 20 Đề Kiểm Tra Cuối Kì I trích xuất nguyên văn từ 64 trang ảnh Drive vly (Trang 1 → 64, 541 câu/ý kèm đáp án & đồ thị SVG).";
})();
