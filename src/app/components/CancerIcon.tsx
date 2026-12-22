import { useEffect, useRef } from "react";

/*
 * Animated cancer-cell icon for the How to Prevent messaging card.
 *
 * Plays once when it first scrolls into view: the body bounces in, then the
 * 12 stems grow out clockwise from the top and each ball pops at its tip.
 * Hovering (or tapping / pressing Enter) replays it once the previous run has
 * finished. Visitors who prefer reduced motion just see the finished icon.
 *
 * Artwork: Illustrator export with the body, stems and balls as separate
 * shapes, all in the original 148 × 160 frame.
 */

const BODY =
  "M114.6,70c-1.8-7.1-5.6-13.6-10.5-19-4.8-5.1-10.6-9.2-17.2-11.6-7-2.6-14.7-3.6-22.1-2.4-7,1.1-13.9,3.9-19.5,8.4,0,0-.1,0-.2.1-1.1.9-2.2,1.9-3.3,2.8,0,.1-.1.2-.2.2q-2.5,2.3-4.8,4.8c-2.4,2.7-4.3,5.5-5.9,8.7-3,6.3-4.6,13.3-4.4,20.3,0,1.9.2,3.8.5,5.6.6,3.9,1.8,7.7,3.5,11.2,1.8,3.6,4.2,6.8,6.8,9.8,4.6,5.5,11.2,9.5,17.9,11.9,0,0,.1,0,.2,0,7.1,2.5,14.8,3.3,22.2,2.3,7.8-1,15.2-4,21.4-8.7.2-.1.3-.2.5-.4,6-4.6,10.7-10.7,13.6-17.7,1.9-4.7,3-9.8,3-14.9C116.1,77.5,115.6,73.7,114.6,70ZM33.6,79.4c-.3,2.5-1.6,4.7-2.8,4.6-1.2-.1-1.7-2.1-1.5-4.4h0c.3-2.3,1.3-4.2,2.5-4.4S33.8,76.9,33.6,79.4ZM36.3,62.1c-.4,1.8-1.8,3.7-2.9,4-1.1.4-1.5-.7-1.1-2.4h0c.4-1.7,1.5-3.4,2.7-3.8C36.1,59.4,36.8,60.3,36.3,62.1ZM95.2,44.6c1.6.4,3,1.5,3.9,2.9.6,1.2-.2,1.8-1.9,1.3-1.7-.4-3.6-1.8-4.1-3C92.6,44.7,93.6,44.2,95.2,44.6ZM79.7,38h0c2.8,0,5.4,1,5.9,2.2.6,1.2-1.3,2.1-4.4,1.8-3.2-.2-5.9-1.4-6.1-2.5C74.9,38.5,77,37.8,79.7,38ZM74.9,63.8h0c2.6,0,4.8,1.7,4.9,3.9.1,2.3-2,4.1-4.7,4.1-2.8,0-5-1.9-4.9-4.2C70.2,65.4,72.3,63.7,74.9,63.8ZM69.7,57.5c-2.8.1-4.9-1.3-4.7-3.1.2-1.8,2.4-3.2,5-3.3h0c2.5,0,4.7,1.2,4.7,3C74.8,55.9,72.5,57.5,69.7,57.5ZM70.9,43.2c2.4-.1,4.5,1,4.6,2.3h0c.2,1.3-2,2.5-4.8,2.5s-4.8-1-4.6-2.4C66.3,44.3,68.4,43.2,70.9,43.2ZM52.1,44.1c.4-.8,2-1.8,3.4-2.1,1.4-.2,2.5.2,2.2,1.1s-2,1.7-3.5,2.1C52.6,45.5,51.7,45,52.1,44.1ZM41,56.1c.5-1,1.1-1.9,1.9-2.6.8-.7,1.7-1.3,2.8-1.6,1.9-.6,3.2.3,2.6,2.1-.5,1.1-1.1,2-2,2.8-.8.8-1.8,1.4-2.9,1.8C41.4,59.1,40.4,58,41,56.1ZM42.2,109.9H42.2c-1.2-.4-2.1-1.1-2.9-1.9-.8-.9-1.3-2-1.6-3.1-.5-2.4.6-4,2.6-3.5,2,.5,4.2,3.1,4.8,5.5C45.6,109.3,44.2,110.5,42.2,109.9ZM50.7,78.2c-.4,4.8-4,8.9-7.5,8.8h0c-3.5,0-5.6-3.6-5.2-7.8.4-4.2,3.2-7.9,6.6-8.4C48,70.2,51,73.4,50.7,78.2ZM54.4,117.9c-1.6-.2-3.1-1.1-3.5-2.2-.3-1,.7-1.8,2.4-1.6s3.2,1.3,3.5,2.4C57.1,117.5,56,118.1,54.4,117.9ZM57.8,106c-1.4,0-2.6-.6-3.6-1.5-1-.9-1.6-2.1-1.8-3.4-.3-2.6,1.7-4.7,4.6-4.6,2.9.1,5.4,2.6,5.5,5.3h.1C62.8,104.4,60.5,106.2,57.8,106ZM63.6,39.9h0c.2-.6,1.6-1.1,3.1-1.2,1.6-.1,2.8.3,2.8.9,0,.6-1.5,1.2-3.2,1.3C64.6,41,63.4,40.5,63.6,39.9ZM69.4,121.3h0c-2.7,0-5-1-5.3-2.5-.2-1.4,2.1-2.8,5.2-2.7,3.1,0,5.5,1.5,5.3,3C74.5,120.5,72.2,121.4,69.4,121.3ZM75.5,104.2h0c-5.6.2-10.2-3.7-10.3-8.9,0-5.3,4.8-10,10.7-10.1,6,0,10.4,4.6,10.1,9.8C85.8,100.2,81.1,104.2,75.5,104.2ZM92,114.7h0c-.4,1.5-2.3,2.8-4.4,3-2,.2-3.4-.6-3.1-2,.3-1.4,2.4-2.9,4.5-3.1C91.2,112.4,92.5,113.3,92,114.7ZM92.8,86.8c0-4.4,3-7.8,6.2-7.6,3.1.2,5.5,3.3,5.6,7.3.1,3.9-2.3,7.2-5.6,7.6C95.8,94.4,92.8,91.2,92.8,86.8ZM105,104.9h0c-.2,1.2-.8,2.3-1.7,3.2-.8.9-1.8,1.6-3,2-2.2.6-3.7-.6-3.1-3.1.5-2.5,2.8-5.1,5-5.6C104.4,100.8,105.5,102.5,105,104.9ZM101.9,70.2h0c-3.3-.6-7.2-4.7-8-8.6-.7-3.9,1.8-5.9,5.1-5,3.4.8,6.2,4.2,7,7.7C106.8,68,105.2,70.8,101.9,70.2ZM110.5,94.7c-.2,1.4-1,2.8-1.9,3-.9.3-1.6-.7-1.4-2.2h0c.2-1.5,1.1-2.8,1.9-3C110,92.3,110.6,93.3,110.5,94.7ZM110.8,69c-1-.3-2.3-2.2-2.7-4-.4-1.9.2-3,1.3-2.6s2,2.1,2.4,3.9h0C112.2,68,111.8,69.3,110.8,69ZM112.8,85.6c-.5.1-1-.8-1.1-2.1-.1-1.3.3-2.3.8-2.4.5,0,1,.9,1.1,2.1C113.7,84.5,113.4,85.5,112.8,85.6Z";

