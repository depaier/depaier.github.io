import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Instagram, Mail } from "lucide-react";
import { EMAIL, GITHUB_URL, INSTAGRAM_URL, THREADS_URL } from "./data";
import { GithubIcon, ThemeToggle, ThreadsIcon } from "./ui";
import "./site.css";

const TITLES: Record<string, string> = {
  "/": "depaier — 오늘의 순간을, 오래 남도록",
  "/about": "About — depaier, App Developer",
};

function useRouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] ?? TITLES["/"];
  }, [pathname]);

  // 라우트 이동 시 맨 위로, 해시(#apps 등)가 있으면 해당 섹션으로
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
}

export default function SiteLayout() {
  useRouteEffects();

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <div className="site">
        <header className="site-header">
          <Link to="/" className="site-header__logo">
            <img src="/brand/logo-28.png" srcSet="/brand/logo-56.png 2x, /brand/logo-84.png 3x" alt="" aria-hidden="true" width={28} height={28} />
            depaier
          </Link>
          <nav aria-label="주요 메뉴">
            <Link to="/#apps">Apps</Link>
            <NavLink to="/about">About</NavLink>
          </nav>
        </header>

        <main className="site-main">
          <Outlet />
        </main>

        <footer className="site-footer">
          <a href={`mailto:${EMAIL}`} className="site-footer__mail">
            <Mail size={16} />
            {EMAIL}
          </a>
          <div className="site-footer__socials">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href={THREADS_URL} target="_blank" rel="noopener noreferrer" aria-label="Threads">
              <ThreadsIcon size={18} />
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon size={18} />
            </a>
          </div>
          <span className="site-footer__copy">© {new Date().getFullYear()} depaier</span>
        </footer>

        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}
