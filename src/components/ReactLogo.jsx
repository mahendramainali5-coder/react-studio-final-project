// Original REACT STUDIO orbital SVG emblem

function ReactLogo({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#0B1120" />
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="14.5"
        stroke="#22D3EE"
        strokeOpacity="0.4"
        strokeWidth="2"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="21"
        ry="8.5"
        stroke="#38BDF8"
        strokeWidth="2.4"
        transform="rotate(-30 32 32)"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="21"
        ry="8.5"
        stroke="#818CF8"
        strokeWidth="2.4"
        transform="rotate(30 32 32)"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="21"
        ry="8.5"
        stroke="#22D3EE"
        strokeWidth="2.4"
        transform="rotate(90 32 32)"
      />
      <circle cx="32" cy="32" r="4.8" fill="#22D3EE" />
    </svg>
  );
}

export default ReactLogo;
