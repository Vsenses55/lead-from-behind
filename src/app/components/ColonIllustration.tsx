import { useEffect, useId, useRef } from "react";
import {
  CANCER,
  COLON_INNER,
  COLON_INNER_LEFT,
  COLON_OUTER,
  GUIDE,
  LENS_RING,
  LENS_TINT,
  MAGNIFIER,
} from "./colonIllustrationPaths";

/*
 * Animated colon illustration for "The Colonoscopy Demystified".
 *
 * Plays once when it first scrolls into view (about 4 seconds):
 *   1. The yellow circle bounces in.
 *   2. The colon draws itself along an invisible guide, from the appendix up
 *      the left side, across the top, down the right and round the bottom.
 *   3. The magnifying glass sweeps across the colon, its lens showing a live
 *      zoomed view, then sways to a stop.
 *   4. The cancer cell pops up under the lens with a pulse ring.
 * Hovering, tapping or pressing Enter replays it once the previous run has
 * finished. Visitors who prefer reduced motion see the finished state.
 */

const NAVY = "#28324b";
const YELLOW = "#ffdd00";
const LENS = { x: 267.4, y: 307.8, r: 56.7 }; // lens centre in the finished design
const CANCER_AT = { x: 280.6, y: 303.4 };
const DOT = { x: 200, y: 211.6 };
const BRUSH = 120; // width of the reveal brush; 120 covers the whole colon
// The appendix end of the brush is wide enough to reach the left edge of the
// bottom loop: keep that area covered until the drawing gets there
const HOLD = { x: 135, y: 222, width: 100, height: 115 };
// Magnifier search path, as offsets from its final spot
const SEARCH: [number, number][] = [
  [150, 140], [150, 140], [60, -120], [-90, -185], [-175, -60], [-105, 45], [0, 0], [0, 0],
];
// Timeline, in ms: [start, duration]
const T = {
  dot: [0, 650],
  colon: [380, 1000],
  glass: [1250, 2100],
  sway: [3350, 700],
  find: [3250, 900],
} as const;
const END = 4100;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const sine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
const progress = (t: number, [start, dur]: readonly [number, number]) => clamp((t - start) / dur);

/** Piecewise keyframes, sine-eased between each pair: [[at, value], ...] */
function keyframes(p: number, frames: [number, number][]) {
  for (let i = 1; i < frames.length; i++) {
    const [a, va] = frames[i - 1];
    const [b, vb] = frames[i];
    if (p <= b) return va + (vb - va) * sine(clamp((p - a) / (b - a)));
  }
  return frames[frames.length - 1][1];
}

