import { motion } from "motion/react";
import { useEffect, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { useLocation } from "react-router";
import SiteNav from "../components/SiteNav";
import SignupForm from "../components/SignupForm";
import InstagramPosts from "../components/InstagramPosts";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import CircleFeature from "../components/CircleFeature";
import svgPaths from "../../imports/svg-0fgve89dfr";

import imgHero from "../../assets/act/hero-three-actions.png";
import imgSupport from "../../assets/act/section-support.png";
import imgRecommendation from "../../assets/act/section-support-cca.png";
import imgHelpline from "../../assets/act/section-support-cca-2.png";
import imgNoMoney from "../../assets/act/section-no-money.png";
import iconBirthday from "../../assets/act/icon-birthday.svg";
import logoCca from "../../assets/act/logo-cca.svg";
import iconArrowDown from "../../assets/how-to-prevent/icon-arrow-down.svg";

/* ------------------------------------------------------------------ */
/* Shared styles — same scale as the homepage and How to Prevent       */
/* ------------------------------------------------------------------ */

const rowTitleClass =
  "font-['Montserrat',sans-serif] font-extrabold text-[28px] md:text-[39px] leading-[1.1] md:leading-[43px] text-[#28324b]";
const bodyClass = "text-[18px] md:text-[20px] leading-[28px] md:leading-[32px] text-[#28324b]";
const bodyFont = { fontFamily: "Avenir, sans-serif", fontWeight: 400 } as const;

/** Id of the signup form section, the target of "tell us" and /act#join */
const JOIN_ID = "join";

/**
 * Smooth-scroll to the signup form, then put the cursor in First Name so the
 * visitor can start typing straight away.
 */
function scrollToJoin() {
  const form = document.getElementById(JOIN_ID);
  if (!form) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  const focusFirstField = () =>
    document.getElementById("firstName")?.focus({ preventScroll: true });
  if (reduce) focusFirstField();
  else if ("onscrollend" in window) window.addEventListener("scrollend", focusFirstField, { once: true });
  else window.setTimeout(focusFirstField, 800);
}

/** Blue pill button with the yellow arrow, as on the homepage */
function PillButton({
  children,
  href,
  onClick,
  external,
}: {
  children: ReactNode;
  href: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="bg-[#0072ca] h-[50px] md:h-[60px] rounded-[40px] px-6 md:px-[30px] py-3 md:py-[19px] inline-flex gap-2 md:gap-[10px] items-center justify-center cursor-pointer hover:bg-[#147bca] transition-colors focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#fd0]"
    >
      <span
        className="text-[18px] md:text-[20px] leading-[24px] md:leading-[32px] text-white whitespace-nowrap"
        style={{ fontFamily: "Avenir, sans-serif", fontWeight: 900 }}
      >
        {children}
      </span>
      <span className="block h-[14px] md:h-[16px] w-[18px] md:w-[20px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16" aria-hidden>
          <path d={svgPaths.p204a5900} fill="#FFDD00" />
        </svg>
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Image + copy rows, alternating sides like the homepage              */
/* ------------------------------------------------------------------ */

interface InfoRowProps {
  image: string;
  imageAlt: string;
  /** The Figma frame's box for the image (width / height) */
  aspect: string;
  /** Crops the 555px cutout the way the Figma frame does */
  imageStyle: CSSProperties;
  imageSide: "left" | "right";
  children: ReactNode;
}

function InfoRow({ image, imageAlt, aspect, imageStyle, imageSide, children }: InfoRowProps) {
  return (
    <div className="w-full flex justify-center px-4 md:px-6">
      <div className="w-full max-w-[1136px] flex flex-col md:flex-row gap-[32px] md:gap-[48px] lg:gap-[64px] items-center justify-center">
        <div
          className={`relative w-full max-w-[400px] md:max-w-[525px] md:flex-1 ${
            imageSide === "right" ? "md:order-2" : ""
          }`}
          style={{ aspectRatio: aspect }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <img alt={imageAlt} className="absolute max-w-none" style={imageStyle} src={image} />
          </div>
        </div>
        <div
          className={`flex flex-col gap-[24px] md:gap-[32px] items-center md:items-start text-center md:text-left w-full md:flex-1 md:max-w-[525px] ${
            imageSide === "right" ? "md:order-1" : ""
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function ActPage() {
  const { hash } = useLocation();

  // Arriving at /act#join (from another page or a shared link) lands on the
  // form. Waits a frame so it runs after the site's scroll-to-top.
  useEffect(() => {
    if (hash !== `#${JOIN_ID}`) return;
    const id = requestAnimationFrame(() =>
      document.getElementById(JOIN_ID)?.scrollIntoView({ block: "start" }),
    );
    return () => cancelAnimationFrame(id);
  }, [hash]);

  const onTellUs = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToJoin();
  };

  return (
    <div className="w-full min-h-screen bg-[#ECECEC]">
      <SiteNav />

      {/* overflow-x-hidden stays below the nav so the sticky nav keeps
          working (see the note in HowToPreventPage) */}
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
            alt="Smiling woman with dark hair"
            className="w-[240px] md:w-[340px] lg:w-[430px] aspect-square object-cover"
          />
          <h1 className="font-['Montserrat',sans-serif] font-black uppercase text-center text-[#28324b]">
            <span className="block text-[clamp(30px,10vw,44px)] md:text-[72px] lg:text-[90px] leading-[1] md:leading-[72px] lg:leading-[84px]">
              Get involved.
            </span>
            <span className="block text-[#0072ca] text-[clamp(24px,7.5vw,32px)] md:text-[56px] lg:text-[76px] leading-[1.1] md:leading-[58px] lg:leading-[70px]">
              Help prevent cancer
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
          {/* Birthday card */}
          <Reveal className="w-full flex justify-center px-4 md:px-6">
            <div className="w-full max-w-[1440px] bg-[#28324b] rounded-[20px] md:rounded-[25px] flex flex-col items-center gap-[28px] md:gap-[40px] p-[40px] md:p-[60px] lg:px-[120px] lg:py-[70px]">
              <img src={iconBirthday} alt="" width={158} height={158} className="w-[104px] md:w-[158px] h-auto" />
              <p
                className="max-w-[1020px] text-center text-white text-[20px] md:text-[25px] lg:text-[31px] leading-[30px] md:leading-[38px] lg:leading-[48px]"
                style={bodyFont}
              >
                <span
                  className="block text-[#fd0]"
                  style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700 }}
                >
                  Tell us your birthday
                </span>
                Let us know so we can surprise you with “gifts” that you never knew you
                wanted. Especially when you turn 45 (the age you can start getting
                colonoscopies).
              </p>
              <PillButton href={`#${JOIN_ID}`} onClick={onTellUs}>
                tell us
              </PillButton>
            </div>
          </Reveal>

          {/* Support the Colorectal Cancer Alliance */}
          <Reveal direction="right">
            <InfoRow
              imageSide="right"
              image={imgSupport}
              imageAlt="A crowd of Colorectal Cancer Alliance supporters in blue shirts"
              aspect="525 / 528"
              imageStyle={{ height: "105.11%", left: "-3.05%", top: "-2.65%", width: "105.71%" }}
            >
              <div className="flex flex-col gap-[20px] md:gap-[24px] items-center md:items-start">
                <h2 className={rowTitleClass}>Support the Colorectal Cancer Alliance</h2>
                <img
                  src={logoCca}
                  alt="Colorectal Cancer Alliance"
                  width={213}
                  height={87}
                  className="w-[170px] md:w-[213px] h-auto"
                />
              </div>
              <p className={bodyClass} style={bodyFont}>
                You can help fund colonoscopies and other types of screening, and provide
                financial support for transport and lodging during treatment.
              </p>
            </InfoRow>
          </Reveal>

          {/* Get a personalized recommendation */}
          <Reveal direction="left">
            <InfoRow
              imageSide="left"
              image={imgRecommendation}
              imageAlt="Two people hugging"
              aspect="525 / 524"
              imageStyle={{ height: "105.92%", left: "-2.95%", top: "-3.02%", width: "105.71%" }}
            >
              <h2 className={rowTitleClass}>Get a personalized recommendation</h2>
              <p className={bodyClass} style={bodyFont}>
                Take a short quiz from the Alliance to learn how you should get checked,
                based on your personal risk factors.
              </p>
              {/* TODO: point this at the Alliance's screening quiz */}
              <PillButton href="https://www.ccalliance.org/" external>
                get involved
              </PillButton>
            </InfoRow>
          </Reveal>

          {/* Call the Alliance helpline */}
          <Reveal direction="right">
            <InfoRow
              imageSide="right"
              image={imgHelpline}
              imageAlt="A group of supporters smiling together"
              aspect="525 / 526"
              imageStyle={{ height: "105.51%", left: "-2.86%", top: "-2.9%", width: "105.71%" }}
            >
              <h2 className={rowTitleClass}>Call the Alliance helpline if you are a patient or caregiver</h2>
              <p className={bodyClass} style={bodyFont}>
                If you or a loved one have already received a colon cancer diagnosis, the
                Alliance is here to help. Our patient and family support staff can provide
                resources, and our community of allies has your back. There are many ways
                to get involved, at your own pace, at the right time for you.
              </p>
              <div className="flex flex-col gap-[16px] md:gap-[24px] items-center md:items-start">
                <p
                  className="text-[18px] md:text-[20px] leading-[28px] md:leading-[32px] text-[#28324b]"
                  style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700 }}
                >
                  Types of things we can help you with:
                </p>
                <ul className={`${bodyClass} list-disc pl-[28px] text-left`} style={bodyFont}>
                  <li>Financial assistance</li>
                  <li>Help getting a colonoscopy</li>
                  <li>Matching with a buddy</li>
                  <li>Help figuring out your insurance questions</li>
                  <li>Questions to ask your doctor</li>
                </ul>
                <p className={bodyClass} style={bodyFont}>
                  Helpline:{" "}
                  <a
                    href="tel:+18774222030"
                    className="font-bold underline decoration-2 underline-offset-4 hover:text-[#0072ca]"
                  >
                    (877) 422-2030
                  </a>
                </p>
              </div>
            </InfoRow>
          </Reveal>

          {/* There's no money */}
          <CircleFeature image={imgNoMoney} imageAlt="Man with a short beard looking thoughtful" title="There’s no money">
            Despite the lives lost, the money that colon cancer raises is often a
            single-digit fraction of what we spend researching other top cancers, because
            of the stigma, the lack of awareness, and the embarrassment of supporting a
            poop-related disease.
          </CircleFeature>

          {/* Signup form — target of "tell us" */}
          <Reveal direction="up" delay={0.05}>
            <SignupForm id={JOIN_ID} />
          </Reveal>

          {/* Social wall */}
          <Reveal direction="fade">
            <InstagramPosts />
          </Reveal>
        </main>

        <Footer />
      </div>
    </div>
  );
}
