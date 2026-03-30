export default function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Shield */}
      <path
        d="M24 2L4 10V22C4 34.36 12.64 45.82 24 48C35.36 45.82 44 34.36 44 22V10L24 2Z"
        fill="#1e3a5f"
        stroke="#2563eb"
        strokeWidth="1.5"
      />
      {/* Inner shield highlight */}
      <path
        d="M24 5L7 12V22C7 32.82 14.52 42.84 24 45.2C33.48 42.84 41 32.82 41 22V12L24 5Z"
        fill="#1e40af"
      />
      {/* Scale pillar */}
      <line x1="24" y1="13" x2="24" y2="34" stroke="white" strokeWidth="2" strokeLinecap="round" />
      {/* Scale base */}
      <line x1="19" y1="34" x2="29" y2="34" stroke="white" strokeWidth="2" strokeLinecap="round" />
      {/* Scale beam */}
      <line x1="14" y1="17" x2="34" y2="17" stroke="white" strokeWidth="2" strokeLinecap="round" />
      {/* Scale top */}
      <circle cx="24" cy="13" r="2" fill="white" />
      {/* Left pan */}
      <path d="M14 17L11 25H17L14 17Z" fill="white" fillOpacity="0.9" />
      <path d="M10 25Q14 28 18 25" stroke="white" strokeWidth="1.5" fill="none" />
      {/* Right pan */}
      <path d="M34 17L31 25H37L34 17Z" fill="white" fillOpacity="0.9" />
      <path d="M30 25Q34 28 38 25" stroke="white" strokeWidth="1.5" fill="none" />
    </svg>
  );
}
