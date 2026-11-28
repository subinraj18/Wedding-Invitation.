import { useEffect, useState } from "react";
import "./EnvelopeSplash.css";

function useViewport() {
  const [size, setSize] = useState(() => ({
    w: typeof window !== "undefined" ? window.innerWidth : 1280,
    h: typeof window !== "undefined" ? window.innerHeight : 720,
  }));

  useEffect(() => {
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() =>
        setSize({ w: window.innerWidth, h: window.innerHeight })
      );
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  return size;
}

/* Inline seamless cotton-paper grain tile (cached once by browser for 60fps mobile animation) */
const COTTON_GRAIN_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.14'/%3E%3C/svg%3E";

/* Elaborate symmetrical European corner scrollwork (drawn in top-left 0..120 space) */
function CornerFlourish({ transform, goldId, filterId }) {
  return (
    <g
      transform={transform}
      fill="none"
      stroke={`url(#${goldId})`}
      strokeLinecap="round"
      strokeLinejoin="round"
      filter={filterId ? `url(#${filterId})` : undefined}
    >
      {/* Corner fan / acanthus crest */}
      <path
        d="M 4 4 C 14 4, 24 8, 30 16 C 24 22, 16 24, 10 20 C 6 16, 4 10, 4 4 Z"
        fill={`url(#${goldId})`}
        fillOpacity="0.22"
        strokeWidth="1.2"
      />
      <path d="M 5 5 C 15 11, 21 17, 29 29" strokeWidth="1.15" />

      {/* Symmetrical primary baroque scrolls along top & left edges */}
      {[false, true].map((mirrored) => (
        <g
          key={mirrored ? "v" : "h"}
          transform={mirrored ? "rotate(90) scale(1 -1)" : undefined}
        >
          {/* Main sweeping C-scroll */}
          <path
            d="M 10 6 C 28 3, 45 7, 56 17 C 63 23, 61 31, 53 31 C 47 31, 45 25, 49 22 C 52 20, 56 22, 55 26"
            strokeWidth="1.5"
          />
          {/* Secondary inner curl */}
          <path
            d="M 18 14 C 31 12, 41 18, 43 27 C 44 33, 38 36, 34 32 C 31 29, 34 25, 38 26"
            strokeWidth="1.15"
          />
          {/* Trailing horizontal scrollwork */}
          <path
            d="M 52 13 C 64 6, 78 6, 90 13 C 96 16, 95 22, 89 21 C 85 20, 85 15, 89 15"
            strokeWidth="1.25"
          />
          <path
            d="M 88 10 C 98 6, 108 7, 117 11"
            strokeWidth="0.95"
          />
          {/* Delicate botanical leaves */}
          <path
            d="M 27 8 C 32 2, 39 2, 42 6 C 37 9, 32 10, 27 8 Z"
            fill={`url(#${goldId})`}
            fillOpacity="0.38"
            strokeWidth="0.9"
          />
          <path
            d="M 65 9 C 70 4, 77 4, 80 8 C 75 11, 70 11, 65 9 Z"
            fill={`url(#${goldId})`}
            fillOpacity="0.32"
            strokeWidth="0.85"
          />
          <path
            d="M 38 19 C 44 16, 49 18, 50 22 C 45 23, 41 22, 38 19 Z"
            fill={`url(#${goldId})`}
            fillOpacity="0.3"
            strokeWidth="0.8"
          />
          {/* Fine accent dots & buds */}
          <g fill={`url(#${goldId})`} stroke="none">
            <circle cx="48" cy="9" r="1.4" />
            <circle cx="77" cy="14" r="1.25" />
            <circle cx="102" cy="12" r="1.2" />
            <circle cx="121" cy="11" r="1.1" />
          </g>
        </g>
      ))}
    </g>
  );
}

/* Graceful vintage filigree hugging the sloped edges of the top flap */
function EdgeFlourish({ transform, goldId, filterId }) {
  return (
    <g
      transform={transform}
      fill="none"
      stroke={`url(#${goldId})`}
      strokeLinecap="round"
      strokeLinejoin="round"
      filter={filterId ? `url(#${filterId})` : undefined}
    >
      {/* Center botanical fleur-de-lis crest */}
      <path
        d="M 0 -3 C -4.5 -14, -3.5 -25, 0 -32 C 3.5 -25, 4.5 -14, 0 -3 Z"
        fill={`url(#${goldId})`}
        fillOpacity="0.58"
        strokeWidth="1"
      />
      <path
        d="M -3 -5 C -11 -13, -15 -20, -13 -25 C -7.5 -21, -4.5 -13, -3 -5 Z"
        fill={`url(#${goldId})`}
        fillOpacity="0.38"
        strokeWidth="0.9"
      />
      <path
        d="M 3 -5 C 11 -13, 15 -20, 13 -25 C 7.5 -21, 4.5 -13, 3 -5 Z"
        fill={`url(#${goldId})`}
        fillOpacity="0.38"
        strokeWidth="0.9"
      />
      <circle cx="0" cy="-35.5" r="1.4" fill={`url(#${goldId})`} stroke="none" />

      {/* Mirrored tapering scrolls flanking the crest */}
      {[-1, 1].map((dir) => (
        <g key={dir} transform={`scale(${dir} 1)`}>
          <path
            d="M 5 -3 C 17 -3, 24 -17, 38 -16 C 47 -15, 48 -6, 41 -4 C 36 -3, 34 -9, 38 -11"
            strokeWidth="1.4"
          />
          <path
            d="M 16 -7 C 21 -18, 29 -23, 36 -21"
            strokeWidth="1"
          />
          <path
            d="M 44 -5 C 55 -3, 64 -14, 77 -12 C 85 -11, 86 -4, 80 -3 C 76 -2, 75 -7, 79 -8"
            strokeWidth="1.15"
          />
          <path
            d="M 83 -4 C 94 -3, 104 -8, 115 -4"
            strokeWidth="0.95"
          />
          {/* Tapered filigree leaves */}
          <path
            d="M 22 -14 C 26 -19, 32 -20, 34 -17 C 30 -14, 25 -13, 22 -14 Z"
            fill={`url(#${goldId})`}
            fillOpacity="0.38"
            strokeWidth="0.8"
          />
          <path
            d="M 55 -10 C 60 -15, 66 -15, 68 -12 C 63 -10, 59 -9, 55 -10 Z"
            fill={`url(#${goldId})`}
            fillOpacity="0.32"
            strokeWidth="0.8"
          />
          <g fill={`url(#${goldId})`} stroke="none">
            <circle cx="49" cy="-14" r="1.35" />
            <circle cx="92" cy="-9" r="1.15" />
            <circle cx="120" cy="-3.5" r="1.15" />
          </g>
        </g>
      ))}
    </g>
  );
}

/* Miniature matching champagne-gold ornament for TAP TO OPEN */
function TapOrnament({ flip = false }) {
  return (
    <svg
      className={`env-tap-orn${flip ? " env-flip" : ""}`}
      width="24"
      height="12"
      viewBox="0 0 24 12"
      aria-hidden="true"
    >
      <path
        d="M 2 6 C 7 6, 10 2, 15 2.5 C 18 2.8, 18.5 5.5, 16 6 C 18.5 6.5, 18 9.2, 15 9.5 C 10 10, 7 6, 2 6 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <circle cx="21" cy="6" r="1.2" fill="currentColor" />
    </svg>
  );
}

/* Mirror-symmetric scalloped wax outline: identical left/right and top/bottom */
function buildWaxOutline(cx, cy, R) {
  const N = 160;
  const pts = Array.from({ length: N }, (_, i) => {
    const t = (i / N) * Math.PI * 2;
    const wob =
      1 + 0.016 * Math.cos(4 * t) + 0.013 * Math.cos(12 * t) + 0.011 * Math.cos(24 * t);
    return [cx + Math.cos(t) * R * wob, cy + Math.sin(t) * R * wob];
  });
  const f = (n) => n.toFixed(2);
  let d = `M ${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < N; i++) {
    const p0 = pts[(i - 1 + N) % N];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % N];
    const p3 = pts[(i + 2) % N];
    d += ` C ${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)}, ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)}, ${f(p2[0])} ${f(p2[1])}`;
  }
  return `${d} Z`;
}

const WAX_PATH = buildWaxOutline(120, 120, 104);
const MONO_FONT = "'Cinzel Decorative', 'Cinzel', Georgia, serif";

/* Left laurel branch (the right one is its mirror). Angles are screen degrees, 90 = straight down */
const polar = (deg, r) => [
  120 + Math.cos((deg * Math.PI) / 180) * r,
  120 + Math.sin((deg * Math.PI) / 180) * r,
];
const LAUREL_STEM = (() => {
  const [x1, y1] = polar(125, 51);
  const [x2, y2] = polar(236, 51);
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A 51 51 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
})();
const LAUREL_LEAVES = Array.from({ length: 8 }, (_, k) => {
  const deg = 125 + k * 15;
  const [x, y] = polar(deg, 51 + (k % 2 ? 2.2 : -2.2));
  return { x, y, rot: deg + (k % 2 ? 34 : -34) };
});

/* Realistic Multi-Layered Melted Burgundy Wax Seal with Embossed Antique-Gold S & A */
function WaxSeal({ size }) {
  return (
    <svg
      className="env-seal-svg"
      width={size}
      height={size}
      viewBox="0 0 240 240"
      aria-hidden="true"
    >
      <defs>
        {/* Main deep wine-burgundy poured wax body lit from upper-left */}
        <radialGradient id="ws-body" cx="34%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#8d1e30" />
          <stop offset="28%" stopColor="#6a1221" />
          <stop offset="65%" stopColor="#480914" />
          <stop offset="92%" stopColor="#2e040b" />
          <stop offset="100%" stopColor="#220207" />
        </radialGradient>

        {/* Secondary translucent cherry-wine sheen inside outer wax lobes */}
        <radialGradient id="ws-translucency" cx="28%" cy="24%" r="58%">
          <stop offset="0%" stopColor="#ba394d" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#6c1221" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#200207" stopOpacity="0.35" />
        </radialGradient>

        {/* Raised circular wax lip (bright catchlight top-left, deep shadow bottom-right) */}
        <linearGradient id="ws-rim" x1="16%" y1="14%" x2="86%" y2="86%">
          <stop offset="0%" stopColor="#cf6475" stopOpacity="0.72" />
          <stop offset="24%" stopColor="#7f1829" stopOpacity="0.3" />
          <stop offset="55%" stopColor="#460913" stopOpacity="0.15" />
          <stop offset="85%" stopColor="#220308" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#140104" stopOpacity="0.82" />
        </linearGradient>

        {/* Recessed stamped center disc (darker top-left inner shadow, warmer lower-right catchlight) */}
        <radialGradient id="ws-well" cx="62%" cy="64%" r="70%">
          <stop offset="0%" stopColor="#681422" />
          <stop offset="52%" stopColor="#4c0b16" />
          <stop offset="86%" stopColor="#35060e" />
          <stop offset="100%" stopColor="#240308" />
        </radialGradient>

        {/* Inner rim wall shadow inside the stamped recess */}
        <linearGradient id="ws-well-inner" x1="15%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#180105" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#3a0710" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#a73c4d" stopOpacity="0.45" />
        </linearGradient>

        {/* Antique champagne-gold foil gradient for the embossed monogram */}
        <linearGradient id="ws-gold" x1="14%" y1="12%" x2="86%" y2="88%">
          <stop offset="0%" stopColor="#f9edd0" />
          <stop offset="24%" stopColor="#dfc488" />
          <stop offset="52%" stopColor="#b48f4d" />
          <stop offset="78%" stopColor="#e6cf98" />
          <stop offset="100%" stopColor="#8d6a2e" />
        </linearGradient>

        {/* Subtle warm-gold highlight edge for embossed depth */}
        <linearGradient id="ws-gold-hi" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff8e3" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#e2c88d" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#6e4e1c" stopOpacity="0.1" />
        </linearGradient>

        {/* Soft blur filters for organic wet-wax specular reflections */}
        <filter id="ws-gloss-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <filter id="ws-gloss-crisp" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.3" />
        </filter>

        {/* Embossed impression shadow into the burgundy wax */}
        <filter id="ws-emboss" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow
            dx="1.1"
            dy="1.6"
            stdDeviation="1.1"
            floodColor="#1a0206"
            floodOpacity="0.92"
          />
        </filter>

        {/* Organic micro-texture clipped to the wax silhouette */}
        <clipPath id="ws-puddle-clip">
          <path d={WAX_PATH} />
        </clipPath>
      </defs>

      {/* 1. Organic Hand-Poured Melted Wax Puddle */}
      <g clipPath="url(#ws-puddle-clip)">
        <rect x="0" y="0" width="240" height="240" fill="url(#ws-body)" />
        <rect x="0" y="0" width="240" height="240" fill="url(#ws-translucency)" />

        {/* Subtle organic pooling lobes & wax thickness contours */}
        <ellipse
          cx="82"
          cy="68"
          rx="62"
          ry="44"
          transform="rotate(-24 82 68)"
          fill="#9e2538"
          fillOpacity="0.18"
          filter="url(#ws-gloss-soft)"
        />
        <ellipse
          cx="172"
          cy="178"
          rx="58"
          ry="48"
          transform="rotate(-20 172 178)"
          fill="#1b0206"
          fillOpacity="0.34"
          filter="url(#ws-gloss-soft)"
        />

        {/* Soft wet-wax specular reflections on the poured outer edge */}
        <path
          d="M 46 60 C 58 37, 84 25, 118 22 C 142 20, 160 30, 174 39"
          fill="none"
          stroke="#e79aa7"
          strokeOpacity="0.38"
          strokeWidth="6.5"
          strokeLinecap="round"
          filter="url(#ws-gloss-soft)"
        />
        <path
          d="M 24 114 C 23 135, 31 154, 39 170"
          fill="none"
          stroke="#d9808f"
          strokeOpacity="0.24"
          strokeWidth="5"
          strokeLinecap="round"
          filter="url(#ws-gloss-soft)"
        />
        <path
          d="M 196 66 C 206 81, 211 98, 212 114"
          fill="none"
          stroke="#c86b7a"
          strokeOpacity="0.18"
          strokeWidth="4"
          strokeLinecap="round"
          filter="url(#ws-gloss-soft)"
        />
      </g>

      {/* Crisp dark organic outer edge definition */}
      <path d={WAX_PATH} fill="none" stroke="#240308" strokeOpacity="0.7" strokeWidth="1.2" />

      {/* 2. Thick Raised Circular Stamp Collar (3D Bezel) */}
      <circle
        cx="120"
        cy="120"
        r="83"
        fill="none"
        stroke="#220308"
        strokeOpacity="0.55"
        strokeWidth="11"
        filter="url(#ws-gloss-soft)"
      />
      <circle
        cx="120"
        cy="120"
        r="80"
        fill="none"
        stroke="url(#ws-rim)"
        strokeWidth="10"
      />

      {/* Glossy upper-left specular crescent on the raised wax ridge */}
      <path
        d="M 55 92 A 76 76 0 0 1 154 51"
        fill="none"
        stroke="#f3b6c0"
        strokeOpacity="0.42"
        strokeWidth="3.2"
        strokeLinecap="round"
        filter="url(#ws-gloss-crisp)"
      />
      <path
        d="M 183 152 A 76 76 0 0 1 124 196"
        fill="none"
        stroke="#cf7382"
        strokeOpacity="0.16"
        strokeWidth="2.5"
        strokeLinecap="round"
        filter="url(#ws-gloss-crisp)"
      />

      {/* 3. Recessed Stamped Center Well */}
      <circle
        cx="120"
        cy="120"
        r="73.5"
        fill="url(#ws-well)"
        stroke="url(#ws-well-inner)"
        strokeWidth="3.4"
      />

      {/* 4. Embossed antique champagne-gold engraving (mirror-symmetric left/right and top/bottom) */}
      <g filter="url(#ws-emboss)">
        {/* Gold rings + pearl border live in <SealRing /> so they can rotate on the GPU */}

        {/* Beaded stitch line along the raised collar */}
        <circle
          cx="120"
          cy="120"
          r="80"
          fill="none"
          stroke="url(#ws-gold)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray={`0.01 ${(2 * Math.PI * 80) / 72}`}
          opacity="0.85"
        />

        <g
          fill="none"
          stroke="url(#ws-gold)"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Laurel wreath: left branch, then its exact mirror on the right */}
          {[false, true].map((mirror) => (
            <g key={mirror ? "r" : "l"} transform={mirror ? "translate(240 0) scale(-1 1)" : undefined}>
              <path d={LAUREL_STEM} strokeWidth="0.9" />
              {LAUREL_LEAVES.map((l, i) => (
                <ellipse
                  key={i}
                  cx={l.x}
                  cy={l.y}
                  rx="1.9"
                  ry="5.4"
                  transform={`rotate(${l.rot} ${l.x} ${l.y})`}
                  fill="url(#ws-gold)"
                  fillOpacity="0.92"
                  strokeWidth="0.4"
                />
              ))}
              <circle cx="94.5" cy="75.8" r="1.7" fill="url(#ws-gold)" stroke="none" />
              <circle cx="96.1" cy="165" r="1.5" fill="url(#ws-gold)" stroke="none" />
            </g>
          ))}

          {/* Crown fleur above the monogram, and its mirror below */}
          {[
            "translate(120 97) scale(0.9)",
            "translate(120 144) scale(0.9 -0.9)",
          ].map((t) => (
            <g key={t} transform={t}>
              <path
                d="M 0 0 C -5 -7 -4 -14 0 -20 C 4 -14 5 -7 0 0 Z"
                fill="url(#ws-gold)"
                fillOpacity="0.88"
                strokeWidth="0.5"
              />
              {[-1, 1].map((s) => (
                <g key={s} transform={`scale(${s} 1)`}>
                  <path
                    d="M -1.5 -1 C -9 -3 -13 -9 -11 -15 C -6 -12 -3 -7 -1.5 -1 Z"
                    fill="url(#ws-gold)"
                    fillOpacity="0.62"
                    strokeWidth="0.5"
                  />
                  <path d="M -4 1 C -12 4 -19 2 -23 -4 C -26 -9 -22 -12 -19 -10 C -17 -8 -19 -6 -21 -7" />
                  <circle cx="-23.5" cy="-4.5" r="0.9" fill="url(#ws-gold)" stroke="none" />
                </g>
              ))}
              <circle cx="0" cy="-23.5" r="1.4" fill="url(#ws-gold)" stroke="none" />
              <path d="M -17 4 C -6 5.3 6 5.3 17 4" strokeWidth="0.9" />
              <path d="M 0 2 L 2.6 4 L 0 6 L -2.6 4 Z" fill="url(#ws-gold)" strokeWidth="0.4" />
            </g>
          ))}
        </g>

        {/* 5. Embossed monogram: S & A */}
        <g textAnchor="middle">
          <g transform="translate(-0.5 -0.55)" fill="url(#ws-gold-hi)">
            <text x="95" y="136" fontFamily={MONO_FONT} fontSize="44" fontWeight="700">S</text>
            <text x="145" y="136" fontFamily={MONO_FONT} fontSize="44" fontWeight="700">A</text>
          </g>
          <text x="95" y="136" fontFamily={MONO_FONT} fontSize="44" fontWeight="700" fill="url(#ws-gold)" stroke="#3a0710" strokeWidth="0.7" paintOrder="stroke">S</text>
          <text x="145" y="136" fontFamily={MONO_FONT} fontSize="44" fontWeight="700" fill="url(#ws-gold)" stroke="#3a0710" strokeWidth="0.7" paintOrder="stroke">A</text>
          <text
            x="120"
            y="129"
            fontFamily="'Cormorant Garamond', Georgia, serif"
            fontSize="24"
            fontStyle="italic"
            fontWeight="600"
            fill="url(#ws-gold)"
            stroke="#3b0710"
            strokeWidth="2.2"
            paintOrder="stroke"
          >
            &amp;
          </text>
        </g>
      </g>
    </svg>
  );
}

/* Rotating gold ring + petal border (separate layer => compositor-only rotation, no lag) */
function SealRing({ size }) {
  const steps = Array.from({ length: 28 }, (_, i) => i * (360 / 28));
  return (
    <svg
      className="env-seal-ring"
      width={size}
      height={size}
      viewBox="0 0 240 240"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wr-gold" x1="14%" y1="12%" x2="86%" y2="88%">
          <stop offset="0%" stopColor="#f9edd0" />
          <stop offset="24%" stopColor="#dfc488" />
          <stop offset="52%" stopColor="#b48f4d" />
          <stop offset="78%" stopColor="#e6cf98" />
          <stop offset="100%" stopColor="#8d6a2e" />
        </linearGradient>
      </defs>
      <g fill="none">
        <circle cx="120" cy="120" r="66.7" stroke="#2a050c" strokeOpacity="0.55" strokeWidth="3.2" />
        <circle cx="120" cy="120" r="66" stroke="url(#wr-gold)" strokeWidth="1.8" />
        <circle cx="120" cy="120" r="57.8" stroke="url(#wr-gold)" strokeWidth="0.8" strokeOpacity="0.8" />
      </g>
      <g fill="url(#wr-gold)">
        {Array.from({ length: 56 }, (_, i) => {
          const a = (i / 56) * Math.PI * 2;
          return (
            <circle key={i} cx={120 + Math.cos(a) * 70.4} cy={120 + Math.sin(a) * 70.4} r="0.95" />
          );
        })}
      </g>
      {steps.map((a) => (
        <g key={a} transform={`rotate(${a} 120 120)`}>
          <path
            d="M 120 55.5 C 122.3 57.3, 122.3 59.4, 120 61 C 117.7 59.4, 117.7 57.3, 120 55.5 Z"
            fill="url(#wr-gold)"
            stroke="#2a050c"
            strokeOpacity="0.45"
            strokeWidth="0.45"
          />
          <circle cx="120" cy="62.6" r="0.85" transform="rotate(6.43 120 120)" fill="url(#wr-gold)" />
        </g>
      ))}
    </svg>
  );
}

/* Twinkling gold sparkles drifting around the seal */
function Sparkles({ cx, cy, size }) {
  const dots = Array.from({ length: 14 }, (_, i) => {
    const ang = (i / 14) * Math.PI * 2 + (i % 2) * 0.22;
    const dist = size * (0.6 + ((i * 37) % 11) / 16);
    return {
      id: i,
      left: cx + Math.cos(ang) * dist,
      top: cy + Math.sin(ang) * dist,
      s: 7 + ((i * 5) % 9),
      delay: ((i * 7) % 14) * 0.26,
      dur: 2.4 + (i % 4) * 0.5,
    };
  });
  return (
    <div className="env-sparkles" aria-hidden="true">
      {dots.map((d) => (
        <i
          key={d.id}
          className="env-spark"
          style={{
            left: d.left,
            top: d.top,
            width: d.s,
            height: d.s,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.dur}s`,
          }}
        />
      ))}
    </div>
  );
}

