window.SUBJECT_DATA = window.SUBJECT_DATA || {};

window.SUBJECT_DATA.hoa = {
  id: "hoa",
  name: "Hóa Học 10",
  shortName: "Hóa Học",
  badge: "HH10",
  title: "ĐỀ CƯƠNG ÔN TẬP CUỐI KÌ 1 – HÓA HỌC 10 (ĐỀ 6701)",
  subtitle: "Đầy đủ 36 câu Trắc nghiệm (Phần I), 6 câu Đúng/Sai (Phần II), 12 câu Trả lời ngắn (Phần III) và 8 câu Tự luận có đáp án chi tiết (Phần IV) theo Đề 6701.",
  defaultTestGroup: "all",
  testGroupLabel: "Chọn phần ôn tập (Mã đề 6701)",
  testGroups: [
    { id: "all", label: "Tất cả đề 6701" },
    { id: "hoa-p1", label: "Phần I • Trắc nghiệm" },
    { id: "hoa-p2", label: "Phần II • Đúng / Sai" },
    { id: "hoa-p3", label: "Phần III • Trả lời ngắn" },
    { id: "hoa-p4", label: "Phần IV • Tự luận" }
  ],
  questions: [
    // ==================== PHẦN I: TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN (36 CÂU) ====================
    {
      id: "hoa-p1-1",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 1",
      question: "Trong 4 chất gồm HF, HCl, HBr và HI, giữa các phân tử chất nào có tương tác van der Waals lớn nhất?",
      options: [
        { key: "A", text: "HI." },
        { key: "B", text: "HBr." },
        { key: "C", text: "HCl." },
        { key: "D", text: "HF." }
      ],
      correctKey: "A",
      explanation: "Tương tác van der Waals tăng khi khối lượng phân tử và số electron tăng: M(HI) > M(HBr) > M(HCl) > M(HF) nên giữa các phân tử HI có tương tác van der Waals lớn nhất."
    },
    {
      id: "hoa-p1-2",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 2",
      question: "Nguyên tử của nguyên tố X có lớp e ngoài cùng là 3s²3p², X là nguyên tố",
      options: [
        { key: "A", text: "phi kim." },
        { key: "B", text: "khí hiếm." },
        { key: "C", text: "kim loại." },
        { key: "D", text: "khí trơ." }
      ],
      correctKey: "A",
      explanation: "X có cấu hình 1s²2s²2p⁶3s²3p² (Z = 14) là nguyên tố silicon (Si), thuộc nhóm phi kim."
    },
    {
      id: "hoa-p1-3",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 3",
      question: "Hạt mang điện trong nguyên tử là",
      options: [
        { key: "A", text: "neutron." },
        { key: "B", text: "proton." },
        { key: "C", text: "proton và electron." },
        { key: "D", text: "proton và neutron." }
      ],
      correctKey: "C",
      explanation: "Trong nguyên tử: proton mang điện dương (+1), electron mang điện âm (-1), còn neutron không mang điện."
    },
    {
      id: "hoa-p1-4",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 4",
      question: "Trong vỏ nguyên tử, một phân lớp s có bao nhiêu orbital?",
      options: [
        { key: "A", text: "1." },
        { key: "B", text: "5." },
        { key: "C", text: "3." },
        { key: "D", text: "7." }
      ],
      correctKey: "A",
      explanation: "Phân lớp s có 1 orbital, p có 3, d có 5 và f có 7 orbital."
    },
    {
      id: "hoa-p1-5",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 5",
      question: "Nội dung nào dưới đây không phải là đối tượng nghiên cứu của hóa học?",
      options: [
        { key: "A", text: "Tính chất và sự biến đổi của chất." },
        { key: "B", text: "Ứng dụng của chất." },
        { key: "C", text: "Thành phần, cấu trúc của chất." },
        { key: "D", text: "Sự sinh sản của tế bào." }
      ],
      correctKey: "D",
      explanation: "Sự sinh sản của tế bào thuộc đối tượng nghiên cứu của Sinh học, không phải Hóa học."
    },
    {
      id: "hoa-p1-6",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 6",
      question: "Biết số hiệu nguyên tử của nguyên tố X và Y lần lượt là 19 và 8. Cho các phát biểu sau:\n1. Độ âm điện của nguyên tử X nhỏ hơn độ âm điện của nguyên tử Y.\n2. Số electron độc thân của nguyên tử X ít hơn số electron độc thân của nguyên tử Y.\n3. Trong các phản ứng hóa học, nguyên tử X có xu hướng nhường 2 electron.\n4. Liên kết hóa học giữa nguyên tử nguyên tố X và nguyên tử nguyên tố Y là liên kết ion.\nSố phát biểu đúng là",
      options: [
        { key: "A", text: "2." },
        { key: "B", text: "1." },
        { key: "C", text: "4." },
        { key: "D", text: "3." }
      ],
      correctKey: "D",
      explanation: "X (Z=19, K: [Ar]4s¹) là kim loại kiềm có 1e độc thân, dễ nhường 1e; Y (Z=8, O: 1s²2s²2p⁴) là phi kim có 2e độc thân. Phát biểu (1), (2), (4) đúng; (3) sai (nhường 1e) -> Có 3 phát biểu đúng."
    },
    {
      id: "hoa-p1-7",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 7",
      question: "Trong phân tử carbon dioxide (O=C=O) số liên kết σ (xích ma) và số liên kết π (pi) lần lượt là",
      options: [
        { key: "A", text: "4 và 0." },
        { key: "B", text: "2 và 2." },
        { key: "C", text: "0 và 4." },
        { key: "D", text: "3 và 1." }
      ],
      correctKey: "B",
      explanation: "Mỗi liên kết đôi (=) gồm 1 liên kết σ và 1 liên kết π. Phân tử O=C=O có 2 liên kết đôi nên có 2 liên kết σ và 2 liên kết π."
    },
    {
      id: "hoa-p1-8",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 8",
      question: "Nguyên tử của nguyên tố A có tổng số electron p là 15, trong bảng tuần hoàn A được xếp ở",
      options: [
        { key: "A", text: "Nhóm VIIA, chu kì 4." },
        { key: "B", text: "Nhóm VA, chu kì 3." },
        { key: "C", text: "Nhóm VA, chu kì 4." },
        { key: "D", text: "Nhóm VIIA, chu kì 3." }
      ],
      correctKey: "C",
      explanation: "Tổng số e ở phân lớp p là 15 -> 2p⁶, 3p⁶, 4p³ -> cấu hình 1s²2s²2p⁶3s²3p⁶3d¹⁰4s²4p³ (4 lớp e, 5e lớp ngoài cùng, nguyên tố p) -> chu kì 4, nhóm VA."
    },
    {
      id: "hoa-p1-9",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 9",
      question: "Nguyên tố hóa học là tập hợp các nguyên tử",
      options: [
        { key: "A", text: "có cùng nguyên tử khối." },
        { key: "B", text: "có cùng số neutron." },
        { key: "C", text: "có cùng số khối." },
        { key: "D", text: "có cùng điện tích hạt nhân." }
      ],
      correctKey: "D",
      explanation: "Nguyên tố hóa học là tập hợp những nguyên tử có cùng điện tích hạt nhân (cùng số proton Z)."
    },
    {
      id: "hoa-p1-10",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 10",
      question: "Biết Mg (Z = 12); K (Z = 19); Al (Z = 13); S (Z = 16). Nguyên tử nào sau đây khi hình thành ion có khuynh hướng nhường 1 electron?",
      options: [
        { key: "A", text: "S." },
        { key: "B", text: "Mg." },
        { key: "C", text: "Al." },
        { key: "D", text: "K." }
      ],
      correctKey: "D",
      explanation: "K (Z = 19: [Ar]4s¹) có 1 electron lớp ngoài cùng nên dễ nhường 1 electron tạo ion K⁺."
    },
    {
      id: "hoa-p1-11",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 11",
      question: "Trong các hợp chất dưới đây, hợp chất nào có liên kết ion?",
      options: [
        { key: "A", text: "CS₂." },
        { key: "B", text: "SiH₄." },
        { key: "C", text: "Na₂O." },
        { key: "D", text: "H₂O." }
      ],
      correctKey: "C",
      explanation: "Na₂O được tạo từ kim loại điển hình (Na) và phi kim điển hình (O) nên có liên kết ion. Các chất còn lại là hợp chất cộng hóa trị."
    },
    {
      id: "hoa-p1-12",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 12",
      question: "Trong các hợp chất/phân tử dưới đây, chất nào có liên kết cộng hóa trị không phân cực?",
      options: [
        { key: "A", text: "HBr." },
        { key: "B", text: "H₂O." },
        { key: "C", text: "NaBr." },
        { key: "D", text: "O₂." }
      ],
      correctKey: "D",
      explanation: "Phân tử O₂ gồm 2 nguyên tử giống nhau (Δχ = 0) nên có liên kết cộng hóa trị không phân cực."
    },
    {
      id: "hoa-p1-13",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 13",
      question: "Các đồng vị của một nguyên tố hóa học là những nguyên tử có cùng số proton nhưng khác nhau về",
      options: [
        { key: "A", text: "số đơn vị điện tích hạt nhân." },
        { key: "B", text: "số electron." },
        { key: "C", text: "số khối." },
        { key: "D", text: "số hiệu nguyên tử." }
      ],
      correctKey: "C",
      explanation: "Đồng vị của cùng một nguyên tố có cùng số proton (Z) nhưng khác số neutron (N) nên khác số khối (A = Z + N)."
    },
    {
      id: "hoa-p1-14",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 14",
      question: "Các nguyên tố được xếp vào một chu kì thì có cùng số",
      options: [
        { key: "A", text: "electron." },
        { key: "B", text: "lớp electron." },
        { key: "C", text: "electron hóa trị." },
        { key: "D", text: "electron lớp ngoài cùng." }
      ],
      correctKey: "B",
      explanation: "Số thứ tự chu kì bằng số lớp electron trong nguyên tử của nguyên tố thuộc chu kì đó."
    },
    {
      id: "hoa-p1-15",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 15",
      question: "Orbital nguyên tử có dạng hình cầu là",
      options: [
        { key: "A", text: "p." },
        { key: "B", text: "f." },
        { key: "C", text: "d." },
        { key: "D", text: "s." }
      ],
      correctKey: "D",
      explanation: "AO s có dạng hình cầu; AO p có dạng hình số 8 nổi."
    },
    {
      id: "hoa-p1-16",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 16",
      question: "Liên kết đôi là liên kết được hình thành giữa hai nguyên tử bằng",
      options: [
        { key: "A", text: "hai cặp electron." },
        { key: "B", text: "ba cặp electron chung." },
        { key: "C", text: "hai cặp electron chung." },
        { key: "D", text: "một cặp electron chung." }
      ],
      correctKey: "C",
      explanation: "Liên kết đơn dùng chung 1 cặp e; liên kết đôi dùng chung 2 cặp electron; liên kết ba dùng chung 3 cặp electron."
    },
    {
      id: "hoa-p1-17",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 17",
      question: "Phát biểu nào sau đây sai?",
      options: [
        { key: "A", text: "Các nguyên tố có cùng số electron lớp ngoài cùng được xếp cùng một hàng." },
        { key: "B", text: "Các nguyên tố trong bảng tuần hoàn được sắp xếp theo nguyên tắc tăng dần điện tích hạt nhân nguyên tử." },
        { key: "C", text: "Các nguyên tố mà nguyên tử có cấu hình electron tương tự nhau được xếp cùng một nhóm." },
        { key: "D", text: "Các nguyên tố có cùng số lớp electron trong nguyên tử được xếp cùng một chu kì." }
      ],
      correctKey: "A",
      explanation: "Các nguyên tố có cùng số lớp electron được xếp cùng một hàng (chu kì), còn cùng cấu hình electron tương tự nhau (cùng số e lớp ngoài cùng với nhóm A) được xếp cùng một cột (nhóm)."
    },
    {
      id: "hoa-p1-18",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 18",
      question: "Phát biểu nào sau đây đúng?",
      options: [
        { key: "A", text: "Theo chiều tăng dần của điện tích hạt nhân, trong một chu kì bán kính nguyên tử giảm dần do lực hút giữa hạt nhân và electron lớp ngoài cùng yếu dần." },
        { key: "B", text: "Theo chiều giảm dần của điện tích hạt nhân, trong một nhóm bán kính nguyên tử giảm dần do số lớp electron tăng." },
        { key: "C", text: "Theo chiều tăng dần của điện tích hạt nhân, trong một nhóm bán kính nguyên tử tăng dần do số lớp electron tăng." },
        { key: "D", text: "Theo chiều tăng dần của điện tích hạt nhân, trong một chu kì bán kính nguyên tử tăng dần do số electron tăng." }
      ],
      correctKey: "C",
      explanation: "Trong một nhóm A theo chiều tăng Z, số lớp electron tăng nhanh nên bán kính nguyên tử tăng dần. Trong một chu kì theo chiều tăng Z, lực hút hạt nhân với e ngoài cùng mạnh dần nên bán kính giảm dần."
    },
    {
      id: "hoa-p1-19",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 19",
      question: "Loại hạt được tìm thấy trong nguyên tử và không mang điện là",
      options: [
        { key: "A", text: "neutron." },
        { key: "B", text: "proton." },
        { key: "C", text: "photon." },
        { key: "D", text: "electron." }
      ],
      correctKey: "A",
      explanation: "Neutron nằm trong hạt nhân nguyên tử và không mang điện."
    },
    {
      id: "hoa-p1-20",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 20",
      question: "Đối tượng nghiên cứu của hoá học là",
      options: [
        { key: "A", text: "sự biến đổi khí hậu." },
        { key: "B", text: "sự phát triển của động vật và thực vật." },
        { key: "C", text: "chất và sự biến đổi của chất." },
        { key: "D", text: "sự phát triển của loài người." }
      ],
      correctKey: "C",
      explanation: "Hóa học là ngành khoa học nghiên cứu về thành phần, cấu trúc, tính chất và sự biến đổi của chất."
    },
    {
      id: "hoa-p1-21",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 21",
      question: "Liên kết ion là liên kết hóa học được hình thành nhờ lực hút tĩnh điện giữa",
      options: [
        { key: "A", text: "Cation và anion." },
        { key: "B", text: "Các anion." },
        { key: "C", text: "Cation và các electron tự do." },
        { key: "D", text: "Electron và hạt nhân nguyên tử." }
      ],
      correctKey: "A",
      explanation: "Liên kết ion được hình thành bởi lực hút tĩnh điện giữa các ion mang điện tích trái dấu (cation dương và anion âm)."
    },
    {
      id: "hoa-p1-22",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 22",
      question: "Nội dung nào sau đây đúng với định luật tuần hoàn?",
      options: [
        { key: "A", text: "Tính chất của các nguyên tố và đơn chất, cũng như thành phần và tính chất của các đơn chất tạo nên từ các nguyên tố đó biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân nguyên tử." },
        { key: "B", text: "Tính chất của các nguyên tố và đơn chất, cũng như thành phần và tính chất của các hợp chất tạo nên từ các nguyên tố đó biến đổi tuần hoàn theo chiều giảm của điện tích hạt nhân nguyên tử." },
        { key: "C", text: "Tính chất của các nguyên tố và đơn chất, cũng như thành phần và tính chất của các hợp chất tạo nên từ các nguyên tố đó biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân nguyên tử." },
        { key: "D", text: "Tính chất của các nguyên tố và hợp chất, cũng như thành phần và tính chất của các hợp chất tạo nên từ các nguyên tố đó biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân nguyên tử." }
      ],
      correctKey: "C",
      explanation: "Định luật tuần hoàn: Tính chất của các nguyên tố và đơn chất, cũng như thành phần và tính chất của các hợp chất tạo nên từ các nguyên tố đó biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân nguyên tử."
    },
    {
      id: "hoa-p1-23",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 23",
      question: "Số electron tối đa trên phân lớp p là",
      options: [
        { key: "A", text: "10." },
        { key: "B", text: "14." },
        { key: "C", text: "2." },
        { key: "D", text: "6." }
      ],
      correctKey: "D",
      explanation: "Phân lớp p có 3 orbital, mỗi orbital chứa tối đa 2 electron -> tối đa 6 electron."
    },
    {
      id: "hoa-p1-24",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 24",
      question: "Trong quá trình hình thành liên kết hóa học, nguyên tử các nguyên tố nhóm A có xu hướng tạo thành lớp vỏ ngoài cùng có",
      options: [
        { key: "A", text: "4 electron tương ứng với khí hiếm gần nhất." },
        { key: "B", text: "6 electron tương ứng với khí hiếm gần nhất." },
        { key: "C", text: "8 electron tương ứng với khí hiếm gần nhất." },
        { key: "D", text: "10 electron tương ứng với khí hiếm gần nhất." }
      ],
      correctKey: "C",
      explanation: "Theo quy tắc octet, nguyên tử các nguyên tố nhóm A có xu hướng nhường, nhận hoặc góp chung electron để đạt 8 electron lớp ngoài cùng (hoặc 2e với He) giống khí hiếm gần nhất."
    },
    {
      id: "hoa-p1-25",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 25",
      question: "Hóa học có vai trò rất quan trọng và liên quan đến nhiều ngành, nhiều lĩnh vực khác nhau trong đời sống và sản xuất. Phát biểu nào sau đây sai?",
      options: [
        { key: "A", text: "Nghiên cứu, sản xuất nhiên liệu như xăng, dầu là ứng dụng của Hóa học trong lĩnh vực năng lượng." },
        { key: "B", text: "Sản xuất dược phẩm và mĩ phẩm thuộc lĩnh vực nghiên cứu của Hóa học." },
        { key: "C", text: "Hóa học tham gia xử lí các vấn đề môi trường như xử lí khí thải." },
        { key: "D", text: "Hoá học nghiên cứu sự tự quay của trái đất quanh trục." }
      ],
      correctKey: "D",
      explanation: "Sự tự quay của Trái Đất quanh trục thuộc lĩnh vực Vật lí / Thiên văn học, không phải Hóa học."
    },
    {
      id: "hoa-p1-26",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 26",
      question: "Phát biểu nào sau đây sai về cấu tạo nguyên tử?",
      options: [
        { key: "A", text: "Hạt electron mang điện âm." },
        { key: "B", text: "Hạt nhân mang điện dương." },
        { key: "C", text: "Nguyên tử trung hòa về điện." },
        { key: "D", text: "Hạt neutron mang điện dương." }
      ],
      correctKey: "D",
      explanation: "Hạt neutron không mang điện; proton mới mang điện dương."
    },
    {
      id: "hoa-p1-27",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 27",
      question: "Số hạt electron và số hạt neutron có trong một nguyên tử ¹⁹₉F lần lượt là",
      options: [
        { key: "A", text: "9, 19." },
        { key: "B", text: "9, 10." },
        { key: "C", text: "19, 10." },
        { key: "D", text: "10, 9." }
      ],
      correctKey: "B",
      explanation: "Trong ¹⁹₉F có Z = 9 -> số electron = 9; số khối A = 19 -> số neutron N = 19 - 9 = 10."
    },
    {
      id: "hoa-p1-28",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 28",
      question: "Các nguyên tử đồng vị của cùng một nguyên tố hóa học khác nhau về",
      options: [
        { key: "A", text: "cấu hình electron nguyên tử." },
        { key: "B", text: "số khối." },
        { key: "C", text: "điện tích hạt nhân." },
        { key: "D", text: "số electron." }
      ],
      correctKey: "B",
      explanation: "Các đồng vị có cùng số proton và số electron nên cùng điện tích hạt nhân và cấu hình e, chỉ khác số neutron dẫn đến khác số khối."
    },
    {
      id: "hoa-p1-29",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 29",
      question: "Nguyên tử có 2 lớp electron, lớp ngoài cùng có 6 electron thì số hiệu nguyên tử là",
      options: [
        { key: "A", text: "7." },
        { key: "B", text: "10." },
        { key: "C", text: "8." },
        { key: "D", text: "6." }
      ],
      correctKey: "C",
      explanation: "Lớp thứ nhất có 2 electron (1s²), lớp thứ hai là lớp ngoài cùng có 6 electron (2s²2p⁴) -> Z = 2 + 6 = 8 (Oxygen)."
    },
    {
      id: "hoa-p1-30",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 30",
      svgHtml: '<svg viewBox="0 0 360 88" xmlns="http://www.w3.org/2000/svg"><defs><marker id="upA" viewBox="0 0 8 8" refX="4" refY="1" markerWidth="6" markerHeight="6" orient="0"><path d="M1,7 L4,1 L7,7 z" fill="#ffe5a3"/></marker><marker id="dnA" viewBox="0 0 8 8" refX="4" refY="7" markerWidth="6" markerHeight="6" orient="0"><path d="M1,1 L4,7 L7,1 z" fill="#7dd3fc"/></marker></defs><g stroke="#e2e8f0" stroke-width="1.8" fill="rgba(5,16,36,0.65)"><rect x="16" y="14" width="46" height="44"/><rect x="76" y="14" width="46" height="44"/><rect x="142" y="14" width="48" height="44"/><rect x="190" y="14" width="48" height="44"/><rect x="238" y="14" width="48" height="44"/></g><g stroke-width="2" stroke-linecap="round"><line x1="31" y1="50" x2="31" y2="23" stroke="#ffe5a3" marker-end="url(#upA)"/><line x1="47" y1="22" x2="47" y2="49" stroke="#7dd3fc" marker-end="url(#dnA)"/><line x1="91" y1="50" x2="91" y2="23" stroke="#ffe5a3" marker-end="url(#upA)"/><line x1="107" y1="22" x2="107" y2="49" stroke="#7dd3fc" marker-end="url(#dnA)"/><line x1="158" y1="50" x2="158" y2="23" stroke="#ffe5a3" marker-end="url(#upA)"/><line x1="174" y1="22" x2="174" y2="49" stroke="#7dd3fc" marker-end="url(#dnA)"/><line x1="206" y1="50" x2="206" y2="23" stroke="#ffe5a3" marker-end="url(#upA)"/><line x1="222" y1="22" x2="222" y2="49" stroke="#7dd3fc" marker-end="url(#dnA)"/><line x1="262" y1="50" x2="262" y2="23" stroke="#ffe5a3" marker-end="url(#upA)"/></g><g fill="#bae6fd" font-size="13" font-weight="700" text-anchor="middle"><text x="39" y="76">1s²</text><text x="99" y="76">2s²</text><text x="214" y="76">2p⁵</text></g></svg>',
      question: "Cấu hình electron theo ô orbital của một nguyên tử X như hình trên. Số electron lớp ngoài cùng của nguyên tử X là",
      options: [
        { key: "A", text: "1." },
        { key: "B", text: "7." },
        { key: "C", text: "3." },
        { key: "D", text: "5." }
      ],
      correctKey: "B",
      explanation: "Từ sơ đồ ô orbital: 1s² 2s² 2p⁵ -> lớp ngoài cùng là lớp thứ 2 (n = 2) có 2 + 5 = 7 electron."
    },
    {
      id: "hoa-p1-31",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 31",
      question: "Các nguyên tố cùng một chu kì thì nguyên tử của chúng có cùng",
      options: [
        { key: "A", text: "số lớp electron." },
        { key: "B", text: "số neutron trong hạt nhân." },
        { key: "C", text: "số electron hoá trị." },
        { key: "D", text: "số hiệu nguyên tử." }
      ],
      correctKey: "A",
      explanation: "Các nguyên tố thuộc cùng một chu kì có cùng số lớp electron trong nguyên tử."
    },
    {
      id: "hoa-p1-32",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 32",
      svgHtml: '<svg viewBox="0 0 260 240" xmlns="http://www.w3.org/2000/svg"><circle cx="130" cy="120" r="24" fill="rgba(5,16,36,0.85)" stroke="#ffe5a3" stroke-width="2"/><text x="130" y="126" fill="#ffe5a3" font-size="16" font-weight="800" text-anchor="middle">+12</text><circle cx="130" cy="120" r="52" fill="none" stroke="#94a3b8" stroke-width="1.8"/><circle cx="130" cy="120" r="80" fill="none" stroke="#94a3b8" stroke-width="1.8"/><circle cx="130" cy="120" r="108" fill="none" stroke="#94a3b8" stroke-width="1.8"/><g fill="#38bdf8" stroke="#082f49" stroke-width="1.5"><circle cx="130" cy="68" r="7.5"/><circle cx="130" cy="172" r="7.5"/><circle cx="118" cy="41" r="7.5"/><circle cx="142" cy="41" r="7.5"/><circle cx="118" cy="199" r="7.5"/><circle cx="142" cy="199" r="7.5"/><circle cx="51" cy="108" r="7.5"/><circle cx="51" cy="132" r="7.5"/><circle cx="209" cy="108" r="7.5"/><circle cx="209" cy="132" r="7.5"/></g><g fill="#ffe5a3" stroke="#451a03" stroke-width="1.5"><circle cx="237" cy="108" r="8"/><circle cx="237" cy="132" r="8"/></g></svg>',
      question: "Cho mô hình cấu tạo lớp vỏ nguyên tử A như hình trên. Theo qui tắc octet, nguyên tử A phải nhường hay nhận bao nhiêu electron để tạo thành ion?",
      options: [
        { key: "A", text: "Nhường 6 electron." },
        { key: "B", text: "Nhận 2 electron." },
        { key: "C", text: "Nhường 2 electron." },
        { key: "D", text: "Nhận 6 electron." }
      ],
      correctKey: "C",
      explanation: "Nguyên tử A (+12, Mg) có 3 lớp electron (2 / 8 / 2). Lớp ngoài cùng có 2 electron nên theo quy tắc octet, A nhường 2 electron để đạt lớp vỏ 8 electron bền vững của khí hiếm Ne."
    },
    {
      id: "hoa-p1-33",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 33",
      question: "Tính chất hoặc đại lượng nào sau đây của nguyên tố hoá học không biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân nguyên tử?",
      options: [
        { key: "A", text: "Bán kính nguyên tử." },
        { key: "B", text: "Tính kim loại, tính phi kim." },
        { key: "C", text: "Độ âm điện." },
        { key: "D", text: "Nguyên tử khối." }
      ],
      correctKey: "D",
      explanation: "Nguyên tử khối tăng (gần như đơn điệu) theo chiều tăng điện tích hạt nhân chứ không biến đổi tuần hoàn."
    },
    {
      id: "hoa-p1-34",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 34",
      table: {
        headers: ["Nguyên tử", "X", "Y", "T"],
        rows: [
          ["Bán kính nguyên tử (pm)", "100", "160", "118"]
        ]
      },
      question: "Cho X, Y, T là các nguyên tố khác nhau thuộc cùng chu kì: ₁₂Mg, ₁₄Si, ₁₇Cl. Biết bảng bán kính nguyên tử như trên, X, Y, T lần lượt là",
      options: [
        { key: "A", text: "Cl, Mg, Si." },
        { key: "B", text: "Si, Cl, Mg." },
        { key: "C", text: "Mg, Cl, Si." },
        { key: "D", text: "Cl, Si, Mg." }
      ],
      correctKey: "A",
      explanation: "Trong cùng chu kì 3, khi điện tích hạt nhân tăng dần (Z: Mg < Si < Cl), bán kính nguyên tử giảm dần: R(Mg) = 160 pm (Y) > R(Si) = 118 pm (T) > R(Cl) = 100 pm (X). Vậy X, Y, T lần lượt là Cl, Mg, Si."
    },
    {
      id: "hoa-p1-35",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 35",
      question: "Phát biểu nào sau đây sai về phosphorus (₁₅P)?",
      options: [
        { key: "A", text: "P là nguyên tố phi kim." },
        { key: "B", text: "P thuộc chu kì 3, nhóm IIIA." },
        { key: "C", text: "Điện tích hạt nhân nguyên tử là +15." },
        { key: "D", text: "Số electron ở lớp vỏ nguyên tử là 15." }
      ],
      correctKey: "B",
      explanation: "₁₅P có cấu hình 1s²2s²2p⁶3s²3p³ -> có 5e lớp ngoài cùng -> thuộc chu kì 3, nhóm VA (không phải nhóm IIIA)."
    },
    {
      id: "hoa-p1-36",
      testGroup: "hoa-p1",
      part: "I. Trắc nghiệm nhiều phương án lựa chọn – 36 câu",
      partShort: "Trắc nghiệm (Phần I)",
      type: "mcq",
      numberLabel: "Câu 36",
      question: "Trong bảng tuần hoàn, nhóm nguyên tố nào có cấu hình electron bão hoà ở tất cả các phân lớp, bền vững?",
      options: [
        { key: "A", text: "Nhóm VIIIA." },
        { key: "B", text: "Nhóm VIIA." },
        { key: "C", text: "Nhóm IIA." },
        { key: "D", text: "Nhóm IA." }
      ],
      correctKey: "A",
      explanation: "Nhóm VIIIA gồm các khí hiếm có lớp ngoài cùng bão hòa (ns²np⁶, riêng He là 1s²) rất bền vững về mặt hóa học."
    },

    // ==================== PHẦN II: TRẮC NGHIỆM ĐÚNG - SAI (6 CÂU) ====================
    {
      id: "hoa-p2-1",
      testGroup: "hoa-p2",
      part: "II. Trắc nghiệm Đúng - Sai – 6 câu",
      partShort: "Đúng / Sai (Phần II)",
      type: "tf",
      numberLabel: "Câu 1",
      lead: "Nitrogen là một nguyên tố thiết yếu trong tế bào sống và có trong không khí. Nguyên tử nitrogen có chứa 7 hạt proton. Trong tự nhiên, nitrogen có hai đồng vị là ¹⁴N (99,6%) và ¹⁵N (0,4%). Ammonia (NH₃) là một trong các hợp chất quan trọng của nitrogen.",
      items: [
        {
          label: "a)",
          statement: "Số hạt neutron của đồng vị nitrogen nặng hơn bằng 7.",
          answer: "S",
          explanation: "Đồng vị nặng hơn là ¹⁵N có số hạt neutron N = 15 - 7 = 8 (không phải 7)."
        },
        {
          label: "b)",
          statement: "Vỏ nguyên tử nitrogen có 5 electron ở lớp ngoài cùng.",
          answer: "Đ",
          explanation: "₇N có cấu hình 1s²2s²2p³ -> lớp ngoài cùng (n = 2) có 2 + 3 = 5 electron."
        },
        {
          label: "c)",
          statement: "Nguyên tử khối trung bình của nitrogen là 14,04.",
          answer: "S",
          explanation: "Ā = (14 × 99,6 + 15 × 0,4) / 100 = 14,004 (không phải 14,04)."
        },
        {
          label: "d)",
          statement: "Trong phân tử ammonia có liên kết cộng hóa trị phân cực.",
          answer: "Đ",
          explanation: "Trong NH₃, hiệu độ âm điện Δχ = 3,04 - 2,20 = 0,84 (nằm trong khoảng 0,4 đến < 1,7) nên liên kết N–H là liên kết cộng hóa trị phân cực."
        }
      ]
    },
    {
      id: "hoa-p2-2",
      testGroup: "hoa-p2",
      part: "II. Trắc nghiệm Đúng - Sai – 6 câu",
      partShort: "Đúng / Sai (Phần II)",
      type: "tf",
      numberLabel: "Câu 2",
      lead: "Biết sodium (Na) và fluorine (F) có số hiệu nguyên tử lần lượt là 11 và 9. Mỗi phát biểu sau đây là đúng hay sai?",
      items: [
        {
          label: "a)",
          statement: "Sodium ở nhóm IIA trong bảng tuần hoàn các nguyên tố hóa học.",
          answer: "S",
          explanation: "₁₁Na có cấu hình 1s²2s²2p⁶3s¹ -> thuộc chu kì 3, nhóm IA."
        },
        {
          label: "b)",
          statement: "Liên kết hóa học trong phân tử NaF là liên kết ion.",
          answer: "Đ",
          explanation: "Tạo thành giữa kim loại kiềm điển hình (Na) và phi kim điển hình (F) qua sự cho - nhận 1 electron tạo Na⁺ và F⁻."
        },
        {
          label: "c)",
          statement: "Tại các nút mạng trong tinh thể NaF có các ion Na⁺ và F²⁻.",
          answer: "S",
          explanation: "Ion tạo thành từ F (7e ngoài cùng, nhận 1e) là F⁻ chứ không phải F²⁻."
        },
        {
          label: "d)",
          statement: "Trong dung dịch HF, giữa các phân tử HF và H₂O có liên kết hydrogen.",
          answer: "Đ",
          explanation: "Nguyên tử H mang một phần điện tích dương trong HF hoặc H₂O tạo liên kết hydrogen với nguyên tử F, O có độ âm điện lớn và còn cặp e riêng."
        }
      ]
    },
    {
      id: "hoa-p2-3",
      testGroup: "hoa-p2",
      part: "II. Trắc nghiệm Đúng - Sai – 6 câu",
      partShort: "Đúng / Sai (Phần II)",
      type: "tf",
      numberLabel: "Câu 3",
      lead: "Cho các nguyên tố X, Y, Z với số hiệu nguyên tử lần lượt là 8, 11, 19.",
      items: [
        {
          label: "a)",
          statement: "X và Z có cùng số electron lớp ngoài cùng.",
          answer: "S",
          explanation: "X (Z=8, O) có 6e lớp ngoài cùng; Y (Z=11, Na) và Z (Z=19, K) cùng có 1e lớp ngoài cùng."
        },
        {
          label: "b)",
          statement: "Các nguyên tố này không cùng thuộc một chu kì.",
          answer: "Đ",
          explanation: "X thuộc chu kì 2 (2 lớp e), Y thuộc chu kì 3 (3 lớp e), Z thuộc chu kì 4 (4 lớp e)."
        },
        {
          label: "c)",
          statement: "Nguyên tố Z có tính kim loại mạnh hơn nguyên tố Y.",
          answer: "Đ",
          explanation: "Y (Na) và Z (K) đều thuộc nhóm IA; từ trên xuống dưới theo chiều Z tăng, tính kim loại tăng nên K (Z) mạnh hơn Na (Y)."
        },
        {
          label: "d)",
          statement: "Hợp chất được tạo nên từ nguyên tử của nguyên tố X và Z ở điều kiện thường tồn tại ở thể rắn.",
          answer: "Đ",
          explanation: "K (Z) và O (X) tạo hợp chất ion K₂O có mạng tinh thể ion bền vững nên tồn tại ở thể rắn ở điều kiện thường."
        }
      ]
    },
    {
      id: "hoa-p2-4",
      testGroup: "hoa-p2",
      part: "II. Trắc nghiệm Đúng - Sai – 6 câu",
      partShort: "Đúng / Sai (Phần II)",
      type: "tf",
      numberLabel: "Câu 4",
      svgHtml: '<svg viewBox="0 0 600 135" xmlns="http://www.w3.org/2000/svg"><g stroke="#bae6fd" stroke-width="1.6" fill="none"><circle cx="52" cy="52" r="24"/><circle cx="52" cy="52" r="14"/><circle cx="118" cy="52" r="24"/><circle cx="118" cy="52" r="14"/><circle cx="184" cy="52" r="24"/><circle cx="184" cy="52" r="14"/></g><g fill="#ffe5a3" font-size="14" font-weight="800" text-anchor="middle"><text x="85" y="57">+</text><text x="151" y="57">+</text><text x="235" y="57">→</text><text x="52" y="102" font-size="12" fill="#e2e8f0">₈O</text><text x="118" y="102" font-size="12" fill="#e2e8f0">₆C</text><text x="184" y="102" font-size="12" fill="#e2e8f0">₈O</text></g><g fill="#38bdf8"><circle cx="52" cy="28" r="3"/><circle cx="52" cy="76" r="3"/><circle cx="28" cy="52" r="3"/><circle cx="76" cy="52" r="3"/><circle cx="35" cy="35" r="3"/><circle cx="69" cy="35" r="3"/><circle cx="118" cy="28" r="3"/><circle cx="118" cy="76" r="3"/><circle cx="94" cy="52" r="3"/><circle cx="142" cy="52" r="3"/><circle cx="184" cy="28" r="3"/><circle cx="184" cy="76" r="3"/><circle cx="160" cy="52" r="3"/><circle cx="208" cy="52" r="3"/><circle cx="167" cy="35" r="3"/><circle cx="201" cy="35" r="3"/></g><g stroke="#e2e8f0" stroke-width="1.8" fill="none"><circle cx="362" cy="52" r="28"/><circle cx="404" cy="52" r="28"/><circle cx="446" cy="52" r="28"/></g><g fill="#ffe5a3"><circle cx="383" cy="44" r="3"/><circle cx="383" cy="60" r="3"/><circle cx="389" cy="52" r="3"/><circle cx="377" cy="52" r="3"/><circle cx="425" cy="44" r="3"/><circle cx="425" cy="60" r="3"/><circle cx="431" cy="52" r="3"/><circle cx="419" cy="52" r="3"/><circle cx="338" cy="44" r="3"/><circle cx="338" cy="60" r="3"/><circle cx="470" cy="44" r="3"/><circle cx="470" cy="60" r="3"/></g><g fill="#e2e8f0" font-size="11" font-weight="700" text-anchor="middle"><text x="362" y="56">O</text><text x="404" y="56">C</text><text x="446" y="56">O</text><text x="404" y="102" font-size="14" fill="#ffe5a3">O = C = O</text></g></svg>',
      lead: "Cho sơ đồ biểu diễn sự hình thành liên kết trong phân tử khí carbon dioxide (như hình trên):",
      items: [
        {
          label: "a)",
          statement: "Nguyên tử nguyên tố O có 6 hạt proton.",
          answer: "S",
          explanation: "Kí hiệu ₈O cho thấy nguyên tử oxygen có 8 proton (6 hạt proton là của nguyên tử carbon ₆C)."
        },
        {
          label: "b)",
          statement: "Nguyên tố O và C đều là phi kim.",
          answer: "Đ",
          explanation: "Cả carbon (6e, 4e ngoài cùng) và oxygen (8e, 6e ngoài cùng) đều là các nguyên tố phi kim."
        },
        {
          label: "c)",
          statement: "Trong liên kết C = O, cặp electron dùng chung lệch về phía nguyên tử C. (Độ âm điện của O và C lần lượt là 3,44 và 2,55)",
          answer: "S",
          explanation: "Độ âm điện của O (3,44) lớn hơn C (2,55) nên cặp electron dùng chung bị kéo lệch về phía nguyên tử O."
        },
        {
          label: "d)",
          statement: "Phân tử CO₂ không phân cực do có cấu trúc đối xứng nên khí CO₂ tan nhiều trong nước.",
          answer: "S",
          explanation: "Phân tử CO₂ thẳng hàng, đối xứng nên không phân cực -> ít tan trong dung môi phân cực như nước (không phải tan nhiều)."
        }
      ]
    },
    {
      id: "hoa-p2-5",
      testGroup: "hoa-p2",
      part: "II. Trắc nghiệm Đúng - Sai – 6 câu",
      partShort: "Đúng / Sai (Phần II)",
      type: "tf",
      numberLabel: "Câu 5",
      lead: "Cho cấu hình electron nguyên tử của 3 nguyên tố X, Y, Z như sau:\nX: 1s²2s²2p⁶3s²3p⁵;   Y: 1s²2s²2p⁶3s¹;   Z: 1s²2s²2p⁶3s²3p⁶4s¹.",
      items: [
        {
          label: "a)",
          statement: "X thuộc khối nguyên tố p; Y và Z thuộc khối nguyên tố s.",
          answer: "Đ",
          explanation: "Electron cuối cùng của X điền vào phân lớp 3p (nguyên tố p); của Y và Z lần lượt điền vào 3s và 4s (nguyên tố s)."
        },
        {
          label: "b)",
          statement: "X và Y thuộc cùng một chu kì.",
          answer: "Đ",
          explanation: "X và Y đều có 3 lớp electron nên cùng thuộc chu kì 3."
        },
        {
          label: "c)",
          statement: "Tính kim loại: Y > Z > X.",
          answer: "S",
          explanation: "Z (K, chu kì 4, nhóm IA) có tính kim loại mạnh hơn Y (Na, chu kì 3, nhóm IA), cả hai mạnh hơn phi kim X (Cl): Z > Y > X."
        },
        {
          label: "d)",
          statement: "Hydroxide của X có tính acid mạnh hơn hydroxide của Y.",
          answer: "Đ",
          explanation: "X (Cl) tạo hydroxide HClO₄ (acid rất mạnh), Y (Na) tạo NaOH (base mạnh) -> tính acid HClO₄ > NaOH."
        }
      ]
    },
    {
      id: "hoa-p2-6",
      testGroup: "hoa-p2",
      part: "II. Trắc nghiệm Đúng - Sai – 6 câu",
      partShort: "Đúng / Sai (Phần II)",
      type: "tf",
      numberLabel: "Câu 6",
      svgHtml: '<svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="70" r="8" fill="#ef4444"/><text x="48" y="75" fill="#fecaca" font-size="14" font-weight="700">Cl⁻</text><circle cx="30" cy="108" r="7.5" fill="#f8fafc" stroke="#64748b" stroke-width="2"/><text x="48" y="113" fill="#e2e8f0" font-size="14" font-weight="700">Na⁺</text><g stroke="#94a3b8" stroke-width="1.3" fill="none"><rect x="130" y="25" width="140" height="140"/><rect x="165" y="60" width="140" height="140"/><line x1="130" y1="25" x2="165" y2="60"/><line x1="270" y1="25" x2="305" y2="60"/><line x1="130" y1="165" x2="165" y2="200"/><line x1="270" y1="165" x2="305" y2="200"/><line x1="200" y1="25" x2="200" y2="165"/><line x1="235" y1="60" x2="235" y2="200"/><line x1="200" y1="25" x2="235" y2="60"/><line x1="200" y1="165" x2="235" y2="200"/><line x1="130" y1="95" x2="270" y2="95"/><line x1="165" y1="130" x2="305" y2="130"/><line x1="130" y1="95" x2="165" y2="130"/><line x1="270" y1="95" x2="305" y2="130"/></g><g fill="#ef4444"><circle cx="130" cy="25" r="7.5"/><circle cx="270" cy="25" r="7.5"/><circle cx="165" cy="60" r="7.5"/><circle cx="305" cy="60" r="7.5"/><circle cx="130" cy="165" r="7.5"/><circle cx="270" cy="165" r="7.5"/><circle cx="165" cy="200" r="7.5"/><circle cx="305" cy="200" r="7.5"/><circle cx="217.5" cy="42.5" r="7.5"/><circle cx="217.5" cy="182.5" r="7.5"/><circle cx="147.5" cy="112.5" r="7.5"/><circle cx="287.5" cy="112.5" r="7.5"/><circle cx="200" cy="95" r="7.5"/><circle cx="235" cy="130" r="7.5"/></g><g fill="#f8fafc" stroke="#475569" stroke-width="1.8"><circle cx="200" cy="25" r="6.5"/><circle cx="235" cy="60" r="6.5"/><circle cx="147.5" cy="42.5" r="6.5"/><circle cx="287.5" cy="42.5" r="6.5"/><circle cx="130" cy="95" r="6.5"/><circle cx="165" cy="130" r="6.5"/><circle cx="270" cy="95" r="6.5"/><circle cx="305" cy="130" r="6.5"/><circle cx="200" cy="165" r="6.5"/><circle cx="235" cy="200" r="6.5"/><circle cx="147.5" cy="182.5" r="6.5"/><circle cx="287.5" cy="182.5" r="6.5"/><circle cx="217.5" cy="112.5" r="6.5"/></g></svg>',
      lead: "NaCl là hợp chất ion phổ biến và quen thuộc trong đời sống. Ở điều kiện thường, hợp chất này tồn tại dưới dạng tinh thể gồm nhiều ô mạng tinh thể như hình trên:",
      items: [
        {
          label: "a)",
          statement: "Để tạo thành hợp chất ion NaCl, nguyên tử Cl đã nhường 1 electron cho nguyên tử Na.",
          answer: "S",
          explanation: "Ngược lại: nguyên tử Na nhường 1 electron cho nguyên tử Cl để tạo Na⁺ và Cl⁻."
        },
        {
          label: "b)",
          statement: "Trong tinh thể NaCl, các ion Na⁺ và Cl⁻ được phân bố luân phiên tại các đỉnh và tâm các mặt của hình lập phương.",
          answer: "Đ",
          explanation: "Trong mạng tinh thể NaCl, các ion Na⁺ và Cl⁻ sắp xếp luân phiên, đều đặn tạo thành mạng lưới lập phương bền vững."
        },
        {
          label: "c)",
          statement: "Tinh thể NaCl dễ nóng chảy, dễ bay hơi do cấu trúc tinh thể ion và lực hút tĩnh điện yếu.",
          answer: "S",
          explanation: "Lực hút tĩnh điện giữa các ion trái dấu trong tinh thể ion rất mạnh nên tinh thể NaCl rắn chắc, khó nóng chảy, khó bay hơi."
        },
        {
          label: "d)",
          statement: "Nước muối sinh lý là dung dịch NaCl nồng độ 0,9% (khối lượng riêng D ≈ 1,0 g/ml), thường dùng để rửa vết thương, súc miệng hoặc truyền tĩnh mạch. Để pha chế 500 mL nước muối sinh lý, cần hoà tan 9,0 gam muối ăn tinh khiết vào lượng nước vừa đủ 500ml. (Kết quả làm tròn đến hàng phần chục)",
          answer: "S",
          explanation: "m_dd = 500 × 1,0 = 500 g -> khối lượng NaCl cần lấy = 500 × 0,9% = 4,5 gam (không phải 9,0 gam)."
        }
      ]
    },

    // ==================== PHẦN III: TRẮC NGHIỆM TRẢ LỜI NGẮN (12 CÂU) ====================
    {
      id: "hoa-p3-1",
      testGroup: "hoa-p3",
      part: "III. Trắc nghiệm trả lời ngắn – 12 câu",
      partShort: "Trả lời ngắn (Phần III)",
      type: "short",
      numberLabel: "Câu 1",
      question: "Cho các nguyên tố có ký hiệu hóa học và số hiệu nguyên tử kèm theo như sau: Mn (25); K (19); Mg (12); Al (13); S (16); Ca (20); Ar (18); O (8).\nTrong các nguyên tố đã cho, có bao nhiêu nguyên tố thuộc chu kì 3?",
      acceptedAnswers: ["4"],
      displayAnswer: "4",
      placeholder: "Nhập số nguyên tố (VD: 4)...",
      explanation: "Chu kì 3 gồm các nguyên tố có Z từ 11 đến 18: Mg (12), Al (13), S (16), Ar (18) -> Có 4 nguyên tố."
    },
    {
      id: "hoa-p3-2",
      testGroup: "hoa-p3",
      part: "III. Trắc nghiệm trả lời ngắn – 12 câu",
      partShort: "Trả lời ngắn (Phần III)",
      type: "short",
      numberLabel: "Câu 2",
      question: "Nguyên tố R thuộc nhóm IVA của bảng tuần hoàn các nguyên tố hóa học. Trong oxide cao nhất của nó, R chiếm 46,9% về khối lượng. Tính nguyên tử khối của R (biết O = 16, kết quả làm tròn đến hàng phần mười).",
      acceptedAnswers: ["28,3", "28.3"],
      displayAnswer: "28,3",
      placeholder: "Nhập kết quả (VD: 28,3)...",
      explanation: "Oxide cao nhất của R (nhóm IVA) là RO₂. Ta có: M_R / (M_R + 32) = 0,469 -> M_R = (0,469 × 32) / 0,531 ≈ 28,26 -> làm tròn đến hàng phần mười là 28,3."
    },
    {
      id: "hoa-p3-3",
      testGroup: "hoa-p3",
      part: "III. Trắc nghiệm trả lời ngắn – 12 câu",
      partShort: "Trả lời ngắn (Phần III)",
      type: "short",
      numberLabel: "Câu 3",
      question: "Tổng số cặp electron dùng chung giữa các nguyên tử trong phân tử PH₃ là bao nhiêu?",
      acceptedAnswers: ["3"],
      displayAnswer: "3",
      placeholder: "Nhập số cặp electron...",
      explanation: "P (nhóm VA, 5e ngoài cùng) góp chung 3 electron với 3 nguyên tử H tạo 3 liên kết đơn P–H -> có 3 cặp electron dùng chung."
    },
    {
      id: "hoa-p3-4",
      testGroup: "hoa-p3",
      part: "III. Trắc nghiệm trả lời ngắn – 12 câu",
      partShort: "Trả lời ngắn (Phần III)",
      type: "short",
      numberLabel: "Câu 4",
      question: "Trong các chất: C₂H₄, K₂O, HBr, NaBr, CuO, NaI, CaCl₂ và CS₂, có bao nhiêu chất có liên kết ion?",
      acceptedAnswers: ["5"],
      displayAnswer: "5",
      placeholder: "Nhập số chất...",
      explanation: "Các chất có liên kết ion là: K₂O, NaBr, CuO, NaI, CaCl₂ -> gồm 5 chất (C₂H₄, HBr, CS₂ là liên kết cộng hóa trị)."
    },
    {
      id: "hoa-p3-5",
      testGroup: "hoa-p3",
      part: "III. Trắc nghiệm trả lời ngắn – 12 câu",
      partShort: "Trả lời ngắn (Phần III)",
      type: "short",
      numberLabel: "Câu 5",
      question: "Nguyên tố calcium thuộc ô 20 trong bảng tuần hoàn. Số electron hóa trị của calcium là bao nhiêu?",
      acceptedAnswers: ["2"],
      displayAnswer: "2",
      placeholder: "Nhập số electron hóa trị...",
      explanation: "₂₀Ca có cấu hình [Ar]4s² thuộc nhóm IIA -> có 2 electron hóa trị."
    },
    {
      id: "hoa-p3-6",
      testGroup: "hoa-p3",
      part: "III. Trắc nghiệm trả lời ngắn – 12 câu",
      partShort: "Trả lời ngắn (Phần III)",
      type: "short",
      numberLabel: "Câu 6",
      question: "Cho các nguyên tử sau: ³⁵₁₇A; ¹⁴₇B; ¹²₆C; ³⁹₁₉D; ³⁷₁₇E; ¹⁶₈F.\nCó bao nhiêu nguyên tử của cùng một nguyên tố hóa học?",
      acceptedAnswers: ["2"],
      displayAnswer: "2",
      placeholder: "Nhập số nguyên tử...",
      explanation: "³⁵₁₇A và ³⁷₁₇E đều có số hiệu nguyên tử Z = 17 (cùng số proton) nên là 2 nguyên tử của cùng một nguyên tố hóa học (Cl)."
    },
    {
      id: "hoa-p3-7",
      testGroup: "hoa-p3",
      part: "III. Trắc nghiệm trả lời ngắn – 12 câu",
      partShort: "Trả lời ngắn (Phần III)",
      type: "short",
      numberLabel: "Câu 7",
      question: "Cho biết năng lượng liên kết của H – O ở điều kiện chuẩn là 464 kJ/mol. Tính năng lượng cần cung cấp để chuyển 1 mol khí H₂O thành các nguyên tử: H₂O(g) → 2H(g) + O(g) (đơn vị kJ).",
      acceptedAnswers: ["928", "928 kJ"],
      displayAnswer: "928",
      placeholder: "Nhập năng lượng (kJ)...",
      explanation: "1 phân tử H–O–H có 2 liên kết H–O -> năng lượng cần cung cấp cho 1 mol H₂O(g) là: 2 × 464 = 928 kJ."
    },
    {
      id: "hoa-p3-9",
      testGroup: "hoa-p3",
      part: "III. Trắc nghiệm trả lời ngắn – 12 câu",
      partShort: "Trả lời ngắn (Phần III)",
      type: "short",
      numberLabel: "Câu 9",
      question: "Cho các hydroxide sau: Al(OH)₃, HClO₄, KOH, NaOH, H₂SO₄. Có bao nhiêu hydroxide có tính base mạnh hơn Mg(OH)₂?",
      acceptedAnswers: ["2"],
      displayAnswer: "2",
      placeholder: "Nhập số lượng...",
      explanation: "Trong nhóm IA và chu kì 3: tính base KOH > NaOH > Mg(OH)₂ > Al(OH)₃; còn HClO₄ và H₂SO₄ có tính acid -> có 2 hydroxide là KOH và NaOH."
    },
    {
      id: "hoa-p3-10",
      testGroup: "hoa-p3",
      part: "III. Trắc nghiệm trả lời ngắn – 12 câu",
      partShort: "Trả lời ngắn (Phần III)",
      type: "short",
      numberLabel: "Câu 10",
      question: "Cho cấu hình electron thu gọn của nguyên tử 3 nguyên tố như sau:\n(1) [Ar] 4s¹;   (2) [Ne] 3s²;   (3) [Ne] 3s²3p³.\nCó bao nhiêu nguyên tố là kim loại?",
      acceptedAnswers: ["2"],
      displayAnswer: "2",
      placeholder: "Nhập số nguyên tố kim loại...",
      explanation: "(1) có 1e lớp ngoài cùng (K, kim loại); (2) có 2e lớp ngoài cùng (Mg, kim loại); (3) có 5e lớp ngoài cùng (P, phi kim) -> có 2 kim loại."
    },
    {
      id: "hoa-p3-11",
      testGroup: "hoa-p3",
      part: "III. Trắc nghiệm trả lời ngắn – 12 câu",
      partShort: "Trả lời ngắn (Phần III)",
      type: "short",
      numberLabel: "Câu 11",
      question: "Một nguyên tử X có tổng số hạt cơ bản là 60 và số hạt các loại đều bằng nhau. Số hạt mang điện của nguyên tử X là bao nhiêu?",
      acceptedAnswers: ["40"],
      displayAnswer: "40",
      placeholder: "Nhập số hạt mang điện...",
      explanation: "p = e = n và p + e + n = 60 -> p = e = n = 20. Số hạt mang điện (p + e) = 20 + 20 = 40."
    },
    {
      id: "hoa-p3-12",
      testGroup: "hoa-p3",
      part: "III. Trắc nghiệm trả lời ngắn – 12 câu",
      partShort: "Trả lời ngắn (Phần III)",
      type: "short",
      numberLabel: "Câu 12",
      question: "Cho các ion sau: ₁₃Al³⁺, ₈O²⁻, ₁₇Cl⁻, ₁₁Na⁺. Có bao nhiêu ion có cấu hình electron của khí hiếm neon (₁₀Ne)?",
      acceptedAnswers: ["3"],
      displayAnswer: "3",
      placeholder: "Nhập số ion...",
      explanation: "Số electron của các ion: Al³⁺ (13-3=10e), O²⁻ (8+2=10e), Na⁺ (11-1=10e), Cl⁻ (17+1=18e, cấu hình Ar). Có 3 ion có cấu hình của ₁₀Ne."
    },
    {
      id: "hoa-p3-13",
      testGroup: "hoa-p3",
      part: "III. Trắc nghiệm trả lời ngắn – 12 câu",
      partShort: "Trả lời ngắn (Phần III)",
      type: "short",
      numberLabel: "Câu 13",
      question: "Cho các nguyên tố ₁₅P, ₁₇Cl, ₁₃Al đều thuộc chu kì 3 của bảng tuần hoàn. Sắp xếp số thứ tự các oxide sau theo chiều giảm dần tính acid: 1. P₂O₅ ; 2. Cl₂O₇ ; 3. Al₂O₃ (Ví dụ: 123, 132,…).",
      acceptedAnswers: ["213", "2, 1, 3", "2,1,3", "2-1-3"],
      displayAnswer: "213",
      placeholder: "Nhập bộ 3 số (VD: 213)...",
      explanation: "Trong cùng chu kì 3 theo chiều tăng Z (Al -> P -> Cl), tính phi kim tăng nên tính acid của oxide cao nhất tăng: Al₂O₃ (3) < P₂O₅ (1) < Cl₂O₇ (2). Theo chiều giảm dần: 213."
    },

    // ==================== PHẦN IV: TRẮC NGHIỆM TỰ LUẬN (8 CÂU) ====================
    {
      id: "hoa-p4-1",
      testGroup: "hoa-p4",
      part: "IV. Tự luận – 8 câu",
      partShort: "Tự luận (Phần IV)",
      type: "short",
      numberLabel: "Câu 1",
      question: "Cho nguyên tố X (Z = 15). Viết cấu hình electron nguyên tử và cho biết nguyên tố X là kim loại, phi kim hay khí hiếm? Vì sao? Xác định vị trí của nguyên tố X trong bảng tuần hoàn.",
      acceptedAnswers: ["phi kim", "chu kì 3, nhóm VA", "1s22s22p63s23p3"],
      displayAnswer: "1s²2s²2p⁶3s²3p³ • Phi kim (5e lớp ngoài cùng) • Ô số 15, chu kì 3, nhóm VA",
      placeholder: "Nhập ý chính hoặc bấm 'Xem đáp án' để xem lời giải tự luận...",
      explanation: "- Cấu hình electron của X (Z = 15): 1s² 2s² 2p⁶ 3s² 3p³.\n- X là phi kim vì nguyên tử có 5 electron ở lớp ngoài cùng.\n- Vị trí trong bảng tuần hoàn: Ô số 15 (Z = 15); Chu kì 3 (có 3 lớp electron); Nhóm VA (có 5 electron hóa trị và là nguyên tố p)."
    },
    {
      id: "hoa-p4-2",
      testGroup: "hoa-p4",
      part: "IV. Tự luận – 8 câu",
      partShort: "Tự luận (Phần IV)",
      type: "short",
      numberLabel: "Câu 2",
      question: "Viết phương trình (hoặc sơ đồ) chuyển dời electron hình thành liên kết ion trong các phân tử sau từ các nguyên tử tương ứng:\na. CaO.\nb. NaF.",
      acceptedAnswers: ["CaO", "NaF"],
      displayAnswer: "a) Ca → Ca²⁺ + 2e; O + 2e → O²⁻; Ca²⁺ + O²⁻ → CaO  |  b) Na → Na⁺ + 1e; F + 1e → F⁻; Na⁺ + F⁻ → NaF",
      placeholder: "Nhập hoặc bấm 'Xem đáp án' để đối chiếu sơ đồ...",
      explanation: "a. Hình thành phân tử CaO (₂₀Ca nhường 2e cho ₈O):\n• Ca (2,8,8,2) → Ca²⁺ (2,8,8) + 2e\n• O (2,6) + 2e → O²⁻ (2,8)\n• Ca²⁺ + O²⁻ → CaO (lực hút tĩnh điện giữa Ca²⁺ và O²⁻).\n\nb. Hình thành phân tử NaF (₁₁Na nhường 1e cho ₉F):\n• Na (2,8,1) → Na⁺ (2,8) + 1e\n• F (2,7) + 1e → F⁻ (2,8)\n• Na⁺ + F⁻ → NaF."
    },
    {
      id: "hoa-p4-3",
      testGroup: "hoa-p4",
      part: "IV. Tự luận – 8 câu",
      partShort: "Tự luận (Phần IV)",
      type: "short",
      numberLabel: "Câu 3",
      question: "Chlorine (Cl) là nguyên tố có nhiều ứng dụng quan trọng trong đời sống và công nghiệp, chlorine có số hiệu nguyên tử bằng 17. Viết cấu hình electron nguyên tử chlorine. Viết công thức Lewis của phân tử Cl₂. Xác định số electron riêng và số electron dùng chung của mỗi nguyên tử Cl trong phân tử này.",
      acceptedAnswers: ["1s22s22p63s23p5", "6 và 2", "6", "Cl2"],
      displayAnswer: "1s²2s²2p⁶3s²3p⁵ • Lewis: :Cl̈–Cl̈: • Mỗi Cl có 6 electron riêng (3 cặp) và 2 electron dùng chung (1 cặp chung)",
      placeholder: "Nhập ý chính hoặc bấm 'Xem đáp án' để xem chi tiết...",
      explanation: "- Cấu hình electron của ₁₇Cl: 1s² 2s² 2p⁶ 3s² 3p⁵ (có 7 electron lớp ngoài cùng).\n- Công thức Lewis của Cl₂: mỗi nguyên tử Cl góp 1e để tạo 1 cặp electron dùng chung, còn lại 3 cặp electron chưa liên kết xung quanh mỗi nguyên tử (:Cl̈–Cl̈:).\n- Trong phân tử Cl₂, mỗi nguyên tử Cl có: 6 electron riêng (3 cặp e riêng) và tham gia 1 cặp electron dùng chung (2 electron dùng chung)."
    },
    {
      id: "hoa-p4-4",
      testGroup: "hoa-p4",
      part: "IV. Tự luận – 8 câu",
      partShort: "Tự luận (Phần IV)",
      type: "short",
      numberLabel: "Câu 4",
      table: {
        headers: ["CTPT", "Hiệu độ âm điện (Δχ)", "CTCT"],
        rows: [
          ["O₂", "?", "?"],
          ["H₂O", "?", "?"]
        ]
      },
      question: "Cho nguyên tử các nguyên tố H, O có độ âm điện lần lượt là: 2,20; 3,44. Hoàn thành bảng trên.",
      acceptedAnswers: ["0 và 1,24", "0; 1,24", "1,24", "0"],
      displayAnswer: "O₂: Δχ = 0, CTCT: O=O  |  H₂O: Δχ = 1,24, CTCT: H–O–H",
      placeholder: "Nhập Δχ (VD: 0 và 1,24) hoặc bấm 'Xem đáp án'...",
      explanation: "• Với O₂: Δχ = |3,44 - 3,44| = 0 (liên kết cộng hóa trị không phân cực); CTCT: O = O.\n• Với H₂O: Δχ = |3,44 - 2,20| = 1,24 (liên kết cộng hóa trị phân cực); CTCT: H – O – H."
    },
    {
      id: "hoa-p4-5",
      testGroup: "hoa-p4",
      part: "IV. Tự luận – 8 câu",
      partShort: "Tự luận (Phần IV)",
      type: "short",
      numberLabel: "Câu 5",
      question: "Nguyên tố R thuộc nhóm IIA cực kỳ quan trọng: trong đời sống, nó duy trì xương chắc khỏe, điều hòa tim, thần kinh, sản xuất năng lượng (ATP) và ngủ ngon; còn trong sản xuất, R dùng chế tạo hợp kim nhẹ bền (hàng không, ô tô), vật liệu chịu lửa (thép, xi măng), pháo hoa, hóa chất, phân bón, và hỗ trợ nông nghiệp (diệp lục, tăng năng suất cây trồng). Trong công thức oxide cao nhất của R với oxygen, R chiếm 60% về khối lượng.\na) Xác định nguyên tố R.\nb) Viết quá trình hình thành liên kết trong phân tử của R với oxygen (O).",
      acceptedAnswers: ["Mg", "Magnesium", "24", "MgO"],
      displayAnswer: "a) R là Magnesium (Mg, M = 24)  |  b) Mg → Mg²⁺ + 2e; O + 2e → O²⁻; Mg²⁺ + O²⁻ → MgO",
      placeholder: "Nhập tên/ký hiệu nguyên tố R hoặc bấm 'Xem đáp án'...",
      explanation: "a) R thuộc nhóm IIA -> oxide cao nhất có dạng RO.\nTa có: %m_R = M_R / (M_R + 16) = 60 / 100 = 0,6 -> 0,4 × M_R = 9,6 -> M_R = 24 -> R là Magnesium (Mg).\n\nb) Quá trình hình thành liên kết ion trong MgO:\n• Mg (Z=12: 2,8,2) → Mg²⁺ (2,8) + 2e\n• O (Z=8: 2,6) + 2e → O²⁻ (2,8)\n• Mg²⁺ + O²⁻ → MgO."
    },
    {
      id: "hoa-p4-6",
      testGroup: "hoa-p4",
      part: "IV. Tự luận – 8 câu",
      partShort: "Tự luận (Phần IV)",
      type: "short",
      numberLabel: "Câu 6",
      question: "Cho các giá trị năng lượng liên kết (kJ/mol) của các hydrogen halide (HX) như sau: 295; 427; 565; 363. Hãy xác định giá trị năng lượng liên kết ở trên đúng cho từng hợp chất HF; HCl; HBr; HI. Giải thích?\n(Biết: F; Cl; Br; I thuộc cùng nhóm VIIA theo thứ tự từ chu kì 2 đến chu kì 5)",
      acceptedAnswers: ["565; 427; 363; 295", "HF 565 HCl 427 HBr 363 HI 295"],
      displayAnswer: "HF: 565 kJ/mol • HCl: 427 kJ/mol • HBr: 363 kJ/mol • HI: 295 kJ/mol",
      placeholder: "Nhập thứ tự năng lượng hoặc bấm 'Xem đáp án'...",
      explanation: "Từ F đến Cl, Br, I (cùng nhóm VIIA từ chu kì 2 đến chu kì 5), số lớp electron tăng nên bán kính nguyên tử halogen tăng dần -> độ dài liên kết H–X tăng dần -> độ bền liên kết và năng lượng liên kết giảm dần.\nDo đó: E_b(HF) = 565 kJ/mol > E_b(HCl) = 427 kJ/mol > E_b(HBr) = 363 kJ/mol > E_b(HI) = 295 kJ/mol."
    },
    {
      id: "hoa-p4-7",
      testGroup: "hoa-p4",
      part: "IV. Tự luận – 8 câu",
      partShort: "Tự luận (Phần IV)",
      type: "short",
      numberLabel: "Câu 7",
      table: {
        headers: ["Chu kì", "Nhóm IA", "Nhóm VIA"],
        rows: [
          ["Chu kì 3", "Na", "S"],
          ["Chu kì 4", "K", ""]
        ]
      },
      question: "Cho vị trí các nguyên tố trong bảng tuần hoàn như bảng trên.\na) Viết cấu hình electron đầy đủ của 2 nguyên tử Na, S.\nb) Viết công thức hydroxide tương ứng với oxide cao nhất của Na, S và nêu tính chất của chúng (tính acid/base).\nc) Giải thích sự hình thành hợp chất ion giữa K và S.",
      acceptedAnswers: ["K2S", "NaOH và H2SO4", "NaOH, H2SO4"],
      displayAnswer: "a) Na: 1s²2s²2p⁶3s¹; S: 1s²2s²2p⁶3s²3p⁴ | b) NaOH (base mạnh), H₂SO₄ (acid mạnh) | c) 2K → 2K⁺ + 2e; S + 2e → S²⁻ → K₂S",
      placeholder: "Nhập hoặc bấm 'Xem đáp án' để xem đủ 3 ý a, b, c...",
      explanation: "a) Cấu hình electron đầy đủ:\n• ₁₁Na (CK3, IA): 1s² 2s² 2p⁶ 3s¹\n• ₁₆S (CK3, VIA): 1s² 2s² 2p⁶ 3s² 3p⁴\n\nb) Hydroxide ứng với oxide cao nhất:\n• Của Na (Na₂O): NaOH — có tính base mạnh.\n• Của S (SO₃): H₂SO₄ — có tính acid mạnh.\n\nc) Sự hình thành hợp chất ion giữa K (nhóm IA, 1e ngoài) và S (nhóm VIA, 6e ngoài):\nMỗi nguyên tử K nhường 1 electron tạo K⁺; mỗi nguyên tử S nhận 2 electron từ 2 nguyên tử K tạo S²⁻:\n• 2K → 2K⁺ + 2e\n• S + 2e → S²⁻\nCác ion trái dấu K⁺ và S²⁻ hút nhau bằng lực hút tĩnh điện tạo thành hợp chất ion K₂S."
    },
    {
      id: "hoa-p4-8",
      testGroup: "hoa-p4",
      part: "IV. Tự luận – 8 câu",
      partShort: "Tự luận (Phần IV)",
      type: "short",
      numberLabel: "Câu 8",
      question: "Nguyên tử của nguyên tố R có cấu hình electron lớp ngoài cùng là 3s²3p⁵.\na) Viết công thức oxide cao nhất của R.\nb) Thành phần % khối lượng của R trong oxide cao nhất là 38,8%. Tìm nguyên tử khối của R.",
      acceptedAnswers: ["35,5", "35.5", "R2O7", "Cl"],
      displayAnswer: "a) Oxide cao nhất: R₂O₇ (Cl₂O₇)  |  b) M_R ≈ 35,5 (Chlorine, Cl)",
      placeholder: "Nhập M_R (VD: 35,5) hoặc bấm 'Xem đáp án'...",
      explanation: "a) Lớp ngoài cùng 3s²3p⁵ có 7 electron -> R thuộc nhóm VIIA -> công thức oxide cao nhất là R₂O₇.\nb) Ta có: %m_R = (2 × M_R) / (2 × M_R + 7 × 16) = 0,388\n-> 2 × M_R = 0,388 × (2 × M_R + 112)\n-> 1,224 × M_R = 43,456 -> M_R ≈ 35,5 (Chlorine, Cl)."
    }
  ]
};
