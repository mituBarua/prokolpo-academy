type P = { color?: string; size?: number };

const base = (size: number, color: string) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: color,
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const ChatIcon = ({ color = "currentColor", size = 20 }: P) => (
  <svg {...base(size, color)} strokeWidth={2}>
    <path d="M21 11.5a8.4 8.4 0 01-12.3 7.5L3 21l2-5.5A8.4 8.4 0 1121 11.5z" />
  </svg>
);
export const PlanIcon = ({ color = "#7E1F78", size = 26 }: P) => (
  <svg {...base(size, color)}>
    <rect x="3" y="3" width="18" height="18" rx="1" />
    <path d="M3 12h9v9M12 3v5M16 12h5" />
  </svg>
);
export const CubeIcon = ({ color = "#7E1F78", size = 26 }: P) => (
  <svg {...base(size, color)}>
    <path d="M12 2l9 5v10l-9 5-9-5V7z" />
    <path d="M12 22V12M21 7l-9 5-9-5" />
  </svg>
);
export const SunIcon = ({ color = "#7E1F78", size = 26 }: P) => (
  <svg {...base(size, color)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
  </svg>
);
export const PinIcon = ({ color = "#7E1F78", size = 26 }: P) => (
  <svg {...base(size, color)}>
    <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const HouseIcon = ({ color = "#7E1F78", size = 26 }: P) => (
  <svg {...base(size, color)}>
    <path d="M3 21h18M5 21V9l7-5 7 5v12" />
    <path d="M10 21v-6h4v6" />
  </svg>
);
export const BagIcon = ({ color = "#FFFFFF", size = 26 }: P) => (
  <svg {...base(size, color)}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 13h18" />
  </svg>
);
export const PhoneIcon = ({ color = "#F3B4D0", size = 22 }: P) => (
  <svg {...base(size, color)}>
    <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.5c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z" />
  </svg>
);
export const MailIcon = ({ color = "#F3B4D0", size = 22 }: P) => (
  <svg {...base(size, color)}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 6l-10 7L2 6" />
  </svg>
);
