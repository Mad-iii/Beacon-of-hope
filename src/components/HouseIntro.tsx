"use client";

import { useEffect, useRef } from "react";
import { site as siteInfo } from "@/lib/site";

// ---- tuning knobs -------------------------------------------------------
const SCROLL_HEIGHT = "420dvh"; // longer = slower, more gradual zoom
const CX = 500; // window centre (SVG units)
const CY = 335;
const R = 80; // window radius
const MAX_ZOOM = 22; // must be large enough for the hole to cover any screen
const VB = { x: 100, y: 0, w: 800, h: 1000 };
// -------------------------------------------------------------------------

const C = {
  skyTop: "#cfe2f2",
  skyBottom: "#fbf3de",
  hillFar: "#cfe0d4",
  hillNear: "#b4cfb7",
  lawn: "#5a9a48",
  lawnDark: "#4b8140",
  tree: "#5d9a4d",
  treeDark: "#4a8340",
  treeLight: "#7bb465",
  trunk: "#7a6a52",
  bush: "#5a9a48",
  bushDark: "#47803c",
  bushLight: "#7bb465",
  wall: "#f7ecd6",
  trim: "#ffffff",
  stone: "#e6dcc6",
  path: "#eee6d2",
  roof: "#1b5e9f",
  roofDark: "#154a7e",
  leaf: "#4b8140",
  wood: "#a97c50",
  ink: "#14304d",
};
const LINE = "rgba(20,48,77,0.22)";
const CORAL = "#e8836b";
const SUN = "#f6d365";

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#ffffff" opacity="0.92">
      <circle cx="0" cy="0" r="30" />
      <circle cx="38" cy="-16" r="38" />
      <circle cx="82" cy="-4" r="30" />
      <circle cx="40" cy="6" r="30" />
      <circle cx="14" cy="10" r="22" />
      <circle cx="68" cy="10" r="22" />
    </g>
  );
}

function Tree({ x, y = 884, s = 1 }: { x: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M-11 0 C-8 -60 -8 -100 -14 -150 L14 -150 C8 -100 8 -60 11 0 Z"
        fill={C.trunk}
      />
      <circle cx="0" cy="-210" r="90" fill={C.treeDark} />
      <circle cx="-62" cy="-170" r="64" fill={C.treeDark} />
      <circle cx="64" cy="-176" r="66" fill={C.treeDark} />
      <circle cx="-20" cy="-250" r="62" fill={C.tree} />
      <circle cx="42" cy="-240" r="56" fill={C.tree} />
      <circle cx="-52" cy="-196" r="48" fill={C.tree} />
      <circle cx="-28" cy="-262" r="38" fill={C.treeLight} />
      <circle cx="-62" cy="-206" r="28" fill={C.treeLight} />
    </g>
  );
}

function Bush({
  x,
  y = 884,
  s = 1,
  flowers = false,
}: {
  x: number;
  y?: number;
  s?: number;
  flowers?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="-34" cy="-20" r="32" fill={C.bushDark} />
      <circle cx="34" cy="-20" r="32" fill={C.bushDark} />
      <circle cx="0" cy="-34" r="40" fill={C.bush} />
      <circle cx="-14" cy="-46" r="22" fill={C.bushLight} />
      {flowers &&
        [
          [-30, -34, CORAL],
          [-6, -62, SUN],
          [22, -42, "#ffffff"],
          [40, -22, CORAL],
          [-44, -14, SUN],
        ].map(([fx, fy, fc]) => (
          <circle key={`${fx}${fy}`} cx={fx as number} cy={fy as number} r="5" fill={fc as string} />
        ))}
    </g>
  );
}

