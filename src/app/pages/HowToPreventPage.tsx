import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import SiteNav from "../components/SiteNav";
import InstagramPosts from "../components/InstagramPosts";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import CancerIcon from "../components/CancerIcon";

import imgHero from "../../assets/how-to-prevent/hero-why.png";
import imgRelax from "../../assets/how-to-prevent/section-relax.png";
import imgPainless from "../../assets/how-to-prevent/section-painless.png";
import imgAlmostAll from "../../assets/how-to-prevent/section-almost-all.png";
import iconArrowDown from "../../assets/how-to-prevent/icon-arrow-down.svg";
import iconLiquids from "../../assets/how-to-prevent/icon-liquids.svg";
import iconStethoscope from "../../assets/how-to-prevent/icon-stethoscope.svg";
import illoColonoscopiesRule from "../../assets/how-to-prevent/illustration-colonoscopies-rule.svg";

/* ------------------------------------------------------------------ */
/* Shared type styles — same scale the homepage uses                  */
/* ------------------------------------------------------------------ */

const h1Class =
  "font-['Montserrat',sans-serif] font-black text-[32px] md:text-[48px] lg:text-[61px] leading-[1.1] md:leading-[52px] lg:leading-[60px] text-[#28324b] uppercase";
const h2Class =
  "font-['Montserrat',sans-serif] font-black text-[28px] md:text-[40px] lg:text-[51px] leading-[1.1] md:leading-[46px] lg:leading-[54px] text-[#28324b] uppercase";
const stepTitleClass =
  "font-['Montserrat',sans-serif] font-bold text-[18px] md:text-[20px] leading-[26px] md:leading-[32px] text-[#28324b] uppercase";
const bodyClass =
  "text-[18px] md:text-[20px] leading-[28px] md:leading-[32px] text-[#28324b]";
const bodyFont = { fontFamily: "Avenir, sans-serif", fontWeight: 400 } as const;

