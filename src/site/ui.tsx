import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useReducedMotion } from "motion/react";
import { Download, Moon, PenTool, Sun } from "lucide-react";
import type { StudioApp } from "./data";

export function ThreadsIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
    </svg>
  );
}

export function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58l-.01-2.05c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.23 0 4.63-2.81 5.65-5.49 5.95.43.37.81 1.1.81 2.22l-.01 3.29c0 .32.21.7.82.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5Z" />
    </svg>
  );
}

/** 앱 아이콘. 이미지가 없으면 기본 아이콘으로 대체 */
export function AppIcon({ app, size = 48 }: { app: StudioApp; size?: number }) {
  const [failed, setFailed] = useState(false);
  const style = { width: size, height: size, borderRadius: size * 0.24 };
  if (failed) {
    return (
      <span className="app-icon app-icon--fallback" style={style} aria-hidden="true">
        <PenTool size={size * 0.45} strokeWidth={1.6} />
      </span>
    );
  }
  return (
    <img
      className="app-icon"
      src={app.icon}
      alt=""
      style={style}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

/** 폰 목업. 이미지가 없으면 플레이스홀더 */
export function Phone({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="phone" onContextMenu={(e) => e.preventDefault()}>
      <div className="phone__screen">
        {failed ? (
          <div className="phone__placeholder">
            <PenTool size={26} strokeWidth={1.5} />
            <span>Coming soon</span>
          </div>
        ) : (
          <img src={src} alt={alt} loading="lazy" draggable={false} onError={() => setFailed(true)} />
        )}
      </div>
      {/* 실제 아이폰 프레임(화면 영역 투명)을 스크린샷 위에 얹음 */}
      <img className="phone__frame" src="/device/iphone-frame.png" alt="" aria-hidden="true" draggable={false} />
    </div>
  );
}

export function StoreButton({ app }: { app: StudioApp }) {
  if (!app.appStoreUrl) {
    return <span className="pill pill--ghost">Coming soon</span>;
  }
  return (
    <a
      className="pill"
      href={app.appStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${app.name} App Store에서 보기`}
    >
      <Download size={17} strokeWidth={2.2} />
      App Store
    </a>
  );
}

/** 아래로 스크롤하면 true(숨김), 위로 스크롤하거나 맨 위면 false(표시) */
function useHideOnScrollDown() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < 80) setHidden(false);
        else if (Math.abs(y - lastY) > 6) setHidden(y > lastY);
        lastY = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return hidden;
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const reduce = useReducedMotion();
  const timer = useRef<number | undefined>(undefined);
  const hidden = useHideOnScrollDown();

  const change = (next: "light" | "dark") => {
    if (next === resolvedTheme) return;
    // 전환하는 동안만 색 전환 애니메이션을 켜서 평소 hover 등에는 영향이 없게
    if (!reduce) {
      const root = document.documentElement;
      root.classList.add("theme-transition");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => root.classList.remove("theme-transition"), 600);
    }
    setTheme(next);
  };

  return (
    <div
      className={[
        "theme-toggle",
        resolvedTheme === "dark" && "theme-toggle--dark",
        hidden && "theme-toggle--hidden",
      ]
        .filter(Boolean)
        .join(" ")}
      role="group"
      aria-label="테마 선택"
    >
      <span className="theme-toggle__thumb" aria-hidden="true" />
      <button
        type="button"
        aria-label="라이트 모드"
        aria-pressed={resolvedTheme === "light"}
        onClick={() => change("light")}
      >
        <Sun size={16} />
      </button>
      <button
        type="button"
        aria-label="다크 모드"
        aria-pressed={resolvedTheme === "dark"}
        onClick={() => change("dark")}
      >
        <Moon size={16} />
      </button>
    </div>
  );
}

export function SectionHead({ label, title }: { label: string; title: string }) {
  return (
    <div className="section-head">
      <span className="section-head__label">{label}</span>
      <h2>{title}</h2>
    </div>
  );
}