// A small piece on the body's upper left that the export filled white where
// the original had a hole. Painted in the card colour until the artwork has
// it cut out as a hole.
const BODY_GAP =
  "M48,46.5c-1.1,1.7-2.6,2.9-4.5,3.6-.5.2-1.2.4-1.8,0-.6-.4-.3-1.2.1-1.8,0,0,.2-.1.2-.2s.2-.1.3-.2q.2-.2.5-.4t1-.9c.4-.3.7-.6,1.1-.9s.2-.2.4-.3c.3-.2.7-.3,1.1-.3s.6-.1.9,0,.8.2.8.6S48.1,46.2,48,46.5Z";

const ARMS: { stem: string; ball: string }[] = [
  {
    stem: "M125,68.6c-2.6.5-6.5,1.2-10.3,1.6l.9,4.4c3.3-.9,6.7-1.4,10.1-1.5L125,68.6Z",
    ball: "M125.8,73c.6,1.3,1.7,2.4,3.2,2.9,1.4.6,2.9.6,4.3.1,1.5-.5,2.7-1.4,3.4-2.7.8-1.3,1.1-2.8.9-4.3-.2-1.5-.9-2.8-2.1-3.8-1.1-1-2.5-1.6-4-1.6-1.5,0-3,.4-4.2,1.3C124.8,66.9,124.4,70.4,125.8,73Z",
  },
  {
    stem: "M123.1,40.2c-4.5,3.4-12.7,9.2-18.1,11.7l4.5,6.2c4.2-4.3,10.9-10.7,16.7-13.5L123.1,40.2Z",
    ball: "M126.2,44.6c1.4,1,3.3,1.5,5.1,1.3,1.8-.2,3.4-1,4.7-2.2,1.3-1.3,2-3,2.2-4.8.1-1.8-.3-3.6-1.4-5.1-1-1.5-2.5-2.5-4.3-3-1.7-.5-3.6-.3-5.2.4-1.7.8-3,2.1-3.8,3.8-1.3,2.9-.6,6.1,1.5,8.5C125.3,43.9,125.7,44.3,126.2,44.6Z",
  },
  {
    stem: "M89.9,26.8c-1,2.8-2.8,7.7-4.8,11.9l4.5,1.8c1.1-4.4,2.6-9,4.7-12.1L89.9,26.8Z",
    ball: "M94.3,28.3c2.5-.1,4.7-2,5.1-4.6.2-1.3,0-2.5-.7-3.6-.7-1.1-1.7-2-2.8-2.4-1.2-.5-2.5-.5-3.7-.1-1.2.4-2.3,1.2-3,2.2-.7,1.1-1,2.3-.9,3.6.3,2.6,2.6,4.6,5.1,4.9C93.7,28.3,94,28.3,94.3,28.3Z",
  },
  {
    stem: "M62.7,15.3c.7,5.8,1.7,16.1,1,21.9l7.9-.7c-1.7-5.6-4-14.9-3.6-21.6L62.7,15.3Z",
    ball: "M68,14.8c.4-.2.8-.4,1.2-.7,1.1-.7,2-1.8,2.6-3,.8-1.7.9-3.6.4-5.4-.4-1.7-1.5-3.3-3-4.3-1.5-1.1-3.4-1.6-5.2-1.4-1.8.1-3.5.9-4.8,2.3-1.3,1.3-2.1,3-2.3,4.8-.2,1.8.3,3.7,1.4,5.2C60.4,15.3,64.7,16.2,68,14.8Z",
  },
  {
    stem: "M35,36.3c1.6,1.8,5.5,6.3,8.6,10.5l3.6-2.8c-3.6-3.5-7.2-7.7-8.4-11.2L35,36.3Z",
    ball: "M38.7,32.8c.3-.9.3-1.8,0-2.7-.4-.8-1-1.5-1.7-2.1-.7-.5-1.6-.8-2.5-.8-.9,0-1.8.3-2.6.8-.8.5-1.5,1.4-1.8,2.4-.3.9-.3,2,0,2.9.4,1,1.1,1.8,2,2.4,1.8,1,3.9.5,5.4-.9C38.1,34.2,38.5,33.5,38.7,32.8Z",
  },
  {
    stem: "M8.6,54.1c4,1.7,15.4,6.5,21.2,10.6l3.5-6.8c-6.7-1.7-17.9-5-22.5-9.6L8.6,54.1Z",
    ball: "M10.7,48.3c0-.7-.4-1.4-.9-2-.4-.6-.9-1.1-1.6-1.4-.8-.5-1.8-.8-2.8-.8-.9,0-1.9.3-2.7.8-.9.5-1.6,1.2-2,2.1-.5.9-.7,1.8-.7,2.8,0,1,.3,1.9.9,2.8.5.8,1.2,1.5,2.1,1.9,2.6,1.3,5.2.5,6.7-1.9.5-.8.9-1.7,1.1-2.7C10.9,49.3,10.9,48.8,10.7,48.3Z",
  },
  {
    stem: "M20,88.8c1.9-.3,4.4-.7,6.9-1.1l-.5-4.2c-2.3.6-4.7.9-7.1,1.1L20,88.8Z",
    ball: "M19.3,84.6c-.7-1.7-2-3-3.7-3.7-1.7-.8-3.5-.9-5.3-.4-1.7.5-3.2,1.6-4.2,3.2-1,1.5-1.4,3.3-1.1,5.1.2,1.9,1.1,3.5,2.5,4.7,1.4,1.2,3.2,1.8,5,1.8s3.6-.6,4.9-1.8c1.2-1.1,2.1-2.5,2.4-4.1S20.1,85.9,19.3,84.6Z",
  },
  {
    stem: "M20.8,118.9c4.4-3.3,11.1-8,16.1-10.4l-4.5-5.9c-3.8,3.9-9.4,9.1-14.6,12.1L20.8,118.9Z",
    ball: "M17.8,114.8c-1.7-1.4-3.8-2.2-6-2.1-2.3,0-4.3,1-6,2.5-1.6,1.5-2.6,3.5-2.8,5.7-.2,2.2.3,4.4,1.6,6.2,1.3,1.8,3.1,3.1,5.3,3.6,2.1.6,4.4.3,6.3-.7,2.1-1,3.7-2.9,4.5-5s.7-5.1-.6-7.4C19.5,116.5,18.7,115.5,17.8,114.8Z",
  },
  {
    stem: "M54.1,130c.8-2.2,2-5.5,3.3-8.6l-4.1-1.4c-.8,2.9-1.9,5.8-3.4,8.4L54.1,130Z",
    ball: "M49.9,128.4c-1.5,0-2.9.5-4.1,1.4-1.2.9-2,2.3-2.3,3.7s0,3,.7,4.3c.7,1.4,1.9,2.4,3.2,2.9,1.4.6,3,.6,4.4.2,1.4-.5,2.6-1.5,3.4-2.7.8-1.3,1.1-2.8.9-4.3-.2-1.9-1.4-3.6-3-4.6C52.1,128.7,51,128.4,49.9,128.4Z",
  },
  {
    stem: "M79.9,144.8c-.7-5.6-1.8-15.9-1-21.8l-7.9.5c1.6,5.7,4,15.1,3.5,21.8L79.9,144.8Z",
    ball: "M74.6,145.4c-1.6.8-3,2.1-3.8,3.7-.7,1.6-.9,3.5-.4,5.2.5,1.8,1.6,3.3,3,4.3,1.5,1.1,3.3,1.5,5.1,1.4s3.5-1,4.8-2.3c1.3-1.2,2.1-2.9,2.2-4.7.2-1.8-.3-3.6-1.3-5.1-.8-1.1-1.9-2.2-3.1-2.6s-2.9-.7-4.3-.5C76,144.9,75.3,145.1,74.6,145.4Z",
  },
  {
    stem: "M105.5,117.7c-1.3-1.5-2.8-3.4-4.2-5.3l-3.4,2.8c1.5,1.5,3,3.3,4.3,5L105.5,117.7Z",
    ball: "M102.2,120.3c-1.3,1.6-2.1,3.8-2,6.1.1,2.2,1,4.3,2.6,5.8,1.5,1.6,3.6,2.6,5.8,2.7,2.2.2,4.4-.5,6.2-1.8,1.7-1.4,2.9-3.3,3.3-5.5.4-2.2,0-4.4-1.1-6.3-2.3-3.8-7.3-5.4-11.3-3.6C104.3,118.2,103.1,119.2,102.2,120.3Z",
  },
  {
    stem: "M128.5,103.7c-4.8-2.2-11.1-5.2-15.2-7.9l-3.3,6.6c4.7,1.2,11.3,3.2,16.4,5.8L128.5,103.7Z",
    ball: "M126.5,108.2q-.1.6-.2,1.2c-.4,3.6,1.1,7.3,3.9,9.6,1.5,1.3,3.4,2.1,5.4,2.4,2,.2,4.1,0,5.9-.9,1.9-.8,3.4-2.1,4.6-3.8,1.1-1.6,1.8-3.6,1.9-5.6.1-2-.3-4-1.3-5.8-1-1.8-2.4-3.2-4.2-4.3-2.2-1.3-4.9-1.7-7.4-1.2C130.8,100.6,127.4,104,126.5,108.2Z",
  },
];