/** Point along the search path (Catmull-Rom through SEARCH) for u in 0..1 */
function along(u: number): [number, number] {
  const n = SEARCH.length - 3;
  const s = clamp(u) * n;
  const i = Math.min(Math.floor(s), n - 1);
  const t = s - i;
  const [p0, p1, p2, p3] = [SEARCH[i], SEARCH[i + 1], SEARCH[i + 2], SEARCH[i + 3]];
  const cr = (k: 0 | 1) =>
    0.5 *
    (2 * p1[k] +
      (-p0[k] + p2[k]) * t +
      (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t +
      (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t * t * t);
  return [cr(0), cr(1)];
}

const scaleAbout = (x: number, y: number, s: number) =>
  `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`;

interface ColonIllustrationProps {
  className?: string;
  /** Magnification inside the lens (1 = none) */
  zoom?: number;
}

export default function ColonIllustration({ className, zoom = 1.3 }: ColonIllustrationProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  // ids for the mask, clip and the scene the lens re-draws, unique per instance
  const uid = useId().replace(/:/g, "");
  const ids = { mask: `${uid}-reveal`, clip: `${uid}-lens`, scene: `${uid}-scene` };

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const q = <E extends Element>(part: string) => svg.querySelector<E>(`[data-part="${part}"]`)!;
    const dot = q<SVGEllipseElement>("dot");
    const guide = q<SVGPathElement>("guide");
    const hold = q<SVGRectElement>("hold");
    const colon = q<SVGGElement>("colon");
    const cancer = q<SVGPathElement>("cancer");
    const pulse = q<SVGCircleElement>("pulse");
    const glass = q<SVGGElement>("glass");
    const magnified = q<SVGGElement>("magnified");
    const lensClip = q<SVGCircleElement>("lens-clip");
    const lensBg = q<SVGCircleElement>("lens-bg");
    const zoomed = q<SVGUseElement>("zoomed");

    // Flat-ended brush dash, a hair longer than the guide
    const guideLen = guide.getTotalLength();
    const dash = guideLen + 2;
    guide.style.strokeDasharray = `${dash} ${guideLen + 400}`;

    // How far along the guide the drawing reaches the held-back area
    let holdUntil = 1;
    for (let i = Math.floor(guideLen * 0.5); i <= guideLen; i += 2) {
      const pt = guide.getPointAtLength(i);
      if (
        pt.x > HOLD.x && pt.x < HOLD.x + HOLD.width &&
        pt.y > HOLD.y && pt.y < HOLD.y + HOLD.height
      ) {
        holdUntil = i / guideLen;
        break;
      }
    }

    const render = (t: number) => {
      // 1 · circle bounce
      const pd = progress(t, T.dot);
      const ds = keyframes(pd, [[0, 0.15], [0.42, 1.08], [0.68, 0.97], [0.86, 1.01], [1, 1]]);
      dot.setAttribute("transform", scaleAbout(DOT.x, DOT.y, ds));
      dot.style.opacity = String(clamp(pd * 4));

      // 2 · colon draws along the guide
      const pc = easeInOut(progress(t, T.colon));
      guide.style.strokeDashoffset = String(dash * (1 - pc));
      colon.style.opacity = pc > 0 ? "1" : "0";
      hold.style.opacity = pc < holdUntil ? "1" : "0";

      // 3 · magnifier sweeps, then sways to a stop
      const pg = progress(t, T.glass);
      let [dx, dy] = along(sine(pg));
      let tilt: number;
      if (t >= T.glass[0] + T.glass[1]) {
        const sw = progress(t, T.sway);
        const decay = Math.exp(-5 * sw) * (1 - sw);
        tilt = 7 * Math.sin(sw * Math.PI * 3) * decay;
        dx += -6 * Math.sin(sw * Math.PI * 2.5) * decay;
        dy += -4 * Math.sin(sw * Math.PI * 2.5) * decay;
      } else {
        // lean into the direction of travel
        const [ax] = along(sine(Math.max(0, pg - 0.02)));
        tilt = clamp((dx - ax) * 1.2, -10, 10);
      }
      const cx = LENS.x + dx;
      const cy = LENS.y + dy;
      const glassOpacity = String(clamp(pg * 6));
      glass.setAttribute("transform", `translate(${dx} ${dy}) rotate(${tilt} ${LENS.x} ${LENS.y})`);
      glass.style.opacity = glassOpacity;
      magnified.style.opacity = glassOpacity;
      for (const el of [lensClip, lensBg]) {
        el.setAttribute("cx", String(cx));
        el.setAttribute("cy", String(cy));
      }
      zoomed.setAttribute("transform", scaleAbout(cx, cy, zoom));

      // 4 · the find: cancer pops, ring pulses out
      const pf = progress(t, T.find);
      const cs = keyframes(pf, [[0, 0], [0.32, 1.7], [0.55, 0.85], [0.75, 1.08], [1, 1]]);
      cancer.setAttribute("transform", scaleAbout(CANCER_AT.x, CANCER_AT.y, cs));
      const pp = progress(t, [T.find[0] + 180, 700]);
      pulse.setAttribute("r", String(8 + 22 * easeOut(pp)));
      pulse.style.opacity = pp > 0 && pp < 1 ? String(0.9 * (1 - pp)) : "0";
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      render(END);
      return;
    }
    render(0);

    let raf = 0;
    let start: number | null = null;
    let playing = false;
    const frame = (now: number) => {
      if (start === null) start = now;
      const t = now - start;
      render(Math.min(t, END));
      if (t < END) raf = requestAnimationFrame(frame);
      else playing = false;
    };
    const play = (force = false) => {
      if (playing && !force) return;
      cancelAnimationFrame(raf);
      start = null;
      playing = true;
      raf = requestAnimationFrame(frame);
    };

    // First play when at least 40% of the illustration is on screen
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          play(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(svg);

    const onHover = () => play();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        play();
      }
    };
    svg.addEventListener("pointerenter", onHover);
    svg.addEventListener("click", onHover);
    svg.addEventListener("keydown", onKey);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      svg.removeEventListener("pointerenter", onHover);
      svg.removeEventListener("click", onHover);
      svg.removeEventListener("keydown", onKey);
    };
  }, [zoom]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 400 421"
      width={400}
      height={421}
      className={className}
      style={{ overflow: "visible", cursor: "pointer" }}
      role="img"
      aria-label="A colon with a magnifying glass finding a cancer cell"
      tabIndex={0}
    >
      <defs>
        <mask id={ids.mask} maskUnits="userSpaceOnUse" x={-60} y={-60} width={520} height={540}>
          <path
            data-part="guide"
            d={GUIDE}
            fill="none"
            stroke="#fff"
            strokeWidth={BRUSH}
            strokeLinecap="butt"
            strokeLinejoin="round"
          />
          <rect data-part="hold" {...HOLD} fill="#000" />
        </mask>
        <clipPath id={ids.clip} clipPathUnits="userSpaceOnUse">
          <circle data-part="lens-clip" cx={LENS.x} cy={LENS.y} r={LENS.r} />
        </clipPath>
      </defs>

      {/* Everything starts hidden so nothing flashes before the first frame */}
      <ellipse data-part="dot" cx={DOT.x} cy={DOT.y} rx={200} ry={200.2} fill={YELLOW} style={{ opacity: 0 }} />

      <g id={ids.scene}>
        <g data-part="colon" mask={`url(#${ids.mask})`} style={{ opacity: 0 }}>
          <path d={COLON_OUTER} fill={NAVY} stroke={NAVY} strokeWidth={2} strokeLinejoin="bevel" />
          <path d={COLON_INNER_LEFT} fill="none" stroke={NAVY} />
          <path d={COLON_INNER} fill="none" stroke={NAVY} />
        </g>
        <circle
          data-part="pulse"
          cx={CANCER_AT.x}
          cy={CANCER_AT.y}
          r={12}
          fill="none"
          stroke={NAVY}
          strokeWidth={2}
          style={{ opacity: 0 }}
        />
        <path data-part="cancer" d={CANCER} fill={NAVY} transform="scale(0)" />
      </g>

      {/* The lens: a zoomed copy of the scene, clipped to the glass */}
      <g data-part="magnified" clipPath={`url(#${ids.clip})`} style={{ opacity: 0 }}>
        <circle data-part="lens-bg" cx={LENS.x} cy={LENS.y} r={LENS.r} fill={YELLOW} />
        <use data-part="zoomed" href={`#${ids.scene}`} />
      </g>

      <g data-part="glass" style={{ opacity: 0 }}>
        <path d={LENS_TINT} fill="#f2f2f2" opacity={0.5} />
        <path d={LENS_RING} fill="none" stroke="#fff" strokeWidth={5} />
        <path d={MAGNIFIER} fill={NAVY} fillRule="evenodd" />
      </g>
    </svg>
  );
}
