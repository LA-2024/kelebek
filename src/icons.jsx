function Icon({ size, viewBox = "0 0 24 24", strokeWidth = 2, stroke = "currentColor", children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function HeartIcon() {
  return (
    <Icon size={28} stroke="#C4593B">
      <path d="M12 20s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.65-7 10-7 10z" />
    </Icon>
  );
}

export function PlantIllustration() {
  return (
    <Icon size={104} viewBox="0 0 104 104" strokeWidth={3} stroke="#1F3A32">
      <g className="sun">
      <circle cx="74" cy="26" r="9" stroke="#C4593B" />
      <path
        d="M74 9v4M74 39v4M57 26h4M87 26h4M62 14l3 3M83 35l3 3M86 14l-3 3M65 35l-3 3"
        stroke="#C4593B"
      />
      </g>
      <path d="M34 72h36l-4 22H38z" />
      <g className="sprout">
      <path d="M52 72V50" />
      <path d="M52 58c-14 0-20-8-20-18 12 0 20 6 20 18z" />
      <path d="M52 52c0-12 7-18 18-18 0 10-6 18-18 18z" />
      </g>
    </Icon>
  );
}

export function ButterflyIcon() {
  return (
    <Icon size={28}>
      <g className="wings">
        <path d="M12 12C9 5 3 4 3 8s4 5 9 4c-5 0-7 3-5 6s5 0 5-6z" />
        <path d="M12 12c3-7 9-8 9-4s-4 5-9 4c5 0 7 3 5 6s-5 0-5-6z" />
      </g>
      <path d="M12 9v8M12 9l-2-3M12 9l2-3" />
    </Icon>
  );
}

export function MoonIcon() {
  return (
    <Icon size={32}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </Icon>
  );
}

export function CupIcon() {
  return (
    <Icon size={32}>
      <path d="M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17" />
      <path d="M8 3c-1 1 1 2 0 4M12 3c-1 1 1 2 0 4" />
    </Icon>
  );
}

export function SunIcon() {
  return (
    <Icon size={32}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </Icon>
  );
}
