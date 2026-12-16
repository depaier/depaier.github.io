import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Instagram, Mail } from "lucide-react";
import {
  EMAIL,
  GITHUB_URL,
  INSTAGRAM_URL,
  THREADS_URL,
  apps,
  stats,
  strengths,
  tools,
} from "./data";
import { AppIcon, GithubIcon, SectionHead, ThreadsIcon } from "./ui";

const RING_R = 82;
const RING_C = 2 * Math.PI * RING_R;
const RING_TEXT = "AVAILABLE FOR WORK • AVAILABLE FOR WORK • ";

/**
 * textLength는 남는 길이를 글자 "사이"에만 나눠서 원의 이음매(마지막 • 뒤)만 간격이 좁아짐.
 * 폰트 로드 후 가운데 • 뒤 간격과 이음매 간격을 재서 둘이 같아지도록 textLength를 줄임.
 */
function useEvenRingLength(ref: React.RefObject<SVGTextPathElement | null>) {
  const [length, setLength] = useState(RING_C);

  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      const t = ref.current;
      if (cancelled || !t) return;
      // 경로는 왼쪽(180°)에서 시작해 시계 방향으로 돈다 → 점을 경로상 거리로 변환
      const along = (p: DOMPoint) => {
        const a = Math.atan2(p.y - 100, p.x - 100) - Math.PI;
        return (((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) * RING_R;
      };
      const n = t.getNumberOfChars();
      const first = RING_TEXT.indexOf("•");
      const last = RING_TEXT.lastIndexOf("•");
      const mid = along(t.getStartPositionOfChar(first + 2)) - along(t.getEndPositionOfChar(first));
      const seam = RING_C - along(t.getEndPositionOfChar(last));
      const cut = ((mid - seam) * (n - 1)) / n;
      if (Math.abs(cut) > 0.1) setLength(RING_C - cut);
    });
    return () => {
      cancelled = true;
    };
  }, [ref]);

  return length;
}

function ProfileRing() {
  const textRef = useRef<SVGTextPathElement>(null);
  const textLength = useEvenRingLength(textRef);
  return (
    <div className="profile-ring">
      <svg className="profile-ring__text" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id="ring-path" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
        </defs>
        <text>
          {/* 끝 공백이 사라지지 않게 white-space: pre */}
          <textPath ref={textRef} href="#ring-path" textLength={textLength} style={{ whiteSpace: "pre" }}>
            {RING_TEXT}
          </textPath>
        </text>
      </svg>
      {/* 인물이 사진 아래쪽에 있으므로 아래 기준으로 원형 크롭 */}
      <img
        className="profile-ring__photo"
        src="/profile.jpeg"
        alt="박진호 프로필 사진"
        draggable={false}
        onContextMenu={(e) => e.preventDefault()}
      />
    </div>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <button type="button" className="icon-btn" onClick={copy} aria-label="이메일 주소 복사">
      {copied ? <Check size={18} /> : <Copy size={18} />}
    </button>
  );
}

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="about-hero__text">
          <span className="section-head__label">About</span>
          <h1>
            안녕하세요,
            <br />
            앱 개발자 박진호입니다.
          </h1>
          <p>
            작은 아이디어를 직접 기획하고, 디자인하고, 코드로 출시까지 끌고 가는 메이커예요.
            <br />
            iOS 네이티브와 React Native로 앱을 만들고, 화면 설계와 웹까지 혼자 해내며
            <br />
            지금까지 세 개의 앱을 App Store에 출시했어요.
          </p>
        </div>
        <ProfileRing />
      </section>

      <section className="section">
        <div className="stat-grid">
          {stats.map((s) => (
            <div key={s.label} className="surface stat">
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead label="What I do" title="출시까지 혼자 해낼 수 있는 이유" />
        <div className="strength-grid">
          {strengths.map((s, i) => (
            <div key={s.title} className={i === 0 ? "surface strength strength--main" : "surface strength"}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <SectionHead label="Work" title="직접 만든 앱" />
        <ul className="surface work-list">
          {apps.map((app) => {
            const body = (
              <>
                <AppIcon app={app} size={52} />
                <div className="work-row__main">
                  <strong>
                    {app.name}
                    {app.status === "coming-soon" && <span className="badge">In Progress</span>}
                  </strong>
                  <span>{app.summary}</span>
                </div>
                <span className="work-row__tech">{app.tech}</span>
                {app.appStoreUrl && <ArrowUpRight className="work-row__arrow" size={20} />}
              </>
            );
            return (
              <li key={app.id}>
                {app.appStoreUrl ? (
                  <a className="work-row" href={app.appStoreUrl} target="_blank" rel="noopener noreferrer">
                    {body}
                  </a>
                ) : (
                  <div className="work-row">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section">
        <SectionHead label="Tools" title="함께 쓰는 도구" />
        <ul className="chip-list">
          {tools.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="surface contact">
          <span className="section-head__label">Contact</span>
          <p className="contact__title">함께 만들 제품이 있다면, 편하게 연락 주세요.</p>
          <div className="contact__actions">
            <a className="pill" href={`mailto:${EMAIL}`}>
              <Mail size={17} />
              {EMAIL}
            </a>
            <CopyEmail />
            <a className="icon-btn" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a className="icon-btn" href={THREADS_URL} target="_blank" rel="noopener noreferrer" aria-label="Threads">
              <ThreadsIcon size={18} />
            </a>
            <a className="icon-btn" href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon size={18} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
