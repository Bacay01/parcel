// A delivery rider seen from above, built in code from simple shapes. Faces up.
// `steerRef` lets the splash turn the handlebar and arms into each bend.
const RED = "#e8334a";
const SHADE = "#a3172c";
const INK = "#24232a";

function Arm({ side }) {
  // shoulder → elbow arch → glove on the handlebar
  const d = side === "l" ? "M20.5 44 C 15.5 39, 12 32, 13 24.5" : "M39.5 44 C 44.5 39, 48 32, 47 24.5";
  return (
    <>
      <path d={d} fill="none" stroke={SHADE} strokeWidth="7" strokeLinecap="round" transform="translate(0.9 0.9)" />
      <path d={d} fill="none" stroke={RED} strokeWidth="6.4" strokeLinecap="round" />
    </>
  );
}

export default function Rider({ scale = 1, steerRef, x, y }) {
  return (
    <svg x={x} y={y} width={60 * scale} height={100 * scale} viewBox="0 0 60 100" style={{ overflow: "visible", filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.18))" }} aria-hidden>
      {/* delivery box in its red carrier */}
      <rect x="15.5" y="66" width="29" height="29" rx="6.5" fill={RED} />
      <rect x="16.5" y="68" width="27" height="28" rx="6" fill={SHADE} opacity="0.35" />
      <rect x="18" y="67.5" width="24" height="25" rx="5" fill="#fff" stroke="#d3d3d9" strokeWidth="1.1" />

      {/* seat */}
      <rect x="22.5" y="60" width="15" height="9" rx="3.5" fill={SHADE} />

      {/* the bike under him, between the arms */}
      <rect x="24" y="19" width="12" height="24" rx="5" fill={INK} />

      {/* front, handlebar, gloves and arms all steer together */}
      <g ref={steerRef} style={{ transformOrigin: "30px 44px", transformBox: "view-box" }}>
        <rect x="27.2" y="2" width="5.6" height="12" rx="2.8" fill={INK} />
        <ellipse cx="30.6" cy="17.6" rx="6.4" ry="5.6" fill={SHADE} />
        <ellipse cx="30" cy="17" rx="6.2" ry="5.4" fill={RED} />
        <circle cx="30" cy="16.4" r="2.9" fill="#fff" />
        <line x1="12" y1="22.5" x2="48" y2="22.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <Arm side="l" />
        <Arm side="r" />
        <circle cx="12.5" cy="22.5" r="3.7" fill="#fff" stroke={INK} strokeWidth="1.4" />
        <circle cx="47.5" cy="22.5" r="3.7" fill="#fff" stroke={INK} strokeWidth="1.4" />
      </g>

      {/* body: round red shoulders with a shadow edge */}
      <rect x="17.8" y="38" width="25.6" height="28" rx="12" fill={SHADE} />
      <rect x="17" y="36.8" width="25" height="27.5" rx="11.5" fill={RED} />

      {/* helmet */}
      <circle cx="30.3" cy="47" r="8.4" fill="#000" opacity="0.12" />
      <circle cx="29.5" cy="46.2" r="8.4" fill="#fff" stroke="#e4e4e9" strokeWidth="0.9" />
    </svg>
  );
}
