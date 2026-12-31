import { useEffect } from "react";
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  useLocation,
} from "react-router";
import PrototypePage from "./pages/PrototypePage";
import HowToPreventPage from "./pages/HowToPreventPage";
import ActPage from "./pages/ActPage";
import AboutPage from "./pages/AboutPage";

// The public site: homepage plus its subpages. The design-system tabs
// (Components/Colors/Typography/Spacing) live in routes.ts and are on hold.

/** Starts each page at the top when navigating between pages. */
function SiteRoot() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return <Outlet />;
}

const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: SiteRoot,
      children: [
        { index: true, Component: PrototypePage },
        { path: "how-to-prevent", Component: HowToPreventPage },
        { path: "act", Component: ActPage },
        { path: "about", Component: AboutPage },
        // Unknown paths fall back to the homepage
        { path: "*", Component: PrototypePage },
      ],
    },
  ],
  {
    // On GitHub Pages the app is served from /lead-from-behind/, so the
    // router needs that prefix. BASE_URL mirrors vite.config.ts's `base`.
    basename: import.meta.env.BASE_URL,
  },
);

export default function App() {
  return <RouterProvider router={router} />;
}
