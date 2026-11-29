export default function SeawionLogo({ variant = 'light', className = '' }) {
  const wordColor = variant === 'dark' ? '#FFFFFF' : '#009E38';
  const subColor = variant === 'dark' ? '#A7F3D0' : '#0F172A';
  const lineColor = variant === 'dark' ? 'rgba(167,243,208,0.45)' : 'rgba(15,23,42,0.35)';

  return (
    <svg
      viewBox="0 0 280 62"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="SEAWION ENGINEERING"
    >
      {/* Signature Orange Dot above 'I' */}
      <circle cx="177.5" cy="9.5" r="5.5" fill="#F59E0B" />

      {/* S */}
      <path
        d="M8 31.5H27.5C30.8 31.5 33 29.5 33 26.8C33 24.2 30.8 22.5 27.5 22.5H15C10.2 22.5 7 19.5 7 15.2C7 10.8 10.4 7.8 15.4 7.8H35.5V13.4H16.2C14 13.4 12.6 14.3 12.6 15.8C12.6 17.3 14 18.1 16.2 18.1H28.5C34.2 18.1 38.6 21.3 38.6 26.8C38.6 32.5 34.1 37 28.1 37H8V31.5Z"
        fill={wordColor}
      />
      {/* E */}
      <path
        d="M45.5 7.8H74V13.5H51.8V19.6H71V25.1H51.8V31.3H74.5V37H45.5V7.8Z"
        fill={wordColor}
      />
      {/* A (Chevron arch matching brand wordmark) */}
      <path
        d="M79 37L95.2 7.8H102.3L118.5 37H111.5L98.7 13.8L86 37H79Z"
        fill={wordColor}
      />
      {/* W */}
      <path
        d="M121.5 7.8H128.4L135.8 27.8L143.6 9.5H149.2L157 27.8L164.4 7.8H171.2L159.8 37H153.6L146.4 20.1L139.2 37H133L121.5 7.8Z"
        fill={wordColor}
      />
      {/* I (Stem under orange dot) */}
      <rect x="174.2" y="16.8" width="6.6" height="20.2" rx="1" fill={wordColor} />
      {/* O */}
      <path
        d="M198 7.8H219C226.4 7.8 231.5 12.9 231.5 22.4C231.5 31.9 226.4 37 219 37H198C190.6 37 185.5 31.9 185.5 22.4C185.5 12.9 190.6 7.8 198 7.8ZM198.5 13.6C194.2 13.6 191.8 16.8 191.8 22.4C191.8 28 194.2 31.2 198.5 31.2H218.5C222.8 31.2 225.2 28 225.2 22.4C225.2 16.8 222.8 13.6 218.5 13.6H198.5Z"
        fill={wordColor}
      />
      {/* N */}
      <path
        d="M238.5 37V7.8H244.8L265.2 27.7V7.8H271.5V37H265.2L244.8 17.1V37H238.5Z"
        fill={wordColor}
      />

      {/* ENGINEERING Subtitle with flanking architectural rules */}
      <line x1="8" y1="51.5" x2="54" y2="51.5" stroke={lineColor} strokeWidth="1.2" />
      <text
        x="140"
        y="55"
        textAnchor="middle"
        fill={subColor}
        fontFamily="Plus Jakarta Sans, Inter, sans-serif"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="5.2"
      >
        ENGINEERING
      </text>
      <line x1="226" y1="51.5" x2="272" y2="51.5" stroke={lineColor} strokeWidth="1.2" />
    </svg>
  );
}