/* Golden light flash + flying gold shards when the seal breaks */
function Burst({ cx, cy, size }) {
  const shards = Array.from({ length: 18 }, (_, i) => {
    const ang = ((i / 18) * 360 + (i % 2 ? 10 : 0)) * (Math.PI / 180);
    const dist = size * (1.0 + ((i * 53) % 7) / 7);
    return {
      id: i,
      dx: Math.cos(ang) * dist,
      dy: Math.sin(ang) * dist,
      s: 6 + (i % 4) * 2.5,
      delay: (i % 4) * 0.045,
    };
  });
  return (
    <div className="env-burst" style={{ left: cx, top: cy }} aria-hidden="true">
      <span className="env-burst-glow" style={{ width: size * 3.4, height: size * 3.4 }} />
      {shards.map((d) => (
        <i
          key={d.id}
          className="env-shard"
          style={{
            width: d.s,
            height: d.s,
            animationDelay: `${d.delay}s`,
            "--dx": `${d.dx}px`,
            "--dy": `${d.dy}px`,
          }}
        />
      ))}
    </div>
  );
}

export default function EnvelopeSplash({
  opened,
  onOpen,
  dateShort = "03 – 01 – 2027",
}) {
  const { w, h } = useViewport();
  const isPortrait = h > w;

  const cx = w / 2;
  const cy = isPortrait ? h * 0.475 : h * 0.49;

  // Fine, understated antique-gold double border inset
  const pad = Math.max(11, Math.min(w, h) * 0.024);
  const gap = Math.max(3.6, pad * 0.28);

  // Softly curved top flap geometry (rounded shoulders + soft curved tip)
  const topShoulderY = isPortrait ? h * 0.125 : h * 0.16;
  const topTipY = cy + (isPortrait ? h * 0.015 : h * 0.02);
  const topCornerR = isPortrait
    ? Math.min(w * 0.18, 76)
    : Math.min(h * 0.16, 98);
  const tipR = isPortrait ? Math.min(w * 0.08, 34) : Math.min(h * 0.07, 42);

  // Overlapping bottom flap geometry
  const botShoulderY = isPortrait ? h * 0.745 : h * 0.865;
  const botTipY = isPortrait ? cy - h * 0.04 : cy - h * 0.155;
  const botCornerR = isPortrait
    ? Math.min(w * 0.18, 78)
    : Math.min(h * 0.13, 80);

  // Parallel-inset path builder for the softly curved Top Flap
  const buildTopFlapPath = (inset) => {
    const dx = w / 2;
    const dy = topTipY - topShoulderY;
    const L = Math.hypot(dx, dy);

    const xL = inset;
    const xR = w - inset;
    const yT = inset;
    const yCorner = topShoulderY - (inset * (L - dy)) / dx;
    const yApex = topTipY - (inset * L) / dx;

    const r = Math.max(8, topCornerR - inset * 0.8);
    const rt = Math.max(6, tipR - inset * 0.45);
    const ux = dx / L;
    const uy = dy / L;

    return [
      `M ${xL} ${yT}`,
      `L ${xR} ${yT}`,
      `L ${xR} ${yCorner - r}`,
      `Q ${xR} ${yCorner} ${xR - r * ux} ${yCorner + r * uy}`,
      `L ${cx + rt * ux} ${yApex - rt * uy}`,
      `Q ${cx} ${yApex} ${cx - rt * ux} ${yApex - rt * uy}`,
      `L ${xL + r * ux} ${yCorner + r * uy}`,
      `Q ${xL} ${yCorner} ${xL} ${yCorner - r}`,
      "Z",
    ].join(" ");
  };

  // Parallel-inset path builder for the softly curved Bottom Flap
  const buildBottomFlapPath = (inset) => {
    const dx = w / 2;
    const dy = botShoulderY - botTipY;
    const L = Math.hypot(dx, dy);

    const xL = inset;
    const xR = w - inset;
    const yB = h - inset;
    const yCorner = botShoulderY + (inset * (L - dy)) / dx;
    const yApex = botTipY + (inset * L) / dx;

    const r = Math.max(8, botCornerR - inset * 0.8);
    const ux = dx / L;
    const uy = dy / L;

    return [
      `M ${xL} ${yB}`,
      `L ${xL} ${yCorner + r}`,
      `Q ${xL} ${yCorner} ${xL + r * ux} ${yCorner - r * uy}`,
      `L ${cx} ${yApex}`,
      `L ${xR - r * ux} ${yCorner - r * uy}`,
      `Q ${xR} ${yCorner} ${xR} ${yCorner + r}`,
      `L ${xR} ${yB}`,
      "Z",
    ].join(" ");
  };

  // Exact angle & placement for the symmetrical scrollwork along the top flap's diagonal borders
  const topDx = w / 2;
  const topDy = topTipY - topShoulderY;
  const topLen = Math.hypot(topDx, topDy);
  const topAngleDeg = (Math.atan2(-topDy, topDx) * 180) / Math.PI;
  const normalX = -topDy / topLen;
  const normalY = -topDx / topLen;

  const edgePosT = isPortrait ? 0.44 : 0.37;
  const edgeInset = pad + gap + (isPortrait ? 7 : 9);
  const rightEdgeX = cx + topDx * edgePosT + normalX * edgeInset;
  const rightEdgeY = topTipY - topDy * edgePosT + normalY * edgeInset;
  const leftEdgeX = w - rightEdgeX;
  const leftEdgeY = rightEdgeY;

  const cornerScale = isPortrait
    ? Math.max(0.62, Math.min(w / 460, 0.92))
    : Math.max(0.72, Math.min(Math.min(w, h) / 700, 1.1));

  const edgeScale = isPortrait
    ? Math.max(0.58, Math.min(topLen / 360, 0.88))
    : Math.max(0.72, Math.min(topLen / 540, 1.08));

  const sealSize = isPortrait
    ? Math.max(132, Math.min(w * 0.39, 178))
    : Math.max(144, Math.min(h * 0.29, 198));

  const topOuterPath = buildTopFlapPath(0);
  const botOuterPath = buildBottomFlapPath(0);

  // Self-contained defs per SVG layer (prevents cross-SVG url(#id) bugs on iOS Safari)
  const renderPaperDefs = (prefix) => (
    <defs>
      {/* Antique champagne-gold foil gradient (muted luxury gold, not bright yellow) */}
      <linearGradient id={`${prefix}-gold`} x1="8%" y1="0%" x2="92%" y2="100%">
        <stop offset="0%" stopColor="#ebdcb6" />
        <stop offset="28%" stopColor="#bfa065" />
        <stop offset="56%" stopColor="#d9c28e" />
        <stop offset="82%" stopColor="#9f7e44" />
        <stop offset="100%" stopColor="#c9ac72" />
      </linearGradient>

      {/* Warm handmade cotton paper gradient lit softly from upper-left */}
      <radialGradient id={`${prefix}-paper`} cx="18%" cy="14%" r="96%">
        <stop offset="0%" stopColor="#fcf8f0" />
        <stop offset="46%" stopColor="#f4ecde" />
        <stop offset="82%" stopColor="#ebe0cc" />
        <stop offset="100%" stopColor="#e2d4bc" />
      </radialGradient>

      {/* Slightly deeper shaded cotton paper for recessed side flaps */}
      <linearGradient id={`${prefix}-side`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#efe6d7" />
        <stop offset="55%" stopColor="#e7dcc8" />
        <stop offset="100%" stopColor="#dccdb5" />
      </linearGradient>

      {/* Cached 180x180 cotton grain pattern */}
      <pattern
        id={`${prefix}-grain`}
        width="180"
        height="180"
        patternUnits="userSpaceOnUse"
      >
        <image href={COTTON_GRAIN_URI} width="180" height="180" />
      </pattern>

      {/* Subtle pressed-foil shadow so gold feels hot-stamped onto paper */}
      <filter id={`${prefix}-foil`} x="-8%" y="-8%" width="116%" height="116%">
        <feDropShadow
          dx="0.4"
          dy="0.7"
          stdDeviation="0.4"
          floodColor="#5e4626"
          floodOpacity="0.22"
        />
      </filter>

      {/* Multi-layer realistic studio shadow under the folded top flap */}
      <filter id={`${prefix}-top-shadow`} x="-10%" y="-10%" width="120%" height="135%">
        <feDropShadow
          dx="2"
          dy="12"
          stdDeviation="12"
          floodColor="#3f2c1b"
          floodOpacity="0.22"
        />
        <feDropShadow
          dx="0"
          dy="3"
          stdDeviation="3"
          floodColor="#3f2c1b"
          floodOpacity="0.16"
        />
      </filter>

      {/* Soft physical depth shadow beneath the overlapping bottom flap */}
      <filter id={`${prefix}-bot-shadow`} x="-10%" y="-18%" width="120%" height="130%">
        <feDropShadow
          dx="1"
          dy="-4"
          stdDeviation="8"
          floodColor="#46321e"
          floodOpacity="0.16"
        />
        <feDropShadow
          dx="0"
          dy="-1"
          stdDeviation="2"
          floodColor="#46321e"
          floodOpacity="0.11"
        />
      </filter>
    </defs>
  );

  return (
    <div
      className={`env-splash${opened ? " env-opening" : ""}${
        isPortrait ? " env-portrait" : " env-landscape"
      }`}
      role="button"
      tabIndex={opened ? -1 : 0}
      aria-label="Tap to open the wedding invitation"
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      {/* LAYER 1A: Left Side Flap */}
      <div className="env-layer env-side-left" aria-hidden="true">
        <svg className="env-svg" viewBox={`0 0 ${w} ${h}`}>
          {renderPaperDefs("sl")}
          <rect x="0" y="0" width={cx + 2} height={h} fill="url(#sl-side)" />
          <rect
            x="0"
            y="0"
            width={cx + 2}
            height={h}
            fill="url(#sl-grain)"
            opacity="0.72"
          />
          {/* Subtle inner vertical double champagne-gold line */}
          <line
            x1={pad}
            y1="0"
            x2={pad}
            y2={h}
            stroke="url(#sl-gold)"
            strokeWidth="1.3"
          />
          <line
            x1={pad + gap}
            y1="0"
            x2={pad + gap}
            y2={h}
            stroke="url(#sl-gold)"
            strokeWidth="0.65"
          />
        </svg>
      </div>

      {/* LAYER 1B: Right Side Flap */}
      <div className="env-layer env-side-right" aria-hidden="true">
        <svg className="env-svg" viewBox={`0 0 ${w} ${h}`}>
          {renderPaperDefs("sr")}
          <rect x={cx - 2} y="0" width={cx + 2} height={h} fill="url(#sr-side)" />
          <rect
            x={cx - 2}
            y="0"
            width={cx + 2}
            height={h}
            fill="url(#sr-grain)"
            opacity="0.72"
          />
          <line
            x1={w - pad}
            y1="0"
            x2={w - pad}
            y2={h}
            stroke="url(#sr-gold)"
            strokeWidth="1.3"
          />
          <line
            x1={w - pad - gap}
            y1="0"
            x2={w - pad - gap}
            y2={h}
            stroke="url(#sr-gold)"
            strokeWidth="0.65"
          />
        </svg>
      </div>

      {/* LAYER 2: Bottom Envelope Flap + Date + TAP TO OPEN (glides down on open) */}
      <div className="env-layer env-bottom-flap">
        <svg className="env-svg" viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
          {renderPaperDefs("bf")}
          <clipPath id="bf-clip">
            <path d={botOuterPath} />
          </clipPath>

          {/* Physically layered bottom cotton-paper flap */}
          <path
            d={botOuterPath}
            fill="url(#bf-paper)"
            filter="url(#bf-bot-shadow)"
          />
          {/* Tiled cotton paper grain clipped cleanly to the flap */}
          <rect
            x="0"
            y="0"
            width={w}
            height={h}
            fill="url(#bf-grain)"
            clipPath="url(#bf-clip)"
            opacity="0.78"
          />
          {/* Sunlit paper thickness edge highlight */}
          <path
            d={botOuterPath}
            fill="none"
            stroke="#fffdf7"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />

          {/* Refined thin double champagne-gold border */}
          <path
            d={buildBottomFlapPath(pad)}
            fill="none"
            stroke="url(#bf-gold)"
            strokeWidth="1.35"
            filter="url(#bf-foil)"
          />
          <path
            d={buildBottomFlapPath(pad + gap)}
            fill="none"
            stroke="url(#bf-gold)"
            strokeWidth="0.65"
          />

          {/* Bottom-left & bottom-right symmetrical vintage corner flourishes */}
          <CornerFlourish
            goldId="bf-gold"
            filterId="bf-foil"
            transform={`translate(${pad + gap + 6}, ${h - pad - gap - 6}) scale(${cornerScale}, ${-cornerScale})`}
          />
          <CornerFlourish
            goldId="bf-gold"
            filterId="bf-foil"
            transform={`translate(${w - pad - gap - 6}, ${h - pad - gap - 6}) scale(${-cornerScale}, ${-cornerScale})`}
          />
        </svg>

        {/* Centered Editorial Date & TAP TO OPEN on the lower envelope */}
        <div
          className="env-lower-copy"
          style={{
            top: `${cy + sealSize * 0.56}px`,
            bottom: `${pad + gap + 16}px`,
          }}
        >
          <p className="env-date">{dateShort}</p>
          <div className="env-tap-row">
            <span className="env-tap-line env-tap-line-l" aria-hidden="true" />
            <TapOrnament />
            <span className="env-tap-text">Tap to Open</span>
            <TapOrnament flip />
            <span className="env-tap-line env-tap-line-r" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* LAYER 3: Top Envelope Flap (glides up on open) */}
      <div className="env-layer env-top-flap" aria-hidden="true">
        <svg className="env-svg" viewBox={`0 0 ${w} ${h}`}>
          {renderPaperDefs("tf")}
          <clipPath id="tf-clip">
            <path d={topOuterPath} />
          </clipPath>

          {/* Softly curved top cotton-paper flap with realistic drop shadow */}
          <path
            d={topOuterPath}
            fill="url(#tf-paper)"
            filter="url(#tf-top-shadow)"
          />
          {/* Tiled handmade paper grain clipped cleanly to the flap */}
          <rect
            x="0"
            y="0"
            width={w}
            height={h}
            fill="url(#tf-grain)"
            clipPath="url(#tf-clip)"
            opacity="0.78"
          />
          {/* Subtle upper-left sunlit rim on folded paper edge */}
          <path
            d={topOuterPath}
            fill="none"
            stroke="#fffdf7"
            strokeOpacity="0.62"
            strokeWidth="1.2"
          />

          {/* Refined thin double champagne-gold border */}
          <path
            d={buildTopFlapPath(pad)}
            fill="none"
            stroke="url(#tf-gold)"
            strokeWidth="1.35"
            filter="url(#tf-foil)"
          />
          <path
            d={buildTopFlapPath(pad + gap)}
            fill="none"
            stroke="url(#tf-gold)"
            strokeWidth="0.65"
          />

          {/* Top-left & top-right symmetrical vintage corner flourishes */}
          <CornerFlourish
            goldId="tf-gold"
            filterId="tf-foil"
            transform={`translate(${pad + gap + 6}, ${pad + gap + 6}) scale(${cornerScale}, ${cornerScale})`}
          />
          <CornerFlourish
            goldId="tf-gold"
            filterId="tf-foil"
            transform={`translate(${w - pad - gap - 6}, ${pad + gap + 6}) scale(${-cornerScale}, ${cornerScale})`}
          />

          {/* Sloped edge flourishes flanking the central wax seal */}
          <EdgeFlourish
            goldId="tf-gold"
            filterId="tf-foil"
            transform={`translate(${rightEdgeX}, ${rightEdgeY}) rotate(${topAngleDeg}) scale(${edgeScale})`}
          />
          <EdgeFlourish
            goldId="tf-gold"
            filterId="tf-foil"
            transform={`translate(${leftEdgeX}, ${leftEdgeY}) rotate(${-topAngleDeg}) scale(${-edgeScale}, ${edgeScale})`}
          />
        </svg>
      </div>

      {/* Sparkles + opening burst */}
      <Sparkles cx={cx} cy={cy} size={sealSize} />
      <Burst cx={cx} cy={cy} size={sealSize} />

      {/* LAYER 4: Realistic Centered Burgundy Wax Seal (breaks & lifts first) */}
      <div
        className="env-seal-wrap"
        style={{ left: `${cx}px`, top: `${cy}px` }}
        aria-hidden="true"
      >
        <div className="env-seal-halo" />
        <div className="env-seal-press">
          <div
            className="env-seal-float"
            style={{ width: sealSize, height: sealSize }}
          >
            <WaxSeal size={sealSize} />
            <SealRing size={sealSize} />
            <span className="env-seal-glint" />
          </div>
        </div>
      </div>
    </div>
  );
}