function Body({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`${bodyClass} flex flex-col gap-[20px] md:gap-[32px] ${className}`} style={bodyFont}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Colonoscopy steps                                                   */
/* ------------------------------------------------------------------ */

interface Step {
  title: string;
  body: ReactNode;
  icon?: { src: string; size: number; alt: string };
}

const stepsBeforeRelax: Step[] = [
  {
    title: "Start with your primary care doctor",
    body: (
      <>
        <p>
          Hopefully, your primary care doc will recommend a colonoscopy anyway when you
          turn 45 (or earlier if you have a family history). If they don’t, ask for one
          yourself. Your doctor should then refer you to a gastroenterologist — a
          specialist in the gut, butt, stomach, and esophagus. They’re the masters of
          colonoscopies, so they can answer any questions we don’t answer here.
        </p>
        <p>
          And if you have a worrying gut problem (like bloody stool), ask your doctor
          about a colonoscopy no matter your age. You’re never too young to get one when
          you have a serious symptom to figure out.
        </p>
      </>
    ),
  },
  {
    title: "Shop for clear liquids and gummy worms",
    body: (
      <>
        <p>
          It all begins with stocking up on clear liquids. “Clear” means you can see
          through it. Orange juice? NOT clear. Apple juice? CLEAR. One of our favs: those
          classic ’80s seltzers! Anything clear in the drink and broth aisles of the
          supermarket is fine — just avoid anything red or purple.
        </p>
        <p>
          Another pro move is to grab some gummy worms (ask your doc first). They don’t
          have to be worms. They could be bears. Really, any clear gummy that’s not red or
          purple. After a long morning of fasting on broth and soda, chewing a handful of
          little gummy fellas for lunch will really hit the spot.
        </p>
        <p>
          So why clear liquids? First, to make the doctor’s job as easy as possible when
          exploring your colon. Second, you’ll want to minimize the… uhhh… intensity of
          your poop. More on that in step 5. Don’t jump ahead — we’re building tension
          here.
        </p>
      </>
    ),
  },
  {
    title: "Fast on your liquids and gummies",
    body: (
      <p>
        You’ve stocked up on plenty of your favorite sports drinks and broth. Get ready —
        you’re about to drink a lot of it. For the next 24 or so hours, drink broth, eat a
        few gummies, and carry on as normal. But once you start pooping, it’s time to put
        the gummies away.
      </p>
    ),
    icon: { src: iconLiquids, size: 190, alt: "" },
  },
];

const stepsAfterRelax: Step[] = [
  {
    title: "The infamous drink",
    body: (
      <>
        <p>
          If you’ve heard of colonoscopies, you’ve probably heard of “the drink.” For
          whatever reason, it has a pretty bad reputation. Part of that is because it used
          to be a HUGE drink (for most people, that’s no longer true). The other part is
          that some people think it tastes terrible. It does. But you’re not alone! The
          internet has devised brilliant ways around this. Chill it. Drink it through a
          straw. Add some Crystal Light. Enjoy that salty, chemical aroma. Then chug.
          Chug. Chug. Remember, you’re a winner.
        </p>
        <p>(P.S. There’s a newer prep pill on the market that you can just swallow. Ask your doc!)</p>
      </>
    ),
  },
  {
    title: "Poop it all out",
    body: (
      <p>
        We won’t go into gross detail here. But the next, very important step is clearing
        everything out. And who doesn’t love a good poop? We may be biased, but we think a
        good poop is one of the greatest things about being human. This one is satisfying,
        and it’s extremely important. By the end, it should honestly feel more like a pee
        than a poop. The goal is a toilet bowl of basically clear (slightly tinted) water,
        and your doctor will probably ask you to do the whole thing again the next morning.
        This is when you’ll be glad you drank all that broth earlier: the more liquid you
        have in you, the more you’ll poop, the clearer your bowl gets, and the more
        camera-ready your colon will be.
      </p>
    ),
  },
  {
    title: "Go to the doctor on the day of your appointment",
    body: (
      <>
        <p>
          The hard part is over! This is where all that glorious clear-liquid drinking,
          gummy chewing, and water pooping pays off. Once you’re in, it’s a four-step
          process:
        </p>
        <ul className="list-disc pl-[28px] flex flex-col gap-[4px]">
          <li>Put on a hospital gown.</li>
          <li>Take off your pants (but leave your socks on, it’s sexier that way).</li>
          <li>Get your IV drugs.</li>
          <li>Take the best nap of your life.</li>
        </ul>
      </>
    ),
    icon: { src: iconStethoscope, size: 221, alt: "" },
  },
  {
    title: "Wake up 30 oblivious minutes later…",
    body: (
      <p>
        Enjoy the drugs and start planning your amazing post-colonoscopy meal. But first,
        check out the pics your doctor just took of your squeaky-clean colon. This is also
        the big reveal! The doctor will swing by to tell you whether you were harboring any
        pesky polyps or other unwelcome guests. If so, you may have just prevented cancer.
        (And in the unlikely event they found a tumor, you’ll know you caught it earlier
        than you would have otherwise.) No matter what, you’ll be glad you did this.
      </p>
    ),
  },
  {
    title: "You did it! Take the rest of the day off.",
    body: (
      <p>
        Tomorrow, tell everyone you know who’s 45 or older to get a colonoscopy and LEAD
        FROM BEHIND too.
      </p>
    ),
  },
];

function StepItem({ step, number }: { step: Step; number: number }) {
  return (
    <li className="flex flex-col gap-[16px] md:gap-[20px]">
      <h3 className={stepTitleClass}>
        {number}. {step.title}
      </h3>
      {step.icon ? (
        <div className="flex flex-col md:flex-row gap-[24px] md:gap-[80px] items-center">
          <Body className="flex-1 md:max-w-[760px]">{step.body}</Body>
          <img
            src={step.icon.src}
            alt={step.icon.alt}
            width={step.icon.size}
            height={step.icon.size}
            className="shrink-0 w-[140px] md:w-auto h-auto"
            style={{ maxWidth: step.icon.size }}
          />
        </div>
      ) : (
        <Body>{step.body}</Body>
      )}
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Fact rows (image + copy, alternating like the homepage)             */
/* ------------------------------------------------------------------ */

interface FactRowProps {
  image: string;
  imageAlt: string;
  /** Fits the 2× (1110px) cutout into the 536 × 549 box like the Figma frame */
  imageStyle: React.CSSProperties;
  title: string;
  subtitle: string;
  body: string;
  imageSide: "left" | "right";
}

function FactRow({ image, imageAlt, imageStyle, title, subtitle, body, imageSide }: FactRowProps) {
  return (
    <div className="w-full flex justify-center px-4 md:px-6">
      <div className="w-full max-w-[1136px] flex flex-col md:flex-row gap-[32px] md:gap-[48px] lg:gap-[64px] items-center justify-center">
        <div
          className={`relative w-full max-w-[400px] md:max-w-[536px] md:flex-1 aspect-[536/549] ${
            imageSide === "right" ? "md:order-2" : ""
          }`}
        >
          <div className="absolute inset-0 overflow-hidden">
            <img alt={imageAlt} className="absolute max-w-none" style={imageStyle} src={image} />
          </div>
        </div>
        <div
          className={`flex flex-col gap-[16px] md:gap-[24px] items-center md:items-start text-center md:text-left w-full md:flex-1 md:max-w-[536px] ${
            imageSide === "right" ? "md:order-1" : ""
          }`}
        >
          <h2 className={h2Class}>{title}</h2>
          <p className="font-['Montserrat',sans-serif] font-bold text-[20px] md:text-[25px] leading-[28px] md:leading-[36px] text-[#28324b] uppercase">
            {subtitle}
          </p>
          <p className={bodyClass} style={bodyFont}>
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* "Afraid of your colonoscopy? Relax." — photo and yellow circle      */
/* slide together as the section scrolls up to the middle of the screen */
/* ------------------------------------------------------------------ */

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

function RelaxSection() {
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
          src={imgRelax}
          alt="Smiling woman with curly hair"
          style={still ? undefined : { x: imageX, opacity }}
          className="relative z-0 w-[280px] md:w-[400px] xl:w-[570px] aspect-square object-cover shrink-0 lg:-mr-[140px] xl:-mr-[200px]"
        />
        <motion.div
          style={still ? undefined : { x: circleX, opacity }}
          className="relative z-10 -mt-[48px] lg:mt-0 bg-[#fd0] w-full max-w-[560px] lg:max-w-none rounded-[32px] lg:rounded-full lg:w-[680px] lg:h-[667px] xl:w-[884px] xl:h-[867px] shrink-0 flex flex-col justify-center gap-[20px] md:gap-[30px] p-[32px] md:p-[48px] lg:px-[110px] xl:px-[146px]"
        >
          <h2 className={h1Class.replace("text-[#28324b]", "text-black")}>Afraid of your colonoscopy? Relax.</h2>
          <p
            className="text-black text-[18px] md:text-[22px] xl:text-[25px] leading-[28px] md:leading-[36px] xl:leading-[48px]"
            style={bodyFont}
          >
            Everything about colonoscopies has gotten better in the last decade. The
            drugs are amazing. There are alternatives to the drink that comes in a jug.
            And they’re very safe.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function HowToPreventPage() {
  return (
    <div className="w-full min-h-screen bg-[#ECECEC]">
      <SiteNav />

      {/* overflow-x-hidden is scoped to below the nav only. Putting it on
          the page root instead breaks the sticky nav above it: that root
          becomes the nav's "nearest scrolling ancestor" for position:
          sticky purposes, and since this root never scrolls on its own
          (the page itself does), the nav just sits static and scrolls
          away with everything else instead of sticking to the top. */}
      <div className="overflow-x-hidden">

      {/* Hero */}
      <motion.header
        className="w-full flex flex-col items-center gap-[28px] md:gap-[48px] px-4 md:px-6 pt-[40px] md:pt-[56px]"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={imgHero}
          alt="Smiling man with glasses"
          className="w-[240px] md:w-[340px] lg:w-[430px] aspect-square object-cover"
        />
        <h1 className="font-['Montserrat',sans-serif] font-black uppercase text-center text-[#28324b]">
          <span className="block text-[clamp(28px,9vw,44px)] md:text-[72px] lg:text-[90px] leading-[1] md:leading-[72px] lg:leading-[84px]">
            Colonoscopies
          </span>
          <span className="block text-[#0072ca] text-[30px] md:text-[48px] lg:text-[61px] leading-[1.1] md:leading-[52px] lg:leading-[60px]">
            Why they rule
          </span>
        </h1>
        <img
          src={iconArrowDown}
          alt=""
          width={14.64}
          height={65.45}
          className="h-[50px] md:h-[65.45px] w-auto"
        />
      </motion.header>

      {/* Content sections — same 64 / 120 rhythm as the homepage */}
      <main className="w-full flex flex-col gap-[64px] md:gap-[120px] pt-[48px] md:pt-[80px] pb-[64px] md:pb-[120px]">
        {/* Messaging header card */}
        <Reveal className="w-full flex justify-center px-4 md:px-6">
          <div className="w-full max-w-[1440px] bg-[#28324b] rounded-[20px] md:rounded-[25px] flex flex-col items-center gap-[24px] md:gap-[36px] p-[40px] md:p-[60px] lg:px-[80px] lg:py-[70px]">
            <CancerIcon className="w-[96px] md:w-[148px] h-auto" />
            <p
              className="max-w-[1020px] text-center text-white text-[20px] md:text-[25px] lg:text-[31px] leading-[30px] md:leading-[38px] lg:leading-[48px]"
              style={bodyFont}
            >
              They’re easier than you think. Even better, they don’t just detect colon
              cancer — they help prevent it.
            </p>
          </div>
        </Reveal>

        {/* The colonoscopy demystified */}
        <Reveal direction="left" className="w-full flex justify-center px-4 md:px-6">
          <div className="w-full max-w-[1136px] flex flex-col md:flex-row gap-[32px] md:gap-[48px] lg:gap-[96px] items-center">
            <img
              src={illoColonoscopiesRule}
              alt=""
              width={400}
              height={421}
              className="w-[240px] md:w-[300px] lg:w-[400px] h-auto shrink-0 md:order-2"
            />
            <div className="flex flex-col gap-[24px] md:gap-[40px] md:flex-1 md:order-1">
              <h2 className={`${h1Class} text-center md:text-left`}>The colonoscopy demystified</h2>
              <Body>
                <p>
                  Look, we get it: colonoscopies are scary. The idea of someone putting a
                  camera up your butt seems embarrassing and invasive, at the very least.
                  But it’s not more invasive than pooping in a bag for the rest of your
                  life, pumping your veins full of chemo, or the many other horrible things
                  that come with colon and rectal cancer.
                </p>
                <p>
                  Colonoscopies get a bad rap. Or should we say rep? Given how important
                  they are — especially for people 45 and up — we don’t think they should.
                  So let’s start at the beginning and explain exactly what you’ll
                  experience when you get one.
                </p>
              </Body>
            </div>
          </div>
        </Reveal>

        {/* How to get a colonoscopy — steps 1–3 */}
        <Reveal className="w-full flex justify-center px-4 md:px-6">
          <div className="w-full max-w-[1136px] flex flex-col gap-[32px] md:gap-[48px]">
            <h2 className={`${h1Class} text-center md:text-left`}>
              How to get a<br className="hidden md:block" /> colonoscopy
            </h2>
            <ol className="flex flex-col gap-[40px] md:gap-[48px]">
              {stepsBeforeRelax.map((step, i) => (
                <StepItem key={step.title} step={step} number={i + 1} />
              ))}
            </ol>
          </div>
        </Reveal>

        {/* Afraid of your colonoscopy? Relax. */}
        <RelaxSection />

        {/* How to get a colonoscopy — steps 4–8 */}
        <Reveal className="w-full flex justify-center px-4 md:px-6">
          <ol start={4} className="w-full max-w-[1136px] flex flex-col gap-[40px] md:gap-[48px]">
            {stepsAfterRelax.map((step, i) => (
              <StepItem key={step.title} step={step} number={i + 4} />
            ))}
          </ol>
        </Reveal>

        {/* Polyp facts */}
        <Reveal direction="left">
          <FactRow
            imageSide="left"
            image={imgPainless}
            imageAlt="Smiling woman with long hair"
            imageStyle={{ height: "102.24%", left: "-2.36%", top: "0%", width: "104.72%" }}
            title="Polyps are painless bumps"
            subtitle="that can get nastier over time"
            body="You can have glorious poops and still have polyps. There’s no way to know you have one until it’s huge — and maybe too late. Polyps are painless and have no symptoms. They can grow as big as your fingernail and eventually become a tumor if left alone."
          />
        </Reveal>
        <Reveal direction="right">
          <FactRow
            imageSide="right"
            image={imgAlmostAll}
            imageAlt="Smiling man with a beard and glasses"
            imageStyle={{ height: "102.24%", left: "-2.36%", top: "0%", width: "104.72%" }}
            title="Almost all colon cancer"
            subtitle="starts as a polyp"
            body="Polyps grow all the time. All you need to do to avoid colon cancer is stay polyp-free, and getting colonoscopies is the only way to make sure you are."
          />
        </Reveal>

        {/* Social wall — same component as the homepage */}
        <Reveal direction="fade">
          <InstagramPosts />
        </Reveal>
      </main>

      <Footer />
      </div>
    </div>
  );
}
