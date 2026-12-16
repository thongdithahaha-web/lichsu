window.SUBJECT_DATA = window.SUBJECT_DATA || {};

(function () {
  const ly = window.SUBJECT_DATA.ly;
  if (!ly || !Array.isArray(ly.questions)) return;

  const IPCLASS_QUESTIONS = [
  {
    "id": "ip-ch1-b1-1-1",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Gia tốc là một đại lượng",
    "options": [
      {
        "key": "A",
        "text": "đại số, đặc trưng cho sự biến thiên nhanh hay chậm của chuyển động."
      },
      {
        "key": "B",
        "text": "đại số, đặc trưng cho tính không đổi của vận tốc."
      },
      {
        "key": "C",
        "text": "vectơ, đặc trưng cho sự biến thiên nhanh hay chậm của chuyển động."
      },
      {
        "key": "D",
        "text": "vectơ, đặc trưng cho sự biến thiên nhanh hay chậm của vận tốc."
      }
    ],
    "correctKey": "D",
    "explanation": "Gia tốc a⃗ = Δv⃗/Δt là đại lượng vectơ đặc trưng cho sự biến thiên nhanh hay chậm của vận tốc."
  },
  {
    "id": "ip-ch1-b1-1-2",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Một vật chuyển động thẳng, trong khoảng thời gian Δt, giá trị vận tốc của vật thay đổi từ v₁ đến v₂ thì giá trị gia tốc là",
    "options": [
      {
        "key": "A",
        "text": "a = Δt / (v₁ - v₂)."
      },
      {
        "key": "B",
        "text": "a = Δt / (v₂ - v₁)."
      },
      {
        "key": "C",
        "text": "a = (v₁ - v₂) / Δt."
      },
      {
        "key": "D",
        "text": "a = (v₂ - v₁) / Δt."
      }
    ],
    "correctKey": "D",
    "explanation": "Công thức định nghĩa giá trị gia tốc: a = Δv/Δt = (v₂ - v₁)/Δt."
  },
  {
    "id": "ip-ch1-b1-1-3",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Khi một vật chuyển động thẳng nhanh dần đều thì vận tốc và gia tốc luôn",
    "options": [
      {
        "key": "A",
        "text": "dương."
      },
      {
        "key": "B",
        "text": "âm."
      },
      {
        "key": "C",
        "text": "ngược dấu."
      },
      {
        "key": "D",
        "text": "cùng dấu."
      }
    ],
    "correctKey": "D",
    "explanation": "Chuyển động thẳng nhanh dần đều có a⃗ cùng chiều v⃗ nên tích a·v > 0 (a và v cùng dấu)."
  },
  {
    "id": "ip-ch1-b1-1-4",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Gia tốc của chuyển động thẳng nhanh dần đều",
    "options": [
      {
        "key": "A",
        "text": "có phương, chiều và độ lớn không đổi."
      },
      {
        "key": "B",
        "text": "chỉ có độ lớn không đổi."
      },
      {
        "key": "C",
        "text": "tăng đều theo thời gian."
      },
      {
        "key": "D",
        "text": "bao giờ cũng lớn hơn gia tốc của chuyển động chậm dần đều."
      }
    ],
    "correctKey": "A",
    "explanation": "Trong chuyển động thẳng biến đổi đều, vectơ gia tốc a⃗ có phương, chiều và độ lớn không đổi."
  },
  {
    "id": "ip-ch1-b1-1-5",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Trong công thức tính vận tốc của chuyển động thẳng nhanh dần đều v = v₀ + at, thì",
    "options": [
      {
        "key": "A",
        "text": "v luôn âm."
      },
      {
        "key": "B",
        "text": "a luôn âm."
      },
      {
        "key": "C",
        "text": "tích a.v luôn dương."
      },
      {
        "key": "D",
        "text": "tích a.v luôn âm"
      }
    ],
    "correctKey": "C",
    "explanation": "Trong chuyển động thẳng nhanh dần đều, a và v luôn cùng dấu nên tích a·v > 0."
  },
  {
    "id": "ip-ch1-b1-1-6",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Tìm phát biểu sai? Trong chuyển động thẳng nhanh dần đều thì",
    "options": [
      {
        "key": "A",
        "text": "vectơ gia tốc ngược chiều với vectơ vận tốc."
      },
      {
        "key": "B",
        "text": "tốc độ tức thời tăng theo hàm số bậc nhất của thời gian."
      },
      {
        "key": "C",
        "text": "quãng đường đi được tăng theo hàm số bậc hai của thời gian."
      },
      {
        "key": "D",
        "text": "gia tốc là đại lượng không đổi."
      }
    ],
    "correctKey": "A",
    "explanation": "Trong chuyển động thẳng nhanh dần đều, a⃗ cùng chiều với v⃗ (không phải ngược chiều)."
  },
  {
    "id": "ip-ch1-b1-1-7",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Trong chuyển động thẳng chậm dần đều thì",
    "options": [
      {
        "key": "A",
        "text": "gia tốc a < 0."
      },
      {
        "key": "B",
        "text": "vận tốc tức thời > 0."
      },
      {
        "key": "C",
        "text": "véc tơ gia tốc luôn cùng chiều véc tơ vận tốc."
      },
      {
        "key": "D",
        "text": "a > 0 nếu chọn chiều dương ngược chiều chuyển động."
      }
    ],
    "correctKey": "D",
    "explanation": "Trong chuyển động thẳng chậm dần đều, a⃗ ngược chiều v⃗; nếu chiều dương ngược chiều chuyển động (v < 0) thì a > 0."
  },
  {
    "id": "ip-ch1-b1-1-8",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Chuyển động nào sau đây là chuyển động thẳng chậm dần?",
    "options": [
      {
        "key": "A",
        "text": "Chuyển động của xe ô tô khi bắt đầu lăn bánh."
      },
      {
        "key": "B",
        "text": "Chuyển động của đầu kim đồng hồ."
      },
      {
        "key": "C",
        "text": "Chuyển động của xe buýt khi đi vào trạm dừng."
      },
      {
        "key": "D",
        "text": "Chuyển động của xe máy khi tắc đường."
      }
    ],
    "correctKey": "C",
    "explanation": "Xe buýt đi vào trạm dừng hãm phanh giảm tốc độ trên đoạn đường thẳng là chuyển động thẳng chậm dần."
  },
  {
    "id": "ip-ch1-b1-1-9",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Chuyển động thẳng biến đổi đều là chuyển động thẳng mà vận tốc có độ lớn",
    "options": [
      {
        "key": "A",
        "text": "tăng đều hoặc giảm đều theo thời gian."
      },
      {
        "key": "B",
        "text": "Tăng đều theo thời gian."
      },
      {
        "key": "C",
        "text": "giảm đều theo thời gian."
      },
      {
        "key": "D",
        "text": "không đổi theo thời gian."
      }
    ],
    "correctKey": "A",
    "explanation": "Chuyển động thẳng biến đổi đều gồm thẳng nhanh dần đều và thẳng chậm dần đều (độ lớn vận tốc tăng đều hoặc giảm đều theo thời gian)."
  },
  {
    "id": "ip-ch1-b1-1-10",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Đồ thị vận tốc theo thời gian của chuyển động thẳng nhanh dần đều với vận tốc ban đầu bằng không có dạng",
    "options": [
      {
        "key": "A",
        "text": "parabol."
      },
      {
        "key": "B",
        "text": "đường thẳng song song trục vận tốc."
      },
      {
        "key": "C",
        "text": "đường thẳng qua gốc toạ độ."
      },
      {
        "key": "D",
        "text": "đường thẳng song song trục thời gian."
      }
    ],
    "correctKey": "C",
    "explanation": "Với v₀ = 0, v = at nên đồ thị v–t là đường thẳng đi qua gốc tọa độ O (lưu ý đề ghi 'không có dạng' là lỗi diễn đạt trong bản gốc so với đáp án C)."
  },
  {
    "id": "ip-ch1-b1-1-11",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Chuyển động thẳng nhanh dần đều là chuyển động",
    "options": [
      {
        "key": "A",
        "text": "có vận tốc không đổi."
      },
      {
        "key": "B",
        "text": "có vận tốc giảm dần đều theo thời gian."
      },
      {
        "key": "C",
        "text": "thẳng, có vận tốc không đổi."
      },
      {
        "key": "D",
        "text": "thẳng, có vận tốc tăng dần đều theo thời gian."
      }
    ],
    "correctKey": "D",
    "explanation": "Chuyển động thẳng nhanh dần đều có quỹ đạo thẳng và độ lớn vận tốc tăng dần đều theo thời gian."
  },
  {
    "id": "ip-ch1-b1-1-12",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Một vật chuyển động với vận tốc đầu v₀, gia tốc của chuyển động là a. Công thức tính độ dịch chuyển sau thời gian t trong chuyển động thẳng biến đổi đều là",
    "options": [
      {
        "key": "A",
        "text": "d = v₀t + ½at²."
      },
      {
        "key": "B",
        "text": "d = v₀t + at²."
      },
      {
        "key": "C",
        "text": "d = v₀t + at."
      },
      {
        "key": "D",
        "text": "d = v₀t."
      }
    ],
    "correctKey": "A",
    "explanation": "Công thức độ dịch chuyển trong chuyển động thẳng biến đổi đều: d = v₀t + ½at²."
  },
  {
    "id": "ip-ch1-b1-1-13",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Chuyển động thẳng nhanh dần đều có đặc điểm",
    "options": [
      {
        "key": "A",
        "text": "a⃗ cùng chiều v⃗."
      },
      {
        "key": "B",
        "text": "a⃗ ngược chiều v⃗."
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
    "explanation": "Trong chuyển động thẳng nhanh dần đều, vectơ gia tốc a⃗ luôn cùng chiều với vectơ vận tốc v⃗."
  },
  {
    "id": "ip-ch1-b1-1-14",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Chọn câu sai? Trong chuyển động thẳng biến đổi đều thì",
    "options": [
      {
        "key": "A",
        "text": "quãng đường đi được trong những khoảng thời gian bằng nhau thì bằng nhau."
      },
      {
        "key": "B",
        "text": "vận tốc tức thời có độ lớn tăng đều hoặc giảm đều theo thời gian."
      },
      {
        "key": "C",
        "text": "vec-tơ gia tốc có thể cùng chiều hoặc ngược chiều với vec-tơ vận tốc."
      },
      {
        "key": "D",
        "text": "gia tốc có độ lớn không đổi."
      }
    ],
    "correctKey": "A",
    "explanation": "Quãng đường đi được trong những khoảng thời gian bằng nhau chỉ bằng nhau ở chuyển động thẳng đều; trong biến đổi đều thì thay đổi theo thời gian."
  },
  {
    "id": "ip-ch1-b1-1-15",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Chọn câu trả lời sai? Chuyển động thẳng nhanh dần đều là chuyển động có",
    "options": [
      {
        "key": "A",
        "text": "quỹ đạo là đường thẳng."
      },
      {
        "key": "B",
        "text": "vectơ gia tốc của vật có độ lớn là một hằng số."
      },
      {
        "key": "C",
        "text": "quãng đường đi được của vật luôn tỉ lệ thuận với thời gian vật đi."
      },
      {
        "key": "D",
        "text": "vận tốc có độ lớn tăng theo hàm bậc nhất đối với thời gian."
      }
    ],
    "correctKey": "C",
    "explanation": "Trong chuyển động thẳng nhanh dần đều, quãng đường là hàm bậc hai của thời gian (s = v₀t + ½at²), không tỉ lệ thuận với t."
  },
  {
    "id": "ip-ch1-b1-1-16",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Một vật chuyển động biến đổi với phương trình vận tốc v = 5 - 7t (m/s). Xét chuyển động của vật từ thời điểm ban đầu đến ngay trước khi vật đổi chiều chuyển động, nhận định nào sau đây là đúng khi nói về chuyển động của vật?",
    "options": [
      {
        "key": "A",
        "text": "Vật chuyển động thẳng chậm dần đều theo chiều dương với gia tốc có độ lớn 5 m/s²."
      },
      {
        "key": "B",
        "text": "Vật chuyển động thẳng nhanh dần đều theo chiều dương với gia tốc 5 m/s²."
      },
      {
        "key": "C",
        "text": "Vật chuyển động thẳng chậm dần đều theo chiều dương với gia tốc có độ lớn 7 m/s²."
      },
      {
        "key": "D",
        "text": "Vật chuyển động thẳng nhanh dần đều theo chiều dương với gia tốc có độ lớn 7 m/s²"
      }
    ],
    "correctKey": "C",
    "explanation": "Từ v = 5 - 7t suy ra v₀ = 5 m/s > 0 và a = -7 m/s² < 0. Vì a·v < 0 khi t < 5/7 s nên vật chuyển động thẳng chậm dần đều theo chiều dương với |a| = 7 m/s²."
  },
  {
    "id": "ip-ch1-b1-1-17",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Một ô tô đang chuyển động thẳng đều với tốc độ 5 m/s thì bắt đầu tăng tốc, chuyển động thẳng nhanh dần đều với gia tốc 1 m/s². Quãng đường ô tô đi được sau 10 s kể từ lúc bắt đầu tăng tốc là",
    "options": [
      {
        "key": "A",
        "text": "50 m."
      },
      {
        "key": "B",
        "text": "100 m."
      },
      {
        "key": "C",
        "text": "75 m."
      },
      {
        "key": "D",
        "text": "150 m."
      }
    ],
    "correctKey": "B",
    "explanation": "s = v₀t + ½at² = 5×10 + ½×1×10² = 50 + 50 = 100 m."
  },
  {
    "id": "ip-ch1-b1-1-18",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Một vật chuyển động thẳng nhanh dần đều có vận tốc đầu là 18 km/h. Trong giây thứ năm, vật đi được quãng đường là 5,9 m. Gia tốc của vật là",
    "options": [
      {
        "key": "A",
        "text": "0,2 m/s²."
      },
      {
        "key": "B",
        "text": "0,4 m/s²."
      },
      {
        "key": "C",
        "text": "0,3 m/s²."
      },
      {
        "key": "D",
        "text": "0,1 m/s²"
      }
    ],
    "correctKey": "A",
    "explanation": "v₀ = 18 km/h = 5 m/s. Quãng đường trong giây thứ 5: Δs₅ = s(5) - s(4) = v₀ + 4,5a = 5,9 ⇒ 5 + 4,5a = 5,9 ⇒ a = 0,2 m/s²."
  },
  {
    "id": "ip-ch1-b1-1-19",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Độ dịch chuyển của một vật dọc theo trục Ox có dạng: d = t² + √2·t + 1. Gia tốc của vật đó là",
    "options": [
      {
        "key": "A",
        "text": "√2 m/s²."
      },
      {
        "key": "B",
        "text": "1 m/s²."
      },
      {
        "key": "C",
        "text": "2 m/s²."
      },
      {
        "key": "D",
        "text": "0,5 m/s²."
      }
    ],
    "correctKey": "C",
    "explanation": "So sánh với d = ½at² + v₀t + d₀ ⇒ ½a = 1 ⇒ a = 2 m/s²."
  },
  {
    "id": "ip-ch1-b1-1-20",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Một vật chuyển động trên trục Ox với độ dịch chuyển d = 2t² - 12t, t tính bằng giây, d tính bằng mét. Tại t = 1 s vật đang chuyển động",
    "options": [
      {
        "key": "A",
        "text": "nhanh dần đều theo chiều dương trên trục Ox. Với vận tốc 12 m/s"
      },
      {
        "key": "B",
        "text": "chậm dần đều theo chiều âm trên trục Ox. Với vận tốc 14 m/s."
      },
      {
        "key": "C",
        "text": "chậm dần đều theo chiều âm trên trục Ox. Với vận tốc -8 m/s."
      },
      {
        "key": "D",
        "text": "chậm dần đều theo chiều dương trên trục Ox. Với vận tốc 8 m/s."
      }
    ],
    "correctKey": "C",
    "explanation": "Từ d = 2t² - 12t ⇒ v₀ = -12 m/s, a = 4 m/s². Tại t = 1 s: v = -12 + 4×1 = -8 m/s (< 0); a·v < 0 nên vật chuyển động chậm dần đều theo chiều âm."
  },
  {
    "id": "ip-ch1-b1-1-21",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 21",
    "question": "Đồ thị vận tốc – thời gian của một vật chuyển động thẳng như ở hình vẽ, quãng đường vật đi được trong 10 s đầu là",
    "options": [
      {
        "key": "A",
        "text": "100 m."
      },
      {
        "key": "B",
        "text": "50 m."
      },
      {
        "key": "C",
        "text": "300 m."
      },
      {
        "key": "D",
        "text": "200 m."
      }
    ],
    "correctKey": "B",
    "explanation": "Quãng đường bằng diện tích tam giác dưới đồ thị v–t từ t = 0 đến t = 10 s: s = ½×10×10 = 50 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"163.9\" y1=\"22\" x2=\"163.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"277.8\" y1=\"22\" x2=\"277.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"49.3\" x2=\"312\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"163.9\" y1=\"183.0\" x2=\"163.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"163.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"277.8\" y1=\"183.0\" x2=\"277.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"277.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"47.0\" y1=\"49.3\" x2=\"53.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"163.9\" y1=\"49.3\" x2=\"163.9\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"163.9\" y1=\"49.3\" x2=\"50.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 163.9,49.3 277.8,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"163.9\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"277.8\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-ch1-b1-1-22",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 22",
    "question": "Khi ô tô đang chạy với tốc độ 36 km/h trên đoạn đường thẳng thì người lái xe tăng ga và ô tô chuyển động nhanh dần đều. Sau 20 s, ô tô đạt tốc độ 50,4 km/h. Gia tốc a và tốc độ v của ô tô sau 40 s kể từ lúc bắt đầu tăng ga là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "a = 0,7 m/s²; v = 38 m/s."
      },
      {
        "key": "B",
        "text": "a = 0,2 m/s²; v = 18 m/s."
      },
      {
        "key": "C",
        "text": "a = 0,2 m/s²; v = 8 m/s."
      },
      {
        "key": "D",
        "text": "a = 1,4 m/s², v = 66 m/s."
      }
    ],
    "correctKey": "B",
    "explanation": "v₀ = 36 km/h = 10 m/s; v₂₀ = 50,4 km/h = 14 m/s ⇒ a = (14 - 10)/20 = 0,2 m/s². Sau 40 s: v = 10 + 0,2×40 = 18 m/s."
  },
  {
    "id": "ip-ch1-b1-1-23",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 23",
    "question": "Một vật (được coi là chất điểm) thực hiện chuyển động thẳng với phương trình vận tốc theo thời gian có dạng: v = 15 - 3t (m/s; s). Quãng đường mà vật đi được kể từ t = 0 đến khi v = 0 là",
    "options": [
      {
        "key": "A",
        "text": "37,5 m."
      },
      {
        "key": "B",
        "text": "2,5 m."
      },
      {
        "key": "C",
        "text": "22,5 m."
      },
      {
        "key": "D",
        "text": "33,3 m."
      }
    ],
    "correctKey": "A",
    "explanation": "Khi v = 0 ⇒ t = 5 s. Từ v² - v₀² = 2as ⇒ 0 - 15² = 2×(-3)×s ⇒ s = 37,5 m."
  },
  {
    "id": "ip-ch1-b1-1-24",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 24",
    "question": "Công thức nào dưới đây là công thức liên hệ giữa vận tốc, gia tốc và độ dịch chuyển của chuyển động thẳng biến đổi đều?",
    "options": [
      {
        "key": "A",
        "text": "v - v₀ = √(2ad)."
      },
      {
        "key": "B",
        "text": "v + v₀ = √(2ad)."
      },
      {
        "key": "C",
        "text": "v² - v₀² = 2ad."
      },
      {
        "key": "D",
        "text": "v² + v₀² = 2ad."
      }
    ],
    "correctKey": "C",
    "explanation": "Công thức độc lập với thời gian: v² - v₀² = 2ad."
  },
  {
    "id": "ip-ch1-b1-1-25",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 25",
    "question": "Trong các phương trình mô tả vận tốc v (m/s) của vật theo thời gian t (s) dưới đây, phương trình nào mô tả chuyển động thẳng biến đổi đều?",
    "options": [
      {
        "key": "A",
        "text": "v = 5t - 4."
      },
      {
        "key": "B",
        "text": "v = 6t² + 2t - 2"
      },
      {
        "key": "C",
        "text": "v = 7."
      },
      {
        "key": "D",
        "text": "v = 6t² - 2."
      }
    ],
    "correctKey": "A",
    "explanation": "Chuyển động thẳng biến đổi đều có vận tốc là hàm bậc nhất theo thời gian: v = v₀ + at (v = 5t - 4)."
  },
  {
    "id": "ip-ch1-b1-1-26",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 26",
    "question": "Chất điểm chuyển động thẳng nhanh dần đều có gia tốc a = 2 m/s² từ trạng thái đứng yên. Vận tốc của vật đạt được sau 3 s là",
    "options": [
      {
        "key": "A",
        "text": "2 m/s."
      },
      {
        "key": "B",
        "text": "5 m/s."
      },
      {
        "key": "C",
        "text": "1,5 m/s."
      },
      {
        "key": "D",
        "text": "6 m/s."
      }
    ],
    "correctKey": "D",
    "explanation": "v = v₀ + at = 0 + 2×3 = 6 m/s."
  },
  {
    "id": "ip-ch1-b1-1-27",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 27",
    "question": "Từ phương trình độ dịch chuyển - thời gian của một chuyển động thẳng biến đổi đều d = t² - 4t (d tính bằng m; t tính bằng s). Ta có",
    "options": [
      {
        "key": "A",
        "text": "gia tốc của chuyển động là 1 m/s²."
      },
      {
        "key": "B",
        "text": "vận tốc ban đầu là 1 m/s."
      },
      {
        "key": "C",
        "text": "vận tốc ban đầu là -4 m/s."
      },
      {
        "key": "D",
        "text": "gia tốc của chuyển động là -1 m/s²."
      }
    ],
    "correctKey": "C",
    "explanation": "So sánh d = v₀t + ½at² với d = t² - 4t ⇒ v₀ = -4 m/s và a = 2 m/s²."
  },
  {
    "id": "ip-ch1-b1-1-28",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 28",
    "question": "Tại một nơi có gia tốc trọng trường g, một vật có khối lượng m rơi tự do từ độ cao h xuống mặt đất. Ngay trước khi chạm đất vật đạt vận tốc",
    "options": [
      {
        "key": "A",
        "text": "v = mgh."
      },
      {
        "key": "B",
        "text": "v = 2√(gh)."
      },
      {
        "key": "C",
        "text": "v = √(2hg)."
      },
      {
        "key": "D",
        "text": "v = √(gh)."
      }
    ],
    "correctKey": "C",
    "explanation": "Từ v² - 0 = 2gh suy ra v = √(2gh)."
  },
  {
    "id": "ip-ch1-b1-1-29",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 29",
    "question": "Đồ thị nào sau đây không phải dạng đồ thị vận tốc - thời gian trong chuyển động thẳng biến đổi đều?",
    "options": [
      {
        "key": "A",
        "text": "Hình A."
      },
      {
        "key": "B",
        "text": "Hình B."
      },
      {
        "key": "C",
        "text": "Hình C."
      },
      {
        "key": "D",
        "text": "Hình D."
      }
    ],
    "correctKey": "D",
    "explanation": "Hình D có vận tốc không đổi theo thời gian (v = v₀, đường thẳng song song trục t), là chuyển động thẳng đều.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 560 136\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(8,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">v</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"88\" x2=\"104\" y2=\"24\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình A</text></g><g transform=\"translate(146,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">v</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"62\" x2=\"104\" y2=\"24\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"8\" y=\"65\" font-size=\"9\">v₀</text><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình B</text></g><g transform=\"translate(284,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">v</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"26\" x2=\"98\" y2=\"88\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"8\" y=\"30\" font-size=\"9\">v₀</text><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình C</text></g><g transform=\"translate(422,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">v</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"48\" x2=\"104\" y2=\"48\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><text x=\"8\" y=\"51\" font-size=\"9\">v₀</text><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình D</text></g></svg></div>"
  },
  {
    "id": "ip-ch1-b1-1-30",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 30",
    "question": "Một đoàn tàu rời ga chuyển động thẳng nhanh dần, sau 20 s đạt đến vận tốc 36 km/h. Gia tốc của đoàn tàu là",
    "options": [
      {
        "key": "A",
        "text": "5,0 m/s²."
      },
      {
        "key": "B",
        "text": "64,8 m/s²."
      },
      {
        "key": "C",
        "text": "0,5 cm/s²."
      },
      {
        "key": "D",
        "text": "0,5 m/s²."
      }
    ],
    "correctKey": "D",
    "explanation": "v₀ = 0, v = 36 km/h = 10 m/s ⇒ a = (10 - 0)/20 = 0,5 m/s²."
  },
  {
    "id": "ip-ch1-b1-1-31",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 31",
    "question": "Một mô tô đang chạy với vận tốc 18 km/h trên một đoạn đường thẳng thì người lái xe tăng tốc cho mô tô chạy nhanh dần với gia tốc 2 m/s². Sau bao lâu mô tô đạt vận tốc 54 km/h?",
    "options": [
      {
        "key": "A",
        "text": "3 s."
      },
      {
        "key": "B",
        "text": "4 s."
      },
      {
        "key": "C",
        "text": "5 s."
      },
      {
        "key": "D",
        "text": "6 s."
      }
    ],
    "correctKey": "C",
    "explanation": "v₀ = 18 km/h = 5 m/s, v = 54 km/h = 15 m/s ⇒ t = (v - v₀)/a = (15 - 5)/2 = 5 s."
  },
  {
    "id": "ip-ch1-b1-1-32",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 32",
    "question": "Một xe lửa bắt đầu rời ga và chuyển động thẳng nhanh dần đều với gia tốc 0,1 m/s². Khoảng thời gian để xe lửa đạt được vận tốc 36 km/h là",
    "options": [
      {
        "key": "A",
        "text": "t = 200 s."
      },
      {
        "key": "B",
        "text": "t = 100 s."
      },
      {
        "key": "C",
        "text": "t = 360 s."
      },
      {
        "key": "D",
        "text": "t = 300 s."
      }
    ],
    "correctKey": "B",
    "explanation": "v₀ = 0, v = 36 km/h = 10 m/s ⇒ t = 10 / 0,1 = 100 s."
  },
  {
    "id": "ip-ch1-b1-1-33",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 33",
    "question": "Đồ thị vận tốc theo thời gian của một vật chuyển động như hình bên. Tỉ số về độ lớn gia tốc của vật trong thời gian OA và AB là",
    "options": [
      {
        "key": "A",
        "text": "1."
      },
      {
        "key": "B",
        "text": "1/2."
      },
      {
        "key": "C",
        "text": "3."
      },
      {
        "key": "D",
        "text": "1/3."
      }
    ],
    "correctKey": "D",
    "explanation": "Độ lớn gia tốc tỉ lệ với hệ số góc đoạn đồ thị: |a_OA| / |a_AB| = tan(30°) / tan(60°) = (1/√3) / √3 = 1/3.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"213.8\" y1=\"183.0\" x2=\"213.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"213.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">A</text><line x1=\"268.3\" y1=\"183.0\" x2=\"268.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"268.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">B</text><line x1=\"47.0\" y1=\"49.3\" x2=\"53.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">D (40)</text><line x1=\"213.8\" y1=\"49.3\" x2=\"213.8\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"213.8\" y1=\"49.3\" x2=\"50.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 213.8,49.3 268.3,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"213.8\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"268.3\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"217.8\" y=\"43.3\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text>\n      <text x=\"95.8\" y=\"172.3\" font-size=\"10.5\" font-weight=\"700\" fill=\"#dc2626\">30°</text>\n      <text x=\"229.0\" y=\"172.3\" font-size=\"10.5\" font-weight=\"700\" fill=\"#dc2626\">60°</text>\n    </svg></div>"
  },
  {
    "id": "ip-ch1-b1-1-34",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 34",
    "question": "Một đoàn tàu đang chuyển động với vận tốc 15 m/s thì hãm phanh và chuyển động chậm dần đều để vào ga. Sau 2 phút tàu dừng lại. Quãng đường mà tàu đi được trong thời gian đó là",
    "options": [
      {
        "key": "A",
        "text": "600 m."
      },
      {
        "key": "B",
        "text": "225 m."
      },
      {
        "key": "C",
        "text": "500 m."
      },
      {
        "key": "D",
        "text": "900 m."
      }
    ],
    "correctKey": "D",
    "explanation": "t = 2 phút = 120 s. Quãng đường s = ½(v₀ + v)t = ½(15 + 0)×120 = 900 m."
  },
  {
    "id": "ip-ch1-b1-1-35",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.1. Chuyển động thẳng biến đổi đều",
    "partShort": "Ch1 • Bài 1.1",
    "type": "mcq",
    "numberLabel": "Câu 35",
    "question": "Một xe đang chuyển động với vận tốc 36 km/h thì hãm phanh và chuyển động thẳng chậm dần đều và đi được 20 m thì xe dừng hẳn. Nếu chọn chiều dương là chiều chuyển động của xe thì gia tốc của xe là",
    "options": [
      {
        "key": "A",
        "text": "-2,5 m/s²"
      },
      {
        "key": "B",
        "text": "2 m/s²"
      },
      {
        "key": "C",
        "text": "-1 m/s²"
      },
      {
        "key": "D",
        "text": "1 m/s²"
      }
    ],
    "correctKey": "A",
    "explanation": "v₀ = 36 km/h = 10 m/s, v = 0, s = 20 m ⇒ a = (v² - v₀²)/(2s) = (0 - 100)/(2×20) = -2,5 m/s²."
  },
  {
    "id": "ip-ch1-b1-2-1",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Phát biểu nào sau đây là sai khi nói về sự rơi của các vật?",
    "options": [
      {
        "key": "A",
        "text": "Trong chân không, vật nặng hay nhẹ đều rơi nhanh như nhau."
      },
      {
        "key": "B",
        "text": "Trong không khí, vật nặng luôn rơi nhanh hơn vật nhẹ."
      },
      {
        "key": "C",
        "text": "Sự rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực."
      },
      {
        "key": "D",
        "text": "Các vật rơi nhanh, chậm khác nhau là do sức cản của không khí."
      }
    ],
    "correctKey": "B",
    "explanation": "Trong không khí, sự rơi nhanh hay chậm phụ thuộc vào lực cản không khí (ví dụ tờ giấy phẳng rơi chậm hơn viên bi nhẹ hơn hoặc bằng khối lượng), không phải vật nặng luôn rơi nhanh hơn vật nhẹ."
  },
  {
    "id": "ip-ch1-b1-2-2",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Rơi tự do là một chuyển động",
    "options": [
      {
        "key": "A",
        "text": "chậm dần đều."
      },
      {
        "key": "B",
        "text": "thẳng đều."
      },
      {
        "key": "C",
        "text": "nhanh dần."
      },
      {
        "key": "D",
        "text": "thẳng nhanh dần đều."
      }
    ],
    "correctKey": "D",
    "explanation": "Rơi tự do là chuyển động thẳng nhanh dần đều theo phương thẳng đứng, chiều từ trên xuống với v₀ = 0 và gia tốc g."
  },
  {
    "id": "ip-ch1-b1-2-3",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Công thức tính quãng đường trong chuyển động rơi tự do?",
    "options": [
      {
        "key": "A",
        "text": "s = gt."
      },
      {
        "key": "B",
        "text": "s = gt²."
      },
      {
        "key": "C",
        "text": "s = ½gt²."
      },
      {
        "key": "D",
        "text": "s = v² / g."
      }
    ],
    "correctKey": "C",
    "explanation": "Vì v₀ = 0 và gia tốc là g nên quãng đường rơi tự do sau thời gian t là s = ½gt²."
  },
  {
    "id": "ip-ch1-b1-2-4",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Chuyển động của vật nào sau đây có thể là rơi tự do",
    "options": [
      {
        "key": "A",
        "text": "Người nhảy từ máy bay xuống chưa mở dù."
      },
      {
        "key": "B",
        "text": "Quả cầu được Ga-li-lê thả từ tháp nghiêng Pida cao 56 m xuống đất"
      },
      {
        "key": "C",
        "text": "Cục nước đá rơi từ đám mây xuống mặt đất trong trận mưa đá."
      },
      {
        "key": "D",
        "text": "Lá vàng mùa thu rụng từ cành cây xuống mặt đất."
      }
    ],
    "correctKey": "B",
    "explanation": "Quả cầu nặng, gọn thả từ tháp nghiêng Pida có lực cản không khí rất nhỏ so với trọng lực nên coi gần đúng là rơi tự do."
  },
  {
    "id": "ip-ch1-b1-2-5",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Thả một vật rơi tự do từ độ cao h tại nơi có gia tốc rơi tự do là g. Thời gian từ lúc rơi đến khi chạm đất là",
    "options": [
      {
        "key": "A",
        "text": "t = 2g / h."
      },
      {
        "key": "B",
        "text": "t = √(2h / g)."
      },
      {
        "key": "C",
        "text": "t = √(2hg)."
      },
      {
        "key": "D",
        "text": "t = √(2gh)."
      }
    ],
    "correctKey": "B",
    "explanation": "Từ h = ½gt² suy ra t = √(2h/g)."
  },
  {
    "id": "ip-ch1-b1-2-6",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Một viên sỏi rơi tự do từ độ cao 45 m xuống. Cho g = 10 m/s². Tốc độ của viên sỏi khi rơi tới mặt đất bằng",
    "options": [
      {
        "key": "A",
        "text": "20 m/s."
      },
      {
        "key": "B",
        "text": "30 m/s."
      },
      {
        "key": "C",
        "text": "40 m/s."
      },
      {
        "key": "D",
        "text": "50 m/s."
      }
    ],
    "correctKey": "B",
    "explanation": "v = √(2gh) = √(2×10×45) = √900 = 30 m/s."
  },
  {
    "id": "ip-ch1-b1-2-7",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Một hòn đá nếu thả rơi tự do từ một độ cao nào đó. Nếu độ cao tăng lên 3 lần thì thời gian rơi sẽ",
    "options": [
      {
        "key": "A",
        "text": "tăng 2√3 lần."
      },
      {
        "key": "B",
        "text": "tăng 3 lần."
      },
      {
        "key": "C",
        "text": "tăng 4 lần."
      },
      {
        "key": "D",
        "text": "tăng √3 lần."
      }
    ],
    "correctKey": "D",
    "explanation": "Vì t = √(2h/g) nên t tỉ lệ thuận với √h; khi h tăng 3 lần thì t tăng √3 lần."
  },
  {
    "id": "ip-ch1-b1-2-8",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Đặc điểm nào sau đây về sự rơi tự do không đúng? Gia tốc rơi tự do",
    "options": [
      {
        "key": "A",
        "text": "phụ thuộc vào vị trí và độ cao của vật trên Trái Đất."
      },
      {
        "key": "B",
        "text": "của vật nặng lớn hơn vật nhẹ."
      },
      {
        "key": "C",
        "text": "có phương thẳng đứng, chiều từ trên xuống."
      },
      {
        "key": "D",
        "text": "có đơn vị là m/s²."
      }
    ],
    "correctKey": "B",
    "explanation": "Tại cùng một nơi trên Trái Đất, mọi vật rơi tự do đều có cùng gia tốc g, không phụ thuộc khối lượng của vật."
  },
  {
    "id": "ip-ch1-b1-2-9",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Nhận xét nào sau đây là sai?",
    "options": [
      {
        "key": "A",
        "text": "Vectơ gia tốc rơi tự do có phương thẳng đứng, hướng xuống."
      },
      {
        "key": "B",
        "text": "Tại cùng một nơi trên Trái Đất gia tốc rơi tự do không đổi."
      },
      {
        "key": "C",
        "text": "Gia tốc rơi tự do thay đổi theo vĩ độ địa lí."
      },
      {
        "key": "D",
        "text": "Gia tốc rơi tự do là 9,81 m/s² tại mọi nơi."
      }
    ],
    "correctKey": "D",
    "explanation": "Gia tốc rơi tự do g thay đổi theo vĩ độ địa lí và độ cao, không phải lúc nào cũng bằng 9,81 m/s² tại mọi nơi."
  },
  {
    "id": "ip-ch1-b1-2-10",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Đặc điểm nào dưới đây không phải là đặc điểm của vật chuyển động rơi tự do ?",
    "options": [
      {
        "key": "A",
        "text": "Chuyển động theo phương thẳng đứng, chiều từ trên xuống dưới."
      },
      {
        "key": "B",
        "text": "Chuyển động thẳng nhanh dần đều, không vận tốc đầu."
      },
      {
        "key": "C",
        "text": "Tại một nơi nhất định và ở gần mặt đất, mọi vật rơi tự do với cùng một gia tốc g."
      },
      {
        "key": "D",
        "text": "Gia tốc rơi tự do không đổi ở mọi nơi trên Trái Đất."
      }
    ],
    "correctKey": "D",
    "explanation": "Gia tốc rơi tự do thay đổi theo vĩ độ và độ cao trên Trái Đất, chỉ coi là không đổi tại một nơi nhất định gần mặt đất."
  },
  {
    "id": "ip-ch1-b1-2-11",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Hai vật rơi trong không khí nhanh chậm khác nhau vì",
    "options": [
      {
        "key": "A",
        "text": "Trọng lượng lớn, nhỏ khác nhau."
      },
      {
        "key": "B",
        "text": "Khối lượng lớn, nhỏ khác nhau."
      },
      {
        "key": "C",
        "text": "Lực cản của không khí khác nhau."
      },
      {
        "key": "D",
        "text": "Gia tốc rơi tự do của hai vật khác nhau."
      }
    ],
    "correctKey": "C",
    "explanation": "Trong không khí, các vật rơi nhanh chậm khác nhau là do lực cản của không khí tác dụng lên chúng khác nhau (so với trọng lượng)."
  },
  {
    "id": "ip-ch1-b1-2-12",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Chọn phát biểu sai về các đặc điểm của chuyển động rơi tự do?",
    "options": [
      {
        "key": "A",
        "text": "Phương của chuyển động rơi tự do là phương thẳng đứng của dây dọi."
      },
      {
        "key": "B",
        "text": "Hòn bi sắt được tung lên cao theo phương thẳng đứng sẽ chuyển động rơi tự do."
      },
      {
        "key": "C",
        "text": "Rơi tự do là một chuyển động thẳng nhanh dần đều với gia tốc g."
      },
      {
        "key": "D",
        "text": "Chuyển động rơi tự do có chiều từ trên xuống."
      }
    ],
    "correctKey": "B",
    "explanation": "Hòn bi sắt tung lên cao có vận tốc ban đầu hướng lên (giai đoạn đi lên chuyển động chậm dần đều), không phải chuyển động rơi tự do."
  },
  {
    "id": "ip-ch1-b1-2-13",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Gia tốc rơi tự do không phụ thuộc vào",
    "options": [
      {
        "key": "A",
        "text": "vĩ độ địa lý."
      },
      {
        "key": "B",
        "text": "độ cao."
      },
      {
        "key": "C",
        "text": "cấu trúc địa chất."
      },
      {
        "key": "D",
        "text": "khối lượng của vật."
      }
    ],
    "correctKey": "D",
    "explanation": "Gia tốc rơi tự do g phụ thuộc vào vĩ độ, độ cao và cấu trúc địa chất địa phương, không phụ thuộc vào khối lượng vật rơi."
  },
  {
    "id": "ip-ch1-b1-2-14",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Ở cùng một vị trí và cùng một độ cao thì yếu tố ảnh hưởng đến sự rơi nhanh hay chậm của các vật trong không khí là",
    "options": [
      {
        "key": "A",
        "text": "sức cản của không khí."
      },
      {
        "key": "B",
        "text": "Khối lượng của vật."
      },
      {
        "key": "C",
        "text": "khối lượng riêng của vật."
      },
      {
        "key": "D",
        "text": "độ cao nơi thả vật."
      }
    ],
    "correctKey": "A",
    "explanation": "Nguyên nhân làm các vật rơi nhanh chậm khác nhau trong không khí là sức cản của không khí."
  },
  {
    "id": "ip-ch1-b1-2-15",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Khi vật rơi tự do thì",
    "options": [
      {
        "key": "A",
        "text": "vật có gia tốc bằng 0."
      },
      {
        "key": "B",
        "text": "vật chịu lực cản nhỏ."
      },
      {
        "key": "C",
        "text": "vật chuyển động thẳng đều."
      },
      {
        "key": "D",
        "text": "vận tốc của vật tăng dần đều theo thời gian."
      }
    ],
    "correctKey": "D",
    "explanation": "Rơi tự do là chuyển động thẳng nhanh dần đều với v = gt nên vận tốc tăng dần đều theo thời gian."
  },
  {
    "id": "ip-ch1-b1-2-16",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Thí nghiệm ống Niu-tơn cho thấy rằng",
    "options": [
      {
        "key": "A",
        "text": "trong không khí các vật nặng nhẹ khác nhau đều rơi nhanh như nhau."
      },
      {
        "key": "B",
        "text": "sức cản của không khí là nguyên nhân làm cho các vật rơi nhanh chậm khác nhau."
      },
      {
        "key": "C",
        "text": "trong chân không vật nào có khối lượng lớn hơn sẽ rơi nhanh hơn."
      },
      {
        "key": "D",
        "text": "nếu không có tác dụng của trọng lực thì các vật nặng hay nhẹ đều rơi nhanh như nhau."
      }
    ],
    "correctKey": "B",
    "explanation": "Thí nghiệm ống Niu-tơn chứng tỏ trong chân không mọi vật rơi nhanh như nhau; sự rơi nhanh chậm trong không khí là do sức cản không khí."
  },
  {
    "id": "ip-ch1-b1-2-17",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Chọn phát biểu đúng khi thả rơi một vật tại nơi có gia tốc trọng trường g = 9,8 m/s²",
    "options": [
      {
        "key": "A",
        "text": "Tốc độ trung bình trong giây thứ nhất là 9,8 m/s."
      },
      {
        "key": "B",
        "text": "Mỗi giây, tốc độ tăng một lượng là 9,8 m/s."
      },
      {
        "key": "C",
        "text": "Mỗi giây, vật rơi được 9,8 m."
      },
      {
        "key": "D",
        "text": "Quãng đường vật rơi được trong giây thứ nhất bằng 9,8 m."
      }
    ],
    "correctKey": "B",
    "explanation": "Gia tốc rơi tự do g = 9,8 m/s² nghĩa là mỗi giây vận tốc (tốc độ) tăng thêm một lượng Δv = g·Δt = 9,8 m/s."
  },
  {
    "id": "ip-ch1-b1-2-18",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Cơ quan Hàng không và vũ trụ Hoa Kì (NASA) đã thực hiện thí nghiệm thả rơi một quả bóng bowling và những sợi lông vũ trong phòng chân không từ cùng một độ cao. Kết quả cho thấy",
    "options": [
      {
        "key": "A",
        "text": "quả bóng chạm đất sau, những sợi lông vũ chạm đất trước."
      },
      {
        "key": "B",
        "text": "quả bóng và những sợi lông vũ chuyển động lúc nhanh lúc chậm khác nhau."
      },
      {
        "key": "C",
        "text": "quả bóng chạm đất trước, những sợi lông vũ chạm đất sau."
      },
      {
        "key": "D",
        "text": "quả bóng và những sợi lông vũ luôn song hành và chạm đất cùng một lúc."
      }
    ],
    "correctKey": "D",
    "explanation": "Trong chân không không có lực cản không khí, mọi vật rơi tự do với cùng gia tốc g nên luôn song hành và chạm đất cùng lúc."
  },
  {
    "id": "ip-ch1-b1-2-19",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Một vật rơi tự do không vận tốc ban đầu từ độ cao 11,25 m xuống. Lấy g = 10 m/s². Tốc độ của nó trước khi chạm đất là",
    "options": [
      {
        "key": "A",
        "text": "v = 15 m/s."
      },
      {
        "key": "B",
        "text": "v = 10 m/s."
      },
      {
        "key": "C",
        "text": "v = 5 m/s."
      },
      {
        "key": "D",
        "text": "v = 2 m/s."
      }
    ],
    "correctKey": "A",
    "explanation": "v = √(2gh) = √(2×10×11,25) = √225 = 15 m/s."
  },
  {
    "id": "ip-ch1-b1-2-20",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Một vật rơi tự do từ độ cao h = 125 m tại nơi có gia tốc trọng trường g = 10 m/s². Thời gian để vật rơi trong 105 m cuối là",
    "options": [
      {
        "key": "A",
        "text": "6 s."
      },
      {
        "key": "B",
        "text": "3 s."
      },
      {
        "key": "C",
        "text": "4 s."
      },
      {
        "key": "D",
        "text": "5 s."
      }
    ],
    "correctKey": "B",
    "explanation": "Tổng thời gian rơi t = √(2×125/10) = 5 s. Thời gian rơi 20 m đầu: t₁ = √(2×20/10) = 2 s. Thời gian rơi 105 m cuối: Δt = 5 - 2 = 3 s."
  },
  {
    "id": "ip-ch1-b1-2-21",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 21",
    "question": "Một vật được thả rơi tự do từ độ cao 9,8 m xuống đất. Bỏ qua lực cản của không khí. Lấy gia tốc rơi tự do g = 9,8 m/s². Tốc độ của vật ngay khi vừa chạm đất bằng",
    "options": [
      {
        "key": "A",
        "text": "13,9 m/s."
      },
      {
        "key": "B",
        "text": "9,8 m/s."
      },
      {
        "key": "C",
        "text": "98,0 m/s."
      },
      {
        "key": "D",
        "text": "6,9 m/s."
      }
    ],
    "correctKey": "A",
    "explanation": "v = √(2gh) = √(2×9,8×9,8) = 9,8√2 ≈ 13,86 ≈ 13,9 m/s."
  },
  {
    "id": "ip-ch1-b1-2-22",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 22",
    "question": "Thả một hòn đá từ độ cao h₁ xuống mặt đất, hòn đá rơi trong √7 s. Nếu thả hòn đá từ độ cao h₂ xuống đất thì thời gian rơi là √5 s. Khi vật thả vật từ độ cao h với h² = 2h₁² + 3h₂² thì thời gian rơi xuống đất gần giá trị nào nhất sau đây?",
    "options": [
      {
        "key": "A",
        "text": "5,22 s."
      },
      {
        "key": "B",
        "text": "3,62 s."
      },
      {
        "key": "C",
        "text": "3,42 s."
      },
      {
        "key": "D",
        "text": "3,75 s."
      }
    ],
    "correctKey": "B",
    "explanation": "Vì h = ½gt² ⇒ t⁴ = 2t₁⁴ + 3t₂⁴ = 2×7² + 3×5² = 98 + 75 = 173 ⇒ t = ⁴√173 ≈ 3,6267 s ≈ 3,62 s."
  },
  {
    "id": "ip-ch1-b1-2-23",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 23",
    "question": "Hai vật được thả rơi tự do đồng thời từ hai độ cao khác nhau h₁ và h₂. Khoảng thời gian rơi của vật thứ nhất lớn gấp ba lần khoảng thời gian rơi của vật thứ hai. Bỏ qua lực cản của không khí. Tỉ số các độ cao là",
    "options": [
      {
        "key": "A",
        "text": "h₁/h₂ = 2."
      },
      {
        "key": "B",
        "text": "h₁/h₂ = 4."
      },
      {
        "key": "C",
        "text": "h₁/h₂ = 9."
      },
      {
        "key": "D",
        "text": "h₁/h₂ = 5."
      }
    ],
    "correctKey": "C",
    "explanation": "Vì h = ½gt² ⇒ h₁/h₂ = (t₁/t₂)² = 3² = 9."
  },
  {
    "id": "ip-ch1-b1-2-24",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 24",
    "question": "Để ước lượng độ sâu của một giếng cạn nước, bạn Nam dùng đồng hồ bấm giây, ghé sát tai vào miệng giếng và thả một hòn đá rơi tự do từ miệng giếng; sau 3 s thì Nam nghe thấy tiếng hòn đá đập vào đáy giếng. Giả sử tốc độ truyền âm trong không khí là 330 m/s, lấy g = 9,9 m/s². Độ sâu của giếng gần nhất với giá trị",
    "options": [
      {
        "key": "A",
        "text": "43 m."
      },
      {
        "key": "B",
        "text": "45 m."
      },
      {
        "key": "C",
        "text": "46 m."
      },
      {
        "key": "D",
        "text": "41 m."
      }
    ],
    "correctKey": "D",
    "explanation": "Tổng thời gian √(2h/g) + h/v_âm = 3 ⇒ √(2h/9,9) + h/330 = 3 ⇒ h ≈ 41,05 m, gần nhất là 41 m."
  },
  {
    "id": "ip-ch1-b1-2-25",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 25",
    "question": "Thả rơi một vật từ độ cao 80 m. Lấy gia tốc trọng trường g = 10 m/s². Thời gian để vật đi hết 20 m đầu tiên và 20 m cuối cùng lần lượt là",
    "options": [
      {
        "key": "A",
        "text": "2 s và 2 s."
      },
      {
        "key": "B",
        "text": "1 s và 1 s."
      },
      {
        "key": "C",
        "text": "2 s và 0,46 s."
      },
      {
        "key": "D",
        "text": "2 s và 0,54 s."
      }
    ],
    "correctKey": "D",
    "explanation": "20 m đầu: t₁ = √(2×20/10) = 2 s. Tổng thời gian rơi 80 m: t = √(2×80/10) = 4 s. Thời gian rơi 60 m đầu: t' = √(2×60/10) = √12 ≈ 3,46 s ⇒ 20 m cuối: 4 - 3,46 ≈ 0,54 s."
  },
  {
    "id": "ip-ch1-b1-2-26",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 26",
    "question": "Các giọt nước mưa rơi từ mái nhà xuống sau những khoảng thời gian bằng nhau. Giọt 1 chạm đất thì giọt 5 bắt đầu rơi. Biết mái nhà cao 16 m. Lấy g = 10 m/s². Khoảng thời gian rơi giữa các giọt nước kế tiếp nhau bằng",
    "options": [
      {
        "key": "A",
        "text": "0,4 s."
      },
      {
        "key": "B",
        "text": "0,45 s."
      },
      {
        "key": "C",
        "text": "1,78 s."
      },
      {
        "key": "D",
        "text": "0,32 s."
      }
    ],
    "correctKey": "B",
    "explanation": "Thời gian giọt 1 chạm đất: t = √(2×16/10) = √3,2 ≈ 1,789 s. Từ giọt 1 đến giọt 5 có 4 khoảng thời gian Δt ⇒ Δt = 1,789/4 ≈ 0,45 s."
  },
  {
    "id": "ip-ch1-b1-2-27",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 27",
    "question": "Một vật được thả không vận tốc đầu từ độ cao h. Gọi t₁ là thời gian rơi trong nửa đoạn đường đầu, t₂ là thời gian rơi trong nửa đoạn đường còn lại thì tỉ số t₁/t₂ bằng",
    "options": [
      {
        "key": "A",
        "text": "√2 + 1."
      },
      {
        "key": "B",
        "text": "√2 - 1."
      },
      {
        "key": "C",
        "text": "√2."
      },
      {
        "key": "D",
        "text": "1."
      }
    ],
    "correctKey": "A",
    "explanation": "t₁ = √(h/g), tổng thời gian t = √(2h/g) = t₁√2 ⇒ t₂ = t - t₁ = t₁(√2 - 1) ⇒ t₁/t₂ = 1/(√2 - 1) = √2 + 1."
  },
  {
    "id": "ip-ch1-b1-2-28",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 28",
    "question": "Trong 1 s cuối cùng trước khi chạm đất vật rơi tự do (không vận tốc đầu) đi được quãng đường gấp 2 lần quãng đường vật rơi trước đó tính từ lúc thả. Cho g = 10 m/s². Tốc độ của vật ngay khi sắp chạm đất là",
    "options": [
      {
        "key": "A",
        "text": "34,6 m/s."
      },
      {
        "key": "B",
        "text": "38,2 m/s."
      },
      {
        "key": "C",
        "text": "23,7 m/s."
      },
      {
        "key": "D",
        "text": "26,9 m/s."
      }
    ],
    "correctKey": "C",
    "explanation": "Quãng đường trong 1 s cuối bằng 2 lần quãng đường trong (t - 1) s đầu ⇒ tổng quãng đường gấp 3 lần quãng đường trong (t - 1) s đầu: t² = 3(t - 1)² ⇒ t/(t - 1) = √3 ⇒ t = √3/(√3 - 1) ≈ 2,366 s ⇒ v = gt ≈ 23,7 m/s."
  },
  {
    "id": "ip-ch1-b1-2-29",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 29",
    "question": "Thả một hòn đá từ độ cao h xuống mặt đất, hòn đá rơi trong 1 s. Nếu thả hòn đá từ độ cao 9h xuống đất thì thời gian rơi là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "1,00 s."
      },
      {
        "key": "B",
        "text": "2,00 s."
      },
      {
        "key": "C",
        "text": "3,00 s."
      },
      {
        "key": "D",
        "text": "0,75 s"
      }
    ],
    "correctKey": "C",
    "explanation": "t tỉ lệ thuận với √h ⇒ khi độ cao tăng 9 lần thì thời gian rơi tăng √9 = 3 lần, t' = 3×1 = 3,00 s."
  },
  {
    "id": "ip-ch1-b1-2-30",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 30",
    "question": "Một vật rơi tự do từ trên cao xuống đất trong thời gian 4 s. Bỏ qua sức cản không khí. Lấy g = 10 m/s². Độ cao nơi vật rơi là",
    "options": [
      {
        "key": "A",
        "text": "80 m."
      },
      {
        "key": "B",
        "text": "40 m."
      },
      {
        "key": "C",
        "text": "20 m."
      },
      {
        "key": "D",
        "text": "160 m."
      }
    ],
    "correctKey": "A",
    "explanation": "h = ½gt² = ½×10×4² = 80 m."
  },
  {
    "id": "ip-ch1-b1-2-31",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 31",
    "question": "Thả một hòn sỏi từ độ cao h xuống đất. Hòn sỏi rơi trong 2 s. Nếu thả hòn sỏi từ độ cao 2h xuống đất thì hòn sỏi sẽ rơi trong",
    "options": [
      {
        "key": "A",
        "text": "2 s."
      },
      {
        "key": "B",
        "text": "2√2 s."
      },
      {
        "key": "C",
        "text": "4 s."
      },
      {
        "key": "D",
        "text": "4√2 s."
      }
    ],
    "correctKey": "B",
    "explanation": "t' = √(2·(2h)/g) = √2·t = 2√2 s."
  },
  {
    "id": "ip-ch1-b1-2-32",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.2. Rơi tự do",
    "partShort": "Ch1 • Bài 1.2",
    "type": "mcq",
    "numberLabel": "Câu 32",
    "question": "Hai vật có khối lượng m₁ > m₂ rơi tự do tại cùng một địa điểm và cùng một độ cao. Hãy chọn đáp án đúng ?",
    "options": [
      {
        "key": "A",
        "text": "Vận tốc chạm đất v₁ > v₂."
      },
      {
        "key": "B",
        "text": "Vận tốc chạm đất v₁ < v₂."
      },
      {
        "key": "C",
        "text": "Vận tốc chạm đất v₁ = v₂."
      },
      {
        "key": "D",
        "text": "Không có cơ sở kết luận."
      }
    ],
    "correctKey": "C",
    "explanation": "Vận tốc chạm đất khi rơi tự do là v = √(2gh), không phụ thuộc khối lượng nên v₁ = v₂."
  },
  {
    "id": "ip-ch1-b1-3-1",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.3. Chuyển động ném",
    "partShort": "Ch1 • Bài 1.3",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Một quả bóng đặt trên mặt bàn được truyền một vận tốc theo phương nằm ngang. Hình nào dưới đây mô tả đúng quỹ đạo của quả bóng khi rời khỏi mặt bàn?",
    "options": [
      {
        "key": "A",
        "text": "Hình b."
      },
      {
        "key": "B",
        "text": "Hình a."
      },
      {
        "key": "C",
        "text": "Hình d."
      },
      {
        "key": "D",
        "text": "Hình c."
      }
    ],
    "correctKey": "A",
    "explanation": "Khi rời mặt bàn với vận tốc ngang ban đầu v₀, quả bóng chuyển động ném ngang theo quỹ đạo một nhánh parabol hướng xuống như Hình b.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 560 148\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(8,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"134\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><circle cx=\"20\" cy=\"24\" r=\"5\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"27.0\" y1=\"24.0\" x2=\"57.0\" y2=\"24.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><polygon points=\"62.0,24.0 54.0,27.8 54.0,20.2\" fill=\"#0f172a\"/><line x1=\"12\" y1=\"30\" x2=\"72\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"78\" cy=\"24\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"78\" y1=\"30\" x2=\"78\" y2=\"112\" stroke=\"#94a3b8\" stroke-dasharray=\"3,3\"/><path d=\"M 78 32 L 78 102\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"78,108 74,99 82,99\" fill=\"#2563eb\"/><text x=\"63\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình a</text></g><g transform=\"translate(146,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"134\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><circle cx=\"20\" cy=\"24\" r=\"5\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"27.0\" y1=\"24.0\" x2=\"57.0\" y2=\"24.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><polygon points=\"62.0,24.0 54.0,27.8 54.0,20.2\" fill=\"#0f172a\"/><line x1=\"12\" y1=\"30\" x2=\"72\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"72\" cy=\"24\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"72\" y1=\"30\" x2=\"72\" y2=\"112\" stroke=\"#94a3b8\" stroke-dasharray=\"3,3\"/><path d=\"M 77 24 Q 104 28 114 96\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2.2\"/><polygon points=\"115,103 110,94 118,93\" fill=\"#16a34a\"/><text x=\"63\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình b</text></g><g transform=\"translate(284,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"134\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><circle cx=\"20\" cy=\"24\" r=\"5\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"27.0\" y1=\"24.0\" x2=\"57.0\" y2=\"24.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><polygon points=\"62.0,24.0 54.0,27.8 54.0,20.2\" fill=\"#0f172a\"/><line x1=\"12\" y1=\"30\" x2=\"62\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"78\" cy=\"24\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"62\" y1=\"30\" x2=\"62\" y2=\"112\" stroke=\"#94a3b8\" stroke-dasharray=\"3,3\"/><path d=\"M 83 25 Q 108 32 115 96\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"63\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình c</text></g><g transform=\"translate(422,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"134\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><circle cx=\"20\" cy=\"24\" r=\"5\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"27.0\" y1=\"24.0\" x2=\"57.0\" y2=\"24.0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><polygon points=\"62.0,24.0 54.0,27.8 54.0,20.2\" fill=\"#0f172a\"/><line x1=\"12\" y1=\"30\" x2=\"62\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"92\" cy=\"24\" r=\"5\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"62\" y1=\"30\" x2=\"62\" y2=\"112\" stroke=\"#94a3b8\" stroke-dasharray=\"3,3\"/><line x1=\"92\" y1=\"30\" x2=\"92\" y2=\"100\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"92,107 88,98 96,98\" fill=\"#2563eb\"/><text x=\"63\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình d</text></g></svg></div>"
  },
  {
    "id": "ip-ch1-b1-3-2",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.3. Chuyển động ném",
    "partShort": "Ch1 • Bài 1.3",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Một vật được ném theo phương ngang với vận tốc v⃗₀ từ độ cao h so với mặt đất. Chọn hệ trục toạ độ Oxy sao cho gốc O trùng với vị trí ném, Ox theo chiều v⃗₀, Oy hướng thẳng đứng xuống dưới, gốc thời gian là lúc ném. Thời gian chuyển động của vật từ lúc ném đến lúc chạm đất xác định bằng biểu thức",
    "options": [
      {
        "key": "A",
        "text": "t = √(2h / g)."
      },
      {
        "key": "B",
        "text": "t = √(h / (2g))."
      },
      {
        "key": "C",
        "text": "t = √(h / g)."
      },
      {
        "key": "D",
        "text": "t = √(2g / h)."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo phương Oy: y = ½gt² = h ⇒ t = √(2h/g)."
  },
  {
    "id": "ip-ch1-b1-3-3",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.3. Chuyển động ném",
    "partShort": "Ch1 • Bài 1.3",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Một vật được ném theo phương ngang với vận tốc v⃗₀ từ độ cao h so với mặt đất. Chọn hệ trục toạ độ Oxy sao cho gốc O trùng với vị trí ném, Ox theo chiều v⃗₀, Oy hướng thẳng đứng xuống dưới, gốc thời gian là lúc ném. Tầm xa L tính theo phương ngang xác định bằng biểu thức",
    "options": [
      {
        "key": "A",
        "text": "v₀√(g / h)."
      },
      {
        "key": "B",
        "text": "v₀√(h / g)."
      },
      {
        "key": "C",
        "text": "v₀√(2h / g)."
      },
      {
        "key": "D",
        "text": "v₀√(h / (2g))."
      }
    ],
    "correctKey": "C",
    "explanation": "Tầm xa L = v₀·t = v₀√(2h/g)."
  },
  {
    "id": "ip-ch1-b1-3-4",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.3. Chuyển động ném",
    "partShort": "Ch1 • Bài 1.3",
    "type": "mcq",
    "numberLabel": "Câu 4",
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
        "text": "cả hai vật chạm đất cùng lúc."
      }
    ],
    "correctKey": "D",
    "explanation": "Thời gian chạm đất của cả vật rơi tự do và vật ném ngang đều là t = √(2h/g), không phụ thuộc khối lượng và v₀ nên hai bi chạm đất cùng lúc."
  },
  {
    "id": "ip-ch1-b1-3-5",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.3. Chuyển động ném",
    "partShort": "Ch1 • Bài 1.3",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Một vật được ném từ độ cao H với vận tốc ban đầu v₀ theo phương nằm ngang. Nếu bỏ qua sức cản của không khí thì tầm xa L sẽ",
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
    "explanation": "Từ L = v₀√(2H/g), L tỉ lệ thuận với √H nên khi H giảm 4 lần thì L giảm √4 = 2 lần."
  },
  {
    "id": "ip-ch1-b1-3-6",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.3. Chuyển động ném",
    "partShort": "Ch1 • Bài 1.3",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Một vật khối lượng m, được ném ngang từ độ cao h với vận tốc ban đầu v₀. Tầm bay xa của nó phụ thuộc vào những yếu tố nào?",
    "options": [
      {
        "key": "A",
        "text": "m và v₀."
      },
      {
        "key": "B",
        "text": "m và h."
      },
      {
        "key": "C",
        "text": "v₀ và h."
      },
      {
        "key": "D",
        "text": "m, v₀ và h."
      }
    ],
    "correctKey": "C",
    "explanation": "L = v₀√(2h/g) nên tầm bay xa phụ thuộc vào v₀ và h (không phụ thuộc khối lượng m)."
  },
  {
    "id": "ip-ch1-b1-3-7",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.3. Chuyển động ném",
    "partShort": "Ch1 • Bài 1.3",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Chọn phát biểu sai?",
    "options": [
      {
        "key": "A",
        "text": "Gia tốc của chuyển động ném ngang là gia tốc rơi tự do."
      },
      {
        "key": "B",
        "text": "Từ cùng một cao so với mặt đất ta có thể tăng độ lớn vận tốc ban đầu của vật ném ngang để vật rơi xuống đất nhanh hơn."
      },
      {
        "key": "C",
        "text": "Trong chuyển động ném ngang, vectơ vận tốc của vật luôn đổi phương."
      },
      {
        "key": "D",
        "text": "Trong chuyển động ném ngang, độ lớn vận tốc của vật tăng dần."
      }
    ],
    "correctKey": "B",
    "explanation": "Thời gian rơi t = √(2h/g) không phụ thuộc vào vận tốc ban đầu v₀ theo phương ngang."
  },
  {
    "id": "ip-ch1-b1-3-8",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.3. Chuyển động ném",
    "partShort": "Ch1 • Bài 1.3",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Quỹ đạo của vật bị ném ngang có dạng",
    "options": [
      {
        "key": "A",
        "text": "một nhánh của đường parabol."
      },
      {
        "key": "B",
        "text": "cung tròn."
      },
      {
        "key": "C",
        "text": "một điểm."
      },
      {
        "key": "D",
        "text": "đường thẳng."
      }
    ],
    "correctKey": "A",
    "explanation": "Phương trình quỹ đạo y = (g / (2v₀²))x² là một nhánh parabol."
  },
  {
    "id": "ip-ch1-b1-3-9",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.3. Chuyển động ném",
    "partShort": "Ch1 • Bài 1.3",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Để tăng tầm xa của vật bị ném theo phương ngang khi lực cản không khí không đáng kể thì phương pháp nào sau đây hiệu quả nhất?",
    "options": [
      {
        "key": "A",
        "text": "Giảm độ cao điểm ném."
      },
      {
        "key": "B",
        "text": "Giảm khối lượng vật bị ném."
      },
      {
        "key": "C",
        "text": "Tăng độ cao điểm ném."
      },
      {
        "key": "D",
        "text": "Tăng vận tốc ném."
      }
    ],
    "correctKey": "D",
    "explanation": "Vì L = v₀√(2h/g) tỉ lệ bậc nhất với v₀ và tỉ lệ bậc 1/2 với h nên tăng v₀ hiệu quả hơn tăng h."
  },
  {
    "id": "ip-ch1-b1-3-10",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.3. Chuyển động ném",
    "partShort": "Ch1 • Bài 1.3",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Chọn phát biểu sai cho chuyển động ném ngang?",
    "options": [
      {
        "key": "A",
        "text": "Gia tốc trong chuyển động ném ngang luôn không đổi cả về phương, chiều và độ lớn. Đó là gia tốc trọng trường g."
      },
      {
        "key": "B",
        "text": "Vì gia tốc luôn không đổi nên đó là chuyển động thẳng biến đổi đều."
      },
      {
        "key": "C",
        "text": "Độ lớn vận tốc tăng dần theo thời gian."
      },
      {
        "key": "D",
        "text": "Thời gian chuyển động ném ngang bằng thời gian rơi tự do từ cùng một độ cao ban đầu."
      }
    ],
    "correctKey": "B",
    "explanation": "Chuyển động ném ngang có quỹ đạo cong (nhánh parabol) nên không phải là chuyển động thẳng biến đổi đều."
  },
  {
    "id": "ip-ch1-b1-3-11",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.3. Chuyển động ném",
    "partShort": "Ch1 • Bài 1.3",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Một quả bóng được ném theo phương ngang với vận tốc đầu có độ lớn là v₀ = 20 m/s và rơi xuống đất sau 3 s. Lấy g = 10 m/s² và bỏ qua sức cản của không khí. Quả bóng được ném từ độ cao",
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
        "text": "90 m."
      }
    ],
    "correctKey": "B",
    "explanation": "h = ½gt² = ½×10×3² = 45 m."
  },
  {
    "id": "ip-ch1-b1-3-12",
    "testGroup": "ip-ch1",
    "part": "IP • Chương 1 • Bài 1.3. Chuyển động ném",
    "partShort": "Ch1 • Bài 1.3",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Một diễn viên đóng phim phải thực hiện một pha hành động khi điều khiển chiếc mô tô nhảy khỏi vách đá cao 50 m. Lấy g = 9,8 m/s², bỏ qua lực cản của không khí và xem chuyển động của mô tô khi rời vách đá là chuyển động ném ngang. Để tiếp đất tại vị trí cách chân vách đá 90 m thì xe máy phải rời khỏi vách đá với tốc độ bằng",
    "options": [
      {
        "key": "A",
        "text": "11,7 m/s."
      },
      {
        "key": "B",
        "text": "28,2 m/s."
      },
      {
        "key": "C",
        "text": "56,3 m/s."
      },
      {
        "key": "D",
        "text": "23,3 m/s."
      }
    ],
    "correctKey": "B",
    "explanation": "t = √(2h/g) = √(100/9,8) ≈ 3,194 s ⇒ v₀ = L/t = 90/3,194 ≈ 28,2 m/s."
  },
  {
    "id": "ip-ch2-b2-1-1",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Khi nói về phép tổng hợp lực, phát biểu nào sau đây đúng?",
    "options": [
      {
        "key": "A",
        "text": "Tổng hợp lực là phép thay thế các lực tác dụng đồng thời vào vật bằng một lực như các lực đó"
      },
      {
        "key": "B",
        "text": "Tổng hợp lực là phép thay thế các lực tác dụng đồng thời vào cùng một vật bằng một lực có tác dụng giống hệt các lực ấy."
      },
      {
        "key": "C",
        "text": "Phép tổng hợp lực giống với phép phân tích lực."
      },
      {
        "key": "D",
        "text": "Khi tổng hợp lực thì không phải tuân theo quy tắc hình bình hành."
      }
    ],
    "correctKey": "B",
    "explanation": "Tổng hợp lực là phép thay thế các lực tác dụng đồng thời vào cùng một vật bằng một lực duy nhất có tác dụng giống hệt như các lực ấy cộng lại."
  },
  {
    "id": "ip-ch2-b2-1-2",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Hai lực đồng quy F⃗₁ và F⃗₂ hợp với nhau một góc α, hợp lực của hai lực này có độ lớn là",
    "options": [
      {
        "key": "A",
        "text": "F = √(F₁² + F₂² + 2F₁ F₂ cosα)."
      },
      {
        "key": "B",
        "text": "F = F₁² + F₂²."
      },
      {
        "key": "C",
        "text": "F = F₁ - F₂."
      },
      {
        "key": "D",
        "text": "F = √(F₁ + F₂)."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo quy tắc hình bình hành, độ lớn hợp lực của hai lực đồng quy hợp nhau góc α là F = √(F₁² + F₂² + 2F₁ F₂ cosα)."
  },
  {
    "id": "ip-ch2-b2-1-3",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Các lực tác dụng lên một vật gọi là cân bằng khi",
    "options": [
      {
        "key": "A",
        "text": "vật chuyển động với gia tốc không đổi."
      },
      {
        "key": "B",
        "text": "hợp lực của tất cả các lực tác dụng lên vật bằng không"
      },
      {
        "key": "C",
        "text": "hợp lực của tất cả các lực tác dụng lên vật là hằng số."
      },
      {
        "key": "D",
        "text": "vật đứng yên."
      }
    ],
    "correctKey": "B",
    "explanation": "Các lực tác dụng lên một vật cân bằng nhau khi hợp lực của tất cả các lực tác dụng lên vật bằng 0⃗."
  },
  {
    "id": "ip-ch2-b2-1-4",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Có hai lực đồng qui có độ lớn bằng 9 N và 12 N. Trong số các giá trị sau đây, giá trị nào có thể là độ lớn của hợp lực?",
    "options": [
      {
        "key": "A",
        "text": "25 N."
      },
      {
        "key": "B",
        "text": "2 N."
      },
      {
        "key": "C",
        "text": "15 N."
      },
      {
        "key": "D",
        "text": "1 N."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ lớn hợp lực thỏa mãn |F₁ - F₂| ≤ F ≤ F₁ + F₂ ⇒ 3 N ≤ F ≤ 21 N. Chỉ có 15 N nằm trong khoảng này."
  },
  {
    "id": "ip-ch2-b2-1-5",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Có hai lực đồng quy F⃗₁ và F⃗₂. Gọi α là góc hợp bởi F⃗₁ và F⃗₂ và F⃗ = F⃗₁ + F⃗₂. Nếu F = √(F₁² + F₂²) thì",
    "options": [
      {
        "key": "A",
        "text": "α = 0^°."
      },
      {
        "key": "B",
        "text": "α = 180^°."
      },
      {
        "key": "C",
        "text": "α = 90^°."
      },
      {
        "key": "D",
        "text": "0 < α < 90^°."
      }
    ],
    "correctKey": "C",
    "explanation": "Từ F² = F₁² + F₂² + 2F₁F₂cosα = F₁² + F₂² ⇒ cosα = 0 ⇒ α = 90^°."
  },
  {
    "id": "ip-ch2-b2-1-6",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Hai lực có giá đồng quy có độ lớn 7 N và 13 N. Độ lớn hợp lực của hai lực này không thể có giá trị nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "7 N."
      },
      {
        "key": "B",
        "text": "13 N."
      },
      {
        "key": "C",
        "text": "20 N."
      },
      {
        "key": "D",
        "text": "22 N."
      }
    ],
    "correctKey": "D",
    "explanation": "Ta có |13 - 7| ≤ F ≤ 13 + 7 ⇔ 6 N ≤ F ≤ 20 N. Giá trị 22 N vượt quá 20 N nên không thể xảy ra."
  },
  {
    "id": "ip-ch2-b2-1-7",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Hai lực F⃗₁ và F⃗₂ ngược chiều nhau, có độ lớn lần lượt là 3 N và 4 N. Hợp lực của chúng có độ lớn là",
    "options": [
      {
        "key": "A",
        "text": "7 N."
      },
      {
        "key": "B",
        "text": "1 N."
      },
      {
        "key": "C",
        "text": "5 N."
      },
      {
        "key": "D",
        "text": "12 N."
      }
    ],
    "correctKey": "B",
    "explanation": "Hai lực ngược chiều có hợp lực F = |F₁ - F₂| = |3 - 4| = 1 N."
  },
  {
    "id": "ip-ch2-b2-1-8",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Gọi F₁, F₂ là độ lớn của hai lực thành phần, F là độ lớn hợp lực của chúng. Câu nào sau đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "F không bao giờ nhỏ hơn cả F₁ và F₂."
      },
      {
        "key": "B",
        "text": "F không bao giờ bằng F₁ hoặc F₂."
      },
      {
        "key": "C",
        "text": "F luôn luôn lớn hơn cả F₁ và F₂."
      },
      {
        "key": "D",
        "text": "Trong mọi trường hợp: |F₂ - F₁| ≤ F ≤ F₂ + F₁"
      }
    ],
    "correctKey": "D",
    "explanation": "Theo bất đẳng thức tam giác cho hai vectơ lực đồng quy, độ lớn hợp lực luôn thỏa mãn |F₂ - F₁| ≤ F ≤ F₂ + F₁."
  },
  {
    "id": "ip-ch2-b2-1-9",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực • Dạng 1: Bài toán tổng hợp lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "tf",
    "numberLabel": "Câu 9",
    "lead": "Cho hai lực đồng quy có độ lớn F₁ = 40 N, F₂ = 30 N.",
    "items": [
      {
        "label": "a)",
        "statement": "Độ lớn của hợp lực khi F⃗₁ và F⃗₂ hợp với nhau một góc 0^° là 10 N.",
        "answer": "S"
      },
      {
        "label": "b)",
        "statement": "Độ lớn của hợp lực khi F⃗₁ và F⃗₂ hợp với nhau một góc 180^° là 10 N.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Độ lớn của hợp lực khi F⃗₁ và F⃗₂ hợp với nhau một góc 90^° là 50 N.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Độ lớn của hợp lực khi F⃗₁ và F⃗₂ hợp với nhau một góc 60^° là 60 N.",
        "answer": "S"
      }
    ],
    "explanation": "a) Sai: α = 0^° ⇒ F = F₁ + F₂ = 70 N. b) Đúng: α = 180^° ⇒ F = |F₁ - F₂| = 10 N. c) Đúng: α = 90^° ⇒ F = √(40² + 30²) = 50 N. d) Sai: α = 60^° ⇒ F = √(40² + 30² + 2· 40· 30cos 60^°) = √(3700) ≈ 60,8 N."
  },
  {
    "id": "ip-ch2-b2-1-10",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực • Dạng 1: Bài toán tổng hợp lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "tf",
    "numberLabel": "Câu 10",
    "lead": "Giả sử lực kéo mỗi tàu có độ lớn 8000 N và góc giữa hai dây cáp là 30^°.",
    "items": [
      {
        "label": "a)",
        "statement": "Hợp lực tác dụng vào tàu chở hàng được xác định bởi quy tắc hình bình hành.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Độ lớn hợp lực của hai lực kéo tác dụng vào tàu chở hàng là 13856 N.",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Nếu góc giữa hai dây cáp bằng 90^° thì hợp lực của hai lực kéo có độ lớn là 11313,7 N.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Nếu góc giữa hai dây cáp bằng 90^° thì hợp lực của hai lực kéo hợp với F₁ một góc 60^°.",
        "answer": "S"
      }
    ],
    "explanation": "a) Đúng. b) Sai: khi α = 30^°, F = 2· 8000cos 15^° ≈ 15454,8 N (13856 N ứng với góc 60^°). c) Đúng: khi α = 90^°, F = 8000√(2) ≈ 11313,7 N. d) Sai: vì F₁ = F₂ nên hợp lực là đường phân giác, hợp với F⃗₁ góc 45^°.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 180\" class=\"w-full max-w-[350px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"0\" y=\"0\" width=\"340\" height=\"180\" rx=\"8\" fill=\"#eff6ff\"/>\n    <path d=\"M 195 75 L 285 65 L 300 90 L 285 115 L 195 105 Z\" fill=\"#94a3b8\" stroke=\"#1e293b\" stroke-width=\"1.8\"/>\n    <rect x=\"230\" y=\"78\" width=\"42\" height=\"24\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#334155\"/>\n    <rect x=\"42\" y=\"34\" width=\"46\" height=\"20\" rx=\"5\" fill=\"#2563eb\"/>\n    <rect x=\"42\" y=\"126\" width=\"46\" height=\"20\" rx=\"5\" fill=\"#2563eb\"/>\n    <line x1=\"88\" y1=\"46\" x2=\"195\" y2=\"90\" stroke=\"#475569\" stroke-width=\"1.8\" stroke-dasharray=\"4,2\"/>\n    <line x1=\"88\" y1=\"134\" x2=\"195\" y2=\"90\" stroke=\"#475569\" stroke-width=\"1.8\" stroke-dasharray=\"4,2\"/>\n    <line x1=\"195.0\" y1=\"90.0\" x2=\"129.6\" y2=\"62.9\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><polygon points=\"125.0,61.0 133.8,60.6 130.9,67.6\" fill=\"#dc2626\"/>\n    <line x1=\"195.0\" y1=\"90.0\" x2=\"129.6\" y2=\"117.1\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><polygon points=\"125.0,119.0 130.9,112.4 133.8,119.4\" fill=\"#dc2626\"/>\n    <path d=\"M 155 74 A 42 42 0 0 0 155 106\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"132\" y=\"94\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">30°</text>\n    <text x=\"148\" y=\"54\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">F⃗₁</text>\n    <text x=\"148\" y=\"132\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">F⃗₂</text>\n    <text x=\"200\" y=\"94\" font-size=\"11\" font-weight=\"700\">O</text>\n  </svg></div>"
  },
  {
    "id": "ip-ch2-b2-1-11",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực • Dạng 2: Cân bằng lực – Phân tích lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "short",
    "numberLabel": "Câu 11",
    "question": "Một vật được giữ như trên hình. Vật nặng 5 kg và lực do thanh tác dụng lên vật là 25 N. Biết g = 10 m/s². Góc α bằng bao nhiêu độ (làm tròn kết quả đến hàng đơn vị)?",
    "acceptedAnswers": [
      "30",
      "30°"
    ],
    "displayAnswer": "30°",
    "explanation": "Trọng lượng của vật là P = mg = 5 · 10 = 50 N. Từ điều kiện cân bằng tại O với lực của thanh N = 25 N và trọng lực P = 50 N, ta có sinα = N/P = 25/50 = 0,5 ⇒ α = 30^°.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 205\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"44\" y1=\"18\" x2=\"44\" y2=\"195\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"44\" y1=\"22\" x2=\"36\" y2=\"28\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"32\" x2=\"36\" y2=\"38\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"42\" x2=\"36\" y2=\"48\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"52\" x2=\"36\" y2=\"58\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"62\" x2=\"36\" y2=\"68\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"72\" x2=\"36\" y2=\"78\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"82\" x2=\"36\" y2=\"88\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"92\" x2=\"36\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"102\" x2=\"36\" y2=\"108\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"112\" x2=\"36\" y2=\"118\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"122\" x2=\"36\" y2=\"128\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"132\" x2=\"36\" y2=\"138\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"142\" x2=\"36\" y2=\"148\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"152\" x2=\"36\" y2=\"158\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"162\" x2=\"36\" y2=\"168\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"172\" x2=\"36\" y2=\"178\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"44\" y1=\"182\" x2=\"36\" y2=\"188\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"44\" y1=\"45\" x2=\"210\" y2=\"45\" stroke=\"#475569\" stroke-width=\"2.2\"/>\n    <line x1=\"44\" y1=\"165\" x2=\"210\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"3.2\"/>\n    <circle cx=\"210\" cy=\"45\" r=\"4\" fill=\"#0f172a\"/>\n    <text x=\"218\" y=\"42\" font-size=\"12\" font-weight=\"800\">O</text>\n    <text x=\"125\" y=\"122\" font-size=\"12\" font-weight=\"800\" fill=\"#0f172a\">(2)</text>\n    <line x1=\"210\" y1=\"45\" x2=\"210\" y2=\"115\" stroke=\"#475569\" stroke-width=\"1.8\"/>\n    <rect x=\"192\" y=\"115\" width=\"36\" height=\"28\" rx=\"4\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"210.0\" y1=\"129.0\" x2=\"210.0\" y2=\"179.0\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><polygon points=\"210.0,184.0 206.2,176.0 213.8,176.0\" fill=\"#dc2626\"/>\n    <text x=\"218\" y=\"178\" font-size=\"12\" font-weight=\"800\" fill=\"#dc2626\">P⃗</text>\n  </svg></div>"
  },
  {
    "id": "ip-ch2-b2-1-12",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực • Dạng 2: Cân bằng lực – Phân tích lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "short",
    "numberLabel": "Câu 12",
    "question": "Một vật được treo vào một sợi dây đang nằm cân bằng trên mặt phẳng nghiêng như hình vẽ. Biết vật có trọng lực P = 80 N, α = 30^°. Lực căng của dây là bao nhiêu?",
    "acceptedAnswers": [
      "40",
      "40 N",
      "40N"
    ],
    "displayAnswer": "40",
    "explanation": "Chiếu điều kiện cân bằng dọc theo mặt phẳng nghiêng (bỏ qua ma sát): T = Psinα = 80sin 30^° = 40 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 330 190\" class=\"w-full max-w-[340px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <polygon points=\"40,168 290,168 290,45\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <path d=\"M 102 168 A 62 62 0 0 0 94 141\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.6\"/>\n    <text x=\"108\" y=\"159\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">30° (α)</text>\n    <g transform=\"translate(185,97) rotate(-26.2)\">\n      <rect x=\"-24\" y=\"-26\" width=\"48\" height=\"26\" rx=\"3\" fill=\"#93c5fd\" stroke=\"#1e3a8a\" stroke-width=\"1.8\"/>\n    </g>\n    <line x1=\"205\" y1=\"75\" x2=\"278\" y2=\"39\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"290\" y1=\"45\" x2=\"274\" y2=\"28\" stroke=\"#334155\" stroke-width=\"4\"/>\n  </svg></div>"
  },
  {
    "id": "ip-ch2-b2-1-13",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.1. Tổng hợp và phân tích lực. Cân bằng lực • Dạng 2: Cân bằng lực – Phân tích lực",
    "partShort": "Ch2 • Bài 2.1",
    "type": "short",
    "numberLabel": "Câu 13",
    "question": "Người ta treo một cái đèn trọng lượng P = 3 N vào một giá đỡ gồm hai thanh cứng nhẹ AB và AC như hình vẽ. Biết rằng α = 60^° và g = 10 m/s². Hãy xác định độ lớn của lực mà bóng đèn mà tác dụng lên thanh AB.",
    "acceptedAnswers": [
      "5,2",
      "5.2",
      "5,20",
      "5.20"
    ],
    "displayAnswer": "5,2",
    "explanation": "Tại nút A cân bằng: T_ACcosα = P ⇒ T_AC = P/(cos 60^°) = 6 N. Lực nén lên thanh ngang AB là F_AB = T_ACsinα = Ptan 60^° = 3√(3) ≈ 5,2 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 290 195\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"52\" y1=\"20\" x2=\"52\" y2=\"185\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"52\" y1=\"24\" x2=\"44\" y2=\"30\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"34\" x2=\"44\" y2=\"40\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"44\" x2=\"44\" y2=\"50\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"54\" x2=\"44\" y2=\"60\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"64\" x2=\"44\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"74\" x2=\"44\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"84\" x2=\"44\" y2=\"90\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"94\" x2=\"44\" y2=\"100\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"104\" x2=\"44\" y2=\"110\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"114\" x2=\"44\" y2=\"120\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"124\" x2=\"44\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"134\" x2=\"44\" y2=\"140\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"144\" x2=\"44\" y2=\"150\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"154\" x2=\"44\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"164\" x2=\"44\" y2=\"170\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"52\" y1=\"174\" x2=\"44\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"52\" y1=\"128\" x2=\"232\" y2=\"128\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n    <line x1=\"52\" y1=\"32\" x2=\"232\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"2.4\"/>\n    <path d=\"M 52 64 A 32 32 0 0 0 80 47\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.6\"/>\n    <text x=\"64\" y=\"78\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">α = 60°</text>\n    <text x=\"36\" y=\"36\" font-size=\"12\" font-weight=\"800\">C</text>\n    <text x=\"36\" y=\"132\" font-size=\"12\" font-weight=\"800\">B</text>\n    <text x=\"238\" y=\"128\" font-size=\"12\" font-weight=\"800\">A</text>\n    <line x1=\"232\" y1=\"128\" x2=\"232\" y2=\"154\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n    <circle cx=\"232\" cy=\"166\" r=\"12\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.8\"/>\n    <text x=\"232\" y=\"170\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\">3 N</text>\n  </svg></div>"
  },
  {
    "id": "ip-ch2-b2-2-1",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Trong các cách viết hệ thức của định luật 2 Niu-tơn sau đây, cách viết nào đúng?",
    "options": [
      {
        "key": "A",
        "text": "F⃗ = -m.a⃗."
      },
      {
        "key": "B",
        "text": "F⃗ = m.a⃗."
      },
      {
        "key": "C",
        "text": "F⃗ = m.a."
      },
      {
        "key": "D",
        "text": "F⃗ = m⃗.a."
      }
    ],
    "correctKey": "B",
    "explanation": "Hệ thức của định luật II Newton ở dạng vectơ là F⃗ = ma⃗ (trong đó khối lượng m là đại lượng vô hướng, còn F⃗ và a⃗ là hai vectơ cùng hướng)."
  },
  {
    "id": "ip-ch2-b2-2-2",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Đơn vị đo lực Niu-tơn được viết theo các đơn vị cơ bản trong hệ SI là",
    "options": [
      {
        "key": "A",
        "text": "kg/m²."
      },
      {
        "key": "B",
        "text": "kg/s²."
      },
      {
        "key": "C",
        "text": "kg.m²/s."
      },
      {
        "key": "D",
        "text": "kg.m/s²."
      }
    ],
    "correctKey": "D",
    "explanation": "Từ F = ma, đơn vị lực 1 N = 1 kg·m/s²."
  },
  {
    "id": "ip-ch2-b2-2-3",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Lực hãm không đổi có độ lớn F tác dụng vào vật khối lượng m đang chuyển động với vận tốc ban đầu v. Sau thời gian t bao lâu thì vật đó đứng yên?",
    "options": [
      {
        "key": "A",
        "text": "t = vF/m."
      },
      {
        "key": "B",
        "text": "t = mv/F."
      },
      {
        "key": "C",
        "text": "t = F/mv."
      },
      {
        "key": "D",
        "text": "t = v/mF."
      }
    ],
    "correctKey": "B",
    "explanation": "Độ lớn gia tốc hãm là a = F/m. Thời gian để vật dừng lại (v' = 0) là t = v/a = mv/F."
  },
  {
    "id": "ip-ch2-b2-2-4",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Chọn câu phát biểu đúng?",
    "options": [
      {
        "key": "A",
        "text": "Lực là nguyên nhân làm biến đổi chuyển động của một vật."
      },
      {
        "key": "B",
        "text": "Lực là nguyên nhân duy trì chuyển động của một vật."
      },
      {
        "key": "C",
        "text": "Nếu không có lực tác dụng vào vật thì vật không chuyển động."
      },
      {
        "key": "D",
        "text": "Không cần có lực tác dụng thì vật vẫn chuyển động nhanh dần được."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật I và II Newton, lực là nguyên nhân gây ra gia tốc, tức là làm biến đổi chuyển động của vật (không phải duy trì chuyển động)."
  },
  {
    "id": "ip-ch2-b2-2-5",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Cặp “lực và phản lực” trong định luật 3 Niu-tơn",
    "options": [
      {
        "key": "A",
        "text": "không cùng bản chất."
      },
      {
        "key": "B",
        "text": "cùng bản chất."
      },
      {
        "key": "C",
        "text": "tác dụng vào cùng một vật."
      },
      {
        "key": "D",
        "text": "bằng nhau về độ lớn nhưng không cùng giá."
      }
    ],
    "correctKey": "B",
    "explanation": "Cặp lực và phản lực luôn xuất hiện và mất đi đồng thời, có cùng bản chất, cùng giá, cùng độ lớn, ngược chiều và tác dụng vào hai vật khác nhau."
  },
  {
    "id": "ip-ch2-b2-2-6",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Chọn phát biểu đúng về định luật III Niu-tơn?",
    "options": [
      {
        "key": "A",
        "text": "Khi vật A tác dụng lên vật B một lực, thì vật B cũng tác dụng trở lại vật A một lực. Hai lực này là hai lực trực đối: F⃗_AB = -F⃗_BA."
      },
      {
        "key": "B",
        "text": "Khi vật A tác dụng lên vật B một lực, thì vật B không tác dụng lực trở lại vật#A."
      },
      {
        "key": "C",
        "text": "Khi vật A tác dụng lên vật B một lực, thì vật B cũng tác dụng trở lại vật A một lực. Hai lực này là hai lực cân bằng nhau."
      },
      {
        "key": "D",
        "text": "Khi vật A tác dụng lên vật B một lực, thì vật B cũng tác dụng trở lại vật A một lực. Hai lực này là hai lực trực đối: F⃗_AB = F⃗_BA = 0⃗."
      }
    ],
    "correctKey": "A",
    "explanation": "Định luật III Newton: Khi vật A tác dụng lên vật B một lực thì vật B cũng tác dụng trở lại vật A một lực; hai lực này là hai lực trực đối: F⃗_AB = -F⃗_BA."
  },
  {
    "id": "ip-ch2-b2-2-7",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Định luật II Niu-tơn cho biết",
    "options": [
      {
        "key": "A",
        "text": "lực là nguyên nhân làm xuất hiện gia tốc của vật."
      },
      {
        "key": "B",
        "text": "mối liên hệ giữa khối lượng và vận tốc của vật."
      },
      {
        "key": "C",
        "text": "mối liên hệ giữa vận tốc, gia tốc và thời gian."
      },
      {
        "key": "D",
        "text": "lực là nguyên nhân gây ra chuyển động."
      }
    ],
    "correctKey": "A",
    "explanation": "Định luật II Newton (a⃗ = F⃗/m) cho biết lực là nguyên nhân làm xuất hiện gia tốc của vật."
  },
  {
    "id": "ip-ch2-b2-2-8",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Cho các phát biểu sau:\n– Định luật I Niu-tơn còn được gọi là định luật quán tính.\n– Mọi vật đều có xu hướng bảo toàn vận tốc của mình.\n– Chuyển động biến đổi đều được gọi là chuyển động theo quán tính.\n– Quán tính là tính chất của mọi vật có xu hướng bảo toàn vận tốc cả về hướng và độ lớn.\nSố phát biểu đúng là",
    "options": [
      {
        "key": "A",
        "text": "1."
      },
      {
        "key": "B",
        "text": "3."
      },
      {
        "key": "C",
        "text": "4."
      },
      {
        "key": "D",
        "text": "2."
      }
    ],
    "correctKey": "B",
    "explanation": "Có 3 phát biểu đúng (1, 2, 4). Phát biểu 3 sai vì chuyển động thẳng đều mới được gọi là chuyển động theo quán tính."
  },
  {
    "id": "ip-ch2-b2-2-9",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Chọn phát biểu đúng?",
    "options": [
      {
        "key": "A",
        "text": "Khi vật bị biến dạng hoặc vận tốc của vật thay đổi thì chắc chắn đã có lực tác dụng lên vật."
      },
      {
        "key": "B",
        "text": "Khi một vật đang chuyển động mà đột nhiên không còn lực nào tác dụng lên vật nữa thì vật sẽ dừng lại ngay lập tức."
      },
      {
        "key": "C",
        "text": "Lực là nguyên nhân gây ra chuyển động vì khi ta tác dụng lực lên một vật đang đứng yên thì vật đó bắt đầu chuyển động."
      },
      {
        "key": "D",
        "text": "Theo định luật 1 Niu-tơn, nếu một vật không chịu tác dụng của lực nào thì vật phải đứng yên."
      }
    ],
    "correctKey": "A",
    "explanation": "Tác dụng của lực là làm biến dạng vật hoặc làm thay đổi vận tốc (gây ra gia tốc) cho vật."
  },
  {
    "id": "ip-ch2-b2-2-10",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Nếu hợp lực tác dụng lên một vật là khác không và không đổi thì",
    "options": [
      {
        "key": "A",
        "text": "gia tốc của vật tăng dần."
      },
      {
        "key": "B",
        "text": "vận tốc của vật không đổi."
      },
      {
        "key": "C",
        "text": "gia tốc của vật không đổi."
      },
      {
        "key": "D",
        "text": "vật đứng cân bằng."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định luật II Newton a⃗ = F⃗/m, nếu F⃗ ≠ 0⃗ và không đổi thì gia tốc a⃗ của vật không đổi."
  },
  {
    "id": "ip-ch2-b2-2-11",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Tìm kết luận chưa chính xác?",
    "options": [
      {
        "key": "A",
        "text": "Nếu chỉ có một lực duy nhất tác dụng lên vật thì vận tốc của vật thay đổi."
      },
      {
        "key": "B",
        "text": "Nếu có lực tác dụng lên vật thì độ lớn vận tốc của vật bị thay đổi."
      },
      {
        "key": "C",
        "text": "Nếu có nhiều lực tác dụng lên vật mà các lực này cân bằng nhau thì vận tốc của vật không thay đổi."
      },
      {
        "key": "D",
        "text": "Nếu vận tốc của vật không đổi thì không có lực nào tác dụng lên vật hoặc các lực tác dụng lên vật cân bằng."
      }
    ],
    "correctKey": "B",
    "explanation": "Nếu có nhiều lực cân bằng nhau tác dụng lên vật, hoặc lực hướng tâm vuông góc với vận tốc (như chuyển động tròn đều), thì độ lớn vận tốc của vật không thay đổi."
  },
  {
    "id": "ip-ch2-b2-2-12",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Trường hợp nào sau đây liên quan đến quán tính?",
    "options": [
      {
        "key": "A",
        "text": "Vật rơi tự do."
      },
      {
        "key": "B",
        "text": "Vật rơi trong không khí."
      },
      {
        "key": "C",
        "text": "Chiếc bè trôi trên sông."
      },
      {
        "key": "D",
        "text": "Giũ quần áo cho sạch bụi."
      }
    ],
    "correctKey": "D",
    "explanation": "Khi giũ mạnh quần áo, quần áo chuyển động nhanh rồi dừng đột ngột, các hạt bụi theo quán tính tiếp tục chuyển động và văng ra khỏi quần áo."
  },
  {
    "id": "ip-ch2-b2-2-13",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Đại lượng đặc trưng cho mức quán tính của một vật là",
    "options": [
      {
        "key": "A",
        "text": "vận tốc."
      },
      {
        "key": "B",
        "text": "lực."
      },
      {
        "key": "C",
        "text": "trọng lượng."
      },
      {
        "key": "D",
        "text": "khối lượng."
      }
    ],
    "correctKey": "D",
    "explanation": "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật."
  },
  {
    "id": "ip-ch2-b2-2-14",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Theo định luật III Niu-tơn thì lực và phản lực là cặp lực",
    "options": [
      {
        "key": "A",
        "text": "cân bằng."
      },
      {
        "key": "B",
        "text": "cùng phương, cùng chiều và cùng độ lớn."
      },
      {
        "key": "C",
        "text": "có cùng điểm đặt."
      },
      {
        "key": "D",
        "text": "xuất hiện và mất đi đồng thời."
      }
    ],
    "correctKey": "D",
    "explanation": "Lực và phản lực luôn xuất hiện và mất đi đồng thời; chúng không cân bằng vì đặt vào hai vật khác nhau."
  },
  {
    "id": "ip-ch2-b2-2-15",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Chọn câu trả lời đúng khi nói về sự cân bằng lực",
    "options": [
      {
        "key": "A",
        "text": "Một vật đứng yên vì các lực tác dụng lên nó cân bằng nhau."
      },
      {
        "key": "B",
        "text": "Một vật chuyển động thẳng đều là vì các lực tác dụng lên nó cân bằng nhau."
      },
      {
        "key": "C",
        "text": "Hai lực cân bằng là hai lực cùng tác dụng vào một vật, cùng giá, cùng độ lớn nhưng ngược chiều."
      },
      {
        "key": "D",
        "text": "Các phát biểu A, B, C đều đúng"
      }
    ],
    "correctKey": "D",
    "explanation": "Cả A, B, C đều đúng theo định nghĩa hai lực cân bằng và định luật I Newton."
  },
  {
    "id": "ip-ch2-b2-2-16",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Điều nào sau đây là sai với ý nghĩa của quán tính của một vật",
    "options": [
      {
        "key": "A",
        "text": "Quán tính là tính chất của mọi vật bảo toàn vận tốc của mình khi không chịu lực nào tác dụng hoặc khi chịu tác dụng của những lực cân bằng nhau"
      },
      {
        "key": "B",
        "text": "Chuyển động thẳng đều được gọi là chuyển động do quán tính"
      },
      {
        "key": "C",
        "text": "Những vật có khối lượng rất nhỏ thì không có quán tính"
      },
      {
        "key": "D",
        "text": "Nguyên nhân làm cho các vật tiếp tục chuyển động thẳng đều khi các lực tác dụng vào nó mất đi chính là tính quán tính của vật"
      }
    ],
    "correctKey": "C",
    "explanation": "Mọi vật có khối lượng (m > 0) đều có quán tính, dù khối lượng nhỏ thì quán tính nhỏ chứ không phải không có quán tính."
  },
  {
    "id": "ip-ch2-b2-2-17",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Chọn câu trả lời đúng. Hai lực cân bằng nhau là hai lực:",
    "options": [
      {
        "key": "A",
        "text": "có cùng độ lớn, cùng giá và ngược chiều"
      },
      {
        "key": "B",
        "text": "có cùng độ lớn, cùng giá, ngược chiều và cùng tác dụng đồng thời lên một vật"
      },
      {
        "key": "C",
        "text": "có cùng độ lớn, ngược chiều và cùng tác dụng đồng thời lên một vật"
      },
      {
        "key": "D",
        "text": "có cùng độ lớn, cùng giá, ngược chiều và cùng tác dụng lên một vật trong những khoảng tgian như nhau"
      }
    ],
    "correctKey": "D",
    "explanation": "Hai lực cân bằng là hai lực cùng tác dụng đồng thời lên một vật, cùng giá, cùng độ lớn và ngược chiều (đúng theo định nghĩa là phương án B; lưu ý bảng đáp án gốc IPclass trang 83 ghi D)."
  },
  {
    "id": "ip-ch2-b2-2-18",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Trong những khẳng định sau đây, cái nào là đúng và đầy đủ nhất ?",
    "options": [
      {
        "key": "A",
        "text": "Quán tính là tính chất của các vật có xu hướng bảo toàn vận tốc của chúng"
      },
      {
        "key": "B",
        "text": "Quán tính là tính chất của các vật có xu hướng giữ nguyên trạng thái chuyển động thẳng đều"
      },
      {
        "key": "C",
        "text": "Quán tính là tính chất của các vật có tính ì, chống lại sự chuyển động"
      },
      {
        "key": "D",
        "text": "Quán tính là tính chất của các vật có xu hướng giữ nguyên tốc độ chuyển động của chúng"
      }
    ],
    "correctKey": "A",
    "explanation": "Quán tính là tính chất của mọi vật có xu hướng bảo toàn vận tốc (cả hướng và độ lớn, kể cả khi đứng yên v = 0)."
  },
  {
    "id": "ip-ch2-b2-2-19",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 19",
    "question": "Điều nào sau đây là sai ? Khi một lực tác dụng lên một vật, nó truyền cho vật một gia tốc:",
    "options": [
      {
        "key": "A",
        "text": "cùng phương với lực tác dụng"
      },
      {
        "key": "B",
        "text": "cùng phương và cùng chiều với lực tác dụng"
      },
      {
        "key": "C",
        "text": "có độ lớn tỉ lệ nghịch với bình phương klượng của vật"
      },
      {
        "key": "D",
        "text": "có độ lớn tỉ lệ thuận với độ lớn của lực tác dụng"
      }
    ],
    "correctKey": "C",
    "explanation": "Định luật II Newton: a = F/m (gia tốc tỉ lệ nghịch với khối lượng m, không phải m²). Chọn C. (Lưu ý: Bảng đáp án PDF gốc in D là nhầm lẫn)."
  },
  {
    "id": "ip-ch2-b2-2-20",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 20",
    "question": "Trong các đặc điểm sau đây, đặc điểm nào không phải là đặc điểm của hệ lực cân bằng ?",
    "options": [
      {
        "key": "A",
        "text": "Đặt lên hai vật khác nhau"
      },
      {
        "key": "B",
        "text": "Có độ lớn như nhau"
      },
      {
        "key": "C",
        "text": "Cùng nằm trên một đường thẳng"
      },
      {
        "key": "D",
        "text": "Ngược chiều nhau"
      }
    ],
    "correctKey": "A",
    "explanation": "Hai lực cân bằng phải cùng tác dụng lên một vật, không phải đặt lên hai vật khác nhau."
  },
  {
    "id": "ip-ch2-b2-2-21",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 21",
    "question": "Điều nào sau đây là sai khi nói về đặc điểm của hai lực cân bằng",
    "options": [
      {
        "key": "A",
        "text": "Hai lực có cùng giá"
      },
      {
        "key": "B",
        "text": "Hai lực đặt vào hai vật khác nhau"
      },
      {
        "key": "C",
        "text": "Hai lực ngược chiều nhau"
      },
      {
        "key": "D",
        "text": "Hai lực có cùng độ lớn"
      }
    ],
    "correctKey": "B",
    "explanation": "Hai lực cân bằng cùng tác dụng vào một vật; chỉ cặp lực – phản lực mới đặt vào hai vật khác nhau."
  },
  {
    "id": "ip-ch2-b2-2-22",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 22",
    "question": "Lực và phản lực có:",
    "options": [
      {
        "key": "A",
        "text": "Cùng phương cùng độ lớn nhưng ngược chiều và tác dụng lên cùng một vật."
      },
      {
        "key": "B",
        "text": "Cùng giá cùng độ lớn nhưng ngược chiều."
      },
      {
        "key": "C",
        "text": "Cùng phương cùng độ lớn nhưng cùng chiều."
      },
      {
        "key": "D",
        "text": "Cùng giá cùng độ lớn nhưng cùng chiều."
      }
    ],
    "correctKey": "B",
    "explanation": "Lực và phản lực là hai lực trực đối: cùng giá, cùng độ lớn, ngược chiều và đặt vào hai vật khác nhau."
  },
  {
    "id": "ip-ch2-b2-2-23",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 23",
    "question": "Lực và phản lực không có tính chất sau:",
    "options": [
      {
        "key": "A",
        "text": "luôn xuất hiện từng cặp."
      },
      {
        "key": "B",
        "text": "luôn cùng loại."
      },
      {
        "key": "C",
        "text": "luôn cân bằng nhau."
      },
      {
        "key": "D",
        "text": "luôn cùng giá ngược chiều."
      }
    ],
    "correctKey": "C",
    "explanation": "Lực và phản lực không thể cân bằng nhau vì chúng tác dụng vào hai vật khác nhau."
  },
  {
    "id": "ip-ch2-b2-2-24",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 24",
    "question": "Chọn câu đúng:",
    "options": [
      {
        "key": "A",
        "text": "Lực là nguyên nhân gây ra chuyển động."
      },
      {
        "key": "B",
        "text": "Lực là nguyên nhân làm biến đổi vận tốc."
      },
      {
        "key": "C",
        "text": "Có lực tác dụng lên vật thì vật mới chuyển động."
      },
      {
        "key": "D",
        "text": "Lực không thể cùng hướng với gia tốc."
      }
    ],
    "correctKey": "B",
    "explanation": "Lực gây ra gia tốc, tức là nguyên nhân làm biến đổi vận tốc của vật."
  },
  {
    "id": "ip-ch2-b2-2-25",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 25",
    "question": "Chọn câu trả lời đúng: Theo định luật II N",
    "options": [
      {
        "key": "A",
        "text": "Lực tác dụng vào vật tỉ lệ thuận với khối lượng của vật và được tính bởi công thức F⃗ = ma⃗"
      },
      {
        "key": "B",
        "text": "Lực tác dụng vào vật tỉ lệ thuận với gia tốc của vật và được tính bởi công thức F⃗ = ma⃗"
      },
      {
        "key": "C",
        "text": "Khối lượng của vật tỉ lệ thuận với lực tác dụng vào vật và được tính bởi công thức: a⃗ = F⃗/m"
      },
      {
        "key": "D",
        "text": "Gia tốc của một vật tỉ lệ thuận với lực tác dụng vào vật và tỉ lệ nghịch với khối lượng của vật và được tính bởi công thức: a⃗ = F⃗/m"
      }
    ],
    "correctKey": "D",
    "explanation": "Phát biểu chuẩn của định luật II Newton: Gia tốc của một vật cùng hướng với lực tác dụng lên vật; độ lớn của gia tốc tỉ lệ thuận với độ lớn của lực và tỉ lệ nghịch với khối lượng của vật: a⃗ = F⃗/m."
  },
  {
    "id": "ip-ch2-b2-2-26",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 26",
    "question": "Một người làm động tác “hít đất”: nằm sấp, chống tay xuống sàn để nâng người lên thì",
    "options": [
      {
        "key": "A",
        "text": "người đó tác dụng lên sàn một lực hướng lên."
      },
      {
        "key": "B",
        "text": "người đó không tác dụng lực lên sàn."
      },
      {
        "key": "C",
        "text": "sàn tác dụng lên người đó một lực hướng lên."
      },
      {
        "key": "D",
        "text": "sàn không tác dụng lực lên người đó."
      }
    ],
    "correctKey": "C",
    "explanation": "Khi chống tay đẩy sàn hướng xuống, theo định luật III Newton, sàn tác dụng trở lại tay người một phản lực hướng lên giúp nâng người lên."
  },
  {
    "id": "ip-ch2-b2-2-27",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 27",
    "question": "Khi nói về một vật tác dụng của lực, phát biểu nào sau đây đúng?",
    "options": [
      {
        "key": "A",
        "text": "khi không có lực tác dụng, vật không thể chuyển động."
      },
      {
        "key": "B",
        "text": "Khi ngừng tác dụng lực lên vật, vật này sẽ dừng lại."
      },
      {
        "key": "C",
        "text": "Gia tốc của vật luôn cùng chiều với lực tác dụng."
      },
      {
        "key": "D",
        "text": "Khi có lực tác dụng lên vật, vận tốc của vật tăng."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo a⃗ = F⃗/m (với m > 0), vectơ gia tốc luôn cùng phương, cùng chiều với hợp lực tác dụng lên vật."
  },
  {
    "id": "ip-ch2-b2-2-28",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 28",
    "question": "Trong một sự cố giao thông, ôtô tải chạm vào ôtô con đang chạy ngược chiều. Nhận định nào sau là đúng?",
    "options": [
      {
        "key": "A",
        "text": "Lực mà ôtô tải tác dụng lên ôtô con lớn hơn lực mà ôtô con tác dụng lên ôtô tải."
      },
      {
        "key": "B",
        "text": "Ôtô con nhận được gia tốc lớn hơn ôtô tải."
      },
      {
        "key": "C",
        "text": "Lực mà ôtô tải tác dụng lên ôtô con nhỏ hơn lực mà ôtô con tác dụng lên ôtô tải."
      },
      {
        "key": "D",
        "text": "Ôtô tải nhận được gia tốc lớn hơn ôtô con."
      }
    ],
    "correctKey": "B",
    "explanation": "Lực tương tác giữa hai xe có độ lớn bằng nhau theo định luật III Newton; vì khối lượng ô tô con nhỏ hơn ô tô tải nên a = F/m của ô tô con lớn hơn."
  },
  {
    "id": "ip-ch2-b2-2-29",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 29",
    "question": "Các lực tác dụng lên vật cân bằng nhau khi vật chuyển động",
    "options": [
      {
        "key": "A",
        "text": "thẳng đều."
      },
      {
        "key": "B",
        "text": "biến đổi đều."
      },
      {
        "key": "C",
        "text": "thẳng."
      },
      {
        "key": "D",
        "text": "tròn đều."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật I Newton, khi hợp lực tác dụng lên vật bằng không và vật đang chuyển động thì nó tiếp tục chuyển động thẳng đều."
  },
  {
    "id": "ip-ch2-b2-2-30",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 30",
    "question": "Khi một ô tô tăng tốc đột ngột từ trạng thái nghỉ thì người ngồi trên xe",
    "options": [
      {
        "key": "A",
        "text": "ngả người sang bên trái."
      },
      {
        "key": "B",
        "text": "chúi người về phía trước."
      },
      {
        "key": "C",
        "text": "ngả người về phía sau."
      },
      {
        "key": "D",
        "text": "ngả người sang bên phải."
      }
    ],
    "correctKey": "C",
    "explanation": "Khi xe tăng tốc đột ngột về phía trước, phần thân dưới theo xe tiến lên trước, còn phần thân trên theo quán tính có xu hướng giữ nguyên trạng thái đứng yên nên bị ngả về phía sau."
  },
  {
    "id": "ip-ch2-b2-2-31",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 31",
    "question": "Một người kéo xe hàng trên mặt sàn nằm ngang, lực tác dụng lên người để làm người chuyển động về phía trước là lực mà",
    "options": [
      {
        "key": "A",
        "text": "người tác dụng vào xe."
      },
      {
        "key": "B",
        "text": "xe tác dụng vào người."
      },
      {
        "key": "C",
        "text": "người tác dụng vào mặt đất."
      },
      {
        "key": "D",
        "text": "mặt đất tác dụng vào người."
      }
    ],
    "correctKey": "D",
    "explanation": "Chân người đạp vào mặt đất về phía sau; theo định luật III Newton, mặt đất tác dụng vào người phản lực (lực ma sát nghỉ) hướng về phía trước làm người tiến lên."
  },
  {
    "id": "ip-ch2-b2-2-32",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 32",
    "question": "Một vật đang chuyển động theo một hướng nhất định với tốc độ 5 m/s. Nếu bỗng nhiên các lực tác dụng lên nó mất đi thì vật",
    "options": [
      {
        "key": "A",
        "text": "dừng lại ngay."
      },
      {
        "key": "B",
        "text": "đổi hướng chuyển động."
      },
      {
        "key": "C",
        "text": "chuyển động chậm dần rồi mới dừng lại."
      },
      {
        "key": "D",
        "text": "chuyển động theo hướng cũ với tốc độ 5 m/s"
      }
    ],
    "correctKey": "D",
    "explanation": "Theo định luật I Newton, khi không còn lực tác dụng, vật giữ nguyên trạng thái chuyển động thẳng đều theo hướng cũ với tốc độ 5 m/s."
  },
  {
    "id": "ip-ch2-b2-2-33",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 33",
    "question": "Có hai nhận định sau đây:\n(1) Một vật đang đứng yên. Ta không thể kết luận: vật không chịu tác dụng của lực nào.\n(2) Một hành khách ngồi ở cuối xe. Nếu xe phanh gấp thì một túi xách ở phía trước bay về phía anh ta. Chọn phương án đúng?",
    "options": [
      {
        "key": "A",
        "text": "(1) sai, (2) sai."
      },
      {
        "key": "B",
        "text": "(1) đúng, (2) đúng."
      },
      {
        "key": "C",
        "text": "(1) đúng, (2) sai."
      },
      {
        "key": "D",
        "text": "(1) sai, (2) đúng."
      }
    ],
    "correctKey": "C",
    "explanation": "(1) Đúng vì vật đứng yên có thể đang chịu tác dụng của các lực cân bằng nhau. (2) Sai vì khi xe phanh gấp, túi xách theo quán tính lao về phía trước, tức là ra xa hành khách ở cuối xe."
  },
  {
    "id": "ip-ch2-b2-2-34",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 34",
    "question": "Đồ thị vận tốc theo thời gian của một vật chuyển động thẳng được cho như hình vẽ bên dưới:\nHợp lực tác dụng lên vật bằng không khi vật chuyển động trên đoạn",
    "options": [
      {
        "key": "A",
        "text": "NO."
      },
      {
        "key": "B",
        "text": "MN."
      },
      {
        "key": "C",
        "text": "PQ."
      },
      {
        "key": "D",
        "text": "MN và OP."
      }
    ],
    "correctKey": "D",
    "explanation": "Hợp lực bằng 0 khi vật chuyển động thẳng đều (a = 0, đoạn đồ thị v–t nằm ngang). Trên hình vẽ cả hai đoạn MN và OP đều nằm ngang nên hợp lực bằng 0 trên cả MN và OP (D). (Bảng đáp án PDF gốc in B).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t(s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v(m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><polyline points=\"50.0,71.2 107.6,71.2 181.0,145.0 220.3,145.0 291.0,84.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"71.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"107.6\" cy=\"71.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"181.0\" cy=\"145.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"220.3\" cy=\"145.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"291.0\" cy=\"84.3\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"34.0\" y=\"75.2\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">M</text><text x=\"107.6\" y=\"63.2\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">N</text><text x=\"177.0\" y=\"137.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">O</text><text x=\"222.3\" y=\"137.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">P</text><text x=\"297.0\" y=\"84.3\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">Q</text></svg></div>"
  },
  {
    "id": "ip-ch2-b2-2-35",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "tf",
    "numberLabel": "Câu 35",
    "lead": "Phát biểu sau là đúng hay sai?",
    "items": [
      {
        "label": "a)",
        "statement": "Định luật I Niu-tơn còn được gọi là định luật quán tính.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Mọi vật đều có xu hướng bảo toàn vận tốc của mình.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Chuyển động biến đổi đều được gọi là chuyển động theo quán tính.",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Quán tính là tính chất của mọi vật có xu hướng bảo toàn về độ lớn vận tốc không bảo toàn về hướng của vận tốc.",
        "answer": "S"
      }
    ],
    "explanation": "a) Đúng. b) Đúng. c) Sai vì chuyển động thẳng đều mới là chuyển động theo quán tính. d) Sai vì quán tính bảo toàn cả hướng và độ lớn của vận tốc."
  },
  {
    "id": "ip-ch2-b2-2-36",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "tf",
    "numberLabel": "Câu 36",
    "lead": "Một hành khách ngồi trong ô tô. Các tình huống sau là đúng hay sai?",
    "items": [
      {
        "label": "a)",
        "statement": "Xe đột ngột tăng tốc, hành khách sẽ chúi người về phía trước.",
        "answer": "S"
      },
      {
        "label": "b)",
        "statement": "Xe phanh gấp, hành khách sẽ ngả người về phía trước.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Khi xe rẽ nhanh sang trái thì người sẽ nghiêng về phía bên phải.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Việc đeo dây an toàn khi ngồi trên ô tô giúp người ngồi không bị văng ra khi xe thay đổi vận tốc đột ngột.",
        "answer": "Đ"
      }
    ],
    "explanation": "a) Sai: khi xe tăng tốc đột ngột, người ngả về phía sau. b) Đúng. c) Đúng: theo quán tính người giữ hướng chuyển động thẳng nên nghiêng sang phải khi xe rẽ trái. d) Đúng."
  },
  {
    "id": "ip-ch2-b2-2-37",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 37",
    "question": "Một vật có khối lượng m = 2,5 kg, chuyển động với gia tốc a = 0,05 m/s². Lực tác dụng vào vật là",
    "options": [
      {
        "key": "A",
        "text": "F = 0,215 N."
      },
      {
        "key": "B",
        "text": "F = 0,125 N."
      },
      {
        "key": "C",
        "text": "F = 70 N."
      },
      {
        "key": "D",
        "text": "F = 50 N."
      }
    ],
    "correctKey": "B",
    "explanation": "Áp dụng định luật II Newton: F = ma = 2,5 · 0,05 = 0,125 N."
  },
  {
    "id": "ip-ch2-b2-2-38",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 38",
    "question": "Một quả bóng đang nằm yên trên mặt đất thì bị một cầu thủ đá bằng một lực 13,5 N và bóng thu được gia tốc 6,5 m/s². Bỏ qua mọi ma sát. Khối lượng của bóng là",
    "options": [
      {
        "key": "A",
        "text": "2,08 kg."
      },
      {
        "key": "B",
        "text": "0,50 kg."
      },
      {
        "key": "C",
        "text": "0,80 kg."
      },
      {
        "key": "D",
        "text": "5,00 kg."
      }
    ],
    "correctKey": "A",
    "explanation": "m = F/a = 13,5/6,5 ≈ 2,08 kg."
  },
  {
    "id": "ip-ch2-b2-2-39",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 39",
    "question": "Một vật có khối lượng 2 kg chuyển động thẳng nhanh dần đều từ trạng thái nghỉ. Vật đi được 100 cm trong 0,25 s. Gia tốc của vật và hợp lực tác dụng lên vật có giá trị lần lượt là",
    "options": [
      {
        "key": "A",
        "text": "32 m/s²; 64 N."
      },
      {
        "key": "B",
        "text": "0,64 m/s²; 1,2 N."
      },
      {
        "key": "C",
        "text": "6,4 m/s²; 12,8 N."
      },
      {
        "key": "D",
        "text": "64 m/s²; 128 N."
      }
    ],
    "correctKey": "A",
    "explanation": "Đổi s = 100 cm = 1 m. Từ s = 1/2at² ⇒ a = 2s/t² = (2· 1)/0,25² = 32 m/s², suy ra F = ma = 2· 32 = 64 N."
  },
  {
    "id": "ip-ch2-b2-2-40",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 40",
    "question": "Lần lượt tác dụng lực có độ lớn F₁ và F₂ lên một vật khối lượng m, vật thu được gia tốc có độ lớn lần lượt là a₁ và a₂. Biết 1,5F₁ = F₂. Bỏ qua mọi ma sát. Tỉ số a₂/a₁ là",
    "options": [
      {
        "key": "A",
        "text": "3/2."
      },
      {
        "key": "B",
        "text": "2/3."
      },
      {
        "key": "C",
        "text": "3."
      },
      {
        "key": "D",
        "text": "1/3."
      }
    ],
    "correctKey": "A",
    "explanation": "Vì gia tốc tỉ lệ thuận với lực khi khối lượng không đổi: a₂/a₁ = F₂/F₁ = 1,5 = 3/2."
  },
  {
    "id": "ip-ch2-b2-2-41",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 41",
    "question": "Một lực không đổi tác dụng vào một vật có khối lượng 7,5 kg làm vật thay đổi tốc độ từ 8 m/s đến 3 m/s trong khoảng thời gian 2 s nhưng vẫn giữ nguyên chiều chuyển động. Lực tác dụng vào vật có giá trị là",
    "options": [
      {
        "key": "A",
        "text": "18,75 N."
      },
      {
        "key": "B",
        "text": "-18,75 N."
      },
      {
        "key": "C",
        "text": "20,50 N."
      },
      {
        "key": "D",
        "text": "-20,50 N."
      }
    ],
    "correctKey": "B",
    "explanation": "Chọn chiều dương là chiều chuyển động: a = (3 - 8)/2 = -2,5 m/s², suy ra F = ma = 7,5 · (-2,5) = -18,75 N."
  },
  {
    "id": "ip-ch2-b2-2-42",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 42",
    "question": "Sau thời gian 0,02 s tiếp xúc với chân của cầu thủ, quả bóng khối lượng 500 g ban đầu đứng yên bay đi với tốc độ 54,0 km/h. Lực tác dụng lên quả bóng là",
    "options": [
      {
        "key": "A",
        "text": "250 N."
      },
      {
        "key": "B",
        "text": "375 N."
      },
      {
        "key": "C",
        "text": "1,35 kN."
      },
      {
        "key": "D",
        "text": "13,5 kN."
      }
    ],
    "correctKey": "B",
    "explanation": "Đổi m = 0,5 kg, v = 54,0 km/h = 15 m/s. Lực tác dụng F = mΔv/Δt = 0,5·(15 - 0)/0,02 = 375 N."
  },
  {
    "id": "ip-ch2-b2-2-43",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 43",
    "question": "Một mẫu siêu xe có khối lượng 1,60 tấn. Nếu coi xe tăng tốc đều và lực trung bình để tăng tốc xe là 24,0 kN thì mẫu xe này cần bao lâu để có thể tăng tốc từ trạng thái nghỉ lên đến tốc độ 108 km/h?",
    "options": [
      {
        "key": "A",
        "text": "Khoảng 2,00 s."
      },
      {
        "key": "B",
        "text": "Khoảng 7,20 s."
      },
      {
        "key": "C",
        "text": "Khoảng 10,0 s."
      },
      {
        "key": "D",
        "text": "Khoảng 15,0 s."
      }
    ],
    "correctKey": "A",
    "explanation": "Đổi m = 1600 kg, F = 24000 N, v = 108 km/h = 30 m/s. Ta có a = F/m = 24000/1600 = 15 m/s², thời gian t = v/a = 30/15 = 2,00 s."
  },
  {
    "id": "ip-ch2-b2-2-44",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 44",
    "question": "Một ô tô có khối lượng 1600 kg đang chuyển động thì bị hãm phanh với lực hãm có độ lớn bằng 600 N. Vectơ gia tốc mà lực này gây ra cho xe có độ lớn và đặc điểm nào sau đây ?",
    "options": [
      {
        "key": "A",
        "text": "0,375 m/s² cùng với hướng chuyển động."
      },
      {
        "key": "B",
        "text": "0,375 m/s², ngược với hướng chuyển động."
      },
      {
        "key": "C",
        "text": "8/3 m/s², ngược với hướng chuyển động."
      },
      {
        "key": "D",
        "text": "8/3 m/s², cùng với hướng chuyển động."
      }
    ],
    "correctKey": "B",
    "explanation": "Độ lớn gia tốc a = F/m = 600/1600 = 0,375 m/s²; vì là lực hãm nên a⃗ cùng chiều lực hãm, tức là ngược hướng chuyển động."
  },
  {
    "id": "ip-ch2-b2-2-45",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 45",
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
        "text": "5,0 N."
      }
    ],
    "correctKey": "D",
    "explanation": "a = (6 - 2)/2 = 2 m/s² ⇒ F = ma = 2,5 · 2 = 5,0 N."
  },
  {
    "id": "ip-ch2-b2-2-46",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 46",
    "question": "Một vật có khối lượng m = 2 kg đang ở trạng thái nghỉ được truyền một lực F = 8 N. Quãng đường vật đi được trong khoảng thời gian 3 giây là",
    "options": [
      {
        "key": "A",
        "text": "18 m."
      },
      {
        "key": "B",
        "text": "72 m."
      },
      {
        "key": "C",
        "text": "30 m."
      },
      {
        "key": "D",
        "text": "9 m."
      }
    ],
    "correctKey": "A",
    "explanation": "a = F/m = 8/2 = 4 m/s². Quãng đường s = 1/2at² = 1/2· 4· 3² = 18 m."
  },
  {
    "id": "ip-ch2-b2-2-47",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 47",
    "question": "Tác dụng lực F lên vật A có khối lượng m_A thì nó thu được gia tốc a. Tác dụng lực 3F lên vật B có khối lượng m_B thì nó thu được gia tốc 2a. Tỉ số m_A/m_B là",
    "options": [
      {
        "key": "A",
        "text": "1/2."
      },
      {
        "key": "B",
        "text": "2/3."
      },
      {
        "key": "C",
        "text": "3/2."
      },
      {
        "key": "D",
        "text": "1/6."
      }
    ],
    "correctKey": "B",
    "explanation": "Ta có m_A = F/a và m_B = 3F/2a, nên m_A/m_B = (F/a)/(3F/(2a)) = 2/3."
  },
  {
    "id": "ip-ch2-b2-2-48",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 48",
    "question": "Cho đồ thị biểu diễn mối liên hệ giữa hợp lực tác dụng lên một vật và gia tốc tương ứng. Khối lượng của vật là",
    "options": [
      {
        "key": "A",
        "text": "2,0 kg."
      },
      {
        "key": "B",
        "text": "0,5 kg."
      },
      {
        "key": "C",
        "text": "1,0 kg."
      },
      {
        "key": "D",
        "text": "1,5 kg."
      }
    ],
    "correctKey": "B",
    "explanation": "Từ đồ thị, tại a = 2,0 m/s² thì F = 1,0 N, suy ra m = F/a = 1,0/2,0 = 0,5 kg.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"124.9\" y1=\"22\" x2=\"124.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"199.7\" y1=\"22\" x2=\"199.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"274.6\" y1=\"22\" x2=\"274.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"140.4\" x2=\"312\" y2=\"140.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"94.9\" x2=\"312\" y2=\"94.9\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"49.3\" x2=\"312\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">a (m/s²)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">F (N)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"124.9\" y1=\"183.0\" x2=\"124.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"124.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1,0</text><line x1=\"199.7\" y1=\"183.0\" x2=\"199.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"199.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">2,0</text><line x1=\"274.6\" y1=\"183.0\" x2=\"274.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"274.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">3,0</text><line x1=\"47.0\" y1=\"140.4\" x2=\"53.0\" y2=\"140.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"143.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">0,5</text><line x1=\"47.0\" y1=\"94.9\" x2=\"53.0\" y2=\"94.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"98.4\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">1,0</text><line x1=\"47.0\" y1=\"49.3\" x2=\"53.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">1,5</text><line x1=\"124.9\" y1=\"140.4\" x2=\"124.9\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"124.9\" y1=\"140.4\" x2=\"50.0\" y2=\"140.4\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"199.7\" y1=\"94.9\" x2=\"199.7\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"199.7\" y1=\"94.9\" x2=\"50.0\" y2=\"94.9\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"274.6\" y1=\"49.3\" x2=\"274.6\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"274.6\" y1=\"49.3\" x2=\"50.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 124.9,140.4 199.7,94.9 274.6,49.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"124.9\" cy=\"140.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"199.7\" cy=\"94.9\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"274.6\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-ch2-b2-2-49",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 49",
    "question": "Tác dụng một lực không đổi theo phương ngang vào vật có khối lượng 1,2 kg, đang đứng yên, thì vật này chuyển động ngang với đồ thị vận tốc như hình vẽ. Bỏ qua ma sát và các lực cản. Độ lớn của lực này là",
    "options": [
      {
        "key": "A",
        "text": "3 N."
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
        "text": "25 N."
      }
    ],
    "correctKey": "C",
    "explanation": "Từ đồ thị, gia tốc của vật là a = (50 - 0)/(10 - 0) = 5 m/s². Lực tác dụng F = ma = 1,2 · 5 = 6 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"268.3\" y1=\"22\" x2=\"268.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"49.3\" x2=\"312\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"268.3\" y1=\"183.0\" x2=\"268.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"268.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"47.0\" y1=\"49.3\" x2=\"53.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">50</text><line x1=\"268.3\" y1=\"49.3\" x2=\"268.3\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"268.3\" y1=\"49.3\" x2=\"50.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 268.3,49.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"268.3\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-ch2-b2-2-50",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "tf",
    "numberLabel": "Câu 50",
    "lead": "Một ô tô có khối lượng 1,5 tấn đang chuyển động với v = 54 km/h thì hãm phanh, chuyển động chậm dần đều. Biết lực hãm 3000 N. Chọn chiều dương là chiều chuyển động, gốc thời gian lúc bắt đầu hãm phanh.",
    "items": [
      {
        "label": "a)",
        "statement": "Theo định luật II Newton F⃗_h = ma⃗.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Gia tốc của ô tô là 2 m/s².",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Quãng đường xe đi được cho đến khi dừng lại là 5,625 m.",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Thời gian xe đi được cho đến khi dừng lại là 7,5 s.",
        "answer": "Đ"
      }
    ],
    "explanation": "Đổi m = 1500 kg, v₀ = 54 km/h = 15 m/s. a) Đúng. b) Sai: vì chọn chiều dương là chiều chuyển động, a = -F_h/m = -3000/1500 = -2 m/s². c) Sai: s = (0 - v₀²)/2a = (-15²)/(2·(-2)) = 56,25 m. d) Đúng: t = (0 - v₀)/a = (-15)/(-2) = 7,5 s."
  },
  {
    "id": "ip-ch2-b2-2-51",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 3: Bài toán liên quan đến định luật 2 Newton và các lực thường gặp",
    "partShort": "Ch2 • Bài 2.2",
    "type": "tf",
    "numberLabel": "Câu 51",
    "lead": "Một vật có khối lượng 250 g bắt đầu chuyển động nhanh dần đều, nó đi được 1,2 m trong 4 s. Chọn chiều dương là chiều chuyển động của xe.",
    "items": [
      {
        "label": "a)",
        "statement": "Gia tốc của vật là 15 cm/s².",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Lực kéo vật là 0,75 N khi lực cản bằng 0,04 N.",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Vận tốc vật sau 4 s bắt đầu chuyển động là 0,6 m/s.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Sau khi đi được 4 s, lực cản vẫn bằng 0,04 N, để vật chuyển động thẳng đều thì lực kéo là 0,71 N.",
        "answer": "S"
      }
    ],
    "explanation": "Đổi m = 0,25 kg. a) Đúng: a = 2s/t² = (2· 1,2)/4² = 0,15 m/s² = 15 cm/s². b) Sai: F_k = F_c + ma = 0,04 + 0,25· 0,15 = 0,0775 N. c) Đúng: v = at = 0,15· 4 = 0,6 m/s. d) Sai: để chuyển động thẳng đều thì F_k = F_c = 0,04 N."
  },
  {
    "id": "ip-ch2-b2-2-52",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 4: Bài toán liên quan đến định luật 3 Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 52",
    "question": "Một quả bóng, khối lượng 500 g bay với tốc độ 20 m/s đập vuông góc vào bức tường và bay ngược lại với tốc độ 20 m/s. Thời gian va đập là 0,02 s. Lực do bóng tác dụng vào tường có độ lớn và hướng là",
    "options": [
      {
        "key": "A",
        "text": "10⁶ N, cùng hướng chuyển động ban đầu của bóng."
      },
      {
        "key": "B",
        "text": "1000 N, cùng hướng chuyển động ban đầu của bóng."
      },
      {
        "key": "C",
        "text": "10⁶ N, ngược hướng chuyển động ban đầu của bóng."
      },
      {
        "key": "D",
        "text": "1000 N, ngược hướng chuyển động ban đầu của bóng."
      }
    ],
    "correctKey": "B",
    "explanation": "Chọn chiều dương là chiều chuyển động ban đầu của bóng: a = (-20 - 20)/0,02 = -2000 m/s². Lực tường tác dụng lên bóng là F_tb = 0,5·(-2000) = -1000 N. Theo định luật III Newton, lực bóng tác dụng vào tường là F_bt = -F_tb = +1000 N, có độ lớn 1000 N và cùng hướng chuyển động ban đầu của bóng."
  },
  {
    "id": "ip-ch2-b2-2-53",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 4: Bài toán liên quan đến định luật 3 Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 53",
    "question": "Một cầu thủ dùng chân đá quả bóng đang nằm yên trên mặt đất. Chân của cầu thủ tiếp xúc với bóng trong 5,0· 10⁻⁴ s và bóng bay đi với vận tốc 30 m/s. Khối lượng của quả bóng là 4,2· 10⁻² kg. Độ lớn trung bình của lực do chân cầu thủ tác dụng lên quả bóng bằng",
    "options": [
      {
        "key": "A",
        "text": "2620 N."
      },
      {
        "key": "B",
        "text": "2520 N."
      },
      {
        "key": "C",
        "text": "2320 N."
      },
      {
        "key": "D",
        "text": "2420 N."
      }
    ],
    "correctKey": "B",
    "explanation": "F = m(v - 0)/Δt = 4,2· 10⁻² · 30/(5,0· 10⁻⁴) = 2520 N."
  },
  {
    "id": "ip-ch2-b2-2-54",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 4: Bài toán liên quan đến định luật 3 Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "mcq",
    "numberLabel": "Câu 54",
    "question": "Cùng một lực F⃗ nếu truyền cho vật khối lượng m₁ thì vật có gia tốc là a₁ = 6 m/s², nếu truyền cho vật khối lượng m₂ thì vật có gia tốc là a₂ = 4 m/s². Hỏi lực F⃗ sẽ truyền cho vật có khối lượng m₃ = 2m₁ + 4m₂ thì vật có gia tốc là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "2,4 m/s²."
      },
      {
        "key": "B",
        "text": "4,8 m/s²."
      },
      {
        "key": "C",
        "text": "0,75 m/s²."
      },
      {
        "key": "D",
        "text": "1,2 m/s²."
      }
    ],
    "correctKey": "C",
    "explanation": "Ta có m₁ = F/6, m₂ = F/4 ⇒ m₃ = 2·F/6 + 4·F/4 = 4/3F. Vậy a₃ = F/m₃ = 3/4 = 0,75 m/s²."
  },
  {
    "id": "ip-ch2-b2-2-55",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.2. Ba định luật Newton • Dạng 4: Bài toán liên quan đến định luật 3 Newton",
    "partShort": "Ch2 • Bài 2.2",
    "type": "tf",
    "numberLabel": "Câu 55",
    "lead": "Một học sinh đá quả bóng có khối lượng 0,2 kg bay với vận tốc 25 m/s theo phương vuông góc với bức tường rồi bật trở lại theo phương cũ với vận tốc 15 m/s. Khoảng thời gian va chạm giữa bóng và tường bằng 0,05 s. Chọn chiều dương là chiều ban đầu của quả bóng.",
    "items": [
      {
        "label": "a)",
        "statement": "Gia tốc quả bóng thu được là 200 m/s².",
        "answer": "S"
      },
      {
        "label": "b)",
        "statement": "Lực mà quả bóng tác dụng lên tường là 160 N.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Lực mà tường tác dụng lên quả bóng là -160 N.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Lực mà tường tác dụng lên quả bóng có hướng ngược với chiều dương.",
        "answer": "Đ"
      }
    ],
    "explanation": "Chọn chiều dương hướng vào tường: v₁ = 25 m/s, v₂ = -15 m/s. a) Sai: a = (-15 - 25)/0,05 = -800 m/s². b) Đúng: lực tường tác dụng lên bóng là F_tb = ma = 0,2·(-800) = -160 N, nên lực bóng tác dụng lên tường là F_bt = +160 N. c) Đúng. d) Đúng.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 192\" class=\"w-full max-w-[330px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"270\" y1=\"20\" x2=\"270\" y2=\"155\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"270\" y1=\"24\" x2=\"278\" y2=\"30\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"34\" x2=\"278\" y2=\"40\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"44\" x2=\"278\" y2=\"50\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"54\" x2=\"278\" y2=\"60\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"64\" x2=\"278\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"74\" x2=\"278\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"84\" x2=\"278\" y2=\"90\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"94\" x2=\"278\" y2=\"100\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"104\" x2=\"278\" y2=\"110\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"114\" x2=\"278\" y2=\"120\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"124\" x2=\"278\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"134\" x2=\"278\" y2=\"140\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"270\" y1=\"144\" x2=\"278\" y2=\"150\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <circle cx=\"145\" cy=\"60\" r=\"14\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.8\"/>\n    <line x1=\"162.0\" y1=\"60.0\" x2=\"220.0\" y2=\"60.0\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><polygon points=\"225.0,60.0 217.0,63.8 217.0,56.2\" fill=\"#2563eb\"/>\n    <text x=\"192\" y=\"50\" font-size=\"12\" font-weight=\"800\" fill=\"#2563eb\">v⃗₁</text>\n    <circle cx=\"255\" cy=\"108\" r=\"14\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"1.8\"/>\n    <line x1=\"238.0\" y1=\"108.0\" x2=\"180.0\" y2=\"108.0\" stroke=\"#16a34a\" stroke-width=\"2.4\"/><polygon points=\"175.0,108.0 183.0,104.2 183.0,111.8\" fill=\"#16a34a\"/>\n    <text x=\"202\" y=\"98\" font-size=\"12\" font-weight=\"800\" fill=\"#16a34a\">v⃗₂</text>\n    <line x1=\"45.0\" y1=\"165.0\" x2=\"245.0\" y2=\"165.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"250.0,165.0 242.0,168.8 242.0,161.2\" fill=\"#0f172a\"/>\n    <text x=\"242\" y=\"182\" font-size=\"12\" font-weight=\"800\">(+)</text>\n  </svg></div>"
  },
  {
    "id": "ip_ch2_b2_3_c1",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Công thức tính trọng lượng?",
    "options": [
      {
        "key": "A",
        "text": "P = mg⃗."
      },
      {
        "key": "B",
        "text": "P⃗ = mg."
      },
      {
        "key": "C",
        "text": "P = mg."
      },
      {
        "key": "D",
        "text": "P = m/g."
      }
    ],
    "correctKey": "C",
    "explanation": "Trọng lượng P là độ lớn của trọng lực tác dụng lên vật: P = mg."
  },
  {
    "id": "ip_ch2_b2_3_c2",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Một vật đang nằm yên trên mặt đất, lực hấp dẫn do Trái Đất tác dụng vào vật có độ lớn",
    "options": [
      {
        "key": "A",
        "text": "lớn hơn trọng lượng của vật."
      },
      {
        "key": "B",
        "text": "bằng trọng lượng của vật."
      },
      {
        "key": "C",
        "text": "nhỏ hơn trọng lượng của vật."
      },
      {
        "key": "D",
        "text": "bằng 0."
      }
    ],
    "correctKey": "B",
    "explanation": "Trọng lượng của vật chính là độ lớn của trọng lực (lực hút của Trái Đất tác dụng lên vật)."
  },
  {
    "id": "ip_ch2_b2_3_c3",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Tại cùng một địa điểm, hai vật có khối lượng m₁ < m₂, trọng lực tác dụng lên hai vật lần lượt là P₁ và P₂ luôn thỏa mãn điều kiện:",
    "options": [
      {
        "key": "A",
        "text": "P₁/P₂ < m₁/m₂."
      },
      {
        "key": "B",
        "text": "P₁/P₂ = m₁/m₂."
      },
      {
        "key": "C",
        "text": "P₁ > P₂."
      },
      {
        "key": "D",
        "text": "P₁ = P₂."
      }
    ],
    "correctKey": "B",
    "explanation": "Tại cùng một địa điểm, g như nhau nên P₁ = m₁g và P₂ = m₂g ⇒ P₁/P₂ = m₁/m₂."
  },
  {
    "id": "ip_ch2_b2_3_c4",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Một gói hàng khi được treo vào lực kế thì số chỉ của lực kế là 28 N. Biết gia tốc rơi tự do tại vị trí đó là 10 m/s². Khối lượng của túi hàng là:",
    "options": [
      {
        "key": "A",
        "text": "28 kg."
      },
      {
        "key": "B",
        "text": "1,4 kg."
      },
      {
        "key": "C",
        "text": "14 kg."
      },
      {
        "key": "D",
        "text": "2,8 kg."
      }
    ],
    "correctKey": "D",
    "explanation": "m = P/g = 28 / 10 = 2,8 kg."
  },
  {
    "id": "ip_ch2_b2_3_c5",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Đo trọng lượng của vật trên Trái Đất, ta được P₁ = 29,4 N. Biết gia tốc rơi tự do của vật trên mặt đất là g₁ = 9,8 m/s². Nếu đem vật lên Mặt Trăng có g₂ = 1,67 m/s² và đo trọng lượng của nó thì được bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "18,03 N."
      },
      {
        "key": "B",
        "text": "12,08 N."
      },
      {
        "key": "C",
        "text": "29,04 N."
      },
      {
        "key": "D",
        "text": "5,01 N."
      }
    ],
    "correctKey": "D",
    "explanation": "Khối lượng m = P₁/g₁ = 29,4 / 9,8 = 3 kg. Trọng lượng trên Mặt Trăng: P₂ = mg₂ = 3 × 1,67 = 5,01 N."
  },
  {
    "id": "ip_ch2_b2_3_c6",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Biết khối lượng của một vật là 5 kg, gia tốc rơi tự do là 9,8 m/s². Lực hút của hòn đá lên Trái Đất có độ lớn là:",
    "options": [
      {
        "key": "A",
        "text": "58 N."
      },
      {
        "key": "B",
        "text": "98 N."
      },
      {
        "key": "C",
        "text": "49 N."
      },
      {
        "key": "D",
        "text": "73,5 N."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định luật III Newton, độ lớn lực hút của vật lên Trái Đất bằng trọng lượng của vật: P = mg = 5 × 9,8 = 49 N."
  },
  {
    "id": "ip_ch2_b2_3_c7",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Câu nào dưới đây là sai khi nói về lực căng dây?",
    "options": [
      {
        "key": "A",
        "text": "Lực căng có phương trùng với chính sợi dây, chiều hướng từ hai đầu vào phần giữa của sợi dây."
      },
      {
        "key": "B",
        "text": "Lực căng dây có điểm đặt là điểm mà đầu dây tiếp xúc với vật."
      },
      {
        "key": "C",
        "text": "Lực căng dây có bản chất là lực đàn hồi."
      },
      {
        "key": "D",
        "text": "Lực căng có thể là lực kéo hoặc lực nén."
      }
    ],
    "correctKey": "D",
    "explanation": "Sợi dây chỉ chịu kéo chứ không chịu nén, nên lực căng dây chỉ là lực kéo."
  },
  {
    "id": "ip_ch2_b2_3_c8",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Khi vật treo trên sợi dây nhẹ cân bằng thì trọng lực tác dụng lên vật",
    "options": [
      {
        "key": "A",
        "text": "hợp với lực căng dây một góc 90°."
      },
      {
        "key": "B",
        "text": "cùng hướng với lực căng dây."
      },
      {
        "key": "C",
        "text": "cân bằng với lực căng dây."
      },
      {
        "key": "D",
        "text": "bằng không."
      }
    ],
    "correctKey": "C",
    "explanation": "Vật đứng yên cân bằng dưới tác dụng của hai lực là trọng lực và lực căng dây nên hai lực này cân bằng nhau."
  },
  {
    "id": "ip_ch2_b2_3_c9",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một vật nặng có khối lượng 0,5 kg được treo vào một sợi dây không dãn. Lấy 9,8 m/s². Lực căng của dây khi cân bằng là:",
    "options": [
      {
        "key": "A",
        "text": "9,8 N."
      },
      {
        "key": "B",
        "text": "4,9 N."
      },
      {
        "key": "C",
        "text": "2,45 N."
      },
      {
        "key": "D",
        "text": "7,35 N."
      }
    ],
    "correctKey": "B",
    "explanation": "Khi vật cân bằng, T = P = mg = 0,5 × 9,8 = 4,9 N."
  },
  {
    "id": "ip_ch2_b2_3_c10",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Trọng lực tác dụng lên vật có",
    "options": [
      {
        "key": "A",
        "text": "độ lớn luôn thay đổi."
      },
      {
        "key": "B",
        "text": "điểm đặt tại trọng tâm của vật, phương thẳng đứng, chiều từ trên xuống."
      },
      {
        "key": "C",
        "text": "điểm đặt tại trọng tâm của vật, phương thẳng đứng, chiều từ dưới lên."
      },
      {
        "key": "D",
        "text": "điểm đặt bất kỳ trên vật, phương thẳng đứng, chiều từ trên xuống."
      }
    ],
    "correctKey": "B",
    "explanation": "Trọng lực đặt tại trọng tâm, có phương thẳng đứng và chiều hướng từ trên xuống dưới."
  },
  {
    "id": "ip_ch2_b2_3_c11",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Phát biểu nào sau đây sai khi nói về trọng lực ?",
    "options": [
      {
        "key": "A",
        "text": "Trọng lực xác định bởi biểu thức P⃗ = m.g⃗"
      },
      {
        "key": "B",
        "text": "Trọng lực là lực hút của Trái Đất tác dụng lên vật."
      },
      {
        "key": "C",
        "text": "Trọng lực tác dụng lên vật tỷ lệ thuận với khối lượng vật."
      },
      {
        "key": "D",
        "text": "Tại một nơi trên Trái Đất trọng lực tác dụng lên vật tỉ lệ nghịch với gia tốc rơi tự do."
      }
    ],
    "correctKey": "D",
    "explanation": "Trọng lực P = mg tỉ lệ thuận với gia tốc rơi tự do g, không phải tỉ lệ nghịch."
  },
  {
    "id": "ip_ch2_b2_3_c12",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Phát biểu nào sau đây sai khi nói về trọng lượng của vật ?",
    "options": [
      {
        "key": "A",
        "text": "Trọng lượng là độ lớn trọng lực tác dụng lên vật"
      },
      {
        "key": "B",
        "text": "Trọng lượng của vật luôn không đổi."
      },
      {
        "key": "C",
        "text": "Trọng lượng kí hiệu là P."
      },
      {
        "key": "D",
        "text": "Trọng lượng được đo bằng lực kế."
      }
    ],
    "correctKey": "B",
    "explanation": "Trọng lượng P = mg phụ thuộc vào vị trí địa lí và độ cao (vì g thay đổi), nên không phải luôn không đổi."
  },
  {
    "id": "ip_ch2_b2_3_c13",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Trọng tâm của vật là điểm đặt của",
    "options": [
      {
        "key": "A",
        "text": "trọng lực tác dụng vào vật."
      },
      {
        "key": "B",
        "text": "lực đàn hồi tác dụng vào vật."
      },
      {
        "key": "C",
        "text": "lực hướng tâm tác dụng vào vật."
      },
      {
        "key": "D",
        "text": "lực từ trường Trái Đất tác dụng vào vật."
      }
    ],
    "correctKey": "A",
    "explanation": "Trọng tâm của vật là điểm đặt của trọng lực tác dụng lên vật."
  },
  {
    "id": "ip_ch2_b2_3_c14",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Công thức tính trọng lực P⃗ = m.g⃗ được suy từ",
    "options": [
      {
        "key": "A",
        "text": "định luật I Newton."
      },
      {
        "key": "B",
        "text": "định luật II Newton."
      },
      {
        "key": "C",
        "text": "định luật III Newton."
      },
      {
        "key": "D",
        "text": "định luật vạn vật hấp dẫn."
      }
    ],
    "correctKey": "D",
    "explanation": "Đáp án sách (tr. 83): D."
  },
  {
    "id": "ip_ch2_b2_3_c15",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Một vật có khối lượng m đặt ở nơi có gia tốc trọng trường g. Phát biểu nào sau đây sai.",
    "options": [
      {
        "key": "A",
        "text": "Trọng lực có độ lớn được xác định bởi biểu thức P = mg."
      },
      {
        "key": "B",
        "text": "Điểm đặt của trọng lực là trọng tâm của vật."
      },
      {
        "key": "C",
        "text": "Trọng lực tỉ lệ nghịch với khối lượng của vật."
      },
      {
        "key": "D",
        "text": "Trọng lực là lực hút của trái đất tác dụng lên vật."
      }
    ],
    "correctKey": "C",
    "explanation": "Trọng lực tỉ lệ thuận với khối lượng của vật (P = mg), không phải tỉ lệ nghịch."
  },
  {
    "id": "ip_ch2_b2_3_c16",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Câu nào sau đây sai khi nói về lực căng dây?",
    "options": [
      {
        "key": "A",
        "text": "Khi một sợi dây bị kéo thì ở tại mọi điểm trên dây, kể cả hai đầu dây sẽ xuất hiện lực để chống lại sự kéo, lực này gọi là lực căng."
      },
      {
        "key": "B",
        "text": "Điểm đặt là điểm mà đầu dây tiếp xúc với vật."
      },
      {
        "key": "C",
        "text": "Lực căng có phương trùng với chính sợi dây."
      },
      {
        "key": "D",
        "text": "Lực căng có chiều hướng ra ngoài sợi dây."
      }
    ],
    "correctKey": "D",
    "explanation": "Lực căng có chiều hướng vào phần giữa (bên trong) sợi dây, chống lại sự kéo giãn, không hướng ra ngoài."
  },
  {
    "id": "ip_ch2_b2_3_c17",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Câu nào sau đây đúng khi nói về lực căng dây?",
    "options": [
      {
        "key": "A",
        "text": "Khi một sợi dây bị kéo thì ở tại mọi điểm trên dây, kể cả hai đầu dây sẽ xuất hiện lực để chống lại sự kéo, lực này gọi là lực căng."
      },
      {
        "key": "B",
        "text": "Lực căng là tác dụng lên mặt tiếp xúc của vật khi vật có xu hướng chuyển động mà chưa chuyển động."
      },
      {
        "key": "C",
        "text": "Lực căng là lực do Trái đất tác dụng lên vật gây ra cho vật gia tốc rơi tự do."
      },
      {
        "key": "D",
        "text": "Lực căng có chiều hướng ra ngoài sợi dây."
      }
    ],
    "correctKey": "A",
    "explanation": "A là định nghĩa đúng về lực căng dây (B là lực ma sát nghỉ, C là trọng lực, D sai chiều)."
  },
  {
    "id": "ip_ch2_b2_3_c18",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "tf",
    "numberLabel": "Câu 18",
    "lead": "Trong phòng thí nghiệm vật lý ở một trường THPT X có một số quả nặng bị mờ số chỉ khối lượng. Một học sinh Y cần dùng số quả nặng đó để làm thí nghiệm. Để xác định khối lượng của các quả nặng đó, học sinh này đã lấy một lực kế có giới hạn đo lớn nhất là 10 N và lần lượt treo từng quả nặng vào lực kế, đọc số chỉ lực kế và thu được bảng số liệu dưới. Biết gia tốc rơi tự do tại đây là 10 m/s².",
    "items": [
      {
        "label": "a)",
        "statement": "Quả nặng thứ nhất có khối lượng là 0,1 kg.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Quả nặng thứ hai có khối lượng là 200 g.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Nếu treo đồng thời quả nặng thứ 1 thứ 2 thì số chỉ lực kế là 2 N.",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Nếu treo đồng thời 3 quả nặng thì lực kế có thể dùng để đo trọng lượng hệ vật trên.",
        "answer": "S"
      }
    ],
    "explanation": "a) m₁ = P₁/g = 1/10 = 0,1 kg (Đ). b) m₂ = 2/10 = 0,2 kg = 200 g (Đ). c) P₁ + P₂ = 1 + 2 = 3 N ≠ 2 N (S). d) Tổng trọng lượng 1 + 2 + 8 = 11 N > 10 N (vượt quá giới hạn đo của lực kế) (S).",
    "table": {
      "headers": [
        "Lần treo",
        "Số chỉ lực kế"
      ],
      "rows": [
        [
          "Quả nặng thứ 1",
          "1 N"
        ],
        [
          "Quả nặng thứ 2",
          "2 N"
        ],
        [
          "Quả nặng thứ 3",
          "8 N"
        ]
      ]
    }
  },
  {
    "id": "ip_ch2_b2_3_c19",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "tf",
    "numberLabel": "Câu 19",
    "lead": "Trên mặt sàn nằm ngang có một vật khối lượng m, dùng một sợi dây không dãn kéo vật.",
    "items": [
      {
        "label": "a)",
        "statement": "Lực căng của sợi dây có phương dọc theo sợi dây",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Chiều lực căng sợi dây có xu hướng làm dây dãn ra",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Lực căng của dây ngược chiều với lực kéo dây",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Lực căng dây có độ lớn luôn bằng trọng lượng của vật",
        "answer": "S"
      }
    ],
    "explanation": "a) Đúng. b) Sai, lực căng chống lại sự dãn của dây (xu hướng kéo hai đầu vào trong). c) Đúng, lực căng chống lại lực kéo. d) Sai, vật kéo theo phương ngang nên lực căng không bằng trọng lượng."
  },
  {
    "id": "ip_ch2_b2_3_c20",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "short",
    "numberLabel": "Câu 20",
    "question": "Một quyển sách nằm yên trên bàn cả hệ vật được đặt trong trọng trường của Trái Đất. Biết rằng độ lớn phản lực do bàn tác dụng lên sách có độ lớn là 5,6 N. Trọng lượng của quyển sách bằng bao nhiêu N?",
    "acceptedAnswers": [
      "5,6",
      "5.6",
      "5,6 N",
      "5.6 N"
    ],
    "displayAnswer": "5,6",
    "explanation": "Quyển sách nằm yên cân bằng trên mặt bàn ngang nên trọng lượng P = N = 5,6 N."
  },
  {
    "id": "ip_ch2_b2_3_c21",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "short",
    "numberLabel": "Câu 21",
    "question": "Một vật khối lượng 8 kg được treo thẳng đứng bởi một sợi dây, vật ở trạng thái cân bằng. Lấy gia tốc trọng trường g = 10 m/s². Độ lớn trọng lực tác dụng vào vật bằng bao nhiêu N?",
    "acceptedAnswers": [
      "80",
      "80 N"
    ],
    "displayAnswer": "80",
    "explanation": "P = mg = 8 × 10 = 80 N."
  },
  {
    "id": "ip_ch2_b2_3_c22",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "short",
    "numberLabel": "Câu 22",
    "question": "Một người treo vật (I) có khối lượng m₁ vào 1 lực kế thì lực kế chỉ 9 N. Treo thêm vật (II) có khối lượng m₂ vào lực kế thì số chỉ lực kế lúc này là 15 N. Biết gia tốc rơi tự do là 10 m/s². Khối lượng vật (II) bằng bao nhiêu kg?",
    "acceptedAnswers": [
      "0,6",
      "0.6",
      "0,6 kg",
      "0.6 kg"
    ],
    "displayAnswer": "0,6",
    "explanation": "Trọng lượng vật (II): P₂ = 15 - 9 = 6 N ⇒ m₂ = P₂/g = 6/10 = 0,6 kg."
  },
  {
    "id": "ip_ch2_b2_3_c23",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "short",
    "numberLabel": "Câu 23",
    "question": "Một vật nặng có khối lượng 0,2 kg được treo vào một sợi dây không dãn. Giá trị lực căng của dây khi vật cân bằng theo đơn vị N (Newton) là bao nhiêu? Lấy g = 9,8 m/s².",
    "acceptedAnswers": [
      "1,96",
      "1.96",
      "1,96 N",
      "1.96 N"
    ],
    "displayAnswer": "1,96",
    "explanation": "Vật cân bằng nên lực căng dây T = P = mg = 0,2 × 9,8 = 1,96 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 175\" class=\"w-full max-w-[260px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"60\" y1=\"28\" x2=\"220\" y2=\"28\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"66\" y1=\"28\" x2=\"60\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"28\" x2=\"70\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"28\" x2=\"80\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"28\" x2=\"90\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"28\" x2=\"100\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"28\" x2=\"110\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"28\" x2=\"120\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"28\" x2=\"130\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"28\" x2=\"140\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"28\" x2=\"150\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"28\" x2=\"160\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"28\" x2=\"170\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"28\" x2=\"180\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"28\" x2=\"190\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"28\" x2=\"200\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"140\" y1=\"28\" x2=\"140\" y2=\"115\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"140\" cy=\"135\" r=\"20\" fill=\"#94a3b8\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <text x=\"140\" y=\"139\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#fff\">m</text>\n  </svg></div>"
  },
  {
    "id": "ip_ch2_b2_3_c24",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "short",
    "numberLabel": "Câu 24",
    "question": "Một chiếc đèn treo vào tường nhờ một dây AB. Muốn cho đèn ở xa tường, người ta dung một thanh chống nằm ngang một đầu tì vào tường, còn đầu kia tì vào điểm B của dây như hình vẽ. Biết đèn nặng 4 kg và dây hợp với tường một góc 30°. Lực căng dây AB là bao nhiêu (làm tròn kết quả đến hàng phần mười)? Lấy g = 10 m/s².",
    "acceptedAnswers": [
      "46,2",
      "46.2",
      "46,2 N",
      "46.2 N"
    ],
    "displayAnswer": "46,2",
    "explanation": "Cân bằng lực theo phương thẳng đứng: T_AB·cos30° = P = mg = 40 N ⇒ T_AB = 40 / cos30° ≈ 46,2 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 195\" class=\"w-full max-w-[280px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"58\" y1=\"20\" x2=\"58\" y2=\"185\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"58\" y1=\"24\" x2=\"50\" y2=\"30\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"34\" x2=\"50\" y2=\"40\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"44\" x2=\"50\" y2=\"50\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"54\" x2=\"50\" y2=\"60\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"64\" x2=\"50\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"74\" x2=\"50\" y2=\"80\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"84\" x2=\"50\" y2=\"90\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"94\" x2=\"50\" y2=\"100\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"104\" x2=\"50\" y2=\"110\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"114\" x2=\"50\" y2=\"120\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"124\" x2=\"50\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"134\" x2=\"50\" y2=\"140\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"144\" x2=\"50\" y2=\"150\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"154\" x2=\"50\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"164\" x2=\"50\" y2=\"170\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"174\" x2=\"50\" y2=\"180\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"58\" y1=\"125\" x2=\"215\" y2=\"125\" stroke=\"#0f172a\" stroke-width=\"3.2\"/>\n    <line x1=\"58\" y1=\"35\" x2=\"215\" y2=\"125\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <path d=\"M 58 64 A 29 29 0 0 0 83 50\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.6\"/>\n    <text x=\"68\" y=\"80\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">30°</text>\n    <text x=\"44\" y=\"39\" font-size=\"12\" font-weight=\"800\">A</text>\n    <text x=\"222\" y=\"128\" font-size=\"12\" font-weight=\"800\">B</text>\n    <line x1=\"215\" y1=\"125\" x2=\"215\" y2=\"146\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n    <polygon points=\"215,146 196,174 234,174\" fill=\"#fde047\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n  </svg></div>"
  },
  {
    "id": "ip_ch2_b2_3_c25",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "short",
    "numberLabel": "Câu 25",
    "question": "Một vật nặng có khối lượng 0,8 kg được treo vào một sợi dây không dãn. Lấy g = 9,8 m/s². Tính lực căng của dây khi vật cân bằng (đơn vị N)?",
    "acceptedAnswers": [
      "7,84",
      "7.84",
      "7,84 N",
      "7.84 N"
    ],
    "displayAnswer": "7,84",
    "explanation": "T = P = mg = 0,8 × 9,8 = 7,84 N."
  },
  {
    "id": "ip_ch2_b2_3_c26",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "short",
    "numberLabel": "Câu 26",
    "question": "Một vật có khối lượng 1 kg được giữ yên trên một mặt phẳng nghiêng bởi một sợi dây song song với đường dốc chính Biết α = 60°. Cho g = 9,8 m/s². Tính lực ép của vật lên mặt phẳng nghiêng (đơn vị N).",
    "acceptedAnswers": [
      "4,9",
      "4.9",
      "4,9 N",
      "4.9 N"
    ],
    "displayAnswer": "4,9",
    "explanation": "Lực ép của vật lên mặt phẳng nghiêng có độ lớn bằng phản lực N = P·cosα = mg·cos60° = 1 × 9,8 × 0,5 = 4,9 N."
  },
  {
    "id": "ip_ch2_b2_3_c27a",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "short",
    "numberLabel": "Câu 27a",
    "question": "Một vật có khối lượng m = 500 g được giữ cân bằng nhờ hai dây OA hợp với trần một góc 60° và OB nằm ngang như hình vẽ. Bỏ qua mọi ma sát, g = 10 m/s². Hãy tính trọng lượng của vật (đơn vị N).",
    "acceptedAnswers": [
      "5",
      "5 N",
      "P = 5 N"
    ],
    "displayAnswer": "5",
    "explanation": "Đổi m = 500 g = 0,5 kg. Trọng lượng của vật: P = mg = 0,5 × 10 = 5 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 205\" class=\"w-full max-w-[330px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"40\" y1=\"26\" x2=\"280\" y2=\"26\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"46\" y1=\"26\" x2=\"40\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"26\" x2=\"50\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"66\" y1=\"26\" x2=\"60\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"26\" x2=\"70\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"26\" x2=\"80\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"26\" x2=\"90\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"26\" x2=\"100\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"26\" x2=\"110\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"26\" x2=\"120\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"26\" x2=\"130\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"26\" x2=\"140\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"26\" x2=\"150\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"26\" x2=\"160\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"26\" x2=\"170\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"26\" x2=\"180\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"26\" x2=\"190\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"26\" x2=\"200\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"26\" x2=\"210\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"226\" y1=\"26\" x2=\"220\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"26\" x2=\"230\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"246\" y1=\"26\" x2=\"240\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"256\" y1=\"26\" x2=\"250\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"266\" y1=\"26\" x2=\"260\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"280\" y1=\"26\" x2=\"280\" y2=\"175\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"280\" y1=\"30\" x2=\"288\" y2=\"36\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"40\" x2=\"288\" y2=\"46\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"50\" x2=\"288\" y2=\"56\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"60\" x2=\"288\" y2=\"66\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"70\" x2=\"288\" y2=\"76\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"80\" x2=\"288\" y2=\"86\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"90\" x2=\"288\" y2=\"96\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"100\" x2=\"288\" y2=\"106\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"110\" x2=\"288\" y2=\"116\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"120\" x2=\"288\" y2=\"126\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"130\" x2=\"288\" y2=\"136\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"140\" x2=\"288\" y2=\"146\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"150\" x2=\"288\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"160\" x2=\"288\" y2=\"166\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"170\" x2=\"288\" y2=\"176\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"72\" y1=\"26\" x2=\"145\" y2=\"115\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"145\" y1=\"115\" x2=\"280\" y2=\"115\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"145.0\" y1=\"115.0\" x2=\"111.2\" y2=\"73.9\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><polygon points=\"108.0,70.0 116.0,73.8 110.1,78.6\" fill=\"#dc2626\"/>\n    <line x1=\"145.0\" y1=\"115.0\" x2=\"217.0\" y2=\"115.0\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><polygon points=\"222.0,115.0 214.0,118.8 214.0,111.2\" fill=\"#2563eb\"/>\n    <line x1=\"145\" y1=\"115\" x2=\"145\" y2=\"142\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <rect x=\"128\" y=\"142\" width=\"34\" height=\"28\" rx=\"3\" fill=\"#1e293b\"/>\n    <line x1=\"145.0\" y1=\"156.0\" x2=\"145.0\" y2=\"191.0\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><polygon points=\"145.0,196.0 141.2,188.0 148.8,188.0\" fill=\"#dc2626\"/>\n    <text x=\"64\" y=\"20\" font-size=\"11\" font-weight=\"800\">A</text>\n    <text x=\"132\" y=\"114\" font-size=\"11\" font-weight=\"800\">O</text>\n    <text x=\"266\" y=\"110\" font-size=\"11\" font-weight=\"800\">B</text>\n    <text x=\"98\" y=\"45\" font-size=\"11\" font-weight=\"700\">60°</text>\n    <text x=\"96\" y=\"88\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\">T⃗₁</text>\n    <text x=\"206\" y=\"106\" font-size=\"11\" font-weight=\"800\" fill=\"#2563eb\">T⃗₂</text>\n    <text x=\"155\" y=\"192\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\">P⃗</text>\n  </svg></div>"
  },
  {
    "id": "ip_ch2_b2_3_c27b",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.3. Trọng lực. Lực căng",
    "partShort": "Ch2 • Bài 2.3",
    "type": "short",
    "numberLabel": "Câu 27b",
    "question": "Một vật có khối lượng m = 500 g được giữ cân bằng nhờ hai dây OA hợp với trần một góc 60° và OB nằm ngang như hình vẽ. Bỏ qua mọi ma sát, g = 10 m/s². Hãy tính độ lớn lực căng của dây OB (đơn vị N, làm tròn đến 2 chữ số thập phân).",
    "acceptedAnswers": [
      "2,89",
      "2.89",
      "2,89 N",
      "2.89 N",
      "T_OB = 2,89 N"
    ],
    "displayAnswer": "2,89",
    "explanation": "Theo điều kiện cân bằng tại O: T_OA·sin60° = P và T_OA·cos60° = T_OB ⇒ T_OB = P / tan60° = 5 / √3 ≈ 2,89 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 205\" class=\"w-full max-w-[330px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"40\" y1=\"26\" x2=\"280\" y2=\"26\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"46\" y1=\"26\" x2=\"40\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"26\" x2=\"50\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"66\" y1=\"26\" x2=\"60\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"26\" x2=\"70\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"26\" x2=\"80\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"26\" x2=\"90\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"26\" x2=\"100\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"26\" x2=\"110\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"26\" x2=\"120\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"26\" x2=\"130\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"26\" x2=\"140\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"26\" x2=\"150\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"26\" x2=\"160\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"26\" x2=\"170\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"26\" x2=\"180\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"26\" x2=\"190\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"26\" x2=\"200\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"26\" x2=\"210\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"226\" y1=\"26\" x2=\"220\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"26\" x2=\"230\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"246\" y1=\"26\" x2=\"240\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"256\" y1=\"26\" x2=\"250\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"266\" y1=\"26\" x2=\"260\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"280\" y1=\"26\" x2=\"280\" y2=\"175\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"280\" y1=\"30\" x2=\"288\" y2=\"36\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"40\" x2=\"288\" y2=\"46\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"50\" x2=\"288\" y2=\"56\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"60\" x2=\"288\" y2=\"66\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"70\" x2=\"288\" y2=\"76\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"80\" x2=\"288\" y2=\"86\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"90\" x2=\"288\" y2=\"96\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"100\" x2=\"288\" y2=\"106\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"110\" x2=\"288\" y2=\"116\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"120\" x2=\"288\" y2=\"126\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"130\" x2=\"288\" y2=\"136\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"140\" x2=\"288\" y2=\"146\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"150\" x2=\"288\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"160\" x2=\"288\" y2=\"166\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"280\" y1=\"170\" x2=\"288\" y2=\"176\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"72\" y1=\"26\" x2=\"145\" y2=\"115\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"145\" y1=\"115\" x2=\"280\" y2=\"115\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"145.0\" y1=\"115.0\" x2=\"111.2\" y2=\"73.9\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><polygon points=\"108.0,70.0 116.0,73.8 110.1,78.6\" fill=\"#dc2626\"/>\n    <line x1=\"145.0\" y1=\"115.0\" x2=\"217.0\" y2=\"115.0\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><polygon points=\"222.0,115.0 214.0,118.8 214.0,111.2\" fill=\"#2563eb\"/>\n    <line x1=\"145\" y1=\"115\" x2=\"145\" y2=\"142\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <rect x=\"128\" y=\"142\" width=\"34\" height=\"28\" rx=\"3\" fill=\"#1e293b\"/>\n    <line x1=\"145.0\" y1=\"156.0\" x2=\"145.0\" y2=\"191.0\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><polygon points=\"145.0,196.0 141.2,188.0 148.8,188.0\" fill=\"#dc2626\"/>\n    <text x=\"64\" y=\"20\" font-size=\"11\" font-weight=\"800\">A</text>\n    <text x=\"132\" y=\"114\" font-size=\"11\" font-weight=\"800\">O</text>\n    <text x=\"266\" y=\"110\" font-size=\"11\" font-weight=\"800\">B</text>\n    <text x=\"98\" y=\"45\" font-size=\"11\" font-weight=\"700\">60°</text>\n    <text x=\"96\" y=\"88\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\">T⃗₁</text>\n    <text x=\"206\" y=\"106\" font-size=\"11\" font-weight=\"800\" fill=\"#2563eb\">T⃗₂</text>\n    <text x=\"155\" y=\"192\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\">P⃗</text>\n  </svg></div>"
  },
  {
    "id": "ip_ch2_b2_4_c1",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Chọn phát biểu đúng.",
    "options": [
      {
        "key": "A",
        "text": "Một vật nằm cân bằng trên mặt phẳng ngang vì trọng lực và lực ma sát nghỉ tác dụng lên vật cân bằng nhau."
      },
      {
        "key": "B",
        "text": "Lực ma sát nghỉ xuất hiện khi ngoại lực tác dụng có xu hướng làm vật chuyển động nhưng vật vẫn đứng yên."
      },
      {
        "key": "C",
        "text": "Khi vật chuyển động thẳng đều thì lực ma sát nghỉ cân bằng với ngoại lực song song với mặt tiếp xúc."
      },
      {
        "key": "D",
        "text": "Mọi vật đang nằm yên là do có tác dụng của lực ma sát nghỉ."
      }
    ],
    "correctKey": "B",
    "explanation": "Lực ma sát nghỉ xuất hiện ở mặt tiếp xúc khi có ngoại lực tác dụng song song mặt tiếp xúc có xu hướng làm vật trượt nhưng vật vẫn đứng yên."
  },
  {
    "id": "ip_ch2_b2_4_c2",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Chọn phát biểu sai về lực ma sát nghỉ?",
    "options": [
      {
        "key": "A",
        "text": "Lực ma sát nghỉ có phương trong mặt phẳng tiếp xúc, điểm đặt trên mặt tiếp xúc đó."
      },
      {
        "key": "B",
        "text": "Lực ma sát nghỉ có chiều ngược với ngoại lực song song mặt tiếp xúc có xu hướng chống lại tác dụng kéo trượt của ngoại lực này, giữ vật đứng yên."
      },
      {
        "key": "C",
        "text": "Lực ma sát nghỉ có độ lớn bằng độ lớn lực tác dụng song song với mặt tiếp xúc."
      },
      {
        "key": "D",
        "text": "Độ lớn của lực ma sát nghỉ tỉ lệ với áp lực ở mặt tiếp xúc."
      }
    ],
    "correctKey": "D",
    "explanation": "Chỉ lực ma sát nghỉ cực đại mới tỉ lệ với áp lực ở mặt tiếp xúc; độ lớn lực ma sát nghỉ luôn bằng thành phần ngoại lực song song mặt tiếp xúc (khi vật chưa trượt)."
  },
  {
    "id": "ip_ch2_b2_4_c3",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Chiều của lực ma sát nghỉ",
    "options": [
      {
        "key": "A",
        "text": "ngược chiều với vận tốc của vật."
      },
      {
        "key": "B",
        "text": "ngược chiều với gia tốc của vật."
      },
      {
        "key": "C",
        "text": "ngược chiều với thành phần ngoại lực song song với mặt tiếp xúc."
      },
      {
        "key": "D",
        "text": "vuông góc với mặt tiếp xúc."
      }
    ],
    "correctKey": "C",
    "explanation": "Lực ma sát nghỉ có chiều ngược với thành phần ngoại lực song song với mặt tiếp xúc."
  },
  {
    "id": "ip_ch2_b2_4_c4",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Phát biểu nào sau đây là không đúng?",
    "options": [
      {
        "key": "A",
        "text": "Lực ma sát nghỉ cực đại lớn hơn lực ma sát trượt."
      },
      {
        "key": "B",
        "text": "Lực ma sát nghỉ luôn luôn cân bằng với ngoại lực đặt vào vật."
      },
      {
        "key": "C",
        "text": "Lực ma sát xuất hiện thành từng cặp trực đối đặt vào 2 vật tiếp xúc."
      },
      {
        "key": "D",
        "text": "Khi chịu tác dụng của ngoại lực lớn hơn lực ma sát nghỉ cực đại thì ma sát nghỉ chuyển thành ma sát trượt."
      }
    ],
    "correctKey": "B",
    "explanation": "Lực ma sát nghỉ chỉ cân bằng với thành phần ngoại lực song song với mặt tiếp xúc khi độ lớn thành phần này không vượt quá lực ma sát nghỉ cực đại."
  },
  {
    "id": "ip_ch2_b2_4_c5",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Tay người có thể cầm, nắm các vật là nhờ:",
    "options": [
      {
        "key": "A",
        "text": "Lực ma sát trượt."
      },
      {
        "key": "B",
        "text": "Lực ma sát nghỉ."
      },
      {
        "key": "C",
        "text": "Lực ma sát lăn."
      },
      {
        "key": "D",
        "text": "Lực quán tính."
      }
    ],
    "correctKey": "B",
    "explanation": "Lực ma sát nghỉ giữ vật không bị trượt khỏi tay khi cầm nắm."
  },
  {
    "id": "ip_ch2_b2_4_c6",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Hệ số ma sát trượt là μ_t, phản lực tác dụng lên vật là N. Độ lớn lực ma sát trượt tác dụng lên vật là F_mst. Chọn hệ thức đúng:",
    "options": [
      {
        "key": "A",
        "text": "F_mst = N / μ_t."
      },
      {
        "key": "B",
        "text": "F_mst = μ_t · N²."
      },
      {
        "key": "C",
        "text": "F_mst = μ_t² · N."
      },
      {
        "key": "D",
        "text": "F_mst = μ_t · N."
      }
    ],
    "correctKey": "D",
    "explanation": "Công thức lực ma sát trượt: F_mst = μ_t · N."
  },
  {
    "id": "ip_ch2_b2_4_c7",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Hệ số ma sát trượt",
    "options": [
      {
        "key": "A",
        "text": "không phụ thuộc vào vật liệu và tính chất của hai mặt tiếp xúc."
      },
      {
        "key": "B",
        "text": "luôn bằng với hệ số ma sát nghỉ."
      },
      {
        "key": "C",
        "text": "không có đơn vị."
      },
      {
        "key": "D",
        "text": "có giá trị lớn nhất bằng 1."
      }
    ],
    "correctKey": "C",
    "explanation": "Hệ số ma sát μ = F_mst/N là tỉ số hai lực nên không có đơn vị (ghi chú: bản in gốc xếp dòng C trước dòng B, nội dung đáp án C đúng)."
  },
  {
    "id": "ip_ch2_b2_4_c8",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Lực ma sát trượt có chiều luôn",
    "options": [
      {
        "key": "A",
        "text": "ngược chiều với vận tốc của vật."
      },
      {
        "key": "B",
        "text": "ngược chiều với gia tốc của vật."
      },
      {
        "key": "C",
        "text": "cùng chiều với vận tốc của vật."
      },
      {
        "key": "D",
        "text": "cùng chiều với gia tốc của vật."
      }
    ],
    "correctKey": "A",
    "explanation": "Lực ma sát trượt luôn ngược chiều với vận tốc (chuyển động tương đối) của vật."
  },
  {
    "id": "ip_ch2_b2_4_c9",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Chọn phát biểu đúng nhất:",
    "options": [
      {
        "key": "A",
        "text": "Lực ma sát trượt phụ thuộc diện tích mặt tiếp xúc."
      },
      {
        "key": "B",
        "text": "Lực ma sát trượt phụ thuộc vào tính chất của các mặt tiếp xúc."
      },
      {
        "key": "C",
        "text": "Khi 1 vật chịu tác dụng của ngoại lực mà vẫn đứng yên thì lực ma sát nghỉ lớn hơn ngoại lực."
      },
      {
        "key": "D",
        "text": "Quyển sách nằm yên trên mặt bàn nằm ngang vì trọng lực và lực ma sát nghỉ tác dụng lên quyển sách. cân bằng nhau."
      }
    ],
    "correctKey": "B",
    "explanation": "Lực ma sát trượt phụ thuộc vào vật liệu và tình trạng (tính chất) của các mặt tiếp xúc và áp lực, không phụ thuộc diện tích tiếp xúc."
  },
  {
    "id": "ip_ch2_b2_4_c10",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Chỉ ra phát biểu sai? Độ lớn của lực ma sát trượt",
    "options": [
      {
        "key": "A",
        "text": "phụ thuộc vào diện tích tiếp xúc của vật."
      },
      {
        "key": "B",
        "text": "không phụ thuộc vào tốc độ của vật."
      },
      {
        "key": "C",
        "text": "tỉ lệ với độ lớn của áp lực."
      },
      {
        "key": "D",
        "text": "phụ thuộc vào vật liệu và tính chất của hai mặt tiếp xúc."
      }
    ],
    "correctKey": "A",
    "explanation": "Độ lớn lực ma sát trượt không phụ thuộc vào diện tích tiếp xúc của vật."
  },
  {
    "id": "ip_ch2_b2_4_c11",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Một học sinh thực hành đo hệ số ma sát trượt giữa vật với bề mặt bằng cách dùng lực kế lần lượt đo lực ma sát và đo áp lực. Sau 5 lần đo, học sinh đó vẽ đồ thị biểu diễn lực ma sát F_ms theo áp lực Q. Từ đồ thị học sinh đó tính được hệ số ma sát trượt bằng",
    "options": [
      {
        "key": "A",
        "text": "0,333."
      },
      {
        "key": "B",
        "text": "0,313."
      },
      {
        "key": "C",
        "text": "0,250."
      },
      {
        "key": "D",
        "text": "0,325."
      }
    ],
    "correctKey": "A",
    "explanation": "Từ đồ thị tại Q = 1,2 N có F_ms = 0,4 N ⇒ μ_t = F_ms / Q = 0,4 / 1,2 = 1/3 ≈ 0,333.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"97.6\" y1=\"22\" x2=\"97.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"145.3\" y1=\"22\" x2=\"145.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"192.9\" y1=\"22\" x2=\"192.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"240.5\" y1=\"22\" x2=\"240.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"288.2\" y1=\"22\" x2=\"288.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"147.4\" x2=\"312\" y2=\"147.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"108.8\" x2=\"312\" y2=\"108.8\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"70.2\" x2=\"312\" y2=\"70.2\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"31.6\" x2=\"312\" y2=\"31.6\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">Q (N)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">F_ms (N)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"97.6\" y1=\"183.0\" x2=\"97.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"97.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0,4</text><line x1=\"145.3\" y1=\"183.0\" x2=\"145.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"145.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0,8</text><line x1=\"192.9\" y1=\"183.0\" x2=\"192.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"192.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1,2</text><line x1=\"240.5\" y1=\"183.0\" x2=\"240.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"240.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1,6</text><line x1=\"288.2\" y1=\"183.0\" x2=\"288.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"288.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">2,0</text><line x1=\"47.0\" y1=\"147.4\" x2=\"53.0\" y2=\"147.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"150.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">0,2</text><line x1=\"47.0\" y1=\"108.8\" x2=\"53.0\" y2=\"108.8\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"112.3\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">0,4</text><line x1=\"47.0\" y1=\"70.2\" x2=\"53.0\" y2=\"70.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"73.7\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">0,6</text><line x1=\"47.0\" y1=\"31.6\" x2=\"53.0\" y2=\"31.6\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"35.1\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">0,8</text><line x1=\"192.9\" y1=\"108.8\" x2=\"192.9\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"192.9\" y1=\"108.8\" x2=\"50.0\" y2=\"108.8\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 97.6,160.3 145.3,134.5 192.9,108.8 240.5,83.2 288.2,57.3\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"97.6\" cy=\"160.3\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"145.3\" cy=\"134.5\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"192.9\" cy=\"108.8\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"240.5\" cy=\"83.2\" r=\"3.2\" fill=\"#0f172a\"/><circle cx=\"288.2\" cy=\"57.3\" r=\"3.2\" fill=\"#0f172a\"/></svg></div>"
  },
  {
    "id": "ip_ch2_b2_4_c12",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Hệ số ma sát trượt phụ thuộc các yếu tố nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Bản chất và điều kiện về bề mặt."
      },
      {
        "key": "B",
        "text": "Diện tích tiếp xúc và các điều kiện về bề mặt."
      },
      {
        "key": "C",
        "text": "Diện tích tiếp xúc và tốc độ của vật."
      },
      {
        "key": "D",
        "text": "Diện tích tiếp xúc và bản chất bề mặt."
      }
    ],
    "correctKey": "A",
    "explanation": "Hệ số ma sát trượt phụ thuộc vào vật liệu (bản chất) và tình trạng (điều kiện) của hai bề mặt tiếp xúc."
  },
  {
    "id": "ip_ch2_b2_4_c13",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Lực ma sát trượt hầu như không phụ thuộc vào",
    "options": [
      {
        "key": "A",
        "text": "Tính chất vật liệu."
      },
      {
        "key": "B",
        "text": "bản chất vật liệu."
      },
      {
        "key": "C",
        "text": "diện tích tiếp xúc."
      },
      {
        "key": "D",
        "text": "áp lực."
      }
    ],
    "correctKey": "C",
    "explanation": "Lực ma sát trượt không phụ thuộc vào diện tích tiếp xúc và tốc độ."
  },
  {
    "id": "ip_ch2_b2_4_c14",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Hệ số ma sát trượt",
    "options": [
      {
        "key": "A",
        "text": "không phụ thuộc vào vật liệu và tính chất của hai mặt tiếp xúc."
      },
      {
        "key": "B",
        "text": "luôn bằng với hệ số ma sát nghỉ."
      },
      {
        "key": "C",
        "text": "không có đơn vị."
      },
      {
        "key": "D",
        "text": "có giá trị lớn nhất bằng 1."
      }
    ],
    "correctKey": "C",
    "explanation": "Hệ số ma sát trượt μ = F_mst/N không có đơn vị."
  },
  {
    "id": "ip_ch2_b2_4_c15",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Khi lực ép giữa hai mặt tiếp xúc tăng lên thì hệ số ma sát giữa hai mặt tiếp xúc",
    "options": [
      {
        "key": "A",
        "text": "giảm đi."
      },
      {
        "key": "B",
        "text": "tăng lên."
      },
      {
        "key": "C",
        "text": "không thay đổi."
      },
      {
        "key": "D",
        "text": "không xác định được."
      }
    ],
    "correctKey": "C",
    "explanation": "Hệ số ma sát chỉ phụ thuộc vào vật liệu và tình trạng bề mặt tiếp xúc, không phụ thuộc vào lực ép."
  },
  {
    "id": "ip_ch2_b2_4_c16",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Một vật đang trượt trên một mặt phẳng, khi tốc độ của vật giảm thì hệ số ma sát giữa vật và mặt phẳng",
    "options": [
      {
        "key": "A",
        "text": "giảm xuống."
      },
      {
        "key": "B",
        "text": "không đổi."
      },
      {
        "key": "C",
        "text": "tăng tỉ lệ với tốc độ của vật."
      },
      {
        "key": "D",
        "text": "tăng tỉ lệ với bình phương tốc độ của vật."
      }
    ],
    "correctKey": "B",
    "explanation": "Hệ số ma sát hầu như không phụ thuộc vào tốc độ của vật."
  },
  {
    "id": "ip_ch2_b2_4_c17",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Trường hợp nào sau đây đã thực hiện biện pháp làm giảm ma sát?",
    "options": [
      {
        "key": "A",
        "text": "Đế giày, dép thường có các rãnh khía."
      },
      {
        "key": "B",
        "text": "Quần áo được là phẳng sẽ giảm bám bụi hơn quần áo không được là."
      },
      {
        "key": "C",
        "text": "Mặt bảng viết phấn có độ nhám."
      },
      {
        "key": "D",
        "text": "Rải cát lên mặt đường bị loang dầu."
      }
    ],
    "correctKey": "B",
    "explanation": "Là phẳng quần áo làm bề mặt mịn hơn, giảm ma sát với bụi. Các phương án A, C, D đều làm tăng ma sát."
  },
  {
    "id": "ip_ch2_b2_4_c18",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Một vật có khối lượng m trượt trên mặt phẳng ngang. Biết hệ số ma sát trượt giữa vật và mặt phẳng là μ, gia tốc trọng trường g. Biểu thức xác định lực ma sát trượt là",
    "options": [
      {
        "key": "A",
        "text": "F_mst = μmg."
      },
      {
        "key": "B",
        "text": "F_mst = μg."
      },
      {
        "key": "C",
        "text": "F_mst = μm."
      },
      {
        "key": "D",
        "text": "F_mst = mg."
      }
    ],
    "correctKey": "A",
    "explanation": "Trên mặt phẳng ngang không có lực thẳng đứng khác thì N = P = mg ⇒ F_mst = μN = μmg."
  },
  {
    "id": "ip_ch2_b2_4_c19",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "short",
    "numberLabel": "Câu 19",
    "question": "Một vật với vận tốc đầu có độ lớn là 10 m/s trượt trên mặt phẳng ngang. Hệ số ma sát trượt giữa vật và mặt phẳng là 0,1. Hỏi vật đi được một quãng đường bao nhiêu (đơn vị m) thì dừng lại? Lấy g = 10 m/s².",
    "acceptedAnswers": [
      "50",
      "50 m"
    ],
    "displayAnswer": "50",
    "explanation": "Gia tốc a = -F_mst/m = -μg = -0,1 × 10 = -1 m/s². Quãng đường đi được: s = (0 - v₀²)/(2a) = -100/(-2) = 50 m."
  },
  {
    "id": "ip_ch2_b2_4_c20a",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "short",
    "numberLabel": "Câu 20a",
    "question": "Một ô tô có khối lượng 2 tấn đang chuyển động thẳng đều với vận tốc 72 km/h thì hãm phanh chuyển động thẳng chậm dần đều và chạy thêm được 50 m thì dừng hẳn. Tính gia tốc của ô tô (đơn vị m/s²).",
    "acceptedAnswers": [
      "-4",
      "-4 m/s²",
      "a = -4 m/s²"
    ],
    "displayAnswer": "-4",
    "explanation": "v₀ = 72 km/h = 20 m/s, v = 0. Gia tốc a = (v² - v₀²)/(2s) = (0 - 20²)/(2 × 50) = -4 m/s²."
  },
  {
    "id": "ip_ch2_b2_4_c20b",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "short",
    "numberLabel": "Câu 20b",
    "question": "Một ô tô có khối lượng 2 tấn đang chuyển động thẳng đều với vận tốc 72 km/h thì hãm phanh chuyển động thẳng chậm dần đều và chạy thêm được 50 m thì dừng hẳn. Tính thời gian ô tô đi được quãng đường trên đến khi dừng hẳn (đơn vị s).",
    "acceptedAnswers": [
      "5",
      "5 s",
      "t = 5 s"
    ],
    "displayAnswer": "5",
    "explanation": "t = (v - v₀)/a = (0 - 20)/(-4) = 5 s."
  },
  {
    "id": "ip_ch2_b2_4_c20c",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "short",
    "numberLabel": "Câu 20c",
    "question": "Một ô tô có khối lượng 2 tấn đang chuyển động thẳng đều với vận tốc 72 km/h thì hãm phanh chuyển động thẳng chậm dần đều và chạy thêm được 50 m thì dừng hẳn. Tính độ lớn lực hãm phanh tác dụng lên ô tô (đơn vị N).",
    "acceptedAnswers": [
      "8000",
      "8000 N",
      "F_h = 8000 N"
    ],
    "displayAnswer": "8000",
    "explanation": "Đổi m = 2 tấn = 2000 kg. Độ lớn lực hãm phanh: F_h = m|a| = 2000 × 4 = 8000 N."
  },
  {
    "id": "ip_ch2_b2_4_c21a",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "short",
    "numberLabel": "Câu 21a",
    "question": "Một đoàn tàu đang đi với vận tốc 18 km/h thì xuống dốc, chuyển động thẳng nhanh dần đều với gia tốc 0,5 m/s². Chiều dài của dốc là 400 m. Tính vận tốc của tàu ở cuối dốc (đơn vị m/s, làm tròn đến 1 chữ số thập phân).",
    "acceptedAnswers": [
      "20,6",
      "20.6",
      "20,6 m/s",
      "20.6 m/s"
    ],
    "displayAnswer": "20,6",
    "explanation": "v₀ = 18 km/h = 5 m/s. v = √(v₀² + 2as) = √(5² + 2 × 0,5 × 400) = √425 ≈ 20,6 m/s."
  },
  {
    "id": "ip_ch2_b2_4_c21b",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "short",
    "numberLabel": "Câu 21b",
    "question": "Một đoàn tàu đang đi với vận tốc 18 km/h thì xuống dốc, chuyển động thẳng nhanh dần đều với gia tốc 0,5 m/s². Chiều dài của dốc là 400 m. Tính thời gian khi tàu xuống hết dốc (đơn vị s, làm tròn đến 1 chữ số thập phân).",
    "acceptedAnswers": [
      "31,2",
      "31.2",
      "31,2 s",
      "31.2 s"
    ],
    "displayAnswer": "31,2",
    "explanation": "t = (v - v₀)/a = (√425 - 5)/0,5 ≈ 31,2 s."
  },
  {
    "id": "ip_ch2_b2_4_c21c",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "short",
    "numberLabel": "Câu 21c",
    "question": "Một đoàn tàu đang đi với vận tốc 18 km/h thì xuống dốc, chuyển động thẳng nhanh dần đều với gia tốc 0,5 m/s². Chiều dài của dốc là 400 m. Biết đoàn tàu chuyển động với lực phát động 6000 N, chịu lực cản 1000 N. Tính khối lượng của đoàn tàu (đơn vị tấn).",
    "acceptedAnswers": [
      "10",
      "10 tấn",
      "10000 kg",
      "10000",
      "m = 10 tấn"
    ],
    "displayAnswer": "10",
    "explanation": "Theo định luật II Newton: F_k - F_c = ma ⇒ m = (6000 - 1000)/0,5 = 10000 kg = 10 tấn."
  },
  {
    "id": "ip_ch2_b2_4_c22",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "mcq",
    "numberLabel": "Câu 22",
    "question": "Người ta đẩy một cái thùng có khối lượng 50 kg theo phương ngang bằng một lực 150 N. Hệ số ma sát giữa thùng và mặt sàn là 0,35. Lấy g = 10 m/s². Hỏi thùng có chuyển động không? Lực ma sát tác dụng lên thùng là bao nhiêu?",
    "options": [
      {
        "key": "A",
        "text": "Thùng chuyển động. Lực ma sát tác dụng vào thùng là 175 N."
      },
      {
        "key": "B",
        "text": "Thùng chuyển động. Lực ma sát tác dụng vào thùng là 170 N."
      },
      {
        "key": "C",
        "text": "Thùng không chuyển động. Lực ma sát nghỉ tác dụng vào thùng là 150 N."
      },
      {
        "key": "D",
        "text": "Thùng không chuyển động. Lực ma sát nghỉ tác dụng vào thùng là 175 N."
      }
    ],
    "correctKey": "C",
    "explanation": "Lực ma sát nghỉ cực đại xấp xỉ F_mst = μmg = 0,35 × 50 × 10 = 175 N > 150 N nên thùng không chuyển động. Lực ma sát nghỉ cân bằng với lực đẩy nên bằng 150 N."
  },
  {
    "id": "ip_ch2_b2_4_c23",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.4. Lực ma sát",
    "partShort": "Ch2 • Bài 2.4",
    "type": "short",
    "numberLabel": "Câu 23",
    "question": "Một học sinh dùng dây kéo một thùng sách nặng 10 kg chuyển động trên mặt sàn nằm ngang. Dây nghiêng một góc chếch lên trên 45° so với phương ngang. Hệ số ma sát trượt giữa dây thùng và mặt sàn là μ = 0,2 (lấy g = 9,8 m/s²). Hãy xác định độ lớn của lực kéo để thùng sách chuyển động thẳng đều (đơn vị N, làm tròn đến 1 chữ số thập phân).",
    "acceptedAnswers": [
      "23,1",
      "23.1",
      "23,1 N",
      "23.1 N"
    ],
    "displayAnswer": "23,1",
    "explanation": "Vật chuyển động thẳng đều nên F·cos45° = F_mst = μ(mg - F·sin45°) ⇒ F = μmg / (cos45° + μ·sin45°) = (0,2 × 10 × 9,8) / (1,2 × √2/2) ≈ 23,1 N."
  },
  {
    "id": "ip_ch2_b2_5_c1",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Khi một người nhảy dù thì lực không khí tác dụng lên dù được gọi là",
    "options": [
      {
        "key": "A",
        "text": "Lực nâng."
      },
      {
        "key": "B",
        "text": "Lực đẩy."
      },
      {
        "key": "C",
        "text": "Lực kéo."
      },
      {
        "key": "D",
        "text": "Lực cản."
      }
    ],
    "correctKey": "D",
    "explanation": "Lực không khí tác dụng lên chiếc dù cản trở chuyển động rơi xuống của người nhảy dù gọi là lực cản."
  },
  {
    "id": "ip_ch2_b2_5_c2",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Lực cản của chất lưu (không khí, nước) phụ thuộc vào",
    "options": [
      {
        "key": "A",
        "text": "độ dịch chuyển của vật."
      },
      {
        "key": "B",
        "text": "hình dạng và tốc độ của vật."
      },
      {
        "key": "C",
        "text": "trọng lượng của vật."
      },
      {
        "key": "D",
        "text": "khối lượng của vật."
      }
    ],
    "correctKey": "B",
    "explanation": "Lực cản của chất lưu phụ thuộc vào hình dạng (diện tích mặt cản) và tốc độ của vật."
  },
  {
    "id": "ip_ch2_b2_5_c3",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Trong các hình dưới đây, ô tô nào chịu lực cản nhỏ nhất?",
    "options": [
      {
        "key": "A",
        "text": "Ô tô hình H₁."
      },
      {
        "key": "B",
        "text": "Ô tô hình H₂."
      },
      {
        "key": "C",
        "text": "Ô tô hình H₃."
      },
      {
        "key": "D",
        "text": "Cả 3 ô tô."
      }
    ],
    "correctKey": "B",
    "explanation": "Ô tô hình H₂ (xe đua) có thiết kế dạng khí động học nên chịu lực cản của không khí nhỏ nhất.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 538 134\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <g transform=\"translate(8,8)\"><rect x=\"0\" y=\"0\" width=\"166\" height=\"118\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/><path d=\"M 10 38 Q 80 28 152 38\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/><path d=\"M 10 56 Q 76 18 152 52\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/><path d=\"M 38 78 L 46 58 L 98 54 L 122 68 L 122 86 L 38 86 Z\" fill=\"#facc15\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><circle cx=\"56\" cy=\"88\" r=\"8\" fill=\"#1e293b\"/><circle cx=\"104\" cy=\"88\" r=\"8\" fill=\"#1e293b\"/><text x=\"83\" y=\"109\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">H₁ (Hatchback)</text></g>\n    <g transform=\"translate(186,8)\"><rect x=\"0\" y=\"0\" width=\"166\" height=\"118\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/><path d=\"M 10 58 Q 82 38 152 56\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/><path d=\"M 10 74 Q 82 48 152 68\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/><path d=\"M 28 84 L 96 68 L 130 70 L 136 60 L 144 60 L 142 84 Z\" fill=\"#ef4444\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><circle cx=\"52\" cy=\"86\" r=\"8\" fill=\"#1e293b\"/><circle cx=\"116\" cy=\"86\" r=\"8\" fill=\"#1e293b\"/><text x=\"83\" y=\"109\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">H₂ (Xe đua F1)</text></g>\n    <g transform=\"translate(364,8)\"><rect x=\"0\" y=\"0\" width=\"166\" height=\"118\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\"/><path d=\"M 10 34 Q 80 18 152 44\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/><path d=\"M 10 52 Q 44 26 152 62\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/><rect x=\"42\" y=\"48\" width=\"84\" height=\"36\" rx=\"4\" fill=\"#991b1b\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><circle cx=\"58\" cy=\"86\" r=\"8\" fill=\"#1e293b\"/><circle cx=\"110\" cy=\"86\" r=\"8\" fill=\"#1e293b\"/><text x=\"83\" y=\"109\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">H₃ (Xe cổ hộp vuông)</text></g>\n  </svg></div>"
  },
  {
    "id": "ip_ch2_b2_5_c4",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Trong các trường hợp sau, trường hợp nào vật chịu tác dụng lực cản của nước?",
    "options": [
      {
        "key": "A",
        "text": "Một chiếc ca nô đang neo đậu tại bến."
      },
      {
        "key": "B",
        "text": "Bạn An đang tập bơi."
      },
      {
        "key": "C",
        "text": "Một khúc gỗ đang trôi theo dòng nước chảy nhẹ."
      },
      {
        "key": "D",
        "text": "Một vật đang nằm lơ lửng cân bằng trong nước."
      }
    ],
    "correctKey": "B",
    "explanation": "Lực cản xuất hiện khi vật chuyển động tương đối trong chất lưu; khi bơi, bạn An chuyển động tương đối với nước nên chịu lực cản của nước."
  },
  {
    "id": "ip_ch2_b2_5_c5",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Sở dĩ chuồn chuồn có thể bay lượn trong không trung. Tại sao chúng không bị rơi xuống đặt do trọng lực?",
    "options": [
      {
        "key": "A",
        "text": "Do có lực cản của không khí."
      },
      {
        "key": "B",
        "text": "Do có lực nâng của chất lưu."
      },
      {
        "key": "C",
        "text": "Do có lực ma sát."
      },
      {
        "key": "D",
        "text": "Do có lực đẩy Ác-si-mét."
      }
    ],
    "correctKey": "B",
    "explanation": "Cánh chuồn chuồn vỗ tạo ra lực nâng của không khí cân bằng với trọng lực.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 145\" class=\"w-full max-w-[290px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"0\" y=\"0\" width=\"280\" height=\"145\" rx=\"8\" fill=\"#f0f9ff\"/>\n    <ellipse cx=\"140\" cy=\"76\" rx=\"46\" ry=\"7\" fill=\"#0284c7\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <circle cx=\"188\" cy=\"76\" r=\"8\" fill=\"#0369a1\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <ellipse cx=\"132\" cy=\"46\" rx=\"14\" ry=\"30\" transform=\"rotate(-24 132 46)\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\" opacity=\"0.85\"/>\n    <ellipse cx=\"152\" cy=\"44\" rx=\"13\" ry=\"28\" transform=\"rotate(14 152 44)\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\" opacity=\"0.85\"/>\n    <ellipse cx=\"130\" cy=\"106\" rx=\"13\" ry=\"26\" transform=\"rotate(24 130 106)\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\" opacity=\"0.85\"/>\n    <ellipse cx=\"152\" cy=\"106\" rx=\"12\" ry=\"26\" transform=\"rotate(-14 152 106)\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.5\" opacity=\"0.85\"/>\n    <text x=\"140\" y=\"138\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0369a1\">Chuồn chuồn đang bay thăng bằng</text>\n  </svg></div>"
  },
  {
    "id": "ip_ch2_b2_5_c6",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Các tàu ngầm thường được thiết kế giống với hình dạng của cá heo để",
    "options": [
      {
        "key": "A",
        "text": "giảm thiểu lực cản."
      },
      {
        "key": "B",
        "text": "đẹp mắt."
      },
      {
        "key": "C",
        "text": "tiết kiệm chi phí chế tạo."
      },
      {
        "key": "D",
        "text": "tăng thể tích khoang chứa."
      }
    ],
    "correctKey": "A",
    "explanation": "Hình dạng thuôn nhọn giống cá heo là dạng khí động học/thủy động học giúp giảm lực cản của nước."
  },
  {
    "id": "ip_ch2_b2_5_c7",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Hình dạng nào của vật cho lực cản nhỏ nhất?",
    "options": [
      {
        "key": "A",
        "text": "Khối cầu."
      },
      {
        "key": "B",
        "text": "Hình dạng khí động học."
      },
      {
        "key": "C",
        "text": "Khối lập phương."
      },
      {
        "key": "D",
        "text": "Khối trụ dài."
      }
    ],
    "correctKey": "B",
    "explanation": "Hình dạng khí động học cho lực cản của chất lưu nhỏ nhất."
  },
  {
    "id": "ip_ch2_b2_5_c8",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Chọn phát biểu đúng?",
    "options": [
      {
        "key": "A",
        "text": "Độ lớn của lực cản càng lớn khi diện tích mặt càng càng nhỏ."
      },
      {
        "key": "B",
        "text": "Độ lớn của lực cản không phụ thuộc vào tốc độ của vật."
      },
      {
        "key": "C",
        "text": "Vật đi càng nhanh thì lực cản của không khí càng nhỏ."
      },
      {
        "key": "D",
        "text": "Tờ giấy để phẳng rơi chậm hơn hòn đá khi cùng được thả từ trạng thái nghỉ trong không khí."
      }
    ],
    "correctKey": "D",
    "explanation": "Tờ giấy để phẳng có diện tích mặt cản lớn nên chịu lực cản không khí lớn hơn đáng kể so với trọng lượng, do đó rơi chậm hơn hòn đá."
  },
  {
    "id": "ip_ch2_b2_5_c9",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Hình bên biểu diễn sự thay đổi tốc độ của người nhảy dù trước và sau khi mở dù. Ở giai đoạn nào lực cản cân bằng với trọng lực?",
    "options": [
      {
        "key": "A",
        "text": "Giai đoạn OA."
      },
      {
        "key": "B",
        "text": "Giai đoạn AB."
      },
      {
        "key": "C",
        "text": "Giai đoạn BC."
      },
      {
        "key": "D",
        "text": "Giai đoạn AC."
      }
    ],
    "correctKey": "C",
    "explanation": "Trong giai đoạn BC, đường đồ thị v(t) nằm ngang tức tốc độ không đổi (chuyển động thẳng đều), nên lực cản cân bằng với trọng lực.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 195\" class=\"w-full max-w-[350px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"38\" y1=\"168\" x2=\"310\" y2=\"168\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"315,168 307,164 307,172\" fill=\"#0f172a\"/>\n    <line x1=\"38\" y1=\"168\" x2=\"38\" y2=\"20\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <polygon points=\"38,14 34,22 42,22\" fill=\"#0f172a\"/>\n    <text x=\"308\" y=\"184\" font-size=\"11\" font-weight=\"700\">t (s)</text>\n    <text x=\"32\" y=\"16\" font-size=\"11\" font-weight=\"700\" text-anchor=\"end\">v (m/s)</text>\n    <text x=\"26\" y=\"178\" font-size=\"10.5\" font-weight=\"700\">O</text>\n    <path d=\"M 38 168 Q 70 42 150 40 L 190 124 L 295 124\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n    <circle cx=\"150\" cy=\"40\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"152\" y=\"32\" font-size=\"11\" font-weight=\"800\">A</text>\n    <circle cx=\"190\" cy=\"124\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"188\" y=\"140\" font-size=\"11\" font-weight=\"800\">B</text>\n    <circle cx=\"295\" cy=\"124\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"292\" y=\"116\" font-size=\"11\" font-weight=\"800\">C</text>\n    <path d=\"M 226 62 A 22 22 0 0 1 270 62 Z\" fill=\"#f97316\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <line x1=\"226\" y1=\"62\" x2=\"248\" y2=\"86\" stroke=\"#475569\" stroke-width=\"1.1\"/>\n    <line x1=\"270\" y1=\"62\" x2=\"248\" y2=\"86\" stroke=\"#475569\" stroke-width=\"1.1\"/>\n    <circle cx=\"248\" cy=\"91\" r=\"4\" fill=\"#0f172a\"/>\n  </svg></div>"
  },
  {
    "id": "ip_ch2_b2_5_c10",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Khi một khinh khí cầu đang lơ lửng trong không khí thì trọng lực cân bằng với",
    "options": [
      {
        "key": "A",
        "text": "lực nâng của chất lưu."
      },
      {
        "key": "B",
        "text": "lực ma sát."
      },
      {
        "key": "C",
        "text": "lực cản."
      },
      {
        "key": "D",
        "text": "lực đẩy của gió."
      }
    ],
    "correctKey": "A",
    "explanation": "Khinh khí cầu lơ lửng cân bằng trong không khí nhờ lực nâng (lực đẩy Archimedes của không khí) cân bằng với trọng lực.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 260 165\" class=\"w-full max-w-[270px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"0\" y=\"0\" width=\"260\" height=\"165\" rx=\"8\" fill=\"#e0f2fe\"/>\n    <circle cx=\"130\" cy=\"64\" r=\"38\" fill=\"#f97316\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <path d=\"M 102 38 Q 130 64 108 94\" fill=\"none\" stroke=\"#fde047\" stroke-width=\"5\"/>\n    <path d=\"M 158 38 Q 130 64 152 94\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"5\"/>\n    <line x1=\"112\" y1=\"98\" x2=\"120\" y2=\"118\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n    <line x1=\"148\" y1=\"98\" x2=\"140\" y2=\"118\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n    <rect x=\"116\" y=\"118\" width=\"28\" height=\"16\" rx=\"2\" fill=\"#92400e\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"130\" y=\"152\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0369a1\">Khinh khí cầu đang bay lên</text>\n  </svg></div>"
  },
  {
    "id": "ip_ch2_b2_5_c11",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Một vật đang lơ lửng ở trong nước chịu tác dụng của những lực nào?",
    "options": [
      {
        "key": "A",
        "text": "Lực đẩy Ác-si-mét và lực cản của nước."
      },
      {
        "key": "B",
        "text": "Lực đẩy Ác-si-mét và lực ma sát."
      },
      {
        "key": "C",
        "text": "Trọng lực và lực cản của nước."
      },
      {
        "key": "D",
        "text": "Trọng lực và lực đẩy Ác-si-mét."
      }
    ],
    "correctKey": "D",
    "explanation": "Vật đứng yên lơ lửng trong nước chịu hai lực cân bằng là trọng lực và lực đẩy Ác-si-mét."
  },
  {
    "id": "ip_ch2_b2_5_c12",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Lực đẩy Archimedes tác dụng lên một vật nhúng trong chất lỏng bằng:",
    "options": [
      {
        "key": "A",
        "text": "trọng lượng của vật."
      },
      {
        "key": "B",
        "text": "trọng lượng của chất lỏng."
      },
      {
        "key": "C",
        "text": "trọng lượng phần chất lỏng bị vật chiếm chỗ."
      },
      {
        "key": "D",
        "text": "trọng lượng của phần vật nằm dưới mặt chất lỏng."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ lớn lực đẩy Archimedes F_A = d·V bằng trọng lượng phần chất lỏng bị vật chiếm chỗ."
  },
  {
    "id": "ip_ch2_b2_5_c13",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Ba quả cầu bằng thép được nhúng vào trong nước như hình 2.7. Nhận xét nào sau đây là đúng về áp suất của nước lên các quả cầu?",
    "options": [
      {
        "key": "A",
        "text": "Áp suất lên quả 2 là lớn nhất vì có thể tích lớn nhất."
      },
      {
        "key": "B",
        "text": "Áp suất lên quả 1 là lớn nhất vì có thể tích nhỏ nhất."
      },
      {
        "key": "C",
        "text": "Áp suất lên quả 3 là lớn nhất vì sâu nhất."
      },
      {
        "key": "D",
        "text": "Áp suất lên ba quả như nhau vì cùng bằng thép và cùng ở trong nước."
      }
    ],
    "correctKey": "C",
    "explanation": "Áp suất chất lỏng p = ρgh tỉ lệ thuận với độ sâu h. Quả cầu 3 ở sâu nhất nên chịu áp suất lớn nhất.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 206\" class=\"w-full max-w-[330px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"40\" y=\"24\" width=\"240\" height=\"158\" fill=\"#fff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n    <rect x=\"42\" y=\"56\" width=\"236\" height=\"124\" fill=\"#dbeafe\"/>\n    <line x1=\"42\" y1=\"56\" x2=\"278\" y2=\"56\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <line x1=\"95\" y1=\"16\" x2=\"95\" y2=\"82\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n    <circle cx=\"95\" cy=\"92\" r=\"10\" fill=\"#64748b\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"95\" y=\"96\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#fff\">(1)</text>\n    <line x1=\"160\" y1=\"16\" x2=\"160\" y2=\"96\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n    <circle cx=\"160\" cy=\"116\" r=\"20\" fill=\"#64748b\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"160\" y=\"120\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#fff\">(2)</text>\n    <line x1=\"225\" y1=\"16\" x2=\"225\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n    <circle cx=\"225\" cy=\"146\" r=\"14\" fill=\"#64748b\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"225\" y=\"150\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#fff\">(3)</text>\n    <text x=\"160\" y=\"198\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\">Hình 2.7: Ba quả cầu thép nhúng trong nước</text>\n  </svg></div>"
  },
  {
    "id": "ip_ch2_b2_5_c14",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Trong các trường hợp sau, trường hợp nào vật chịu tác dụng lực cản của nước?",
    "options": [
      {
        "key": "A",
        "text": "Chiếc lá sen nổi trên mặt nước."
      },
      {
        "key": "B",
        "text": "Cá bơi trong hồ."
      },
      {
        "key": "C",
        "text": "Chiếc thuyền đang neo đậu tại bến."
      },
      {
        "key": "D",
        "text": "Một vật đang nằm lơ lửng cân bằng trong nước."
      }
    ],
    "correctKey": "B",
    "explanation": "Cá bơi chuyển động trong nước nên chịu tác dụng lực cản của nước."
  },
  {
    "id": "ip_ch2_b2_5_c15",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Một vật đang lơ lửng trong nước chịu tác dụng của những lực nào?",
    "options": [
      {
        "key": "A",
        "text": "Trọng lực và lực đẩy Archimedes."
      },
      {
        "key": "B",
        "text": "Trọng lực mà lực cản của nước."
      },
      {
        "key": "C",
        "text": "Lực đẩy Archimedes và lực cản của nước."
      },
      {
        "key": "D",
        "text": "Lực đẩy Archimedes và lực ma sát."
      }
    ],
    "correctKey": "A",
    "explanation": "Vật lơ lửng cân bằng trong nước chịu tác dụng của trọng lực và lực đẩy Archimedes."
  },
  {
    "id": "ip_ch2_b2_5_c16",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Tàu thuyền thường được thiết kế có mũi nhọn để",
    "options": [
      {
        "key": "A",
        "text": "giảm thiểu lực cản."
      },
      {
        "key": "B",
        "text": "đẹp mắt."
      },
      {
        "key": "C",
        "text": "tiết kiệm chi phí chế tạo."
      },
      {
        "key": "D",
        "text": "giảm thể tích khoang chứa."
      }
    ],
    "correctKey": "A",
    "explanation": "Mũi tàu thuyền nhọn giúp rẽ nước dễ dàng, giảm thiểu lực cản của nước."
  },
  {
    "id": "ip_ch2_b2_5_c17",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Một máy bay đang bay ngang ở độ cao ổn định với tốc độ không đổi. Nếu khối lượng tổng cộng của máy bay là 79 tấn thì lực nâng có độ lớn bằng bao nhiêu? Lấy g = 10 m/s².",
    "options": [
      {
        "key": "A",
        "text": "79.10² N."
      },
      {
        "key": "B",
        "text": "790 N."
      },
      {
        "key": "C",
        "text": "79.10³ N."
      },
      {
        "key": "D",
        "text": "79.10⁴ N."
      }
    ],
    "correctKey": "D",
    "explanation": "Đổi m = 79 tấn = 79.10³ kg. Bay ở độ cao ổn định nên F_nâng = P = mg = 79.10³ × 10 = 79.10⁴ N."
  },
  {
    "id": "ip_ch2_b2_5_c18",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "tf",
    "numberLabel": "Câu 18",
    "lead": "Một máy bay có khối lượng 10 tấn đang bay ngang ở độ cao ổn định với tốc độ không đổi dưới tác dụng của lực đẩy của động cơ là 45000 N.",
    "items": [
      {
        "label": "a)",
        "statement": "Các lực tác dụng lên máy bay bao gồm: lực cản của không khí và trọng lực.",
        "answer": "S"
      },
      {
        "label": "b)",
        "statement": "Lực nâng của không khí tác dụng lên máy bay có độ lớn là 100000 N.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Lực cản của không khí tác dụng lên máy bay là 45000 N.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Nếu khối lượng tổng cộng của máy bay là 77 tấn thì lực nâng có độ lớn bằng 770000 N.",
        "answer": "Đ"
      }
    ],
    "explanation": "a) Sai vì máy bay còn chịu lực đẩy của động cơ và lực nâng của không khí. b) Đúng: F_nâng = P = 10000 × 10 = 100000 N. c) Đúng: bay thẳng đều theo phương ngang nên F_cản = F_đẩy = 45000 N. d) Đúng: 77000 × 10 = 770000 N."
  },
  {
    "id": "ip_ch2_b2_5_c19",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "tf",
    "numberLabel": "Câu 19",
    "lead": "Một chiếc thuyền đang đi trên sông về phía Nam, lực đẩy của động cơ là 900 N hướng về phía Nam. Lực ma sát giữa thuyền và mặt nước là 200N, lực cản của không khí lên thuyền là 100N hướng về phía Bắc. Chọn chiều dương là chiều chuyển động của thuyền.",
    "items": [
      {
        "label": "a)",
        "statement": "Lực tổng hợp tác dụng lên thuyền theo phương ngang có độ lớn 600 N.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Sau 5 s kể từ lúc bắt đầu chuyển động thuyền đi được 10 m vậy thuyền đang chuyển động với gia tốc 8 m/s².",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Thuyền có khối lượng là 750 kg.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Trọng lượng của thuyền là 7500 N.",
        "answer": "Đ"
      }
    ],
    "explanation": "a) Đúng: F = 900 - 200 - 100 = 600 N. b) Sai: s = 1/2·at² ⇒ 10 = 1/2·a·5² ⇒ a = 0,8 m/s² ≠ 8 m/s². c) Đúng: m = F/a = 600 / 0,8 = 750 kg. d) Đúng: P = mg = 750 × 10 = 7500 N."
  },
  {
    "id": "ip_ch2_b2_5_c20",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "short",
    "numberLabel": "Câu 20",
    "question": "Một vật khối lượng 2 kg bắt đầu chuyển động trên mặt phẳng ngang, sau 4 s vật đi được quãng đường 8 m. Lực kéo tác dụng lên vật là 400 N. Lấy g = 10 m/s². Tổng lực cản tác dụng lên vật là bao nhiêu Newton (làm tròn kết quả đến hàng đơn vị)?",
    "acceptedAnswers": [
      "398",
      "398 N"
    ],
    "displayAnswer": "398",
    "explanation": "a = 2s/t² = 2×8 / 4² = 1 m/s². F_k - F_c = ma ⇒ F_c = 400 - 2×1 = 398 N."
  },
  {
    "id": "ip_ch2_b2_5_c21",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "short",
    "numberLabel": "Câu 21",
    "question": "Một chiếc xe ô tô có khối lượng tổng cộng người và xe là 550 kg đang chuyển động trên mặt đường nằm ngang. Biết lực đẩy gây ra bởi động cơ tác dụng lên ô tô là 300 N và tổng lực cản của môi trường lên ô tô là 200 N. Hỏi gia tốc của ô tô là bao nhiêu m/s² (làm tròn kết quả đến hàng phần mười)?",
    "acceptedAnswers": [
      "0,2",
      "0.2",
      "0,2 m/s²",
      "0.2 m/s²"
    ],
    "displayAnswer": "0,2",
    "explanation": "Đáp án tr. 84 bỏ sót câu 21. Tính trực tiếp: a = (F_đẩy - F_c)/m = (300 - 200)/550 = 100/550 ≈ 0,1818 ≈ 0,2 m/s²."
  },
  {
    "id": "ip_ch2_b2_5_c22",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 22",
    "question": "Thể tích của một miếng sắt là 1 dm³. Cho khối lượng riêng của nước là 1000 kg/m³. Lấy g = 9,8 m/s². Lực đẩy tác dụng lên miếng sắt khi nhúng chìm trong nước có giá trị là",
    "options": [
      {
        "key": "A",
        "text": "9800 N."
      },
      {
        "key": "B",
        "text": "19,6 N."
      },
      {
        "key": "C",
        "text": "9,8 N."
      },
      {
        "key": "D",
        "text": "19600 N."
      }
    ],
    "correctKey": "C",
    "explanation": "V = 1 dm³ = 10⁻³ m³. F_A = ρgV = 1000 × 9,8 × 10⁻³ = 9,8 N."
  },
  {
    "id": "ip_ch2_b2_5_c23",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 23",
    "question": "Thể tích của một miếng sắt là 2 dm³. Cho khối lượng riêng của nước là 1000 kg/m³. Lấy g = 9,8 m/s². Lực đẩy tác dụng lên miếng sắt khi nhúng chìm trong nước có giá trị là",
    "options": [
      {
        "key": "A",
        "text": "25 N."
      },
      {
        "key": "B",
        "text": "20 N."
      },
      {
        "key": "C",
        "text": "19,6 N."
      },
      {
        "key": "D",
        "text": "19600 N."
      }
    ],
    "correctKey": "C",
    "explanation": "V = 2 dm³ = 2.10⁻³ m³. F_A = ρgV = 1000 × 9,8 × 2.10⁻³ = 19,6 N."
  },
  {
    "id": "ip_ch2_b2_5_c24",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 24",
    "question": "Một vật có thể tích 5 dm³ được nhúng chìm ngập trong nước, biết khối lượng riêng của nước 1000 kg/m³. Lấy g = 10 m/s². Lực đẩy Archimedes tác dụng lên quả cầu là:",
    "options": [
      {
        "key": "A",
        "text": "25000N."
      },
      {
        "key": "B",
        "text": "50000N."
      },
      {
        "key": "C",
        "text": "2500N."
      },
      {
        "key": "D",
        "text": "50N."
      }
    ],
    "correctKey": "D",
    "explanation": "V = 5 dm³ = 5.10⁻³ m³. F_A = ρgV = 1000 × 10 × 5.10⁻³ = 50 N."
  },
  {
    "id": "ip_ch2_b2_5_c25",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 25",
    "question": "Thể tích của một miếng sắt là 2 dm³. Cho khối lượng riêng của nước là 1000 kg/m³. Lấy g = 9,8 m/s². Lực đẩy tác dụng lên miếng sắt khi nhúng chìm trong nước có giá trị",
    "options": [
      {
        "key": "A",
        "text": "25 N."
      },
      {
        "key": "B",
        "text": "20 N."
      },
      {
        "key": "C",
        "text": "19,6 N."
      },
      {
        "key": "D",
        "text": "19 600 N."
      }
    ],
    "correctKey": "C",
    "explanation": "V = 2 dm³ = 2.10⁻³ m³. F_A = 1000 × 9,8 × 2.10⁻³ = 19,6 N."
  },
  {
    "id": "ip_ch2_b2_5_c26",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "mcq",
    "numberLabel": "Câu 26",
    "question": "Một vật móc vào một lực kế; ngoài không khí lực kế chỉ 2,13 N. Khi nhúng chìm vật vào trong nước lực kế chỉ 1,83 N. Biết trọng lượng riêng của nước là 10000 N/m³. Thể tích của vật là",
    "options": [
      {
        "key": "A",
        "text": "213 cm³."
      },
      {
        "key": "B",
        "text": "183 cm³."
      },
      {
        "key": "C",
        "text": "30 cm³."
      },
      {
        "key": "D",
        "text": "396 cm³."
      }
    ],
    "correctKey": "C",
    "explanation": "F_A = P - F' = 2,13 - 1,83 = 0,3 N. V = F_A / d = 0,3 / 10000 = 3.10⁻⁵ m³ = 30 cm³."
  },
  {
    "id": "ip_ch2_b2_5_c27a",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "short",
    "numberLabel": "Câu 27a",
    "question": "Một vật được móc vào một lực kế. Khi để ở ngoài không khí, lực kế chỉ 5 N. Khi nhúng chìm hoàn toàn vật trong nước thì thấy lực kế chỉ 3,2 N. Mô tả và biểu diễn các lực tác dụng lên vật.",
    "acceptedAnswers": [
      "Ngoài không khí: P = 5 N và F₁ = 5 N; Trong nước: P = 5 N, F_A = 1,8 N, F₂ = 3,2 N"
    ],
    "displayAnswer": "Ngoài không khí: P = 5 N và F₁ = 5 N; Trong nước: P = 5 N, F_A = 1,8 N, F₂ = 3,2 N",
    "explanation": "Khi vật cân bằng ngoài không khí: P = F₁ = 5 N. Khi nhúng chìm hoàn toàn trong nước, ngoài trọng lực P hướng thẳng đứng xuống dưới và lực kéo lực kế F₂ = 3,2 N hướng thẳng đứng lên trên còn có lực đẩy Archimedes F_A = P - F₂ = 1,8 N hướng thẳng đứng lên trên."
  },
  {
    "id": "ip_ch2_b2_5_c27b",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "short",
    "numberLabel": "Câu 27b",
    "question": "Một vật được móc vào một lực kế. Khi để ở ngoài không khí, lực kế chỉ 5 N. Khi nhúng chìm hoàn toàn vật trong nước thì thấy lực kế chỉ 3,2 N. Tính lực đẩy Archimedes tác dụng lên vật (đơn vị N).",
    "acceptedAnswers": [
      "1,8",
      "1.8",
      "1,8 N",
      "1.8 N"
    ],
    "displayAnswer": "1,8",
    "explanation": "F_A = P - F = 5 - 3,2 = 1,8 N."
  },
  {
    "id": "ip_ch2_b2_5_c28",
    "testGroup": "ip-ch2",
    "part": "IP • Chương 2 • Bài 2.5. Lực cản. Lực nâng",
    "partShort": "Ch2 • Bài 2.5",
    "type": "short",
    "numberLabel": "Câu 28",
    "question": "Một vật có khối lượng 567 g làm bằng chất có khối lượng riêng 10,5 g/cm³ được nhúng hoàn toàn trong nước. Tìm lực đẩy Archimedes tác dụng lên vật, biết khối lượng riêng của nước là 997 kg/m³ (đơn vị N).",
    "acceptedAnswers": [
      "0,53838",
      "0.53838",
      "0,53838 N",
      "0.53838 N"
    ],
    "displayAnswer": "0,53838",
    "explanation": "Thể tích vật: V = m/D = 567 / 10,5 = 54 cm³ = 5,4.10⁻⁵ m³. Với g = 10 m/s² (theo đáp án sách tr. 84): F_A = ρgV = 997 × 10 × 5,4.10⁻⁵ = 0,53838 N."
  },
  {
    "id": "ip-de-1-mcq-1",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 01 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Phát biểu nào sau đây là đúng khi nói về phương, chiều của trọng lực:",
    "options": [
      {
        "key": "A",
        "text": "Trọng lực có phương nằm ngang và có chiều hướng về phía Trái Đất."
      },
      {
        "key": "B",
        "text": "Trọng lực có phương thẳng đứng và có chiều hướng ra xa Trái Đất."
      },
      {
        "key": "C",
        "text": "Trọng lực có phương thẳng đứng và có chiều hướng về phía Trái Đất."
      },
      {
        "key": "D",
        "text": "Trọng lực có phương nằm ngang và có chiều hướng ra xa Trái Đất."
      }
    ],
    "correctKey": "C",
    "explanation": "Trọng lực là lực hút của Trái Đất tác dụng lên vật, có phương thẳng đứng và chiều hướng về phía tâm Trái Đất."
  },
  {
    "id": "ip-de-1-mcq-2",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 01 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Vật chuyển động ném ngang từ độ cao H và vận tốc ban đầu v₀. Thời gian rơi đến khi chạm đất là",
    "options": [
      {
        "key": "A",
        "text": "t = √(H/2g)."
      },
      {
        "key": "B",
        "text": "t = √(H/g)."
      },
      {
        "key": "C",
        "text": "t = √(2Hg)."
      },
      {
        "key": "D",
        "text": "t = √(2H/g)"
      }
    ],
    "correctKey": "D",
    "explanation": "Chuyển động theo phương thẳng đứng là rơi tự do từ độ cao H: H = 1/2gt² ⇒ t = √(2H/g)."
  },
  {
    "id": "ip-de-1-mcq-3",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 01 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Lúc 8h một chất điểm bắt đầu chuyển động thẳng nhanh dần đều với gia tốc 1 m/s². lúc 8h5s vận tốc của chất điểm là",
    "options": [
      {
        "key": "A",
        "text": "v = 1 m/s."
      },
      {
        "key": "B",
        "text": "v = 5 m/s."
      },
      {
        "key": "C",
        "text": "v = 0 m/s."
      },
      {
        "key": "D",
        "text": "v = 8 m/s."
      }
    ],
    "correctKey": "B",
    "explanation": "Chất điểm bắt đầu chuyển động (v₀ = 0) trong khoảng thời gian t = 5 s: v = v₀ + at = 0 + 1 · 5 = 5 m/s."
  },
  {
    "id": "ip-de-1-mcq-4",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 01 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Một vật đang chuyển động bỗng nhiên các lực tác dụng lên nó mất đi thì",
    "options": [
      {
        "key": "A",
        "text": "Vật tiếp tục chuyển động theo hướng cũ với vận tốc ban đầu."
      },
      {
        "key": "B",
        "text": "Vật chuyển động chậm dần rồi dừng lại."
      },
      {
        "key": "C",
        "text": "Vật đổi hướng chuyển động."
      },
      {
        "key": "D",
        "text": "Vật dừng lại ngay."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật I Newton, nếu hợp lực bằng 0 thì vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều theo hướng cũ với vận tốc ban đầu."
  },
  {
    "id": "ip-de-1-mcq-5",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 01 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Cho đồ thị độ dịch chuyển – thời gian của một vật như hình. Chọn phát biểu đúng.",
    "options": [
      {
        "key": "A",
        "text": "Vật đang chuyển động thẳng đều theo chiều dương."
      },
      {
        "key": "B",
        "text": "Vật đang đứng yên."
      },
      {
        "key": "C",
        "text": "Vật đang chuyển động thẳng đều theo chiều âm."
      },
      {
        "key": "D",
        "text": "Vật chuyển động thẳng đều theo chiều dương rồi đổi chiều chuyển động ngược lại."
      }
    ],
    "correctKey": "C",
    "explanation": "Đồ thị d-t là đường thẳng có độ dốc âm (d giảm đều theo thời gian t), nên vật chuyển động thẳng đều theo chiều âm.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"259.6\" y1=\"183.0\" x2=\"259.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"259.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₁</text><line x1=\"47.0\" y1=\"54.8\" x2=\"53.0\" y2=\"54.8\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"58.3\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">d₀</text><polyline points=\"50.0,54.8 259.6,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"54.8\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"259.6\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de-1-mcq-6",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 01 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Gọi s là quãng đường vật đi được, d là độ dịch chuyển và t là khoảng thời gian vật chuyển động tương ứng. Biểu thức nào sau đây xác định giá trị vận tốc?",
    "options": [
      {
        "key": "A",
        "text": "s/t."
      },
      {
        "key": "B",
        "text": "dt."
      },
      {
        "key": "C",
        "text": "v/t."
      },
      {
        "key": "D",
        "text": "d/t."
      }
    ],
    "correctKey": "D",
    "explanation": "Vận tốc được xác định bằng thương số giữa độ dịch chuyển và khoảng thời gian thực hiện độ dịch chuyển đó: v = d/t."
  },
  {
    "id": "ip-de-1-mcq-7",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 01 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Công thức tính sai số tỷ đối là:",
    "options": [
      {
        "key": "A",
        "text": "δA = ΔA/Ā · 100%"
      },
      {
        "key": "B",
        "text": "δA = ΔA/A · 100%"
      },
      {
        "key": "C",
        "text": "δA = Ā/ΔA · 100%"
      },
      {
        "key": "D",
        "text": "δA = ΔA/Ā"
      }
    ],
    "correctKey": "A",
    "explanation": "Sai số tỉ đối của phép đo là tỉ số phần trăm giữa sai số tuyệt đối ΔA và giá trị trung bình Ā: δA = ΔA/Ā · 100%."
  },
  {
    "id": "ip-de-1-mcq-8",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 01 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Một vật có khối lượng 500g, trọng lượng của nó có giá trị gần đúng là",
    "options": [
      {
        "key": "A",
        "text": "5 N."
      },
      {
        "key": "B",
        "text": "5000 N."
      },
      {
        "key": "C",
        "text": "500 N."
      },
      {
        "key": "D",
        "text": "50 N."
      }
    ],
    "correctKey": "A",
    "explanation": "Đổi m = 500 g = 0,5 kg. Với g ≈ 10 m/s², trọng lượng P = mg = 0,5 · 10 = 5 N."
  },
  {
    "id": "ip-de-1-mcq-9",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 01 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Lực ma sát trượt của vật chuyển động trên mặt phẳng ngang tỉ lệ với:",
    "options": [
      {
        "key": "A",
        "text": "Diện tích mặt tiếp xúc."
      },
      {
        "key": "B",
        "text": "Tốc độ của vật."
      },
      {
        "key": "C",
        "text": "Lực ép vuông góc giữa các bề mặt."
      },
      {
        "key": "D",
        "text": "Thời gian chuyển động."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ lớn lực ma sát trượt F_mst = μ N, tỉ lệ thuận với áp lực (lực ép vuông góc) N giữa hai bề mặt tiếp xúc."
  },
  {
    "id": "ip-de-1-mcq-10",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 01 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Biển báo sau mang ý nghĩa là",
    "options": [
      {
        "key": "A",
        "text": "cẩn thận sét đánh."
      },
      {
        "key": "B",
        "text": "lưu ý cẩn thận."
      },
      {
        "key": "C",
        "text": "nơi nguy hiểm về điện."
      },
      {
        "key": "D",
        "text": "cảnh báo tia laser."
      }
    ],
    "correctKey": "C",
    "explanation": "Biển báo tam giác vàng có biểu tượng tia sét cảnh báo nơi nguy hiểm về điện (điện cao thế).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 240 165\" class=\"w-full max-w-[240px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"120,25.9388 59.49999999999999,121.1988 180.5,121.1988\" fill=\"#facc15\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"translate(120,87)\"><polygon points=\"-4,-28 12,-28 -2,-6 14,-6 -10,28 -2,2 -14,2\" fill=\"#0f172a\"/></g><text x=\"120\" y=\"137.1988\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">Cảnh báo nguy hiểm về điện</text></svg></div>"
  },
  {
    "id": "ip-de-1-mcq-11",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 01 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Chọn phương án đúng: Muốn cho một vật đứng yên thì",
    "options": [
      {
        "key": "A",
        "text": "các lực đặt vào vật phải đồng quy."
      },
      {
        "key": "B",
        "text": "hai lực đặt vào vật ngược chiều."
      },
      {
        "key": "C",
        "text": "hợp lực của các lực đặt vào vật bằng 0."
      },
      {
        "key": "D",
        "text": "hợp lực của các lực đặt vào vật không đổi."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định luật I Newton, điều kiện để vật đứng yên cân bằng là hợp lực tác dụng lên vật phải bằng 0."
  },
  {
    "id": "ip-de-1-mcq-12",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 01 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Đối với một vật chuyển động, đặc điểm nào sau đây chỉ là của độ dịch chuyển, không phải của quãng đường đi được?",
    "options": [
      {
        "key": "A",
        "text": "Có giá trị dương."
      },
      {
        "key": "B",
        "text": "Có thể có độ lớn bằng tốc độ nhân thời gian."
      },
      {
        "key": "C",
        "text": "Có đơn vị đo là mét."
      },
      {
        "key": "D",
        "text": "Có phương và chiều xác định."
      }
    ],
    "correctKey": "D",
    "explanation": "Độ dịch chuyển là đại lượng vectơ nên có phương và chiều xác định; quãng đường là đại lượng vô hướng."
  },
  {
    "id": "ip-de-1-tf-1",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN II. Đúng / Sai",
    "partShort": "IP Đề 01 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Một quyển sách đặt nằm yên trên bàn có các lực tác dụng lên như hình vẽ:",
    "items": [
      {
        "label": "a)",
        "statement": "Cặp lực P⃗ và N⃗ không phải là cặp lực – phản lực vì chúng cùng đặt vào một vật (quyển sách).",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Quyển sách nằm yên vì có 2 lực là N⃗ và Q⃗ cân bằng nhau nên triệt tiêu lẫn nhau.",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Lực hấp dẫn giữa cuốn sách và Trái Đất P⃗ và P'⃗ là hai lực cân bằng vì chúng cùng độ lớn và ngược chiều.",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Lực hấp dẫn giữa cuốn sách và Trái Đất P⃗ và P'⃗ là cặp lực – phản lực, lực ép Q⃗ và N⃗ giữa cuốn sách và mặt bàn là cặp lực – phản lực.",
        "answer": "Đ"
      }
    ],
    "explanation": "a) Đúng: P⃗ và N⃗ cùng tác dụng lên quyển sách nên là hai lực cân bằng, không phải cặp lực – phản lực.\nb) Sai: N⃗ tác dụng lên sách, Q⃗ tác dụng lên bàn (đặt vào hai vật khác nhau); sách nằm yên do P⃗ và N⃗ cân bằng.\nc) Sai: P⃗ và P'⃗ đặt vào hai vật khác nhau (sách và Trái Đất) nên là cặp lực – phản lực.\nd) Đúng: (P⃗, P'⃗) và (Q⃗, N⃗) đều là các cặp lực tương tác giữa hai vật theo định luật III Newton.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 230\" class=\"w-full max-w-[330px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"45\" y=\"96\" width=\"230\" height=\"12\" rx=\"2\" fill=\"#b45309\" stroke=\"#78350f\"/>\n    <rect x=\"65\" y=\"108\" width=\"12\" height=\"44\" fill=\"#92400e\"/>\n    <rect x=\"243\" y=\"108\" width=\"12\" height=\"44\" fill=\"#92400e\"/>\n    <rect x=\"115\" y=\"74\" width=\"90\" height=\"22\" rx=\"2\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <text x=\"160\" y=\"89\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\">Quyển sách</text>\n    <circle cx=\"160\" cy=\"212\" r=\"46\" fill=\"#93c5fd\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/>\n    <text x=\"160\" y=\"200\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1e3a8a\">Trái Đất</text>\n    <line x1=\"155.0\" y1=\"80.0\" x2=\"155.0\" y2=\"27.0\" stroke=\"#16a34a\" stroke-width=\"2.2\"/><polygon points=\"155.0,22.0 158.8,30.0 151.2,30.0\" fill=\"#16a34a\"/>\n    <text x=\"140\" y=\"34\" font-size=\"11\" font-weight=\"800\" fill=\"#16a34a\">N⃗</text>\n    <line x1=\"166.0\" y1=\"85.0\" x2=\"166.0\" y2=\"133.0\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><polygon points=\"166.0,138.0 162.2,130.0 169.8,130.0\" fill=\"#dc2626\"/>\n    <text x=\"174\" y=\"132\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\">P⃗</text>\n    <line x1=\"135.0\" y1=\"96.0\" x2=\"135.0\" y2=\"143.0\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><polygon points=\"135.0,148.0 131.2,140.0 138.8,140.0\" fill=\"#2563eb\"/>\n    <text x=\"118\" y=\"142\" font-size=\"11\" font-weight=\"800\" fill=\"#2563eb\">Q⃗</text>\n    <line x1=\"160.0\" y1=\"212.0\" x2=\"160.0\" y2=\"171.0\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><polygon points=\"160.0,166.0 163.8,174.0 156.2,174.0\" fill=\"#dc2626\"/>\n    <text x=\"170\" y=\"182\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\">P⃗'</text>\n  </svg></div>"
  },
  {
    "id": "ip-de-1-tf-2",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN II. Đúng / Sai",
    "partShort": "IP Đề 01 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Các phát biểu sau đúng hay sai?",
    "items": [
      {
        "label": "a)",
        "statement": "Gia tốc rơi tự do không phụ thuộc vào vĩ độ địa lí và độ cao",
        "answer": "S"
      },
      {
        "label": "b)",
        "statement": "Rơi tự do có phương rơi thẳng đứng, chiều rơi từ trên xuống dưới",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Sự rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Ở cùng một nơi trên Trái Đất, mọi vật rơi tự do với gia tốc khác nhau",
        "answer": "S"
      }
    ],
    "explanation": "a) Sai: g phụ thuộc vào vĩ độ địa lí và độ cao so với mặt đất.\nb) Đúng: Rơi tự do luôn có phương thẳng đứng, chiều từ trên xuống dưới.\nc) Đúng: Theo định nghĩa, rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực.\nd) Sai: Ở cùng một nơi trên Trái Đất, mọi vật rơi tự do với cùng một gia tốc g."
  },
  {
    "id": "ip-de-1-short-1",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN III. Trả lời ngắn",
    "partShort": "IP Đề 01 • TLN",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Một quả bóng đang nằm yên trên mặt đất thì bị một cầu thủ đá bằng một lực 20N và bóng thu được gia tốc 25 m/s². Bỏ qua mọi ma sát. Khối lượng của bóng là bao nhiêu kg?",
    "acceptedAnswers": [
      "0,8",
      "0.8"
    ],
    "displayAnswer": "0,8",
    "explanation": "Áp dụng định luật II Newton: m = F/a = 20/25 = 0,8 kg."
  },
  {
    "id": "ip-de-1-short-2",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN III. Trả lời ngắn",
    "partShort": "IP Đề 01 • TLN",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Bạn An đi học từ nhà đến trường theo lộ trình ABC (Hình vẽ). Biết bạn A đi đoạn đường AB = 1200 m hết 6 phút, đoạn đường BC = 900 m hết 4 phút. Vận tốc của bạn An khi đi từ nhà đến trường là bao nhiêu m/s?",
    "acceptedAnswers": [
      "2,5",
      "2.5"
    ],
    "displayAnswer": "2,5",
    "explanation": "Độ lớn độ dịch chuyển: d = AC = √(AB² + BC²) = √(1200² + 900²) = 1500 m. Tổng thời gian: t = (6 + 4)· 60 = 600 s. Vận tốc: v = d/t = 1500/600 = 2,5 m/s.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 310 182\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"56\" y1=\"145\" x2=\"235\" y2=\"145\" stroke=\"#2563eb\" stroke-width=\"3\"/>\n    <line x1=\"235\" y1=\"145\" x2=\"235\" y2=\"38\" stroke=\"#2563eb\" stroke-width=\"3\"/>\n    <polyline points=\"222,145 222,132 235,132\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <circle cx=\"56\" cy=\"145\" r=\"5\" fill=\"#dc2626\"/>\n    <circle cx=\"235\" cy=\"145\" r=\"5\" fill=\"#dc2626\"/>\n    <circle cx=\"235\" cy=\"38\" r=\"5\" fill=\"#dc2626\"/>\n    <text x=\"44\" y=\"166\" font-size=\"11\" font-weight=\"800\">A (Nhà)</text>\n    <text x=\"235\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">B</text>\n    <text x=\"235\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">C (Trường)</text>\n    <text x=\"145\" y=\"136\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#1d4ed8\">1200 m</text>\n    <text x=\"245\" y=\"95\" font-size=\"10.5\" font-weight=\"700\" fill=\"#1d4ed8\">900 m</text>\n  </svg></div>"
  },
  {
    "id": "ip-de-1-short-3",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN III. Trả lời ngắn",
    "partShort": "IP Đề 01 • TLN",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Một bóng đèn có khối lượng 500g được treo thẳng đứng vào trần nhà bằng một sợi dây và đang ở trạng thái cân bằng. Hỏi độ lớn của lực căng là bao nhiêu N? (Lấy g = 9,8 m/s²)",
    "acceptedAnswers": [
      "4,9",
      "4.9"
    ],
    "displayAnswer": "4,9",
    "explanation": "Đổi m = 500 g = 0,5 kg. Khi bóng đèn cân bằng: T = P = mg = 0,5 · 9,8 = 4,9 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 170\" class=\"w-full max-w-[270px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"80\" y1=\"22\" x2=\"200\" y2=\"22\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"86\" y1=\"22\" x2=\"80\" y2=\"14\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"22\" x2=\"90\" y2=\"14\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"22\" x2=\"100\" y2=\"14\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"22\" x2=\"110\" y2=\"14\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"22\" x2=\"120\" y2=\"14\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"22\" x2=\"130\" y2=\"14\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"22\" x2=\"140\" y2=\"14\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"22\" x2=\"150\" y2=\"14\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"22\" x2=\"160\" y2=\"14\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"22\" x2=\"170\" y2=\"14\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"22\" x2=\"180\" y2=\"14\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"140\" y1=\"22\" x2=\"140\" y2=\"85\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <rect x=\"133\" y=\"85\" width=\"14\" height=\"12\" fill=\"#94a3b8\" stroke=\"#0f172a\"/>\n    <circle cx=\"140\" cy=\"116\" r=\"20\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/>\n    <text x=\"140\" y=\"156\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\">Bóng đèn P = 4,9 N</text>\n  </svg></div>"
  },
  {
    "id": "ip-de-1-short-4",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN III. Trả lời ngắn",
    "partShort": "IP Đề 01 • TLN",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Một xe ô tô có khối lượng 500kg đang chuyển động trên đường nằm ngang, hệ số ma sát của xe ô tô với mặt đường là 0,1. Lấy g = 10 m/s². Độ lớn lực ma sát là bao nhiêu N?",
    "acceptedAnswers": [
      "500"
    ],
    "displayAnswer": "500",
    "explanation": "Áp lực lên mặt đường ngang N = P = mg = 500 · 10 = 5000 N. Lực ma sát F_ms = μ N = 0,1 · 5000 = 500 N."
  },
  {
    "id": "ip-de-1-tl-1a",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 01 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1a",
    "question": "Một ô tô tải đang chạy trên đường thẳng với tốc độ 5 m/s thì tăng tốc chuyển động nhanh dần đều. Sau 10 s, ô tô đạt được tốc độ 10 m/s.\na) Tính gia tốc của ô tô.",
    "acceptedAnswers": [
      "0,5 m/s²",
      "0,5",
      "0.5"
    ],
    "displayAnswer": "0,5 m/s²",
    "explanation": "Gia tốc của ô tô: a = (v - v₀)/t = (10 - 5)/10 = 0,5 m/s²."
  },
  {
    "id": "ip-de-1-tl-1b",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 01 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1b",
    "question": "Một ô tô tải đang chạy trên đường thẳng với tốc độ 5 m/s thì tăng tốc chuyển động nhanh dần đều. Sau 10 s, ô tô đạt được tốc độ 10 m/s.\nb) Tính quãng đường ô tô đi được sau 20 giây kể từ lúc bắt đầu tăng tốc.",
    "acceptedAnswers": [
      "200 m",
      "200"
    ],
    "displayAnswer": "200 m",
    "explanation": "Quãng đường ô tô đi được sau 20 s kể từ lúc tăng tốc: s = v₀ t + 1/2at² = 5 · 20 + 1/2 · 0,5 · 20² = 200 m."
  },
  {
    "id": "ip-de-1-tl-2a",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 01 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2a",
    "question": "Một vật có khối lượng 15 kg được kéo trượt trên mặt phẳng nằm ngang bằng lực kéo 45 N theo phương ngang kể từ trạng thái nghỉ. Hệ số ma sát trượt giữa vật và mặt phẳng ngang là μ = 0,05. Lấy g = 10 m/s².\na) Tính độ lớn của lực ma sát trượt tác dụng lên vật.",
    "acceptedAnswers": [
      "7,5 N",
      "7,5",
      "7.5"
    ],
    "displayAnswer": "7,5 N",
    "explanation": "Độ lớn lực ma sát trượt: F_mst = μ mg = 0,05 · 15 · 10 = 7,5 N."
  },
  {
    "id": "ip-de-1-tl-2b",
    "testGroup": "ip-de-1",
    "part": "Đề 01 IPclass • THPT Duy Tân (Quảng Ngãi) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 01 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2b",
    "question": "Một vật có khối lượng 15 kg được kéo trượt trên mặt phẳng nằm ngang bằng lực kéo 45 N theo phương ngang kể từ trạng thái nghỉ. Hệ số ma sát trượt giữa vật và mặt phẳng ngang là μ = 0,05. Lấy g = 10 m/s².\nb) Tính tốc độ của vật sau 10 giây kể từ lúc bắt đầu chuyển động.",
    "acceptedAnswers": [
      "25 m/s",
      "25"
    ],
    "displayAnswer": "25 m/s",
    "explanation": "Chiếu định luật II Newton theo phương chuyển động: F - F_mst = ma ⇒ a = (45 - 7,5)/15 = 2,5 m/s². Tốc độ của vật sau 10 s: v = v₀ + at = 0 + 2,5 · 10 = 25 m/s."
  },
  {
    "id": "ip-de-2-mcq-1",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Vật có mức quán tính lớn nhất là",
    "options": [
      {
        "key": "A",
        "text": "ô tô khối lượng 1,5 tấn."
      },
      {
        "key": "B",
        "text": "xe đạp khối lượng 10 kg."
      },
      {
        "key": "C",
        "text": "con chim khối lượng 380 g."
      },
      {
        "key": "D",
        "text": "con thỏ khối lượng 2,1 kg."
      }
    ],
    "correctKey": "A",
    "explanation": "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật. Ô tô có khối lượng 1,5 tấn (1500 kg) lớn nhất nên có mức quán tính lớn nhất."
  },
  {
    "id": "ip-de-2-mcq-2",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Công thức liên hệ giữa độ dịch chuyển và vận tốc trong chuyển động thẳng biến đổi đều là",
    "options": [
      {
        "key": "A",
        "text": "v² - v₀² = 2ad."
      },
      {
        "key": "B",
        "text": "v² + v₀² = 2ad."
      },
      {
        "key": "C",
        "text": "v₀² · v² = 2ad."
      },
      {
        "key": "D",
        "text": "v₀² - v² = 2ad."
      }
    ],
    "correctKey": "A",
    "explanation": "Công thức độc lập thời gian trong chuyển động thẳng biến đổi đều: v² - v₀² = 2ad."
  },
  {
    "id": "ip-de-2-mcq-3",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Tốc độ trung bình được tính bằng",
    "options": [
      {
        "key": "A",
        "text": "thương số giữa độ dịch chuyển của vật và thời gian để vật thực hiện độ dịch chuyển đó."
      },
      {
        "key": "B",
        "text": "độ dịch chuyển nhân với khoảng thời gian dịch chuyển."
      },
      {
        "key": "C",
        "text": "quãng đường đã đi nhân với khoảng thời gian đi hết quãng đường đó."
      },
      {
        "key": "D",
        "text": "thương số giữa quãng đường đi được và thời gian để vật thực hiện quãng đường đó."
      }
    ],
    "correctKey": "D",
    "explanation": "Tốc độ trung bình v_tb = s/t là thương số giữa quãng đường đi được và thời gian đi hết quãng đường đó."
  },
  {
    "id": "ip-de-2-mcq-4",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Hình bên là bảng cảnh báo",
    "options": [
      {
        "key": "A",
        "text": "khu vực có tia phóng xạ."
      },
      {
        "key": "B",
        "text": "hóa chất độc hại."
      },
      {
        "key": "C",
        "text": "hạn chế gió thổi vào thí nghiệm."
      },
      {
        "key": "D",
        "text": "nhiệt độ cao."
      }
    ],
    "correctKey": "D",
    "explanation": "Biển báo hình tam giác có ba đường lượn sóng thẳng đứng là ký hiệu cảnh báo nhiệt độ cao.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 240 165\" class=\"w-full max-w-[240px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><polygon points=\"120,25.9388 59.49999999999999,121.1988 180.5,121.1988\" fill=\"#facc15\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"translate(120,87)\"><path d=\"M -18,20 C -22,6 -14,-6 -18,-18 M 0,20 C -4,6 4,-6 0,-18 M 18,20 C 14,6 22,-6 18,-18\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><line x1=\"-28\" y1=\"26\" x2=\"28\" y2=\"26\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><text x=\"120\" y=\"137.1988\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">Cảnh báo bề mặt nóng</text></svg></div>"
  },
  {
    "id": "ip-de-2-mcq-5",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Ca nô đi thẳng xuôi dòng nước, so với nước có vận tốc 6,5 m/s. Vận tốc của dòng nước so với bờ là 1,5 m/s. Vận tốc của ca nô so với bờ là",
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
        "text": "8 m/s."
      },
      {
        "key": "D",
        "text": "4 m/s."
      }
    ],
    "correctKey": "C",
    "explanation": "Khi ca nô đi xuôi dòng, vận tốc so với bờ: v = v_cn + v_nb = 6,5 + 1,5 = 8 m/s."
  },
  {
    "id": "ip-de-2-mcq-6",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Sai số của một phép đo gồm",
    "options": [
      {
        "key": "A",
        "text": "sai số ngẫu nhiên."
      },
      {
        "key": "B",
        "text": "sai số ngẫu nhiên và sai số gián tiếp."
      },
      {
        "key": "C",
        "text": "sai số ngẫu nhiên và sai số hệ thống."
      },
      {
        "key": "D",
        "text": "sai số ngẫu nhiên và sai số trực tiếp."
      }
    ],
    "correctKey": "C",
    "explanation": "Sai số của một phép đo gồm sai số hệ thống (do dụng cụ, người đo) và sai số ngẫu nhiên."
  },
  {
    "id": "ip-de-2-mcq-7",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Đơn vị đo của gia tốc là",
    "options": [
      {
        "key": "A",
        "text": "m/s²."
      },
      {
        "key": "B",
        "text": "s²/m."
      },
      {
        "key": "C",
        "text": "s/m."
      },
      {
        "key": "D",
        "text": "m/s."
      }
    ],
    "correctKey": "A",
    "explanation": "Gia tốc a = Δv/Δt có đơn vị trong hệ SI là m/s²."
  },
  {
    "id": "ip-de-2-mcq-8",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Một đoàn tàu bắt đầu rời ga chuyển động thẳng nhanh dần đều với gia tốc 2 m/s². Sau 5 s kể từ khi rời ga, đoàn tàu đạt được vận tốc là",
    "options": [
      {
        "key": "A",
        "text": "2,5 m/s."
      },
      {
        "key": "B",
        "text": "25 m/s."
      },
      {
        "key": "C",
        "text": "10 m/s."
      },
      {
        "key": "D",
        "text": "5 m/s."
      }
    ],
    "correctKey": "C",
    "explanation": "Đoàn tàu bắt đầu rời ga (v₀ = 0): v = v₀ + at = 0 + 2 · 5 = 10 m/s."
  },
  {
    "id": "ip-de-2-mcq-9",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Hiện tượng nào sau đây được giải thích không dựa trên định luật III Newton?",
    "options": [
      {
        "key": "A",
        "text": "Người bật lên khi chơi trò đệm nhún."
      },
      {
        "key": "B",
        "text": "Xe đột ngột rẽ trái, người nghiêng sang phải."
      },
      {
        "key": "C",
        "text": "Quả bóng bật ra khi đập vào tường."
      },
      {
        "key": "D",
        "text": "Tay thấy đau khi đánh mạnh xuống bàn."
      }
    ],
    "correctKey": "B",
    "explanation": "Xe đột ngột rẽ trái làm người nghiêng sang phải được giải thích theo quán tính (định luật I Newton), không phải định luật III Newton."
  },
  {
    "id": "ip-de-2-mcq-10",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Vật nào sau đây chuyển động theo quán tính?",
    "options": [
      {
        "key": "A",
        "text": "Vật chuyển động rơi tự do."
      },
      {
        "key": "B",
        "text": "Vật chuyển động trên quỹ đạo thẳng."
      },
      {
        "key": "C",
        "text": "Vật chuyển động thẳng đều."
      },
      {
        "key": "D",
        "text": "Vật chuyển động thẳng biến đổi đều."
      }
    ],
    "correctKey": "C",
    "explanation": "Chuyển động thẳng đều là chuyển động giữ nguyên vận tốc và hướng khi hợp lực bằng 0 (chuyển động theo quán tính)."
  },
  {
    "id": "ip-de-2-mcq-11",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Quỹ đạo của chuyển động ném ngang có dạng là",
    "options": [
      {
        "key": "A",
        "text": "một nhánh parabol."
      },
      {
        "key": "B",
        "text": "một đường tròn."
      },
      {
        "key": "C",
        "text": "đường thẳng."
      },
      {
        "key": "D",
        "text": "đường gấp khúc."
      }
    ],
    "correctKey": "A",
    "explanation": "Phương trình quỹ đạo chuyển động ném ngang là y = g/2v₀²x² (x ≥ 0), có dạng một nhánh parabol."
  },
  {
    "id": "ip-de-2-mcq-12",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Đồ thị sau biểu diễn độ dịch chuyển của vật theo thời gian. Vật chuyển động thẳng đều trong khoảng thời gian",
    "options": [
      {
        "key": "A",
        "text": "từ 0 đến t₃."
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
        "text": "từ 0 đến t₁ và từ t₂ đến t₃."
      }
    ],
    "correctKey": "D",
    "explanation": "Trong khoảng (0, t₁) và (t₂, t₃), đồ thị d-t là các đoạn thẳng xiên (độ dịch chuyển thay đổi đều theo thời gian), nên vật chuyển động thẳng đều; từ t₁ đến t₂ vật đứng yên.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"128.6\" y1=\"183.0\" x2=\"128.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"128.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₁</text><line x1=\"207.2\" y1=\"183.0\" x2=\"207.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"207.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₂</text><line x1=\"285.8\" y1=\"183.0\" x2=\"285.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"285.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">t₃</text><line x1=\"47.0\" y1=\"71.2\" x2=\"53.0\" y2=\"71.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"74.7\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">d</text><line x1=\"128.6\" y1=\"71.2\" x2=\"128.6\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"128.6\" y1=\"71.2\" x2=\"50.0\" y2=\"71.2\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"207.2\" y1=\"71.2\" x2=\"207.2\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"207.2\" y1=\"71.2\" x2=\"50.0\" y2=\"71.2\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 128.6,71.2 207.2,71.2 285.8,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"128.6\" cy=\"71.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"207.2\" cy=\"71.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"285.8\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de-2-mcq-13",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Một con thỏ đang chạy với vận tốc 20 m/s thì chuyển động chậm dần khi tới gần một con suối. Trong 7 giây, vận tốc của nó giảm còn 6 m/s. Giá trị gia tốc của con thỏ là",
    "options": [
      {
        "key": "A",
        "text": "2,6 m/s²."
      },
      {
        "key": "B",
        "text": "-3,7 m/s²."
      },
      {
        "key": "C",
        "text": "-2,0 m/s²."
      },
      {
        "key": "D",
        "text": "6 m/s²."
      }
    ],
    "correctKey": "C",
    "explanation": "Gia tốc của con thỏ: a = (v - v₀)/t = (6 - 20)/7 = -2,0 m/s²."
  },
  {
    "id": "ip-de-2-mcq-14",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Lần lượt tác dụng các lực có độ lớn lần lượt F₁ và F₂ lên một vật khối lượng m, vật thu được gia tốc có độ lớn lần lượt là a₁ và a₂. Biết 3.F₁ = 8.F₂. Bỏ qua mọi ma sát. Tỉ số a₁/a₂ là",
    "options": [
      {
        "key": "A",
        "text": "8."
      },
      {
        "key": "B",
        "text": "3."
      },
      {
        "key": "C",
        "text": "3/8."
      },
      {
        "key": "D",
        "text": "8/3."
      }
    ],
    "correctKey": "D",
    "explanation": "Theo định luật II Newton, cùng một vật khối lượng m thì a₁/a₂ = F₁/F₂ = 8/3."
  },
  {
    "id": "ip-de-2-mcq-15",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Một vật có khối lượng m, được ném ngang với vận tốc ban đầu v₀ ở độ cao h. Bỏ qua sức cản của không khí. Tầm bay xa của vật phụ thuộc vào",
    "options": [
      {
        "key": "A",
        "text": "m, v₀ và h."
      },
      {
        "key": "B",
        "text": "m và v₀."
      },
      {
        "key": "C",
        "text": "v₀ và h."
      },
      {
        "key": "D",
        "text": "m và h."
      }
    ],
    "correctKey": "C",
    "explanation": "Tầm bay xa của vật ném ngang là L = v₀√(2h/g), chỉ phụ thuộc vào v₀ và h (không phụ thuộc khối lượng m)."
  },
  {
    "id": "ip-de-2-mcq-16",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 02 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Độ dịch chuyển và quãng đường đi được của vật có độ lớn bằng nhau khi vật",
    "options": [
      {
        "key": "A",
        "text": "chuyển động tròn."
      },
      {
        "key": "B",
        "text": "chuyển động thẳng và không đổi chiều."
      },
      {
        "key": "C",
        "text": "chuyển động thẳng và chỉ đổi chiều 1 lần."
      },
      {
        "key": "D",
        "text": "chuyển động thẳng và chỉ đổi chiều 2 lần."
      }
    ],
    "correctKey": "B",
    "explanation": "Khi vật chuyển động thẳng và không đổi chiều thì độ lớn độ dịch chuyển bằng đúng quãng đường đi được."
  },
  {
    "id": "ip-de-2-tf-1",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN II. Đúng / Sai",
    "partShort": "IP Đề 02 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Một vật chuyển động theo đường thẳng và có vận tốc theo thời gian được biểu diễn bởi đồ thị (v - t) như hình vẽ:",
    "items": [
      {
        "label": "a)",
        "statement": "Sau 10 s kể từ khi biến đổi vận tốc, độ dịch chuyển của vật là 25 m.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Đại lượng đặc trưng cho sự biến đổi nhanh hay chậm của vận tốc được gọi là gia tốc.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Tại thời điểm t = 5 s, tốc độ tức thời của vật là 2,5 cm/s.",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Vật chuyển động thẳng chậm dần đều ngược chiều dương với gia tốc -0,5 cm/s².",
        "answer": "S"
      }
    ],
    "explanation": "a) Đúng: Độ dịch chuyển bằng diện tích tam giác dưới đồ thị: d = 1/2 · 5 · 10 = 25 m.\nb) Đúng: Theo định nghĩa gia tốc.\nc) Sai: Tại t = 5 s, vận tốc của vật là 2,5 m/s (không phải cm/s).\nd) Sai: v > 0 nên vật chuyển động theo chiều dương, với gia tốc a = (0 - 5)/10 = -0,5 m/s² (không phải cm/s²).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"73.8\" y1=\"22\" x2=\"73.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"97.6\" y1=\"22\" x2=\"97.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"121.5\" y1=\"22\" x2=\"121.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"145.3\" y1=\"22\" x2=\"145.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"169.1\" y1=\"22\" x2=\"169.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"192.9\" y1=\"22\" x2=\"192.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"216.7\" y1=\"22\" x2=\"216.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"240.5\" y1=\"22\" x2=\"240.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"264.4\" y1=\"22\" x2=\"264.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"288.2\" y1=\"22\" x2=\"288.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"158.7\" x2=\"312\" y2=\"158.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"131.3\" x2=\"312\" y2=\"131.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"104.0\" x2=\"312\" y2=\"104.0\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"76.7\" x2=\"312\" y2=\"76.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"49.3\" x2=\"312\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"73.8\" y1=\"183.0\" x2=\"73.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"97.6\" y1=\"183.0\" x2=\"97.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"121.5\" y1=\"183.0\" x2=\"121.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"145.3\" y1=\"183.0\" x2=\"145.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"169.1\" y1=\"183.0\" x2=\"169.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"169.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">5</text><line x1=\"192.9\" y1=\"183.0\" x2=\"192.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"216.7\" y1=\"183.0\" x2=\"216.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"240.5\" y1=\"183.0\" x2=\"240.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"264.4\" y1=\"183.0\" x2=\"264.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"288.2\" y1=\"183.0\" x2=\"288.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"288.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"47.0\" y1=\"158.7\" x2=\"53.0\" y2=\"158.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"47.0\" y1=\"131.3\" x2=\"53.0\" y2=\"131.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"47.0\" y1=\"104.0\" x2=\"53.0\" y2=\"104.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"47.0\" y1=\"76.7\" x2=\"53.0\" y2=\"76.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><line x1=\"47.0\" y1=\"49.3\" x2=\"53.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">5</text><polyline points=\"50.0,49.3 288.2,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"288.2\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de-2-tf-2",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN II. Đúng / Sai",
    "partShort": "IP Đề 02 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Bạn Nga dùng tay đẩy thùng hàng trên mặt sàn nằm ngang với lực có độ lớn 85 N thì thùng hàng vẫn đứng yên.",
    "items": [
      {
        "label": "a)",
        "statement": "Trọng lực tác dụng lên thùng hàng là lực hấp dẫn giữa Trái Đất và thùng hàng.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Khi thùng hàng chuyển động, lực ma sát trượt xuất hiện ở mặt tiếp xúc của thùng hàng và mặt sàn, có chiều cùng chiều với chuyển động của vật.",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Thùng hàng vẫn đứng yên vì có lực ma sát nghỉ xuất hiện lớn hơn lực đẩy của bạn Nga (F_msn > 85 N).",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Trọng lượng của vật được tính bằng tích khối lượng của vật với gia tốc rơi tự do.",
        "answer": "Đ"
      }
    ],
    "explanation": "a) Đúng: Trọng lực là lực hấp dẫn của Trái Đất tác dụng lên vật.\nb) Sai: Lực ma sát trượt luôn ngược chiều chuyển động của vật so với mặt tiếp xúc.\nc) Sai: Thùng hàng đứng yên cân bằng nên lực ma sát nghỉ có độ lớn bằng lực đẩy: F_msn = 85 N.\nd) Đúng: Công thức trọng lượng P = mg.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 175\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"30\" y1=\"152\" x2=\"290\" y2=\"152\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"36\" y1=\"152\" x2=\"30\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"46\" y1=\"152\" x2=\"40\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"152\" x2=\"50\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"66\" y1=\"152\" x2=\"60\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"152\" x2=\"70\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"152\" x2=\"80\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"152\" x2=\"90\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"152\" x2=\"100\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"152\" x2=\"110\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"152\" x2=\"120\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"152\" x2=\"130\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"152\" x2=\"140\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"152\" x2=\"150\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"152\" x2=\"160\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"152\" x2=\"170\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"152\" x2=\"180\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"152\" x2=\"190\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"152\" x2=\"200\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"152\" x2=\"210\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"226\" y1=\"152\" x2=\"220\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"152\" x2=\"230\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"246\" y1=\"152\" x2=\"240\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"256\" y1=\"152\" x2=\"250\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"266\" y1=\"152\" x2=\"260\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"276\" y1=\"152\" x2=\"270\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <rect x=\"165\" y=\"92\" width=\"76\" height=\"60\" rx=\"4\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"2\"/>\n    <text x=\"203\" y=\"126\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#fff\">45 kg</text>\n    <circle cx=\"96\" cy=\"70\" r=\"13\" fill=\"#fde68a\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"96\" y1=\"83\" x2=\"112\" y2=\"118\" stroke=\"#2563eb\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n    <line x1=\"104\" y1=\"94\" x2=\"165\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n    <line x1=\"112\" y1=\"118\" x2=\"90\" y2=\"152\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <line x1=\"112\" y1=\"118\" x2=\"128\" y2=\"152\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <line x1=\"165.0\" y1=\"108.0\" x2=\"220.0\" y2=\"108.0\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><polygon points=\"225.0,108.0 217.0,111.8 217.0,104.2\" fill=\"#dc2626\"/>\n    <text x=\"195\" y=\"84\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\">F⃗ = 85 N</text>\n  </svg></div>"
  },
  {
    "id": "ip-de-2-tf-3",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN II. Đúng / Sai",
    "partShort": "IP Đề 02 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 3",
    "lead": "Một lực có độ lớn không đổi F = 5 N tác dụng vào một vật có khối lượng m = 2,5 kg đang đứng yên trên mặt sàn nằm ngang thì vật bắt đầu dịch chuyển. Biết lực ma sát có tác dụng không đáng kể, có thể bỏ qua.",
    "items": [
      {
        "label": "a)",
        "statement": "Khi thay đổi độ lớn hay chiều của lực F⃗ tác dụng vào vật thì vector gia tốc của vật cũng thay đổi.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Nếu tăng độ lớn của lực tác dụng lên 4 lần và tăng khối lượng của vật lên 2 lần thì gia tốc của vật có độ lớn giảm đi 2 lần.",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Độ dịch chuyển của vật sau 2 s kể từ khi lực F tác dụng là 4,5 cm.",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Theo định luật II Newton, độ lớn của gia tốc tỉ lệ nghịch với độ lớn của lực tác dụng và tỉ lệ thuận với khối lượng của vật.",
        "answer": "S"
      }
    ],
    "explanation": "a) Đúng: Theo a⃗ = F⃗/m, gia tốc cùng hướng và tỉ lệ với F⃗.\nb) Sai: a' = 4F/2m = 2a, tức gia tốc tăng lên 2 lần.\nc) Sai: a = 5/2,5 = 2 m/s² ⇒ d = 1/2at² = 1/2· 2· 2² = 4 m.\nd) Sai: Gia tốc tỉ lệ thuận với độ lớn lực và tỉ lệ nghịch với khối lượng."
  },
  {
    "id": "ip-de-2-tl-1a",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 02 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1a",
    "question": "Một máy bay đang bay ở độ cao 5000 m với tốc độ 139 m/s theo phương ngang thì thả rơi một vật. Bỏ qua lực cản của không khí và lấy g = 10 m/s².\na) Sau bao lâu kể từ khi thả rơi vật thì vật chạm đất?",
    "acceptedAnswers": [
      "10√10 s ≈ 31,6 s"
    ],
    "displayAnswer": "10√10 s ≈ 31,6 s",
    "explanation": "Thời gian rơi của vật: t = √(2h/g) = √((2 · 5000)/10) = 10√(10) s ≈ 31,6 s."
  },
  {
    "id": "ip-de-2-tl-1b",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 02 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1b",
    "question": "Một máy bay đang bay ở độ cao 5000 m với tốc độ 139 m/s theo phương ngang thì thả rơi một vật. Bỏ qua lực cản của không khí và lấy g = 10 m/s².\nb) Người lái máy bay phải thả vật cách mục tiêu bao xa theo phương ngang để vật rơi đúng mục tiêu?",
    "acceptedAnswers": [
      "4395,57 m",
      "4395,57",
      "4395.57"
    ],
    "displayAnswer": "4395,57 m",
    "explanation": "Khoảng cách theo phương ngang: L = v₀ · √(2h/g) = 139 · 10√(10) ≈ 4395,57 m."
  },
  {
    "id": "ip-de-2-tl-2",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 02 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2",
    "question": "Một chiếc xe bán tải có khối lượng 2,5 tấn đang chuyển động với tốc độ v₀ thì thấy phía trước có một người phụ nữ băng qua đường. Xe ô tô hãm phanh và chuyển động chậm dần đều tạo ra một vết trầy dài 19 m trên mặt đường thì dừng lại. Thời gian kể từ khi bóp phanh cho đến khi xe dừng hẳn là 2 s. Tính độ lớn của hợp lực tác dụng lên xe?",
    "acceptedAnswers": [
      "23750 N",
      "23750"
    ],
    "displayAnswer": "23750 N",
    "explanation": "Đổi m = 2,5 tấn = 2500 kg. Ta có d = v₀ t + 1/2at² ⇔ 2v₀ + 2a = 19 và v = v₀ + at ⇔ v₀ + 2a = 0. Giải hệ suy ra a = -9,5 m/s². Độ lớn hợp lực tác dụng lên xe: F_hl = m|a| = 2500 · 9,5 = 23750 N."
  },
  {
    "id": "ip-de-2-tl-3a",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 02 • TL",
    "type": "short",
    "numberLabel": "TL Câu 3a",
    "question": "Một vật A có khối lượng m = 1,5 kg được gắn vào một đầu của một sợi dây. Đầu còn lại của sợi dây buộc vào nơi cố định như hình vẽ. Lấy g = 10 m/s². Biết rằng vật nằm yên cân bằng.\na) Trọng lực tác dụng lên vật có điểm đặt tại đâu và có độ lớn bao nhiêu?",
    "acceptedAnswers": [
      "Tại trọng tâm của vật; 15 N"
    ],
    "displayAnswer": "Tại trọng tâm của vật; 15 N",
    "explanation": "Trọng lực tác dụng lên vật có điểm đặt tại trọng tâm của vật và độ lớn P = mg = 1,5 · 10 = 15 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 170\" class=\"w-full max-w-[260px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"60\" y1=\"26\" x2=\"220\" y2=\"26\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"66\" y1=\"26\" x2=\"60\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"26\" x2=\"70\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"26\" x2=\"80\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"26\" x2=\"90\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"26\" x2=\"100\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"26\" x2=\"110\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"26\" x2=\"120\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"26\" x2=\"130\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"26\" x2=\"140\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"26\" x2=\"150\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"26\" x2=\"160\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"26\" x2=\"170\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"26\" x2=\"180\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"26\" x2=\"190\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"26\" x2=\"200\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"140\" y1=\"26\" x2=\"140\" y2=\"112\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"140\" cy=\"130\" r=\"18\" fill=\"#64748b\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <text x=\"140\" y=\"134\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#fff\">1,5 kg</text>\n  </svg></div>"
  },
  {
    "id": "ip-de-2-tl-3b",
    "testGroup": "ip-de-2",
    "part": "Đề 02 IPclass • THPT Lương Thế Vinh (TP HCM) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 02 • TL",
    "type": "short",
    "numberLabel": "TL Câu 3b",
    "question": "Một vật A có khối lượng m = 1,5 kg được gắn vào một đầu của một sợi dây. Đầu còn lại của sợi dây buộc vào nơi cố định như hình vẽ. Lấy g = 10 m/s². Biết rằng vật nằm yên cân bằng.\nb) Tính độ lớn lực căng của sợi dây tác dụng lên vật.",
    "acceptedAnswers": [
      "15 N",
      "15"
    ],
    "displayAnswer": "15 N",
    "explanation": "Vật nằm yên cân bằng nên P⃗ và T⃗ là hai lực cân bằng, suy ra T = P = 15 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 170\" class=\"w-full max-w-[260px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"60\" y1=\"26\" x2=\"220\" y2=\"26\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"66\" y1=\"26\" x2=\"60\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"26\" x2=\"70\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"26\" x2=\"80\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"26\" x2=\"90\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"26\" x2=\"100\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"26\" x2=\"110\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"26\" x2=\"120\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"26\" x2=\"130\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"26\" x2=\"140\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"26\" x2=\"150\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"26\" x2=\"160\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"26\" x2=\"170\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"26\" x2=\"180\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"26\" x2=\"190\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"26\" x2=\"200\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"140\" y1=\"26\" x2=\"140\" y2=\"112\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"140\" cy=\"130\" r=\"18\" fill=\"#64748b\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <text x=\"140\" y=\"134\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#fff\">1,5 kg</text>\n  </svg></div>"
  },
  {
    "id": "ip-de-3-mcq-1",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 03 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Đâu là cách đúng để đảm bảo an toàn khi sử dụng thiết bị điện trong phòng thí nghiệm Vật lí?",
    "options": [
      {
        "key": "A",
        "text": "Sử dụng các thiết bị điện khi chưa được giáo viên cho phép."
      },
      {
        "key": "B",
        "text": "Không quan tâm đến kí hiệu và thông số trên thiết bị."
      },
      {
        "key": "C",
        "text": "Chỉ cắm phích vào ổ cắm khi hiệu điện thế phù hợp."
      },
      {
        "key": "D",
        "text": "Để dây điện tự do để dễ dàng kiểm tra."
      }
    ],
    "correctKey": "C",
    "explanation": "Để đảm bảo an toàn điện trong phòng thí nghiệm, chỉ cắm phích vào ổ cắm khi hiệu điện thế phù hợp và đã kiểm tra thông số, được giáo viên cho phép."
  },
  {
    "id": "ip-de-3-mcq-2",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 03 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Đâu không phải là đặc điểm của vectơ vận tốc? Vectơ vận tốc có",
    "options": [
      {
        "key": "A",
        "text": "gốc nằm trên vật chuyển động."
      },
      {
        "key": "B",
        "text": "hướng là hướng của độ dịch chuyển."
      },
      {
        "key": "C",
        "text": "độ dài tỉ lệ với độ lớn của vận tốc."
      },
      {
        "key": "D",
        "text": "độ dài tỉ lệ với độ lớn của tốc độ."
      }
    ],
    "correctKey": "D",
    "explanation": "Vectơ vận tốc có gốc nằm trên vật, hướng là hướng của độ dịch chuyển và độ dài tỉ lệ với độ lớn của vận tốc (tài liệu gốc đánh dấu câu 2* với đáp án D)."
  },
  {
    "id": "ip-de-3-mcq-3",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 03 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Khi vật chuyển động thẳng nhanh dần đều",
    "options": [
      {
        "key": "A",
        "text": "Vectơ gia tốc cùng chiều vectơ vận tốc."
      },
      {
        "key": "B",
        "text": "Gia tốc có giá trị dương."
      },
      {
        "key": "C",
        "text": "Độ lớn gia tốc tăng dần."
      },
      {
        "key": "D",
        "text": "Vectơ gia tốc ngược chiều vectơ vận tốc."
      }
    ],
    "correctKey": "A",
    "explanation": "Trong chuyển động thẳng nhanh dần đều, vectơ gia tốc a⃗ luôn cùng chiều với vectơ vận tốc v⃗ (a⃗ · v⃗ > 0)."
  },
  {
    "id": "ip-de-3-mcq-4",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 03 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Sự rơi tự do là",
    "options": [
      {
        "key": "A",
        "text": "một dạng chuyển động thẳng đều."
      },
      {
        "key": "B",
        "text": "chuyển động không chịu bất cứ lực tác dụng nào."
      },
      {
        "key": "C",
        "text": "chuyển động chỉ dưới tác dụng của trọng lực."
      },
      {
        "key": "D",
        "text": "chuyển động khi bỏ qua mọi lực cản."
      }
    ],
    "correctKey": "C",
    "explanation": "Sự rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực."
  },
  {
    "id": "ip-de-3-mcq-5",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 03 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Để đo gia tốc rơi tự do trong phòng thí nghiệm thì ta",
    "options": [
      {
        "key": "A",
        "text": "cần đo thời gian và quãng đường chuyển động của vật."
      },
      {
        "key": "B",
        "text": "cần sử dụng máy bắn tốc độ."
      },
      {
        "key": "C",
        "text": "chỉ cần sử dụng đồng hồ đo thời gian."
      },
      {
        "key": "D",
        "text": "chỉ cần sử dụng thước đo quãng đường."
      }
    ],
    "correctKey": "A",
    "explanation": "Từ công thức s = 1/2gt² ⇒ g = 2s/t², cần đo quãng đường rơi s và thời gian rơi t."
  },
  {
    "id": "ip-de-3-mcq-6",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 03 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Một vật bị ném ngang từ độ cao H và vận tốc ban đầu v₀. Thời gian để vật chạm đất là",
    "options": [
      {
        "key": "A",
        "text": "√(2H/g)."
      },
      {
        "key": "B",
        "text": "√(H/2g)."
      },
      {
        "key": "C",
        "text": "√(H/g)."
      },
      {
        "key": "D",
        "text": "√(2gH)."
      }
    ],
    "correctKey": "A",
    "explanation": "Chuyển động theo phương thẳng đứng là rơi tự do từ độ cao H: t = √(2H/g)."
  },
  {
    "id": "ip-de-3-mcq-7",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 03 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Các lực cân bằng là các lực",
    "options": [
      {
        "key": "A",
        "text": "khi đồng thời tác dụng vào vật có hợp lực bằng không."
      },
      {
        "key": "B",
        "text": "khi đồng thời tác dụng vào vật làm thay đổi vận tốc của vật."
      },
      {
        "key": "C",
        "text": "có hợp lực bằng không khi vật đang chuyển động."
      },
      {
        "key": "D",
        "text": "có hợp lực khác không khi vật đang đứng yên."
      }
    ],
    "correctKey": "A",
    "explanation": "Các lực cân bằng là các lực khi đồng thời tác dụng vào cùng một vật thì có hợp lực bằng 0."
  },
  {
    "id": "ip-de-3-mcq-8",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 03 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Hành khách ngồi trên xe ô tô đang chuyển động, xe bất ngờ rẽ sang phải. Theo quán tính hành khách sẽ",
    "options": [
      {
        "key": "A",
        "text": "nghiêng sang phải."
      },
      {
        "key": "B",
        "text": "nghiêng sang trái."
      },
      {
        "key": "C",
        "text": "ngả người về phía sau."
      },
      {
        "key": "D",
        "text": "chúi người về phía trước."
      }
    ],
    "correctKey": "B",
    "explanation": "Khi xe rẽ sang phải, phần thân trên của hành khách theo quán tính tiếp tục chuyển động thẳng nên bị nghiêng sang trái so với xe."
  },
  {
    "id": "ip-de-3-mcq-9",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 03 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Khi vật A tác dụng lên vật B một lực F⃗₁ thì vật B tác dụng trở lại vật A một lực F⃗₂. Theo định luật III Newton",
    "options": [
      {
        "key": "A",
        "text": "F⃗₁ = -F₂"
      },
      {
        "key": "B",
        "text": "F₁ = -F⃗₂"
      },
      {
        "key": "C",
        "text": "F⃗₁ = F⃗₂"
      },
      {
        "key": "D",
        "text": "F⃗₁ = -F⃗₂"
      }
    ],
    "correctKey": "D",
    "explanation": "Biểu thức vectơ của định luật III Newton: F⃗₁ = -F⃗₂."
  },
  {
    "id": "ip-de-3-mcq-10",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 03 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Đại lượng đặc trưng cho mức quán tính của một vật là",
    "options": [
      {
        "key": "A",
        "text": "trọng lượng của vật."
      },
      {
        "key": "B",
        "text": "khối lượng của vật."
      },
      {
        "key": "C",
        "text": "vận tốc của vật."
      },
      {
        "key": "D",
        "text": "lực tác dụng lên vật."
      }
    ],
    "correctKey": "B",
    "explanation": "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật."
  },
  {
    "id": "ip-de-3-mcq-11",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 03 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Phát biểu nào sau đây không đúng về trọng lực của một vật có khối lượng m đặt ở nơi có gia tốc trọng trường g.",
    "options": [
      {
        "key": "A",
        "text": "Trọng lực có độ lớn được xác định bởi biểu thức P = mg."
      },
      {
        "key": "B",
        "text": "Điểm đặt của trọng lực tại trọng tâm của vật."
      },
      {
        "key": "C",
        "text": "Trọng lực tỉ lệ nghịch với khối lượng của vật."
      },
      {
        "key": "D",
        "text": "Trọng lực là lực hút của trái đất tác dụng lên vật."
      }
    ],
    "correctKey": "C",
    "explanation": "Trọng lực P = mg tỉ lệ thuận với khối lượng m, không phải tỉ lệ nghịch."
  },
  {
    "id": "ip-de-3-mcq-12",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN I. Trắc nghiệm",
    "partShort": "IP Đề 03 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Hệ số ma sát trượt",
    "options": [
      {
        "key": "A",
        "text": "không phụ thuộc vào vật liệu tiếp xúc."
      },
      {
        "key": "B",
        "text": "luôn bằng với hệ số ma sát nghỉ."
      },
      {
        "key": "C",
        "text": "không có đơn vị."
      },
      {
        "key": "D",
        "text": "không phụ thuộc vào tình trạng mặt tiếp xúc."
      }
    ],
    "correctKey": "C",
    "explanation": "Hệ số ma sát trượt μ = F_mst/N là tỉ số giữa hai lực nên là đại lượng không có đơn vị, phụ thuộc vào vật liệu và tình trạng hai mặt tiếp xúc."
  },
  {
    "id": "ip-de-3-tf-1",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN II. Đúng / Sai",
    "partShort": "IP Đề 03 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Từ độ cao 49 m so với mặt đất, người ta ném một hòn đá theo phương nằm ngang với vận tốc 10 m/s. Bỏ qua sức cản của không khí. Lấy g = 9,8 m/s².",
    "items": [
      {
        "label": "a)",
        "statement": "Quỹ đạo chuyển động của hòn đá là một nhánh của parabol.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Theo phương thẳng đứng, hòn đá chuyển động thẳng đều với vận tốc 10 m/s.",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Thời gian chuyển động của hòn đá là √(10) s.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Nếu tăng tốc độ ban đầu của hòn đá thì thời gian chuyển động của hòn đá giảm.",
        "answer": "S"
      }
    ],
    "explanation": "a) Đúng: Quỹ đạo ném ngang là một nhánh parabol.\nb) Sai: Theo phương thẳng đứng hòn đá rơi tự do nhanh dần đều (v₀ᵧ = 0), còn 10 m/s là vận tốc theo phương ngang.\nc) Đúng: t = √(2h/g) = √((2· 49)/9,8) = √(10) s.\nd) Sai: Thời gian rơi chỉ phụ thuộc vào độ cao h và g, không phụ thuộc v₀."
  },
  {
    "id": "ip-de-3-tf-2",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN II. Đúng / Sai",
    "partShort": "IP Đề 03 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Một quả bóng khối lượng m = 250 g bay đến đập vuông góc vào một bức tường rồi bật trở lại theo phương cũ. Khi va chạm, quả bóng tác dụng vào tường một lực F⃗₁ và đồng thời tường tác dụng lên quả bóng một lực F⃗₂. Gia tốc trung bình của quả bóng trong thời gian va chạm với tường là 500 m/s².",
    "items": [
      {
        "label": "a)",
        "statement": "Theo định luật III Newton, F⃗₁ và F⃗₂ là cặp lực và phản lực.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "F⃗₁ và F⃗₂ là hai lực không cân bằng nhau.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Sau khi xuất hiện đồng thời, lực F⃗₁ sẽ mất đi trước so với lực F⃗₂.",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Độ lớn lực tác dụng của bức tường lên viên bi là 120 N.",
        "answer": "S"
      }
    ],
    "explanation": "a) Đúng: F⃗₁ và F⃗₂ là cặp lực – phản lực.\nb) Đúng: Hai lực đặt vào hai vật khác nhau nên không phải hai lực cân bằng.\nc) Sai: Cặp lực – phản lực luôn xuất hiện và mất đi đồng thời.\nd) Sai: F₂ = ma = 0,25 · 500 = 125 N ≠ 120 N."
  },
  {
    "id": "ip-de-3-short-1",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN III. Trả lời ngắn",
    "partShort": "IP Đề 03 • TLN",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Đồ thị vận tốc – thời gian (v - t) biểu diễn chuyển động thẳng của vật trong khoảng thời gian 15 s như hình bên dưới. Xác định gia tốc của vật theo đơn vị m/s².",
    "acceptedAnswers": [
      "-1"
    ],
    "displayAnswer": "-1",
    "explanation": "Từ đồ thị, tại t₁ = 5 s có v₁ = 10 m/s và tại t₂ = 15 s có v₂ = 0. Gia tốc: a = (v₂ - v₁)/(t₂ - t₁) = (0 - 10)/(15 - 5) = -1 m/s².",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"127.1\" y1=\"22\" x2=\"127.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"281.2\" y1=\"22\" x2=\"281.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"94.9\" x2=\"312\" y2=\"94.9\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"127.1\" y1=\"183.0\" x2=\"127.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"127.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">5</text><line x1=\"281.2\" y1=\"183.0\" x2=\"281.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"281.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">15</text><line x1=\"47.0\" y1=\"94.9\" x2=\"53.0\" y2=\"94.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"98.4\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"127.1\" y1=\"94.9\" x2=\"127.1\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"127.1\" y1=\"94.9\" x2=\"50.0\" y2=\"94.9\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,49.3 127.1,94.9 281.2,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"127.1\" cy=\"94.9\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"281.2\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de-3-short-2",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN III. Trả lời ngắn",
    "partShort": "IP Đề 03 • TLN",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Một vật nặng có khối lượng 0,5 kg được treo vào một sợi dây không dãn (hình vẽ). Lực căng dây tác dụng lên vật khi cân bằng là bao nhiêu N? Lấy g = 9,8 m/s².",
    "acceptedAnswers": [
      "4,9",
      "4.9"
    ],
    "displayAnswer": "4,9",
    "explanation": "Khi vật cân bằng: T = P = mg = 0,5 · 9,8 = 4,9 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 170\" class=\"w-full max-w-[260px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"60\" y1=\"26\" x2=\"220\" y2=\"26\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"66\" y1=\"26\" x2=\"60\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"26\" x2=\"70\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"26\" x2=\"80\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"26\" x2=\"90\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"26\" x2=\"100\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"26\" x2=\"110\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"26\" x2=\"120\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"26\" x2=\"130\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"26\" x2=\"140\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"26\" x2=\"150\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"26\" x2=\"160\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"26\" x2=\"170\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"26\" x2=\"180\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"26\" x2=\"190\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"26\" x2=\"200\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"140\" y1=\"26\" x2=\"140\" y2=\"112\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"140\" cy=\"130\" r=\"18\" fill=\"#94a3b8\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <text x=\"140\" y=\"134\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#fff\">0,5 kg</text>\n  </svg></div>"
  },
  {
    "id": "ip-de-3-short-3",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN III. Trả lời ngắn",
    "partShort": "IP Đề 03 • TLN",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Một vật chịu tác dụng đồng thời bởi 2 lực F₁ = 25 N và F₂ = 15 N. Độ lớn hợp lực của hai lực này là bao nhiêu Newton nếu chúng cùng hướng nhau?",
    "acceptedAnswers": [
      "40"
    ],
    "displayAnswer": "40",
    "explanation": "Hai lực cùng hướng nên độ lớn hợp lực F = F₁ + F₂ = 25 + 15 = 40 N."
  },
  {
    "id": "ip-de-3-short-4",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN III. Trả lời ngắn",
    "partShort": "IP Đề 03 • TLN",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Một đoàn tàu chuyển bánh chạy thẳng nhanh dần đều. Hết kilômet thứ nhất vận tốc nó tăng lên 10 m/s. Hỏi sau khi đi hết kilômet thứ tư vận tốc của nó là bao nhiêu m/s?",
    "acceptedAnswers": [
      "20"
    ],
    "displayAnswer": "20",
    "explanation": "Với v₀ = 0, ta có v² = 2as ⇒ v ∼ √(s). Khi đi hết kilômét thứ 4 (s₄ = 4s₁): v₄ = v₁√(4) = 10 · 2 = 20 m/s."
  },
  {
    "id": "ip-de-3-tl-1a",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 03 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1a",
    "question": "Một vật được thả rơi tự do từ đỉnh tháp nghiêng Pisa, sau thời gian 3,44 s vật chạm đất. Lấy g = 9,8 m/s².\na) Tính chiều cao của tháp.",
    "acceptedAnswers": [
      "58 m",
      "58"
    ],
    "displayAnswer": "58 m",
    "explanation": "Chiều cao của tháp: h = s = 1/2gt² = 1/2 · 9,8 · 3,44² = 57,98 ≈ 58 m."
  },
  {
    "id": "ip-de-3-tl-1b",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 03 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1b",
    "question": "Một vật được thả rơi tự do từ đỉnh tháp nghiêng Pisa, sau thời gian 3,44 s vật chạm đất. Lấy g = 9,8 m/s².\nb) Tính vận tốc của vật khi vừa chạm đất.",
    "acceptedAnswers": [
      "33,7 m/s",
      "33,7",
      "33.7"
    ],
    "displayAnswer": "33,7 m/s",
    "explanation": "Vận tốc của vật khi vừa chạm đất: v = gt = 9,8 · 3,44 = 33,712 ≈ 33,7 m/s."
  },
  {
    "id": "ip-de-3-tl-1c",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 03 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1c",
    "question": "Một vật được thả rơi tự do từ đỉnh tháp nghiêng Pisa, sau thời gian 3,44 s vật chạm đất. Lấy g = 9,8 m/s².\nc) Tính tốc độ trung bình của vật trong quá trình rơi.",
    "acceptedAnswers": [
      "16,86 m/s",
      "16,86",
      "16.86"
    ],
    "displayAnswer": "16,86 m/s",
    "explanation": "Tốc độ trung bình trong quá trình rơi: v_tb = s/t = 58/3,44 ≈ 16,86 m/s."
  },
  {
    "id": "ip-de-3-tl-2a",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 03 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2a",
    "question": "Một vật có khối lượng 2 kg đặt nằm yên trên mặt sàn nằm ngang. Hệ số ma sát trượt giữa vật và mặt sàn là 0,1. Vật bắt đầu được kéo đi bởi lực kéo F⃗ có độ lớn 10 N theo phương ngang. Lấy g = 10 m/s².\na) Vẽ các lực tác dụng lên vật và tính gia tốc của vật.",
    "acceptedAnswers": [
      "4 m/s²",
      "4"
    ],
    "displayAnswer": "4 m/s²",
    "explanation": "Các lực tác dụng gồm: P⃗, N⃗, F⃗, F⃗_ms. Chiếu định luật II Newton: N = P = mg = 20 N; F - F_ms = ma ⇒ a = (F - μ N)/m = (10 - 0,1 · 20)/2 = 4 m/s².",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 162\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"30\" y1=\"136\" x2=\"290\" y2=\"136\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"36\" y1=\"136\" x2=\"30\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"46\" y1=\"136\" x2=\"40\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"136\" x2=\"50\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"66\" y1=\"136\" x2=\"60\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"136\" x2=\"70\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"136\" x2=\"80\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"136\" x2=\"90\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"136\" x2=\"100\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"136\" x2=\"110\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"136\" x2=\"120\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"136\" x2=\"130\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"136\" x2=\"140\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"136\" x2=\"150\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"136\" x2=\"160\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"136\" x2=\"170\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"136\" x2=\"180\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"136\" x2=\"190\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"136\" x2=\"200\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"136\" x2=\"210\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"226\" y1=\"136\" x2=\"220\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"136\" x2=\"230\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"246\" y1=\"136\" x2=\"240\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"256\" y1=\"136\" x2=\"250\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"266\" y1=\"136\" x2=\"260\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"276\" y1=\"136\" x2=\"270\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <rect x=\"82\" y=\"84\" width=\"76\" height=\"52\" rx=\"4\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/>\n    <text x=\"120\" y=\"114\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#fff\">m = 2 kg</text>\n    <line x1=\"158.0\" y1=\"110.0\" x2=\"240.0\" y2=\"110.0\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><polygon points=\"245.0,110.0 237.0,113.8 237.0,106.2\" fill=\"#2563eb\"/>\n    <text x=\"200\" y=\"100\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#2563eb\">F⃗ = 10 N</text>\n  </svg></div>"
  },
  {
    "id": "ip-de-3-tl-2b",
    "testGroup": "ip-de-3",
    "part": "Đề 03 IPclass • THPT Nguyễn Trãi (Đà Nẵng) • PHẦN IV. Tự luận",
    "partShort": "IP Đề 03 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2b",
    "question": "Một vật có khối lượng 2 kg đặt nằm yên trên mặt sàn nằm ngang. Hệ số ma sát trượt giữa vật và mặt sàn là 0,1. Vật bắt đầu được kéo đi bởi lực kéo F⃗ có độ lớn 10 N theo phương ngang. Lấy g = 10 m/s².\nb) Nếu lực kéo vật tăng gấp 1,5 lần thì gia tốc của vật thay đổi thế nào?",
    "acceptedAnswers": [
      "Tăng thêm 2,5 m/s² (đạt 6,5 m/s²)"
    ],
    "displayAnswer": "Tăng thêm 2,5 m/s² (đạt 6,5 m/s²)",
    "explanation": "Khi F' = 1,5F = 15 N: a' = (F' - μ N)/m = (15 - 0,1 · 20)/2 = 6,5 m/s². Độ tăng gia tốc: Δa = a' - a = 2,5 m/s².",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 162\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"30\" y1=\"136\" x2=\"290\" y2=\"136\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"36\" y1=\"136\" x2=\"30\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"46\" y1=\"136\" x2=\"40\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"136\" x2=\"50\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"66\" y1=\"136\" x2=\"60\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"136\" x2=\"70\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"136\" x2=\"80\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"136\" x2=\"90\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"136\" x2=\"100\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"136\" x2=\"110\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"136\" x2=\"120\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"136\" x2=\"130\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"136\" x2=\"140\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"136\" x2=\"150\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"136\" x2=\"160\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"136\" x2=\"170\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"136\" x2=\"180\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"136\" x2=\"190\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"136\" x2=\"200\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"136\" x2=\"210\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"226\" y1=\"136\" x2=\"220\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"136\" x2=\"230\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"246\" y1=\"136\" x2=\"240\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"256\" y1=\"136\" x2=\"250\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"266\" y1=\"136\" x2=\"260\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"276\" y1=\"136\" x2=\"270\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <rect x=\"82\" y=\"84\" width=\"76\" height=\"52\" rx=\"4\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/>\n    <text x=\"120\" y=\"114\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#fff\">m = 2 kg</text>\n    <line x1=\"158.0\" y1=\"110.0\" x2=\"240.0\" y2=\"110.0\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><polygon points=\"245.0,110.0 237.0,113.8 237.0,106.2\" fill=\"#2563eb\"/>\n    <text x=\"200\" y=\"100\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#2563eb\">F⃗ = 10 N</text>\n  </svg></div>"
  },
  {
    "id": "ip-de04-mc-01",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần I",
    "partShort": "IP Đề 04 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Một đoàn tàu đang chạy với vận tốc 36 km/h thì hãm phanh chuyển động chậm dần đều sau 20s thì dừng lại ở sân ga. Quãng đường tàu đi được trong thời gian hãm phanh là?",
    "options": [
      {
        "key": "A",
        "text": "s = 300 m"
      },
      {
        "key": "B",
        "text": "s = 360 m"
      },
      {
        "key": "C",
        "text": "s = 100 m"
      },
      {
        "key": "D",
        "text": "s = 1080 m"
      }
    ],
    "correctKey": "C",
    "explanation": "Đổi v₀ = 36 km/h = 10 m/s, v = 0, t = 20 s. Gia tốc a = (0 - 10)/20 = -0,5 m/s². Quãng đường s = v₀t + ½at² = 10·20 - 0,25·20² = 100 m."
  },
  {
    "id": "ip-de04-mc-02",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần I",
    "partShort": "IP Đề 04 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Một chiếc ô tô bắt đầu xuất phát. Sau 5s, vận tốc của ô tô 15 m/s. Gia tốc của ô tô là",
    "options": [
      {
        "key": "A",
        "text": "1,0 m/s²."
      },
      {
        "key": "B",
        "text": "3,0 m/s²."
      },
      {
        "key": "C",
        "text": "1,5 m/s²."
      },
      {
        "key": "D",
        "text": "2,0 m/s²."
      }
    ],
    "correctKey": "B",
    "explanation": "a = (v - v₀)/t = (15 - 0)/5 = 3,0 m/s²."
  },
  {
    "id": "ip-de04-mc-03",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần I",
    "partShort": "IP Đề 04 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Một xe tải có khối lượng 20 tấn đang chuyển động thẳng với tốc độ không đổi là 40 km/h trên quốc lộ 1A. Độ lớn lực kéo của động cơ là 50 000 N, lấy g=10 m/s². Hệ số ma sát giữa bánh xe và mặt đường là",
    "options": [
      {
        "key": "A",
        "text": "0,15"
      },
      {
        "key": "B",
        "text": "0,25"
      },
      {
        "key": "C",
        "text": "0,125"
      },
      {
        "key": "D",
        "text": "0,05"
      }
    ],
    "correctKey": "B",
    "explanation": "Xe chuyển động thẳng đều nên F_ms = F_k = 50 000 N. Áp lực N = P = mg = 20 000·10 = 200 000 N. Hệ số ma sát μ = F_ms/N = 50 000 / 200 000 = 0,25."
  },
  {
    "id": "ip-de04-mc-04",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần I",
    "partShort": "IP Đề 04 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Chọn phát biểu đúng về lực:",
    "options": [
      {
        "key": "A",
        "text": "Vật không thể chuyển động được nếu không có lực tác dụng vào nó."
      },
      {
        "key": "B",
        "text": "Lực là nguyên nhân duy trì chuyển động của vật."
      },
      {
        "key": "C",
        "text": "Lực là nguyên nhân làm vật chuyển động có gia tốc."
      },
      {
        "key": "D",
        "text": "Vật nhất thiết phải chuyển động theo hướng của lực tác dụng lên nó."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định luật I và II Newton, lực không phải nguyên nhân duy trì chuyển động mà là nguyên nhân làm biến đổi vận tốc (gây ra gia tốc cho vật)."
  },
  {
    "id": "ip-de04-mc-05",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần I",
    "partShort": "IP Đề 04 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Người ta dùng vòng bi trên bánh xe đạp là với dụng ý:",
    "options": [
      {
        "key": "A",
        "text": "Chuyển ma sát trượt về ma sát lăn."
      },
      {
        "key": "B",
        "text": "Chuyển ma sát lăn về ma sát nghỉ."
      },
      {
        "key": "C",
        "text": "Chuyển ma sát nghỉ về ma sát lăn."
      },
      {
        "key": "D",
        "text": "Chuyển ma sát lăn về ma sát trượt."
      }
    ],
    "correctKey": "A",
    "explanation": "Vòng bi giúp thay thế ma sát trượt bằng ma sát lăn có độ lớn nhỏ hơn nhiều, giảm cản trở chuyển động."
  },
  {
    "id": "ip-de04-mc-06",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần I",
    "partShort": "IP Đề 04 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Khi vật treo trên sợi dây nhẹ cân bằng thì trọng lực tác dụng lên vật",
    "options": [
      {
        "key": "A",
        "text": "cùng hướng với lực căng dây."
      },
      {
        "key": "B",
        "text": "hợp với lực căng dây một góc 90°."
      },
      {
        "key": "C",
        "text": "cân bằng với lực căng dây."
      },
      {
        "key": "D",
        "text": "bằng không."
      }
    ],
    "correctKey": "C",
    "explanation": "Vật đứng yên cân bằng dưới tác dụng của trọng lực và lực căng dây nên hai lực này cân bằng nhau (cùng giá, ngược chiều, cùng độ lớn)."
  },
  {
    "id": "ip-de04-mc-07",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần I",
    "partShort": "IP Đề 04 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Một xe máy đang đứng yên, sau đó khởi động và bắt đầu tăng tốc. Nếu chọn chiều dương là chiều chuyển động của xe, nhận xét nào sau đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "a < 0, v < 0."
      },
      {
        "key": "B",
        "text": "a < 0, v > 0."
      },
      {
        "key": "C",
        "text": "a > 0, v > 0."
      },
      {
        "key": "D",
        "text": "a > 0, v < 0."
      }
    ],
    "correctKey": "C",
    "explanation": "Xe chuyển động theo chiều dương nên v > 0; tăng tốc (nhanh dần) nên gia tốc cùng dấu với vận tốc, suy ra a > 0."
  },
  {
    "id": "ip-de04-mc-08",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần I",
    "partShort": "IP Đề 04 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Một lực không đổi có độ lớn 20 N tác dụng vào một vật có khối lượng 4 kg làm cho vật chuyển động. Độ lớn của gia tốc vật thu được là",
    "options": [
      {
        "key": "A",
        "text": "2 m/s²."
      },
      {
        "key": "B",
        "text": "0,2 m/s²."
      },
      {
        "key": "C",
        "text": "80 m/s²."
      },
      {
        "key": "D",
        "text": "5 m/s²."
      }
    ],
    "correctKey": "D",
    "explanation": "Theo định luật II Newton: a = F/m = 20/4 = 5 m/s²."
  },
  {
    "id": "ip-de04-mc-09",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần I",
    "partShort": "IP Đề 04 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một hòn sỏi khối lượng m, được ném ngang từ độ cao h với vận tốc ban đầu v₀. Thời gian rơi được tính theo công thức:",
    "options": [
      {
        "key": "A",
        "text": "t = √(h/(2g))"
      },
      {
        "key": "B",
        "text": "t = √(g/(2h))"
      },
      {
        "key": "C",
        "text": "t = √(2h/g)"
      },
      {
        "key": "D",
        "text": "t = √(2g/h)"
      }
    ],
    "correctKey": "C",
    "explanation": "Chuyển động ném ngang theo phương thẳng đứng tương đương rơi tự do từ độ cao h: h = ½gt² ⇒ t = √(2h/g)."
  },
  {
    "id": "ip-de04-mc-10",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần I",
    "partShort": "IP Đề 04 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Một vật ở độ cao h được ném theo phương ngang với tốc độ v₀ = 15 m/s và rơi chạm đất sau 2 s. Lấy g = 10m/s². Tầm xa của vật là",
    "options": [
      {
        "key": "A",
        "text": "40 m."
      },
      {
        "key": "B",
        "text": "30 m."
      },
      {
        "key": "C",
        "text": "60 m."
      },
      {
        "key": "D",
        "text": "50 m."
      }
    ],
    "correctKey": "B",
    "explanation": "Tầm xa L = v₀·t = 15·2 = 30 m."
  },
  {
    "id": "ip-de04-mc-11",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần I",
    "partShort": "IP Đề 04 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Một vật có khối lượng 2 kg đặt nằm yên trên mặt sàn nằm ngang, cho g = 10 m/s². Phản lực do sàn tác dụng lên vật có độ lớn là",
    "options": [
      {
        "key": "A",
        "text": "2 N"
      },
      {
        "key": "B",
        "text": "50 N"
      },
      {
        "key": "C",
        "text": "20 N"
      },
      {
        "key": "D",
        "text": "5 N"
      }
    ],
    "correctKey": "C",
    "explanation": "Vật nằm yên trên mặt phẳng ngang nên N = P = mg = 2·10 = 20 N."
  },
  {
    "id": "ip-de04-mc-12",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần I",
    "partShort": "IP Đề 04 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Chuyển động thẳng chậm dần đều là chuyển động có",
    "options": [
      {
        "key": "A",
        "text": "Vận tốc giảm đều, gia tốc không đổi."
      },
      {
        "key": "B",
        "text": "Vận tốc không đổi, gia tốc giảm đều."
      },
      {
        "key": "C",
        "text": "Vận tốc không đổi, gia tốc không đổi."
      },
      {
        "key": "D",
        "text": "Vận tốc giảm đều, gia tốc giảm đều."
      }
    ],
    "correctKey": "A",
    "explanation": "Chuyển động thẳng chậm dần đều có gia tốc không đổi theo thời gian và độ lớn vận tốc giảm đều theo thời gian."
  },
  {
    "id": "ip-de04-tf-01",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần II",
    "partShort": "IP Đề 04 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Một vật có khối lượng m = 50 kg chịu tác dụng của một lực kéo không đổi có độ lớn 100 N theo phương ngang và bắt đầu chuyển động từ trạng thái đứng yên. Bỏ qua ma sát.",
    "items": [
      {
        "label": "a)",
        "statement": "Độ lớn gia tốc của vật là 2 m/s².",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Theo định luật II Newton, hợp lực tác dụng lên vật được xác định bởi công thức F⃗ = ma⃗.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Quãng đường vật đi được trong 15 s đầu tiên là 225 m.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Vec tơ gia tốc của vật ngược hướng với lực kéo tác dụng lên vật.",
        "answer": "S"
      }
    ],
    "explanation": "a) Đúng: a = F/m = 100/50 = 2 m/s². b) Đúng: F⃗ = ma⃗. c) Đúng: s = ½at² = ½·2·15² = 225 m. d) Sai: vectơ gia tốc cùng hướng với lực kéo."
  },
  {
    "id": "ip-de04-tf-02",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần II",
    "partShort": "IP Đề 04 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Một ôtô chuyển động thẳng với đồ thị vận tốc – thời gian được cho như hình vẽ.",
    "items": [
      {
        "label": "a)",
        "statement": "Gia tốc của ô tô trong 10 s đầu là 1,2 m/s².",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Ô tô chuyển động thẳng chậm dần đều trong giai đoạn từ 10s đến 15s.",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Vận tốc của ô tô trong khoảng thời gian từ 10 s đến 15 s là v=12 m/s.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Quãng đường ô tô đi được trong 20 s là 300m.",
        "answer": "S"
      }
    ],
    "explanation": "a) Đúng: a = (12 - 0)/10 = 1,2 m/s². b) Sai: từ 10 s đến 15 s vận tốc không đổi (12 m/s) nên ô tô chuyển động thẳng đều. c) Đúng: v = 12 m/s. d) Sai: s = diện tích hình thang OABC = (5 + 20)·12 / 2 = 150 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"109.5\" y1=\"22\" x2=\"109.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"169.1\" y1=\"22\" x2=\"169.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"228.6\" y1=\"22\" x2=\"228.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"288.2\" y1=\"22\" x2=\"288.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"115.7\" x2=\"312\" y2=\"115.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"45.4\" x2=\"312\" y2=\"45.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"109.5\" y1=\"183.0\" x2=\"109.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"109.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">5</text><line x1=\"169.1\" y1=\"183.0\" x2=\"169.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"169.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"228.6\" y1=\"183.0\" x2=\"228.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"228.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">15</text><line x1=\"288.2\" y1=\"183.0\" x2=\"288.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"288.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"47.0\" y1=\"115.7\" x2=\"53.0\" y2=\"115.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"119.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"47.0\" y1=\"45.4\" x2=\"53.0\" y2=\"45.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"48.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">12</text><line x1=\"109.5\" y1=\"115.7\" x2=\"109.5\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"109.5\" y1=\"115.7\" x2=\"50.0\" y2=\"115.7\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"169.1\" y1=\"45.4\" x2=\"169.1\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"169.1\" y1=\"45.4\" x2=\"50.0\" y2=\"45.4\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"228.6\" y1=\"45.4\" x2=\"228.6\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"228.6\" y1=\"45.4\" x2=\"50.0\" y2=\"45.4\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 169.1,45.4 228.6,45.4 288.2,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"169.1\" cy=\"45.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"228.6\" cy=\"45.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"288.2\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><text x=\"165.1\" y=\"37.4\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"232.6\" y=\"37.4\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"294.2\" y=\"180.0\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg></div>"
  },
  {
    "id": "ip-de04-tl-01a",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần III",
    "partShort": "IP Đề 04 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1a",
    "question": "Một xe tải đang chạy với vận tốc 18 km/h trên một đoạn đường thẳng thì tài xế tăng ga cho xe tải chạy nhanh dần đều. Sau 20s, xe tải đạt vận tốc 72 km/h. a) Tính gia tốc của xe tải (m/s²).",
    "acceptedAnswers": [
      "0,75",
      "0.75",
      "0,75 m/s²",
      "0.75 m/s²"
    ],
    "displayAnswer": "0,75",
    "explanation": "Đổi v₀ = 18 km/h = 5 m/s; v = 72 km/h = 20 m/s. Gia tốc của xe tải: a = (v - v₀)/t = (20 - 5)/20 = 0,75 m/s²."
  },
  {
    "id": "ip-de04-tl-01b",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần III",
    "partShort": "IP Đề 04 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1b",
    "question": "Một xe tải đang chạy với vận tốc 18 km/h trên một đoạn đường thẳng thì tài xế tăng ga cho xe tải chạy nhanh dần đều. Sau 20s, xe tải đạt vận tốc 72 km/h. b) Tính vận tốc của xe tải sau 10s kể từ khi tăng ga (m/s).",
    "acceptedAnswers": [
      "12,5",
      "12.5",
      "12,5 m/s",
      "12.5 m/s",
      "45 km/h",
      "45"
    ],
    "displayAnswer": "12,5",
    "explanation": "Vận tốc của xe tải sau 10 s: v = v₀ + at = 5 + 0,75·10 = 12,5 m/s."
  },
  {
    "id": "ip-de04-tl-02a",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần III",
    "partShort": "IP Đề 04 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2a",
    "question": "Một vật có khối lượng m = 2 kg bắt đầu trượt trên sàn nhà dưới tác dụng của một lực kéo theo phương nằm ngang có độ lớn không đổi là 2,5 N. Cho biết hệ số ma sát giữa vật và sàn nhà nằm ngang là μ = 0,01. a) Hãy phân tích các lực tác dụng lên vật và biểu diễn trên hệ trục Oxy.",
    "acceptedAnswers": [
      "P, N, Fk, Fms",
      "P, N, F_k, F_ms",
      "trọng lực, phản lực, lực kéo, lực ma sát"
    ],
    "displayAnswer": "P, N, Fk, Fms",
    "explanation": "Các lực tác dụng lên vật gồm: trọng lực P⃗ (hướng xuống theo Oy âm), phản lực N⃗ (hướng lên theo Oy dương), lực kéo F⃗_k (theo chiều chuyển động Ox dương), lực ma sát trượt F⃗_ms (ngược chiều chuyển động Ox âm)."
  },
  {
    "id": "ip-de04-tl-02b",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần III",
    "partShort": "IP Đề 04 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2b",
    "question": "Một vật có khối lượng m = 2 kg bắt đầu trượt trên sàn nhà dưới tác dụng của một lực kéo theo phương nằm ngang có độ lớn không đổi là 2,5 N. Cho biết hệ số ma sát giữa vật và sàn nhà nằm ngang là μ = 0,01. b) Áp dụng định luật II Niu-tơn tìm độ lớn gia tốc của vật (m/s²)? Lấy g = 10 m/s².",
    "acceptedAnswers": [
      "1,15",
      "1.15",
      "1,15 m/s²",
      "1.15 m/s²"
    ],
    "displayAnswer": "1,15",
    "explanation": "Áp dụng định luật II Newton: P⃗ + N⃗ + F⃗_k + F⃗_ms = ma⃗. Chiếu lên Oy: N = P = mg = 2·10 = 20 N. Chiếu lên Ox: F_k - μN = ma ⇒ a = (2,5 - 0,01·20)/2 = 1,15 m/s²."
  },
  {
    "id": "ip-de04-tl-02c",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần III",
    "partShort": "IP Đề 04 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2c",
    "question": "Một vật có khối lượng m = 2 kg bắt đầu trượt trên sàn nhà dưới tác dụng của một lực kéo theo phương nằm ngang có độ lớn không đổi là 2,5 N. Cho biết hệ số ma sát giữa vật và sàn nhà nằm ngang là μ = 0,01 (g = 10 m/s²). c) Tính quãng đường vật trượt được sau 25 s kể từ lúc bắt đầu trượt (m).",
    "acceptedAnswers": [
      "359,375",
      "359.375",
      "359,375 m",
      "359.375 m",
      "359,4",
      "359.4"
    ],
    "displayAnswer": "359,375",
    "explanation": "Quãng đường vật trượt được sau 25 s: s = v₀t + ½at² = 0·25 + ½·1,15·25² = 359,375 m."
  },
  {
    "id": "ip-de04-tl-03a",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần III",
    "partShort": "IP Đề 04 • TL",
    "type": "short",
    "numberLabel": "TL Câu 3a",
    "question": "Một quả bóng được ném theo phương ngang với vận tốc đầu v₀ = 10 m/s từ độ cao 20 m so với mặt đất. Lấy g = 10 m/s² và bỏ qua sức cản của không khí. a) Tính thời gian rơi của quả bóng (s).",
    "acceptedAnswers": [
      "2",
      "2 s",
      "2s"
    ],
    "displayAnswer": "2",
    "explanation": "Thời gian rơi của quả bóng: t = √(2h/g) = √(2·20/10) = 2 s."
  },
  {
    "id": "ip-de04-tl-03b",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần III",
    "partShort": "IP Đề 04 • TL",
    "type": "short",
    "numberLabel": "TL Câu 3b",
    "question": "Một quả bóng được ném theo phương ngang với vận tốc đầu v₀ = 10 m/s từ độ cao 20 m so với mặt đất. Lấy g = 10 m/s² và bỏ qua sức cản của không khí. b) Tính tốc độ của quả bóng ngay trước lúc chạm đất (m/s).",
    "acceptedAnswers": [
      "22,36",
      "22.36",
      "22,4",
      "22.4",
      "10√5",
      "10sqrt(5)",
      "22,36 m/s",
      "22.36 m/s",
      "10√5 m/s",
      "10√5 m/s ≈ 22,36 m/s"
    ],
    "displayAnswer": "22,36",
    "explanation": "Tốc độ ngay trước lúc chạm đất: v = √(v₀² + 2gh) = √(10² + 2·10·20) = 10√5 m/s ≈ 22,36 m/s."
  },
  {
    "id": "ip-de04-tl-04a",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần III",
    "partShort": "IP Đề 04 • TL",
    "type": "short",
    "numberLabel": "TL Câu 4a",
    "question": "Một quả cầu nặng 0,5 kg, có thể tích 2,5 dm³ được nhúng chìm trong nước. Khối lượng riêng của nước là 1000 kg/m³. Lấy g = 10 m/s². a) Tính lực đẩy Archimedes tác dụng lên vật (N).",
    "acceptedAnswers": [
      "25",
      "25 N",
      "25N"
    ],
    "displayAnswer": "25",
    "explanation": "Đổi V = 2,5 dm³ = 2,5·10⁻³ m³. Lực đẩy Archimedes tác dụng lên vật: F_A = ρgV = 1000·10·2,5·10⁻³ = 25 N."
  },
  {
    "id": "ip-de04-tl-04b",
    "testGroup": "ip-de-4",
    "part": "Đề 04 IPclass • THPT Bình Chiểu (TP HCM) • Phần III",
    "partShort": "IP Đề 04 • TL",
    "type": "short",
    "numberLabel": "TL Câu 4b",
    "question": "Một quả cầu nặng 0,5 kg, có thể tích 2,5 dm³ được nhúng chìm trong nước. Khối lượng riêng của nước là 1000 kg/m³. Lấy g = 10 m/s². b) Khi thả ra quả cầu chìm xuống đáy, lơ lửng trong nước hay nổi trên mặt nước? Vì sao?",
    "acceptedAnswers": [
      "nổi",
      "nổi trên mặt nước",
      "quả cầu nổi",
      "FA > P nên nổi",
      "Nổi trên mặt nước (vì F_A > P)"
    ],
    "displayAnswer": "nổi",
    "explanation": "Trọng lượng quả cầu: P = mg = 0,5·10 = 5 N. Vì F_A = 25 N > P = 5 N nên quả cầu nổi trên mặt nước."
  },
  {
    "id": "ip-de05-mc-01",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần I",
    "partShort": "IP Đề 05 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Các hình sau là các thao tác sử dụng các thiết bị điện, thao tác ở hình nào không gây nguy hiểm trong phòng thực hành?",
    "options": [
      {
        "key": "A",
        "text": "Hình 1."
      },
      {
        "key": "B",
        "text": "Hình 2."
      },
      {
        "key": "C",
        "text": "Hình 3."
      },
      {
        "key": "D",
        "text": "Hình 4."
      }
    ],
    "correctKey": "A",
    "explanation": "Hình 1 (bấm nút bật quạt qua vỏ/nút cách điện) an toàn; Hình 2 chạm chân phích, Hình 3 kéo dây khi rút phích và Hình 4 dây hở lõi đều gây nguy hiểm.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 536 130\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <g transform=\"translate(8,8)\">\n      <rect x=\"0\" y=\"0\" width=\"124\" height=\"114\" rx=\"8\" fill=\"#f0fdf4\" stroke=\"#86efac\"/>\n      <circle cx=\"62\" cy=\"40\" r=\"22\" fill=\"#e2e8f0\" stroke=\"#334155\" stroke-width=\"1.6\"/>\n      <line x1=\"62\" y1=\"62\" x2=\"62\" y2=\"86\" stroke=\"#334155\" stroke-width=\"3\"/>\n      <rect x=\"44\" y=\"84\" width=\"36\" height=\"10\" rx=\"3\" fill=\"#475569\"/>\n      <circle cx=\"56\" cy=\"89\" r=\"3\" fill=\"#16a34a\"/>\n      <text x=\"62\" y=\"106\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\">H1: Bật công tắc</text>\n    </g>\n    <g transform=\"translate(140,8)\">\n      <rect x=\"0\" y=\"0\" width=\"124\" height=\"114\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#fca5a5\"/>\n      <rect x=\"26\" y=\"42\" width=\"28\" height=\"26\" rx=\"4\" fill=\"#e2e8f0\" stroke=\"#334155\"/>\n      <rect x=\"64\" y=\"44\" width=\"30\" height=\"22\" rx=\"4\" fill=\"#334155\"/>\n      <line x1=\"54\" y1=\"50\" x2=\"64\" y2=\"50\" stroke=\"#94a3b8\" stroke-width=\"3\"/>\n      <line x1=\"54\" y1=\"60\" x2=\"64\" y2=\"60\" stroke=\"#94a3b8\" stroke-width=\"3\"/>\n      <text x=\"60\" y=\"34\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#dc2626\">Chạm chân kim loại!</text>\n      <text x=\"62\" y=\"106\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\">H2: Cắm phích</text>\n    </g>\n    <g transform=\"translate(272,8)\">\n      <rect x=\"0\" y=\"0\" width=\"124\" height=\"114\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#fca5a5\"/>\n      <rect x=\"20\" y=\"42\" width=\"24\" height=\"26\" rx=\"3\" fill=\"#e2e8f0\" stroke=\"#334155\"/>\n      <rect x=\"44\" y=\"46\" width=\"18\" height=\"18\" rx=\"3\" fill=\"#334155\"/>\n      <path d=\"M 62 55 Q 84 55 104 68\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"3.2\"/>\n      <text x=\"68\" y=\"36\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#dc2626\">Nắm kéo dây!</text>\n      <text x=\"62\" y=\"106\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\">H3: Rút phích</text>\n    </g>\n    <g transform=\"translate(404,8)\">\n      <rect x=\"0\" y=\"0\" width=\"124\" height=\"114\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#fca5a5\"/>\n      <line x1=\"20\" y1=\"56\" x2=\"48\" y2=\"56\" stroke=\"#1e293b\" stroke-width=\"6\"/>\n      <line x1=\"48\" y1=\"56\" x2=\"76\" y2=\"56\" stroke=\"#d97706\" stroke-width=\"2.2\"/>\n      <line x1=\"76\" y1=\"56\" x2=\"104\" y2=\"56\" stroke=\"#1e293b\" stroke-width=\"6\"/>\n      <text x=\"62\" y=\"38\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#dc2626\">Lõi đồng hở!</text>\n      <text x=\"62\" y=\"106\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"800\">H4: Dây bị sờn</text>\n    </g>\n  </svg></div>"
  },
  {
    "id": "ip-de05-mc-02",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần I",
    "partShort": "IP Đề 05 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Đo một đại lượng vật lí A ta được kết quả A = Ā ± ΔA. Sai số tỉ đối của phép đo là",
    "options": [
      {
        "key": "A",
        "text": "δA = (Ā + ΔA).100%."
      },
      {
        "key": "B",
        "text": "δA = Ā/ΔA.100%."
      },
      {
        "key": "C",
        "text": "δA = ΔA.Ā.100%."
      },
      {
        "key": "D",
        "text": "δA = ΔA/Ā.100%."
      }
    ],
    "correctKey": "D",
    "explanation": "Sai số tỉ đối của phép đo là tỉ số giữa sai số tuyệt đối và giá trị trung bình: δA = (ΔA / Ā)·100%."
  },
  {
    "id": "ip-de05-mc-03",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần I",
    "partShort": "IP Đề 05 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Một vật chuyển động thẳng biến đổi đều. Trong khoảng thời gian Δt, độ biến thiên vận tốc của vật là Δv. Gia tốc của vật là",
    "options": [
      {
        "key": "A",
        "text": "a = 1/Δv.Δt."
      },
      {
        "key": "B",
        "text": "a = Δt/Δv."
      },
      {
        "key": "C",
        "text": "a = Δv.Δt."
      },
      {
        "key": "D",
        "text": "a = Δv/Δt."
      }
    ],
    "correctKey": "D",
    "explanation": "Gia tốc đặc trưng cho độ biến thiên vận tốc theo thời gian: a = Δv / Δt."
  },
  {
    "id": "ip-de05-mc-04",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần I",
    "partShort": "IP Đề 05 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Nếu một vật không chịu tác dụng của lực nào hoặc chịu tác dụng của các lực có hợp lực bằng không, thì vật đang chuyển động sẽ",
    "options": [
      {
        "key": "A",
        "text": "chuyển động thẳng chậm dần đều."
      },
      {
        "key": "B",
        "text": "chuyển động thẳng nhanh dần đều."
      },
      {
        "key": "C",
        "text": "chuyển động thẳng đều."
      },
      {
        "key": "D",
        "text": "dừng lại ngay."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định luật I Newton, nếu hợp lực tác dụng lên vật bằng 0 thì vật đang chuyển động sẽ tiếp tục chuyển động thẳng đều."
  },
  {
    "id": "ip-de05-mc-05",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần I",
    "partShort": "IP Đề 05 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Khi ngồi trên ô tô, tàu lượn cao tốc, hoặc máy bay, hành khách luôn được nhắc nhở thắt dây an toàn. Vì khi vận tốc của các phương tiện thay đổi đột ngột thì hành khách có thể bị va đập hoặc ngã, tai nạn. Điều này được giải thích dựa vào khái niệm nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Quán tính của một vật."
      },
      {
        "key": "B",
        "text": "Hình dạng của một vật."
      },
      {
        "key": "C",
        "text": "Kích thước của một vật."
      },
      {
        "key": "D",
        "text": "Khối lượng của một vật."
      }
    ],
    "correctKey": "A",
    "explanation": "Do quán tính, khi xe thay đổi vận tốc đột ngột, cơ thể hành khách có xu hướng bảo toàn vận tốc cũ nên dễ bị lao về phía trước hoặc va đập.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 300 165\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"18\" y=\"20\" width=\"264\" height=\"135\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.8\"/>\n    <rect x=\"52\" y=\"46\" width=\"52\" height=\"82\" rx=\"8\" fill=\"#94a3b8\"/>\n    <rect x=\"196\" y=\"46\" width=\"52\" height=\"82\" rx=\"8\" fill=\"#94a3b8\"/>\n    <circle cx=\"78\" cy=\"64\" r=\"14\" fill=\"#fde68a\" stroke=\"#0f172a\"/>\n    <circle cx=\"222\" cy=\"64\" r=\"14\" fill=\"#fde68a\" stroke=\"#0f172a\"/>\n    <line x1=\"60\" y1=\"84\" x2=\"98\" y2=\"122\" stroke=\"#0f172a\" stroke-width=\"5\"/>\n    <line x1=\"204\" y1=\"84\" x2=\"242\" y2=\"122\" stroke=\"#0f172a\" stroke-width=\"5\"/>\n    <text x=\"150\" y=\"146\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#1e293b\">Thắt dây an toàn trên ô tô</text>\n  </svg></div>"
  },
  {
    "id": "ip-de05-mc-06",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần I",
    "partShort": "IP Đề 05 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Đại lượng đặc trưng cho mức quán tính của vật là",
    "options": [
      {
        "key": "A",
        "text": "lực."
      },
      {
        "key": "B",
        "text": "vận tốc."
      },
      {
        "key": "C",
        "text": "khối lượng."
      },
      {
        "key": "D",
        "text": "gia tốc."
      }
    ],
    "correctKey": "C",
    "explanation": "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật."
  },
  {
    "id": "ip-de05-mc-07",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần I",
    "partShort": "IP Đề 05 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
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
        "text": "F⃗_AB = 1/F⃗_BA."
      },
      {
        "key": "D",
        "text": "F⃗_AB = -1/F⃗_BA."
      }
    ],
    "correctKey": "B",
    "explanation": "Theo định luật III Newton, lực và phản lực có cùng giá, cùng độ lớn nhưng ngược chiều: F⃗_AB = -F⃗_BA."
  },
  {
    "id": "ip-de05-mc-08",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần I",
    "partShort": "IP Đề 05 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Khi đóng đinh thì lực do búa tác dụng vào đinh và phản lực của đinh tác dụng lên búa không có đặc điểm nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Cùng giá."
      },
      {
        "key": "B",
        "text": "Ngược chiều."
      },
      {
        "key": "C",
        "text": "Cùng độ lớn."
      },
      {
        "key": "D",
        "text": "Là hai lực cân bằng."
      }
    ],
    "correctKey": "D",
    "explanation": "Lực và phản lực là cặp lực trực đối đặt vào hai vật khác nhau (đinh và búa) nên không phải là hai lực cân bằng.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 300 155\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"45\" y1=\"134\" x2=\"255\" y2=\"134\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"51\" y1=\"134\" x2=\"45\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"61\" y1=\"134\" x2=\"55\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"71\" y1=\"134\" x2=\"65\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"81\" y1=\"134\" x2=\"75\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"91\" y1=\"134\" x2=\"85\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"101\" y1=\"134\" x2=\"95\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"111\" y1=\"134\" x2=\"105\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"121\" y1=\"134\" x2=\"115\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"131\" y1=\"134\" x2=\"125\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"141\" y1=\"134\" x2=\"135\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"151\" y1=\"134\" x2=\"145\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"161\" y1=\"134\" x2=\"155\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"171\" y1=\"134\" x2=\"165\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"181\" y1=\"134\" x2=\"175\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"191\" y1=\"134\" x2=\"185\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"201\" y1=\"134\" x2=\"195\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"211\" y1=\"134\" x2=\"205\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"221\" y1=\"134\" x2=\"215\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"231\" y1=\"134\" x2=\"225\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"241\" y1=\"134\" x2=\"235\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <rect x=\"58\" y=\"110\" width=\"184\" height=\"24\" rx=\"2\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"1.6\"/>\n    <line x1=\"150\" y1=\"74\" x2=\"150\" y2=\"112\" stroke=\"#475569\" stroke-width=\"4.5\"/>\n    <polygon points=\"145,74 155,74 150,70\" fill=\"#475569\"/>\n    <rect x=\"128\" y=\"40\" width=\"44\" height=\"20\" rx=\"3\" fill=\"#334155\"/>\n    <line x1=\"172\" y1=\"50\" x2=\"246\" y2=\"38\" stroke=\"#92400e\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n    <line x1=\"150.0\" y1=\"18.0\" x2=\"150.0\" y2=\"33.0\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><polygon points=\"150.0,38.0 146.2,30.0 153.8,30.0\" fill=\"#dc2626\"/>\n  </svg></div>"
  },
  {
    "id": "ip-de05-mc-09",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần I",
    "partShort": "IP Đề 05 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một vật có khối lượng 200 g đặt tại nơi có gia tốc rơi tự do g = 9,8 m/s². Trọng lực tác dụng lên vật có độ lớn là",
    "options": [
      {
        "key": "A",
        "text": "2 N."
      },
      {
        "key": "B",
        "text": "1,96 N."
      },
      {
        "key": "C",
        "text": "0,20 N."
      },
      {
        "key": "D",
        "text": "10 N."
      }
    ],
    "correctKey": "B",
    "explanation": "Đổi m = 200 g = 0,2 kg. Trọng lượng P = mg = 0,2·9,8 = 1,96 N."
  },
  {
    "id": "ip-de05-mc-10",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần I",
    "partShort": "IP Đề 05 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Một máy bay đang bay theo hướng Nam với vận tốc 180 m/s thì bị gió từ hướng Bắc thổi vào với vận tốc 20 m/s. Vận tốc của máy bay khi có gió là",
    "options": [
      {
        "key": "A",
        "text": "200 m/s."
      },
      {
        "key": "B",
        "text": "160 m/s."
      },
      {
        "key": "C",
        "text": "181,1 m/s."
      },
      {
        "key": "D",
        "text": "178,9 m/s."
      }
    ],
    "correctKey": "A",
    "explanation": "Gió từ hướng Bắc thổi theo hướng Nam, cùng chiều bay của máy bay nên v = 180 + 20 = 200 m/s."
  },
  {
    "id": "ip-de05-mc-11",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần I",
    "partShort": "IP Đề 05 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Một quả bóng được cầu thủ đá bay đi với vận tốc ban đầu 30 m/s hướng lên theo phương xiên góc 30° so với phương nằm ngang. Vận tốc ban đầu của quả bóng theo phương thẳng đứng có độ lớn là",
    "options": [
      {
        "key": "A",
        "text": "15√3 m/s."
      },
      {
        "key": "B",
        "text": "15 m/s."
      },
      {
        "key": "C",
        "text": "15√2 m/s."
      },
      {
        "key": "D",
        "text": "30 m/s."
      }
    ],
    "correctKey": "B",
    "explanation": "Thành phần vận tốc ban đầu theo phương thẳng đứng: v₀y = v₀·sin(30°) = 30·0,5 = 15 m/s."
  },
  {
    "id": "ip-de05-mc-12",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần I",
    "partShort": "IP Đề 05 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Đẩy một xe trở hàng cho nó chuyển động. Nếu lực tác dụng lên xe không đổi nhưng khối lượng của xe tăng lên 2 lần thì độ lớn gia tốc của xe",
    "options": [
      {
        "key": "A",
        "text": "tăng 2 lần."
      },
      {
        "key": "B",
        "text": "giảm 2 lần."
      },
      {
        "key": "C",
        "text": "không đổi."
      },
      {
        "key": "D",
        "text": "tăng 4 lần."
      }
    ],
    "correctKey": "B",
    "explanation": "Theo định luật II Newton a = F/m, khi F không đổi và m tăng 2 lần thì gia tốc a giảm 2 lần.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 310 165\" class=\"w-full max-w-[310px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"30\" y1=\"148\" x2=\"280\" y2=\"148\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"36\" y1=\"148\" x2=\"30\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"46\" y1=\"148\" x2=\"40\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"148\" x2=\"50\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"66\" y1=\"148\" x2=\"60\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"148\" x2=\"70\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"148\" x2=\"80\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"148\" x2=\"90\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"148\" x2=\"100\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"148\" x2=\"110\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"148\" x2=\"120\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"148\" x2=\"130\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"148\" x2=\"140\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"148\" x2=\"150\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"148\" x2=\"160\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"148\" x2=\"170\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"148\" x2=\"180\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"148\" x2=\"190\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"148\" x2=\"200\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"148\" x2=\"210\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"226\" y1=\"148\" x2=\"220\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"148\" x2=\"230\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"246\" y1=\"148\" x2=\"240\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"256\" y1=\"148\" x2=\"250\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"266\" y1=\"148\" x2=\"260\" y2=\"156\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <polygon points=\"155,74 242,74 232,122 166,122\" fill=\"#e2e8f0\" stroke=\"#334155\" stroke-width=\"2\"/>\n    <line x1=\"145\" y1=\"68\" x2=\"166\" y2=\"128\" stroke=\"#334155\" stroke-width=\"3\"/>\n    <circle cx=\"172\" cy=\"140\" r=\"8\" fill=\"#0f172a\"/>\n    <circle cx=\"228\" cy=\"140\" r=\"8\" fill=\"#0f172a\"/>\n    <circle cx=\"98\" cy=\"60\" r=\"12\" fill=\"#fde68a\" stroke=\"#0f172a\"/>\n    <line x1=\"98\" y1=\"72\" x2=\"108\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n    <line x1=\"102\" y1=\"84\" x2=\"145\" y2=\"68\" stroke=\"#2563eb\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n    <line x1=\"108\" y1=\"108\" x2=\"88\" y2=\"148\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <line x1=\"108\" y1=\"108\" x2=\"122\" y2=\"148\" stroke=\"#1e293b\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n  </svg></div>"
  },
  {
    "id": "ip-de05-tf-01",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần II",
    "partShort": "IP Đề 05 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Hình bên là một phần đồ thị vận tốc – thời gian của một ô tô chạy thử.",
    "items": [
      {
        "label": "a)",
        "statement": "Từ thời điểm t = 0 đến thời điểm t = 10 s, ô tô chuyển động thẳng đều.",
        "answer": "S"
      },
      {
        "label": "b)",
        "statement": "Từ thời điểm t = 10 s đến thời điểm t = 30 s, ô tô đứng yên.",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Gia tốc của ô tô trong 10 s đầu tiên là 1,5 m/s².",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Quãng đường ô tô đi được trong 30 s đầu tiên là 375 m.",
        "answer": "Đ"
      }
    ],
    "explanation": "a) Sai: từ 0 đến 10 s vận tốc tăng đều nên chuyển động thẳng nhanh dần đều. b) Sai: từ 10 s đến 30 s vận tốc không đổi 15 m/s nên chuyển động thẳng đều. c) Đúng: a = (15 - 0)/10 = 1,5 m/s². d) Đúng: s = ½·10·15 + (30 - 10)·15 = 75 + 300 = 375 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"127.1\" y1=\"22\" x2=\"127.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"281.2\" y1=\"22\" x2=\"281.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"49.3\" x2=\"312\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"127.1\" y1=\"183.0\" x2=\"127.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"127.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"281.2\" y1=\"183.0\" x2=\"281.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"281.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"47.0\" y1=\"49.3\" x2=\"53.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">15</text><line x1=\"127.1\" y1=\"49.3\" x2=\"127.1\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"127.1\" y1=\"49.3\" x2=\"50.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"281.2\" y1=\"49.3\" x2=\"281.2\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"281.2\" y1=\"49.3\" x2=\"50.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 127.1,49.3 281.2,49.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"127.1\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"281.2\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de05-tf-02",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần II",
    "partShort": "IP Đề 05 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Từ độ cao 20 m so với mặt đất, người ta ném một hòn đá theo phương nằm ngang với vận tốc 15 m/s. Bỏ qua sức cản của không khí. Lấy g = 10 m/s².",
    "items": [
      {
        "label": "a)",
        "statement": "Quỹ đạo chuyển động của hòn đá là một phần của parabol.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Theo phương nằm ngang, hòn đá chuyển động thẳng đều với vận tốc 15 m/s.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Thời gian chuyển động của hòn đá là 4 s.",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Nếu tăng tốc độ ban đầu của hòn đá thì thời gian chuyển động của hòn đá tăng.",
        "answer": "S"
      }
    ],
    "explanation": "a) Đúng: quỹ đạo ném ngang là một nhánh parabol. b) Đúng: theo phương ngang không có lực tác dụng nên v_x = v₀ = 15 m/s không đổi. c) Sai: t = √(2h/g) = √(2·20/10) = 2 s. d) Sai: thời gian rơi chỉ phụ thuộc độ cao h và g, không phụ thuộc v₀."
  },
  {
    "id": "ip-de05-tl-01",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần III",
    "partShort": "IP Đề 05 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1",
    "question": "Phát biểu định luật 2 Newton. Viết biểu thức của định luật.",
    "acceptedAnswers": [
      "F = ma",
      "a = F/m",
      "F⃗ = ma⃗",
      "a⃗ = F⃗/m",
      "a⃗ = F⃗/m hay F⃗ = ma⃗"
    ],
    "displayAnswer": "F = ma",
    "explanation": "Định luật 2 Newton: Gia tốc của một vật có cùng hướng với lực tác dụng lên vật. Độ lớn của gia tốc tỉ lệ thuận với độ lớn của lực và tỉ lệ nghịch với khối lượng của vật. Biểu thức: a⃗ = F⃗/m hay F⃗ = ma⃗."
  },
  {
    "id": "ip-de05-tl-02a",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần III",
    "partShort": "IP Đề 05 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2a",
    "question": "Một trái dừa rơi từ trên cây xuống, khi chạm đất nó có vận tốc là 20 m/s. Bỏ qua lực cản không khí, lấy g = 10 m/s². a) Tính thời gian rơi của trái dừa (s).",
    "acceptedAnswers": [
      "2",
      "2 s",
      "2s"
    ],
    "displayAnswer": "2",
    "explanation": "Thời gian rơi của trái dừa: v = g·t ⇒ t = v/g = 20/10 = 2 s."
  },
  {
    "id": "ip-de05-tl-02b",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần III",
    "partShort": "IP Đề 05 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2b",
    "question": "Một trái dừa rơi từ trên cây xuống, khi chạm đất nó có vận tốc là 20 m/s. Bỏ qua lực cản không khí, lấy g = 10 m/s². b) Tính độ cao của trái dừa trước khi rơi (m).",
    "acceptedAnswers": [
      "20",
      "20 m",
      "20m"
    ],
    "displayAnswer": "20",
    "explanation": "Độ cao của trái dừa trước khi rơi: h = ½gt² = ½·10·2² = 20 m."
  },
  {
    "id": "ip-de05-tl-03a",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần III",
    "partShort": "IP Đề 05 • TL",
    "type": "short",
    "numberLabel": "TL Câu 3a",
    "question": "Một xe bán tải khối lượng 2,5 tấn đang di chuyển với tốc độ 10 m/s thì đi vào đường cao tốc, người lái xe cho xe tăng tốc chuyển động thẳng nhanh dần đều, sau khi tăng tốc được 10 s thì xe đạt tốc độ 20 m/s. Biết lực cản tác dụng lên ô tô là 1200 N. a) Tính gia tốc của xe (m/s²).",
    "acceptedAnswers": [
      "1",
      "1 m/s²"
    ],
    "displayAnswer": "1",
    "explanation": "Gia tốc của xe: a = (v - v₀)/t = (20 - 10)/10 = 1 m/s²."
  },
  {
    "id": "ip-de05-tl-03b",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần III",
    "partShort": "IP Đề 05 • TL",
    "type": "short",
    "numberLabel": "TL Câu 3b",
    "question": "Một xe bán tải khối lượng 2,5 tấn đang di chuyển với tốc độ 10 m/s thì đi vào đường cao tốc, người lái xe cho xe tăng tốc chuyển động thẳng nhanh dần đều, sau khi tăng tốc được 10 s thì xe đạt tốc độ 20 m/s. Biết lực cản tác dụng lên ô tô là 1200 N. b) Tính lực phát động giúp xe tăng tốc (N).",
    "acceptedAnswers": [
      "3700",
      "3700 N",
      "3700N"
    ],
    "displayAnswer": "3700",
    "explanation": "Đổi m = 2,5 tấn = 2500 kg. Theo định luật 2 Newton: F_pđ - F_c = ma ⇒ F_pđ = ma + F_c = 2500·1 + 1200 = 3700 N."
  },
  {
    "id": "ip-de05-tl-03c",
    "testGroup": "ip-de-5",
    "part": "Đề 05 IPclass • Sở GD&ĐT Bắc Ninh (2024) • Phần III",
    "partShort": "IP Đề 05 • TL",
    "type": "short",
    "numberLabel": "TL Câu 3c",
    "question": "Một xe bán tải khối lượng 2,5 tấn đang chạy với tốc độ 20 m/s, người lái xe phát hiện xe phía trước dừng lại do gặp sự cố nên đã hãm phanh để tăng lực cản. Biết khoảng cách giữa hai xe là 55 m. Tính lực cản tối thiểu để xe có thể dừng lại an toàn (N), giả thiết khi đạp phanh lực phát động bằng không.",
    "acceptedAnswers": [
      "9090",
      "9090 N",
      "9091",
      "9090,9",
      "9090.9",
      "≈ 9090 N"
    ],
    "displayAnswer": "9090",
    "explanation": "Để dừng an toàn, quãng đường tối đa là s = 55 m. Từ v² - v₀² = 2as ⇒ a = (0 - 20²)/(2·55) = -40/11 m/s². Theo định luật 2 Newton: -F_c = ma ⇒ F_c = 2500·(40/11) ≈ 9090 N."
  },
  {
    "id": "ip-de06-mc-01",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Trong các cách viết công thức của định luật II Newton sau đây, cách viết nào đúng?",
    "options": [
      {
        "key": "A",
        "text": "-F⃗ = ma⃗."
      },
      {
        "key": "B",
        "text": "F⃗ = -ma⃗."
      },
      {
        "key": "C",
        "text": "F⃗ = ma⃗."
      },
      {
        "key": "D",
        "text": "F⃗ = ma."
      }
    ],
    "correctKey": "C",
    "explanation": "Biểu thức vectơ đúng của định luật II Newton là F⃗ = ma⃗."
  },
  {
    "id": "ip-de06-mc-02",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Nhận xét nào sau đây là sai?",
    "options": [
      {
        "key": "A",
        "text": "Vectơ gia tốc rơi tự do có phương thẳng đứng, hướng xuống."
      },
      {
        "key": "B",
        "text": "Gia tốc rơi tự do thay đổi theo vĩ độ."
      },
      {
        "key": "C",
        "text": "Tại cùng một nơi trên Trái Đất gia tốc rơi tự do không đổi."
      },
      {
        "key": "D",
        "text": "Gia tốc rơi tự do là 9,81 m/s² tại mọi nơi."
      }
    ],
    "correctKey": "D",
    "explanation": "Gia tốc rơi tự do g phụ thuộc vào vĩ độ địa lí và độ cao, không phải là 9,81 m/s² tại mọi nơi."
  },
  {
    "id": "ip-de06-mc-03",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Đồ thị độ dịch chuyển – thời gian trong chuyển động thẳng đều của một vật có dạng nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Đường thẳng nằm ngang."
      },
      {
        "key": "B",
        "text": "Đường tròn."
      },
      {
        "key": "C",
        "text": "Đường thẳng xiên góc."
      },
      {
        "key": "D",
        "text": "Đường cong parabol."
      }
    ],
    "correctKey": "C",
    "explanation": "Trong chuyển động thẳng đều, d = v·t (hoặc d = d₀ + vt) với v ≠ 0 nên đồ thị d – t là một đường thẳng xiên góc."
  },
  {
    "id": "ip-de06-mc-04",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Định luật 1 Newton được áp dụng trong trường hợp nào dưới đây?",
    "options": [
      {
        "key": "A",
        "text": "Một máy bay đang hạ cánh."
      },
      {
        "key": "B",
        "text": "Một chiếc thang máy đang di chuyển lên."
      },
      {
        "key": "C",
        "text": "Một chiếc xe đang tăng tốc."
      },
      {
        "key": "D",
        "text": "Một vật đứng yên trên mặt đất."
      }
    ],
    "correctKey": "D",
    "explanation": "Định luật I Newton áp dụng cho vật có hợp lực tác dụng bằng 0 (đứng yên hoặc chuyển động thẳng đều), ví dụ vật đứng yên trên mặt đất."
  },
  {
    "id": "ip-de06-mc-05",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Vectơ gia tốc của chuyển động thẳng biến đổi đều",
    "options": [
      {
        "key": "A",
        "text": "có phương vuông góc với vectơ vận tốc."
      },
      {
        "key": "B",
        "text": "ngược hướng với vectơ vận tốc."
      },
      {
        "key": "C",
        "text": "có độ lớn không đổi."
      },
      {
        "key": "D",
        "text": "cùng hướng với vectơ vận tốc."
      }
    ],
    "correctKey": "C",
    "explanation": "Chuyển động thẳng biến đổi đều có vectơ gia tốc không đổi về cả hướng và độ lớn (có thể cùng hướng hoặc ngược hướng vận tốc tùy nhanh dần hay chậm dần)."
  },
  {
    "id": "ip-de06-mc-06",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Cho hai lực đồng quy có độ lớn bằng 7 N và 11 N. Giá trị của hợp lực có thể là giá trị nào trong các giá trị sau đây?",
    "options": [
      {
        "key": "A",
        "text": "15 N."
      },
      {
        "key": "B",
        "text": "2 N."
      },
      {
        "key": "C",
        "text": "19 N."
      },
      {
        "key": "D",
        "text": "3 N."
      }
    ],
    "correctKey": "A",
    "explanation": "Độ lớn hợp lực thỏa mãn |F₁ - F₂| ≤ F ≤ F₁ + F₂ ⇔ 4 N ≤ F ≤ 18 N. Trong các đáp án chỉ có 15 N thỏa mãn."
  },
  {
    "id": "ip-de06-mc-07",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Chọn phát biểu đúng khi nói về quãng đường đi được. Quãng đường",
    "options": [
      {
        "key": "A",
        "text": "có thể âm, có thể dương."
      },
      {
        "key": "B",
        "text": "là đại lượng vô hướng."
      },
      {
        "key": "C",
        "text": "luôn âm."
      },
      {
        "key": "D",
        "text": "là một đại lượng vectơ."
      }
    ],
    "correctKey": "B",
    "explanation": "Quãng đường đi được là đại lượng vô hướng, luôn không âm."
  },
  {
    "id": "ip-de06-mc-08",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Một vật được ném với vận tốc 12 m/s từ mặt đất, với góc ném α = 30° so với mặt phẳng ngang. Lấy g = 10 m/s². Coi sức cản không khí không đáng kể. Vật đạt đến độ cao cực đại là",
    "options": [
      {
        "key": "A",
        "text": "3,6 m."
      },
      {
        "key": "B",
        "text": "9,8 m."
      },
      {
        "key": "C",
        "text": "1,8 m."
      },
      {
        "key": "D",
        "text": "7,2 m."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ cao cực đại: H = (v₀²·sin²α)/(2g) = (12²·sin²30°)/(2·10) = (144·0,25)/20 = 1,8 m."
  },
  {
    "id": "ip-de06-mc-09",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một vật được ném ngang từ độ cao h với vận tốc v₀ nào đó. Bỏ qua sức cản của không khí. Thời gian vật rơi đến mặt đất (t) là",
    "options": [
      {
        "key": "A",
        "text": "√(h/2g)."
      },
      {
        "key": "B",
        "text": "√(v₀/g)."
      },
      {
        "key": "C",
        "text": "√(h/g)."
      },
      {
        "key": "D",
        "text": "√(2h/g)."
      }
    ],
    "correctKey": "D",
    "explanation": "Thời gian rơi của vật ném ngang từ độ cao h là t = √(2h/g)."
  },
  {
    "id": "ip-de06-mc-10",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Chuyển động thẳng chậm dần đều là chuyển động",
    "options": [
      {
        "key": "A",
        "text": "thẳng, có độ lớn vận tốc giảm đều theo thời gian."
      },
      {
        "key": "B",
        "text": "cong, tốc độ giảm đều theo thời gian."
      },
      {
        "key": "C",
        "text": "cong, tốc độ tăng đều theo thời gian."
      },
      {
        "key": "D",
        "text": "thẳng, có độ lớn vận tốc tăng đều theo thời gian."
      }
    ],
    "correctKey": "A",
    "explanation": "Chuyển động thẳng chậm dần đều có quỹ đạo là đường thẳng và độ lớn vận tốc giảm đều theo thời gian."
  },
  {
    "id": "ip-de06-mc-11",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Khối lượng được định nghĩa là đại lượng",
    "options": [
      {
        "key": "A",
        "text": "đặc trưng cho mức quán tính của vật."
      },
      {
        "key": "B",
        "text": "tùy thuộc vào lượng vật chất chứa trong vật."
      },
      {
        "key": "C",
        "text": "đặc trưng cho sự biến thiên nhanh hay chậm của vận tốc."
      },
      {
        "key": "D",
        "text": "đặc trưng cho sự nặng hay nhẹ của vật."
      }
    ],
    "correctKey": "A",
    "explanation": "Khối lượng của một vật là đại lượng đặc trưng cho mức quán tính của vật."
  },
  {
    "id": "ip-de06-mc-12",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Quỹ đạo chuyển động của vật ném ngang là một",
    "options": [
      {
        "key": "A",
        "text": "đường xoáy ốc."
      },
      {
        "key": "B",
        "text": "nhánh parabol."
      },
      {
        "key": "C",
        "text": "đường tròn."
      },
      {
        "key": "D",
        "text": "đường thẳng."
      }
    ],
    "correctKey": "B",
    "explanation": "Phương trình quỹ đạo y = (g / (2v₀²))x² là một nhánh parabol."
  },
  {
    "id": "ip-de06-mc-13",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Độ lớn của hợp lực hai lực đồng quy hợp với nhau góc α là",
    "options": [
      {
        "key": "A",
        "text": "F = √(F₁² + F₂² - 2F₁ F₂ cosα)."
      },
      {
        "key": "B",
        "text": "F = √(F₁² + F₂² + 2F₁ F₂)."
      },
      {
        "key": "C",
        "text": "F = √(F₁² + F₂² + 2F₁ F₂ cosα)."
      },
      {
        "key": "D",
        "text": "F = √(F₁² + F₂² + F₁ F₂ cosα)."
      }
    ],
    "correctKey": "C",
    "explanation": "Áp dụng quy tắc hình bình hành: F = √(F₁² + F₂² + 2F₁F₂cosα)."
  },
  {
    "id": "ip-de06-mc-14",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần I",
    "partShort": "IP Đề 06 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Công thức tính vận tốc trong chuyển động thẳng biến đổi đều là",
    "options": [
      {
        "key": "A",
        "text": "v₀ = v + at."
      },
      {
        "key": "B",
        "text": "v = v₀ t + 1/2at²."
      },
      {
        "key": "C",
        "text": "v = s/t."
      },
      {
        "key": "D",
        "text": "v = v₀ + at."
      }
    ],
    "correctKey": "D",
    "explanation": "Công thức vận tốc theo thời gian của chuyển động thẳng biến đổi đều: v = v₀ + at."
  },
  {
    "id": "ip-de06-tf-01",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần II",
    "partShort": "IP Đề 06 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Đồ thị ở dưới mô tả sự thay đổi vận tốc theo thời gian trong chuyển động của một vật.",
    "items": [
      {
        "label": "a)",
        "statement": "Vật chuyển động nhanh dần đều từ lúc bắt đầu đến 3 s.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Trong khoảng thời gian từ 3 s đến 5 s, vật chuyển động chậm dần đều.",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Gia tốc chuyển động của vật từ 4 s đến 5 s là 5 m/s².",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Quãng đường đi được từ 3 s đến 5 s là 37,5 m.",
        "answer": "Đ"
      }
    ],
    "explanation": "a) Đúng: v tăng đều từ 0 đến 20 m/s. b) Sai: từ 3 s đến 4 s vật chuyển động thẳng đều (v = 20 m/s), từ 4 s đến 5 s mới chậm dần đều. c) Sai: a = (15 - 20)/(5 - 4) = -5 m/s². d) Đúng: s = 20·(4 - 3) + ½·(20 + 15)·(5 - 4) = 20 + 17,5 = 37,5 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"185.5\" y1=\"22\" x2=\"185.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"230.7\" y1=\"22\" x2=\"230.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"275.9\" y1=\"22\" x2=\"275.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"83.5\" x2=\"312\" y2=\"83.5\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"49.3\" x2=\"312\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"185.5\" y1=\"183.0\" x2=\"185.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"185.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">3</text><line x1=\"230.7\" y1=\"183.0\" x2=\"230.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"230.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"275.9\" y1=\"183.0\" x2=\"275.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"275.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">5</text><line x1=\"47.0\" y1=\"83.5\" x2=\"53.0\" y2=\"83.5\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"87.0\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">15</text><line x1=\"47.0\" y1=\"49.3\" x2=\"53.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"185.5\" y1=\"49.3\" x2=\"185.5\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"185.5\" y1=\"49.3\" x2=\"50.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"230.7\" y1=\"49.3\" x2=\"230.7\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"230.7\" y1=\"49.3\" x2=\"50.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"275.9\" y1=\"83.5\" x2=\"275.9\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"275.9\" y1=\"83.5\" x2=\"50.0\" y2=\"83.5\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 185.5,49.3 230.7,49.3 275.9,83.5\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"185.5\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"230.7\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"275.9\" cy=\"83.5\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de06-tf-02",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần II",
    "partShort": "IP Đề 06 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Một xe tải chở hàng có tổng khối lượng xe và hàng hóa là 4 tấn, khởi hành với gia tốc 0,3 m/s². Khi không chở hàng, xe tải khởi hành với gia tốc 0,6 m/s². Biết rằng hợp lực tác dụng lên xe tải trong hai trường hợp đều bằng nhau.",
    "items": [
      {
        "label": "a)",
        "statement": "Mức quán tính của xe lúc không chở hàng lớn hơn lúc xe chở hàng.",
        "answer": "S"
      },
      {
        "label": "b)",
        "statement": "Khối lượng của xe lúc không chở hàng hóa là 2 tấn.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Lúc xe tải chở hàng thì hợp lực tác dụng lên xe có độ lớn bằng 1000 N.",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Hợp lực tác dụng lên xe tải được xác định bằng công thức F⃗_hl = ma⃗.",
        "answer": "Đ"
      }
    ],
    "explanation": "a) Sai: khối lượng không chở hàng nhỏ hơn nên mức quán tính nhỏ hơn. b) Đúng: m₁a₁ = m₂a₂ ⇒ 4·0,3 = m₂·0,6 ⇒ m₂ = 2 tấn. c) Sai: F = m₁a₁ = 4000·0,3 = 1200 N. d) Đúng: theo định luật II Newton F⃗_hl = ma⃗."
  },
  {
    "id": "ip-de06-sh-01",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần III",
    "partShort": "IP Đề 06 • TLN",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Một vật chịu 4 lực tác dụng. Lực F₁ = 30 N hướng về phía Đông, lực F₂ = 50 N hướng về phía Bắc, lực F₃ = 60 N hướng về phía Tây và lực F₄ = 90 N hướng về phía Nam. Độ lớn của hợp lực tác dụng lên vật là bao nhiêu N?",
    "acceptedAnswers": [
      "50",
      "50 N",
      "50N"
    ],
    "displayAnswer": "50",
    "explanation": "Hợp lực theo phương Đông–Tây: F_x = |60 - 30| = 30 N (hướng Tây). Hợp lực theo phương Bắc–Nam: F_y = |90 - 50| = 40 N (hướng Nam). Hợp lực tổng: F = √(30² + 40²) = 50 N."
  },
  {
    "id": "ip-de06-sh-02",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần III",
    "partShort": "IP Đề 06 • TLN",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Một chiếc ô tô có khối lượng 5 tấn đang chạy thì bị hãm phanh chuyển động thẳng chậm dần đều. Sau 2,5 s thì dừng lại và đã đi được 12 m kể từ lúc vừa hãm phanh. Độ lớn lực hãm phanh có giá trị bằng bao nhiêu (kết quả tính theo đơn vị 10³ N, làm tròn kết quả đến chữ số hàng phần chục)?",
    "acceptedAnswers": [
      "19,2",
      "19.2"
    ],
    "displayAnswer": "19,2",
    "explanation": "Từ s = ½|a|t² ⇒ |a| = 2s/t² = 2·12 / 2,5² = 3,84 m/s². Lực hãm phanh: F = m|a| = 5000·3,84 = 19 200 N = 19,2·10³ N."
  },
  {
    "id": "ip-de06-sh-03",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần III",
    "partShort": "IP Đề 06 • TLN",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Một vật đứng yên dưới tác dụng của ba lực 12 N, 16 N và 20 N. Nếu ngừng tác dụng lực 20 N lên vật thì hợp lực của hai lực còn lại tác dụng lên vật có độ lớn bằng bao nhiêu N?",
    "acceptedAnswers": [
      "20",
      "20 N",
      "20N"
    ],
    "displayAnswer": "20",
    "explanation": "Vật đứng yên cân bằng nên F⃗₁ + F⃗₂ + F⃗₃ = 0⃗ ⇒ |F⃗₁ + F⃗₂| = F₃ = 20 N."
  },
  {
    "id": "ip-de06-sh-04",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần III",
    "partShort": "IP Đề 06 • TLN",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Một xe đang chuyển động với vận tốc 36 km/h thì hãm phanh, chuyển động chậm dần đều, sau 20 s vận tốc là 18 km/h. Vận tốc của xe sau khi hãm được 30 s là bao nhiêu m/s (làm tròn kết quả đến chữ số hàng phần chục)?",
    "acceptedAnswers": [
      "2,5",
      "2.5"
    ],
    "displayAnswer": "2,5",
    "explanation": "Đổi v₀ = 36 km/h = 10 m/s; v₂₀ = 18 km/h = 5 m/s. Gia tốc a = (5 - 10)/20 = -0,25 m/s². Sau 30 s: v = 10 - 0,25·30 = 2,5 m/s."
  },
  {
    "id": "ip-de06-sh-05",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần III",
    "partShort": "IP Đề 06 • TLN",
    "type": "short",
    "numberLabel": "Câu 5",
    "question": "Từ mặt đất một vật được ném xiên lệch với phương ngang một góc α = 45° với vận tốc ban đầu là 20 m/s. lấy g = 10 m/s². Tầm bay cao của vật là bao nhiêu mét?",
    "acceptedAnswers": [
      "10",
      "10 m",
      "10m"
    ],
    "displayAnswer": "10",
    "explanation": "Tầm bay cao: H = (v₀²·sin²45°)/(2g) = (20²·0,5)/(2·10) = 10 m."
  },
  {
    "id": "ip-de06-sh-06",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • Phần III",
    "partShort": "IP Đề 06 • TLN",
    "type": "short",
    "numberLabel": "Câu 6",
    "question": "Một chiếc xe chạy 50 km đầu tiên với vận tốc 25 km/h; 70 km tiếp theo với tốc độ 35 km/h. Tính tốc độ trung bình của xe trong suốt quãng đường chuyển động theo đơn vị km/h, làm tròn kết quả đến chữ số hàng phần chục.",
    "acceptedAnswers": [
      "30",
      "30,0",
      "30.0"
    ],
    "displayAnswer": "30",
    "explanation": "t₁ = 50/25 = 2 h; t₂ = 70/35 = 2 h. Tốc độ trung bình: v_tb = (50 + 70)/(2 + 2) = 120/4 = 30 km/h."
  },
  {
    "id": "ip-de06-tl-01a",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • B. Tự luận",
    "partShort": "IP Đề 06 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1a",
    "question": "Một vật chuyển động thẳng có đồ thị (d – t) được mô tả như hình vẽ. a) Tính độ dịch chuyển của vật trong khoảng thời gian từ 1 s đến 3 s (m).",
    "acceptedAnswers": [
      "2",
      "2 m",
      "2m",
      "Δd = 2 m"
    ],
    "displayAnswer": "2",
    "explanation": "Từ đồ thị: tại t = 1 s có d₁ = 4 m; tại t = 3 s có d₃ = 6 m. Độ dịch chuyển Δd = d₃ - d₁ = 6 - 4 = 2 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"108.2\" y1=\"22\" x2=\"108.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"166.4\" y1=\"22\" x2=\"166.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"224.7\" y1=\"22\" x2=\"224.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"282.9\" y1=\"22\" x2=\"282.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"150.3\" x2=\"312\" y2=\"150.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"114.7\" x2=\"312\" y2=\"114.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"79.0\" x2=\"312\" y2=\"79.0\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"43.4\" x2=\"312\" y2=\"43.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (m)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"108.2\" y1=\"183.0\" x2=\"108.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"108.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1</text><line x1=\"166.4\" y1=\"183.0\" x2=\"166.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"166.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"224.7\" y1=\"183.0\" x2=\"224.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"224.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">3</text><line x1=\"282.9\" y1=\"183.0\" x2=\"282.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"282.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"47.0\" y1=\"150.3\" x2=\"53.0\" y2=\"150.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"153.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"47.0\" y1=\"114.7\" x2=\"53.0\" y2=\"114.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"118.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"47.0\" y1=\"79.0\" x2=\"53.0\" y2=\"79.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"82.5\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"47.0\" y1=\"43.4\" x2=\"53.0\" y2=\"43.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"46.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"166.4\" y1=\"43.4\" x2=\"166.4\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"166.4\" y1=\"43.4\" x2=\"50.0\" y2=\"43.4\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"282.9\" y1=\"114.7\" x2=\"282.9\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"282.9\" y1=\"114.7\" x2=\"50.0\" y2=\"114.7\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 166.4,43.4 224.7,79.0 282.9,114.7\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"166.4\" cy=\"43.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"224.7\" cy=\"79.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"282.9\" cy=\"114.7\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de06-tl-01b",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • B. Tự luận",
    "partShort": "IP Đề 06 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1b",
    "question": "Một vật chuyển động thẳng có đồ thị (d – t) được mô tả như hình vẽ. b) Tính vận tốc trong khoảng thời gian từ 2 s đến 4 s (m/s).",
    "acceptedAnswers": [
      "-2",
      "-2 m/s",
      "-2m/s",
      "v = -2 m/s"
    ],
    "displayAnswer": "-2",
    "explanation": "Tại t = 2 s có d₂ = 8 m; tại t = 4 s có d₄ = 4 m. Vận tốc v = (d₄ - d₂)/(4 - 2) = (4 - 8)/2 = -2 m/s.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"108.2\" y1=\"22\" x2=\"108.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"166.4\" y1=\"22\" x2=\"166.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"224.7\" y1=\"22\" x2=\"224.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"282.9\" y1=\"22\" x2=\"282.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"150.3\" x2=\"312\" y2=\"150.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"114.7\" x2=\"312\" y2=\"114.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"79.0\" x2=\"312\" y2=\"79.0\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"43.4\" x2=\"312\" y2=\"43.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (m)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"108.2\" y1=\"183.0\" x2=\"108.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"108.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1</text><line x1=\"166.4\" y1=\"183.0\" x2=\"166.4\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"166.4\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"224.7\" y1=\"183.0\" x2=\"224.7\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"224.7\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">3</text><line x1=\"282.9\" y1=\"183.0\" x2=\"282.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"282.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"47.0\" y1=\"150.3\" x2=\"53.0\" y2=\"150.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"153.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"47.0\" y1=\"114.7\" x2=\"53.0\" y2=\"114.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"118.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"47.0\" y1=\"79.0\" x2=\"53.0\" y2=\"79.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"82.5\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"47.0\" y1=\"43.4\" x2=\"53.0\" y2=\"43.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"46.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"166.4\" y1=\"43.4\" x2=\"166.4\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"166.4\" y1=\"43.4\" x2=\"50.0\" y2=\"43.4\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"282.9\" y1=\"114.7\" x2=\"282.9\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"282.9\" y1=\"114.7\" x2=\"50.0\" y2=\"114.7\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 166.4,43.4 224.7,79.0 282.9,114.7\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"166.4\" cy=\"43.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"224.7\" cy=\"79.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"282.9\" cy=\"114.7\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de06-tl-02a",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • B. Tự luận",
    "partShort": "IP Đề 06 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2a",
    "question": "Một xe đồ chơi chuyển động thẳng biến đổi đều có đồ thị vận tốc v theo thời gian t như hình vẽ. a) Tính gia tốc của xe trong 6 s đầu và mô tả chuyển động của xe.",
    "acceptedAnswers": [
      "-2",
      "-2 m/s²",
      "a = -2 m/s²"
    ],
    "displayAnswer": "-2",
    "explanation": "Gia tốc trong 6 s đầu: a = (0 - 8)/(4 - 0) = -2 m/s². Từ 0 đến 4 s xe chuyển động thẳng chậm dần đều theo chiều dương; tại t = 4 s xe dừng lại đổi chiều; từ 4 s đến 6 s xe chuyển động thẳng nhanh dần đều theo chiều âm.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"76.7\" y1=\"22\" x2=\"76.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"103.5\" y1=\"22\" x2=\"103.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"130.2\" y1=\"22\" x2=\"130.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"156.9\" y1=\"22\" x2=\"156.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"183.7\" y1=\"22\" x2=\"183.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"210.4\" y1=\"22\" x2=\"210.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"237.1\" y1=\"22\" x2=\"237.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"263.9\" y1=\"22\" x2=\"263.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"290.6\" y1=\"22\" x2=\"290.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"169.6\" x2=\"312\" y2=\"169.6\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"147.7\" x2=\"312\" y2=\"147.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"104.0\" x2=\"312\" y2=\"104.0\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"82.1\" x2=\"312\" y2=\"82.1\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"60.3\" x2=\"312\" y2=\"60.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"38.4\" x2=\"312\" y2=\"38.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"125.9\" x2=\"322\" y2=\"125.9\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,125.9 318,122.4 318,129.4\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"141.9\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"122.9\" x2=\"50.0\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"76.7\" y1=\"122.9\" x2=\"76.7\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"76.7\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1</text><line x1=\"103.5\" y1=\"122.9\" x2=\"103.5\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"103.5\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"130.2\" y1=\"122.9\" x2=\"130.2\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"130.2\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">3</text><line x1=\"156.9\" y1=\"122.9\" x2=\"156.9\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"156.9\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"183.7\" y1=\"122.9\" x2=\"183.7\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"183.7\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">5</text><line x1=\"210.4\" y1=\"122.9\" x2=\"210.4\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"210.4\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"237.1\" y1=\"122.9\" x2=\"237.1\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"237.1\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">7</text><line x1=\"263.9\" y1=\"122.9\" x2=\"263.9\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"263.9\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"290.6\" y1=\"122.9\" x2=\"290.6\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"290.6\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">9</text><line x1=\"47.0\" y1=\"169.6\" x2=\"53.0\" y2=\"169.6\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"173.1\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">-4</text><line x1=\"47.0\" y1=\"147.7\" x2=\"53.0\" y2=\"147.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"151.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">-2</text><line x1=\"47.0\" y1=\"104.0\" x2=\"53.0\" y2=\"104.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"107.5\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"47.0\" y1=\"82.1\" x2=\"53.0\" y2=\"82.1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"85.6\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"47.0\" y1=\"60.3\" x2=\"53.0\" y2=\"60.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"63.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"47.0\" y1=\"38.4\" x2=\"53.0\" y2=\"38.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"41.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"210.4\" y1=\"169.6\" x2=\"210.4\" y2=\"125.9\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"210.4\" y1=\"169.6\" x2=\"50.0\" y2=\"169.6\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"290.6\" y1=\"169.6\" x2=\"290.6\" y2=\"125.9\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"290.6\" y1=\"169.6\" x2=\"50.0\" y2=\"169.6\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,38.4 156.9,125.9 210.4,169.6 290.6,169.6\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"38.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"156.9\" cy=\"125.9\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"210.4\" cy=\"169.6\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"290.6\" cy=\"169.6\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de06-tl-02b",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • B. Tự luận",
    "partShort": "IP Đề 06 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2b",
    "question": "Một xe đồ chơi chuyển động thẳng biến đổi đều có đồ thị vận tốc v theo thời gian t như hình vẽ. b) Tính quãng đường xe đi được sau thời gian 6 s đầu (m).",
    "acceptedAnswers": [
      "20",
      "20 m",
      "20m",
      "s = 20 m"
    ],
    "displayAnswer": "20",
    "explanation": "Quãng đường bằng tổng diện tích hai tam giác giới hạn bởi đồ thị và trục Ot: s = ½·4·8 + ½·(6 - 4)·4 = 16 + 4 = 20 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"76.7\" y1=\"22\" x2=\"76.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"103.5\" y1=\"22\" x2=\"103.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"130.2\" y1=\"22\" x2=\"130.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"156.9\" y1=\"22\" x2=\"156.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"183.7\" y1=\"22\" x2=\"183.7\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"210.4\" y1=\"22\" x2=\"210.4\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"237.1\" y1=\"22\" x2=\"237.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"263.9\" y1=\"22\" x2=\"263.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"290.6\" y1=\"22\" x2=\"290.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"169.6\" x2=\"312\" y2=\"169.6\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"147.7\" x2=\"312\" y2=\"147.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"104.0\" x2=\"312\" y2=\"104.0\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"82.1\" x2=\"312\" y2=\"82.1\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"60.3\" x2=\"312\" y2=\"60.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"38.4\" x2=\"312\" y2=\"38.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"125.9\" x2=\"322\" y2=\"125.9\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,125.9 318,122.4 318,129.4\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"141.9\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"122.9\" x2=\"50.0\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"76.7\" y1=\"122.9\" x2=\"76.7\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"76.7\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1</text><line x1=\"103.5\" y1=\"122.9\" x2=\"103.5\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"103.5\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"130.2\" y1=\"122.9\" x2=\"130.2\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"130.2\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">3</text><line x1=\"156.9\" y1=\"122.9\" x2=\"156.9\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"156.9\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"183.7\" y1=\"122.9\" x2=\"183.7\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"183.7\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">5</text><line x1=\"210.4\" y1=\"122.9\" x2=\"210.4\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"210.4\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"237.1\" y1=\"122.9\" x2=\"237.1\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"237.1\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">7</text><line x1=\"263.9\" y1=\"122.9\" x2=\"263.9\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"263.9\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"290.6\" y1=\"122.9\" x2=\"290.6\" y2=\"128.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"290.6\" y=\"139.9\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">9</text><line x1=\"47.0\" y1=\"169.6\" x2=\"53.0\" y2=\"169.6\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"173.1\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">-4</text><line x1=\"47.0\" y1=\"147.7\" x2=\"53.0\" y2=\"147.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"151.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">-2</text><line x1=\"47.0\" y1=\"104.0\" x2=\"53.0\" y2=\"104.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"107.5\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"47.0\" y1=\"82.1\" x2=\"53.0\" y2=\"82.1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"85.6\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"47.0\" y1=\"60.3\" x2=\"53.0\" y2=\"60.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"63.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"47.0\" y1=\"38.4\" x2=\"53.0\" y2=\"38.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"41.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"210.4\" y1=\"169.6\" x2=\"210.4\" y2=\"125.9\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"210.4\" y1=\"169.6\" x2=\"50.0\" y2=\"169.6\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"290.6\" y1=\"169.6\" x2=\"290.6\" y2=\"125.9\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"290.6\" y1=\"169.6\" x2=\"50.0\" y2=\"169.6\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,38.4 156.9,125.9 210.4,169.6 290.6,169.6\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"38.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"156.9\" cy=\"125.9\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"210.4\" cy=\"169.6\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"290.6\" cy=\"169.6\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de06-tl-03a",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • B. Tự luận",
    "partShort": "IP Đề 06 • TL",
    "type": "short",
    "numberLabel": "TL Câu 3a",
    "question": "Một vật có khối lượng m = 500 g chuyển động nhanh dần đều trên mặt phẳng ngang với vận tốc ban đầu 2 m/s. Sau thời gian 4 s, nó đi được quãng đường 24 m. Biết vật luôn chịu tác dụng của lực đẩy F_đ hướng xuống so với phương ngang góc 30° và lực cản F_c = 2 N như hình vẽ. Cho g = 10 m/s²; trọng lượng P = mg. a) Tính độ lớn của lực đẩy (N).",
    "acceptedAnswers": [
      "2√3",
      "2*sqrt(3)",
      "3,46",
      "3.46",
      "3,46 N",
      "3.46 N",
      "2√3 N",
      "F_đ = 2√3 ≈ 3,46 N"
    ],
    "displayAnswer": "2√3",
    "explanation": "Từ s = v₀t + ½at² ⇒ 24 = 2·4 + ½·a·4² ⇒ a = 2 m/s². Chiếu định luật II Newton lên phương ngang: F_đ·cos30° - F_c = ma ⇒ F_đ·(√3/2) - 2 = 0,5·2 = 1 ⇒ F_đ = 6/√3 = 2√3 ≈ 3,46 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 180\" class=\"w-full max-w-[350px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"20\" y1=\"158\" x2=\"310\" y2=\"158\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <polygon points=\"195,158 310,158 310,92\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <rect x=\"90\" y=\"122\" width=\"46\" height=\"36\" rx=\"3\" fill=\"#93c5fd\" stroke=\"#1e3a8a\" stroke-width=\"1.8\"/>\n    <line x1=\"90.0\" y1=\"140.0\" x2=\"41.0\" y2=\"140.0\" stroke=\"#16a34a\" stroke-width=\"2.2\"/><polygon points=\"36.0,140.0 44.0,136.2 44.0,143.8\" fill=\"#16a34a\"/>\n    <text x=\"48\" y=\"132\" font-size=\"11\" font-weight=\"800\" fill=\"#16a34a\">F⃗_c</text>\n    <line x1=\"42.0\" y1=\"108.0\" x2=\"87.6\" y2=\"133.6\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><polygon points=\"92.0,136.0 83.2,135.4 86.9,128.8\" fill=\"#dc2626\"/>\n    <line x1=\"42\" y1=\"136\" x2=\"90\" y2=\"136\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n    <text x=\"54\" y=\"104\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\">F⃗_đ</text>\n    <text x=\"64\" y=\"132\" font-size=\"10\" font-weight=\"700\">30°</text>\n    <text x=\"234\" y=\"152\" font-size=\"10.5\" font-weight=\"700\" fill=\"#dc2626\">30°</text>\n    <text x=\"315\" y=\"130\" font-size=\"11\" font-weight=\"700\">h</text>\n  </svg></div>"
  },
  {
    "id": "ip-de06-tl-03b",
    "testGroup": "ip-de-6",
    "part": "Đề 06 IPclass • THPT Trần Phú (Quảng Ninh) • B. Tự luận",
    "partShort": "IP Đề 06 • TL",
    "type": "short",
    "numberLabel": "TL Câu 3b",
    "question": "Một vật có khối lượng m = 500 g chuyển động nhanh dần đều trên mặt phẳng ngang với vận tốc ban đầu 2 m/s. Sau thời gian 4 s, nó đi được quãng đường 24 m. Biết vật luôn chịu tác dụng của lực đẩy F_đ hướng xuống so với phương ngang góc 30° và lực cản F_c = 2 N (g = 10 m/s²). b) Ngay sau thời gian chuyển động 4 s thì ngừng tác dụng lực đẩy đồng thời vật trượt lên dốc nghiêng 30° nhẵn không có lực cản. Tính độ cao lớn nhất vật đạt được so với mặt ngang (m).",
    "acceptedAnswers": [
      "5",
      "5 m",
      "5m",
      "hmax = 5 m",
      "h_max = 5 m"
    ],
    "displayAnswer": "5",
    "explanation": "Vận tốc tại chân dốc sau 4 s: v = v₀ + at = 2 + 2·4 = 10 m/s. Khi trượt lên dốc nghiêng 30° nhẵn: a' = -g·sin30° = -5 m/s², quãng đường lên dốc l = (0 - 10²)/(2·(-5)) = 10 m ⇒ h_max = l·sin30° = 5 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 180\" class=\"w-full max-w-[350px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"20\" y1=\"158\" x2=\"310\" y2=\"158\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <polygon points=\"195,158 310,158 310,92\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <rect x=\"90\" y=\"122\" width=\"46\" height=\"36\" rx=\"3\" fill=\"#93c5fd\" stroke=\"#1e3a8a\" stroke-width=\"1.8\"/>\n    <line x1=\"90.0\" y1=\"140.0\" x2=\"41.0\" y2=\"140.0\" stroke=\"#16a34a\" stroke-width=\"2.2\"/><polygon points=\"36.0,140.0 44.0,136.2 44.0,143.8\" fill=\"#16a34a\"/>\n    <text x=\"48\" y=\"132\" font-size=\"11\" font-weight=\"800\" fill=\"#16a34a\">F⃗_c</text>\n    <line x1=\"42.0\" y1=\"108.0\" x2=\"87.6\" y2=\"133.6\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><polygon points=\"92.0,136.0 83.2,135.4 86.9,128.8\" fill=\"#dc2626\"/>\n    <line x1=\"42\" y1=\"136\" x2=\"90\" y2=\"136\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n    <text x=\"54\" y=\"104\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\">F⃗_đ</text>\n    <text x=\"64\" y=\"132\" font-size=\"10\" font-weight=\"700\">30°</text>\n    <text x=\"234\" y=\"152\" font-size=\"10.5\" font-weight=\"700\" fill=\"#dc2626\">30°</text>\n    <text x=\"315\" y=\"130\" font-size=\"11\" font-weight=\"700\">h</text>\n  </svg></div>"
  },
  {
    "id": "ip-de07-p1-q1",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Kết luận nào sau đây là không đúng?",
    "options": [
      {
        "key": "A",
        "text": "Điểm đặt của trọng lực ở trọng tâm của vật."
      },
      {
        "key": "B",
        "text": "Trọng lực có độ lớn phụ thuộc gia tốc trọng trường nơi đặt vật."
      },
      {
        "key": "C",
        "text": "Hướng của trọng lực luôn vuông góc với mặt đất."
      },
      {
        "key": "D",
        "text": "Trọng lực là lực hấp dẫn của trái đất tác dụng lên vật."
      }
    ],
    "correctKey": "C",
    "explanation": "Trọng lực có phương thẳng đứng, chiều hướng về tâm Trái Đất, không phải luôn vuông góc với mặt đất (vì mặt đất có thể nghiêng hoặc không phẳng)."
  },
  {
    "id": "ip-de07-p1-q2",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Một vật chuyển động thẳng nhanh dần đều có biểu thức vận tốc theo thời gian v = 2 + 2t (trong đó v tính theo m/s, t tính theo s). Vận tốc của vật lúc t = 1 s là",
    "options": [
      {
        "key": "A",
        "text": "4 m/s."
      },
      {
        "key": "B",
        "text": "2 m/s."
      },
      {
        "key": "C",
        "text": "0,5 m/s."
      },
      {
        "key": "D",
        "text": "1 m/s."
      }
    ],
    "correctKey": "A",
    "explanation": "Thay t = 1 s vào phương trình vận tốc: v = 2 + 2·1 = 4 m/s."
  },
  {
    "id": "ip-de07-p1-q3",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Độ lớn lực ma sát trượt không phụ thuộc vào",
    "options": [
      {
        "key": "A",
        "text": "áp lực do vật tác dụng lên mặt đỡ."
      },
      {
        "key": "B",
        "text": "bản chất của vật liệu tạo nên các vật."
      },
      {
        "key": "C",
        "text": "tình trạng bề mặt tiếp xúc giữa các vật."
      },
      {
        "key": "D",
        "text": "diện tích tiếp xúc."
      }
    ],
    "correctKey": "D",
    "explanation": "Lực ma sát trượt F_mst = μ_t·N chỉ phụ thuộc vào vật liệu, tình trạng bề mặt tiếp xúc (hệ số μ_t) và áp lực N, không phụ thuộc diện tích tiếp xúc."
  },
  {
    "id": "ip-de07-p1-q4",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Lúc 7 giờ sáng một ngày hè, bạn Nam đứng giữa sân trường THPT Xuân Trường B để quan sát mặt trời đang lên. Nhận xét nào sau đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "Trước mặt là hướng Đông."
      },
      {
        "key": "B",
        "text": "Bên phải là hướng Tây."
      },
      {
        "key": "C",
        "text": "Bên trái là hướng Nam."
      },
      {
        "key": "D",
        "text": "Sau lưng là hướng Bắc."
      }
    ],
    "correctKey": "A",
    "explanation": "Buổi sáng Mặt Trời mọc ở hướng Đông nên nhìn về phía Mặt Trời mọc thì trước mặt là hướng Đông (sau lưng là Tây, bên trái là Bắc, bên phải là Nam)."
  },
  {
    "id": "ip-de07-p1-q5",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Chỉ ra đặc điểm không đúng. Lực và phản lực",
    "options": [
      {
        "key": "A",
        "text": "xuất hiện và mất đi đồng thời."
      },
      {
        "key": "B",
        "text": "là hai lực cân bằng nhau."
      },
      {
        "key": "C",
        "text": "là hai lực cùng loại."
      },
      {
        "key": "D",
        "text": "cùng độ lớn."
      }
    ],
    "correctKey": "B",
    "explanation": "Lực và phản lực tác dụng vào hai vật khác nhau nên không phải là hai lực cân bằng nhau."
  },
  {
    "id": "ip-de07-p1-q6",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Phát biểu nào là đúng?",
    "options": [
      {
        "key": "A",
        "text": "Vật chuyển động nhanh dần đều, thì hợp lực tác dụng lên vật khác 0."
      },
      {
        "key": "B",
        "text": "Khối lượng của vật tỉ lệ thuận với hợp lực tác dụng lên vật."
      },
      {
        "key": "C",
        "text": "Nếu không có lực tác dụng thì vật không thể chuyển động."
      },
      {
        "key": "D",
        "text": "Vật có khối lượng càng lớn, thì càng chuyển động nhanh."
      }
    ],
    "correctKey": "A",
    "explanation": "Vật chuyển động nhanh dần đều có gia tốc a ≠ 0 nên theo định luật II Newton, hợp lực F = m·a ≠ 0."
  },
  {
    "id": "ip-de07-p1-q7",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Tầm bay xa của vật trong chuyển động ném xiên được tính theo công thức",
    "options": [
      {
        "key": "A",
        "text": "v₀²·sin(2α) / g."
      },
      {
        "key": "B",
        "text": "v₀²·2sin(α) / g."
      },
      {
        "key": "C",
        "text": "v₀²·sin²(α) / g."
      },
      {
        "key": "D",
        "text": "v₀²·sin²(α) / (2g)."
      }
    ],
    "correctKey": "A",
    "explanation": "Công thức tầm bay xa của vật ném xiên từ mặt đất là L = v₀²·sin(2α)/g."
  },
  {
    "id": "ip-de07-p1-q8",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Hai lực cân bằng là hai lực",
    "options": [
      {
        "key": "A",
        "text": "cùng giá, cùng độ lớn, ngược chiều, tác dụng vào hai vật khác nhau."
      },
      {
        "key": "B",
        "text": "cùng phương, cùng độ lớn, ngược chiều, tác dụng vào hai vật khác nhau."
      },
      {
        "key": "C",
        "text": "cùng giá, cùng độ lớn, ngược chiều, cùng tác dụng vào một vật."
      },
      {
        "key": "D",
        "text": "cùng phương, cùng độ lớn, ngược chiều, cùng tác dụng vào một vật."
      }
    ],
    "correctKey": "C",
    "explanation": "Hai lực cân bằng là hai lực cùng tác dụng vào một vật, cùng giá, cùng độ lớn và ngược chiều."
  },
  {
    "id": "ip-de07-p1-q9",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Một vật được ném ngang từ độ cao h ở nơi có gia tốc trọng trường g. Bỏ qua ảnh hưởng của không khí. Phát biểu nào sau đây là sai?",
    "options": [
      {
        "key": "A",
        "text": "Gia tốc của vật trong chuyển động ném ngang là gia tốc rơi tự do g."
      },
      {
        "key": "B",
        "text": "Trong chuyển động ném ngang, tốc độ của vật khi chạm đất là √(2gh)."
      },
      {
        "key": "C",
        "text": "Trong chuyển động ném ngang, vectơ vận tốc của vật luôn đổi phương."
      },
      {
        "key": "D",
        "text": "Thời gian rơi của vật không phụ thuộc tốc độ ban đầu."
      }
    ],
    "correctKey": "B",
    "explanation": "Tốc độ của vật ném ngang khi chạm đất là v = √(v₀² + 2gh), không phải √(2gh)."
  },
  {
    "id": "ip-de07-p1-q10",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Vận động viên khi đua xe đạp thường giữ tư thế khom lưng, cúi sát đầu gần chạm vào tay lái để nhằm mục đích nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Giảm lực cản của không khí lên người."
      },
      {
        "key": "B",
        "text": "Tăng lực nâng của không khí lên người."
      },
      {
        "key": "C",
        "text": "Tăng lực đẩy của không khí lên người."
      },
      {
        "key": "D",
        "text": "Giảm lực ma sát của mặt đường tác dụng lên người."
      }
    ],
    "correctKey": "A",
    "explanation": "Tư thế khom lưng thu nhỏ tiết diện cản gió, giúp giảm lực cản của không khí tác dụng lên người và xe."
  },
  {
    "id": "ip-de07-p1-q11",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Phát biểu nào sau đây là sai?",
    "options": [
      {
        "key": "A",
        "text": "Gia tốc có độ lớn tỉ lệ nghịch với khối lượng của vật."
      },
      {
        "key": "B",
        "text": "Gia tốc cùng hướng với hợp lực tác dụng lên vật."
      },
      {
        "key": "C",
        "text": "Gia tốc có độ lớn tỉ lệ thuận với độ lớn của hợp lực tác dụng lên vật."
      },
      {
        "key": "D",
        "text": "Gia tốc luôn cùng hướng với hướng chuyển động của vật."
      }
    ],
    "correctKey": "D",
    "explanation": "Trong chuyển động chậm dần, vectơ gia tốc ngược hướng với vectơ vận tốc (hướng chuyển động), nên phát biểu D sai."
  },
  {
    "id": "ip-de07-p1-q12",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Trong các đồ thị sau đây, hình nào biểu diễn vật chuyển động thẳng đều theo chiều âm?",
    "options": [
      {
        "key": "A",
        "text": "Hình 2."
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
        "text": "Hình 1."
      }
    ],
    "correctKey": "A",
    "explanation": "Chuyển động thẳng đều theo chiều âm có vận tốc âm không đổi, nên đồ thị độ dịch chuyển – thời gian (d - t) là đường thẳng dốc xuống (hệ số góc âm), tương ứng với Hình 2.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 560 136\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(8,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"45\" x2=\"104\" y2=\"45\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình 1</text></g><g transform=\"translate(146,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">d</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"26\" x2=\"96\" y2=\"88\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình 2</text></g><g transform=\"translate(284,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">v</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"88\" x2=\"104\" y2=\"26\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình 3</text></g><g transform=\"translate(422,6)\"><rect x=\"0\" y=\"0\" width=\"126\" height=\"122\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><line x1=\"20\" y1=\"88\" x2=\"112\" y2=\"88\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"88\" x2=\"20\" y2=\"16\" stroke=\"#0f172a\" stroke-width=\"1.4\"/><text x=\"11\" y=\"20\" font-size=\"10.5\" font-weight=\"700\">v</text><text x=\"108\" y=\"83\" font-size=\"10.5\" font-weight=\"700\">t</text><text x=\"11\" y=\"96\" font-size=\"9.5\">O</text><line x1=\"20\" y1=\"26\" x2=\"96\" y2=\"88\" stroke=\"#16a34a\" stroke-width=\"2.2\"/><text x=\"63\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">Hình 4</text></g></svg></div>"
  },
  {
    "id": "ip-de07-p1-q13",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Một vật chịu tác dụng của hai lực có độ lớn F₁ = 3 N, F₂ = 4 N. Hợp lực của hai lực đó có độ lớn cực đại là",
    "options": [
      {
        "key": "A",
        "text": "8 N."
      },
      {
        "key": "B",
        "text": "5 N."
      },
      {
        "key": "C",
        "text": "7 N."
      },
      {
        "key": "D",
        "text": "1 N."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ lớn hợp lực đạt cực đại khi hai lực cùng hướng: F_max = F₁ + F₂ = 3 + 4 = 7 N."
  },
  {
    "id": "ip-de07-p1-q14",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Một vật chuyển động thẳng đều, trong thời gian t, vật đi được quãng đường là s và độ dịch chuyển là d. Vận tốc của vật được tính bằng",
    "options": [
      {
        "key": "A",
        "text": "d.t."
      },
      {
        "key": "B",
        "text": "s / t."
      },
      {
        "key": "C",
        "text": "s.t."
      },
      {
        "key": "D",
        "text": "d / t."
      }
    ],
    "correctKey": "D",
    "explanation": "Vận tốc của vật chuyển động thẳng đều được tính bằng thương số giữa độ dịch chuyển và thời gian: v = d/t."
  },
  {
    "id": "ip-de07-p1-q15",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Trong môn thể thao đấm bốc (boxing), khi vận động viên A đấm vào người vận động viên B một lực 3000 N thì đồng thời người vận động viên B tác dụng lại tay vận động viên A một lực có độ lớn",
    "options": [
      {
        "key": "A",
        "text": "lớn hơn 3000 N."
      },
      {
        "key": "B",
        "text": "bằng 3000 N."
      },
      {
        "key": "C",
        "text": "bằng 0 N."
      },
      {
        "key": "D",
        "text": "nhỏ hơn 3000 N."
      }
    ],
    "correctKey": "B",
    "explanation": "Theo định luật III Newton, lực và phản lực có cùng độ lớn nên lực B tác dụng lại tay A bằng 3000 N."
  },
  {
    "id": "ip-de07-p1-q16",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Vật m có trọng lượng 10 N, được treo bằng sợi dây rất nhẹ, không dãn vào điểm A trên giá đỡ. Khi m cân bằng, kết luận nào sau đây là đúng?",
    "options": [
      {
        "key": "A",
        "text": "Trên các điểm của sợi dây treo không xuất hiện lực căng."
      },
      {
        "key": "B",
        "text": "Lực căng của sợi dây tác dụng vào vật m là 10 N."
      },
      {
        "key": "C",
        "text": "Hợp lực tác dụng vào vật m có độ lớn 10 N."
      },
      {
        "key": "D",
        "text": "Lực tác dụng lên điểm treo A ngược hướng với trọng lực tác dụng lên m."
      }
    ],
    "correctKey": "B",
    "explanation": "Khi vật m cân bằng, lực căng dây hướng lên cân bằng với trọng lực hướng xuống nên T = P = 10 N."
  },
  {
    "id": "ip-de07-p1-q17",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Chuyển động thẳng đều là chuyển động có",
    "options": [
      {
        "key": "A",
        "text": "quỹ đạo thẳng, vận tốc không đổi theo thời gian."
      },
      {
        "key": "B",
        "text": "quỹ đạo thẳng, tốc độ tăng đều theo thời gian."
      },
      {
        "key": "C",
        "text": "quỹ đạo tròn, tốc độ không đổi theo thời gian."
      },
      {
        "key": "D",
        "text": "quỹ đạo thẳng, tốc độ giảm đều theo thời gian."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định nghĩa, chuyển động thẳng đều có quỹ đạo là đường thẳng và vận tốc không đổi theo thời gian."
  },
  {
    "id": "ip-de07-p1-q18",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần I. Câu trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 07 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Trong chuyển động ném ngang, tốc độ của vật theo phương ngang",
    "options": [
      {
        "key": "A",
        "text": "không đổi theo thời gian."
      },
      {
        "key": "B",
        "text": "tăng đều theo thời gian."
      },
      {
        "key": "C",
        "text": "giảm đều theo thời gian."
      },
      {
        "key": "D",
        "text": "khi chạm đất là √(2gh)."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo phương ngang không có lực tác dụng (bỏ qua lực cản không khí), nên thành phần vận tốc ngang v_x = v₀ không đổi theo thời gian."
  },
  {
    "id": "ip-de07-p2-q1",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần II. Câu trắc nghiệm đúng sai",
    "partShort": "IP Đề 07 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Một người có khối lượng 50 kg đang thực hiện kĩ thuật cân bằng nổi và lơ lửng ở mặt nước. Cho gia tốc trọng trường g = 10 m/s². Nhận xét tính đúng, sai về các kết luận sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Hợp lực tác dụng lên người bằng 0 N.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Trọng lượng của người là 500 N.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Nước không tác dụng lực lên người.",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Lực nâng của nước tác dụng lên người này là lực Archimedes.",
        "answer": "Đ"
      }
    ],
    "explanation": "Người đang cân bằng nổi nên hợp lực bằng 0 (a đúng); P = mg = 50·10 = 500 N (b đúng); nước tác dụng lực đẩy Archimedes hướng lên cân bằng với trọng lực (c sai, d đúng)."
  },
  {
    "id": "ip-de07-p2-q2",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần II. Câu trắc nghiệm đúng sai",
    "partShort": "IP Đề 07 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Cho vật m = 1 kg đang đứng yên trên mặt phẳng ngang thì chịu tác dụng của hợp lực không đổi theo phương ngang có độ lớn F = 0,5 N. Nhận xét tính đúng, sai của các kết luận sau:",
    "items": [
      {
        "label": "a)",
        "statement": "Gia tốc của vật là 0,5 m/s².",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Sau 2 s vận tốc của vật là 1 m/s.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Khi chịu tác dụng của hợp lực F, chuyển động của vật là chuyển động nhanh dần đều.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Khi vật đang chuyển động, bỗng nhiên các lực tác dụng lên vật mất đi thì sau một lúc vật sẽ dừng lại.",
        "answer": "S"
      }
    ],
    "explanation": "a = F/m = 0,5/1 = 0,5 m/s² (a đúng); v = v₀ + at = 0 + 0,5·2 = 1 m/s (b đúng); hợp lực không đổi tác dụng lên vật đứng yên gây chuyển động nhanh dần đều (c đúng); theo định luật I Newton, khi hợp lực triệt tiêu thì vật chuyển động thẳng đều mãi, không dừng lại (d sai)."
  },
  {
    "id": "ip-de07-p3-q1",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần III. Câu trắc nghiệm trả lời ngắn",
    "partShort": "IP Đề 07 • TLN",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Một học sinh dùng lực kế để xác định trọng lượng của vật nặng. Khi chưa treo vật lực kế chỉ 0,2 N. Do không hiệu chỉnh về 0 được nên học sinh vẫn treo vật m vào và thấy số chỉ của lực kế là 0,7 N. Học sinh đo được trọng lượng của vật là bao nhiêu N (làm tròn kết quả đến chữ số hàng phần chục)?",
    "acceptedAnswers": [
      "0,5",
      "0.5"
    ],
    "displayAnswer": "0,5",
    "explanation": "Trọng lượng đo được của vật là hiệu giữa hai số chỉ: P = 0,7 - 0,2 = 0,5 N."
  },
  {
    "id": "ip-de07-p3-q2",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần III. Câu trắc nghiệm trả lời ngắn",
    "partShort": "IP Đề 07 • TLN",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Hợp lực F = 1 N tác dụng lên m = 0,5 kg gây ra cho m gia tốc a bằng bao nhiêu m/s² (làm tròn kết quả đến chữ số hàng đơn vị)?",
    "acceptedAnswers": [
      "2"
    ],
    "displayAnswer": "2",
    "explanation": "Theo định luật II Newton: a = F/m = 1 / 0,5 = 2 m/s²."
  },
  {
    "id": "ip-de07-p3-q3",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần III. Câu trắc nghiệm trả lời ngắn",
    "partShort": "IP Đề 07 • TLN",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Một lực đẩy F = 3 N theo phương ngang tác dụng lên vật m đang đứng yên làm cho vật chuyển động nhanh dần đều. Biết trong quá trình chuyển động vật chịu tác dụng của lực ma sát có độ lớn 2 N và có gia tốc 1 m/s². Khối lượng m là bao nhiêu kg (làm tròn kết quả đến chữ số hàng đơn vị)?",
    "acceptedAnswers": [
      "1"
    ],
    "displayAnswer": "1",
    "explanation": "Áp dụng định luật II Newton: F - F_ms = m·a ⇒ m = (3 - 2)/1 = 1 kg."
  },
  {
    "id": "ip-de07-p3-q4",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần III. Câu trắc nghiệm trả lời ngắn",
    "partShort": "IP Đề 07 • TLN",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Một học sinh đặt vật m = 1kg nằm yên trên mặt đỡ AB rồi cố định đầu B, sau đó nâng từ từ đầu A lên đến khi góc ABC = 30° như hình vẽ thì vật m bắt đầu trượt xuống dưới. Lấy g = 10 m/s². Học sinh tính lực ma sát nghỉ cực đại là x N. Tìm x?",
    "acceptedAnswers": [
      "5"
    ],
    "displayAnswer": "5",
    "explanation": "Khi vật bắt đầu trượt tại góc nghiêng 30°, lực ma sát nghỉ cực đại bằng thành phần trọng lực dọc mặt phẳng nghiêng: F_msn max = m·g·sin(30°) = 1·10·0,5 = 5 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 182\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <polygon points=\"56,158 278,158 56,42\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <polyline points=\"56,144 70,144 70,158\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <g transform=\"translate(154,93) rotate(27.6)\">\n      <rect x=\"-24\" y=\"-26\" width=\"48\" height=\"26\" rx=\"3\" fill=\"#93c5fd\" stroke=\"#1e3a8a\" stroke-width=\"1.8\"/>\n      <text x=\"0\" y=\"-9\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\">m</text>\n    </g>\n    <text x=\"42\" y=\"42\" font-size=\"12\" font-weight=\"800\">A</text>\n    <text x=\"42\" y=\"166\" font-size=\"12\" font-weight=\"800\">C</text>\n    <text x=\"284\" y=\"166\" font-size=\"12\" font-weight=\"800\">B</text>\n    <text x=\"218\" y=\"152\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">30°</text>\n  </svg></div>"
  },
  {
    "id": "ip-de07-p3-q5",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần III. Câu trắc nghiệm trả lời ngắn",
    "partShort": "IP Đề 07 • TLN",
    "type": "short",
    "numberLabel": "Câu 5",
    "question": "Vật m = 1 kg nằm yên trên mặt bàn nằm ngang. Cho gia tốc trọng trường g = 10 m/s². Độ lớn của phản lực do mặt bàn tác dụng lên vật là x N. Tìm x (làm tròn kết quả đến chữ số hàng đơn vị)?",
    "acceptedAnswers": [
      "10"
    ],
    "displayAnswer": "10",
    "explanation": "Vật cân bằng trên mặt bàn ngang nên độ lớn phản lực bằng trọng lượng: N = P = m·g = 1·10 = 10 N."
  },
  {
    "id": "ip-de07-p3-q6",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • Phần III. Câu trắc nghiệm trả lời ngắn",
    "partShort": "IP Đề 07 • TLN",
    "type": "short",
    "numberLabel": "Câu 6",
    "question": "Hai lực đồng qui có độ lớn 1 N và 4 N hợp với nhau một góc 180°. Hợp lực của hai lực này có độ lớn là x N. Tìm x?",
    "acceptedAnswers": [
      "3"
    ],
    "displayAnswer": "3",
    "explanation": "Hai lực ngược chiều nhau nên độ lớn hợp lực là F = |F₁ - F₂| = |1 - 4| = 3 N."
  },
  {
    "id": "ip-de07-tl-q1a",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • B. Tự luận",
    "partShort": "IP Đề 07 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1a",
    "question": "Một chiếc đèn trang trí có khối lượng 0,5 kg được treo vào trung điểm O của sợi dây nhẹ không dãn AB, khi đó sợi dây tạo thành tam giác đều như hình vẽ. Lấy g = 10 m/s². a) Vẽ hình biểu diễn các lực tác dụng lên điểm O.",
    "acceptedAnswers": [
      "Biểu diễn P, T₁, T₂ tác dụng lên O"
    ],
    "displayAnswer": "Biểu diễn P, T₁, T₂ tác dụng lên O",
    "explanation": "Các lực tác dụng lên nút O gồm: trọng lực P hướng thẳng đứng xuống dưới, lực căng T₁ hướng dọc theo dây OA (lên trên sang trái) và lực căng T₂ hướng dọc theo dây OB (lên trên sang phải).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 300 198\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"40\" y1=\"28\" x2=\"260\" y2=\"28\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"46\" y1=\"28\" x2=\"40\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"28\" x2=\"50\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"66\" y1=\"28\" x2=\"60\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"28\" x2=\"70\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"28\" x2=\"80\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"28\" x2=\"90\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"28\" x2=\"100\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"28\" x2=\"110\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"28\" x2=\"120\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"28\" x2=\"130\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"28\" x2=\"140\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"28\" x2=\"150\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"28\" x2=\"160\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"28\" x2=\"170\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"28\" x2=\"180\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"28\" x2=\"190\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"28\" x2=\"200\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"28\" x2=\"210\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"226\" y1=\"28\" x2=\"220\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"28\" x2=\"230\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"246\" y1=\"28\" x2=\"240\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"85\" y1=\"28\" x2=\"150\" y2=\"122\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"215\" y1=\"28\" x2=\"150\" y2=\"122\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"150\" cy=\"122\" r=\"4\" fill=\"#dc2626\"/>\n    <line x1=\"150\" y1=\"122\" x2=\"150\" y2=\"150\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"150\" cy=\"166\" r=\"16\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/>\n    <text x=\"150\" y=\"170\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\">m</text>\n    <text x=\"80\" y=\"20\" font-size=\"12\" font-weight=\"800\">A</text>\n    <text x=\"212\" y=\"20\" font-size=\"12\" font-weight=\"800\">B</text>\n    <text x=\"160\" y=\"128\" font-size=\"12\" font-weight=\"800\">O</text>\n    <text x=\"150\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">60°</text>\n  </svg></div>"
  },
  {
    "id": "ip-de07-tl-q1b",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • B. Tự luận",
    "partShort": "IP Đề 07 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1b",
    "question": "Một chiếc đèn trang trí có khối lượng 0,5 kg được treo vào trung điểm O của sợi dây nhẹ không dãn AB, khi đó sợi dây tạo thành tam giác đều như hình vẽ. Lấy g = 10 m/s². b) Viết biểu thức điều kiện cân bằng của các lực tác dụng lên điểm O.",
    "acceptedAnswers": [
      "T₁ + T₂ + P = 0 (dạng vectơ)"
    ],
    "displayAnswer": "T₁ + T₂ + P = 0 (dạng vectơ)",
    "explanation": "Điều kiện cân bằng của điểm O: vectơ T₁ + vectơ T₂ + vectơ P = vectơ 0.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 300 198\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"40\" y1=\"28\" x2=\"260\" y2=\"28\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"46\" y1=\"28\" x2=\"40\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"28\" x2=\"50\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"66\" y1=\"28\" x2=\"60\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"28\" x2=\"70\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"28\" x2=\"80\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"28\" x2=\"90\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"28\" x2=\"100\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"28\" x2=\"110\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"28\" x2=\"120\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"28\" x2=\"130\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"28\" x2=\"140\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"28\" x2=\"150\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"28\" x2=\"160\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"28\" x2=\"170\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"28\" x2=\"180\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"28\" x2=\"190\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"28\" x2=\"200\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"28\" x2=\"210\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"226\" y1=\"28\" x2=\"220\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"28\" x2=\"230\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"246\" y1=\"28\" x2=\"240\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"85\" y1=\"28\" x2=\"150\" y2=\"122\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"215\" y1=\"28\" x2=\"150\" y2=\"122\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"150\" cy=\"122\" r=\"4\" fill=\"#dc2626\"/>\n    <line x1=\"150\" y1=\"122\" x2=\"150\" y2=\"150\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"150\" cy=\"166\" r=\"16\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/>\n    <text x=\"150\" y=\"170\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\">m</text>\n    <text x=\"80\" y=\"20\" font-size=\"12\" font-weight=\"800\">A</text>\n    <text x=\"212\" y=\"20\" font-size=\"12\" font-weight=\"800\">B</text>\n    <text x=\"160\" y=\"128\" font-size=\"12\" font-weight=\"800\">O</text>\n    <text x=\"150\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">60°</text>\n  </svg></div>"
  },
  {
    "id": "ip-de07-tl-q1c",
    "testGroup": "ip-de-7",
    "part": "Đề 07 IPclass • THPT Xuân Trường B (Ninh Bình) • B. Tự luận",
    "partShort": "IP Đề 07 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1c",
    "question": "Một chiếc đèn trang trí có khối lượng 0,5 kg được treo vào trung điểm O của sợi dây nhẹ không dãn AB, khi đó sợi dây tạo thành tam giác đều như hình vẽ. Lấy g = 10 m/s². c) Tính trọng lượng của m và độ lớn lực căng dây của các đoạn dây OA, OB (làm tròn kết quả đến chữ số hàng phần chục).",
    "acceptedAnswers": [
      "P = 5 N; T_OA = T_OB ≈ 2,9 N",
      "5"
    ],
    "displayAnswer": "P = 5 N; T_OA = T_OB ≈ 2,9 N",
    "explanation": "P = m·g = 0,5·10 = 5 N. Do tam giác OAB đều (góc O = 60°) và đối xứng nên T_OA = T_OB = T; cân bằng theo phương thẳng đứng cho 2·T·cos(30°) = P ⇒ T = P/√3 = 5/√3 ≈ 2,9 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 300 198\" class=\"w-full max-w-[300px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"40\" y1=\"28\" x2=\"260\" y2=\"28\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"46\" y1=\"28\" x2=\"40\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"28\" x2=\"50\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"66\" y1=\"28\" x2=\"60\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"28\" x2=\"70\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"28\" x2=\"80\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"28\" x2=\"90\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"28\" x2=\"100\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"28\" x2=\"110\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"28\" x2=\"120\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"28\" x2=\"130\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"28\" x2=\"140\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"28\" x2=\"150\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"28\" x2=\"160\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"28\" x2=\"170\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"28\" x2=\"180\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"28\" x2=\"190\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"28\" x2=\"200\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"28\" x2=\"210\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"226\" y1=\"28\" x2=\"220\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"28\" x2=\"230\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"246\" y1=\"28\" x2=\"240\" y2=\"20\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"85\" y1=\"28\" x2=\"150\" y2=\"122\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"215\" y1=\"28\" x2=\"150\" y2=\"122\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"150\" cy=\"122\" r=\"4\" fill=\"#dc2626\"/>\n    <line x1=\"150\" y1=\"122\" x2=\"150\" y2=\"150\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"150\" cy=\"166\" r=\"16\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/>\n    <text x=\"150\" y=\"170\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\">m</text>\n    <text x=\"80\" y=\"20\" font-size=\"12\" font-weight=\"800\">A</text>\n    <text x=\"212\" y=\"20\" font-size=\"12\" font-weight=\"800\">B</text>\n    <text x=\"160\" y=\"128\" font-size=\"12\" font-weight=\"800\">O</text>\n    <text x=\"150\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">60°</text>\n  </svg></div>"
  },
  {
    "id": "ip-de08-p1-q1",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Máy hơi nước do James Watt (Giêm Oát) sáng chế năm 1765 dựa trên những kết quả nghiên cứu về Nhiệt của Vật lí đã tạo nên bước khởi đầu cho cuộc cách mạng công nghiệp",
    "options": [
      {
        "key": "A",
        "text": "lần thứ nhất."
      },
      {
        "key": "B",
        "text": "lần thứ hai."
      },
      {
        "key": "C",
        "text": "lần thứ ba."
      },
      {
        "key": "D",
        "text": "lần thứ tư."
      }
    ],
    "correctKey": "A",
    "explanation": "Máy hơi nước của James Watt là phát minh khởi đầu cho cuộc cách mạng công nghiệp lần thứ nhất."
  },
  {
    "id": "ip-de08-p1-q2",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Hiện tượng cảm ứng điện từ được tìm ra bởi nhà bác học nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Newton."
      },
      {
        "key": "B",
        "text": "Jun."
      },
      {
        "key": "C",
        "text": "Faraday."
      },
      {
        "key": "D",
        "text": "Edison."
      }
    ],
    "correctKey": "C",
    "explanation": "Michael Faraday là nhà bác học tìm ra hiện tượng cảm ứng điện từ."
  },
  {
    "id": "ip-de08-p1-q3",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Biển báo nào dưới đây cảnh báo nơi nguy hiểm về điện?",
    "options": [
      {
        "key": "A",
        "text": "Biển báo A (hình tam giác vàng có tia sét)."
      },
      {
        "key": "B",
        "text": "Biển báo B (hình tam giác vàng có biểu tượng phóng xạ)."
      },
      {
        "key": "C",
        "text": "Biển báo C (hình tam giác vàng có biểu tượng nguy hiểm sinh học)."
      },
      {
        "key": "D",
        "text": "Biển báo D (hình tam giác vàng có dấu chấm than)."
      }
    ],
    "correctKey": "A",
    "explanation": "Biển báo tam giác vàng chứa biểu tượng tia sét (A) cảnh báo nơi nguy hiểm về điện.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 542 130\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <g transform=\"translate(8,6)\"><polygon points=\"62,15.82488 14.699999999999996,90.30088 109.30000000000001,90.30088\" fill=\"#facc15\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"translate(62,64)\"><polygon points=\"-3,-22 10,-22 -1,-5 12,-5 -8,22 -2,2 -12,2\" fill=\"#0f172a\"/></g><text x=\"62\" y=\"106.30088\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">A</text></g>\n    <g transform=\"translate(142,6)\"><polygon points=\"62,15.82488 14.699999999999996,90.30088 109.30000000000001,90.30088\" fill=\"#facc15\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"translate(62,64)\"><circle cx=\"0\" cy=\"0\" r=\"5\" fill=\"#0f172a\"/><path d=\"M -5,-4 L -17,-17 A 22,22 0 0 1 17,-17 L 5,-4 Z M 6,1 L 24,1 A 22,22 0 0 1 11,21 L 2,6 Z M -6,1 L -2,6 L -11,21 A 22,22 0 0 1 -24,1 Z\" fill=\"#0f172a\"/></g><text x=\"62\" y=\"106.30088\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">B</text></g>\n    <g transform=\"translate(276,6)\"><polygon points=\"62,15.82488 14.699999999999996,90.30088 109.30000000000001,90.30088\" fill=\"#facc15\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"translate(62,64)\"><circle cx=\"0\" cy=\"-7\" r=\"9\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"3\"/><circle cx=\"-7\" cy=\"5\" r=\"9\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"3\"/><circle cx=\"7\" cy=\"5\" r=\"9\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><text x=\"62\" y=\"106.30088\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">C</text></g>\n    <g transform=\"translate(410,6)\"><polygon points=\"62,15.82488 14.699999999999996,90.30088 109.30000000000001,90.30088\" fill=\"#facc15\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"translate(62,64)\"><rect x=\"-3.5\" y=\"-22\" width=\"7\" height=\"28\" rx=\"3\" fill=\"#0f172a\"/><circle cx=\"0\" cy=\"16\" r=\"4.5\" fill=\"#0f172a\"/></g><text x=\"62\" y=\"106.30088\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">D</text></g>\n  </svg></div>"
  },
  {
    "id": "ip-de08-p1-q4",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Nếu thấy có người bị điện giật chúng ta không được",
    "options": [
      {
        "key": "A",
        "text": "tách người bị giật ra khỏi nguồn điện bằng dụng cụ cách điện."
      },
      {
        "key": "B",
        "text": "dùng tay không để kéo người bị giật ra khỏi nguồn điện."
      },
      {
        "key": "C",
        "text": "chạy nhanh ngắt nguồn điện."
      },
      {
        "key": "D",
        "text": "chạy đi gọi người tới cứu chữa."
      }
    ],
    "correctKey": "B",
    "explanation": "Không được dùng tay không kéo người bị điện giật vì dòng điện sẽ truyền qua cơ thể người cứu."
  },
  {
    "id": "ip-de08-p1-q5",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Gọi Ā và ΔA lần lượt là giá trị trung bình và sai số tuyệt đối của phép đo một đại lượng vật lí. Biểu thức nào dưới đây được dùng để biểu diễn kết quả đo của đại lượng A?",
    "options": [
      {
        "key": "A",
        "text": "A = Ā - ΔA."
      },
      {
        "key": "B",
        "text": "A = Ā + ΔA."
      },
      {
        "key": "C",
        "text": "A = Ā ± ΔA."
      },
      {
        "key": "D",
        "text": "A = Ā."
      }
    ],
    "correctKey": "C",
    "explanation": "Kết quả đo đại lượng vật lí A được biểu diễn theo quy tắc chuẩn là A = Ā ± ΔA."
  },
  {
    "id": "ip-de08-p1-q6",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Một học sinh thực hiện phép đo thời gian rơi tự do của một vật được kết quả: t = (0,118 ± 0,002) s. Sai số tỉ đối của phép đo đó bằng",
    "options": [
      {
        "key": "A",
        "text": "2,0%."
      },
      {
        "key": "B",
        "text": "1,7%."
      },
      {
        "key": "C",
        "text": "5,9%."
      },
      {
        "key": "D",
        "text": "1,2%."
      }
    ],
    "correctKey": "B",
    "explanation": "Sai số tỉ đối δt = (Δt / t̄)·100% = (0,002 / 0,118)·100% ≈ 1,7%."
  },
  {
    "id": "ip-de08-p1-q7",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Bạn An đi từ nhà (N) tới trường (T) và từ trường về siêu thị (S) như hình dưới. Độ lớn độ dịch chuyển của bạn An trong cả chuyến đi trên là",
    "options": [
      {
        "key": "A",
        "text": "1200 m."
      },
      {
        "key": "B",
        "text": "1600 m."
      },
      {
        "key": "C",
        "text": "800 m."
      },
      {
        "key": "D",
        "text": "400 m."
      }
    ],
    "correctKey": "C",
    "explanation": "Vị trí đầu là nhà N (x_N = 0 m) và vị trí cuối là siêu thị S (x_S = 800 m) nên độ lớn độ dịch chuyển là d = |800 - 0| = 800 m.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 520 98\" class=\"w-full max-w-[500px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"26\" y1=\"62\" x2=\"495\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <polygon points=\"504,62 494,57 494,67\" fill=\"#0f172a\"/>\n    <text x=\"502\" y=\"82\" text-anchor=\"end\" font-size=\"10.5\" font-weight=\"700\">x (m)</text>\n    <line x1=\"44.0\" y1=\"56\" x2=\"44.0\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><text x=\"44.0\" y=\"83\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><circle cx=\"44.0\" cy=\"62\" r=\"4\" fill=\"#dc2626\"/><text x=\"44.0\" y=\"44\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1d4ed8\">N</text><line x1=\"114.8\" y1=\"56\" x2=\"114.8\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><text x=\"114.8\" y=\"83\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">200</text><circle cx=\"114.8\" cy=\"62\" r=\"4\" fill=\"#dc2626\"/><text x=\"114.8\" y=\"44\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1d4ed8\">An</text><line x1=\"185.7\" y1=\"56\" x2=\"185.7\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><text x=\"185.7\" y=\"83\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">400</text><circle cx=\"185.7\" cy=\"62\" r=\"4\" fill=\"#dc2626\"/><text x=\"185.7\" y=\"44\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1d4ed8\">X</text><line x1=\"256.5\" y1=\"56\" x2=\"256.5\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><text x=\"256.5\" y=\"83\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">600</text><line x1=\"327.3\" y1=\"56\" x2=\"327.3\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><text x=\"327.3\" y=\"83\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">800</text><circle cx=\"327.3\" cy=\"62\" r=\"4\" fill=\"#dc2626\"/><text x=\"327.3\" y=\"44\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1d4ed8\">S</text><line x1=\"398.2\" y1=\"56\" x2=\"398.2\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><text x=\"398.2\" y=\"83\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1000</text><line x1=\"469.0\" y1=\"56\" x2=\"469.0\" y2=\"68\" stroke=\"#0f172a\" stroke-width=\"1.6\"/><text x=\"469.0\" y=\"83\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1200</text><circle cx=\"469.0\" cy=\"62\" r=\"4\" fill=\"#dc2626\"/><text x=\"469.0\" y=\"44\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#1d4ed8\">T</text>\n  </svg></div>"
  },
  {
    "id": "ip-de08-p1-q8",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Hình bên là đồ thị độ dịch chuyển – thời gian của bốn vật chuyển động thẳng theo một hướng xác định. Vật có tốc độ chuyển động lớn nhất là",
    "options": [
      {
        "key": "A",
        "text": "vật 1."
      },
      {
        "key": "B",
        "text": "vật 2."
      },
      {
        "key": "C",
        "text": "vật 3."
      },
      {
        "key": "D",
        "text": "vật 4."
      }
    ],
    "correctKey": "B",
    "explanation": "Trên đồ thị d - t, độ dốc (hệ số góc) càng lớn thì tốc độ chuyển động càng lớn; đường 2 dốc nhất nên vật 2 có tốc độ lớn nhất.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><polyline points=\"50.0,186.0 133.8,35.1\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><polyline points=\"50.0,186.0 212.4,38.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><polyline points=\"50.0,186.0 272.7,84.3\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><polyline points=\"50.0,186.0 291.0,136.8\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><text x=\"137.8\" y=\"37.1\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">(2)</text><text x=\"216.4\" y=\"40.4\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">(4)</text><text x=\"276.7\" y=\"86.3\" font-size=\"11\" font-weight=\"700\" fill=\"#16a34a\">(1)</text><text x=\"295.0\" y=\"138.8\" font-size=\"11\" font-weight=\"700\" fill=\"#d97706\">(3)</text></svg></div>"
  },
  {
    "id": "ip-de08-p1-q9",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Đại lượng được xác định bằng thương số giữa quãng đường đi được với thời gian chuyển động gọi là",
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
        "text": "gia tốc."
      },
      {
        "key": "D",
        "text": "độ dịch chuyển."
      }
    ],
    "correctKey": "A",
    "explanation": "Tốc độ trung bình được xác định bằng thương số v_tb = s / t."
  },
  {
    "id": "ip-de08-p1-q10",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Công thức liên hệ giữa độ dịch chuyển, vận tốc và gia tốc của chuyển động thẳng biến đổi đều là",
    "options": [
      {
        "key": "A",
        "text": "v_t + v₀ = 2ad."
      },
      {
        "key": "B",
        "text": "v_t² + v₀² = 2ad."
      },
      {
        "key": "C",
        "text": "v_t - v₀ = 2ad."
      },
      {
        "key": "D",
        "text": "v_t² - v₀² = 2ad."
      }
    ],
    "correctKey": "D",
    "explanation": "Hệ thức độc lập thời gian của chuyển động thẳng biến đổi đều là v_t² - v₀² = 2ad."
  },
  {
    "id": "ip-de08-p1-q11",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Một xe máy đang đứng yên, sau đó khởi động và bắt đầu tăng tốc. Nếu chọn chiều dương là chiều chuyển động của xe, nhận xét nào sau đây về gia tốc a và vận tốc v của xe là đúng?",
    "options": [
      {
        "key": "A",
        "text": "a < 0, v < 0."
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
        "text": "a < 0, v > 0."
      }
    ],
    "correctKey": "B",
    "explanation": "Xe đi theo chiều dương nên v > 0; chuyển động nhanh dần nên a cùng dấu với v, do đó a > 0."
  },
  {
    "id": "ip-de08-p1-q12",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Một vật được ném theo phương ngang từ độ cao H với vận tốc ban đầu v₀ tại nơi có gia tốc trọng trường là g. Tầm xa vật đạt được là",
    "options": [
      {
        "key": "A",
        "text": "L = v₀·√(2H/g)."
      },
      {
        "key": "B",
        "text": "L = v₀·(2H/g)."
      },
      {
        "key": "C",
        "text": "L = v₀·√(H/(2g))."
      },
      {
        "key": "D",
        "text": "L = v₀·√(H/g)."
      }
    ],
    "correctKey": "A",
    "explanation": "Thời gian rơi t = √(2H/g) nên tầm xa L = v₀·t = v₀·√(2H/g)."
  },
  {
    "id": "ip-de08-p1-q13",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 13",
    "question": "Trong thí nghiệm về chuyển động ném ngang, dùng búa đập nhẹ vào thanh thép khi đó bi B sẽ rơi tự do, đồng thời đẩy bi A theo phương ngang với vận tốc v₀. Theo thí nghiệm thì",
    "options": [
      {
        "key": "A",
        "text": "thời gian rơi của bi A tăng lên nếu gõ búa mạnh hơn."
      },
      {
        "key": "B",
        "text": "bi A rơi chạm sàn trước bi B."
      },
      {
        "key": "C",
        "text": "hai bi chạm đất cùng lúc."
      },
      {
        "key": "D",
        "text": "bi B rơi chạm sàn trước bi A."
      }
    ],
    "correctKey": "C",
    "explanation": "Thành phần chuyển động theo phương thẳng đứng của bi A giống chuyển động rơi tự do của bi B cùng độ cao nên hai bi chạm đất cùng lúc.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 190\" class=\"w-full max-w-[330px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"20\" y=\"168\" width=\"280\" height=\"10\" fill=\"#475569\"/>\n    <rect x=\"52\" y=\"28\" width=\"52\" height=\"10\" rx=\"2\" fill=\"#334155\"/>\n    <circle cx=\"62\" cy=\"46\" r=\"8\" fill=\"#dc2626\"/>\n    <circle cx=\"98\" cy=\"46\" r=\"8\" fill=\"#2563eb\"/>\n    <line x1=\"62\" y1=\"54\" x2=\"62\" y2=\"160\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/>\n    <path d=\"M 106 46 Q 210 52 248 160\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-dasharray=\"4,3\"/>\n    <circle cx=\"62\" cy=\"160\" r=\"7\" fill=\"#dc2626\" opacity=\"0.7\"/>\n    <circle cx=\"248\" cy=\"160\" r=\"7\" fill=\"#2563eb\" opacity=\"0.7\"/>\n    <text x=\"45\" y=\"49\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\">B</text>\n    <text x=\"112\" y=\"39\" font-size=\"11\" font-weight=\"800\" fill=\"#2563eb\">A</text>\n    <line x1=\"110.0\" y1=\"46.0\" x2=\"149.0\" y2=\"46.0\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><polygon points=\"154.0,46.0 146.0,49.8 146.0,42.2\" fill=\"#2563eb\"/>\n  </svg></div>"
  },
  {
    "id": "ip-de08-p1-q14",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 14",
    "question": "Chuyển động rơi tự do không có đặc điểm nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Là chuyển động thẳng đều."
      },
      {
        "key": "B",
        "text": "Có gia tốc không đổi."
      },
      {
        "key": "C",
        "text": "Có chiều từ trên xuống."
      },
      {
        "key": "D",
        "text": "Có phương thẳng đứng."
      }
    ],
    "correctKey": "A",
    "explanation": "Rơi tự do là chuyển động thẳng nhanh dần đều theo phương thẳng đứng từ trên xuống với gia tốc không đổi g, không phải chuyển động thẳng đều."
  },
  {
    "id": "ip-de08-p1-q15",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 15",
    "question": "Lực và phản lực không có tính chất nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Luôn xuất hiện cùng lúc."
      },
      {
        "key": "B",
        "text": "Luôn cùng loại."
      },
      {
        "key": "C",
        "text": "Luôn cân bằng nhau."
      },
      {
        "key": "D",
        "text": "Luôn cùng giá và ngược chiều."
      }
    ],
    "correctKey": "C",
    "explanation": "Lực và phản lực đặt vào hai vật khác nhau nên không phải hai lực cân bằng."
  },
  {
    "id": "ip-de08-p1-q16",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 16",
    "question": "Một ô tô đang chuyển động thẳng nếu đột ngột phanh gấp thì người ngồi trong xe",
    "options": [
      {
        "key": "A",
        "text": "ngả về phía trước."
      },
      {
        "key": "B",
        "text": "ngả về phía sau."
      },
      {
        "key": "C",
        "text": "ngả sang bên cạnh."
      },
      {
        "key": "D",
        "text": "không có hiện tượng gì."
      }
    ],
    "correctKey": "A",
    "explanation": "Do quán tính, khi xe đột ngột giảm tốc, thân trên của người giữ xu hướng chuyển động tiếp về phía trước nên ngả về phía trước."
  },
  {
    "id": "ip-de08-p1-q17",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 17",
    "question": "Một vật đứng cân bằng dưới tác dụng của ba lực đồng quy có độ lớn F₁ = 10 N; F₂ = 15 N và F₃ = 20 N. Hợp lực của hai lực F₁ và F₃ có độ lớn",
    "options": [
      {
        "key": "A",
        "text": "10 N."
      },
      {
        "key": "B",
        "text": "15 N."
      },
      {
        "key": "C",
        "text": "30 N."
      },
      {
        "key": "D",
        "text": "25 N."
      }
    ],
    "correctKey": "B",
    "explanation": "Vì vật cân bằng nên F₁ + F₃ = -F₂ (dạng vectơ), suy ra độ lớn hợp lực của F₁ và F₃ bằng F₂ = 15 N."
  },
  {
    "id": "ip-de08-p1-q18",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần I. Trắc nghiệm nhiều phương án lựa chọn",
    "partShort": "IP Đề 08 • TN",
    "type": "mcq",
    "numberLabel": "Câu 18",
    "question": "Một vật có khối lượng 20 kg chịu tác dụng của một lực có độ lớn 15 N. Độ lớn gia tốc của vật thu được là",
    "options": [
      {
        "key": "A",
        "text": "0,75 m/s²."
      },
      {
        "key": "B",
        "text": "1,5 m/s²."
      },
      {
        "key": "C",
        "text": "2 m/s²."
      },
      {
        "key": "D",
        "text": "0,2 m/s²."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật II Newton: a = F/m = 15/20 = 0,75 m/s²."
  },
  {
    "id": "ip-de08-p2-q1",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần II. Câu trắc nghiệm đúng sai",
    "partShort": "IP Đề 08 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Thầy Nam muốn đi từ Quảng trường Ba Đình Hà Nội đến phường Bắc Giang (TP Bắc Giang cũ) bằng ô tô. Theo chỉ đường của Google Maps thầy Nam có thể đi theo CT09 hoặc CT01.",
    "items": [
      {
        "label": "a)",
        "statement": "Đi theo CT09 thì chiều dài quãng đường đi là 71,3 km.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Độ lớn độ dịch chuyển là 71,3 km.",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Đi theo CT01 thì thời gian đi là 1 giờ 29 phút.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Đi theo CT01 có tốc độ trung bình lớn hơn khi đi theo CT09.",
        "answer": "S"
      }
    ],
    "explanation": "Trên bản đồ, tuyến CT09 dài 71,3 km đi hết 1 giờ 25 phút (a đúng), tuyến CT01 dài 57,8 km đi hết 1 giờ 29 phút (c đúng); độ lớn độ dịch chuyển là đường thẳng nối hai điểm đầu–cuối nên nhỏ hơn quãng đường cong 71,3 km (b sai); tốc độ trung bình trên CT01 là 57,8/(89/60) ≈ 39,0 km/h nhỏ hơn trên CT09 là 71,3/(85/60) ≈ 50,3 km/h (d sai).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 380 210\" class=\"w-full max-w-[390px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"0\" y=\"0\" width=\"380\" height=\"210\" rx=\"10\" fill=\"#ecfeff\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/>\n    <path d=\"M 48 170 Q 150 90 330 42\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"5\"/>\n    <path d=\"M 48 170 Q 210 155 330 42\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-dasharray=\"6,3\"/>\n    <circle cx=\"48\" cy=\"170\" r=\"6\" fill=\"#16a34a\"/>\n    <circle cx=\"330\" cy=\"42\" r=\"6\" fill=\"#dc2626\"/>\n    <text x=\"48\" y=\"192\" font-size=\"10.5\" font-weight=\"800\" fill=\"#0f172a\">Quảng trường Ba Đình</text>\n    <text x=\"336\" y=\"45\" text-anchor=\"end\" font-size=\"10.5\" font-weight=\"800\" fill=\"#dc2626\">Tp. Bắc Giang</text>\n    <rect x=\"92\" y=\"48\" width=\"160\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/>\n    <text x=\"172\" y=\"63\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#1d4ed8\">CT09: 1 giờ 25 phút</text>\n    <text x=\"172\" y=\"77\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0f172a\">71,3 km</text>\n    <rect x=\"176\" y=\"124\" width=\"176\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"1.4\"/>\n    <text x=\"264\" y=\"139\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#334155\">CT01 (Từ Sơn - Bắc Ninh)</text>\n    <text x=\"264\" y=\"153\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#0f172a\">1 giờ 29 phút • 57,8 km</text>\n  </svg></div>"
  },
  {
    "id": "ip-de08-p2-q2",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần II. Câu trắc nghiệm đúng sai",
    "partShort": "IP Đề 08 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Hình bên dưới là đồ thị độ dịch chuyển - thời gian của xe (1) và xe (2) cùng chuyển động trên một đường thẳng.",
    "items": [
      {
        "label": "a)",
        "statement": "Khi hai xe có độ dịch chuyển bằng nhau thì thời gian chuyển động của xe (2) là 1,5 h.",
        "answer": "S"
      },
      {
        "label": "b)",
        "statement": "Xe (1) chuyển động nhanh hơn xe (2).",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Tốc độ của xe (2) là 60 km/h.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Hai xe cùng chuyển động thẳng đều theo chiều dương.",
        "answer": "Đ"
      }
    ],
    "explanation": "Xe (2) xuất phát tại t = 0,5 h nên khi gặp xe (1) ở t = 1,5 h (cùng d = 60 km), thời gian chuyển động của xe (2) là 1,5 - 0,5 = 1 h (a sai); tốc độ xe (1) là (60 - 10)/1,5 ≈ 33,3 km/h nhỏ hơn tốc độ xe (2) là (60 - 0)/(1,5 - 0,5) = 60 km/h (b sai, c đúng); cả hai đồ thị đều là đường thẳng dốc lên nên hai xe cùng chuyển động thẳng đều theo chiều dương (d đúng).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"127.1\" y1=\"22\" x2=\"127.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"204.1\" y1=\"22\" x2=\"204.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"281.2\" y1=\"22\" x2=\"281.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"163.2\" x2=\"312\" y2=\"163.2\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"140.4\" x2=\"312\" y2=\"140.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"117.7\" x2=\"312\" y2=\"117.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"94.9\" x2=\"312\" y2=\"94.9\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"72.1\" x2=\"312\" y2=\"72.1\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"49.3\" x2=\"312\" y2=\"49.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (h)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (km)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"127.1\" y1=\"183.0\" x2=\"127.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"127.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0,5</text><line x1=\"204.1\" y1=\"183.0\" x2=\"204.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"204.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1</text><line x1=\"281.2\" y1=\"183.0\" x2=\"281.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"281.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1,5</text><line x1=\"47.0\" y1=\"163.2\" x2=\"53.0\" y2=\"163.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"166.7\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"47.0\" y1=\"140.4\" x2=\"53.0\" y2=\"140.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"143.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"47.0\" y1=\"117.7\" x2=\"53.0\" y2=\"117.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"121.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"47.0\" y1=\"94.9\" x2=\"53.0\" y2=\"94.9\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"98.4\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">40</text><line x1=\"47.0\" y1=\"72.1\" x2=\"53.0\" y2=\"72.1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"75.6\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">50</text><line x1=\"47.0\" y1=\"49.3\" x2=\"53.0\" y2=\"49.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"52.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">60</text><line x1=\"281.2\" y1=\"49.3\" x2=\"281.2\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"281.2\" y1=\"49.3\" x2=\"50.0\" y2=\"49.3\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,163.2 281.2,49.3\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"163.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"281.2\" cy=\"49.3\" r=\"3.2\" fill=\"#2563eb\"/><polyline points=\"127.1,186.0 204.1,117.7 281.2,49.3\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"127.1\" cy=\"186.0\" r=\"3.2\" fill=\"#dc2626\"/><circle cx=\"204.1\" cy=\"117.7\" r=\"3.2\" fill=\"#dc2626\"/><circle cx=\"281.2\" cy=\"49.3\" r=\"3.2\" fill=\"#dc2626\"/><text x=\"141.9\" y=\"91.4\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">(1)</text><text x=\"212.1\" y=\"121.7\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">(2)</text></svg></div>"
  },
  {
    "id": "ip-de08-p3-q1",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần III. Câu trắc nghiệm trả lời ngắn",
    "partShort": "IP Đề 08 • TLN",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Treo một vật nặng vào một lực kế. Biết lực kế chỉ 5 N, lấy g = 9,8 m/s². Khối lượng của vật bằng bao nhiêu kg (làm tròn kết quả đến chữ số hàng phần trăm)?",
    "acceptedAnswers": [
      "0,51",
      "0.51"
    ],
    "displayAnswer": "0,51",
    "explanation": "Khi vật cân bằng, số chỉ lực kế bằng trọng lượng P = mg = 5 N ⇒ m = 5 / 9,8 ≈ 0,51 kg.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 195\" class=\"w-full max-w-[260px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <circle cx=\"140\" cy=\"36\" r=\"11\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3\"/>\n    <rect x=\"124\" y=\"48\" width=\"32\" height=\"72\" rx=\"4\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <line x1=\"140\" y1=\"54\" x2=\"140\" y2=\"114\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <polygon points=\"140,86 150,82 150,90\" fill=\"#dc2626\"/>\n    <path d=\"M 140 120 L 140 138 Q 140 146 134 146\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2.2\"/>\n    <rect x=\"122\" y=\"146\" width=\"36\" height=\"32\" rx=\"3\" fill=\"#94a3b8\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <text x=\"140\" y=\"166\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#fff\">m</text>\n    <text x=\"172\" y=\"92\" font-size=\"10.5\" font-weight=\"700\">Lực kế 5 N</text>\n  </svg></div>"
  },
  {
    "id": "ip-de08-p3-q2",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • Phần III. Câu trắc nghiệm trả lời ngắn",
    "partShort": "IP Đề 08 • TLN",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Hai lực đồng quy có phương vuông góc với nhau có độ lớn lần lượt là 9 N và 12 N. Hợp lực của hai lực này có độ lớn bằng bao nhiêu Newton?",
    "acceptedAnswers": [
      "15"
    ],
    "displayAnswer": "15",
    "explanation": "Hai lực vuông góc nên độ lớn hợp lực F = √(F₁² + F₂²) = √(9² + 12²) = 15 N."
  },
  {
    "id": "ip-de08-tl-q1a",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • II. Tự luận",
    "partShort": "IP Đề 08 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1a",
    "question": "Một vật rơi tự do từ độ cao 44,1 m so với mặt đất. Lấy g = 9,8 m/s². Hãy tính: a) Thời gian vật rơi đến khi chạm đất.",
    "acceptedAnswers": [
      "t = 3 s",
      "3"
    ],
    "displayAnswer": "t = 3 s",
    "explanation": "h = ½·g·t² ⇒ t = √(2h/g) = √(2·44,1 / 9,8) = √9 = 3 s."
  },
  {
    "id": "ip-de08-tl-q1b",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • II. Tự luận",
    "partShort": "IP Đề 08 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1b",
    "question": "Một vật rơi tự do từ độ cao 44,1 m so với mặt đất. Lấy g = 9,8 m/s². Hãy tính: b) Độ lớn vận tốc của vật lúc chạm đất.",
    "acceptedAnswers": [
      "v = 29,4 m/s",
      "29,4",
      "29.4"
    ],
    "displayAnswer": "v = 29,4 m/s",
    "explanation": "v = g·t = 9,8·3 = 29,4 m/s."
  },
  {
    "id": "ip-de08-tl-q2a",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • II. Tự luận",
    "partShort": "IP Đề 08 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2a",
    "question": "Một vật chuyển động thẳng có đồ thị vận tốc - thời gian như hình vẽ. a) Mô tả chuyển động của vật (không cần tính toán).",
    "acceptedAnswers": [
      "0 – 10 s: nhanh dần đều; 10 – 30 s: thẳng đều; 30 – 50 s: chậm dần đều"
    ],
    "displayAnswer": "0 – 10 s: nhanh dần đều; 10 – 30 s: thẳng đều; 30 – 50 s: chậm dần đều",
    "explanation": "Từ 0 – 10 s: vật chuyển động thẳng nhanh dần đều; từ 10 – 30 s: chuyển động thẳng đều; từ 30 – 50 s: chuyển động thẳng chậm dần đều rồi dừng lại.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"92.3\" y1=\"22\" x2=\"92.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"134.5\" y1=\"22\" x2=\"134.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"176.8\" y1=\"22\" x2=\"176.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"219.0\" y1=\"22\" x2=\"219.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"261.3\" y1=\"22\" x2=\"261.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"303.5\" y1=\"22\" x2=\"303.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"159.8\" x2=\"312\" y2=\"159.8\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"133.5\" x2=\"312\" y2=\"133.5\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"107.3\" x2=\"312\" y2=\"107.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"81.0\" x2=\"312\" y2=\"81.0\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"54.8\" x2=\"312\" y2=\"54.8\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"28.6\" x2=\"312\" y2=\"28.6\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"92.3\" y1=\"183.0\" x2=\"92.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"92.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"134.5\" y1=\"183.0\" x2=\"134.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"134.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"176.8\" y1=\"183.0\" x2=\"176.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"176.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"219.0\" y1=\"183.0\" x2=\"219.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"219.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">40</text><line x1=\"261.3\" y1=\"183.0\" x2=\"261.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"261.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">50</text><line x1=\"303.5\" y1=\"183.0\" x2=\"303.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"303.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">60</text><line x1=\"47.0\" y1=\"159.8\" x2=\"53.0\" y2=\"159.8\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"163.3\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"47.0\" y1=\"133.5\" x2=\"53.0\" y2=\"133.5\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"137.0\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"47.0\" y1=\"107.3\" x2=\"53.0\" y2=\"107.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"110.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"47.0\" y1=\"81.0\" x2=\"53.0\" y2=\"81.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"84.5\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"47.0\" y1=\"54.8\" x2=\"53.0\" y2=\"54.8\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"58.3\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"47.0\" y1=\"28.6\" x2=\"53.0\" y2=\"28.6\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"32.1\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">12</text><polyline points=\"50.0,186.0 92.3,54.8 176.8,54.8 261.3,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"92.3\" cy=\"54.8\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"176.8\" cy=\"54.8\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"261.3\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de08-tl-q2b",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • II. Tự luận",
    "partShort": "IP Đề 08 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2b",
    "question": "Một vật chuyển động thẳng có đồ thị vận tốc - thời gian như hình vẽ. b) Tính gia tốc của vật trong 10 s đầu.",
    "acceptedAnswers": [
      "a = 1 m/s²",
      "1"
    ],
    "displayAnswer": "a = 1 m/s²",
    "explanation": "Trong 10 s đầu, v tăng đều từ 0 đến 10 m/s nên a = Δv/Δt = (10 - 0)/(10 - 0) = 1 m/s².",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"92.3\" y1=\"22\" x2=\"92.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"134.5\" y1=\"22\" x2=\"134.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"176.8\" y1=\"22\" x2=\"176.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"219.0\" y1=\"22\" x2=\"219.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"261.3\" y1=\"22\" x2=\"261.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"303.5\" y1=\"22\" x2=\"303.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"159.8\" x2=\"312\" y2=\"159.8\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"133.5\" x2=\"312\" y2=\"133.5\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"107.3\" x2=\"312\" y2=\"107.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"81.0\" x2=\"312\" y2=\"81.0\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"54.8\" x2=\"312\" y2=\"54.8\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"28.6\" x2=\"312\" y2=\"28.6\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"92.3\" y1=\"183.0\" x2=\"92.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"92.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"134.5\" y1=\"183.0\" x2=\"134.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"134.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"176.8\" y1=\"183.0\" x2=\"176.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"176.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"219.0\" y1=\"183.0\" x2=\"219.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"219.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">40</text><line x1=\"261.3\" y1=\"183.0\" x2=\"261.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"261.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">50</text><line x1=\"303.5\" y1=\"183.0\" x2=\"303.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"303.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">60</text><line x1=\"47.0\" y1=\"159.8\" x2=\"53.0\" y2=\"159.8\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"163.3\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"47.0\" y1=\"133.5\" x2=\"53.0\" y2=\"133.5\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"137.0\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"47.0\" y1=\"107.3\" x2=\"53.0\" y2=\"107.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"110.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"47.0\" y1=\"81.0\" x2=\"53.0\" y2=\"81.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"84.5\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"47.0\" y1=\"54.8\" x2=\"53.0\" y2=\"54.8\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"58.3\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"47.0\" y1=\"28.6\" x2=\"53.0\" y2=\"28.6\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"32.1\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">12</text><polyline points=\"50.0,186.0 92.3,54.8 176.8,54.8 261.3,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"92.3\" cy=\"54.8\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"176.8\" cy=\"54.8\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"261.3\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de08-tl-q2c",
    "testGroup": "ip-de-8",
    "part": "Đề 08 IPclass • Sở GD&ĐT Bắc Ninh (2025) • II. Tự luận",
    "partShort": "IP Đề 08 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2c",
    "question": "Một vật chuyển động thẳng có đồ thị vận tốc - thời gian như hình vẽ. c) Tính tốc độ trung bình của vật trong 30 s đầu.",
    "acceptedAnswers": [
      "v_tb ≈ 8,3 m/s",
      "8,3",
      "8.3"
    ],
    "displayAnswer": "v_tb ≈ 8,3 m/s",
    "explanation": "Quãng đường trong 30 s đầu bằng diện tích hình thang dưới đồ thị v-t: s = ½·10·10 + 10·(30 - 10) = 50 + 200 = 250 m. Tốc độ trung bình v_tb = s/t = 250/30 ≈ 8,3 m/s.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"92.3\" y1=\"22\" x2=\"92.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"134.5\" y1=\"22\" x2=\"134.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"176.8\" y1=\"22\" x2=\"176.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"219.0\" y1=\"22\" x2=\"219.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"261.3\" y1=\"22\" x2=\"261.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"303.5\" y1=\"22\" x2=\"303.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"159.8\" x2=\"312\" y2=\"159.8\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"133.5\" x2=\"312\" y2=\"133.5\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"107.3\" x2=\"312\" y2=\"107.3\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"81.0\" x2=\"312\" y2=\"81.0\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"54.8\" x2=\"312\" y2=\"54.8\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"28.6\" x2=\"312\" y2=\"28.6\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"92.3\" y1=\"183.0\" x2=\"92.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"92.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"134.5\" y1=\"183.0\" x2=\"134.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"134.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"176.8\" y1=\"183.0\" x2=\"176.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"176.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"219.0\" y1=\"183.0\" x2=\"219.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"219.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">40</text><line x1=\"261.3\" y1=\"183.0\" x2=\"261.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"261.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">50</text><line x1=\"303.5\" y1=\"183.0\" x2=\"303.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"303.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">60</text><line x1=\"47.0\" y1=\"159.8\" x2=\"53.0\" y2=\"159.8\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"163.3\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"47.0\" y1=\"133.5\" x2=\"53.0\" y2=\"133.5\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"137.0\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"47.0\" y1=\"107.3\" x2=\"53.0\" y2=\"107.3\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"110.8\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"47.0\" y1=\"81.0\" x2=\"53.0\" y2=\"81.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"84.5\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"47.0\" y1=\"54.8\" x2=\"53.0\" y2=\"54.8\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"58.3\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"47.0\" y1=\"28.6\" x2=\"53.0\" y2=\"28.6\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"32.1\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">12</text><polyline points=\"50.0,186.0 92.3,54.8 176.8,54.8 261.3,186.0\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"92.3\" cy=\"54.8\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"176.8\" cy=\"54.8\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"261.3\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de09-mcq-01",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần I",
    "partShort": "IP Đề 09 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Huy chương vàng thứ 26 của đoàn thể thao Việt Nam tại Seagame 33 thuộc về môn Canoeing. Khi thi đấu, các vận động viên cầm mái chèo và gạt nước về phía sau. Lực trực tiếp giúp Canoeing tiến về phía trước là",
    "options": [
      {
        "key": "A",
        "text": "lực do nước tác dụng vào mái chèo."
      },
      {
        "key": "B",
        "text": "lực do mái chèo tác dụng vào nước."
      },
      {
        "key": "C",
        "text": "lực đẩy Acsimet của nước lên thuyền."
      },
      {
        "key": "D",
        "text": "lực tay của vận động viên tác dụng lên mái chèo."
      }
    ],
    "correctKey": "A",
    "explanation": "Theo định luật III Newton, khi mái chèo gạt nước về phía sau (tác dụng lực lên nước), nước tác dụng lại vào mái chèo một phản lực hướng về phía trước, trực tiếp đẩy thuyền tiến lên.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 148\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"0\" y=\"0\" width=\"320\" height=\"145\" rx=\"8\" fill=\"#e0f2fe\"/>\n    <path d=\"M 30 96 Q 160 112 290 92 L 265 112 Q 160 126 55 112 Z\" fill=\"#dc2626\" stroke=\"#7f1d1d\" stroke-width=\"1.5\"/>\n    <circle cx=\"135\" cy=\"70\" r=\"10\" fill=\"#fde68a\" stroke=\"#0f172a\"/>\n    <circle cx=\"195\" cy=\"70\" r=\"10\" fill=\"#fde68a\" stroke=\"#0f172a\"/>\n    <line x1=\"138\" y1=\"80\" x2=\"108\" y2=\"128\" stroke=\"#991b1b\" stroke-width=\"3.5\"/>\n    <line x1=\"198\" y1=\"80\" x2=\"168\" y2=\"128\" stroke=\"#991b1b\" stroke-width=\"3.5\"/>\n    <line x1=\"98.0\" y1=\"122.0\" x2=\"70.0\" y2=\"122.0\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"65.0,122.0 73.0,118.2 73.0,125.8\" fill=\"#0284c7\"/>\n    <line x1=\"205.0\" y1=\"62.0\" x2=\"260.0\" y2=\"62.0\" stroke=\"#16a34a\" stroke-width=\"2.2\"/><polygon points=\"265.0,62.0 257.0,65.8 257.0,58.2\" fill=\"#16a34a\"/>\n    <text x=\"160\" y=\"138\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0369a1\">VĐV chèo thuyền gạt nước về sau</text>\n  </svg></div>"
  },
  {
    "id": "ip-de09-mcq-02",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần I",
    "partShort": "IP Đề 09 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Trong tiến trình phát triển của lịch sử nhân loại, đâu là thành tựu đột phá đặc trưng nhất, đóng vai trò \"hạt nhân\" trong cuộc cách mạng công nghiệp lần thứ tư (Cách mạng 4.0)?",
    "options": [
      {
        "key": "A",
        "text": "Robot và máy tính."
      },
      {
        "key": "B",
        "text": "Trí tuệ nhân tạo (AI)."
      },
      {
        "key": "C",
        "text": "Dây chuyền sản xuất ô tô."
      },
      {
        "key": "D",
        "text": "Máy hơi nước."
      }
    ],
    "correctKey": "B",
    "explanation": "Thành tựu đột phá đặc trưng nhất đóng vai trò hạt nhân của Cách mạng công nghiệp lần thứ tư (4.0) là Trí tuệ nhân tạo (AI) gắn với kết nối vạn vật và dữ liệu lớn."
  },
  {
    "id": "ip-de09-mcq-03",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần I",
    "partShort": "IP Đề 09 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Đặt một vật nhỏ dạng hình hộp trên một chiếc xe đồ chơi và cho chúng chuyển động thẳng từ đỉnh một tấm gỗ nhẵn đặt nằm nghiêng (như hình vẽ). Khi xe đồ chơi va mạnh vào vật cản và dừng lại, theo quán tính ta thấy vật nhỏ",
    "options": [
      {
        "key": "A",
        "text": "dừng lại ngay."
      },
      {
        "key": "B",
        "text": "văng về phía sau."
      },
      {
        "key": "C",
        "text": "nảy thẳng đứng lên cao."
      },
      {
        "key": "D",
        "text": "văng về phía trước."
      }
    ],
    "correctKey": "D",
    "explanation": "Khi xe va vào vật cản và dừng lại đột ngột, do quán tính vật nhỏ tiếp tục giữ vận tốc chuyển động hướng xuống dốc nên bị văng về phía trước.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 330 185\" class=\"w-full max-w-[330px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"20\" y1=\"158\" x2=\"310\" y2=\"158\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"56\" y1=\"158\" x2=\"286\" y2=\"62\" stroke=\"#92400e\" stroke-width=\"6\"/>\n    <rect x=\"44\" y=\"128\" width=\"12\" height=\"30\" fill=\"#334155\"/>\n    <rect x=\"236\" y=\"84\" width=\"34\" height=\"74\" fill=\"#3b82f6\" stroke=\"#1e3a8a\"/>\n    <g transform=\"translate(178,105) rotate(-22.6)\">\n      <rect x=\"-26\" y=\"-22\" width=\"52\" height=\"16\" rx=\"4\" fill=\"#22c55e\" stroke=\"#14532d\"/>\n      <circle cx=\"-16\" cy=\"-4\" r=\"5\" fill=\"#0f172a\"/><circle cx=\"16\" cy=\"-4\" r=\"5\" fill=\"#0f172a\"/>\n      <rect x=\"-12\" y=\"-36\" width=\"24\" height=\"14\" rx=\"2\" fill=\"#ef4444\" stroke=\"#7f1d1d\"/>\n    </g>\n    <text x=\"165\" y=\"176\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\">Xe lăn xuống dốc gặp vật cản</text>\n  </svg></div>"
  },
  {
    "id": "ip-de09-mcq-04",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần I",
    "partShort": "IP Đề 09 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Trong thí nghiệm đo gia tốc rơi tự do của viên bi sắt, ta không cần sử dụng thiết bị nào sau đây?",
    "options": [
      {
        "key": "A",
        "text": "Viên bi sắt."
      },
      {
        "key": "B",
        "text": "Thước đo độ dài."
      },
      {
        "key": "C",
        "text": "Lực kế."
      },
      {
        "key": "D",
        "text": "Đồng hồ đo thời gian."
      }
    ],
    "correctKey": "C",
    "explanation": "Để đo gia tốc rơi tự do g = 2s/t², cần viên bi sắt, thước đo quãng đường rơi s và đồng hồ đo thời gian rơi t; không cần lực kế."
  },
  {
    "id": "ip-de09-mcq-05",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần I",
    "partShort": "IP Đề 09 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Kết quả của phép đo gia tốc rơi tự do được viết dưới dạng g = 9,78 ± 0,30 (m/s²). Sai số tỉ đối của phép đo này xấp xỉ là",
    "options": [
      {
        "key": "A",
        "text": "2,5 %."
      },
      {
        "key": "B",
        "text": "4,5 %."
      },
      {
        "key": "C",
        "text": "3,0 %."
      },
      {
        "key": "D",
        "text": "4,0 %."
      }
    ],
    "correctKey": "C",
    "explanation": "Sai số tỉ đối: δg = Δg/ḡ · 100% = 0,30/9,78 · 100% ≈ 3,07%, gần nhất với giá trị 3,0 %."
  },
  {
    "id": "ip-de09-mcq-06",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần I",
    "partShort": "IP Đề 09 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Gọi F⃗_AB là lực do vật A tác dụng lên vật B và F⃗_BA là lực do vật B tác dụng trở lại vật A. Nếu khối lượng của vật A lớn hơn khối lượng của vật B thì theo định luật 3 Newton ta có",
    "options": [
      {
        "key": "A",
        "text": "F_AB < F_BA."
      },
      {
        "key": "B",
        "text": "F⃗_AB = -F⃗_BA."
      },
      {
        "key": "C",
        "text": "F_AB > F_BA."
      },
      {
        "key": "D",
        "text": "F⃗_AB = F⃗_BA."
      }
    ],
    "correctKey": "B",
    "explanation": "Theo định luật III Newton, hai lực tương tác luôn cùng phương, ngược chiều và cùng độ lớn không phụ thuộc vào khối lượng hai vật: F⃗_AB = -F⃗_BA."
  },
  {
    "id": "ip-de09-mcq-07",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần I",
    "partShort": "IP Đề 09 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Một chất điểm M đang chuyển động thẳng nhanh dần đều. Trong các hình vẽ sau, hình vẽ nào biểu diễn đúng mối liên hệ hướng của véctơ vận tốc với hướng của véc tơ gia tốc của chất điểm?",
    "options": [
      {
        "key": "A",
        "text": "Hình 4."
      },
      {
        "key": "B",
        "text": "Hình 3."
      },
      {
        "key": "C",
        "text": "Hình 1."
      },
      {
        "key": "D",
        "text": "Hình 2."
      }
    ],
    "correctKey": "C",
    "explanation": "Trong chuyển động thẳng nhanh dần đều, véctơ gia tốc a⃗ cùng phương, cùng chiều với véctơ vận tốc v⃗, tương ứng với Hình 1 (đáp án C).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 542 122\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <g transform=\"translate(8,8)\"><rect x=\"0\" y=\"0\" width=\"124\" height=\"106\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><circle cx=\"40\" cy=\"54\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"44.0\" y1=\"48.0\" x2=\"97.0\" y2=\"48.0\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"102.0,48.0 94.0,51.8 94.0,44.2\" fill=\"#2563eb\"/><line x1=\"44.0\" y1=\"62.0\" x2=\"97.0\" y2=\"62.0\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"102.0,62.0 94.0,65.8 94.0,58.2\" fill=\"#dc2626\"/><text x=\"64\" y=\"42\" font-size=\"10\" font-weight=\"700\" fill=\"#2563eb\">v⃗</text><text x=\"64\" y=\"76\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">a⃗</text><text x=\"62\" y=\"98\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\">Hình 1</text></g>\n    <g transform=\"translate(142,8)\"><rect x=\"0\" y=\"0\" width=\"124\" height=\"106\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><circle cx=\"40\" cy=\"40\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"44.0\" y1=\"40.0\" x2=\"97.0\" y2=\"40.0\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"102.0,40.0 94.0,43.8 94.0,36.2\" fill=\"#2563eb\"/><line x1=\"40.0\" y1=\"44.0\" x2=\"40.0\" y2=\"77.0\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"40.0,82.0 36.2,74.0 43.8,74.0\" fill=\"#dc2626\"/><text x=\"68\" y=\"34\" font-size=\"10\" font-weight=\"700\" fill=\"#2563eb\">v⃗</text><text x=\"48\" y=\"74\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">a⃗</text><text x=\"62\" y=\"98\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\">Hình 2</text></g>\n    <g transform=\"translate(276,8)\"><rect x=\"0\" y=\"0\" width=\"124\" height=\"106\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><circle cx=\"62\" cy=\"54\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"66.0\" y1=\"54.0\" x2=\"105.0\" y2=\"54.0\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"110.0,54.0 102.0,57.8 102.0,50.2\" fill=\"#2563eb\"/><line x1=\"58.0\" y1=\"54.0\" x2=\"19.0\" y2=\"54.0\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"14.0,54.0 22.0,50.2 22.0,57.8\" fill=\"#dc2626\"/><text x=\"86\" y=\"46\" font-size=\"10\" font-weight=\"700\" fill=\"#2563eb\">v⃗</text><text x=\"28\" y=\"46\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">a⃗</text><text x=\"62\" y=\"98\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\">Hình 3</text></g>\n    <g transform=\"translate(410,8)\"><rect x=\"0\" y=\"0\" width=\"124\" height=\"106\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#e2e8f0\"/><circle cx=\"40\" cy=\"70\" r=\"4.5\" fill=\"#dc2626\"/><line x1=\"44.0\" y1=\"70.0\" x2=\"97.0\" y2=\"70.0\" stroke=\"#2563eb\" stroke-width=\"2\"/><polygon points=\"102.0,70.0 94.0,73.8 94.0,66.2\" fill=\"#2563eb\"/><line x1=\"40.0\" y1=\"66.0\" x2=\"40.0\" y2=\"31.0\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"40.0,26.0 43.8,34.0 36.2,34.0\" fill=\"#dc2626\"/><text x=\"72\" y=\"64\" font-size=\"10\" font-weight=\"700\" fill=\"#2563eb\">v⃗</text><text x=\"48\" y=\"40\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">a⃗</text><text x=\"62\" y=\"98\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\">Hình 4</text></g>\n  </svg></div>"
  },
  {
    "id": "ip-de09-mcq-08",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần I",
    "partShort": "IP Đề 09 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Một vật được ném thẳng đứng lên từ mặt đất với vận tốc ban đầu v⃗₀, tại nơi có gia tốc rơi tự do là g. Bỏ qua mọi lực cản. Độ cao cực đại mà vật lên được so với điểm ném được tính bởi công thức",
    "options": [
      {
        "key": "A",
        "text": "H = v₀/2g."
      },
      {
        "key": "B",
        "text": "H = v₀²/2g."
      },
      {
        "key": "C",
        "text": "H = v₀/g."
      },
      {
        "key": "D",
        "text": "H = v₀²/g."
      }
    ],
    "correctKey": "B",
    "explanation": "Tại độ cao cực đại v = 0. Áp dụng công thức v² - v₀² = -2gH ⇒ 0 - v₀² = -2gH ⇒ H = v₀²/2g."
  },
  {
    "id": "ip-de09-mcq-09",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần I",
    "partShort": "IP Đề 09 • TN",
    "type": "mcq",
    "numberLabel": "Câu 9",
    "question": "Ở cùng một nơi và cùng một độ cao so với mặt đất, người ta đồng thời thả tự do viên bi A và ném viên bi B theo phương ngang. Bỏ qua sức cản không khí thì",
    "options": [
      {
        "key": "A",
        "text": "viên bi B chạm đất sau viên bi A."
      },
      {
        "key": "B",
        "text": "quãng đường đi được của hai viên bi bằng nhau."
      },
      {
        "key": "C",
        "text": "viên bi A chạm đất trước viên bi B."
      },
      {
        "key": "D",
        "text": "viên bi A và viên bi B chạm đất cùng lúc."
      }
    ],
    "correctKey": "D",
    "explanation": "Chuyển động theo phương thẳng đứng của vật ném ngang cũng là rơi tự do từ cùng độ cao h, nên cả hai viên bi có thời gian rơi t = √(2h/g) bằng nhau và chạm đất cùng lúc."
  },
  {
    "id": "ip-de09-mcq-10",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần I",
    "partShort": "IP Đề 09 • TN",
    "type": "mcq",
    "numberLabel": "Câu 10",
    "question": "Trong nội dung nhảy cao tại Seagames 33, vận động viên Bùi Thị Kim Anh sinh năm 2006, Phường Hồng Quang, Tỉnh Ninh Bình đã dành được HCV với mức xà H = 1,86 m. Giả sử khi dậm nhảy, trọng tâm của vận động viên ở độ cao h = 1,2 m so với mặt đất. Vận động viên rời đất với vận tốc ban đầu v⃗₀ hợp với phương ngang một góc α = 60^°. Coi trọng tâm vận động viên là một chất điểm, bỏ qua lực cản không khí và lấy g = 10 m/s². Để vượt qua xà một cách hiệu quả nhất (trọng tâm đạt độ cao cực đại ngay khi ở vị trí cao nhất ở sát phía trên xà), vận động viên phải đặt điểm dậm nhảy cách chân xà một khoảng theo phương ngang L gần giá trị nào nhất sau đây?",
    "options": [
      {
        "key": "A",
        "text": "0,77 m."
      },
      {
        "key": "B",
        "text": "0,63 m."
      },
      {
        "key": "C",
        "text": "0,81 m."
      },
      {
        "key": "D",
        "text": "0,58 m."
      }
    ],
    "correctKey": "A",
    "explanation": "Độ cao trọng tâm cần nâng thêm: Δh = H - h = 1,86 - 1,2 = 0,66 m. Tại đỉnh quỹ đạo: v₀ᵧ² = 2gΔh và thời gian đạt đỉnh t = v₀ᵧ/g. Khoảng cách ngang L = v₀ₓ t = (v₀ₓ v₀ᵧ)/g = v₀ᵧ²/(g tan 60^°) = 2Δh/(tan 60^°) = (2 · 0,66)/√(3) ≈ 0,762 m, gần nhất với 0,77 m."
  },
  {
    "id": "ip-de09-mcq-11",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần I",
    "partShort": "IP Đề 09 • TN",
    "type": "mcq",
    "numberLabel": "Câu 11",
    "question": "Một xe ô tô đang chạy với tốc độ 20 m/s thì hãm phanh, xe chuyển động chậm dần đều thêm được 5s nữa thì dừng lại. Quãng đường mà ô tô đi được kể từ lúc bắt đầu hãm phanh đến lúc dừng lại là",
    "options": [
      {
        "key": "A",
        "text": "18m."
      },
      {
        "key": "B",
        "text": "4m."
      },
      {
        "key": "C",
        "text": "14,4m."
      },
      {
        "key": "D",
        "text": "50m."
      }
    ],
    "correctKey": "D",
    "explanation": "Quãng đường đi được khi chuyển động chậm dần đều đến lúc dừng (v = 0): s = (v₀ + v)/2 t = (20 + 0)/2 · 5 = 50 m."
  },
  {
    "id": "ip-de09-mcq-12",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần I",
    "partShort": "IP Đề 09 • TN",
    "type": "mcq",
    "numberLabel": "Câu 12",
    "question": "Biển báo nào dưới đây được sử dụng để cảnh báo chất ăn mòn trong phòng thí nghiệm?",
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
        "text": "Hình 1."
      },
      {
        "key": "D",
        "text": "Hình 4."
      }
    ],
    "correctKey": "D",
    "explanation": "Hình 4 là biển báo tam giác vàng có biểu tượng hai ống nghiệm nhỏ chất lỏng ăn mòn làm hư hại kim loại và bàn tay, dùng để cảnh báo chất ăn mòn.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 542 130\" class=\"w-full max-w-[540px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <g transform=\"translate(8,6)\"><polygon points=\"62,15.82488 14.699999999999996,90.30088 109.30000000000001,90.30088\" fill=\"#facc15\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"translate(62,64)\"><circle cx=\"-2\" cy=\"6\" r=\"10\" fill=\"#0f172a\"/><path d=\"M -2,-4 L -10,-18 M -2,-4 L 12,-14 M 6,6 L 20,-2 M -10,0 L -22,-8\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><text x=\"62\" y=\"106.30088\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">Hình 1</text></g>\n    <g transform=\"translate(142,6)\"><polygon points=\"62,15.82488 14.699999999999996,90.30088 109.30000000000001,90.30088\" fill=\"#facc15\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"translate(62,64)\"><polygon points=\"-3,-22 10,-22 -1,-5 12,-5 -8,22 -2,2 -12,2\" fill=\"#0f172a\"/></g><text x=\"62\" y=\"106.30088\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">Hình 2</text></g>\n    <g transform=\"translate(276,6)\"><polygon points=\"62,15.82488 14.699999999999996,90.30088 109.30000000000001,90.30088\" fill=\"#facc15\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"translate(62,64)\"><path d=\"M -14,16 C -18,4 -10,-6 -14,-16 M 0,16 C -4,4 4,-6 0,-16 M 14,16 C 10,4 18,-6 14,-16\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.6\"/><line x1=\"-22\" y1=\"20\" x2=\"22\" y2=\"20\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><text x=\"62\" y=\"106.30088\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">Hình 3</text></g>\n    <g transform=\"translate(410,6)\"><polygon points=\"62,15.82488 14.699999999999996,90.30088 109.30000000000001,90.30088\" fill=\"#facc15\" stroke=\"#0f172a\" stroke-width=\"3\" stroke-linejoin=\"round\"/><g transform=\"translate(62,64)\"><rect x=\"-24\" y=\"-20\" width=\"8\" height=\"16\" transform=\"rotate(35 -20 -12)\" fill=\"#0f172a\"/><rect x=\"14\" y=\"-20\" width=\"8\" height=\"16\" transform=\"rotate(-35 18 -12)\" fill=\"#0f172a\"/><rect x=\"-24\" y=\"14\" width=\"22\" height=\"5\" fill=\"#0f172a\"/><rect x=\"4\" y=\"14\" width=\"20\" height=\"5\" rx=\"2\" fill=\"#0f172a\"/><circle cx=\"-12\" cy=\"4\" r=\"2.2\" fill=\"#0f172a\"/><circle cx=\"12\" cy=\"4\" r=\"2.2\" fill=\"#0f172a\"/></g><text x=\"62\" y=\"106.30088\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#0f172a\">Hình 4</text></g>\n  </svg></div>"
  },
  {
    "id": "ip-de09-tf-01",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần II",
    "partShort": "IP Đề 09 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Cho đồ thị độ dịch chuyển theo thời gian của một xe máy chạy trên một đường thẳng như hình vẽ bên.",
    "items": [
      {
        "label": "a)",
        "statement": "Xe máy đang chuyển động thẳng nhanh dần đều.",
        "answer": "S"
      },
      {
        "label": "b)",
        "statement": "Trong 2 h đầu, quãng đường xe máy đi được bằng độ dịch chuyển.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Tốc độ trung bình của xe máy là 45 km/h.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Quãng đường xe máy đi được trong 1,75 h là 67,5 km.",
        "answer": "S"
      }
    ],
    "explanation": "a) Đồ thị độ dịch chuyển theo thời gian d - t là đoạn thẳng đi qua gốc tọa độ nên xe chuyển động thẳng đều, không phải nhanh dần đều. b) Xe chuyển động thẳng đều theo một chiều (độ dịch chuyển tăng đều từ 0 đến 90 km) nên quãng đường đi được bằng độ lớn độ dịch chuyển. c) Tốc độ trung bình trong 2 h: v = s/t = 90/2 = 45 km/h. d) Quãng đường đi được trong 1,75 h là s = v · t = 45 · 1,75 = 78,75 km ≠ 67,5 km.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"109.5\" y1=\"22\" x2=\"109.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"169.1\" y1=\"22\" x2=\"169.1\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"228.6\" y1=\"22\" x2=\"228.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"288.2\" y1=\"22\" x2=\"288.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"112.2\" x2=\"312\" y2=\"112.2\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"38.4\" x2=\"312\" y2=\"38.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (h)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">d (km)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"109.5\" y1=\"183.0\" x2=\"109.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"109.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0,5</text><line x1=\"169.1\" y1=\"183.0\" x2=\"169.1\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"169.1\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1</text><line x1=\"228.6\" y1=\"183.0\" x2=\"228.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"228.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">1,5</text><line x1=\"288.2\" y1=\"183.0\" x2=\"288.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"288.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"47.0\" y1=\"112.2\" x2=\"53.0\" y2=\"112.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"115.7\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">45</text><line x1=\"47.0\" y1=\"38.4\" x2=\"53.0\" y2=\"38.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"41.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">90</text><line x1=\"169.1\" y1=\"112.2\" x2=\"169.1\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"169.1\" y1=\"112.2\" x2=\"50.0\" y2=\"112.2\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"288.2\" y1=\"38.4\" x2=\"288.2\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"288.2\" y1=\"38.4\" x2=\"50.0\" y2=\"38.4\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 169.1,112.2 288.2,38.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"169.1\" cy=\"112.2\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"288.2\" cy=\"38.4\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de09-tf-02",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần II",
    "partShort": "IP Đề 09 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Một quả cầu có khối lượng 500 g đang nằm cân bằng như hình vẽ. Biết dây treo không dãn, đủ bền và có khối lượng không đáng kể. Lấy gia tốc rơi tự do g = 10 m/s².",
    "items": [
      {
        "label": "a)",
        "statement": "Trọng lực và lực căng tác dụng lên quả cầu là hai lực cân bằng.",
        "answer": "Đ"
      },
      {
        "label": "b)",
        "statement": "Lực căng tác dụng vào quả cầu có phương trùng với phương sợi dây.",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Trọng lượng của quả cầu là 10 N.",
        "answer": "S"
      },
      {
        "label": "d)",
        "statement": "Tác dụng thêm vào quả cầu một lực F⃗ có độ lớn 3 N theo phương thẳng đứng, chiều hướng từ trên xuống thì lực căng dây lúc này có độ lớn là 8 N.",
        "answer": "Đ"
      }
    ],
    "explanation": "a) Quả cầu đứng yên cân bằng dưới tác dụng của hai lực là trọng lực P⃗ và lực căng dây T⃗ nên chúng là hai lực cân bằng. b) Lực căng dây T⃗ luôn đặt vào vật tại điểm buộc dây, có phương trùng với phương sợi dây và hướng dọc theo dây. c) Đổi m = 500 g = 0,5 kg, trọng lượng của quả cầu là P = mg = 0,5 · 10 = 5 N ≠ 10 N. d) Khi tác dụng thêm lực F⃗ hướng xuống dưới, điều kiện cân bằng mới là T = P + F = 5 + 3 = 8 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 170\" class=\"w-full max-w-[260px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"60\" y1=\"26\" x2=\"220\" y2=\"26\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"66\" y1=\"26\" x2=\"60\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"26\" x2=\"70\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"26\" x2=\"80\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"26\" x2=\"90\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"26\" x2=\"100\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"26\" x2=\"110\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"26\" x2=\"120\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"26\" x2=\"130\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"26\" x2=\"140\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"26\" x2=\"150\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"26\" x2=\"160\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"26\" x2=\"170\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"26\" x2=\"180\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"26\" x2=\"190\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"26\" x2=\"200\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <line x1=\"140\" y1=\"26\" x2=\"140\" y2=\"112\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"140\" cy=\"130\" r=\"18\" fill=\"#94a3b8\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <text x=\"140\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#fff\">m</text>\n  </svg></div>"
  },
  {
    "id": "ip-de09-short-01",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần III",
    "partShort": "IP Đề 09 • TLN",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Một xe mô tô chuyển động thẳng biến đổi đều có đồ thị vận tốc theo thời gian (v-t) như hình vẽ. Gia tốc của xe mô tô bằng bao nhiêu m/s².",
    "acceptedAnswers": [
      "2,5",
      "2.5"
    ],
    "displayAnswer": "2,5",
    "explanation": "Từ đồ thị v - t, tại t₀ = 0 thì v₀ = 0; tại t = 4 s thì v = 10 m/s. Gia tốc của xe là a = (v - v₀)/(t - t₀) = (10 - 0)/(4 - 0) = 2,5 m/s².",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"277.8\" y1=\"22\" x2=\"277.8\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"43.4\" x2=\"312\" y2=\"43.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><line x1=\"277.8\" y1=\"183.0\" x2=\"277.8\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"277.8\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"47.0\" y1=\"43.4\" x2=\"53.0\" y2=\"43.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"46.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"277.8\" y1=\"43.4\" x2=\"277.8\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"277.8\" y1=\"43.4\" x2=\"50.0\" y2=\"43.4\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,186.0 277.8,43.4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"186.0\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"277.8\" cy=\"43.4\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de09-short-02",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần III",
    "partShort": "IP Đề 09 • TLN",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Một xe ô tô khối lượng 2 tấn đang chuyển động thẳng đều với vận tốc không đổi là 36 km/h. Hợp lực tác dụng lên ô tô có độ lớn bằng bao nhiêu Newton?",
    "acceptedAnswers": [
      "0"
    ],
    "displayAnswer": "0",
    "explanation": "Vì ô tô chuyển động thẳng đều nên gia tốc a = 0. Theo định luật I (hoặc II) Newton, hợp lực tác dụng lên ô tô có độ lớn F_hl = ma = 0 N."
  },
  {
    "id": "ip-de09-short-03",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần III",
    "partShort": "IP Đề 09 • TLN",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Một chiếc hòm hình hộp chữ nhật có khối lượng 30 kg đang nằm yên trên mặt phẳng nghiêng có ma sát. Mặt phẳng nghiêng hợp với mặt phẳng ngang một góc 30^°, lấy gia tốc rơi tự do g = 10 m/s². Lực ma sát nghỉ tác dụng vào hòm lúc này có độ lớn bằng bao nhiêu Newton?",
    "acceptedAnswers": [
      "150"
    ],
    "displayAnswer": "150",
    "explanation": "Chiếu các lực tác dụng lên hòm theo phương song song với mặt phẳng nghiêng khi hòm đứng yên: F_msn = P sinα = mgsin 30^° = 30 · 10 · 0,5 = 150 N.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 185\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <polygon points=\"44,162 284,162 284,48\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <g transform=\"translate(172,100) rotate(-25.4)\">\n      <rect x=\"-24\" y=\"-26\" width=\"48\" height=\"26\" rx=\"3\" fill=\"#94a3b8\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n      <text x=\"0\" y=\"-9\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#fff\">30 kg</text>\n    </g>\n    <text x=\"104\" y=\"153\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">α = 30°</text>\n  </svg></div>"
  },
  {
    "id": "ip-de09-short-04",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần III",
    "partShort": "IP Đề 09 • TLN",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Hai lực đồng quy, có phương vuông góc với nhau, có độ lớn lần lượt là 5 N và 12 N. Độ lớn hợp lực của hai lực này bằng bao nhiêu Newton?",
    "acceptedAnswers": [
      "13"
    ],
    "displayAnswer": "13",
    "explanation": "Hai lực vuông góc nên độ lớn hợp lực là F = √(F₁² + F₂²) = √(5² + 12²) = √(169) = 13 N."
  },
  {
    "id": "ip-de09-tl-01a",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần IV",
    "partShort": "IP Đề 09 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1a",
    "question": "Một viên bi sắt được thả rơi tự do từ độ cao 180 m so với mặt đất. Lấy gia tốc rơi tự do g = 10 m/s².\na) Tìm thời gian kể từ khi thả đến khi viên bi chạm đất.",
    "acceptedAnswers": [
      "6",
      "t = 6 s"
    ],
    "displayAnswer": "6",
    "explanation": "Áp dụng công thức quãng đường rơi tự do h = 1/2gt² ⇒ t = √(2h/g) = √((2 · 180)/10) = 6 s."
  },
  {
    "id": "ip-de09-tl-01b",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần IV",
    "partShort": "IP Đề 09 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1b",
    "question": "Một viên bi sắt được thả rơi tự do từ độ cao 180 m so với mặt đất. Lấy gia tốc rơi tự do g = 10 m/s².\nb) Tính tốc độ của viên bi ngay trước khi chạm đất.",
    "acceptedAnswers": [
      "60",
      "v = 60 m/s"
    ],
    "displayAnswer": "60",
    "explanation": "Tốc độ của viên bi ngay trước khi chạm đất: v = gt = 10 · 6 = 60 m/s (hoặc v = √(2gh) = √(2 · 10 · 180) = 60 m/s)."
  },
  {
    "id": "ip-de09-tl-02a",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần IV",
    "partShort": "IP Đề 09 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2a",
    "question": "Một vật có khối lượng m = 2 kg được đặt nằm yên trên mặt sàn nằm ngang. Người ta kéo vật trượt trên mặt sàn bằng một lực F⃗ không đổi, theo phương ngang có độ lớn 8 N (như hình vẽ). Biết hệ số ma sát trượt giữa vật và mặt phẳng ngang là μ = 0,2 và lấy gia tốc rơi tự do g = 10 m/s².\na) Vẽ hình biểu diễn tất cả các lực tác dụng lên vật. Tính gia tốc của vật.",
    "acceptedAnswers": [
      "2",
      "a = 2 m/s²"
    ],
    "displayAnswer": "2",
    "explanation": "Các lực tác dụng lên vật gồm: trọng lực P⃗ (hướng thẳng đứng xuống), phản lực N⃗ (hướng thẳng đứng lên), lực kéo F⃗ (nằm ngang theo chiều chuyển động) và lực ma sát trượt F⃗_ms (nằm ngang ngược chiều chuyển động). Ta có N = P = mg = 2 · 10 = 20 N; F_ms = μ N = 0,2 · 20 = 4 N. Gia tốc của vật: a = (F - F_ms)/m = (8 - 4)/2 = 2 m/s².",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 162\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"30\" y1=\"136\" x2=\"290\" y2=\"136\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"36\" y1=\"136\" x2=\"30\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"46\" y1=\"136\" x2=\"40\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"136\" x2=\"50\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"66\" y1=\"136\" x2=\"60\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"136\" x2=\"70\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"136\" x2=\"80\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"136\" x2=\"90\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"136\" x2=\"100\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"136\" x2=\"110\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"136\" x2=\"120\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"136\" x2=\"130\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"136\" x2=\"140\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"136\" x2=\"150\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"136\" x2=\"160\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"136\" x2=\"170\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"136\" x2=\"180\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"136\" x2=\"190\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"136\" x2=\"200\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"136\" x2=\"210\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"226\" y1=\"136\" x2=\"220\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"136\" x2=\"230\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"246\" y1=\"136\" x2=\"240\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"256\" y1=\"136\" x2=\"250\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"266\" y1=\"136\" x2=\"260\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"276\" y1=\"136\" x2=\"270\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <rect x=\"82\" y=\"84\" width=\"76\" height=\"52\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"120\" cy=\"110\" r=\"3.5\" fill=\"#dc2626\"/>\n    <line x1=\"120.0\" y1=\"110.0\" x2=\"227.0\" y2=\"110.0\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><polygon points=\"232.0,110.0 224.0,113.8 224.0,106.2\" fill=\"#2563eb\"/>\n    <text x=\"195\" y=\"100\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#2563eb\">F⃗</text>\n    <text x=\"120\" y=\"76\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\">m = 2 kg</text>\n  </svg></div>"
  },
  {
    "id": "ip-de09-tl-02b",
    "testGroup": "ip-de-9",
    "part": "Đề 09 IPclass • THPT Nam Trực (Ninh Bình) • Phần IV",
    "partShort": "IP Đề 09 • TL",
    "type": "short",
    "numberLabel": "TL Câu 2b",
    "question": "Một vật có khối lượng m = 2 kg được đặt nằm yên trên mặt sàn nằm ngang. Người ta kéo vật trượt trên mặt sàn bằng một lực F⃗ không đổi, theo phương ngang có độ lớn 8 N (như hình vẽ). Biết hệ số ma sát trượt giữa vật và mặt phẳng ngang là μ = 0,2 và lấy gia tốc rơi tự do g = 10 m/s².\nb) Sau thời gian 3 s kể từ lúc vật bắt đầu chuyển động, lực F⃗ bỗng mất đi. Tính thời gian chuyển động của từ lúc không còn lực F⃗ tác dụng đến khi vật dừng lại.",
    "acceptedAnswers": [
      "3",
      "t = 3 s"
    ],
    "displayAnswer": "3",
    "explanation": "Vận tốc của vật sau t₁ = 3 s chịu lực kéo là v₁ = a t₁ = 2 · 3 = 6 m/s. Khi mất lực F⃗, vật chỉ chịu lực ma sát trượt nên chuyển động chậm dần đều với gia tốc a' = -F_ms/m = -μ g = -0,2 · 10 = -2 m/s². Thời gian đến khi dừng lại (v₂ = 0): t₂ = (0 - v₁)/a' = (-6)/(-2) = 3 s.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 162\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"30\" y1=\"136\" x2=\"290\" y2=\"136\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"36\" y1=\"136\" x2=\"30\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"46\" y1=\"136\" x2=\"40\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"136\" x2=\"50\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"66\" y1=\"136\" x2=\"60\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"136\" x2=\"70\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"136\" x2=\"80\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"136\" x2=\"90\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"136\" x2=\"100\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"136\" x2=\"110\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"136\" x2=\"120\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"136\" x2=\"130\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"136\" x2=\"140\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"136\" x2=\"150\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"136\" x2=\"160\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"136\" x2=\"170\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"136\" x2=\"180\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"136\" x2=\"190\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"136\" x2=\"200\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"136\" x2=\"210\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"226\" y1=\"136\" x2=\"220\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"136\" x2=\"230\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"246\" y1=\"136\" x2=\"240\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"256\" y1=\"136\" x2=\"250\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"266\" y1=\"136\" x2=\"260\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"276\" y1=\"136\" x2=\"270\" y2=\"144\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <rect x=\"82\" y=\"84\" width=\"76\" height=\"52\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"120\" cy=\"110\" r=\"3.5\" fill=\"#dc2626\"/>\n    <line x1=\"120.0\" y1=\"110.0\" x2=\"227.0\" y2=\"110.0\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><polygon points=\"232.0,110.0 224.0,113.8 224.0,106.2\" fill=\"#2563eb\"/>\n    <text x=\"195\" y=\"100\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"800\" fill=\"#2563eb\">F⃗</text>\n    <text x=\"120\" y=\"76\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\">m = 2 kg</text>\n  </svg></div>"
  },
  {
    "id": "ip-de10-mcq-01",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần I",
    "partShort": "IP Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 1",
    "question": "Kí hiệu v₀, v tương ứng là vận tốc của vật chuyển động thẳng biến đổi đều với gia tốc a tại thời điểm t₀, t. Hệ thức đúng là",
    "options": [
      {
        "key": "A",
        "text": "v = v₀ + a(t + t₀)."
      },
      {
        "key": "B",
        "text": "v = a + v₀(t - t₀)."
      },
      {
        "key": "C",
        "text": "v = v₀ + a(t - t₀)."
      },
      {
        "key": "D",
        "text": "v = a + v₀(t + t₀)."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định nghĩa gia tốc trong chuyển động thẳng biến đổi đều: a = (v - v₀)/(t - t₀) ⇒ v = v₀ + a(t - t₀)."
  },
  {
    "id": "ip-de10-mcq-02",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần I",
    "partShort": "IP Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 2",
    "question": "Đối tượng nghiên cứu của Vật lí là gì?",
    "options": [
      {
        "key": "A",
        "text": "Quy luật vận động, phát triển của sự vật, hiện tượng."
      },
      {
        "key": "B",
        "text": "Vật chất và tương tác của vật chất."
      },
      {
        "key": "C",
        "text": "Các dạng vận động của vật chất và năng lượng."
      },
      {
        "key": "D",
        "text": "Các dạng năng lượng."
      }
    ],
    "correctKey": "C",
    "explanation": "Đối tượng nghiên cứu của Vật lí là các dạng vận động của vật chất (chất, trường) và năng lượng."
  },
  {
    "id": "ip-de10-mcq-03",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần I",
    "partShort": "IP Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 3",
    "question": "Trong hệ SI. Đơn vị của gia tốc trong chuyển động thẳng biến đổi đều là",
    "options": [
      {
        "key": "A",
        "text": "m.s²"
      },
      {
        "key": "B",
        "text": "m/s"
      },
      {
        "key": "C",
        "text": "m.s"
      },
      {
        "key": "D",
        "text": "m/s²"
      }
    ],
    "correctKey": "D",
    "explanation": "Gia tốc bằng độ biến thiên vận tốc chia cho thời gian nên có đơn vị trong hệ SI là m/s²."
  },
  {
    "id": "ip-de10-mcq-04",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần I",
    "partShort": "IP Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 4",
    "question": "Một vật chuyển động trên đoạn thẳng, tại một thời điểm vật có vận tốc v và gia tốc a. Chuyển động có",
    "options": [
      {
        "key": "A",
        "text": "a.v < 0 là chuyển động chậm dần đều."
      },
      {
        "key": "B",
        "text": "gia tốc a âm là chuyển động chậm dần đều."
      },
      {
        "key": "C",
        "text": "gia tốc a dương là chuyển động nhanh dần đều."
      },
      {
        "key": "D",
        "text": "vận tốc v âm là chuyển động nhanh dần đều."
      }
    ],
    "correctKey": "A",
    "explanation": "Trong chuyển động thẳng biến đổi đều, khi a và v trái dấu (a · v < 0) thì độ lớn vận tốc giảm dần theo thời gian, đó là chuyển động chậm dần đều."
  },
  {
    "id": "ip-de10-mcq-05",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần I",
    "partShort": "IP Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 5",
    "question": "Gia tốc là một đại lượng",
    "options": [
      {
        "key": "A",
        "text": "Đại số, đặc trưng cho sự biến đổi nhanh hay chậm của chuyển động."
      },
      {
        "key": "B",
        "text": "Vectơ, đặc trưng cho sự biến đổi nhanh hay chậm của vận tốc."
      },
      {
        "key": "C",
        "text": "Vectơ, đặc trưng cho sự biến đổi nhanh hay chậm của chuyển động."
      },
      {
        "key": "D",
        "text": "Đại số, đặc trưng cho tính không đổi của vận tốc."
      }
    ],
    "correctKey": "B",
    "explanation": "Gia tốc a⃗ = Δv⃗/Δt là một đại lượng vectơ, đặc trưng cho sự biến đổi nhanh hay chậm của vận tốc (cả về hướng và độ lớn)."
  },
  {
    "id": "ip-de10-mcq-06",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần I",
    "partShort": "IP Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 6",
    "question": "Khi một vật đứng yên và không có lực tác dụng, vật sẽ",
    "options": [
      {
        "key": "A",
        "text": "chuyển động nhanh dần."
      },
      {
        "key": "B",
        "text": "chuyển động chậm dần."
      },
      {
        "key": "C",
        "text": "tiếp tục đứng yên."
      },
      {
        "key": "D",
        "text": "bắt đầu chuyển động."
      }
    ],
    "correctKey": "C",
    "explanation": "Theo định luật I Newton, nếu một vật không chịu tác dụng của lực nào thì vật đang đứng yên sẽ tiếp tục đứng yên.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 280 145\" class=\"w-full max-w-[280px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"0\" y=\"0\" width=\"280\" height=\"145\" rx=\"8\" fill=\"#dcfce7\"/>\n    <rect x=\"0\" y=\"102\" width=\"280\" height=\"43\" rx=\"4\" fill=\"#22c55e\"/>\n    <circle cx=\"140\" cy=\"88\" r=\"24\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <polygon points=\"140,76 149,83 145,94 135,94 131,83\" fill=\"#0f172a\"/>\n    <text x=\"140\" y=\"136\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"800\" fill=\"#ffffff\">Quả bóng nằm yên trên sân cỏ</text>\n  </svg></div>"
  },
  {
    "id": "ip-de10-mcq-07",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần I",
    "partShort": "IP Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 7",
    "question": "Biểu thức của định luật III Newton được viết cho hai vật tương tác A và B?",
    "options": [
      {
        "key": "A",
        "text": "F⃗_AB = -F_BA."
      },
      {
        "key": "B",
        "text": "F⃗_AB = F⃗_BA."
      },
      {
        "key": "C",
        "text": "F⃗_AB = F_BA."
      },
      {
        "key": "D",
        "text": "F⃗_AB = -F⃗_BA."
      }
    ],
    "correctKey": "D",
    "explanation": "Biểu thức vectơ đúng của định luật III Newton là F⃗_AB = -F⃗_BA."
  },
  {
    "id": "ip-de10-mcq-08",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần I",
    "partShort": "IP Đề 10 • TN",
    "type": "mcq",
    "numberLabel": "Câu 8",
    "question": "Chọn phát biểu đúng khi nói về độ dịch chuyển. Độ dịch chuyển",
    "options": [
      {
        "key": "A",
        "text": "luôn dương."
      },
      {
        "key": "B",
        "text": "luôn âm."
      },
      {
        "key": "C",
        "text": "là một đại lượng vectơ."
      },
      {
        "key": "D",
        "text": "là đại lương vô hướng."
      }
    ],
    "correctKey": "C",
    "explanation": "Độ dịch chuyển là một đại lượng vectơ cho biết độ dài và hướng của sự thay đổi vị trí của vật."
  },
  {
    "id": "ip-de10-tf-01",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần II",
    "partShort": "IP Đề 10 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 1",
    "lead": "Hai người cùng đo chiều dài của cánh cửa sổ, kết quả thu được như sau:\n+ Người thứ nhất: d = 120 ± 1 cm\n+ Người thứ hai: d = 120 ± 2 cm",
    "items": [
      {
        "label": "a)",
        "statement": "Biết sai số tỉ đối của người thứ hai lớn hơn sai số tỉ đối của người thứ nhất. Nên người thứ hai đo chính xác hơn.",
        "answer": "S"
      },
      {
        "label": "b)",
        "statement": "Sai số tỉ đối của phép đo của người thứ hai là 1,67 %",
        "answer": "Đ"
      },
      {
        "label": "c)",
        "statement": "Sai số tỉ đối được xác định bằng tỉ số giữa sai số tuyệt đối và giá trị trung bình của chiều dài cánh cửa sổ: δd = Δd/d̄ · 100%.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Biểu thức kết quả đo chiều dài của cánh cửa sổ trên là d = d̄ ± Δd.",
        "answer": "Đ"
      }
    ],
    "explanation": "a) Sai số tỉ đối càng nhỏ thì phép đo càng chính xác. Người thứ hai có sai số tỉ đối lớn hơn (1,67% > 0,83%) nên đo kém chính xác hơn. b) Sai số tỉ đối của người thứ hai: δd₂ = Δd₂/d̄₂ · 100% = 2/120 · 100% ≈ 1,67%. c) Đây là công thức định nghĩa chính xác của sai số tỉ đối. d) Kết quả phép đo đại lượng vật lí luôn được viết dưới dạng d = d̄ ± Δd."
  },
  {
    "id": "ip-de10-tf-02",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần II",
    "partShort": "IP Đề 10 • ĐS",
    "type": "tf",
    "numberLabel": "Câu 2",
    "lead": "Một con kiến chuyển động từ điểm A đến B rồi lại quay lại điểm C (C là điểm chính giữa AB). Biết AB bằng 100 cm. Chọn trục Ox trùng với AB, gốc O trùng với A, chiều dương hướng từ A đến B.",
    "items": [
      {
        "label": "a)",
        "statement": "Độ dời của con kiến khi đi từ A đến B rồi về C là 150 cm.",
        "answer": "S"
      },
      {
        "label": "b)",
        "statement": "Độ dời của con kiến khi đi từ A đến B rồi quay lại về A là 200 cm.",
        "answer": "S"
      },
      {
        "label": "c)",
        "statement": "Quãng đường khi con kiến đi từ A đến B là 100 cm.",
        "answer": "Đ"
      },
      {
        "label": "d)",
        "statement": "Vì C là điểm chính giữa AB nên AC = CB = 50 cm.",
        "answer": "Đ"
      }
    ],
    "explanation": "a) Điểm đầu là A (x_A = 0), điểm cuối là C (x_C = 50 cm) nên độ dịch chuyển (độ dời) là d = x_C - x_A = 50 cm (còn 150 cm là quãng đường). b) Khi đi từ A đến B rồi quay lại A thì điểm đầu trùng điểm cuối nên độ dời bằng 0 cm (còn 200 cm là quãng đường). c) Đi thẳng từ A đến B nên quãng đường bằng AB = 100 cm. d) C là trung điểm của đoạn AB dài 100 cm nên AC = CB = 100/2 = 50 cm.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 300 120\" class=\"w-full max-w-[290px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <rect x=\"0\" y=\"0\" width=\"300\" height=\"120\" rx=\"8\" fill=\"#fef3c7\"/>\n    <circle cx=\"115\" cy=\"58\" r=\"10\" fill=\"#7c2d12\"/>\n    <ellipse cx=\"144\" cy=\"58\" rx=\"14\" ry=\"8\" fill=\"#9a3412\"/>\n    <ellipse cx=\"176\" cy=\"58\" rx=\"16\" ry=\"11\" fill=\"#7c2d12\"/>\n    <line x1=\"108\" y1=\"50\" x2=\"96\" y2=\"38\" stroke=\"#451a03\" stroke-width=\"2\"/>\n    <line x1=\"108\" y1=\"66\" x2=\"96\" y2=\"78\" stroke=\"#451a03\" stroke-width=\"2\"/>\n    <line x1=\"138\" y1=\"64\" x2=\"128\" y2=\"82\" stroke=\"#451a03\" stroke-width=\"2\"/>\n    <line x1=\"146\" y1=\"64\" x2=\"146\" y2=\"84\" stroke=\"#451a03\" stroke-width=\"2\"/>\n    <line x1=\"154\" y1=\"64\" x2=\"164\" y2=\"82\" stroke=\"#451a03\" stroke-width=\"2\"/>\n    <text x=\"150\" y=\"106\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#7c2d12\">Con kiến di chuyển A → B → C</text>\n  </svg></div>"
  },
  {
    "id": "ip-de10-short-01",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần III",
    "partShort": "IP Đề 10 • TLN",
    "type": "short",
    "numberLabel": "Câu 1",
    "question": "Một đoàn tàu đang chuyển động với vận tốc v₀ = 20 m/s thì hãm phanh chuyển động chậm dần đều, sau 10 giây đạt vận tốc v₁ = 15 m/s. Tính gia tốc của đoàn tàu.",
    "acceptedAnswers": [
      "-0,5",
      "-0.5"
    ],
    "displayAnswer": "-0,5",
    "explanation": "Gia tốc của đoàn tàu: a = (v₁ - v₀)/Δt = (15 - 20)/10 = -0,5 m/s²."
  },
  {
    "id": "ip-de10-short-02",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần III",
    "partShort": "IP Đề 10 • TLN",
    "type": "short",
    "numberLabel": "Câu 2",
    "question": "Đồ thị vận tốc - thời gian của một tàu hỏa đang chuyển động thẳng có dạng như hình bên. Thời điểm t = 0 là lúc tàu đi qua sân ga. Vận tốc của tàu sau khi rời sân ga được 80 m là bao nhiêu?",
    "acceptedAnswers": [
      "6"
    ],
    "displayAnswer": "6",
    "explanation": "Từ đồ thị v - t, tại t = 0 có v₀ = 2 m/s (giữa 0 và 4), tại t = 50 s có v = 12 m/s. Gia tốc của tàu: a = (12 - 2)/(50 - 0) = 0,2 m/s². Sau khi đi được s = 80 m: v² - v₀² = 2as ⇒ v = √(2² + 2 · 0,2 · 80) = √(36) = 6 m/s.",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 340 220\" class=\"w-full max-w-[380px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"50.0\" y1=\"22\" x2=\"50.0\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"97.6\" y1=\"22\" x2=\"97.6\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"145.3\" y1=\"22\" x2=\"145.3\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"192.9\" y1=\"22\" x2=\"192.9\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"240.5\" y1=\"22\" x2=\"240.5\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"288.2\" y1=\"22\" x2=\"288.2\" y2=\"186\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"161.7\" x2=\"312\" y2=\"161.7\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"137.4\" x2=\"312\" y2=\"137.4\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"113.1\" x2=\"312\" y2=\"113.1\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"88.8\" x2=\"312\" y2=\"88.8\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"64.5\" x2=\"312\" y2=\"64.5\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"50\" y1=\"40.2\" x2=\"312\" y2=\"40.2\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"186.0\" x2=\"322\" y2=\"186.0\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"326,186.0 318,182.5 318,189.5\" fill=\"#0f172a\"/><line x1=\"50.0\" y1=\"190\" x2=\"50.0\" y2=\"14\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><polygon points=\"50.0,10 46.5,18 53.5,18\" fill=\"#0f172a\"/><text x=\"336\" y=\"202.0\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">t (s)</text><text x=\"43.0\" y=\"16\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\" text-anchor=\"end\">v (m/s)</text><line x1=\"50.0\" y1=\"183.0\" x2=\"50.0\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"50.0\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">O</text><line x1=\"97.6\" y1=\"183.0\" x2=\"97.6\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"97.6\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"145.3\" y1=\"183.0\" x2=\"145.3\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"145.3\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">20</text><line x1=\"192.9\" y1=\"183.0\" x2=\"192.9\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"192.9\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">30</text><line x1=\"240.5\" y1=\"183.0\" x2=\"240.5\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"240.5\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">40</text><line x1=\"288.2\" y1=\"183.0\" x2=\"288.2\" y2=\"189.0\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"288.2\" y=\"200.0\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">50</text><line x1=\"47.0\" y1=\"161.7\" x2=\"53.0\" y2=\"161.7\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"165.2\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">2</text><line x1=\"47.0\" y1=\"137.4\" x2=\"53.0\" y2=\"137.4\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"140.9\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">4</text><line x1=\"47.0\" y1=\"113.1\" x2=\"53.0\" y2=\"113.1\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"116.6\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">6</text><line x1=\"47.0\" y1=\"88.8\" x2=\"53.0\" y2=\"88.8\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"92.3\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">8</text><line x1=\"47.0\" y1=\"64.5\" x2=\"53.0\" y2=\"64.5\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"68.0\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">10</text><line x1=\"47.0\" y1=\"40.2\" x2=\"53.0\" y2=\"40.2\" stroke=\"#0f172a\" stroke-width=\"1.2\"/><text x=\"44.0\" y=\"43.7\" text-anchor=\"end\" font-size=\"10\" fill=\"#334155\">12</text><line x1=\"97.6\" y1=\"137.4\" x2=\"97.6\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"97.6\" y1=\"137.4\" x2=\"50.0\" y2=\"137.4\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"192.9\" y1=\"88.8\" x2=\"192.9\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"192.9\" y1=\"88.8\" x2=\"50.0\" y2=\"88.8\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"288.2\" y1=\"40.2\" x2=\"288.2\" y2=\"186.0\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><line x1=\"288.2\" y1=\"40.2\" x2=\"50.0\" y2=\"40.2\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"4,3\"/><polyline points=\"50.0,161.7 97.6,137.4 192.9,88.8 288.2,40.2\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"50.0\" cy=\"161.7\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"97.6\" cy=\"137.4\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"192.9\" cy=\"88.8\" r=\"3.2\" fill=\"#2563eb\"/><circle cx=\"288.2\" cy=\"40.2\" r=\"3.2\" fill=\"#2563eb\"/></svg></div>"
  },
  {
    "id": "ip-de10-short-03",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần III",
    "partShort": "IP Đề 10 • TLN",
    "type": "short",
    "numberLabel": "Câu 3",
    "question": "Một người đi xe máy đang chuyển động với vận tốc 36 km/h. Để không va vào con chó, người ấy phanh xe với gia tốc có độ lớn 10 m/s² rồi dừng hẳn. Độ dài vết phanh xe là bao nhiêu?",
    "acceptedAnswers": [
      "5"
    ],
    "displayAnswer": "5",
    "explanation": "Đổi v₀ = 36 km/h = 10 m/s. Khi dừng hẳn v = 0, a = -10 m/s². Áp dụng v² - v₀² = 2as ⇒ 0 - 10² = 2(-10)s ⇒ s = 5 m."
  },
  {
    "id": "ip-de10-short-04",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần III",
    "partShort": "IP Đề 10 • TLN",
    "type": "short",
    "numberLabel": "Câu 4",
    "question": "Một vật có khối lượng 20 kg trượt đều trên mặt sàn nằm ngang dưới tác dụng của một lực kéo có độ lớn 48 N theo phương ngang. Hãy xác định hệ số ma sát trượt giữa vật và mặt sàn. Lấy g = 10 m/s².",
    "acceptedAnswers": [
      "0,24",
      "0.24"
    ],
    "displayAnswer": "0,24",
    "explanation": "Vật trượt đều trên mặt sàn ngang nên F_ms = F_k = 48 N và áp lực N = P = mg = 20 · 10 = 200 N. Hệ số ma sát trượt: μ = F_ms/N = 48/200 = 0,24."
  },
  {
    "id": "ip-de10-tl-01",
    "testGroup": "ip-de-10",
    "part": "Đề 10 IPclass • THPT DTNT An Giang 2 • Phần IV",
    "partShort": "IP Đề 10 • TL",
    "type": "short",
    "numberLabel": "TL Câu 1",
    "question": "Người ta đẩy một cái thùng có khối lượng 55 kg theo phương ngang với lực 220 N làm thùng chuyển động trên mặt phẳng ngang. Hệ số ma sát giữa thùng và mặt phẳng là 0,35. Lấy g = 9,8 m/s². Sau 1 phút kể từ lúc đẩy thùng dịch chuyển được quãng đường bằng bao nhiêu?",
    "acceptedAnswers": [
      "1026",
      "s ≈ 1026 m"
    ],
    "displayAnswer": "1026",
    "explanation": "Phản lực N = P = mg = 55 · 9,8 = 539 N. Lực ma sát trượt F_ms = μ N = 0,35 · 539 = 188,65 N. Gia tốc của thùng: a = (F - F_ms)/m = (220 - 188,65)/55 = 31,35/55 = 0,57 m/s². Sau t = 1 phút = 60 s, quãng đường dịch chuyển được là s = 1/2at² = 1/2 · 0,57 · 60² = 1026 m (đáp án trên p092 ghi s ≈ 1026 m, giá trị tính trực tiếp cho kết quả đúng 1026 m).",
    "svgHtml": "<div class=\"rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto\"><svg viewBox=\"0 0 320 175\" class=\"w-full max-w-[320px] mx-auto block text-slate-900\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"30\" y1=\"152\" x2=\"290\" y2=\"152\" stroke=\"#334155\" stroke-width=\"2.2\"/><line x1=\"36\" y1=\"152\" x2=\"30\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"46\" y1=\"152\" x2=\"40\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"56\" y1=\"152\" x2=\"50\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"66\" y1=\"152\" x2=\"60\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"76\" y1=\"152\" x2=\"70\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"86\" y1=\"152\" x2=\"80\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"152\" x2=\"90\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"106\" y1=\"152\" x2=\"100\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"116\" y1=\"152\" x2=\"110\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"126\" y1=\"152\" x2=\"120\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"136\" y1=\"152\" x2=\"130\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"146\" y1=\"152\" x2=\"140\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"156\" y1=\"152\" x2=\"150\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"166\" y1=\"152\" x2=\"160\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"152\" x2=\"170\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"186\" y1=\"152\" x2=\"180\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"196\" y1=\"152\" x2=\"190\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"206\" y1=\"152\" x2=\"200\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"216\" y1=\"152\" x2=\"210\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"226\" y1=\"152\" x2=\"220\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"236\" y1=\"152\" x2=\"230\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"246\" y1=\"152\" x2=\"240\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"256\" y1=\"152\" x2=\"250\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"266\" y1=\"152\" x2=\"260\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"276\" y1=\"152\" x2=\"270\" y2=\"160\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <rect x=\"165\" y=\"92\" width=\"76\" height=\"60\" rx=\"3\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"2\"/>\n    <line x1=\"165\" y1=\"92\" x2=\"241\" y2=\"152\" stroke=\"#92400e\" stroke-width=\"2.5\"/>\n    <line x1=\"241\" y1=\"92\" x2=\"165\" y2=\"152\" stroke=\"#92400e\" stroke-width=\"2.5\"/>\n    <circle cx=\"96\" cy=\"70\" r=\"13\" fill=\"#fde68a\" stroke=\"#0f172a\" stroke-width=\"1.6\"/>\n    <line x1=\"96\" y1=\"83\" x2=\"112\" y2=\"118\" stroke=\"#16a34a\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n    <line x1=\"104\" y1=\"94\" x2=\"165\" y2=\"108\" stroke=\"#16a34a\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n    <line x1=\"112\" y1=\"118\" x2=\"90\" y2=\"152\" stroke=\"#ea580c\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <line x1=\"112\" y1=\"118\" x2=\"128\" y2=\"152\" stroke=\"#ea580c\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <line x1=\"165.0\" y1=\"108.0\" x2=\"220.0\" y2=\"108.0\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><polygon points=\"225.0,108.0 217.0,111.8 217.0,104.2\" fill=\"#dc2626\"/>\n    <text x=\"195\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"800\" fill=\"#dc2626\">F⃗ = 220 N (m = 55 kg)</text>\n  </svg></div>"
  }
];

  const existingIds = new Set(ly.questions.map((q) => q.id));
  IPCLASS_QUESTIONS.forEach((q) => {
    if (!existingIds.has(q.id)) {
      ly.questions.push(q);
      existingIds.add(q.id);
    }
  });

  ly.testGroups = Array.isArray(ly.testGroups) ? ly.testGroups : [];
  const IPCLASS_GROUPS = [
  {
    "id": "ip-ch1",
    "label": "IP • Ch1 Động học (79 câu)"
  },
  {
    "id": "ip-ch2",
    "label": "IP • Ch2 Động lực học (152 câu)"
  },
  {
    "id": "ip-de-1",
    "label": "IP Đề 01 • Duy Tân"
  },
  {
    "id": "ip-de-2",
    "label": "IP Đề 02 • Lương Thế Vinh"
  },
  {
    "id": "ip-de-3",
    "label": "IP Đề 03 • Nguyễn Trãi"
  },
  {
    "id": "ip-de-4",
    "label": "IP Đề 04 • Bình Chiểu"
  },
  {
    "id": "ip-de-5",
    "label": "IP Đề 05 • Sở Bắc Ninh 24"
  },
  {
    "id": "ip-de-6",
    "label": "IP Đề 06 • Trần Phú"
  },
  {
    "id": "ip-de-7",
    "label": "IP Đề 07 • Xuân Trường B"
  },
  {
    "id": "ip-de-8",
    "label": "IP Đề 08 • Sở Bắc Ninh 25"
  },
  {
    "id": "ip-de-9",
    "label": "IP Đề 09 • Nam Trực"
  },
  {
    "id": "ip-de-10",
    "label": "IP Đề 10 • An Giang 2"
  }
];
  const existingGroupIds = new Set(ly.testGroups.map((g) => g.id));
  IPCLASS_GROUPS.forEach((g) => {
    if (!existingGroupIds.has(g.id)) {
      ly.testGroups.push(g);
      existingGroupIds.add(g.id);
    }
  });

  ly.subtitle = "Đề cương gốc (77 câu) + 20 đề Drive (541 câu) + Tài liệu ôn tập & 10 đề IPclass (464 câu • Tổng " + ly.questions.length + " câu)";
})();
