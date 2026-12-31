import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import svgPaths from "../../imports/svg-0fgve89dfr";

/** Site menu, shared by the mobile overlay. Add `to` as pages come online. */
const menuItems: { label: string; to?: string }[] = [
  { label: "How to Prevent", to: "/how-to-prevent" },
  { label: "Act", to: "/act" },
  { label: "About", to: "/about" },
];

const ease = [0.22, 1, 0.36, 1] as const;

/** Menu overlay colors. The bar switches to MENU_BG while the menu is open. */
const MENU_BG = "#28324b";
const MENU_TEXT = "#ffffff";
const MENU_ACTIVE = "#ffdd00";

/**
 * Yellow site navigation bar, shared by the homepage and subpages.
 * Below md the hamburger opens a full-screen yellow menu overlay.
 */
export default function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  // Hide-on-scroll-down / reveal-on-scroll-up — the same pattern YouTube,
  // Medium, and Material Design's "enterAlways" top app bar use. The bar
  // stays sticky, but slides out of view as the user scrolls down and
  // slides back in as soon as they scroll up, however far down they are.
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const { pathname } = useLocation();

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y <= 0) {
        setHidden(false);
      } else if (y > lastScrollY.current) {
        setHidden(true); // scrolling down
      } else if (y < lastScrollY.current) {
        setHidden(false); // scrolling up
      }
      lastScrollY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the page changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // While open: lock page scroll, close on Escape, and close if the
  // window grows to desktop width (where the overlay doesn't exist)
  useEffect(() => {
    if (!menuOpen) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => desktop.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  return (
    <>
      {/* Placeholder keeps the bar's height in the page only while the bar
          itself is pinned to the top of the screen with the menu open.
          It must NOT render in the normal (sticky) state, or its fixed
          height becomes the sticky nav's containing block and the nav
          never gets room to actually stick -- it just scrolls away. */}
      {menuOpen && <div className="w-full h-[60px] md:h-[96px] shrink-0" aria-hidden="true" />}
      <nav
      className={`w-full h-[60px] md:h-[96px] transition-[background-color,translate] duration-500 ease-out ${
        menuOpen ? "bg-[#28324b]" : "bg-[#ececec]"
      } ${
        menuOpen ? "fixed top-0 inset-x-0 z-50" : "sticky top-0 z-50"
      } ${
        !menuOpen && hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="h-full flex items-center justify-between px-4 md:px-9">
        {/* Logo - Always visible */}
        <Link to="/" aria-label="Lead From Behind home" className="block h-[30px] md:h-[40px] w-[112px] md:w-[150px] shrink-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 150 40">
            <g clipPath="url(#clip0_1_1702)">
              <path d={svgPaths.p12daa380} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p3b54a100} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p3283e546} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p2f01fe00} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p23b58800} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p397e1a00} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p2569c900} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p1a78b900} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p22fbb080} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p10c12148} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p3f5e2600} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p4567d00} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p3503f300} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p34bd3060} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p10705f00} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p1da84500} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
              <path d={svgPaths.p24f32900} fill={menuOpen ? MENU_TEXT : "black"} className="transition-[fill] duration-300" />
            </g>
            <defs>
              <clipPath id="clip0_1_1702">
                <rect fill="white" height="40" width="150" />
              </clipPath>
            </defs>
          </svg>
        </Link>

        {/* Hamburger / close button - Mobile Only. The three 2px lines
            fold into an X, so the close icon keeps the same weight. */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="md:hidden relative w-[44px] h-[44px] -m-[10px] flex items-center justify-center"
        >
          <span className="relative block w-[24px] h-[18px]">
            <motion.span
              className={`absolute left-0 top-0 w-full h-[2px] transition-colors duration-300 ${menuOpen ? "bg-white" : "bg-black"} origin-center`}
              animate={menuOpen ? { y: 8, rotate: 45 } : { y: 0, rotate: 0 }}
              transition={{ duration: 0.3, ease }}
            />
            <motion.span
              className={`absolute left-0 top-[8px] w-full h-[2px] transition-colors duration-300 ${menuOpen ? "bg-white" : "bg-black"}`}
              animate={{ opacity: menuOpen ? 0 : 1 }}
              transition={{ duration: 0.15 }}
            />
            <motion.span
              className={`absolute left-0 top-[16px] w-full h-[2px] transition-colors duration-300 ${menuOpen ? "bg-white" : "bg-black"} origin-center`}
              animate={menuOpen ? { y: -8, rotate: -45 } : { y: 0, rotate: 0 }}
              transition={{ duration: 0.3, ease }}
            />
          </span>
        </button>

        {/* Navigation Items - Desktop Only. The underline draws in from the
            left on hover (and stays full width while active), echoing the
            hover-underline reference Orlando shared. */}
        <div className="hidden md:flex items-center gap-[27.3px] h-[30px]">
          <div className="flex items-center justify-center h-full">
            <NavLink
              to="/how-to-prevent"
              className={({ isActive }) =>
                `relative text-[16px] leading-[32px] text-[#28324b] uppercase tracking-[0.3px] whitespace-nowrap after:content-[''] after:absolute after:left-0 after:-bottom-[2px] after:h-[2px] after:bg-[#0072ca] after:transition-[width] after:duration-300 after:ease-out ${
                  isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                }`
              }
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
            >
              How to Prevent
            </NavLink>
          </div>
          <div className="flex items-center justify-center h-full">
            <NavLink
              to="/act"
              className={({ isActive }) =>
                `relative text-[16px] leading-[32px] text-[#28324b] uppercase tracking-[0.3px] whitespace-nowrap after:content-[''] after:absolute after:left-0 after:-bottom-[2px] after:h-[2px] after:bg-[#0072ca] after:transition-[width] after:duration-300 after:ease-out ${
                  isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                }`
              }
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
            >
              Act
            </NavLink>
          </div>
          <div className="flex items-center justify-center h-full">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `relative text-[16px] leading-[32px] text-[#28324b] uppercase tracking-[0.3px] whitespace-nowrap after:content-[''] after:absolute after:left-0 after:-bottom-[2px] after:h-[2px] after:bg-[#0072ca] after:transition-[width] after:duration-300 after:ease-out ${
                  isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
                }`
              }
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
            >
              About
            </NavLink>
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

      {/* Mobile menu overlay — continues the yellow bar down the full screen */}
      <AnimatePresence>
      {menuOpen && (
        <motion.div
          id="site-menu"
          className="md:hidden fixed inset-0 z-40 bg-[#28324b] pt-[60px] overflow-y-auto flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease }}
        >
          <ul className="m-auto flex flex-col items-center text-center gap-[40px] px-4 py-[48px]">
            {menuItems.map((item, i) => {
              const itemClass =
                "inline-block text-[25px] leading-[48px] uppercase transition-colors hover:!text-[#ffdd00]";
              return (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.08 + i * 0.06, ease }}
                >
                  {item.to ? (
                    <NavLink
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className={itemClass}
                      style={({ isActive }) => ({
                        fontFamily: "Avenir, sans-serif",
                        fontWeight: 400,
                        color: isActive ? MENU_ACTIVE : MENU_TEXT,
                      })}
                    >
                      {item.label}
                    </NavLink>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setMenuOpen(false)}
                      className={itemClass}
                      style={{ fontFamily: "Avenir, sans-serif", fontWeight: 400, color: MENU_TEXT }}
                    >
                      {item.label}
                    </button>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
}
