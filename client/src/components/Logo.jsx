function Logo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect width="32" height="32" rx="8" fill="#4f8ef7" fillOpacity="0.15" />
      <path
        d="M8 12h16M8 16h12M8 20h8"
        stroke="#4f8ef7"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="24" cy="20" r="3" fill="#4f8ef7" />
    </svg>
  );
}

export default Logo;
