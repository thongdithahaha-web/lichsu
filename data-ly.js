window.SUBJECT_DATA = window.SUBJECT_DATA || {};

(function () {
  const SVG_CAU_44 = `
    <div class="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 overflow-x-auto">
      <svg viewBox="0 0 640 165" class="w-full max-w-[600px] mx-auto block text-slate-900" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1d4ed8"/>
          </marker>
          <marker id="arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
          </marker>
        </defs>

        <!-- Hình A (sai: F2 ngược hướng từ ngọn F) -->
        <g transform="translate(12, 10)">
          <rect x="0" y="0" width="142" height="145" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="71" y="132" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Hình A</text>
          <line x1="28" y1="100" x2="72" y2="30" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arr-b)"/>
          <line x1="120" y1="30" x2="76" y2="30" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arr-b)"/>
          <line x1="28" y1="100" x2="118" y2="32" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-r)"/>
          <text x="34" y="62" font-size="11" font-weight="700" fill="#1d4ed8">F₁</text>
          <text x="95" y="23" font-size="11" font-weight="700" fill="#1d4ed8">F₂</text>
          <text x="86" y="76" font-size="12" font-weight="800" fill="#dc2626">F</text>
        </g>

        <!-- Hình B (sai: F không theo quy tắc cộng) -->
        <g transform="translate(168, 10)">
          <rect x="0" y="0" width="142" height="145" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="71" y="132" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Hình B</text>
          <line x1="25" y1="98" x2="115" y2="34" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arr-b)"/>
          <line x1="115" y1="98" x2="115" y2="38" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arr-b)"/>
          <line x1="25" y1="98" x2="111" y2="98" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-r)"/>
          <text x="55" y="58" font-size="11" font-weight="700" fill="#1d4ed8">F₁</text>
          <text x="120" y="72" font-size="11" font-weight="700" fill="#1d4ed8">F₂</text>
          <text x="68" y="114" font-size="12" font-weight="800" fill="#dc2626">F</text>
        </g>

        <!-- Hình C (ĐÚNG: quy tắc hình bình hành chung gốc) -->
        <g transform="translate(324, 10)">
          <rect x="0" y="0" width="142" height="145" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="71" y="132" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Hình C</text>
          <line x1="30" y1="30" x2="116" y2="30" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>
          <line x1="116" y1="100" x2="116" y2="30" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>
          <line x1="30" y1="100" x2="30" y2="32" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arr-b)"/>
          <line x1="30" y1="100" x2="114" y2="100" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arr-b)"/>
          <line x1="30" y1="100" x2="114" y2="32" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arr-r)"/>
          <text x="14" y="68" font-size="11" font-weight="700" fill="#1d4ed8">F₁</text>
          <text x="70" y="115" font-size="11" font-weight="700" fill="#1d4ed8">F₂</text>
          <text x="78" y="58" font-size="12" font-weight="800" fill="#dc2626">F</text>
        </g>

        <!-- Hình D (sai: F cùng gốc nhưng hướng lệch sai quy tắc) -->
        <g transform="translate(480, 10)">
          <rect x="0" y="0" width="142" height="145" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
          <text x="71" y="132" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">Hình D</text>
          <line x1="24" y1="42" x2="118" y2="42" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arr-b)"/>
          <line x1="118" y1="42" x2="72" y2="96" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#arr-b)"/>
          <line x1="24" y1="42" x2="114" y2="96" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-r)"/>
          <text x="68" y="34" font-size="11" font-weight="700" fill="#1d4ed8">F₁</text>
          <text x="103" y="75" font-size="11" font-weight="700" fill="#1d4ed8">F₂</text>
          <text x="58" y="88" font-size="12" font-weight="800" fill="#dc2626">F</text>
        </g>
      </svg>
    </div>
  `;

  const SVG_HINH_1 = `
    <div class="rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto">
      <svg viewBox="0 0 380 210" class="w-full max-w-[360px] mx-auto block text-slate-900" xmlns="http://www.w3.org/2000/svg">
        <!-- Grid (x: t=0..7 -> 55..335 step 40; y: d=0..-10 -> 35..175 step 14) -->
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="95" y1="35" x2="95" y2="175"/><line x1="135" y1="35" x2="135" y2="175"/>
          <line x1="175" y1="35" x2="175" y2="175"/><line x1="215" y1="35" x2="215" y2="175"/>
          <line x1="255" y1="35" x2="255" y2="175"/><line x1="295" y1="35" x2="295" y2="175"/>
          <line x1="55" y1="77" x2="335" y2="77"/><line x1="55" y1="119" x2="335" y2="119"/>
          <line x1="55" y1="161" x2="335" y2="161"/>
        </g>
        <!-- Axes -->
        <line x1="55" y1="35" x2="345" y2="35" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="348,35 340,31 340,39" fill="#0f172a"/>
        <line x1="55" y1="22" x2="55" y2="180" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="55,18 51,26 59,26" fill="#0f172a"/>
        <!-- Labels -->
        <text x="348" y="29" font-size="11" font-weight="700" fill="#0f172a">t (s)</text>
        <text x="12" y="25" font-size="11" font-weight="700" fill="#0f172a">d (m)</text>
        <text x="45" y="33" font-size="10" font-weight="600" fill="#334155">0</text>
        <text x="132" y="27" font-size="10" font-weight="600" fill="#334155">2</text>
        <text x="212" y="27" font-size="10" font-weight="600" fill="#334155">4</text>
        <text x="292" y="27" font-size="10" font-weight="600" fill="#334155">6</text>
        <text x="34" y="81" font-size="10" font-weight="600" fill="#334155">-3</text>
        <text x="34" y="123" font-size="10" font-weight="600" fill="#334155">-6</text>
        <text x="34" y="165" font-size="10" font-weight="600" fill="#334155">-9</text>
        <!-- Dashed guides -->
        <g stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3">
          <line x1="135" y1="35" x2="135" y2="77"/><line x1="55" y1="77" x2="135" y2="77"/>
          <line x1="215" y1="35" x2="215" y2="119"/><line x1="55" y1="119" x2="215" y2="119"/>
          <line x1="295" y1="35" x2="295" y2="161"/><line x1="55" y1="161" x2="295" y2="161"/>
        </g>
        <!-- Line (0,0) -> (6,-9) -->
        <line x1="55" y1="35" x2="295" y2="161" stroke="#2563eb" stroke-width="2.6"/>
        <circle cx="55" cy="35" r="3.5" fill="#1d4ed8"/>
        <circle cx="135" cy="77" r="3.5" fill="#1d4ed8"/>
        <circle cx="215" cy="119" r="3.5" fill="#1d4ed8"/>
        <circle cx="295" cy="161" r="3.5" fill="#1d4ed8"/>
        <text x="190" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Hình 1: Đồ thị độ dịch chuyển – thời gian d(t)</text>
      </svg>
    </div>
  `;

  const SVG_HINH_2 = `
    <div class="rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto">
      <svg viewBox="0 0 380 215" class="w-full max-w-[360px] mx-auto block text-slate-900" xmlns="http://www.w3.org/2000/svg">
        <!-- x: t=0..10 -> 50..330 (28px/s); y: d=0..12 -> 170..26 (12px/m) -->
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="106" y1="26" x2="106" y2="170"/><line x1="162" y1="26" x2="162" y2="170"/>
          <line x1="218" y1="26" x2="218" y2="170"/><line x1="274" y1="26" x2="274" y2="170"/>
          <line x1="330" y1="26" x2="330" y2="170"/>
          <line x1="50" y1="122" x2="338" y2="122"/><line x1="50" y1="50" x2="338" y2="50"/>
        </g>
        <!-- Axes -->
        <line x1="50" y1="170" x2="352" y2="170" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="355,170 347,166 347,174" fill="#0f172a"/>
        <line x1="50" y1="170" x2="50" y2="20" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="50,16 46,24 54,24" fill="#0f172a"/>
        <text x="342" y="186" font-size="11" font-weight="700" fill="#0f172a">t (s)</text>
        <text x="12" y="25" font-size="11" font-weight="700" fill="#0f172a">d (m)</text>
        <!-- Ticks -->
        <text x="41" y="183" font-size="10" font-weight="600" fill="#334155">0</text>
        <text x="159" y="183" font-size="10" font-weight="600" fill="#334155">4</text>
        <text x="215" y="183" font-size="10" font-weight="600" fill="#334155">6</text>
        <text x="323" y="183" font-size="10" font-weight="600" fill="#334155">10</text>
        <text x="34" y="126" font-size="10" font-weight="600" fill="#334155">4</text>
        <text x="29" y="54" font-size="10" font-weight="600" fill="#334155">10</text>
        <!-- Dashed -->
        <g stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3">
          <line x1="162" y1="50" x2="162" y2="170"/><line x1="218" y1="50" x2="218" y2="170"/>
          <line x1="330" y1="122" x2="330" y2="170"/>
          <line x1="50" y1="50" x2="162" y2="50"/><line x1="50" y1="122" x2="330" y2="122"/>
        </g>
        <!-- Polyline: (0,0)->(4,10)->(6,10)->(10,4) -->
        <polyline points="50,170 162,50 218,50 330,122" fill="none" stroke="#2563eb" stroke-width="2.6"/>
        <circle cx="50" cy="170" r="3.5" fill="#1d4ed8"/>
        <circle cx="162" cy="50" r="3.5" fill="#1d4ed8"/>
        <circle cx="218" cy="50" r="3.5" fill="#1d4ed8"/>
        <circle cx="330" cy="122" r="3.5" fill="#1d4ed8"/>
        <text x="190" y="203" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Hình 2: Đồ thị d(t) qua (0;0) → (4;10) → (6;10) → (10;4)</text>
      </svg>
    </div>
  `;

  const SVG_HINH_3 = `
    <div class="rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto">
      <svg viewBox="0 0 380 215" class="w-full max-w-[360px] mx-auto block text-slate-900" xmlns="http://www.w3.org/2000/svg">
        <!-- x: t=0..9 -> 50..320 (30px/s); y: d=0..7 -> 170..30 (20px/m) -->
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="140" y1="30" x2="140" y2="170"/><line x1="230" y1="30" x2="230" y2="170"/>
          <line x1="320" y1="30" x2="320" y2="170"/>
          <line x1="50" y1="110" x2="335" y2="110"/><line x1="50" y1="50" x2="335" y2="50"/>
        </g>
        <!-- Axes -->
        <line x1="50" y1="170" x2="352" y2="170" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="355,170 347,166 347,174" fill="#0f172a"/>
        <line x1="50" y1="170" x2="50" y2="20" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="50,16 46,24 54,24" fill="#0f172a"/>
        <text x="342" y="186" font-size="11" font-weight="700" fill="#0f172a">t (s)</text>
        <text x="12" y="25" font-size="11" font-weight="700" fill="#0f172a">d (m)</text>
        <!-- Ticks -->
        <text x="41" y="183" font-size="10" font-weight="600" fill="#334155">0</text>
        <text x="137" y="183" font-size="10" font-weight="600" fill="#334155">3</text>
        <text x="227" y="183" font-size="10" font-weight="600" fill="#334155">6</text>
        <text x="317" y="183" font-size="10" font-weight="600" fill="#334155">9</text>
        <text x="35" y="114" font-size="10" font-weight="600" fill="#334155">3</text>
        <text x="35" y="54" font-size="10" font-weight="600" fill="#334155">6</text>
        <!-- Dashed -->
        <g stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3">
          <line x1="140" y1="50" x2="140" y2="170"/><line x1="230" y1="50" x2="230" y2="170"/>
          <line x1="320" y1="110" x2="320" y2="170"/>
          <line x1="50" y1="50" x2="140" y2="50"/><line x1="50" y1="110" x2="320" y2="110"/>
        </g>
        <!-- Polyline: (0,0)->(3,6)->(6,6)->(9,3) -->
        <polyline points="50,170 140,50 230,50 320,110" fill="none" stroke="#2563eb" stroke-width="2.6"/>
        <circle cx="50" cy="170" r="3.5" fill="#1d4ed8"/>
        <circle cx="140" cy="50" r="3.5" fill="#1d4ed8"/>
        <circle cx="230" cy="50" r="3.5" fill="#1d4ed8"/>
        <circle cx="320" cy="110" r="3.5" fill="#1d4ed8"/>
        <text x="190" y="203" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Hình 3: Đồ thị d(t) qua (0;0) → (3;6) → (6;6) → (9;3)</text>
      </svg>
    </div>
  `;

  const SVG_HINH_4 = `
    <div class="rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto">
      <svg viewBox="0 0 380 215" class="w-full max-w-[360px] mx-auto block text-slate-900" xmlns="http://www.w3.org/2000/svg">
        <!-- x: t=0..6 -> 55..325 (45px/s); y: v=0..5 -> 170..30 (28px per m/s) -->
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="145" y1="30" x2="145" y2="170"/><line x1="235" y1="30" x2="235" y2="170"/>
          <line x1="325" y1="30" x2="325" y2="170"/>
          <line x1="55" y1="142" x2="335" y2="142"/><line x1="55" y1="114" x2="335" y2="114"/>
          <line x1="55" y1="86" x2="335" y2="86"/><line x1="55" y1="58" x2="335" y2="58"/>
        </g>
        <!-- Shaded area under curve -->
        <polygon points="55,170 55,86 145,58 325,58 325,170" fill="#dbeafe" fill-opacity="0.65"/>
        <!-- Axes -->
        <line x1="55" y1="170" x2="352" y2="170" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="355,170 347,166 347,174" fill="#0f172a"/>
        <line x1="55" y1="170" x2="55" y2="20" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="55,16 51,24 59,24" fill="#0f172a"/>
        <text x="342" y="186" font-size="11" font-weight="700" fill="#0f172a">t (s)</text>
        <text x="6" y="25" font-size="11" font-weight="700" fill="#0f172a">v (m/s)</text>
        <!-- Ticks -->
        <text x="46" y="183" font-size="10" font-weight="600" fill="#334155">0</text>
        <text x="142" y="183" font-size="10" font-weight="600" fill="#334155">2</text>
        <text x="232" y="183" font-size="10" font-weight="600" fill="#334155">4</text>
        <text x="322" y="183" font-size="10" font-weight="600" fill="#334155">6</text>
        <text x="40" y="90" font-size="10" font-weight="600" fill="#334155">3</text>
        <text x="40" y="62" font-size="10" font-weight="600" fill="#334155">4</text>
        <!-- Dashed -->
        <g stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3">
          <line x1="145" y1="58" x2="145" y2="170"/>
          <line x1="325" y1="58" x2="325" y2="170"/>
          <line x1="55" y1="58" x2="145" y2="58"/>
        </g>
        <!-- Polyline: (0,3)->(2,4)->(6,4) -->
        <polyline points="55,86 145,58 325,58" fill="none" stroke="#2563eb" stroke-width="2.6"/>
        <circle cx="55" cy="86" r="3.5" fill="#1d4ed8"/>
        <circle cx="145" cy="58" r="3.5" fill="#1d4ed8"/>
        <circle cx="325" cy="58" r="3.5" fill="#1d4ed8"/>
        <text x="190" y="203" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Hình 4: Đồ thị vận tốc – thời gian v(t)</text>
      </svg>
    </div>
  `;

  const SVG_HINH_5 = `
    <div class="rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto">
      <svg viewBox="0 0 320 225" class="w-full max-w-[300px] mx-auto block text-slate-900" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#dc2626"/>
          </marker>
        </defs>
        <!-- Grid 1 unit = 32px, origin O=(68, 172) -->
        <g stroke="#cbd5e1" stroke-width="1">
          <line x1="100" y1="28" x2="100" y2="172"/><line x1="132" y1="28" x2="132" y2="172"/>
          <line x1="164" y1="28" x2="164" y2="172"/><line x1="196" y1="28" x2="196" y2="172"/>
          <line x1="228" y1="28" x2="228" y2="172"/>
          <line x1="68" y1="140" x2="248" y2="140"/><line x1="68" y1="108" x2="248" y2="108"/>
          <line x1="68" y1="76" x2="248" y2="76"/><line x1="68" y1="44" x2="248" y2="44"/>
        </g>
        <!-- Axes -->
        <line x1="68" y1="172" x2="262" y2="172" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="266,172 258,168 258,176" fill="#0f172a"/>
        <line x1="68" y1="172" x2="68" y2="20" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="68,16 64,24 72,24" fill="#0f172a"/>
        <text x="260" y="190" font-size="11" font-weight="700" fill="#0f172a">Fx (N)</text>
        <text x="20" y="25" font-size="11" font-weight="700" fill="#0f172a">Fy (N)</text>
        <!-- Ticks -->
        <text x="56" y="185" font-size="10" font-weight="600" fill="#334155">0</text>
        <text x="97" y="185" font-size="10" font-weight="600" fill="#334155">1</text>
        <text x="129" y="185" font-size="10" font-weight="600" fill="#334155">2</text>
        <text x="161" y="185" font-size="10" font-weight="600" fill="#334155">3</text>
        <text x="193" y="185" font-size="10" font-weight="600" fill="#334155">4</text>
        <text x="54" y="144" font-size="10" font-weight="600" fill="#334155">1</text>
        <text x="54" y="112" font-size="10" font-weight="600" fill="#334155">2</text>
        <text x="54" y="80" font-size="10" font-weight="600" fill="#334155">3</text>
        <text x="54" y="48" font-size="10" font-weight="600" fill="#334155">4</text>
        <!-- Vectors F1=(3,0), F2=(0,4) -->
        <line x1="68" y1="172" x2="162" y2="172" stroke="#dc2626" stroke-width="3" marker-end="url(#arr-f)"/>
        <line x1="68" y1="172" x2="68" y2="46" stroke="#dc2626" stroke-width="3" marker-end="url(#arr-f)"/>
        <text x="112" y="164" font-size="12" font-weight="800" fill="#dc2626">F₁ (3 N)</text>
        <text x="76" y="96" font-size="12" font-weight="800" fill="#dc2626">F₂ (4 N)</text>
        <text x="160" y="213" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Hình 5: Hai lực vuông góc F₁ = 3 N, F₂ = 4 N</text>
      </svg>
    </div>
  `;

  const SVG_CAU_36 = `
    <div class="rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto">
      <svg viewBox="0 0 360 215" class="w-full max-w-[340px] mx-auto block text-slate-900" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="125" y1="26" x2="125" y2="170"/><line x1="200" y1="26" x2="200" y2="170"/>
          <line x1="275" y1="26" x2="275" y2="170"/>
          <line x1="55" y1="138" x2="310" y2="138"/><line x1="55" y1="106" x2="310" y2="106"/>
          <line x1="55" y1="74" x2="310" y2="74"/><line x1="55" y1="42" x2="310" y2="42"/>
        </g>
        <line x1="55" y1="170" x2="325" y2="170" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="329,170 321,166 321,174" fill="#0f172a"/>
        <line x1="55" y1="170" x2="55" y2="20" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="55,16 51,24 59,24" fill="#0f172a"/>
        <text x="320" y="186" font-size="11" font-weight="700" fill="#0f172a">t (s)</text>
        <text x="16" y="25" font-size="11" font-weight="700" fill="#0f172a">v (m/s)</text>
        <text x="45" y="184" font-size="10" font-weight="600" fill="#334155">0</text>
        <text x="122" y="184" font-size="10" font-weight="600" fill="#334155">1</text>
        <text x="197" y="184" font-size="10" font-weight="600" fill="#334155">2</text>
        <text x="272" y="184" font-size="10" font-weight="600" fill="#334155">3</text>
        <text x="40" y="142" font-size="10" font-weight="600" fill="#334155">2</text>
        <text x="40" y="110" font-size="10" font-weight="600" fill="#334155">4</text>
        <text x="40" y="78" font-size="10" font-weight="600" fill="#334155">6</text>
        <text x="40" y="46" font-size="10" font-weight="600" fill="#334155">8</text>
        <g stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3">
          <line x1="125" y1="106" x2="125" y2="170"/><line x1="55" y1="106" x2="125" y2="106"/>
          <line x1="200" y1="74" x2="200" y2="170"/><line x1="55" y1="74" x2="200" y2="74"/>
          <line x1="275" y1="42" x2="275" y2="170"/><line x1="55" y1="42" x2="275" y2="42"/>
        </g>
        <line x1="55" y1="138" x2="275" y2="42" stroke="#2563eb" stroke-width="2.6"/>
        <circle cx="55" cy="138" r="3.5" fill="#1d4ed8"/><circle cx="125" cy="106" r="3.5" fill="#1d4ed8"/>
        <circle cx="200" cy="74" r="3.5" fill="#1d4ed8"/><circle cx="275" cy="42" r="3.5" fill="#1d4ed8"/>
        <text x="180" y="203" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Đồ thị v–t trong 3 s đầu (a = 2 m/s²)</text>
      </svg>
    </div>
  `;

  const SVG_CAU_37 = `
    <div class="rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto">
      <svg viewBox="0 0 380 215" class="w-full max-w-[360px] mx-auto block text-slate-900" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#e2e8f0" stroke-width="1">
          <line x1="94" y1="28" x2="94" y2="170"/><line x1="138" y1="28" x2="138" y2="170"/>
          <line x1="182" y1="28" x2="182" y2="170"/><line x1="226" y1="28" x2="226" y2="170"/>
          <line x1="270" y1="28" x2="270" y2="170"/><line x1="314" y1="28" x2="314" y2="170"/>
          <line x1="50" y1="147" x2="328" y2="147"/><line x1="50" y1="124" x2="328" y2="124"/>
          <line x1="50" y1="101" x2="328" y2="101"/><line x1="50" y1="78" x2="328" y2="78"/>
          <line x1="50" y1="55" x2="328" y2="55"/><line x1="50" y1="32" x2="328" y2="32"/>
        </g>
        <line x1="50" y1="170" x2="348" y2="170" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="352,170 344,166 344,174" fill="#0f172a"/>
        <line x1="50" y1="170" x2="50" y2="18" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="50,14 46,22 54,22" fill="#0f172a"/>
        <text x="342" y="186" font-size="11" font-weight="700" fill="#0f172a">t (s)</text>
        <text x="58" y="23" font-size="11" font-weight="700" fill="#0f172a">v (m/s)</text>
        <text x="41" y="183" font-size="10" fill="#334155">0</text>
        <text x="90" y="183" font-size="10" fill="#334155">10</text>
        <text x="134" y="183" font-size="10" fill="#334155">20</text>
        <text x="178" y="183" font-size="10" fill="#334155">30</text>
        <text x="222" y="183" font-size="10" fill="#334155">40</text>
        <text x="266" y="183" font-size="10" fill="#334155">50</text>
        <text x="310" y="183" font-size="10" fill="#334155">60</text>
        <text x="34" y="151" font-size="10" fill="#334155">2</text>
        <text x="34" y="128" font-size="10" fill="#334155">4</text>
        <text x="34" y="105" font-size="10" fill="#334155">6</text>
        <text x="34" y="82" font-size="10" fill="#334155">8</text>
        <text x="29" y="59" font-size="10" fill="#334155">10</text>
        <text x="29" y="36" font-size="10" fill="#334155">12</text>
        <g stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3">
          <line x1="94" y1="55" x2="94" y2="170"/>
          <line x1="182" y1="55" x2="182" y2="170"/>
        </g>
        <polyline points="50,170 94,55 182,55 270,170" fill="none" stroke="#2563eb" stroke-width="2.6"/>
        <circle cx="50" cy="170" r="3.5" fill="#1d4ed8"/><circle cx="94" cy="55" r="3.5" fill="#1d4ed8"/>
        <circle cx="182" cy="55" r="3.5" fill="#1d4ed8"/><circle cx="270" cy="170" r="3.5" fill="#1d4ed8"/>
        <text x="190" y="203" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Hình Câu 37: Đồ thị vận tốc – thời gian v(t)</text>
      </svg>
    </div>
  `;

  const SVG_CAU_59 = `
    <div class="rounded-2xl border border-slate-200 bg-white p-3 flex justify-center">
      <svg viewBox="0 0 240 155" class="w-56 h-auto block text-slate-900" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="10" width="216" height="135" rx="10" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1.5"/>
        <path d="M90,34 Q96,90 124,145 L136,145 Q106,90 100,34 Z" fill="#475569"/>
        <path d="M138,34 Q146,90 176,145 L188,145 Q156,90 148,34 Z" fill="#475569"/>
        <rect x="74" y="16" width="90" height="22" rx="6" fill="#0f172a"/>
        <rect x="88" y="13" width="62" height="5" rx="2" fill="#334155"/>
        <text x="120" y="140" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Vết trượt dài 50 m khi hãm phanh</text>
      </svg>
    </div>
  `;

  const SVG_CAU_70 = `
    <div class="rounded-2xl border border-slate-200 bg-white p-3 overflow-x-auto">
      <svg viewBox="0 0 380 148" class="w-full max-w-[360px] mx-auto block text-slate-900" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-car" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0f172a"/>
          </marker>
        </defs>
        <line x1="25" y1="88" x2="355" y2="88" stroke="#64748b" stroke-width="2"/>
        <!-- Car silhouette pointing left -->
        <path d="M92,72 L106,52 L145,28 L232,28 L268,52 L288,58 L288,76 L92,76 Z" fill="#94a3b8" stroke="#334155" stroke-width="1.8"/>
        <polygon points="116,52 148,33 185,33 185,52" fill="#e2e8f0"/>
        <polygon points="193,33 228,33 256,52 193,52" fill="#e2e8f0"/>
        <circle cx="132" cy="76" r="13" fill="#0f172a"/><circle cx="132" cy="76" r="6" fill="#cbd5e1"/>
        <circle cx="250" cy="76" r="13" fill="#0f172a"/><circle cx="250" cy="76" r="6" fill="#cbd5e1"/>
        <!-- Two opposite action-reaction vectors -->
        <line x1="230" y1="88" x2="180" y2="88" stroke="#0f172a" stroke-width="2.4" marker-end="url(#arr-car)"/>
        <line x1="238" y1="88" x2="294" y2="88" stroke="#0f172a" stroke-width="2.4" marker-end="url(#arr-car)"/>
        <text x="200" y="103" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">F⃗</text>
        <text x="268" y="103" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">F⃗</text>
        <text x="122" y="118" text-anchor="middle" font-size="9.5" font-style="italic" fill="#1d4ed8">Lực do mặt đường đẩy</text>
        <text x="122" y="131" text-anchor="middle" font-size="9.5" font-style="italic" fill="#1d4ed8">ô tô về phía trước</text>
        <text x="275" y="118" text-anchor="middle" font-size="9.5" font-style="italic" fill="#dc2626">Lực do ô tô tác dụng</text>
        <text x="275" y="131" text-anchor="middle" font-size="9.5" font-style="italic" fill="#dc2626">lên mặt đường về phía sau</text>
      </svg>
    </div>
  `;

  window.SUBJECT_DATA.ly = {
    id: "ly",
    name: "Vật Lí 10",
    shortName: "Vật Lí",
    badge: "VL10",
    title: "ÔN TẬP VẬT LÍ 10 CUỐI KÌ I (2026 - 2027)",
    subtitle: "Đầy đủ 50 câu Trắc nghiệm nhiều lựa chọn, 6 câu Đúng/Sai và 21 câu Trả lời ngắn / Tự luận (đủ 77/77 câu kèm bảng số liệu & đồ thị SVG) theo đề cương.",
    questions: [
      // ==================== PHẦN I: TRẮC NGHIỆM NHIỀU LỰA CHỌN (50 CÂU) ====================
      {
        id: "vl-q1",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 1",
        question: "Thiết bị nào minh họa ứng dụng của vật lí trong chẩn đoán hình ảnh?",
        options: [
          { key: "A", text: "Máy in hóa đơn." },
          { key: "B", text: "Máy trộn bê tông." },
          { key: "C", text: "Máy siêu âm." },
          { key: "D", text: "Máy đóng gói." }
        ],
        correctKey: "C",
        explanation: "Máy siêu âm ứng dụng sóng âm tần số cao (siêu âm) trong chẩn đoán hình ảnh y khoa."
      },
      {
        id: "vl-q2",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 2",
        question: "Trong kiểm tra chạy 100 m, dụng cụ nào dùng để đo thời gian về đích?",
        options: [
          { key: "A", text: "Nhiệt kế." },
          { key: "B", text: "Đồng hồ bấm giây." },
          { key: "C", text: "Cân điện tử." },
          { key: "D", text: "La bàn." }
        ],
        correctKey: "B",
        explanation: "Đồng hồ bấm giây chuyên dùng để đo khoảng thời gian trong các bài kiểm tra chạy."
      },
      {
        id: "vl-q3",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 3",
        question: "Ứng dụng nào sau đây dùng kiến thức về sự truyền ánh sáng để giúp người bị cận nhìn xa rõ hơn?",
        options: [
          { key: "A", text: "Dùng nhiệt kế." },
          { key: "B", text: "Dùng lực kế." },
          { key: "C", text: "Đeo kính cận." },
          { key: "D", text: "Đeo nút tai." }
        ],
        correctKey: "C",
        explanation: "Kính cận (thấu kính phân kì) ứng dụng quang học giúp ảnh vật ở xa hiện rõ trên võng mạc."
      },
      {
        id: "vl-q4",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 4",
        question: "Trước khi sử dụng thiết bị thí nghiệm lần đầu, học sinh cần làm gì?",
        options: [
          { key: "A", text: "Bật thiết bị ở mức lớn nhất." },
          { key: "B", text: "Đọc hướng dẫn và hỏi giáo viên nếu chưa rõ." },
          { key: "C", text: "Tháo vỏ thiết bị để kiểm tra." },
          { key: "D", text: "Cắm điện rồi mới tìm hiểu chức năng." }
        ],
        correctKey: "B",
        explanation: "Quy tắc an toàn phòng thực hành: đọc kĩ hướng dẫn và hỏi giáo viên trước khi vận hành thiết bị."
      },
      {
        id: "vl-q5",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 5",
        question: "Kí hiệu tia chớp trong tam giác trên thiết bị điện cảnh báo nguy cơ nào?",
        options: [
          { key: "A", text: "Bỏng do bề mặt nóng." },
          { key: "B", text: "Vỡ thủy tinh." },
          { key: "C", text: "Trơn trượt." },
          { key: "D", text: "Điện giật." }
        ],
        correctKey: "D",
        explanation: "Biển báo tam giác có hình tia chớp cảnh báo nguy hiểm điện áp cao / điện giật."
      },
      {
        id: "vl-q6",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 6",
        question: "Trước khi tháo dây nối của mạch thực hành, học sinh cần làm gì?",
        options: [
          { key: "A", text: "Ngắt nguồn điện." },
          { key: "B", text: "Tăng điện áp nguồn." },
          { key: "C", text: "Chạm vào đầu dây trần." },
          { key: "D", text: "Chuyển công tắc sang trạng thái đóng." }
        ],
        correctKey: "A",
        explanation: "Luôn ngắt nguồn điện trước khi lắp ráp, điều chỉnh hoặc tháo dây mạch điện."
      },
      {
        id: "vl-q7",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 7",
        question: "Sau khi dùng nguồn điện thực hành, thao tác nào cần thực hiện trước khi rời bàn?",
        options: [
          { key: "A", text: "Ngắt nguồn điện." },
          { key: "B", text: "Tăng điện áp nguồn." },
          { key: "C", text: "Để nguồn hoạt động." },
          { key: "D", text: "Nối tắt hai cực." }
        ],
        correctKey: "A",
        explanation: "Sau khi kết thúc thí nghiệm phải tắt công tắc và ngắt nguồn điện."
      },
      {
        id: "vl-q8",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 8",
        question: "Vật dụng nào bảo vệ mắt khi thực hiện thí nghiệm có nguy cơ bắn mảnh nhỏ?",
        options: [
          { key: "A", text: "Găng tay." },
          { key: "B", text: "Nút tai." },
          { key: "C", text: "Tạp dề." },
          { key: "D", text: "Kính bảo hộ." }
        ],
        correctKey: "D",
        explanation: "Kính bảo hộ giúp che chắn mắt khỏi mảnh vỡ, hóa chất hoặc tia bắn."
      },
      {
        id: "vl-q9",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 9",
        question: "Sai số do kim của dụng cụ chỉ lệch khỏi vạch 0 khi chưa đo thuộc loại nào?",
        options: [
          { key: "A", text: "Sai số hệ thống." },
          { key: "B", text: "Sai số ngẫu nhiên." },
          { key: "C", text: "Sai số tỉ đối." },
          { key: "D", text: "Sai số tuyệt đối trung bình." }
        ],
        correctKey: "A",
        explanation: "Sai số xuất phát từ đặc điểm cấu tạo hoặc sự lệch điểm 0 của dụng cụ đo là sai số hệ thống."
      },
      {
        id: "vl-q10",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 10",
        question: "Cách nào giúp giảm ảnh hưởng của sai số ngẫu nhiên trong phép đo?",
        options: [
          { key: "A", text: "Chọn số đo lớn nhất." },
          { key: "B", text: "Đo lặp lại rồi lấy trung bình." },
          { key: "C", text: "Chỉ đo một lần." },
          { key: "D", text: "Bỏ mọi số đo khác nhau." }
        ],
        correctKey: "B",
        explanation: "Đo lặp lại nhiều lần trong cùng điều kiện rồi tính giá trị trung bình giúp giảm sai số ngẫu nhiên."
      },
      {
        id: "vl-q11",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 11",
        question: "Đọc số chỉ thước theo hướng nào để hạn chế sai số do nhìn lệch?",
        options: [
          { key: "A", text: "Dọc theo thước." },
          { key: "B", text: "Song song với mặt thước." },
          { key: "C", text: "Vuông góc với mặt thước." },
          { key: "D", text: "Chếch 45° với mặt thước." }
        ],
        correctKey: "C",
        explanation: "Đặt mắt nhìn theo phương vuông góc với mặt thước tại vị trí vạch chia để tránh sai số thị sai."
      },
      {
        id: "vl-q12",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 12",
        question: "Quãng đường đi được của vật là gì?",
        options: [
          { key: "A", text: "Độ dài đoạn thẳng nối hai vị trí đầu và cuối." },
          { key: "B", text: "Mũi tên chỉ hướng chuyển động." },
          { key: "C", text: "Khoảng thời gian vật chuyển động." },
          { key: "D", text: "Độ dài đường vật đã đi." }
        ],
        correctKey: "D",
        explanation: "Quãng đường là đại lượng vô hướng không âm, bằng tổng độ dài quỹ đạo mà vật đã đi."
      },
      {
        id: "vl-q13",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 13",
        question: "Độ dịch chuyển là đại lượng nào?",
        options: [
          { key: "A", text: "Đại lượng vectơ." },
          { key: "B", text: "Đại lượng vô hướng luôn dương." },
          { key: "C", text: "Đại lượng vô hướng luôn âm." },
          { key: "D", text: "Đại lượng có đơn vị giây." }
        ],
        correctKey: "A",
        explanation: "Độ dịch chuyển là đại lượng vectơ cho biết cả độ dài và hướng sự thay đổi vị trí của vật."
      },
      {
        id: "vl-q14",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 14",
        question: "Mũi tên biểu diễn độ dịch chuyển của một vật được vẽ thế nào?",
        options: [
          { key: "A", text: "Từ vị trí cuối đến vị trí đầu." },
          { key: "B", text: "Từ vị trí đầu đến vị trí cuối." },
          { key: "C", text: "Dọc theo mọi đoạn của đường đi." },
          { key: "D", text: "Từ gốc tọa độ đến vị trí đầu trong mọi trường hợp." }
        ],
        correctKey: "B",
        explanation: "Vectơ độ dịch chuyển có điểm đầu tại vị trí ban đầu và điểm cuối tại vị trí cuối của vật."
      },
      {
        id: "vl-q15",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 15",
        question: "Đường một học sinh đi từ cổng trường đến lớp có nhiều chỗ rẽ. Đại lượng nào là độ dài của toàn bộ đường đi đó?",
        options: [
          { key: "A", text: "Vận tốc." },
          { key: "B", text: "Thời gian." },
          { key: "C", text: "Tốc độ trung bình." },
          { key: "D", text: "Quãng đường." }
        ],
        correctKey: "D",
        explanation: "Độ dài toàn bộ đường đi dọc theo quỹ đạo có nhiều chỗ rẽ chính là quãng đường."
      },
      {
        id: "vl-q16",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 16",
        question: "Phát biểu nào đúng về độ dịch chuyển của một vật?",
        options: [
          { key: "A", text: "Có hướng từ vị trí đầu đến vị trí cuối." },
          { key: "B", text: "Luôn hướng theo chiều chuyển động lúc đầu." },
          { key: "C", text: "Luôn hướng theo chiều chuyển động lúc cuối." },
          { key: "D", text: "Luôn có độ lớn bằng quãng đường đã đi." }
        ],
        correctKey: "A",
        explanation: "Độ dịch chuyển luôn hướng từ vị trí đầu đến vị trí cuối; chỉ bằng quãng đường khi vật đi thẳng không đổi chiều."
      },
      {
        id: "vl-q17",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 17",
        question: "Công thức nào cho tốc độ trung bình trên cả hành trình?",
        options: [
          { key: "A", text: "Tổng quãng đường chia tổng thời gian." },
          { key: "B", text: "Độ dịch chuyển chia tổng thời gian." },
          { key: "C", text: "Tổng thời gian chia tổng quãng đường." },
          { key: "D", text: "Tổng quãng đường nhân tổng thời gian." }
        ],
        correctKey: "A",
        explanation: "Tốc độ trung bình v_tb = s / t (tổng quãng đường chia tổng thời gian). Độ dịch chuyển chia thời gian là vận tốc trung bình."
      },
      {
        id: "vl-q18",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 18",
        question: "Trong hệ SI, đơn vị của vận tốc là gì?",
        options: [
          { key: "A", text: "m/s²." },
          { key: "B", text: "m/s." },
          { key: "C", text: "s/m." },
          { key: "D", text: "m²/s." }
        ],
        correctKey: "B",
        explanation: "Đơn vị chuẩn SI của vận tốc (và tốc độ) là mét trên giây (m/s)."
      },
      {
        id: "vl-q26",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 26",
        question: "Gia tốc là một đại lượng:",
        options: [
          { key: "A", text: "đại số, đặc trưng cho sự biến thiên nhanh hay chậm của chuyển động." },
          { key: "B", text: "đại số, đặc trưng cho tính không đổi của vận tốc." },
          { key: "C", text: "vectơ, đặc trưng cho sự biến thiên nhanh hay chậm của chuyển động." },
          { key: "D", text: "vectơ, đặc trưng cho sự biến thiên nhanh hay chậm của vận tốc." }
        ],
        correctKey: "D",
        explanation: "Gia tốc là đại lượng vectơ, đặc trưng cho độ nhanh hay chậm của sự biến thiên vận tốc."
      },
      {
        id: "vl-q27",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 27",
        question: "Đơn vị nào sau đây là đơn vị gia tốc?",
        options: [
          { key: "A", text: "m/s²" },
          { key: "B", text: "N/s²" },
          { key: "C", text: "km/h" },
          { key: "D", text: "m/s" }
        ],
        correctKey: "A",
        explanation: "Trong hệ SI, gia tốc a = Δv/Δt có đơn vị là (m/s)/s = m/s²."
      },
      {
        id: "vl-q28",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 28",
        question: "Biểu thức nào sau đây dùng để xác định gia tốc trung bình trong chuyển động thẳng biến đổi?",
        options: [
          { key: "A", text: "a = (v - v₀) / (t + t₀)" },
          { key: "B", text: "a = (v - v₀) / (t - t₀)" },
          { key: "C", text: "a = (v² - v₀²) / (t - t₀)" },
          { key: "D", text: "a = (v_t² - v₀²) / (t + t₀)" }
        ],
        correctKey: "B",
        explanation: "Gia tốc trung bình a = Δv / Δt = (v - v₀) / (t - t₀)."
      },
      {
        id: "vl-q29",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 29",
        question: "Gia tốc trung bình trong chuyển động thẳng bằng đại lượng nào?",
        options: [
          { key: "A", text: "Độ biến thiên vận tốc chia cho khoảng thời gian tương ứng." },
          { key: "B", text: "Độ dịch chuyển chia cho khoảng thời gian tương ứng." },
          { key: "C", text: "Tổng quãng đường chia cho khoảng thời gian tương ứng." },
          { key: "D", text: "Vận tốc cuối nhân với khoảng thời gian tương ứng." }
        ],
        correctKey: "A",
        explanation: "a = Δv / Δt là độ biến thiên vận tốc chia cho khoảng thời gian biến thiên đó."
      },
      {
        id: "vl-q30",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 30",
        question: "Gia tốc cho biết điều gì về vận tốc của vật?",
        options: [
          { key: "A", text: "Vận tốc ban đầu là bao nhiêu." },
          { key: "B", text: "Vận tốc biến thiên nhanh hay chậm." },
          { key: "C", text: "Vật đi được bao xa." },
          { key: "D", text: "Vật bắt đầu đi vào lúc nào." }
        ],
        correctKey: "B",
        explanation: "Gia tốc đặc trưng cho sự thay đổi (biến thiên) nhanh hay chậm của vận tốc theo thời gian."
      },
      {
        id: "vl-q31",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 31",
        question: "Chuyển động thẳng chậm dần đều có:",
        options: [
          { key: "A", text: "quỹ đạo là đường cong bất kì." },
          { key: "B", text: "vectơ gia tốc ngược chiều với vectơ vận tốc của vật và có độ lớn không đổi." },
          { key: "C", text: "quãng đường đi được của vật không phụ thuộc vào thời gian." },
          { key: "D", text: "vectơ vận tốc vuông góc với quỹ đạo của chuyển động." }
        ],
        correctKey: "B",
        explanation: "Trong chuyển động thẳng chậm dần đều, gia tốc không đổi và luôn ngược chiều với vận tốc (a·v < 0)."
      },
      {
        id: "vl-q32",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 32",
        question: "Một chất điểm chuyển động thẳng chậm dần đều. Lấy chiều dương theo chiều vận tốc đầu, gọi vận tốc đầu và gia tốc đại số lần lượt là v₀ và a. Độ dịch chuyển của vật sau thời gian t được xác định bằng công thức nào?",
        options: [
          { key: "A", text: "d = v₀t - at²" },
          { key: "B", text: "d = v₀t - ½at²" },
          { key: "C", text: "d = v₀t + ½at²" },
          { key: "D", text: "d = v₀t + at²" }
        ],
        correctKey: "C",
        explanation: "Vì a là gia tốc đại số (tự mang dấu âm khi chậm dần đều), công thức tổng quát luôn là d = v₀t + ½at²."
      },
      {
        id: "vl-q33",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 33",
        question: "Công thức liên hệ giữa độ dịch chuyển, vận tốc và gia tốc của chuyển động thẳng nhanh dần đều là:",
        options: [
          { key: "A", text: "v² - v₀² = ad." },
          { key: "B", text: "v² - v₀² = 2ad." },
          { key: "C", text: "v₀² - v² = 2ad." },
          { key: "D", text: "v - v₀ = ad." }
        ],
        correctKey: "B",
        explanation: "Công thức độc lập với thời gian: v² - v₀² = 2ad."
      },
      {
        id: "vl-q34",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 34",
        question: "Với chuyển động thẳng biến đổi đều, công thức tính vận tốc tại thời điểm t là công thức nào?",
        options: [
          { key: "A", text: "v = v₀t + a." },
          { key: "B", text: "v = v₀ + at²." },
          { key: "C", text: "v = v₀ + at." },
          { key: "D", text: "v = v₀ - a/t." }
        ],
        correctKey: "C",
        explanation: "Phương trình vận tốc trong chuyển động thẳng biến đổi đều là v = v₀ + at."
      },
      {
        id: "vl-q41",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 41",
        question: "Ở cùng độ cao, muốn tăng tầm xa khi ném ngang và bỏ qua sức cản không khí thì cần làm gì?",
        options: [
          { key: "A", text: "Giảm khối lượng vật ném." },
          { key: "B", text: "Tăng độ cao điểm ném." },
          { key: "C", text: "Giảm độ cao điểm ném." },
          { key: "D", text: "Tăng vận tốc ném." }
        ],
        correctKey: "D",
        explanation: "Tầm xa L = v₀·√(2h/g). Khi giữ nguyên độ cao h, muốn tăng L cần tăng vận tốc ném ban đầu v₀."
      },
      {
        id: "vl-q44",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 44",
        question: "Hình vẽ nào dưới đây biểu diễn đúng lực tổng hợp F→ của hai lực F₁→ và F₂→?",
        svgHtml: SVG_CAU_44,
        options: [
          { key: "A", text: "Hình A." },
          { key: "B", text: "Hình B." },
          { key: "C", text: "Hình C." },
          { key: "D", text: "Hình D." }
        ],
        correctKey: "C",
        explanation: "Theo quy tắc hình bình hành, hai lực đồng quy F₁→ và F₂→ có chung gốc, hợp lực F→ là đường chéo kẻ từ cùng gốc đó (Hình C)."
      },
      {
        id: "vl-q47",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 47",
        question: "Nếu một vật đang chuyển động mà tất cả các lực tác dụng vào nó bỗng nhiên ngừng tác dụng thì:",
        options: [
          { key: "A", text: "vật lập tức dừng lại." },
          { key: "B", text: "vật chuyển động chậm dần rồi dừng lại." },
          { key: "C", text: "vật chuyển động chậm dần trong một thời gian, sau đó sẽ chuyển động thẳng đều." },
          { key: "D", text: "vật chuyển động thẳng đều." }
        ],
        correctKey: "D",
        explanation: "Theo định luật I Newton, vật đang chuyển động mà không chịu tác dụng của lực nào sẽ tiếp tục chuyển động thẳng đều."
      },
      {
        id: "vl-q48",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 48",
        question: "Một vật sẽ đứng yên hoặc chuyển động thẳng đều khi:",
        options: [
          { key: "A", text: "các lực tác dụng vào vật đó cân bằng nhau." },
          { key: "B", text: "các lực tác dụng vào vật đó cùng chiều với nhau." },
          { key: "C", text: "các lực tác dụng vào vật đó ngược chiều nhau, độ lớn khác nhau." },
          { key: "D", text: "các lực tác dụng vào vật đó vuông góc với nhau." }
        ],
        correctKey: "A",
        explanation: "Hợp lực bằng 0 (các lực cân bằng nhau) -> gia tốc bằng 0 -> vật giữ nguyên trạng thái đứng yên hoặc thẳng đều."
      },
      {
        id: "vl-q49",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 49",
        question: "Khi đang đi xe đạp trên đường nằm ngang, nếu ta ngừng đạp thì xe vẫn tiếp tục chuyển động vì:",
        options: [
          { key: "A", text: "trọng lượng của xe đủ lớn." },
          { key: "B", text: "lực ma sát của mặt đường và xe." },
          { key: "C", text: "quán tính của xe." },
          { key: "D", text: "phản lực của mặt đường lên bánh xe." }
        ],
        correctKey: "C",
        explanation: "Do quán tính, xe không thể dừng đột ngột mà tiếp tục giữ xu hướng chuyển động cũ."
      },
      {
        id: "vl-q50",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 50",
        question: "Quán tính là tính chất mọi vật có xu hướng bảo toàn:",
        options: [
          { key: "A", text: "tốc độ của vật." },
          { key: "B", text: "vận tốc của vật." },
          { key: "C", text: "gia tốc của vật." },
          { key: "D", text: "khối lượng của vật." }
        ],
        correctKey: "B",
        explanation: "Quán tính là tính chất bảo toàn vận tốc (cả hướng và độ lớn) của mọi vật."
      },
      {
        id: "vl-q51",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 51",
        question: "Hành khách ngồi trên xe ôtô đang chuyển động, xe bất ngờ rẽ sang phải. Theo quán tính hành khách sẽ:",
        options: [
          { key: "A", text: "nghiêng sang phải." },
          { key: "B", text: "nghiêng sang trái." },
          { key: "C", text: "ngả người về phía sau." },
          { key: "D", text: "chúi người về phía trước." }
        ],
        correctKey: "B",
        explanation: "Phần thân trên của hành khách có xu hướng giữ hướng thẳng cũ khi xe rẽ phải nên bị nghiêng sang trái."
      },
      {
        id: "vl-q52",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 52",
        question: "Khi một ô tô đột ngột phanh gấp thì người ngồi trong xe:",
        options: [
          { key: "A", text: "ngả người về sau." },
          { key: "B", text: "đổ người về phía trước." },
          { key: "C", text: "ngả người sang bên trái." },
          { key: "D", text: "ngả người sang bên phải." }
        ],
        correctKey: "B",
        explanation: "Xe giảm tốc đột ngột nhưng phần thân trên tiếp tục chuyển động tới trước theo quán tính nên người đổ về phía trước."
      },
      {
        id: "vl-q53",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 53",
        question: "Theo định luật I Newton, một vật đang đứng yên sẽ thế nào nếu hợp lực tác dụng lên nó bằng 0?",
        options: [
          { key: "A", text: "Tiếp tục đứng yên." },
          { key: "B", text: "Bắt đầu chuyển động thẳng đều." },
          { key: "C", text: "Nhanh dần." },
          { key: "D", text: "Chuyển động theo đường tròn." }
        ],
        correctKey: "A",
        explanation: "Nếu hợp lực tác dụng lên vật bằng 0 thì vật đang đứng yên sẽ tiếp tục đứng yên."
      },
      {
        id: "vl-q54",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 54",
        question: "Chọn phát biểu sai về định luật II Newton:",
        options: [
          { key: "A", text: "Gia tốc của vật cùng hướng với hợp lực tác dụng lên vật." },
          { key: "B", text: "Với cùng một vật, độ lớn gia tốc tỉ lệ thuận với độ lớn hợp lực." },
          { key: "C", text: "Với cùng độ lớn hợp lực, độ lớn gia tốc tỉ lệ nghịch với khối lượng." },
          { key: "D", text: "Vận tốc của vật luôn cùng hướng với hợp lực tác dụng lên vật." }
        ],
        correctKey: "D",
        explanation: "Gia tốc luôn cùng hướng với hợp lực, còn vận tốc có thể cùng hướng, ngược hướng (chậm dần) hoặc lệch hướng với hợp lực."
      },
      {
        id: "vl-q55",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 55",
        question: "Đại lượng đặc trưng cho mức quán tính của một vật là:",
        options: [
          { key: "A", text: "trọng lượng." },
          { key: "B", text: "khối lượng." },
          { key: "C", text: "vận tốc." },
          { key: "D", text: "lực." }
        ],
        correctKey: "B",
        explanation: "Khối lượng là đại lượng vô hướng dương đặc trưng cho mức quán tính của vật."
      },
      {
        id: "vl-q56",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 56",
        question: "Một vật khối lượng m chịu tác dụng của hợp lực F→ thì gia tốc của vật được xác định bởi biểu thức:",
        options: [
          { key: "A", text: "a = F / m" },
          { key: "B", text: "a = F · m" },
          { key: "C", text: "a→ = F→ / m" },
          { key: "D", text: "a→ = F→ · m" }
        ],
        correctKey: "C",
        explanation: "Biểu thức vectơ đầy đủ của định luật II Newton là a→ = F→ / m."
      },
      {
        id: "vl-q64",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 64",
        question: "Khi vật A tác dụng lên vật B một lực F₁→ thì vật B tác dụng trở lại vật A một lực F₂→. Ta có:",
        options: [
          { key: "A", text: "F₁→ = -F₂" },
          { key: "B", text: "F₁ = -F₂→" },
          { key: "C", text: "F₁→ = F₂→" },
          { key: "D", text: "F₁→ = -F₂→" }
        ],
        correctKey: "D",
        explanation: "Theo định luật III Newton, hai lực trực đối thỏa mãn F₁→ = -F₂→."
      },
      {
        id: "vl-q65",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 65",
        question: "Khi bơi, vận động viên đẩy nước về phía sau và nước đẩy vận động viên về phía trước. Hiện tượng này minh họa định luật nào?",
        options: [
          { key: "A", text: "Định luật bảo toàn khối lượng." },
          { key: "B", text: "Định luật II Newton." },
          { key: "C", text: "Định luật III Newton." },
          { key: "D", text: "Định luật I Newton." }
        ],
        correctKey: "C",
        explanation: "Lực tay đẩy nước và phản lực nước đẩy người về trước là cặp lực – phản lực theo định luật III Newton."
      },
      {
        id: "vl-q66",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 66",
        question: "Theo định luật III Newton thì lực và phản lực có đặc điểm:",
        options: [
          { key: "A", text: "cân bằng nhau." },
          { key: "B", text: "cùng chiều." },
          { key: "C", text: "cùng điểm đặt." },
          { key: "D", text: "cùng độ lớn." }
        ],
        correctKey: "D",
        explanation: "Lực và phản lực tác dụng vào 2 vật khác nhau nên không cân bằng nhau, nhưng luôn cùng giá, ngược chiều và cùng độ lớn."
      },
      {
        id: "vl-q67",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 67",
        question: "Chọn ý sai. Lực và phản lực:",
        options: [
          { key: "A", text: "cùng bản chất." },
          { key: "B", text: "cùng độ lớn." },
          { key: "C", text: "cùng nằm trên một đường thẳng." },
          { key: "D", text: "cùng tác dụng vào một vật." }
        ],
        correctKey: "D",
        explanation: "Lực và phản lực luôn tác dụng lên hai vật khác nhau, không bao giờ cùng tác dụng vào một vật."
      },
      {
        id: "vl-q68",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 68",
        question: "Đặc điểm của lực và phản lực trong định luật III Newton là:",
        options: [
          { key: "A", text: "có cùng độ lớn, cùng phương, ngược chiều, tác dụng vào hai vật khác nhau." },
          { key: "B", text: "không bằng nhau về độ lớn." },
          { key: "C", text: "bằng nhau về độ lớn nhưng không cần phải cùng giá." },
          { key: "D", text: "tác dụng vào cùng một vật." }
        ],
        correctKey: "A",
        explanation: "Định luật III Newton: lực và phản lực có cùng giá (cùng phương), cùng độ lớn, ngược chiều và đặt vào hai vật khác nhau."
      },
      {
        id: "vl-q69",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 69",
        question: "Cặp “lực” và “phản lực” trong định luật III Newton:",
        options: [
          { key: "A", text: "tác dụng vào cùng một vật." },
          { key: "B", text: "tác dụng vào hai vật khác nhau." },
          { key: "C", text: "không bằng nhau về độ lớn." },
          { key: "D", text: "bằng nhau về độ lớn nhưng không cùng giá." }
        ],
        correctKey: "B",
        explanation: "Điểm đặt của cặp lực – phản lực luôn nằm trên hai vật tương tác khác nhau."
      },
      {
        id: "vl-q73",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 73",
        question: "Trọng lực tác dụng lên vật có:",
        options: [
          { key: "A", text: "độ lớn luôn thay đổi." },
          { key: "B", text: "điểm đặt tại trọng tâm của vật, phương thẳng đứng, chiều từ trên xuống." },
          { key: "C", text: "điểm đặt tại trọng tâm của vật, phương thẳng đứng, chiều từ dưới lên." },
          { key: "D", text: "điểm đặt bất kỳ trên vật, phương thẳng đứng, chiều từ trên xuống." }
        ],
        correctKey: "B",
        explanation: "Trọng lực có điểm đặt tại trọng tâm vật, phương thẳng đứng, chiều hướng về tâm Trái Đất (từ trên xuống)."
      },
      {
        id: "vl-q74",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 74",
        question: "Phát biểu nào sau đây sai khi nói về trọng lực?",
        options: [
          { key: "A", text: "Trọng lực xác định bởi biểu thức P→ = m·g→." },
          { key: "B", text: "Trọng lực là lực hút của Trái Đất tác dụng lên vật." },
          { key: "C", text: "Trọng lực tác dụng lên vật tỉ lệ thuận với khối lượng vật." },
          { key: "D", text: "Tại một nơi trên Trái Đất trọng lực tác dụng lên vật tỉ lệ nghịch với gia tốc rơi tự do." }
        ],
        correctKey: "D",
        explanation: "P = m·g nên trọng lực tỉ lệ thuận với gia tốc rơi tự do g, không phải tỉ lệ nghịch."
      },
      {
        id: "vl-q75",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 75",
        question: "Phát biểu nào sau đây sai về trọng lượng của một vật?",
        options: [
          { key: "A", text: "Trọng lượng là độ lớn trọng lực tác dụng lên vật." },
          { key: "B", text: "Trọng lượng của vật luôn không đổi." },
          { key: "C", text: "Trọng lượng kí hiệu là P." },
          { key: "D", text: "Nếu vật treo cân bằng trên một lực kế thẳng đứng và chỉ chịu trọng lực cùng lực căng, số chỉ lực kế bằng trọng lượng." }
        ],
        correctKey: "B",
        explanation: "Trọng lượng P = m·g thay đổi theo vị trí địa lí và độ cao (vì g thay đổi)."
      },
      {
        id: "vl-q76",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 76",
        question: "Trọng tâm của vật là điểm đặt của:",
        options: [
          { key: "A", text: "trọng lực tác dụng vào vật." },
          { key: "B", text: "lực đàn hồi tác dụng vào vật." },
          { key: "C", text: "lực hướng tâm tác dụng vào vật." },
          { key: "D", text: "lực từ trường Trái Đất tác dụng vào vật." }
        ],
        correctKey: "A",
        explanation: "Điểm đặt của trọng lực tác dụng lên vật được gọi là trọng tâm của vật."
      },
      {
        id: "vl-q77",
        part: "I. Trắc nghiệm nhiều lựa chọn – 50 câu",
        partShort: "Trắc nghiệm",
        type: "mcq",
        numberLabel: "Câu 77",
        question: "Một vật có khối lượng m ở nơi có gia tốc trọng trường g. Chọn phát biểu sai:",
        options: [
          { key: "A", text: "Trọng lực có độ lớn được xác định bởi biểu thức P = mg." },
          { key: "B", text: "Điểm đặt của trọng lực là trọng tâm của vật." },
          { key: "C", text: "Trọng lực tỉ lệ nghịch với khối lượng của vật." },
          { key: "D", text: "Trọng lực là lực hút của Trái Đất tác dụng lên vật." }
        ],
        correctKey: "C",
        explanation: "Theo P = mg, trọng lực tỉ lệ thuận (không phải tỉ lệ nghịch) với khối lượng m của vật."
      },

      // ==================== PHẦN II: TRẮC NGHIỆM ĐÚNG / SAI (6 CÂU) ====================
      {
        id: "vl-tf-35",
        part: "II. Trắc nghiệm Đúng / Sai – 6 câu",
        partShort: "Đúng / Sai",
        type: "tf",
        numberLabel: "Câu 35",
        lead: "Xét một chất điểm thực hiện chuyển động thẳng biến đổi đều. Hãy cho biết mỗi nhận định sau là Đúng hay Sai:",
        items: [
          {
            label: "a)",
            statement: "Vận tốc biến thiên được những lượng bằng nhau trong những khoảng thời gian bằng nhau bất kì.",
            answer: "Đ",
            explanation: "Vì gia tốc a = Δv/Δt không đổi nên Δv = a·Δt như nhau trong các khoảng Δt bằng nhau."
          },
          {
            label: "b)",
            statement: "Vận tốc biến thiên theo thời gian theo quy luật hàm số bậc hai.",
            answer: "S",
            explanation: "v = v₀ + at là hàm số bậc nhất theo thời gian t (độ dịch chuyển d mới là hàm bậc hai)."
          },
          {
            label: "c)",
            statement: "Gia tốc thay đổi theo thời gian.",
            answer: "S",
            explanation: "Trong chuyển động thẳng biến đổi đều, vectơ gia tốc luôn không đổi theo thời gian."
          },
          {
            label: "d)",
            statement: "Gia tốc là hàm số bậc nhất theo thời gian.",
            answer: "S",
            explanation: "Gia tốc là hằng số (hàm hằng), không phụ thuộc bậc nhất vào thời gian."
          }
        ]
      },
      {
        id: "vl-tf-39",
        part: "II. Trắc nghiệm Đúng / Sai – 6 câu",
        partShort: "Đúng / Sai",
        type: "tf",
        numberLabel: "Câu 39",
        lead: "Khi xét sự rơi của các vật trong không khí, một học sinh đưa ra các nhận định sau:",
        items: [
          {
            label: "a)",
            statement: "Vật rơi nhanh hay chậm phụ thuộc vào lực cản của không khí.",
            answer: "Đ",
            explanation: "Lực cản không khí làm giảm gia tốc rơi nên quyết định sự khác biệt về tốc độ rơi trong không khí."
          },
          {
            label: "b)",
            statement: "Vật nặng bao giờ cũng rơi nhanh hơn vật nhẹ.",
            answer: "S",
            explanation: "Sai: tờ giấy vo tròn rơi nhanh hơn tờ giấy phẳng có cùng khối lượng; trong chân không mọi vật rơi như nhau."
          },
          {
            label: "c)",
            statement: "Khi vật đang rơi, tỉ số lực cản hướng lên so với trọng lực càng lớn thì thành phần gia tốc theo chiều dương hướng xuống có giá trị càng nhỏ.",
            answer: "Đ",
            explanation: "Ta có a = (P - F_c)/m = g·(1 - F_c/P). Khi F_c/P càng lớn thì a càng nhỏ."
          },
          {
            label: "d)",
            statement: "Nếu loại bỏ ảnh hưởng của không khí thì vật được coi là rơi tự do.",
            answer: "Đ",
            explanation: "Sự rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực khi bỏ qua sức cản không khí."
          }
        ]
      },
      {
        id: "vl-tf-40",
        part: "II. Trắc nghiệm Đúng / Sai – 6 câu",
        partShort: "Đúng / Sai",
        type: "tf",
        numberLabel: "Câu 40",
        lead: "Một quả cầu rơi thẳng đứng trong không khí. Chỉ xét trọng lực và lực cản của không khí:",
        items: [
          {
            label: "a)",
            statement: "Khi quả cầu đang rơi xuống, lực cản có chiều hướng lên.",
            answer: "Đ",
            explanation: "Lực cản luôn ngược chiều chuyển động nên khi quả cầu đi xuống, lực cản hướng thẳng đứng lên trên."
          },
          {
            label: "b)",
            statement: "Khi lực cản nhỏ hơn trọng lực, quả cầu đang rơi xuống nhanh dần.",
            answer: "Đ",
            explanation: "Hợp lực P - F_c > 0 hướng xuống cùng chiều vận tốc nên quả cầu chuyển động nhanh dần."
          },
          {
            label: "c)",
            statement: "Khi lực cản và trọng lực cân bằng, gia tốc của quả cầu có độ lớn bằng g.",
            answer: "S",
            explanation: "Khi hai lực cân bằng (F_c = P), hợp lực bằng 0 nên gia tốc của quả cầu bằng 0."
          },
          {
            label: "d)",
            statement: "Nếu hai lực tiếp tục cân bằng, quả cầu rơi với tốc độ không đổi.",
            answer: "Đ",
            explanation: "Hợp lực bằng 0 (a = 0) thì quả cầu chuyển động thẳng đều (tốc độ giới hạn không đổi)."
          }
        ]
      },
      {
        id: "vl-tf-42",
        part: "II. Trắc nghiệm Đúng / Sai – 6 câu",
        partShort: "Đúng / Sai",
        type: "tf",
        numberLabel: "Câu 42",
        lead: "Hai viên bi được ném ngang từ cùng một độ cao, bi A có tốc độ ném lớn hơn bi B. Bỏ qua sức cản không khí:",
        items: [
          {
            label: "a)",
            statement: "Hai bi có cùng thời gian rơi.",
            answer: "Đ",
            explanation: "Thời gian rơi t = √(2h/g) chỉ phụ thuộc độ cao h, không phụ thuộc tốc độ ném ngang v₀."
          },
          {
            label: "b)",
            statement: "Bi A đi xa hơn theo phương ngang.",
            answer: "Đ",
            explanation: "Tầm xa L = v₀·t. Cùng thời gian t, v₀A > v₀B nên L_A > L_B."
          },
          {
            label: "c)",
            statement: "Bi A chạm đất muộn hơn.",
            answer: "S",
            explanation: "Hai bi được thả/ném ngang ở cùng độ cao nên chạm đất cùng một lúc."
          },
          {
            label: "d)",
            statement: "Nếu tăng tốc độ ném của bi A mà giữ nguyên độ cao, tầm xa của nó tăng.",
            answer: "Đ",
            explanation: "Vì L = v₀·√(2h/g) tỉ lệ thuận với v₀ khi h không đổi."
          }
        ]
      },
      {
        id: "vl-tf-43",
        part: "II. Trắc nghiệm Đúng / Sai – 6 câu",
        partShort: "Đúng / Sai",
        type: "tf",
        numberLabel: "Câu 43",
        lead: "Hai quả bóng được ném xiên lên từ cùng một độ cao với cùng tốc độ ban đầu, góc ném lần lượt là 30° và 60° so với phương ngang. Bỏ qua sức cản không khí:",
        items: [
          {
            label: "a)",
            statement: "Quả ném ở góc 60° có thành phần vận tốc ban đầu theo phương thẳng đứng lớn hơn.",
            answer: "Đ",
            explanation: "v₀y = v₀·sin α. Vì sin 60° > sin 30° nên quả góc 60° có v₀y lớn hơn."
          },
          {
            label: "b)",
            statement: "Quả ném ở góc 30° đạt độ cao lớn hơn.",
            answer: "S",
            explanation: "Độ cao cực đại H = v₀²·sin²α / (2g), nên quả ném góc 60° đạt độ cao lớn hơn."
          },
          {
            label: "c)",
            statement: "Ở điểm cao nhất, thành phần vận tốc thẳng đứng bằng 0.",
            answer: "Đ",
            explanation: "Tại đỉnh quỹ đạo ném xiên, v_y = 0 (vật chỉ còn thành phần vận tốc ngang v_x = v₀·cos α)."
          },
          {
            label: "d)",
            statement: "Gia tốc của mỗi quả bóng bằng 0 ở điểm cao nhất.",
            answer: "S",
            explanation: "Trong suốt quá trình bay (kể cả ở điểm cao nhất), gia tốc của quả bóng luôn bằng g hướng thẳng đứng xuống dưới."
          }
        ]
      },
      {
        id: "vl-tf-72",
        part: "II. Trắc nghiệm Đúng / Sai – 6 câu",
        partShort: "Đúng / Sai",
        type: "tf",
        numberLabel: "Câu 72",
        lead: "Hai học sinh đứng trên giày patin và đẩy tay vào nhau. Biết bạn A có khối lượng lớn hơn bạn B:",
        items: [
          {
            label: "a)",
            statement: "Trong lúc đẩy, tay A tác dụng lực lên tay B và tay B cũng tác dụng lực lên tay A.",
            answer: "Đ",
            explanation: "Tương tác luôn có tính hai chiều theo định luật III Newton."
          },
          {
            label: "b)",
            statement: "Lực do A tác dụng lớn hơn vì A có khối lượng lớn hơn.",
            answer: "S",
            explanation: "Hai lực tương tác có độ lớn bằng nhau (không phụ thuộc khối lượng mỗi bạn)."
          },
          {
            label: "c)",
            statement: "Hai lực tương tác có cùng độ lớn và ngược chiều.",
            answer: "Đ",
            explanation: "Cặp lực – phản lực luôn thỏa mãn F_AB→ = -F_BA→."
          },
          {
            label: "d)",
            statement: "Hai lực này cân bằng nhau trên cùng một học sinh.",
            answer: "S",
            explanation: "Hai lực đặt vào hai học sinh khác nhau nên không thể cân bằng nhau."
          }
        ]
      },

      // ==================== PHẦN III: TRẮC NGHIỆM TRẢ LỜI NGẮN (10 CÂU) ====================
      {
        id: "vl-short-19",
        part: "III. Trắc nghiệm trả lời ngắn – 10 câu",
        partShort: "Trả lời ngắn",
        type: "short",
        numberLabel: "Câu 19",
        question: "Một học sinh đạp xe đi được 600 m trong 2 phút, dừng lại nghỉ 1 phút, rồi đi tiếp 300 m trong 1 phút. Tính tốc độ trung bình trên cả hành trình (kể cả thời gian dừng), theo đơn vị m/s (làm tròn đến hàng phần trăm).",
        acceptedAnswers: ["3.75", "3,75"],
        displayAnswer: "3,75 m/s",
        placeholder: "Nhập số (vd: 3,75)",
        explanation: "Tổng quãng đường s = 600 + 300 = 900 m; tổng thời gian t = 2 + 1 + 1 = 4 phút = 240 s. Tốc độ trung bình v_tb = 900 / 240 = 3,75 m/s."
      },
      {
        id: "vl-short-20",
        part: "III. Trắc nghiệm trả lời ngắn – 10 câu",
        partShort: "Trả lời ngắn",
        type: "short",
        numberLabel: "Câu 20",
        question: "Một người đi xe đạp đi được 900 m trong 3 phút, sau đó đi thêm 600 m theo cùng hướng trong 2 phút. Tính tốc độ trung bình của người đó trên cả quãng đường theo đơn vị m/s (làm tròn đến hàng phần mười).",
        acceptedAnswers: ["5", "5.0", "5,0"],
        displayAnswer: "5 m/s",
        placeholder: "Nhập số (vd: 5)",
        explanation: "s = 900 + 600 = 1500 m; t = 3 + 2 = 5 phút = 300 s -> v_tb = 1500 / 300 = 5 m/s."
      },
      {
        id: "vl-short-21",
        part: "III. Trắc nghiệm trả lời ngắn – 10 câu",
        partShort: "Trả lời ngắn",
        type: "short",
        numberLabel: "Câu 21",
        question: "Chọn chiều dương là hướng Đông. Một người đi bộ 100 m về phía Đông trong 25 s rồi quay lại đi 40 m về phía Tây trong 15 s. Tính vận tốc trung bình của người đó trên cả hành trình theo đơn vị m/s (có ghi dấu nếu âm, làm tròn đến hàng phần trăm).",
        acceptedAnswers: ["1.5", "1,5", "+1.5", "+1,5", "1.50", "1,50"],
        displayAnswer: "1,5 m/s",
        placeholder: "Nhập số (vd: 1,5)",
        explanation: "Độ dịch chuyển d = +100 - 40 = +60 m; tổng thời gian t = 25 + 15 = 40 s -> v_tb = d / t = 60 / 40 = +1,5 m/s."
      },
      {
        id: "vl-short-22",
        part: "III. Trắc nghiệm trả lời ngắn – 10 câu",
        partShort: "Trả lời ngắn",
        type: "short",
        numberLabel: "Câu 22",
        question: "Dựa vào đồ thị độ dịch chuyển – thời gian ở Hình 1 bên dưới, xác định tốc độ chuyển động của vật (đơn vị m/s).",
        svgHtml: SVG_HINH_1,
        acceptedAnswers: ["1.5", "1,5", "1.50", "1,50"],
        displayAnswer: "1,5 m/s",
        placeholder: "Nhập số (vd: 1,5)",
        explanation: "Từ t = 0 đến t = 6 s, d thay đổi từ 0 đến -9 m -> v = -9 / 6 = -1,5 m/s -> tốc độ = |v| = 1,5 m/s."
      },
      {
        id: "vl-short-23",
        part: "III. Trắc nghiệm trả lời ngắn – 10 câu",
        partShort: "Trả lời ngắn",
        type: "short",
        numberLabel: "Câu 23",
        question: "Dựa vào đồ thị độ dịch chuyển – thời gian ở Hình 2 bên dưới, tính tốc độ trung bình của vật trong suốt 10 s (đơn vị m/s).",
        svgHtml: SVG_HINH_2,
        acceptedAnswers: ["1.6", "1,6", "1.60", "1,60"],
        displayAnswer: "1,6 m/s",
        placeholder: "Nhập số (vd: 1,6)",
        explanation: "Quãng đường đi được: 0→4s đi 10 m; 4→6s đứng yên (0 m); 6→10s đi ngược từ 10 m về 4 m (6 m). Tổng s = 10 + 0 + 6 = 16 m -> v_tb = 16 / 10 = 1,6 m/s."
      },
      {
        id: "vl-short-24",
        part: "III. Trắc nghiệm trả lời ngắn – 10 câu",
        partShort: "Trả lời ngắn",
        type: "short",
        numberLabel: "Câu 24",
        question: "Dựa vào đồ thị độ dịch chuyển – thời gian ở Hình 3 bên dưới, tính tốc độ của vật trong 3 s đầu (đơn vị m/s).",
        svgHtml: SVG_HINH_3,
        acceptedAnswers: ["2", "2.0", "2,0"],
        displayAnswer: "2 m/s",
        placeholder: "Nhập số (vd: 2)",
        explanation: "Trong 3 s đầu, vật đi đều từ d = 0 đến d = 6 m -> tốc độ v = 6 / 3 = 2 m/s."
      },
      {
        id: "vl-short-25",
        part: "III. Trắc nghiệm trả lời ngắn – 10 câu",
        partShort: "Trả lời ngắn",
        type: "short",
        numberLabel: "Câu 25",
        question: "Vẫn dựa vào đồ thị ở Hình 3 bên dưới, tính tốc độ trung bình của vật trong cả 9 s chuyển động (đơn vị m/s).",
        svgHtml: SVG_HINH_3,
        acceptedAnswers: ["1", "1.0", "1,0"],
        displayAnswer: "1 m/s",
        placeholder: "Nhập số (vd: 1)",
        explanation: "Tổng quãng đường s = 6 (từ 0→3s) + 0 (từ 3→6s) + |3 - 6| (từ 6→9s) = 9 m. Trong t = 9 s -> v_tb = 9 / 9 = 1 m/s."
      },
      {
        id: "vl-short-38",
        part: "III. Trắc nghiệm trả lời ngắn – 10 câu",
        partShort: "Trả lời ngắn",
        type: "short",
        numberLabel: "Câu 38",
        question: "Cho đồ thị vận tốc – thời gian v(t) như Hình 4 bên dưới. Tính độ dịch chuyển của vật trong 6 s đầu tiên (đơn vị m).",
        svgHtml: SVG_HINH_4,
        acceptedAnswers: ["23", "23.0", "23,0"],
        displayAnswer: "23 m",
        placeholder: "Nhập số (vd: 23)",
        explanation: "Độ dịch chuyển bằng diện tích hình phẳng dưới đồ thị v–t: S₁ (hình thang 0→2s) = (3 + 4)/2 × 2 = 7 m; S₂ (hình chữ nhật 2→6s) = 4 × 4 = 16 m. Tổng d = 7 + 16 = 23 m."
      },
      {
        id: "vl-short-45",
        part: "III. Trắc nghiệm trả lời ngắn – 10 câu",
        partShort: "Trả lời ngắn",
        type: "short",
        numberLabel: "Câu 45",
        question: "Hai lực F₁→ và F₂→ đồng quy, vuông góc nhau được biểu diễn trên hệ trục tọa độ như Hình 5 bên dưới (F₁ = 3 N, F₂ = 4 N). Tính độ lớn hợp lực F (đơn vị N).",
        svgHtml: SVG_HINH_5,
        acceptedAnswers: ["5", "5.0", "5,0"],
        displayAnswer: "5 N",
        placeholder: "Nhập số (vd: 5)",
        explanation: "Hai lực vuông góc nên F = √(F₁² + F₂²) = √(3² + 4²) = √25 = 5 N."
      },
      {
        id: "vl-short-46",
        part: "III. Trắc nghiệm trả lời ngắn – 10 câu",
        partShort: "Trả lời ngắn",
        type: "short",
        numberLabel: "Câu 46",
        question: "Hai lực đồng quy tác dụng theo cùng phương ngang nhưng ngược chiều nhau: một lực có độ lớn 8 N hướng sang phải và một lực có độ lớn 5 N hướng sang trái. Tính độ lớn hợp lực (đơn vị N).",
        acceptedAnswers: ["3", "3.0", "3,0"],
        displayAnswer: "3 N",
        placeholder: "Nhập số (vd: 3)",
        explanation: "Hai lực cùng phương ngược chiều -> F = |F₁ - F₂| = |8 - 5| = 3 N (hướng sang phải)."
      },

      // ==================== PHẦN IV: TỰ LUẬN ĐỀ CƯƠNG (11 CÂU BỔ SUNG ĐỦ 77/77) ====================
      {
        id: "vl-tl-36",
        part: "IV. Tự luận Đề cương – 11 câu",
        partShort: "Tự luận",
        type: "short",
        numberLabel: "Câu 36",
        question: "Một xe chuyển động thẳng biến đổi đều. Vận tốc ở các thời điểm được cho trong bảng. Từ bảng số liệu, vẽ đồ thị v–t trong 3 s đầu. Ghi rõ tên đại lượng và đơn vị trên hai trục. (Nhập gia tốc a hoặc bấm Xem đáp án để đối chiếu đồ thị)",
        table: {
          headers: ["t (s)", "0", "1", "2", "3"],
          rows: [["v (m/s)", "2", "4", "6", "8"]]
        },
        svgHtml: SVG_CAU_36,
        acceptedAnswers: ["2", "2 m/s²", "a = 2", "v = 2 + 2t"],
        displayAnswer: "Đồ thị thẳng qua (0;2) → (1;4) → (2;6) → (3;8); a = 2 m/s², v = 2 + 2t",
        placeholder: "Nhập gia tốc a (vd: 2) hoặc Xem đáp án",
        explanation: "Trục ngang t (s), trục đứng v (m/s). Cứ sau 1 s vận tốc tăng thêm 2 m/s -> đồ thị là đoạn thẳng nối từ (0; 2) đến (3; 8)."
      },
      {
        id: "vl-tl-37",
        part: "IV. Tự luận Đề cương – 11 câu",
        partShort: "Tự luận",
        type: "short",
        numberLabel: "Câu 37",
        question: "Một vật chuyển động thẳng có đồ thị vận tốc – thời gian như hình. Tính gia tốc trong 10 s đầu và tốc độ trung bình trong 30 s đầu.",
        svgHtml: SVG_CAU_37,
        acceptedAnswers: ["1 và 8,33", "1 và 8.33", "1; 8,33", "1; 8.33", "1 m/s² và 8,33 m/s", "1; 25/3", "8,33", "8.33"],
        displayAnswer: "a = 1 m/s²; v_tb = 25/3 ≈ 8,33 m/s",
        placeholder: "Nhập kết quả (vd: 1; 8,33)",
        explanation: "Trong 10 s đầu: a = (10 - 0)/10 = 1 m/s². Quãng đường trong 30 s đầu bằng diện tích hình thang dưới đồ thị: s = ½·10·10 + 20·10 = 250 m -> v_tb = 250/30 ≈ 8,33 m/s."
      },
      {
        id: "vl-tl-57",
        part: "IV. Tự luận Đề cương – 11 câu",
        partShort: "Tự luận",
        type: "short",
        numberLabel: "Câu 57",
        question: "Một lực không đổi tác dụng vào một vật có khối lượng 4,5 kg làm tốc độ của vật tăng dần từ 3 m/s đến 6 m/s trong 2 s. Lực tác dụng vào vật có độ lớn bằng bao nhiêu Newton? Kết quả lấy đến chữ số có nghĩa thứ ba.",
        acceptedAnswers: ["6.75", "6,75", "6.75 N", "6,75 N"],
        displayAnswer: "6,75 N",
        placeholder: "Nhập số (vd: 6,75)",
        explanation: "Gia tốc a = (6 - 3)/2 = 1,5 m/s². Độ lớn lực F = m·a = 4,5 × 1,5 = 6,75 N."
      },
      {
        id: "vl-tl-58",
        part: "IV. Tự luận Đề cương – 11 câu",
        partShort: "Tự luận",
        type: "short",
        numberLabel: "Câu 58",
        question: "Một vật có khối lượng 50 kg chuyển động thẳng nhanh dần đều không vận tốc đầu, sau khi được 50 m thì vật có vận tốc 6 m/s. Bỏ qua ma sát.\na) Tính gia tốc và thời gian vật đi được quãng đường trên.\nb) Lực tác dụng lên vật là bao nhiêu?",
        acceptedAnswers: ["0,36; 16,67; 18", "0.36; 16.67; 18", "18", "18 N", "0.36", "0,36"],
        displayAnswer: "a) a = 0,36 m/s², t = 50/3 ≈ 16,67 s; b) F = 18 N",
        placeholder: "Nhập a; t; F (vd: 0,36; 16,67; 18)",
        explanation: "v² - v₀² = 2as => a = 6²/(2×50) = 0,36 m/s². Thời gian t = v/a = 6/0,36 ≈ 16,67 s. Lực F = m·a = 50 × 0,36 = 18 N."
      },
      {
        id: "vl-tl-59",
        part: "IV. Tự luận Đề cương – 11 câu",
        partShort: "Tự luận",
        type: "short",
        numberLabel: "Câu 59",
        question: "Một ô tô và người trên xe có tổng khối lượng 1,5 tấn. Xe đang chạy với tốc độ 72 km/h trên đường thẳng nằm ngang thì hãm phanh, bánh xe bị khóa và xe chậm dần đều đến khi dừng. Vết trượt dài 50 m. Coi lực hãm là hợp lực theo phương ngang.\na. Tính gia tốc của xe.\nb. Tính độ lớn lực hãm.",
        svgHtml: SVG_CAU_59,
        acceptedAnswers: ["-4; 6000", "-4 m/s²; 6000 N", "6000", "6000 N", "-4", "4"],
        displayAnswer: "a) a = -4 m/s²; b) F_h = 6000 N",
        placeholder: "Nhập a; F_h (vd: -4; 6000)",
        explanation: "m = 1500 kg; v₀ = 72 km/h = 20 m/s. a = (0 - 20²)/(2×50) = -4 m/s². Độ lớn lực hãm F_h = m·|a| = 1500 × 4 = 6000 N."
      },
      {
        id: "vl-tl-60",
        part: "IV. Tự luận Đề cương – 11 câu",
        partShort: "Tự luận",
        type: "short",
        numberLabel: "Câu 60",
        question: "Bảng ghi độ lớn hợp lực F, khối lượng m và độ lớn gia tốc a trong ba lần khảo sát chuyển động của xe. So sánh lần 1 với lần 2 và lần 1 với lần 3. Từ đó nhận xét a phụ thuộc vào F và m thế nào, rồi viết hệ thức liên hệ ba đại lượng.",
        table: {
          headers: ["Lần khảo sát", "m (kg)", "F (N)", "a (m/s²)"],
          rows: [
            ["1", "1", "2", "2"],
            ["2", "1", "4", "4"],
            ["3", "2", "2", "1"]
          ]
        },
        acceptedAnswers: ["a = F/m", "a = F / m", "F = ma", "F = m.a"],
        displayAnswer: "a tỉ lệ thuận với F, tỉ lệ nghịch với m; hệ thức a = F / m",
        placeholder: "Nhập hệ thức (vd: a = F/m)",
        explanation: "Lần 1 → 2 (m = 1 kg không đổi): F tăng 2 lần thì a tăng 2 lần => a ~ F. Lần 1 → 3 (F = 2 N không đổi): m tăng 2 lần thì a giảm 2 lần => a ~ 1/m. Hệ thức: a = F/m."
      },
      {
        id: "vl-tl-61",
        part: "IV. Tự luận Đề cương – 11 câu",
        partShort: "Tự luận",
        type: "short",
        numberLabel: "Câu 61",
        question: "Vật 5 kg chuyển động thẳng nhanh dần đều trên sàn ngang với tốc độ đầu 2 m/s. Trong 4 s đầu vật đi 24 m. Lực kéo ngang cùng chiều chuyển động và lực cản có độ lớn 0,5 N. Tính độ lớn lực kéo.",
        acceptedAnswers: ["10.5", "10,5", "10.5 N", "10,5 N"],
        displayAnswer: "10,5 N",
        placeholder: "Nhập số (vd: 10,5)",
        explanation: "s = v₀t + ½at² => 24 = 2×4 + ½a×4² => 8a = 16 => a = 2 m/s². Ta có F_k - F_c = m·a => F_k = 5×2 + 0,5 = 10,5 N."
      },
      {
        id: "vl-tl-62",
        part: "IV. Tự luận Đề cương – 11 câu",
        partShort: "Tự luận",
        type: "short",
        numberLabel: "Câu 62",
        question: "Một xe đẩy có khối lượng 12 kg đang chuyển động thẳng trên sàn ngang. Lực đẩy 30 N cùng chiều vận tốc và lực cản 6 N ngược chiều vận tốc. Các lực thẳng đứng cân bằng. Tính độ lớn và nêu chiều của gia tốc.",
        acceptedAnswers: ["2", "2 m/s²", "2.0", "2,0"],
        displayAnswer: "2 m/s², cùng chiều vận tốc (cùng chiều lực đẩy)",
        placeholder: "Nhập số (vd: 2)",
        explanation: "Hợp lực ngang F_hl = F_đẩy - F_cản = 30 - 6 = 24 N (cùng chiều vận tốc). Gia tốc a = F_hl / m = 24 / 12 = 2 m/s², cùng chiều vận tốc."
      },
      {
        id: "vl-tl-63",
        part: "IV. Tự luận Đề cương – 11 câu",
        partShort: "Tự luận",
        type: "short",
        numberLabel: "Câu 63",
        question: "Khi khảo sát cùng một xe, hợp lực 3 N gây gia tốc 1,5 m/s² và hợp lực 6 N gây gia tốc 3,0 m/s². Sau khi tăng gấp đôi khối lượng xe, hợp lực 6 N cho gia tốc 1,5 m/s². Từ các số liệu, rút ra quan hệ giữa a với F và m, rồi viết hệ thức định luật II Newton.",
        acceptedAnswers: ["a = F/m", "a = F / m", "F = ma", "F = m.a"],
        displayAnswer: "a tỉ lệ thuận với F, tỉ lệ nghịch với m; hệ thức a⃗ = F⃗ / m",
        placeholder: "Nhập hệ thức (vd: a = F/m)",
        explanation: "Cùng m: F tăng gấp đôi (3 → 6 N) thì a tăng gấp đôi (1,5 → 3,0 m/s²). Cùng F = 6 N: m tăng gấp đôi thì a giảm một nửa (3,0 → 1,5 m/s²). Vậy a⃗ = F⃗ / m."
      },
      {
        id: "vl-tl-70",
        part: "IV. Tự luận Đề cương – 11 câu",
        partShort: "Tự luận",
        type: "short",
        numberLabel: "Câu 70",
        question: "Một ô tô chuyển động trên mặt đường, thì lực do ô tô tác dụng lên mặt đường như thế nào so với lực do mặt đường tác dụng lên ô tô? Chúng có “khử nhau” không?",
        svgHtml: SVG_CAU_70,
        acceptedAnswers: ["không", "không khử nhau", "khong", "không thể khử nhau"],
        displayAnswer: "Cùng độ lớn, cùng phương, ngược chiều; KHÔNG khử nhau vì đặt vào hai vật khác nhau",
        placeholder: "Nhập câu trả lời hoặc bấm Xem đáp án",
        explanation: "Đây là cặp lực – phản lực theo định luật III Newton nên có cùng phương, cùng độ lớn, ngược chiều nhưng tác dụng vào hai vật khác nhau (ô tô và mặt đường) nên không khử nhau."
      },
      {
        id: "vl-tl-71",
        part: "IV. Tự luận Đề cương – 11 câu",
        partShort: "Tự luận",
        type: "short",
        numberLabel: "Câu 71",
        question: "Giải thích tại sao các vận động viên khi bơi tới mép hồ bơi và quay lại thì dùng chân đẩy mạnh vào vách hồ bơi để di chuyển nhanh hơn?",
        acceptedAnswers: ["định luật III Newton", "định luật 3 Newton", "phản lực"],
        displayAnswer: "Nhờ phản lực từ vách hồ đẩy ngược lại vận động viên về phía trước (định luật III Newton)",
        placeholder: "Nhập từ khóa (vd: phản lực) hoặc bấm Xem đáp án",
        explanation: "Theo định luật III Newton, khi chân vận động viên tác dụng một lực mạnh vào vách hồ về phía sau, vách hồ tác dụng ngược lại lên chân vận động viên một phản lực cùng độ lớn hướng về phía trước, giúp tăng tốc nhanh hơn."
      }
    ]
  };
})();
