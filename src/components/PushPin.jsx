export default function PushPin({ color = "#D64545" }) {
  return (
    <svg
      width="22"
      height="26"
      viewBox="0 0 22 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_3px_2px_rgba(0,0,0,0.35)]"
    >
      <ellipse cx="11" cy="23.5" rx="3" ry="1.2" fill="rgba(0,0,0,0.25)" />
      <line x1="11" y1="10" x2="11" y2="22" stroke="#8A8A8A" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="11" cy="9" r="8" fill={color} stroke="rgba(0,0,0,0.18)" strokeWidth="1" />
      <circle cx="8.2" cy="6.2" r="2.1" fill="rgba(255,255,255,0.45)" />
    </svg>
  );
}
