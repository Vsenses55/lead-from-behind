import { motion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import SiteNav from "../components/SiteNav";
import InstagramPosts from "../components/InstagramPosts";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import CircleFeature from "../components/CircleFeature";

import imgHeroMark from "../../assets/about/hero-b-mark.svg";
import imgMeetCca from "../../assets/about/section-meet-cca.png";
import imgHealthEquity from "../../assets/about/section-health-equity.png";
import imgCircleMark from "../../assets/about/circle-b-mark.svg";
import iconPreventable from "../../assets/about/icon-preventable.svg";
import iconArrowDown from "../../assets/how-to-prevent/icon-arrow-down.svg";

/* ------------------------------------------------------------------ */
/* Shared styles — same scale as How to Prevent and Act                */
/* ------------------------------------------------------------------ */

const h2Class =
  "font-['Montserrat',sans-serif] font-black text-[28px] md:text-[40px] lg:text-[51px] leading-[1.1] md:leading-[46px] lg:leading-[54px] text-[#28324b] uppercase";
const bodyClass = "text-[18px] md:text-[20px] leading-[28px] md:leading-[32px] text-[#28324b]";
const bodyFont = { fontFamily: "Avenir, sans-serif", fontWeight: 400 } as const;
/** Large statement copy (Body xL in the design) */
const statementClass =
  "text-[20px] md:text-[25px] lg:text-[31px] leading-[30px] md:leading-[38px] lg:leading-[48px]";

/* ------------------------------------------------------------------ */
/* Image + copy rows, alternating sides like the other pages           */
/* ------------------------------------------------------------------ */

interface AboutRowProps {
  image: string;
  imageAlt: string;
  /** The Figma frame's box for the image (width / height) */
  aspect: string;
  /** Crops the 555px cutout the way the Figma frame does */
  imageStyle: CSSProperties;
  imageSide: "left" | "right";
  children: ReactNode;
}

function AboutRow({ image, imageAlt, aspect, imageStyle, imageSide, children }: AboutRowProps) {
  return (
    <div className="w-full flex justify-center px-4 md:px-6">
      <div className="w-full max-w-[1136px] flex flex-col md:flex-row gap-[32px] md:gap-[48px] lg:gap-[64px] items-center justify-center">
        <div
          className={`relative w-full max-w-[400px] md:max-w-[536px] md:flex-1 ${
            imageSide === "right" ? "md:order-2" : ""
          }`}
          style={{ aspectRatio: aspect }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <img alt={imageAlt} className="absolute max-w-none" style={imageStyle} src={image} />
          </div>
        </div>
        <div
          className={`flex flex-col gap-[20px] md:gap-[32px] items-center md:items-start text-center md:text-left w-full md:flex-1 md:max-w-[536px] ${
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

export default function AboutPage() {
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
            src={imgHeroMark}
            alt="Lead From Behind B mark"
            width={430}
            height={430}
            className="w-[240px] md:w-[340px] lg:w-[430px] h-auto"
          />
          <h1 className="font-['Montserrat',sans-serif] font-black uppercase text-center text-[#28324b]">
            <span className="block text-[clamp(30px,10vw,44px)] md:text-[72px] lg:text-[90px] leading-[1] md:leading-[72px] lg:leading-[84px]">
              Introducing
            </span>
            <span className="block text-[#0072ca] text-[clamp(24px,7.5vw,32px)] md:text-[56px] lg:text-[76px] leading-[1.1] md:leading-[58px] lg:leading-[70px]">
              Lead from behind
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

        {/* Content sections — same 64 / 120 rhythm as the other pages */}
        <main className="w-full flex flex-col gap-[64px] md:gap-[120px] pt-[48px] md:pt-[80px] pb-[64px] md:pb-[120px]">
          {/* Why: messaging card, then the guideline statement */}
          <div className="w-full flex flex-col items-center gap-[40px] md:gap-[64px]">
            <Reveal className="w-full flex justify-center px-4 md:px-6">
              <div className="w-full max-w-[1440px] bg-[#28324b] rounded-[20px] md:rounded-[25px] flex flex-col items-center gap-[24px] md:gap-[36px] p-[40px] md:p-[60px] lg:px-[80px] lg:py-[70px]">
                <img
                  src={iconPreventable}
                  alt=""
                  width={131}
                  height={122}
                  className="w-[88px] md:w-[131px] h-auto"
                />
                <p className={`max-w-[1120px] text-center text-white ${statementClass}`} style={bodyFont}>
                  Because colon cancer is the second biggest cancer killer in America. It’s
                  rising in young people.{" "}
                  <span className="text-[#fd0]" style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700 }}>
                    Yet, it’s preventable.
                  </span>{" "}
                  Yep, you read that right — colon cancer is preventable. And the best way to
                  prevent it is by having a colonoscopy.
                </p>
              </div>
            </Reveal>
            <Reveal direction="fade" className="w-full flex justify-center px-4 md:px-6">
              <p className={`max-w-[1120px] text-center text-[#28324b] ${statementClass}`} style={bodyFont}>
                This year, guidelines lowered the recommended age of your first colonoscopy to
                45. Now, 20 million more Americans are eligible to get checked!
              </p>
            </Reveal>
          </div>

          {/* Meet the Colorectal Cancer Alliance */}
          <Reveal direction="right">
            <AboutRow
              imageSide="right"
              image={imgMeetCca}
              imageAlt="A crowd of Colorectal Cancer Alliance supporters in blue shirts"
              aspect="536 / 533"
              imageStyle={{ height: "105.71%", left: "-2.56%", top: "-2.7%", width: "105.11%" }}
            >
              <div className="flex flex-col gap-[16px] md:gap-[24px] items-center md:items-start">
                <h2 className={h2Class}>Meet the Colorectal Cancer Alliance</h2>
                <p className="font-['Montserrat',sans-serif] font-bold text-[18px] md:text-[20px] leading-[26px] md:leading-[28px] text-[#28324b] uppercase max-w-[384px]">
                  The largest colon cancer non-profit in the US
                </p>
              </div>
              <p className={bodyClass} style={bodyFont}>
                Founded in 1999 by a group of 41 survivors, caregivers, and friends, the
                Alliance exists to end colorectal cancer in our lifetime.
              </p>
            </AboutRow>
          </Reveal>

          {/* Health equity is an issue */}
          <Reveal direction="left">
            <AboutRow
              imageSide="left"
              image={imgHealthEquity}
              imageAlt="Two women hugging"
              aspect="536 / 535"
              imageStyle={{ height: "105.92%", left: "-2.86%", top: "-3.1%", width: "105.71%" }}
            >
              <h2 className={h2Class}>Health equity is an issue</h2>
              <p className={bodyClass} style={bodyFont}>
                Like many issues in America, colon cancer disproportionately affects people of
                color. The health disparities are systemic and real.
              </p>
              <ul className={`${bodyClass} list-disc pl-[28px] text-left flex flex-col gap-[8px]`} style={bodyFont}>
                <li>Black Americans are 20% more likely to get colon cancer and 40% more likely to die from it</li>
                <li>Later-stage diagnosis and lower quality of care</li>
                <li>Lower insurance coverage limits access to colonoscopies</li>
              </ul>
            </AboutRow>
          </Reveal>

          {/* The people behind LFB */}
          <CircleFeature image={imgCircleMark} imageAlt="Lead From Behind B mark" title="The people behind LFB">
            Founded by Brooks Bell, tech entrepreneur and colon cancer survivor, and powered
            by the Colorectal Cancer Alliance, the largest nonprofit organization dedicated to
            colon cancer, LEAD FROM BEHIND was created in partnership with Ryan Reynolds and
            his creative agency Maximum Effort.
          </CircleFeature>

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
