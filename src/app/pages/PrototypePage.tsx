import { motion } from "motion/react";
import svgPaths from "../../imports/svg-0fgve89dfr";
import svgPathsContent from "../../imports/svg-bsxkmkagnk";
import imgVideo from "figma:asset/a67a43242304d62b0f1feba77454bff282ff98e6.png";
import SignupForm from "../components/SignupForm";
import NumberedContent from "../components/NumberedContent";
import NumberedContent2 from "../components/NumberedContent2";
import NumberedContent3 from "../components/NumberedContent3";
import NumberedContent4 from "../components/NumberedContent4";
import InstagramPosts from "../components/InstagramPosts";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import SiteNav from "../components/SiteNav";

export default function PrototypePage() {
  return (
    <div className="w-screen relative left-[50%] right-[50%] -mx-[50vw] bg-[#ECECEC]">
      <SiteNav />

      {/* Reveal animations (direction="left"/"right") translate sections
          off their resting position before they scroll into view, which
          can briefly extend past the right edge of the viewport and cause
          horizontal scroll. Clip that here, scoped below the nav so it
          never becomes the nav's containing/scrolling ancestor. */}
      <div className="overflow-x-hidden">

      {/* Hero Section with Background Image */}
      <div className="relative w-full h-[600px] md:h-[700px] lg:h-[900px] xl:h-[1000px]">
        <img 
          alt="Hero background" 
          className="absolute inset-0 w-full h-full object-cover" 
          src={imgVideo} 
        />
        <div className="absolute inset-0 flex items-end px-6 py-10 md:px-[120px] md:py-[80px]">
          <div className="max-w-[1280px] w-full flex items-end">
            <motion.div
              className="flex flex-col gap-6 md:gap-[33px] items-start pr-0 md:pr-[24px]"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-['Montserrat',sans-serif] font-black text-[32px] md:text-[61px] lg:text-[90px] leading-[1.1] md:leading-[60px] lg:leading-[84px] text-white uppercase">
                WE'RE ON A MISSION TO MAKE COLON CANCER FAMOUS.
              </h1>
              <button className="bg-[#147bca] h-[50px] md:h-[60px] rounded-[40px] px-6 md:px-[30px] py-3 md:py-[19px] flex gap-2 md:gap-[10px] items-center justify-center cursor-pointer hover:bg-[#fd0] transition-colors group">
                <span className="text-[18px] md:text-[20px] leading-[24px] md:leading-[32px] text-white group-hover:text-black whitespace-nowrap transition-colors" style={{ fontFamily: 'Avenir, sans-serif', fontWeight: 900 }}>
                  learn why
                </span>
                <div className="h-[14px] md:h-[16px] w-[18px] md:w-[20px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
                    <path d={svgPaths.p204a5900} fill="#FFDD00" className="group-hover:fill-[#28324B]" />
                  </svg>
                </div>
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content Sections Container with 120px vertical spacing */}
      <div className="w-full flex flex-col gap-[64px] md:gap-[120px] pt-[48px] md:pt-[120px] pb-[64px] md:pb-[120px]">
        {/* 4 Shocking Facts Section */}
        <Reveal className="w-full flex justify-center px-4 md:px-6">
          <div className="w-full max-w-[1440px]">
            <div className="bg-[#28324b] flex flex-col gap-[24px] md:gap-[32px] items-center p-[40px] md:p-[60px] lg:p-[80px] rounded-[20px] md:rounded-[25px]">
              {/* Title Section */}
              <div className="flex flex-col gap-[4px] items-start text-center text-white uppercase w-full">
                <p className="font-['Montserrat',sans-serif] font-black text-[40px] md:text-[60px] lg:text-[76px] leading-[1.1] md:leading-[70px] w-full">
                  4 SHOCKING FACTS
                </p>
                <p className="font-['Montserrat',sans-serif] font-black text-[28px] md:text-[40px] lg:text-[51px] leading-[1.1] md:leading-[54px] w-full">
                  ABOUT COLON CANCER
                </p>
              </div>

              {/* Spoiler Section */}
              <div className="flex flex-col items-center justify-center w-full">
                <p className="font-['Montserrat',sans-serif] font-bold text-[18px] md:text-[24px] lg:text-[31px] leading-[1.2] md:leading-[35px] text-center text-white uppercase max-w-[572px]">
                  <span className="text-[#fd0]">spoiler:</span>
                  <span> colon cancer is the PREVENTABLE cancer</span>
                </p>
              </div>

              {/* Arrow */}
              <div className="h-[50px] md:h-[65.45px] w-[11px] md:w-[14.64px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.64 65.45">
                  <g clipPath="url(#clip0_50_975)">
                    <path d={svgPathsContent.p3bc29400} fill="#FFDD00" />
                    <path d={svgPathsContent.p139c1440} fill="#FFDD00" />
                  </g>
                  <defs>
                    <clipPath id="clip0_50_975">
                      <rect fill="white" height="65.45" width="14.64" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Numbered Content Section — alternating slide direction so the
            list doesn't reveal the same way four times in a row */}
        <Reveal direction="left">
          <NumberedContent />
        </Reveal>
        <Reveal direction="right">
          <NumberedContent2 />
        </Reveal>
        <Reveal direction="left">
          <NumberedContent3 />
        </Reveal>
        <Reveal direction="right">
          <NumberedContent4 />
        </Reveal>

        {/* Signup Form Section */}
        <Reveal direction="up" delay={0.05}>
          <SignupForm />
        </Reveal>

        {/* Instagram Posts Section */}
        <Reveal direction="fade">
          <InstagramPosts />
        </Reveal>
      </div>

      {/* Footer Section */}
      <Footer />
      </div>
    </div>
  );
}