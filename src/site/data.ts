// 사이트 전체(스튜디오 / About)에서 함께 쓰는 콘텐츠

export const EMAIL = "depaier@depaier.com";
export const INSTAGRAM_URL = "https://instagram.com/depaier";
export const THREADS_URL = "https://threads.net/@depaier";
export const GITHUB_URL = "https://github.com/depaier";

export interface StudioApp {
  id: string;
  name: string;
  /** 스튜디오 카드에 쓰는 한 줄 카피 */
  tagline: string;
  /** About 페이지에 쓰는 설명 */
  summary: string;
  tech: string;
  /** 앱 아이콘. 파일이 없으면 기본 아이콘이 표시됨 */
  icon: string;
  /** 폰 목업에 들어갈 화면. 파일이 없으면 플레이스홀더가 표시됨 */
  screens: string[];
  appStoreUrl?: string;
  status?: "coming-soon";
}

export const apps: StudioApp[] = [
  {
    id: "clickday",
    name: "ClickDay",
    tagline: "그 사진, 어디서 찍었어요?",
    summary: "촬영 장소와 카메라 정보를 함께 기록하고 공유하는 포토스팟 커뮤니티 (앱 + 웹)",
    tech: "React Native · Expo · TypeScript",
    icon: "/projects/clickday/icon.jpg",
    screens: ["/projects/clickday/screen-1.webp", "/projects/clickday/screen-2.webp"],
    appStoreUrl: "https://apps.apple.com/kr/app/id6790361582",
  },
  {
    id: "melater",
    name: "Melater",
    tagline: "미래의 나에게, 오늘의 이야기를.",
    summary: "정해둔 날 미래의 나에게 도착하는 일기 앱",
    tech: "Swift · SwiftUI · Supabase · FCM",
    icon: "/projects/melater/icon.jpg",
    screens: ["/projects/melater/screen.webp"],
    appStoreUrl: "https://apps.apple.com/kr/app/id6748441398",
  },
  {
    id: "minifilm",
    name: "miniFilm",
    tagline: "주머니 속 작은 필름 카메라.",
    summary: "LUT 기반 필터로 필름 감성을 담은 카메라 앱",
    tech: "Swift · CoreData · LUT Filter",
    icon: "/projects/minifilm/icon.jpg",
    screens: ["/projects/minifilm/screen.webp"],
    appStoreUrl: "https://apps.apple.com/kr/app/id6742413203",
  },
  // Uncap: 출시 후 주석 해제
  // {
  //   id: "uncap",
  //   name: "Uncap",
  //   tagline: "타이핑하면, 만년필이 써 내려가요.",
  //   summary: "타이핑하면 만년필이 손글씨로 써주는 메모 앱. 펜은 Blender로 직접 모델링",
  //   tech: "React Native · Expo · Blender",
  //   icon: "/projects/uncap/icon.png",
  //   screens: ["/projects/uncap/screen.png"],
  //   status: "coming-soon",
  // },
];

export const strengths = [
  {
    title: "App Development",
    body: "SwiftUI 네이티브와 React Native(Expo)로 앱을 만들고 App Store 출시와 운영까지 직접 합니다.",
  },
  {
    title: "Product Design",
    body: "Figma로 기획, UI, 아이콘까지 설계해 디자이너 없이도 완성도 있는 화면을 만듭니다.",
  },
  {
    title: "Web Development",
    body: "React · Next.js로 랜딩과 웹 서비스를 만들고 배포, SEO까지 챙깁니다.",
  },
  {
    title: "Vibe Coding",
    body: "Claude Code · Antigravity와 함께 아이디어를 빠르게 동작하는 제품으로 옮깁니다.",
  },
];

export const stats = [
  { value: "3", label: "출시한 앱" },
  { value: "3년", label: "개발 경험" },
  { value: "300+", label: "앱 다운로드" },
];

export const tools = [
  "Swift / SwiftUI",
  "UIKit",
  "React Native",
  "Expo",
  "React",
  "Next.js",
  "TypeScript",
  "Supabase",
  "Figma",
  "Claude Code",
  "Antigravity",
];
