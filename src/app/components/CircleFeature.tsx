import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/*
 * Photo + big yellow circle section ("Afraid of your colonoscopy? Relax.",
 * "There's no money", …). The photo and the circle start apart and slide
 * together as the section scrolls up to the middle of the screen; scrolling
 * back up separates them again. Visitors who prefer reduced motion see the
 * finished layout.
 */

/** How far apart the two pieces start, in px, for the current screen width */
function useConvergeDistance() {
  const pick = () => (window.innerWidth >= 1024 ? Math.min(260, window.innerWidth * 0.16) : 90);
  const [distance, setDistance] = useState(pick);
  useEffect(() => {
    const onResize = () => setDistance(pick());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return distance;
}

const titleClass =
  "font-['Montserrat',sans-serif] font-black text-[32px] md:text-[48px] lg:text-[61px] leading-[1.1] md:leading-[52px] lg:leading-[60px] text-black uppercase";

interface CircleFeatureProps {
  image: string;
  imageAlt: string;
  title: ReactNode;
  /** Body copy inside the circle */
  children: ReactNode;
}

export default function CircleFeature({ image, imageAlt, title, children }: CircleFeatureProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const distance = useConvergeDistance();

  // 0 when the section's top enters the bottom of the screen,
  // 1 when the section's centre reaches the centre of the screen
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  // Smooths out jumpy wheel and trackpad steps
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  const imageX = useTransform(progress, [0, 1], [-distance, 0]);
  const circleX = useTransform(progress, [0, 1], [distance, 0]);
  const opacity = useTransform(progress, [0, 0.4], [0, 1]);

  const still = reduceMotion ?? false;

  return (
    <div ref={ref} className="w-full flex justify-center px-4 md:px-6">
      <div className="w-full max-w-[1440px] flex flex-col lg:flex-row items-center justify-center">
        <motion.img
          src={image}
          alt={imageAlt}
          style={still ? undefined : { x: imageX, opacity }}
          className="relative z-0 w-[280px] md:w-[400px] xl:w-[570px] aspect-square object-cover shrink-0 lg:-mr-[140px] xl:-mr-[200px]"
        />
        <motion.div
          style={still ? undefined : { x: circleX, opacity }}
          className="relative z-10 -mt-[48px] lg:mt-0 bg-[#fd0] w-full max-w-[560px] lg:max-w-none rounded-[32px] lg:rounded-full lg:w-[680px] lg:h-[667px] xl:w-[884px] xl:h-[867px] shrink-0 flex flex-col justify-center gap-[20px] md:gap-[30px] p-[32px] md:p-[48px] lg:px-[110px] xl:px-[146px]"
        >
          <h2 className={titleClass}>{title}</h2>
          <div
            className="text-black text-[18px] md:text-[22px] xl:text-[25px] leading-[28px] md:leading-[36px] xl:leading-[48px]"
            style={{ fontFamily: "Avenir, sans-serif", fontWeight: 400 }}
          >
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