const CENTER = { x: 72.7, y: 80.3 }; // centre of the body, in SVG units
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_IN_OUT = "cubic-bezier(0.45, 0, 0.55, 1)";

interface CancerIconProps {
  className?: string;
  /** Icon colour */
  color?: string;
  /** Background the icon sits on (fills BODY_GAP) */
  gapColor?: string;
}

export default function CancerIcon({
  className,
  color = "#ffdd00",
  gapColor = "#28324b",
}: CancerIconProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || typeof svg.animate !== "function") {
      svg.style.visibility = "visible";
      return;
    }

    const setOrigin = (el: SVGGraphicsElement, x: number, y: number) => {
      el.style.transformBox = "view-box";
      el.style.transformOrigin = `${x}px ${y}px`;
    };

    const body = svg.querySelector<SVGGElement>("[data-part=body]")!;
    setOrigin(body, CENTER.x, CENTER.y);

    // Grow each stem from the corner of its box nearest the body's centre,
    // pop each ball from its own centre, and order arms clockwise from 12.
    const arms = [...svg.querySelectorAll<SVGGElement>("[data-part=arm]")]
      .map((g) => {
        const stem = g.querySelector<SVGPathElement>("[data-part=stem]")!;
        const ball = g.querySelector<SVGPathElement>("[data-part=ball]")!;
        const sb = stem.getBBox();
        const bb = ball.getBBox();
        setOrigin(
          stem,
          Math.min(Math.max(CENTER.x, sb.x), sb.x + sb.width),
          Math.min(Math.max(CENTER.y, sb.y), sb.y + sb.height),
        );
        const bx = bb.x + bb.width / 2;
        const by = bb.y + bb.height / 2;
        setOrigin(ball, bx, by);
        const angle = Math.atan2(by - CENTER.y, bx - CENTER.x);
        return { stem, ball, order: (angle + Math.PI / 2 + 2 * Math.PI) % (2 * Math.PI) };
      })
      .sort((a, b) => a.order - b.order);

    let running: Animation[] = [];

    const play = (force = false) => {
      if (!force && running.some((a) => a.playState === "running")) return;
      running.forEach((a) => a.cancel());
      const timing = (duration: number, delay: number): KeyframeAnimationOptions => ({
        duration,
        delay,
        easing: "linear",
        fill: "backwards",
      });

      // Body overshoots well past full size, dips under, then settles
      running = [
        body.animate(
          [
            { transform: "scale(0.15) rotate(-30deg)", opacity: 0, easing: EASE_OUT },
            { transform: "scale(1.2) rotate(4deg)", opacity: 1, offset: 0.42, easing: EASE_IN_OUT },
            { transform: "scale(0.93) rotate(-1deg)", offset: 0.68, easing: EASE_IN_OUT },
            { transform: "scale(1.03) rotate(0deg)", offset: 0.86, easing: EASE_IN_OUT },
            { transform: "scale(1) rotate(0deg)" },
          ],
          timing(760, 0),
        ),
      ];

      arms.forEach((arm, i) => {
        const t = 380 + i * 34;
        // Stem eases out, reaches slightly long, eases back
        running.push(
          arm.stem.animate(
            [
              { transform: "scale(0)", easing: EASE_IN_OUT },
              { transform: "scale(1.06)", offset: 0.7, easing: EASE_IN_OUT },
              { transform: "scale(1)" },
            ],
            timing(340, t),
          ),
        );
        // Ball pops past full size, dips a touch, then settles
        running.push(
          arm.ball.animate(
            [
              { transform: "scale(0)", easing: EASE_OUT },
              { transform: "scale(1.28)", offset: 0.5, easing: EASE_IN_OUT },
              { transform: "scale(0.94)", offset: 0.78, easing: EASE_IN_OUT },
              { transform: "scale(1)" },
            ],
            timing(420, t + 230),
          ),
        );
      });

      // Hidden until the first run starts, so the finished icon never
      // flashes before the animation
      svg.style.visibility = "visible";
    };

    // First play when at least 40% of the icon is on screen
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
      running.forEach((a) => a.cancel());
      svg.removeEventListener("pointerenter", onHover);
      svg.removeEventListener("click", onHover);
      svg.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 148 160"
      width={148}
      height={160}
      className={className}
      style={{ visibility: "hidden", overflow: "visible", cursor: "pointer" }}
      role="img"
      aria-label="Cancer cell"
      tabIndex={0}
    >
      {ARMS.map((arm, i) => (
        <g key={i} data-part="arm">
          <path data-part="stem" d={arm.stem} fill={color} />
          <path data-part="ball" d={arm.ball} fill={color} />
        </g>
      ))}
      <g data-part="body">
        <path d={BODY} fill={color} />
        <path d={BODY_GAP} fill={gapColor} />
      </g>
    </svg>
  );
}