function ArchWindow({
  cx,
  top,
  w,
  h,
  box = true,
}: {
  cx: number;
  top: number;
  w: number;
  h: number;
  box?: boolean;
}) {
  const x0 = cx - w / 2;
  const r = w / 2;
  const spring = top + r;
  const bottom = top + h;
  return (
    <g>
      {/* shutters */}
      {[x0 - 28, x0 + w + 8].map((sx) => (
        <g key={sx}>
          <rect x={sx} y={spring - 8} width="20" height={bottom - spring + 8} fill={C.leaf} />
          {Array.from({ length: Math.floor((bottom - spring) / 16) }).map((_, i) => (
            <line
              key={i}
              x1={sx + 3}
              x2={sx + 17}
              y1={spring + 6 + i * 16}
              y2={spring + 6 + i * 16}
              stroke="#2f5a29"
              strokeWidth="2"
            />
          ))}
        </g>
      ))}

      {/* frame */}
      <path
        d={`M${x0 - 8} ${bottom} V${spring} A${r + 8} ${r + 8} 0 0 1 ${x0 + w + 8} ${spring} V${bottom} Z`}
        fill={C.trim}
        stroke={LINE}
        strokeWidth="2"
      />
      {/* glass, warm light */}
      <path
        d={`M${x0} ${bottom} V${spring} A${r} ${r} 0 0 1 ${x0 + w} ${spring} V${bottom} Z`}
        fill="url(#glow)"
      />
      <rect x={cx - 2} y={top} width="4" height={h} fill={C.trim} />
      <rect x={x0} y={spring + (bottom - spring) / 2 - 2} width={w} height="4" fill={C.trim} />

      {/* sill */}
      <rect x={x0 - 14} y={bottom} width={w + 28} height="9" fill={C.trim} stroke={LINE} strokeWidth="2" />

      {/* flower box */}
      {box && (
        <g>
          <rect x={x0 - 8} y={bottom + 9} width={w + 16} height="22" fill={C.wood} stroke={LINE} strokeWidth="1.5" />
          {Array.from({ length: 6 }).map((_, i) => {
            const fx = x0 - 2 + (i * (w + 4)) / 5;
            return (
              <g key={i}>
                <circle cx={fx} cy={bottom + 6} r="9" fill={C.bush} />
                <circle cx={fx} cy={bottom + 1} r="5" fill={[CORAL, SUN, "#ffffff"][i % 3]} />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
}

const lawnFlowers: [number, number, string][] = [
  [160, 930, CORAL],
  [215, 962, SUN],
  [300, 945, "#ffffff"],
  [380, 985, CORAL],
  [620, 992, SUN],
  [700, 950, "#ffffff"],
  [765, 976, CORAL],
  [845, 934, SUN],
  [80, 976, "#ffffff"],
  [940, 962, CORAL],
  [-60, 940, SUN],
  [-200, 976, CORAL],
  [1060, 936, "#ffffff"],
  [1180, 982, SUN],
];

export default function HouseIntro({ children }: { children: React.ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const siteRef = useRef<HTMLDivElement>(null);
  const houseRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<SVGGElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    let raf = 0;

    const update = () => {
      raf = 0;
      const wrap = wrapRef.current;
      const stage = stageRef.current;
      const siteEl = siteRef.current;
      const house = houseRef.current;
      const zoom = zoomRef.current;
      const hint = hintRef.current;
      const skip = skipRef.current;
      if (!wrap || !stage || !siteEl || !house || !zoom || !hint || !skip) return;

      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      const total = wrap.offsetHeight - vh;
      const p = clamp(-wrap.getBoundingClientRect().top / total, 0, 1);

      // zoom finishes at 90% so the page rests for a moment before scrolling on
      const z0 = clamp(p / 0.9, 0, 1);
      const z = z0 * z0 * (3 - 2 * z0);
      const S = Math.pow(MAX_ZOOM, z);

      zoom.setAttribute(
        "transform",
        `translate(${CX} ${CY}) scale(${S}) translate(${-CX} ${-CY})`
      );

      // where the window sits on screen
      const k = Math.min(vw / VB.w, vh / VB.h);
      const ox = (vw - VB.w * k) / 2 + k * (CX - VB.x);
      const oy = (vh - VB.h * k) / 2 + k * (CY - VB.y);

      // the website grows in step with the window
      const s = Math.min(1, (2 * R * k * S) / Math.hypot(vw, vh));
      siteEl.style.transformOrigin = `${ox}px ${oy}px`;
      siteEl.style.transform = s >= 0.999 ? "none" : `scale(${s})`;

      house.style.visibility = z >= 0.995 ? "hidden" : "visible";
      hint.style.opacity = String(clamp(1 - p * 8, 0, 1));
      skip.style.opacity = p > 0.5 ? "0" : "1";
      skip.style.pointerEvents = p > 0.5 ? "none" : "auto";

      root.dataset.intro = p < 0.9 ? "on" : "off";
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      delete root.dataset.intro;
    };
  }, []);

  function skipIntro() {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + wrap.offsetHeight - stage.clientHeight });
  }

  return (
    <div
      ref={wrapRef}
      className="intro-wrap relative"
      style={{ height: SCROLL_HEIGHT, marginTop: "calc(var(--header-h) * -1)" }}
    >
      <div
        ref={stageRef}
        className="intro-stage sticky top-0 h-dvh overflow-hidden bg-paper"
      >
        {/* the real website, seen through the window */}
        <div
          ref={siteRef}
          className="intro-site absolute inset-0 flex items-center"
          style={{
            paddingTop: "var(--header-h)",
            transform: "scale(0.09)",
            transformOrigin: "50% 38%",
            willChange: "transform",
          }}
        >
          {children}
        </div>

        {/* the house */}
        <div ref={houseRef} className="intro-house pointer-events-none absolute inset-0">
          <svg
            className="h-full w-full"
            viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label={`A cozy house with a round window. Scroll to step inside ${siteInfo.name}.`}
          >
            <defs>
              <mask
                id="house-hole"
                maskUnits="userSpaceOnUse"
                x="-6000"
                y="-6000"
                width="13000"
                height="13000"
              >
                <rect x="-6000" y="-6000" width="13000" height="13000" fill="white" />
                <circle cx={CX} cy={CY} r={R} fill="black" />
              </mask>

              <linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="-200" x2="0" y2="880">
                <stop offset="0" stopColor={C.skyTop} />
                <stop offset="1" stopColor={C.skyBottom} />
              </linearGradient>

              <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fbe7b0" />
                <stop offset="1" stopColor="#f2c36b" />
              </linearGradient>

              <linearGradient id="eave" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={C.ink} stopOpacity="0.2" />
                <stop offset="1" stopColor={C.ink} stopOpacity="0" />
              </linearGradient>

              <pattern id="siding" width="10" height="22" patternUnits="userSpaceOnUse">
                <rect width="10" height="22" fill={C.wall} />
                <rect y="20" width="10" height="2" fill={LINE} />
              </pattern>

              <pattern id="scales" width="36" height="24" patternUnits="userSpaceOnUse">
                <rect width="36" height="24" fill={C.roof} />
                {[
                  [0, 0],
                  [36, 0],
                  [18, 12],
                  [0, 24],
                  [36, 24],
                ].map(([cx, cy]) => (
                  <circle
                    key={`${cx}-${cy}`}
                    cx={cx}
                    cy={cy}
                    r="18"
                    fill={C.roof}
                    stroke={C.roofDark}
                    strokeOpacity="0.6"
                    strokeWidth="2"
                  />
                ))}
              </pattern>

              <pattern id="stone" width="46" height="34" patternUnits="userSpaceOnUse">
                <rect width="46" height="34" fill={C.stone} />
                <path d="M0 17H46M23 0V17M0 17V34" stroke={LINE} strokeWidth="1.5" fill="none" />
              </pattern>

              <pattern id="brick" width="25" height="16" patternUnits="userSpaceOnUse">
                <rect width="25" height="16" fill="#d9c9ae" />
                <path d="M0 16H25M12 0V16" stroke={LINE} strokeWidth="1.5" fill="none" />
              </pattern>
            </defs>

            <g ref={zoomRef} mask="url(#house-hole)">
              {/* ---------- sky ---------- */}
              <rect x="-6000" y="-6000" width="13000" height="6880" fill="url(#sky)" />
              <circle cx="200" cy="125" r="74" fill="#fdf0c4" opacity="0.4" />
              <circle cx="200" cy="125" r="46" fill="#fdf0c4" />
              <Cloud x={620} y={190} s={1.1} />
              <Cloud x={300} y={300} s={0.8} />
              <Cloud x={-260} y={190} s={1.3} />
              <Cloud x={1030} y={150} s={1.2} />
              <Cloud x={-620} y={310} s={0.9} />
              <Cloud x={1360} y={270} s={1} />
              {/* birds */}
              <g fill="none" stroke={C.ink} strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round">
                <path d="M690 100 q10 -10 20 0 q10 -10 20 0" />
                <path d="M735 128 q8 -8 16 0 q8 -8 16 0" />
              </g>

              {/* ---------- hills ---------- */}
              <path
                d="M-1800 880 L-1800 740 C-1500 640 -1200 700 -900 740 C-600 780 -400 650 -50 700 C250 745 450 690 700 720 C1000 760 1300 640 1600 700 C1900 740 2300 680 2800 740 L2800 880 Z"
                fill={C.hillFar}
              />
              <path
                d="M-1800 880 L-1800 800 C-1400 740 -1100 830 -700 800 C-350 770 -150 840 150 815 C450 790 750 800 1000 810 C1300 825 1600 760 2000 800 C2300 830 2600 790 2800 800 L2800 880 Z"
                fill={C.hillNear}
              />

              {/* ---------- lawn ---------- */}
              <rect x="-6000" y="880" width="13000" height="6000" fill={C.lawn} />
              <ellipse cx="500" cy="1010" rx="900" ry="70" fill={C.lawnDark} opacity="0.3" />
              <ellipse cx="-400" cy="940" rx="520" ry="34" fill={C.lawnDark} opacity="0.25" />
              <ellipse cx="1400" cy="950" rx="520" ry="34" fill={C.lawnDark} opacity="0.25" />

              {/* winding path */}
              <path
                d="M466 892 L534 892 C534 950 580 980 600 1040 C625 1120 590 1200 640 1500 L300 1500 C350 1260 330 1160 380 1060 C410 1000 466 960 466 892 Z"
                fill={C.path}
                stroke={LINE}
                strokeWidth="2"
              />

              {/* lawn flowers */}
              {lawnFlowers.map(([fx, fy, fc]) => (
                <g key={`${fx}-${fy}`}>
                  <line x1={fx} y1={fy} x2={fx} y2={fy + 14} stroke={C.bushDark} strokeWidth="3" />
                  <circle cx={fx} cy={fy} r="6" fill={fc} />
                  <circle cx={fx} cy={fy} r="2.2" fill="#d99a2b" />
                </g>
              ))}

              {/* ---------- trees behind the house ---------- */}
              <Tree x={-420} s={0.95} />
              <Tree x={-160} s={0.8} y={880} />
              <Tree x={60} s={0.95} />
              <Tree x={925} s={1.05} />
              <Tree x={1170} s={0.82} y={880} />
              <Tree x={1450} s={0.95} />

              {/* ground shadow */}
              <ellipse cx="500" cy="886" rx="420" ry="14" fill={C.ink} opacity="0.14" />

              {/* ---------- side room ---------- */}
              <polygon points="118,652 215,558 312,652" fill={C.trim} stroke={LINE} strokeWidth="2" />
              <polygon points="140,644 215,574 290,644" fill="url(#scales)" />
              <polygon points="215,574 290,644 215,644" fill={C.ink} opacity="0.1" />
              <rect x="140" y="650" width="150" height="230" fill="url(#siding)" />
              <rect x="140" y="650" width="10" height="230" fill={C.trim} stroke={LINE} strokeWidth="2" />
              <rect x="140" y="846" width="150" height="34" fill="url(#stone)" />
              <rect x="136" y="842" width="158" height="6" fill={C.trim} stroke={LINE} strokeWidth="2" />
              <rect x="112" y="644" width="206" height="12" fill={C.trim} stroke={LINE} strokeWidth="2" />
              <rect x="150" y="656" width="140" height="28" fill="url(#eave)" />
              <ArchWindow cx={215} top={702} w={56} h={96} />

              {/* ---------- chimney + smoke ---------- */}
              <rect x="636" y="190" width="54" height="190" fill="url(#brick)" stroke={LINE} strokeWidth="2" />
              <rect x="628" y="176" width="70" height="18" fill={C.trim} stroke={LINE} strokeWidth="2" />
              <path
                d="M663 164 C640 142 690 124 666 100 C646 80 690 62 668 38"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.8"
                strokeWidth="11"
                strokeLinecap="round"
              />

              {/* ---------- main walls ---------- */}
              <rect x="270" y="494" width="460" height="386" fill="url(#siding)" />
              <rect x="270" y="500" width="12" height="346" fill={C.trim} stroke={LINE} strokeWidth="2" />
              <rect x="718" y="500" width="12" height="346" fill={C.trim} stroke={LINE} strokeWidth="2" />
              <rect x="270" y="846" width="460" height="34" fill="url(#stone)" />
              <rect x="266" y="842" width="468" height="6" fill={C.trim} stroke={LINE} strokeWidth="2" />
              <rect x="282" y="506" width="436" height="50" fill="url(#eave)" />

              {/* ---------- roof ---------- */}
              <path
                d="M150 494 Q214 488 256 436 L500 106 L744 436 Q786 488 850 494 Z"
                fill={C.trim}
                stroke={LINE}
                strokeWidth="2"
              />
              <path
                d="M176 484 Q234 478 272 430 L500 134 L728 430 Q766 478 824 484 Z"
                fill="url(#scales)"
              />
              <path
                d="M500 134 L728 430 Q766 478 824 484 L500 484 Z"
                fill={C.ink}
                opacity="0.1"
              />
              <rect x="150" y="494" width="700" height="12" fill={C.trim} stroke={LINE} strokeWidth="2" />

              {/* ---------- round window: planter + frame (hole is cut by the mask) ---------- */}
              <circle cx={CX} cy={CY} r={R + 7} fill="none" stroke={C.trim} strokeWidth="14" />
              <circle cx={CX} cy={CY} r={R + 14.5} fill="none" stroke={C.roofDark} strokeOpacity="0.6" strokeWidth="2.5" />
              <rect x="430" y="430" width="140" height="18" fill={C.wood} stroke={LINE} strokeWidth="1.5" />
              {[446, 468, 490, 512, 534, 556].map((fx, i) => (
                <g key={fx}>
                  <circle cx={fx} cy="428" r="9" fill={C.bush} />
                  <circle cx={fx} cy="422" r="5" fill={[CORAL, SUN, "#ffffff"][i % 3]} />
                </g>
              ))}

              {/* ---------- main windows ---------- */}
              <ArchWindow cx={335} top={585} w={70} h={135} />
              <ArchWindow cx={665} top={585} w={70} h={135} />

              {/* ---------- porch ---------- */}
              <path
                d="M404 668 Q460 662 500 618 Q540 662 596 668 Z"
                fill={C.roof}
                stroke={LINE}
                strokeWidth="2"
              />
              <path d="M500 618 Q540 662 596 668 L500 668 Z" fill={C.ink} opacity="0.1" />
              <rect x="400" y="668" width="200" height="9" fill={C.trim} stroke={LINE} strokeWidth="2" />
              <rect x="414" y="677" width="12" height="203" fill={C.trim} stroke={LINE} strokeWidth="2" />
              <rect x="574" y="677" width="12" height="203" fill={C.trim} stroke={LINE} strokeWidth="2" />
              <path d="M426 677 Q426 698 448 698 L448 692 Q434 692 434 677 Z" fill={C.trim} stroke={LINE} strokeWidth="1.5" />
              <path d="M574 677 Q574 698 552 698 L552 692 Q566 692 566 677 Z" fill={C.trim} stroke={LINE} strokeWidth="1.5" />

              {/* arched door */}
              <path d="M450 880 V734 A50 50 0 0 1 550 734 V880 Z" fill={C.trim} stroke={LINE} strokeWidth="2" />
              <path d="M458 880 V734 A42 42 0 0 1 542 734 V880 Z" fill={C.leaf} />
              <path d="M470 790 V742 A30 30 0 0 1 530 742 V790 Z" fill="#427a3a" stroke="#35672f" strokeWidth="2" />
              <rect x="470" y="802" width="60" height="64" fill="#427a3a" stroke="#35672f" strokeWidth="2" />
              <circle cx="531" cy="796" r="4.5" fill={C.trim} />

              {/* steps */}
              <rect x="436" y="880" width="128" height="10" fill={C.stone} stroke={LINE} strokeWidth="2" />
              <rect x="426" y="890" width="148" height="10" fill="#efe7d3" stroke={LINE} strokeWidth="2" />

              {/* ---------- bushes ---------- */}
              <Bush x={190} s={1} flowers />
              <Bush x={352} s={0.85} />
              <Bush x={648} s={0.85} flowers />
              <Bush x={782} s={1.1} />
              <Bush x={394} y={888} s={0.62} flowers />
              <Bush x={608} y={888} s={0.62} />
              <Bush x={96} s={0.9} />
              <Bush x={880} s={0.9} flowers />

              {/* ---------- star from the logo ---------- */}
              <polygon
                points="500,32 507.05,52.29 528.53,52.73 511.41,65.71 517.63,86.27 500,74 482.37,86.27 488.59,65.71 471.47,52.73 492.95,52.29"
                fill={C.roof}
              />
              <g stroke={C.roof} strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round">
                <line x1="446" y1="62" x2="460" y2="62" />
                <line x1="540" y1="62" x2="554" y2="62" />
                <line x1="466" y1="26" x2="474" y2="34" />
                <line x1="534" y1="26" x2="526" y2="34" />
              </g>
            </g>
          </svg>

          <div
            ref={hintRef}
            className="absolute inset-x-0 bottom-5 flex justify-center px-4"
          >
            <div className="bg-ink px-6 py-3 text-center text-paper">
              <p className="font-display text-xl md:text-2xl">
                Welcome to {siteInfo.name}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] opacity-90">
                Scroll to step inside ↓
              </p>
            </div>
          </div>
        </div>

        <button
          ref={skipRef}
          type="button"
          onClick={skipIntro}
          className="absolute right-5 top-5 z-10 border border-ink bg-paper px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-ink hover:text-paper"
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}