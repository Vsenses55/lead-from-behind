import { Link, NavLink } from "react-router";
import svgPaths from "../../imports/svg-0fgve89dfr";

/**
 * Yellow site navigation bar, shared by the homepage and subpages.
 */
export default function SiteNav() {
  return (
    <nav className="bg-[#ffdd00] w-full h-[60px] md:h-[96px] shrink-0">
      <div className="h-full flex items-center justify-between px-4 md:px-9">
        {/* Logo - Always visible */}
        <Link to="/" aria-label="Lead From Behind home" className="block h-[30px] md:h-[40px] w-[112px] md:w-[150px] shrink-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 150 40">
            <g clipPath="url(#clip0_1_1702)">
              <path d={svgPaths.p12daa380} fill="black" />
              <path d={svgPaths.p3b54a100} fill="black" />
              <path d={svgPaths.p3283e546} fill="black" />
              <path d={svgPaths.p2f01fe00} fill="black" />
              <path d={svgPaths.p23b58800} fill="black" />
              <path d={svgPaths.p397e1a00} fill="black" />
              <path d={svgPaths.p2569c900} fill="black" />
              <path d={svgPaths.p1a78b900} fill="black" />
              <path d={svgPaths.p22fbb080} fill="black" />
              <path d={svgPaths.p10c12148} fill="black" />
              <path d={svgPaths.p3f5e2600} fill="black" />
              <path d={svgPaths.p4567d00} fill="black" />
              <path d={svgPaths.p3503f300} fill="black" />
              <path d={svgPaths.p34bd3060} fill="black" />
              <path d={svgPaths.p10705f00} fill="black" />
              <path d={svgPaths.p1da84500} fill="black" />
              <path d={svgPaths.p24f32900} fill="black" />
            </g>
            <defs>
              <clipPath id="clip0_1_1702">
                <rect fill="white" height="40" width="150" />
              </clipPath>
            </defs>
          </svg>
        </Link>

        {/* Hamburger Menu - Mobile Only */}
        <button className="md:hidden flex flex-col gap-[5px] w-[24px] h-[18px] justify-center items-center">
          <div className="w-full h-[2px] bg-black"></div>
          <div className="w-full h-[2px] bg-black"></div>
          <div className="w-full h-[2px] bg-black"></div>
        </button>

        {/* Navigation Items - Desktop Only */}
        <div className="hidden md:flex items-center gap-[27.3px] h-[30px]">
          <div className="flex items-center justify-center h-full">
            <NavLink
              to="/how-to-prevent"
              className={({ isActive }) =>
                `text-[16px] leading-[32px] text-[#28324b] uppercase tracking-[0.3px] whitespace-nowrap border-b-2 transition-colors ${isActive ? "border-[#28324b]" : "border-transparent hover:border-[#28324b]"}`
              }
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
            >
              How to Prevent
            </NavLink>
          </div>
          <div className="flex items-center justify-center h-full">
            <p className="text-[16px] leading-[32px] text-[#28324b] uppercase tracking-[0.3px] whitespace-nowrap" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}>
              Act
            </p>
          </div>
          <div className="flex items-center justify-center h-full">
            <p className="text-[16px] leading-[32px] text-[#28324b] uppercase tracking-[0.3px] whitespace-nowrap" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}>
              About
            </p>
          </div>
        </div>

        {/* Donate Button - Always visible */}
        <div className="h-[40px] md:h-[54px] relative shrink-0">
          <div className="bg-[#0072ca] rounded-[6px] h-full px-4 md:px-[40px] py-2 md:py-[16px]">
            <div className="flex items-center justify-center h-full gap-2 md:gap-[10px]">
              <div className="h-[14px] md:h-[16.981px] w-[15.6px] md:w-[18.915px] shrink-0">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.9147 16.9808">
                  <path 
                    clipRule="evenodd" 
                    d={svgPaths.p280b7d80} 
                    fill="white" 
                    fillRule="evenodd" 
                  />
                </svg>
              </div>
              <p className="text-[14px] md:text-[16px] leading-[20px] md:leading-[24px] text-white text-center whitespace-nowrap" style={{ fontFamily: 'Avenir, sans-serif', fontWeight: 900 }}>
                Donate
              </p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
