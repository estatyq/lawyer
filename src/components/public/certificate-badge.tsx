export default function CertificateBadge({ className = "" }: { className?: string }) {
  const shieldPath = "M18 0 H224 V270 L121 386 L18 270 Z";
  const shieldClipPath = shieldPath;

  return (
    <div className={`block w-full ${className}`}>
      <svg viewBox="0 0 880 340" preserveAspectRatio="xMidYMid meet" fill="none" xmlns="http://www.w3.org/2000/svg" className="block w-full h-auto" style={{ display: 'block' }}>
        <defs>
          {/* Stamp worn look */}
          <filter id="stampFilter" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="4" seed="5" result="noise"/>
            <feColorMatrix in="noise" type="saturate" values="0" result="bwNoise"/>
            <feComponentTransfer in="bwNoise" result="threshold">
              <feFuncA type="discrete" tableValues="0 0 0.6 1 1 1 1 1 1"/>
            </feComponentTransfer>
            <feComposite in="SourceGraphic" in2="threshold" operator="in"/>
          </filter>
          {/* Stamp circular text paths */}
          <path id="stampTextTop" d="M-42,0 A42,42 0 0,1 42,0" fill="none"/>
          <path id="stampTextBot" d="M-42,4 A42,42 0 0,0 42,4" fill="none"/>
          <path id="stampTextTopInner" d="M-30,0 A30,30 0 0,1 30,0" fill="none"/>
          <path id="stampTextBotInner" d="M-30,4 A30,30 0 0,0 30,4" fill="none"/>
          {/* Clip path for shield so trident stays inside */}
          <clipPath id="shieldClip">
            <path d={shieldClipPath}/>
          </clipPath>
          {/* Grid pattern for paper background */}
          <pattern id="gridPattern" width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#c0bba8" strokeWidth="0.3" opacity="0.5"/>
          </pattern>
        </defs>

        {/* ===== BLUE COVER ===== */}
        <rect x="0" y="0" width="880" height="340" rx="4" fill="#1e3a6e"/>
        <rect x="2" y="2" width="876" height="336" rx="3" fill="#1e3a6e" stroke="#2a4c88" strokeWidth="1"/>

        {/* ===== LEFT PAGE ===== */}
        <rect x="12" y="12" width="418" height="316" rx="2" fill="#d6d0bc"/>
        <rect x="15" y="15" width="412" height="310" rx="1" fill="#e8e3d3"/>
        <rect x="15" y="15" width="412" height="310" rx="1" fill="url(#gridPattern)"/>
        {/* Decorative double border */}
        <rect x="24" y="24" width="394" height="292" fill="none" stroke="#bbb494" strokeWidth="0.7"/>
        <rect x="27" y="27" width="388" height="286" fill="none" stroke="#bbb494" strokeWidth="0.3"/>

        {/* ===== COAT OF ARMS: shield + trident ===== */}
        <g transform="translate(192, 36) scale(0.24)">
          {/* Shield with thin gold border */}
          <path d={shieldPath} fill="#2a6bbf" stroke="#d4af37" strokeWidth="5"/>
          {/* Trident (yellow/gold) - clipped to shield, scaled down for padding */}
          <g clipPath="url(#shieldClip)">
          <g transform="translate(121, 176) scale(0.74) translate(-121, -205)">
            <path fill="#ffd500" d="m 121 1 c -9.32 10.58 -15 24.42 -15 39.62 0.55 33.37 4.64 66.7 5 100 0.74 31.1 -8.58 60.3 -19.92 88.8 -3.78 7.87 -7.86 15.57 -11.95 23.29 l -12 -2.42 c -10.83 -2.16 -17.87 -12.69 -15.7 -23.52 1.89 -9.47 10.23 -16.1 19.53 -16.1 l 4.38 0.47 l -9.77 -81.6 c -3.19 -36.3 -21.93 -68.2 -49.5 -88.9 -4.74 -3.56 -9.77 -6.82 -15 -9.69 v 289.7 h 66.88 c 5 27.1 19.94 50.8 40.94 67 4.99 3.44 9.18 7.98 12.19 13.28 3 -5.3 7.19 -9.84 12.19 -13.28 21 -16.24 35.94 -39.89 40.94 -67 h 66.88 v -289.7 c -5.23 2.87 -10.26 6.13 -15 9.69 -27.6 20.73 -46.3 52.6 -49.5 88.9 l -9.77 81.6 l 4.38 -0.47 c 9.3 0.04 17.64 6.62 19.53 16.1 2.16 10.83 -4.88 21.35 -15.7 23.52 l -12 2.42 c -4.09 -7.71 -8.18 -15.41 -11.95 -23.29 -11.35 -28.48 -20.67 -57.68 -19.93 -88.8 0.36 -33.4 4.45 -66.7 5 -100 0 -15.2 -5.68 -29 -15 -39.62 z m -100 71.7 c 12.94 15.19 21.63 34.1 24.2 54.93 l 8 67.3 c -10.25 5.1 -18 14.46 -20.94 25.79 h -11.33 v -148 z m 200 0 v 148 h -11.33 c -2.92 -11.32 -10.69 -20.68 -20.94 -25.79 l 8 -67.3 c 2.59 -20.81 11.28 -39.74 24.2 -54.94 z m -100 135.3 c 5.37 17.57 12.76 34.3 21.95 49.78 -8.74 2.65 -16.34 7.81 -21.95 14.76 -5.61 -6.95 -13.21 -12.1 -21.95 -14.77 9.19 -15.51 16.58 -32.2 21.95 -49.77 z m -100 32.74 h 11.33 c 3.57 13.81 14.35 24.71 28 28.52 l 9.61 2.19 c -2.57 9.32 -3.98 19.1 -3.98 29.3 h -45 v -60 z m 188.7 0 h 11.33 v 60 h -45 c 0 -10.14 -1.41 -19.97 -3.98 -29.3 l 9.61 -2.19 c 13.7 -3.81 24.47 -14.72 28 -28.52 z m -120.2 35.3 c 12.13 1.71 21.48 12.1 21.48 24.69 h -25 c 0 -8.57 1.27 -16.84 3.52 -24.69 z m 62.97 0 c 2.25 7.85 3.52 16.1 3.52 24.69 h -25 c 0 -12.61 9.35 -22.98 21.48 -24.69 z m -64.2 44.7 h 22.73 v 42.1 c -11 -11.55 -19 -26 -22.73 -42.1 z m 42.73 0 h 22.73 c -3.68 16.1 -11.7 30.57 -22.73 42.1 v -42.1 z"/>
          </g>
          </g>
        </g>

        {/* Left page text */}
        <text x="221" y="168" textAnchor="middle" fill="#111" fontSize="18" fontWeight="700" fontFamily="'Times New Roman',Georgia,serif" letterSpacing="4">СВІДОЦТВО</text>
        <line x1="90" y1="176" x2="352" y2="176" stroke="#bbb494" strokeWidth="0.3"/>
        <text x="221" y="192" textAnchor="middle" fill="#222" fontSize="9.5" fontFamily="'Times New Roman',Georgia,serif" letterSpacing="0.3">про право на заняття адвокатською діяльністю</text>

        {/* Certificate number */}
        <text x="155" y="240" fill="#333" fontSize="14" fontFamily="'Times New Roman',Georgia,serif" fontStyle="italic">№</text>
        <line x1="175" y1="244" x2="280" y2="244" stroke="#888" strokeWidth="0.4"/>
        <text x="195" y="242" fill="#111" fontSize="24" fontFamily="'Times New Roman',Georgia,serif" fontStyle="italic">1514</text>

        {/* ===== RIGHT PAGE ===== */}
        <rect x="448" y="12" width="420" height="316" rx="2" fill="#d6d0bc"/>
        <rect x="451" y="15" width="414" height="310" rx="1" fill="#e8e3d3"/>
        <rect x="451" y="15" width="414" height="310" rx="1" fill="url(#gridPattern)"/>

        {/* Right page header */}
        <text x="658" y="40" textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="9.5" fontWeight="700" fill="#111" letterSpacing="0.3">Відповідно до Закону України &quot;Про адвокатуру&quot;</text>

        {/* Name section */}
        <text x="468" y="60" fontFamily="'Times New Roman',Georgia,serif" fontSize="9" fill="#333">гр.</text>
        <text x="658" y="74" textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="14" fontStyle="italic" fill="#111">Жупинському Миколі Андрійовичу</text>
        <line x1="486" y1="78" x2="845" y2="78" stroke="#666" strokeWidth="0.4"/>
        <text x="658" y="87" textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="6" fill="#999">(прізвище, ім&apos;я, по батькові)</text>

        {/* Address section */}
        <text x="468" y="104" fontFamily="'Times New Roman',Georgia,serif" fontSize="9" fill="#333">який проживає</text>
        <text x="658" y="104" textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="13" fontStyle="italic" fill="#111">м. Харків</text>
        <line x1="560" y1="107" x2="845" y2="107" stroke="#666" strokeWidth="0.4"/>
        <text x="658" y="116" textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="6" fill="#999">(місце проживання)</text>

        {/* Address line 2 */}
        <text x="658" y="132" textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="12" fontStyle="italic" fill="#111">вул. Матюшенко, 3, кв. 124</text>
        <line x1="468" y1="136" x2="845" y2="136" stroke="#666" strokeWidth="0.4"/>

        {/* Rights statement */}
        <text x="468" y="156" fontFamily="'Times New Roman',Georgia,serif" fontSize="10" fill="#111">має право на заняття адвокатською діяльністю.</text>
        <line x1="468" y1="160" x2="845" y2="160" stroke="#bbb494" strokeWidth="0.2"/>

        {/* Basis */}
        <text x="488" y="180" fontFamily="'Times New Roman',Georgia,serif" fontSize="9" fill="#111" fontStyle="italic">Підстава:</text>
        <text x="545" y="180" fontFamily="'Times New Roman',Georgia,serif" fontSize="8.5" fill="#222"> рішення Харківської обласної кваліфікаційно-</text>
        <text x="468" y="192" fontFamily="'Times New Roman',Georgia,serif" fontSize="8.5" fill="#222">дисциплінарної комісії адвокатури від</text>
        <text x="680" y="192" fontFamily="'Times New Roman',Georgia,serif" fontSize="9" fontStyle="italic" fill="#111">13.02.2008</text>
        <text x="740" y="192" fontFamily="'Times New Roman',Georgia,serif" fontSize="8.5" fill="#222">№</text>
        <text x="753" y="192" fontFamily="'Times New Roman',Georgia,serif" fontSize="9" fontStyle="italic" fill="#111">18</text>
        <line x1="670" y1="195" x2="730" y2="195" stroke="#666" strokeWidth="0.3"/>
        <line x1="748" y1="195" x2="778" y2="195" stroke="#666" strokeWidth="0.3"/>

        {/* Head of commission - left column */}
        <text x="468" y="218" fontFamily="'Times New Roman',Georgia,serif" fontSize="8.5" fontWeight="700" fill="#111">Голова Харківської обласної</text>
        <text x="468" y="230" fontFamily="'Times New Roman',Georgia,serif" fontSize="8.5" fontWeight="700" fill="#111">кваліфікаційно-дисциплінарної</text>
        <text x="468" y="242" fontFamily="'Times New Roman',Georgia,serif" fontSize="8.5" fontWeight="700" fill="#111">комісії адвокатури</text>

        {/* Name right-aligned - Ю.І. ГОЛЯНД */}
        <text x="830" y="236" textAnchor="end" fontFamily="'Times New Roman',Georgia,serif" fontSize="10" fontWeight="700" fill="#111">Ю.І. ГОЛЯНД</text>

        {/* ===== SIGNATURE - realistic flowing cursive ===== */}
        <g opacity="0.8">
          {/* Initial loops */}
          <path d="M670 228 Q674 218 680 224 Q684 228 688 222 Q691 218 694 224" stroke="#1a1a2e" strokeWidth="0.7" fill="none" strokeLinecap="round"/>
          {/* Long sweeping line to the right */}
          <path d="M694 224 Q700 230 710 222 Q718 216 726 224 Q732 230 742 220 Q752 212 762 222 Q770 228 780 220 L790 216" stroke="#1a1a2e" strokeWidth="0.6" fill="none" strokeLinecap="round"/>
          {/* Underline sweep */}
          <path d="M672 232 Q710 236 760 230 Q790 226 810 228" stroke="#1a1a2e" strokeWidth="0.5" fill="none" strokeLinecap="round"/>
          {/* Small tail */}
          <path d="M808 228 Q812 224 816 228" stroke="#1a1a2e" strokeWidth="0.4" fill="none" strokeLinecap="round"/>
        </g>

        {/* Date line */}
        <text x="468" y="276" fontFamily="'Times New Roman',Georgia,serif" fontSize="8.5" fill="#111">&laquo;</text>
        <text x="477" y="276" fontFamily="'Times New Roman',Georgia,serif" fontSize="9" fontStyle="italic" fill="#111">16</text>
        <text x="492" y="276" fontFamily="'Times New Roman',Georgia,serif" fontSize="8.5" fill="#111">&raquo;</text>
        <text x="505" y="276" fontFamily="'Times New Roman',Georgia,serif" fontSize="9" fontStyle="italic" fill="#111">02</text>
        <line x1="500" y1="279" x2="525" y2="279" stroke="#666" strokeWidth="0.3"/>
        <text x="534" y="276" fontFamily="'Times New Roman',Georgia,serif" fontSize="9" fontStyle="italic" fill="#111">2008</text>
        <line x1="530" y1="279" x2="570" y2="279" stroke="#666" strokeWidth="0.3"/>
        <text x="575" y="276" fontFamily="'Times New Roman',Georgia,serif" fontSize="8.5" fill="#111">року</text>

        {/* ===== LARGE REALISTIC ROUND STAMP ===== */}
        {/* Stamp rendered at native size 200x200, then scaled+placed via transform */}
        <g transform="translate(530, 265) scale(0.52)" opacity="0.38" filter="url(#stampFilter)">
          {/* Outer rings */}
          <circle cx="0" cy="0" r="90" fill="none" stroke="#2a4c88" strokeWidth="5"/>
          <circle cx="0" cy="0" r="83" fill="none" stroke="#2a4c88" strokeWidth="2"/>
          <circle cx="0" cy="0" r="79" fill="none" stroke="#2a4c88" strokeWidth="1"/>

          {/* Top arc — ОБЛАСНА КВАЛІФІКАЦІЙНО-ДИСЦИПЛІНАРНА */}
          <path id="sTop" d="M -78,0 A 78,78 0 0,1 78,0" fill="none"/>
          <text fontSize="10.5" fill="#2a4c88" fontFamily="Arial,Helvetica,sans-serif" fontWeight="700" letterSpacing="2.5">
            <textPath href="#sTop" startOffset="50%" textAnchor="middle">ОБЛАСНА КВАЛІФІКАЦІЙНО-ДИСЦИПЛІНАРНА</textPath>
          </text>

          {/* Top inner arc — КОМІСІЯ АДВОКАТУРИ */}
          <path id="sTopIn" d="M -64,0 A 64,64 0 0,1 64,0" fill="none"/>
          <text fontSize="9.5" fill="#2a4c88" fontFamily="Arial,Helvetica,sans-serif" fontWeight="700" letterSpacing="2">
            <textPath href="#sTopIn" startOffset="50%" textAnchor="middle">КОМІСІЯ АДВОКАТУРИ</textPath>
          </text>

          {/* Bottom arc — ХАРКІВСЬКА */}
          <path id="sBot" d="M -78,6 A 78,78 0 0,0 78,6" fill="none"/>
          <text fontSize="10.5" fill="#2a4c88" fontFamily="Arial,Helvetica,sans-serif" fontWeight="700" letterSpacing="3">
            <textPath href="#sBot" startOffset="50%" textAnchor="middle">ХАРКІВСЬКА</textPath>
          </text>

          {/* Bottom inner arc — * УКРАЇНА * */}
          <path id="sBotIn" d="M -58,4 A 58,58 0 0,0 58,4" fill="none"/>
          <text fontSize="9" fill="#2a4c88" fontFamily="Arial,Helvetica,sans-serif" fontWeight="700" letterSpacing="2.5">
            <textPath href="#sBotIn" startOffset="50%" textAnchor="middle">* УКРАЇНА *</textPath>
          </text>

          {/* Star separators at 3 and 9 o'clock */}
          <circle cx="-82" cy="3" r="3" fill="#2a4c88"/>
          <circle cx="82" cy="3" r="3" fill="#2a4c88"/>

          {/* Inner ring */}
          <circle cx="0" cy="0" r="34" fill="none" stroke="#2a4c88" strokeWidth="2"/>
          <circle cx="0" cy="0" r="30" fill="none" stroke="#2a4c88" strokeWidth="0.8"/>

          {/* Shield + Trident in center */}
          <g transform="translate(-7, -11.5) scale(0.06)">
            {/* Mini shield */}
            <path d={shieldPath} fill="none" stroke="#2a4c88" strokeWidth="8"/>
            {/* Mini trident */}
            <path fill="#2a4c88" d="m 121 1 c -9.32 10.58 -15 24.42 -15 39.62 0.55 33.37 4.64 66.7 5 100 0.74 31.1 -8.58 60.3 -19.92 88.8 -3.78 7.87 -7.86 15.57 -11.95 23.29 l -12 -2.42 c -10.83 -2.16 -17.87 -12.69 -15.7 -23.52 1.89 -9.47 10.23 -16.1 19.53 -16.1 l 4.38 0.47 l -9.77 -81.6 c -3.19 -36.3 -21.93 -68.2 -49.5 -88.9 -4.74 -3.56 -9.77 -6.82 -15 -9.69 v 289.7 h 66.88 c 5 27.1 19.94 50.8 40.94 67 4.99 3.44 9.18 7.98 12.19 13.28 3 -5.3 7.19 -9.84 12.19 -13.28 21 -16.24 35.94 -39.89 40.94 -67 h 66.88 v -289.7 c -5.23 2.87 -10.26 6.13 -15 9.69 -27.6 20.73 -46.3 52.6 -49.5 88.9 l -9.77 81.6 l 4.38 -0.47 c 9.3 0.04 17.64 6.62 19.53 16.1 2.16 10.83 -4.88 21.35 -15.7 23.52 l -12 2.42 c -4.09 -7.71 -8.18 -15.41 -11.95 -23.29 -11.35 -28.48 -20.67 -57.68 -19.93 -88.8 0.36 -33.4 4.45 -66.7 5 -100 0 -15.2 -5.68 -29 -15 -39.62 z m -100 71.7 c 12.94 15.19 21.63 34.1 24.2 54.93 l 8 67.3 c -10.25 5.1 -18 14.46 -20.94 25.79 h -11.33 v -148 z m 200 0 v 148 h -11.33 c -2.92 -11.32 -10.69 -20.68 -20.94 -25.79 l 8 -67.3 c 2.59 -20.81 11.28 -39.74 24.2 -54.94 z m -100 135.3 c 5.37 17.57 12.76 34.3 21.95 49.78 -8.74 2.65 -16.34 7.81 -21.95 14.76 -5.61 -6.95 -13.21 -12.1 -21.95 -14.77 9.19 -15.51 16.58 -32.2 21.95 -49.77 z m -100 32.74 h 11.33 c 3.57 13.81 14.35 24.71 28 28.52 l 9.61 2.19 c -2.57 9.32 -3.98 19.1 -3.98 29.3 h -45 v -60 z m 188.7 0 h 11.33 v 60 h -45 c 0 -10.14 -1.41 -19.97 -3.98 -29.3 l 9.61 -2.19 c 13.7 -3.81 24.47 -14.72 28 -28.52 z m -120.2 35.3 c 12.13 1.71 21.48 12.1 21.48 24.69 h -25 c 0 -8.57 1.27 -16.84 3.52 -24.69 z m 62.97 0 c 2.25 7.85 3.52 16.1 3.52 24.69 h -25 c 0 -12.61 9.35 -22.98 21.48 -24.69 z m -64.2 44.7 h 22.73 v 42.1 c -11 -11.55 -19 -26 -22.73 -42.1 z m 42.73 0 h 22.73 c -3.68 16.1 -11.7 30.57 -22.73 42.1 v -42.1 z"/>
        </g>
      </g>

        {/* М.П. directly under stamp center */}
        <text x="530" y="318" textAnchor="middle" fontFamily="'Times New Roman',Georgia,serif" fontSize="8" fontWeight="700" fill="#444">М.П.</text>

        {/* ===== SPINE ===== */}
        <line x1="440" y1="6" x2="440" y2="334" stroke="#12264e" strokeWidth="3"/>
        <line x1="442" y1="6" x2="442" y2="334" stroke="#1e3a6e" strokeWidth="0.5"/>
      </svg>
    </div>
  );
}
