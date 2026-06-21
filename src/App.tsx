import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, 
  Minus, 
  Play, 
  ChevronDown, 
  ChevronUp,
  ExternalLink, 
  Flame, 
  Sparkles, 
  Users, 
  Lock,
  Volume2,
  VolumeX,
  Search,
  Globe,
  Menu,
  X,
  Clipboard,
  Bookmark,
  Heart
} from "lucide-react";

// Modular Component Imports
import Logo from "./components/Logo";
import LoadingScreen from "./components/LoadingScreen";
import Countdown from "./components/Countdown";
import EarlyAccessModal from "./components/EarlyAccessModal";
import AdminDashboard from "./components/AdminDashboard";
import LocalErrorBoundary from "./components/LocalErrorBoundary";

// New Pages Imports
import AboutPage from "./components/AboutPage";
import DevelopmentPage from "./components/DevelopmentPage";
import RoadmapPage from "./components/RoadmapPage";
import EarlyAccessInfoPage from "./components/EarlyAccessInfoPage";
import TeamPage from "./components/TeamPage";
import PatchNotesPage from "./components/PatchNotesPage";
import GalleryPage from "./components/GalleryPage";
import FAQExpandedPage from "./components/FAQExpandedPage";
import ContactPage from "./components/ContactPage";
import CommunityPage from "./components/CommunityPage";
import FutureContentPage from "./components/FutureContentPage";
import SupportPage from "./components/SupportPage";
import WhyPunchOutPage from "./components/WhyPunchOutPage";
import PunchFactsPage from "./components/PunchFactsPage";
import FounderMessagePage from "./components/FounderMessagePage";
import NotifyMePage from "./components/NotifyMePage";

// New Premium Pages Imports
import EarlySupportersPage from "./components/EarlySupportersPage";
import CountdownToLaunchPage from "./components/CountdownToLaunchPage";
import ChangelogPage from "./components/ChangelogPage";
import FutureMapsPage from "./components/FutureMapsPage";
import SecretCodePage from "./components/SecretCodePage";
import FoundersDeskPage from "./components/FoundersDeskPage";
import HallOfFutureChampionsPage from "./components/HallOfFutureChampionsPage";
import OfficialSoundtrackPage from "./components/OfficialSoundtrackPage";
import NewsletterArchivePage from "./components/NewsletterArchivePage";
import BugReportPage from "./components/BugReportPage";
import SuggestionBoxPage from "./components/SuggestionBoxPage";
import DevUpdatesPage from "./components/DevUpdatesPage";
import PunchOutLorePage from "./components/PunchOutLorePage";
import PunchCounterPage from "./components/PunchCounterPage";
import TrailerPremierePage from "./components/TrailerPremierePage";
import BehindTheLogoPage from "./components/BehindTheLogoPage";

// Data Sets
import { BATTLEFIELD_MAPS, WHY_CARDS, FAQ_ITEMS } from "./data";

export default function App() {
  // Loading and Multi-Page Router
  const [isLoading, setIsLoading] = useState(true);
  const [isAdminView, setIsAdminView] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Custom states
  const [activePage, setActivePage] = useState("home");
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [activeMapId, setActiveMapId] = useState("map-01");
  const [audioMuted, setAudioMuted] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Multilingual Support ("KO" or "EN")
  const [lang, setLang] = useState<"KO" | "EN">("KO");
  const t = (ko: string, en: string) => (lang === "KO" ? ko : en);

  // Set body class for bulletproof Korean font override
  useEffect(() => {
    if (lang === "KO") {
      document.body.classList.add("lang-ko");
    } else {
      document.body.classList.remove("lang-ko");
    }
  }, [lang]);

  // Core startup logs & loading safety timer
  useEffect(() => {
    console.log("APP STARTED");

    // 3 seconds safety backup timer to absolute force loading screen completion
    const safetyTimer = setTimeout(() => {
      setIsLoading((prev) => {
        if (prev) {
          console.warn("[Safety Trigger] Loading stuck for 3s. Forcing site ready.");
          
          // Terminate body scroll blocks if any
          document.body.style.overflow = "auto";
          document.body.style.height = "auto";
          document.documentElement.style.overflow = "auto";
          document.documentElement.style.height = "auto";
          
          return false;
        }
        return prev;
      });
    }, 3000);

    return () => clearTimeout(safetyTimer);
  }, []);

  // Track and log when home page is loaded and rendered
  useEffect(() => {
    if (!isLoading && activePage === "home") {
      console.log("HOME LOADED");
    }
  }, [isLoading, activePage]);

  // Search Capability state
  const [searchTerm, setSearchTerm] = useState("");
  const [isSearchActive, setIsSearchActive] = useState(false);

  // Scroll visibility states
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Easter Egg States
  const [logoClicks, setLogoClicks] = useState(0);
  const [isEggOpen, setIsEggOpen] = useState(false);

  // Page micro loading skeleton
  const [isPageLoading, setIsPageLoading] = useState(false);

  // Audio synthesizer context
  const audioContextRef = useRef<AudioContext | null>(null);

  // Parse location hash on boot to handle clean URL routing
  useEffect(() => {
    const handleHashRouter = () => {
      const hash = window.location.hash;
      if (hash === "#admin" || window.location.pathname === "/admin") {
        setIsAdminView(true);
        window.scrollTo(0, 0);
      } else if (hash.startsWith("#") && hash.length > 1) {
        setIsAdminView(false);
        const route = hash.substring(1);
        
        // Allowed secondary pages
        const validRoutes = [
          "home", "about", "roadmap", "development", "early-access", 
          "team", "patch-notes", "gallery", "faq", "contact", 
          "community", "support", "future-content",
          "why-punch-out", "punch-facts", "founder-message", "notify-me",
          "early-supporters", "countdown-to-launch", "changelog", "future-maps", 
          "secret-code", "founders-desk", "future-champions", "soundtrack", 
          "newsletter-archive", "bug-report", "suggestion-box", "dev-updates", 
          "punch-out-lore", "punch-counter", "trailer-premiere", "behind-the-logo"
        ];
        
        setIsPageLoading(true);
        if (validRoutes.includes(route)) {
          setActivePage(route);
        } else {
          setActivePage("404");
        }
        
        setTimeout(() => {
          setIsPageLoading(false);
          window.scrollTo(0, 0);
        }, 150); // super snappy aesthetic transition
      } else {
        setIsAdminView(false);
        setActivePage("home");
      }
      setIsMobileMenuOpen(false);
    };
    
    handleHashRouter();
    window.addEventListener("hashchange", handleHashRouter);
    return () => window.removeEventListener("hashchange", handleHashRouter);
  }, []);

  // Show "Scroll to Top" button on scroll down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Web Audio Synthesizer sound generator on button clicks
  const triggerPunchSound = (frequency = 120, type: OscillatorType = "sine") => {
    if (audioMuted) return;
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.25);
      
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch (e) {
      // Ignored
    }
  };

  // Dynamic Logo click tracking for hidden 2027 Easter Egg
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    triggerPunchSound(100 + logoClicks * 20, "sine");
    const nextClicks = logoClicks + 1;
    setLogoClicks(nextClicks);
    if (nextClicks >= 5) {
      setIsEggOpen(true);
      setLogoClicks(0);
      triggerPunchSound(320, "sawtooth");
    }
  };

  // HTML5 Particle Canvas Background Effect for Hero Spotlight
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    if (isLoading || isAdminView || activePage !== "home") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let pr: number;
    let particles: Array<{ x: number; y: number; r: number; dX: number; dY: number; alpha: number }> = [];

    const handleResize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      pr = window.devicePixelRatio || 1;
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    // Populate particles (silver and grey dust specs)
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.5,
        dX: (Math.random() - 0.5) * 0.2,
        dY: -Math.random() * 0.3 - 0.1,
        alpha: Math.random() * 0.4 + 0.1
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw luxury ambient radial gradients
      const glowGrad = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 50,
        canvas.width / 2, canvas.height / 2, canvas.width / 1.2
      );
      glowGrad.addColorStop(0, "rgba(22, 22, 22, 0.45)");
      glowGrad.addColorStop(1, "rgba(0, 0, 0, 1)");
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Render dust specs
      ctx.fillStyle = "rgba(200, 200, 200, 0.4)";
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.globalAlpha = p.alpha;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        
        // Update positions
        p.x += p.dX;
        p.y += p.dY;
        
        // Loop particles
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10 || p.x > canvas.width + 10) {
          p.dX = -p.dX;
        }
      });
      ctx.globalAlpha = 1.0;
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, [isLoading, isAdminView, activePage]);

  // Scroll Progress logic
  const [scrollProgress, setScrollProgress] = useState(0);
  useEffect(() => {
    if (isLoading || isAdminView) return;
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoading, isAdminView]);

  // Search navigation items
  const searchablePages = [
    { id: "home", title: "HOME", keywords: "home main arena 2027 lobby", display: t("홈페이지 메인 세션", "Home Core Showcase") },
    { id: "about", title: "ABOUT", keywords: "about philosophy motivation boxing goals 야망 기획 철학", display: t("게임 정보 및 기획 철학", "Conception & Philosophy") },
    { id: "roadmap", title: "ROADMAP", keywords: "roadmap 2026 2027 milestone launch plans 런칭 로드맵 계획", display: t("개발 로드맵 마일스톤 정지", " Chronological Milestones") },
    { id: "development", title: "DEVELOPMENT", keywords: "development active telemetry tasks progress completion 진행률 엔지니어링", display: t("인프라 기술 개발 현황 통계", "Completion Status & Progress Log") },
    { id: "early-access", title: "EARLY ACCESS", keywords: "early access ticket 100 robux fee precautions 사전예약 방법 로벅스 요금", display: t("얼리액세스 신청 요령 및 방법", "Early Access Details & Guidelines") },
    { id: "team", title: "TEAM", keywords: "team meet creators park gonyag lee jiwoo 개발자 고니약 지우", display: t("개발 전담 전사 프로필", "Meet Creators & Bios") },
    { id: "patch-notes", title: "PATCH NOTES", keywords: "patch notes version logs changes hit collisions 릴리즈 패치 내역", display: t("버전 안정성 패치 기록 보존", "Version Audit & Release Notes") },
    { id: "gallery", title: "GALLERY", keywords: "gallery coming soon screenshot mockups 스크릿 라이브 캡처", display: t("스크린샷 티저 프리뷰", "Screenshot Teasers Map") },
    { id: "faq", title: "FAQ", keywords: "faq expanded anti cheat billing server support 10문 10답 해킹 방지", display: t("10+가지 확장 자주 묻는 질문", "Expanded 10+ FAQ Q&As") },
    { id: "contact", title: "CONTACT", keywords: "contact inquiry mail youtube gonyag mailbox 1대1 피드백 문의 메일", display: t("문의 안내 및 소통 소프리", "Inquiry Forms & Direct Mail") },
    { id: "community", title: "COMMUNITY", keywords: "community cluster guidelines rules youtube channel 커뮤니티 유튜브 규칙", display: t("공식 채널 안내 및 플레이 자격", "Community Guidelines & Standards") },
    { id: "future-content", title: "FUTURE CONTENT", keywords: "future content modes 2v2 modes sky ring mod 포스트 업데이트 맵 모드", display: t("출시 이후 확장 콘텐츠 도안", "Post-Launch Experimental Modes") },
    { id: "support", title: "SUPPORT", keywords: "support backing project newsletter subscription 뉴스레터 대기 등록 링크", display: t("동행 서지 등록 및 뉴스레터", "Back Project & Newsletter Subscription") },
    { id: "why-punch-out", title: "WHY PUNCH OUT?", keywords: "why punch out philosophy motivation no guns powers weapons fists 오직 주먹 실력", display: t("오직 주먹 핵심 기획 철학", "Why Punch Out Philosophy") },
    { id: "punch-facts", title: "PUNCH FACTS", keywords: "punch facts random quiz boxing timing missed punch 펀치 상식 정보 전설", display: t("종량 유동 랜덤 복싱 팩트", "Interactive Punch Facts Archive") },
    { id: "founder-message", title: "FOUNDER MESSAGE", keywords: "founder message letter park gon yag hello see you 2027 창립자 편지", display: t("창립자 박곤약 친필 서신 편지", "Message From Founder Park Gon Yag") },
    { id: "notify-me", title: "NOTIFY ME AT LAUNCH", keywords: "notify me at launch register email subscription 알림 대기 등록 이메일 신청", display: t("정식 런칭 메일 실시간 등록", "Notify Me At Launch Email Registration") },
    { id: "early-supporters", title: "EARLY SUPPORTERS", keywords: "supporters nickname reservation consent roblox players 선예약 후원 명단", display: t("얼리액세스 명단 및 응원 전조", "Early Supporters Honor Ledgers") },
    { id: "countdown-to-launch", title: "COUNTDOWN TO LAUNCH", keywords: "countdown launch timer 2027 server release 남은 시간 초 단위", display: t("지정 런칭 카운트다운 타이머", "Real-Time Launch Countdown") },
    { id: "changelog", title: "CHANGELOG", keywords: "changelog updates commit engine versions 빌드 버전 연대표", display: t("연대별 엔진 개발 히스토리", "Changelog & Chronicles") },
    { id: "future-maps", title: "FUTURE MAPS", keywords: "future maps alpha beta gamma labs 맵 구상 단계 코드네임", display: t("출시 예정 전장 맵 리스트", "Post-Launch Arena Maps Lab") },
    { id: "secret-code", title: "SECRET CODE", keywords: "secret code verify clearance terminal unlock 콘솔 기밀 해독기", display: t("개발 진영 비밀 키 해독 단자", "Secret Code Terminal Decoder") },
    { id: "founders-desk", title: "FOUNDER'S DESK", keywords: "founders desk tasks gonyag progress board 할 일 투두 리스트", display: t("박곤약 창립자 작업 우선순위", "Founder's Todo Board Lists") },
    { id: "future-champions", title: "HALL OF FUTURE CHAMPIONS", keywords: "hall of champions glory elite ranking 2027 랭커 전조 예비", display: t("명예의 전당 예비 챔피언 라인", "Hall of Future Champions") },
    { id: "soundtrack", title: "OFFICIAL SOUNDTRACK", keywords: "soundtrack background music metal beats vinyl 트랙 소스 음원", display: t("공식 테마 사운드트랙 테이프", "Official Soundtrack Archive") },
    { id: "newsletter-archive", title: "NEWSLETTER ARCHIVE", keywords: "newsletter archive news letters historic updates 대외 서신 월간", display: t("월별 정기 개발 기술 서신 서고", "Newsletter Archive Folders") },
    { id: "bug-report", title: "BUG REPORT", keywords: "bug report report glitch feedback form 결함 오류 신고 제보", display: t("인게임 시스템 결함 신고 단자", "Report In-Game Bugs Feedback") },
    { id: "suggestion-box", title: "SUGGESTION BOX", keywords: "suggestion box feedback ideas submit 제안 건의함 소통 아레나", display: t("아레나 타격 밸런싱 참견 제안", "Submit Combat Ideas & Sandbox") },
    { id: "dev-updates", title: "DEV UPDATES", keywords: "dev updates youtube channel clips park gonyag 실시간 제작 영상", display: t("박곤약 유튜브 연동 개발 영상", "YouTube Dev log Broadcasts") },
    { id: "punch-out-lore", title: "THE RULE OF PUNCH OUT", keywords: "lore rule punch only fists 세계관 규칙 권 펀치", display: t("단 하나의 규칙 오직 주먹", "The Primary Rule of Punch") },
    { id: "punch-counter", title: "GLOBAL PUNCH COUNTER", keywords: "punch counter telemetry strikes awaiting 샌드백 피격 타격", display: t("월드 타격 판정 전조 통계 보드", "Interactive Punch Counter") },
    { id: "trailer-premiere", title: "TRAILER PREMIERE", keywords: "trailer premiere movie official theatrical 4k 시네마틱 트레일러", display: t("4K 시네마틱 공식 트레일러", "Official Trailer Premiere Screen") },
    { id: "behind-the-logo", title: "BEHIND THE LOGO", keywords: "behind logo branding design identity park signature 로고 디자인 철학", display: t("로고 디자인 철학과 표구", "Behind the Logo Philosophy") }
  ];

  const searchResults = searchTerm.trim() === "" 
    ? [] 
    : searchablePages.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.keywords.toLowerCase().includes(searchTerm.toLowerCase()));

  const toggleLanguage = () => {
    triggerPunchSound(220, "triangle");
    setLang(prev => prev === "KO" ? "EN" : "KO");
  };

  const smoothScrollToSection = (id: string) => {
    triggerPunchSound(180, "sawtooth");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Toast confirmation trigger fallback
  const [toastText, setToastText] = useState("");
  const triggerToast = (text: string) => {
    setToastText(text);
    setTimeout(() => setToastText(""), 2000);
  };

  const selectedMap = BATTLEFIELD_MAPS.find((m) => m.id === activeMapId) || BATTLEFIELD_MAPS[0];

  // If we are in the Admin console viewport, route there immediately
  if (isAdminView) {
    return <AdminDashboard />;
  }

  return (
    <div className={`min-h-screen bg-black text-white ${lang === "KO" ? "font-gmarket" : "font-poppins"} relative flex flex-col justify-between`}>
      
      {/* Scroll Progress Bar at the top */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-white/10 z-50">
        <div 
          className="h-full bg-white shadow-[0_0_8px_#fff] transition-all duration-75"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* 1. Loading screen with logo & percentages */}
      {isLoading && (
        <LoadingScreen onLoadingComplete={() => {
          setIsLoading(false);
          console.log("Site Ready");
        }} />
      )}

      {/* Shared Header Navigation */}
      {!isLoading && (
        <header className="sticky top-0 left-0 right-0 z-40 bg-black/95 border-b border-white/5 backdrop-blur-md px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-6 xl:gap-10">
            {/* Dynamic Logo triggers returning to main homepage hash */}
            <a href="#home" className="hover:opacity-85 transition-opacity" onClick={handleLogoClick}>
              <Logo className="h-7 sm:h-8" />
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-3 xl:gap-5 font-mono text-[10px] tracking-widest text-[#777777] font-black uppercase">
              <a href="#home" className={`hover:text-white transition-colors py-1 px-1.5 ${activePage === "home" ? "text-white border-b border-white/30" : ""}`}>HOME</a>
              <a href="#about" className={`hover:text-white transition-colors py-1 px-1.5 ${activePage === "about" ? "text-white border-b border-white/30" : ""}`}>ABOUT</a>
              <a href="#roadmap" className={`hover:text-white transition-colors py-1 px-1.5 ${activePage === "roadmap" ? "text-white border-b border-white/30" : ""}`}>ROADMAP</a>
              <a href="#development" className={`hover:text-white transition-colors py-1 px-1.5 ${activePage === "development" ? "text-white border-b border-white/30" : ""}`}>DEVELOPMENT</a>
              <a href="#early-access" className={`hover:text-white transition-colors py-1 px-1.5 ${activePage === "early-access" ? "text-white border-b border-white/30" : ""}`}>EARLY ACCESS</a>
              <a href="#team" className={`hover:text-white transition-colors py-1 px-1.5 ${activePage === "team" ? "text-white border-b border-white/30" : ""}`}>TEAM</a>
              <a href="#patch-notes" className={`hover:text-white transition-colors py-1 px-1.5 ${activePage === "patch-notes" ? "text-white border-b border-white/30" : ""}`}>PATCH NOTES</a>
              <a href="#gallery" className={`hover:text-white transition-colors py-1 px-1.5 ${activePage === "gallery" ? "text-white border-b border-white/30" : ""}`}>GALLERY</a>
              <a href="#faq" className={`hover:text-white transition-colors py-1 px-1.5 ${activePage === "faq" ? "text-white border-b border-white/30" : ""}`}>FAQ</a>
              <a href="#contact" className={`hover:text-white transition-colors py-1 px-1.5 ${activePage === "contact" ? "text-white border-b border-white/30" : ""}`}>CONTACT</a>
              <a href="#community" className={`hover:text-white transition-colors py-1 px-1.5 ${activePage === "community" ? "text-white border-b border-white/30" : ""}`}>COMMUNITY</a>
              <a href="#support" className={`hover:text-white transition-colors py-1 px-1.5 ${activePage === "support" ? "text-white border-b border-white/30" : ""}`}>SUPPORT</a>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 relative">
            {/* Universal Search Input button */}
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder={t("검색...", "Search...")}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setIsSearchActive(true);
                }}
                onFocus={() => setIsSearchActive(true)}
                className="bg-zinc-950 border border-white/5 focus:border-white/15 rounded px-2.5 py-1.5 text-[11px] font-poppins text-white placeholder-zinc-700 w-24 sm:w-36 focus:outline-none transition-all focus:ring-1 focus:ring-white/10"
              />
              <Search size={11} className="absolute right-3 text-zinc-650" />

              {/* Universal Search Result dropdown */}
              <AnimatePresence>
                {isSearchActive && searchTerm.trim() !== "" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-11 right-0 w-64 sm:w-72 bg-[#090909] border border-white/10 rounded-md p-2 shadow-2xl z-50 text-left select-none max-h-72 overflow-y-auto"
                  >
                    <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2 px-2">
                      <span className="font-mono text-[9px] text-zinc-500 font-bold uppercase tracking-widest">{t("검색 매칭 전장 결과", "MATCHING FLOORS")}</span>
                      <button onClick={() => setSearchTerm("")} className="text-zinc-600 hover:text-white font-mono text-[9px] uppercase tracking-wider">CLEAR</button>
                    </div>

                    {searchResults.length > 0 ? (
                      <div className="space-y-1">
                        {searchResults.map(p => (
                          <a
                            key={p.id}
                            href={`#${p.id}`}
                            onClick={() => {
                              setSearchTerm("");
                              setIsSearchActive(false);
                            }}
                            className="block px-2.5 py-2 hover:bg-white/5 rounded text-left transition-colors group"
                          >
                            <div className="font-bebas text-sm sm:text-md tracking-wider text-white group-hover:text-zinc-200 uppercase">
                              #{p.title}
                            </div>
                            <div className="text-[10px] text-zinc-500 font-poppins font-medium mt-0.5 ellipse line-clamp-1">
                              {p.display}
                            </div>
                          </a>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-4 text-zinc-600 font-mono text-[10px]">
                        {t("매칭 전장 인가 실패", "NO RESULTS MATCHED")}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Language switch toggle button */}
            <button
              onClick={toggleLanguage}
              className="p-1.5 border border-white/5 hover:border-white/15 text-zinc-400 hover:text-white rounded bg-zinc-950/40 font-mono text-[10px] tracking-wider font-extrabold flex items-center gap-1 focus:outline-none transition-all"
              title="Toggle website language"
            >
              <Globe size={11} />
              <span>{lang}</span>
            </button>

            {/* Hidden entry point for back-office reservations viewer */}
            <a
              href="#admin"
              className="hidden xl:inline-block font-mono text-[9px] text-zinc-600 hover:text-zinc-400 px-2.5 py-1.5 border border-white/5 rounded bg-zinc-950/40 uppercase tracking-widest font-black transition-colors"
            >
              Admin Panel
            </a>

            {/* Main call to preorder action */}
            <button
              onClick={() => {
                triggerPunchSound(220, "triangle");
                setIsModalOpen(true);
              }}
              className="bg-white hover:bg-zinc-800 text-black hover:text-white border border-white font-mono text-[11.5px] leading-none font-black tracking-widest px-4.5 py-2.5 uppercase transition-all duration-300 rounded-sm cursor-pointer"
            >
              Pre-Register
            </button>

            {/* Mobile Burger Menu button */}
            <button
              onClick={() => {
                triggerPunchSound(120, "sine");
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              className="lg:hidden p-2 text-zinc-400 hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </header>
      )}

      {/* Floating Canvas Side Panels for Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[60px] bg-[#080808] border-b border-white/10 p-6 z-30 lg:hidden flex flex-col gap-4 shadow-2xl select-none"
          >
            <span className="font-mono text-[9px] text-zinc-600 tracking-widest block uppercase font-black mb-1">NAVIGATION INDEX</span>
            <div className="grid grid-cols-2 gap-4 font-mono text-[11px] tracking-widest text-zinc-400 uppercase font-black">
              <a href="#home" className="py-2 px-3 bg-zinc-950 rounded border border-white/5 hover:bg-white/5">HOME</a>
              <a href="#about" className="py-2 px-3 bg-zinc-950 rounded border border-white/5 hover:bg-white/5">ABOUT</a>
              <a href="#roadmap" className="py-2 px-3 bg-zinc-950 rounded border border-white/5 hover:bg-white/5">ROADMAP</a>
              <a href="#development" className="py-2 px-3 bg-zinc-950 rounded border border-white/5 hover:bg-white/5">DEVELOPMENT</a>
              <a href="#early-access" className="py-2 px-3 bg-zinc-950 rounded border border-white/5 hover:bg-white/5">EARLY ACCESS</a>
              <a href="#team" className="py-2 px-3 bg-zinc-950 rounded border border-white/5 hover:bg-white/5">TEAM</a>
              <a href="#patch-notes" className="py-2 px-3 bg-zinc-950 rounded border border-white/5 hover:bg-white/5">PATCH NOTES</a>
              <a href="#gallery" className="py-2 px-3 bg-zinc-950 rounded border border-white/5 hover:bg-white/5">GALLERY</a>
              <a href="#faq" className="py-2 px-3 bg-zinc-950 rounded border border-white/5 hover:bg-white/5">FAQ</a>
              <a href="#contact" className="py-2 px-3 bg-zinc-950 rounded border border-white/5 hover:bg-white/5">CONTACT</a>
              <a href="#community" className="py-2 px-3 bg-zinc-950 rounded border border-white/5 hover:bg-white/5">COMMUNITY</a>
              <a href="#support" className="py-2 px-3 bg-zinc-950 rounded border border-white/5 hover:bg-white/5">SUPPORT</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Core Body Segment depending on routing state */}
      {!isLoading && (
        <main className="relative grow">
          <LocalErrorBoundary>
            <AnimatePresence mode="wait">
              {isPageLoading ? (
                /* High-fidelity interactive loading skeletons */
                <motion.div
                  key="skeleton"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="max-w-4xl mx-auto py-24 px-6 space-y-10 select-none animate-pulse"
                >
                  <div className="h-10 w-2/3 bg-zinc-900 rounded mx-auto" />
                <div className="h-2 w-16 bg-zinc-800 rounded mx-auto mt-2" />
                
                <div className="space-y-4 pt-10">
                  <div className="h-24 bg-zinc-950/80 border border-zinc-900 rounded-lg p-6 space-y-3">
                    <div className="h-3 w-1/4 bg-zinc-900 rounded" />
                    <div className="h-2 w-3/4 bg-zinc-900 rounded" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="h-44 bg-[#0a0a0a] border border-zinc-900/60 rounded-lg" />
                    <div className="h-44 bg-[#0a0a0a] border border-zinc-900/60 rounded-lg" />
                  </div>

                  <div className="h-36 bg-zinc-950/80 border border-zinc-900 rounded-lg" />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                {/* Router viewport outlets */}
                {activePage === "home" && (
                  <div>
                    {/* Hero Spotlight Section */}
                    <section className="relative min-h-[92vh] flex items-center justify-center py-16 overflow-hidden bg-black text-center px-4 select-none">
                      <div className="absolute inset-0 z-0 select-none pointer-events-none">
                        <canvas ref={canvasRef} className="w-full h-full block" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>
                      </div>

                      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
                        <motion.div
                          initial={{ scale: 0.95, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.7, ease: "easeOut" }}
                          className="mb-8 cursor-pointer hover:opacity-95 transition-opacity"
                          onClick={handleLogoClick}
                        >
                          <Logo className="h-24 sm:h-32 md:h-40" showSubText={true} subTextClassName="text-xs sm:text-sm tracking-[0.45em]" />
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.25, duration: 0.5 }}
                          className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-[14px] md:text-[15.5px] font-mono font-black tracking-[0.35em] text-zinc-400 uppercase mb-5"
                        >
                          <span>NO GUNS</span>
                          <span className="text-zinc-850">•</span>
                          <span>NO POWERS</span>
                          <span className="text-zinc-850">•</span>
                          <span>NO WEAPONS</span>
                          <span className="text-zinc-850">•</span>
                          <span>JUST FISTS</span>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4, duration: 0.5 }}
                          className="max-w-2xl text-center mb-10 px-4"
                        >
                          <span className="text-white font-bebas text-3xl sm:text-4.5xl md:text-5xl tracking-widest block mb-4 shimmer-text transition-colors leading-none italic uppercase">
                            PUNCH HARD, PUNCH OUT.
                          </span>
                          <span className="text-zinc-400 text-sm sm:text-[15.5px] md:text-[17px] font-medium leading-relaxed block max-w-xl mx-auto font-poppins">
                            PUNCH OUT은 플레이어들이 같은 공간에서 만나 오직 맨주먹으로 싸우는 Roblox PvP 게임입니다.
                            지긋지긋한 장비빨이나 OP 마법이 모두 사그라진 극도의 실축 지향 복싱 격투 전장.
                          </span>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5, duration: 0.5 }}
                          className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 w-full sm:w-auto mt-2"
                        >
                          <button
                            onClick={() => {
                              triggerPunchSound(150, "square");
                              setIsModalOpen(true);
                            }}
                            className="w-full sm:w-52 bg-white text-black font-mono text-sm font-black tracking-widest border border-white hover:bg-transparent hover:text-white py-4.5 px-6 uppercase transition-all duration-300 transform scale-100 hover:scale-[1.02] shadow-[0_0_15px_rgba(255,255,255,0.15)] rounded-sm cursor-pointer"
                          >
                            EARLY ACCESS
                          </button>
                          <button
                            onClick={() => smoothScrollToSection("trailer")}
                            className="w-full sm:w-52 border border-white/20 hover:border-white text-white font-mono text-sm font-bold tracking-widest hover:bg-white/5 py-4.5 px-6 uppercase transition-all duration-300 rounded-sm cursor-pointer"
                          >
                            WATCH TRAILER
                          </button>
                          <a
                            href="#notify-me"
                            className="w-full sm:w-52 border border-zinc-900 hover:border-zinc-750 text-zinc-500 hover:text-zinc-300 font-mono text-sm font-bold tracking-widest py-4.5 px-6 uppercase transition-all duration-300 text-center flex items-center justify-center rounded-sm"
                          >
                            GET NOTIFIED
                          </a>
                        </motion.div>
                      </div>
                    </section>

                    {/* Countdown widget */}
                    <Countdown />

                    {/* 4. Development Status Notice Banner replacing statistics */}
                    <section className="bg-[#050505] py-20 border-b border-white/5 text-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.01),transparent)] pointer-events-none" />
                      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center select-none">
                        <span className="font-mono text-xs text-zinc-500 tracking-[0.4em] uppercase block mb-1 font-bold">
                          {t("전장 현역 상태", "BETA PIPELINE STATUS")}
                        </span>
                        <div className="inline-flex items-center gap-2 bg-red-950/40 border border-red-900/40 px-3.5 py-1.5 text-xs font-mono font-black tracking-widest text-red-400 uppercase mb-5 rounded">
                          ● CURRENT STATUS: IN ACTIVE DEVELOPMENT
                        </div>
                        <h2 className="font-bebas text-4xl sm:text-5xl md:text-5.5xl text-white tracking-widest uppercase italic leading-tight">
                          {t("2027년, 오직 주먹으로 승부하라", "SETTLE YOUR GRIEVANCES WITH PURE FISTS IN 2027")}
                        </h2>
                        <p className="max-w-2xl text-sm sm:text-[15.5px] md:text-[16.5px] text-zinc-400 font-poppins leading-relaxed mt-4 mb-9">
                          {t(
                            "PUNCH OUT 개발 파이프라인은 핑 누수 한계를 제어하는 넷코드 최적화, 타격 충돌체 모션 프레임 교정, 그리고 격렬한 장외 넉백 물리 곡선의 완성을 위해 끊임없이 질주 중입니다. 사전 예약을 기안하여 전장에 제일 먼저 등극하십시오.",
                            "We are fully focused on perfecting netcode sync rates, action hitbox alignment and knockback physics vectors. Pre-register your spot now to gain first priority for test server access."
                          )}
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md">
                          <button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-white hover:bg-zinc-805 text-black hover:text-white border border-white px-9 py-4 font-mono text-sm font-black tracking-widest uppercase transition-all rounded-sm cursor-pointer shadow-lg"
                          >
                            {t("사전 예약 작성하기", "RESERVE MY SPOT")}
                          </button>
                          <a
                            href="#roadmap"
                            className="border border-white/20 hover:border-white text-white px-9 py-4 font-mono text-sm font-black tracking-widest uppercase transition-all hover:bg-white/5 flex items-center justify-center rounded-sm cursor-pointer"
                          >
                            {t("마일스톤 로드맵", "VIEW ROADMAP")}
                          </a>
                        </div>
                      </div>
                    </section>

                    {/* gameplay description cards - HOW TO PLAY */}
                    <section id="how-to-play" className="bg-black py-20 border-b border-white/5 relative">
                      <div className="max-w-5xl mx-auto px-6 select-none">
                        <div className="text-center mb-12">
                          <span className="font-mono text-sm text-zinc-500 tracking-[0.4em] uppercase block mb-1.5 font-bold">RAW BATTLE PROTOCOL</span>
                          <h2 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic leading-none">HOW TO PLAY</h2>
                          <div className="w-16 h-0.5 bg-white mx-auto mt-2.5" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-poppins text-sm">
                          <div className="p-6 bg-[#070707] border border-white/5 rounded relative">
                            <div className="absolute top-4 right-4 font-mono font-bold text-5xl text-white/5 italic">01</div>
                            <span className="font-mono text-xs font-bold text-zinc-550 block mb-3 uppercase tracking-wider">PHASE 01</span>
                            <h3 className="font-bebas text-2xl tracking-widest text-white mb-2 uppercase">{t("전장 참전", "Join Arena")}</h3>
                            <p className="text-zinc-400 text-sm sm:text-[14.5px] leading-relaxed">{t("동일한 물리 로비 공간에 접속하여 동시 다자 전면 난타 복직 혹은 1대1 대화 서클에 참전 처리됩니다.", "Join the lobby servers and choose to participate in extreme 1v1 dockets or chaotic multi-fighter rings.")}</p>
                          </div>

                          <div className="p-6 bg-[#090909] border border-white/10 rounded relative">
                            <div className="absolute top-4 right-4 font-mono font-bold text-5xl text-white/10 italic">02</div>
                            <span className="font-mono text-xs font-bold text-zinc-450 block mb-3 uppercase tracking-wider">PHASE 02</span>
                            <h3 className="font-bebas text-2xl tracking-widest text-white mb-2 uppercase">{t("맨주먹 격돌", "Punch Hard")}</h3>
                            <p className="text-zinc-300 text-sm sm:text-[14.5px] leading-relaxed">{t("화려하지만 실속 없는 장비 스펙, OP 사기 장비는 없습니다. 마우스 또는 터치 타이밍에 맞물려 극도의 연속 타격 콤보를 발사하십시오.", "Guns and level passes are banned. Use your quick timing and coordinate Jab and Hook combo cues to crash guards.")}</p>
                          </div>

                          <div className="p-6 bg-[#070707] border border-white/5 rounded relative">
                            <div className="absolute top-4 right-4 font-mono font-bold text-5xl text-white/5 italic">03</div>
                            <span className="font-mono text-xs font-bold text-zinc-550 block mb-3 uppercase tracking-wider">PHASE 03</span>
                            <h3 className="font-bebas text-2xl tracking-widest text-white mb-2 uppercase">{t("최후의 1인 생존", "Knock them out")}</h3>
                            <p className="text-zinc-400 text-sm sm:text-[14.5px] leading-relaxed">{t("완전히 타격을 가중해 발생한 물리 피드백 넉백을 이용해 최후 성생 아레나에서 살아남으면 승리를 포식하게 됩니다.", "Use tactical heavy counters to trigger intense recoil physical knockback and send opponents flying out of the ring boundary.")}</p>
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* bento grid segment WHY PUNCH OUT */}
                    <section id="why-play" className="bg-[#030303] py-20 border-b border-white/5 select-none">
                      <div className="max-w-5xl mx-auto px-6">
                        <div className="text-center mb-12">
                          <span className="font-mono text-sm text-zinc-500 tracking-[0.4em] uppercase block mb-1.5 font-bold">RAW BRAWLING MANIFESTO</span>
                          <h2 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic leading-none">WHY PUNCH OUT?</h2>
                          <div className="w-16 h-0.5 bg-white/40 mx-auto mt-2.5" />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-zinc-400">
                          {WHY_CARDS.map((card) => (
                            <div
                               key={card.title}
                               className="p-6 bg-[#080808] border border-white/5 hover:border-white/10 rounded flex flex-col gap-3.5 group transition-colors"
                            >
                               <div className="text-3xl group-hover:scale-110 transition-transform duration-300 text-[#ececec]">
                                 {card.icon}
                               </div>
                               <div>
                                 <h3 className="font-bebas text-2xl text-white tracking-widest mb-1.5 uppercase italic">
                                   {card.title}
                                 </h3>
                                 <p className="text-sm sm:text-[14.5px] leading-relaxed font-poppins text-zinc-400">{card.description}</p>
                               </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </section>

                    {/* map picker module - BATTLEFIELDS */}
                    <section id="battlefields" className="bg-black py-20 border-b border-white/5 select-none">
                      <div className="max-w-5xl mx-auto px-6">
                        <div className="text-center mb-12">
                          <span className="font-mono text-sm text-zinc-500 tracking-[0.4em] uppercase block mb-1.5 font-bold">PHYSICAL ARENAS</span>
                          <h2 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic leading-none">BATTLEFIELDS</h2>
                          <div className="w-16 h-0.5 bg-white mx-auto mt-2.5" />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                          <div className="lg:col-span-4 flex flex-col gap-2">
                            {BATTLEFIELD_MAPS.map((m) => (
                              <button
                                key={m.id}
                                onClick={() => {
                                  triggerPunchSound(100, "sine");
                                  setActiveMapId(m.id);
                                }}
                                className={`text-left p-4 border rounded font-mono text-sm tracking-widest uppercase flex items-center justify-between transition-colors focus:outline-none ${
                                  activeMapId === m.id
                                    ? "bg-white border-white text-black font-bold"
                                    : "bg-black/40 border-white/5 text-zinc-500 hover:text-white"
                                }`}
                              >
                                <span className="font-bebas text-lg italic tracking-wider">{m.name}</span>
                                <ChevronDown size={12} className={`opacity-50 transition-transform ${activeMapId === m.id ? "-rotate-90 text-black opacity-100" : ""}`} />
                              </button>
                            ))}
                          </div>

                          <div className="lg:col-span-8 bg-[#080808] border border-white/5 rounded overflow-hidden p-6 sm:p-8 relative">
                            <div className="absolute inset-0 bg-[linear-gradient(45deg,#0c0c0c_25%,transparent_25%,transparent_50%,#0c0c0c_50%,#0c0c0c_75%,transparent_75%,transparent)] bg-[size:40px_40px] opacity-25 pointer-events-none" />
                            <div className="relative z-10 flex flex-col items-center justify-center py-12 text-center">
                              <div className="w-12 h-12 rounded-full border border-zinc-850 bg-zinc-950 flex items-center justify-center mb-3.5 animate-pulse text-zinc-500">
                                <Lock size={16} />
                              </div>
                              <span className="font-mono text-[9px] text-zinc-650 tracking-widest uppercase font-black">{t("전장 암호 식별", "CLASSIFIED LAYER")}</span>
                              <h3 className="font-bebas text-2xl tracking-widest text-[#cccccc] font-black uppercase mt-1">
                                {selectedMap.name}
                              </h3>
                              <p className="max-w-md text-zinc-500 text-xs font-poppins mt-2 leading-relaxed">
                                {selectedMap.flavor} {t("PUNCH OUT 미술감독 조율 하에 정교하게 완성 가감 처리 중입니다. 라이브 스크린 스냅은 출시 전 보안 상 가려집니다.", "Active map bounds are classified under pre-alpha security. Visual screenshot displays are kept under safe locks.")}
                              </p>
                              <div className="mt-4 font-mono text-[9px] text-zinc-400 bg-white/5 border border-white/5 px-3 py-1 rounded">
                                {selectedMap.stats}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* raw brutal typography impact highlight */}
                    <section className="bg-black py-28 text-center relative overflow-hidden select-none">
                      <div className="absolute font-bebas text-[14rem] sm:text-[22rem] md:text-[30rem] font-bold text-white/[0.015] leading-none pointer-events-none uppercase bottom-0">
                        PUNCH
                      </div>
                      <div className="relative z-10 max-w-xl mx-auto px-6">
                        <span className="font-mono text-xs text-zinc-600 tracking-[0.4em] block uppercase mb-3">THE CORE CONFLICT</span>
                        <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl font-black text-white italic tracking-widest leading-none">PUNCH HARD, PUNCH OUT.</h2>
                        <p className="font-mono text-[10px] sm:text-xs text-zinc-500 uppercase tracking-widest mt-4">DO NOT CORRUPT COGNITIVE LAW.</p>
                      </div>
                    </section>

                    {/* trailer teaser mockup video box */}
                    <section id="trailer" className="bg-[#030303] py-20 border-b border-white/5">
                      <div className="max-w-5xl mx-auto px-6 text-center select-none">
                        <span className="font-mono text-sm text-zinc-500 tracking-[0.4em] block uppercase mb-1.5 font-bold">CINEMATIC TEASER</span>
                        <h2 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic leading-none">WATCH THE ACTION</h2>
                        <p className="text-zinc-400 text-sm sm:text-[15.5px] font-poppins max-w-md mx-auto mb-10 mt-3 leading-relaxed">
                          격렬하게 융합 발휘되는 주먹 타격 그래픽 티저가 연일 세공에 투입되고 있습니다.
                        </p>

                        <div className="relative aspect-video bg-[#070707] border border-white/5 rounded flex flex-col items-center justify-center p-6 shadow-2xl">
                          <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0c_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0c_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 pointer-events-none" />
                          <div className="w-12 h-12 rounded-full border border-zinc-800 bg-zinc-950 flex items-center justify-center mb-4 text-zinc-650">
                            <Lock size={16} />
                          </div>
                          <span className="font-mono text-[9px] text-zinc-650 tracking-widest uppercase block mb-1">CLASSIFIED TEASER CARD</span>
                          <h4 className="font-bebas text-2xl tracking-widest text-zinc-400">TRAILER COMING SOON</h4>
                          <p className="text-zinc-550 text-xs font-poppins max-w-xs mt-2">{t("더욱 완본적인 3D 타격 선율 피드백 조정을 위해 후반 시각 인코딩 정밀 튜닝 중입니다.", "The trailer cinematic render is undergoing visual lighting compilations in the studio.")}</p>
                        </div>
                      </div>
                    </section>

                    {/* short home FAQ log */}
                    <section id="faq" className="bg-black py-20 border-b border-white/5 select-none">
                      <div className="max-w-3xl mx-auto px-6">
                        <div className="text-center mb-12">
                          <span className="font-mono text-sm text-zinc-500 tracking-[0.4em] uppercase block mb-1.5 font-bold">LOBBY FEEDBACK</span>
                          <h2 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic leading-none">FAQ</h2>
                          <div className="w-16 h-0.5 bg-white mx-auto mt-2.5" />
                        </div>

                        <div className="space-y-4">
                          {FAQ_ITEMS.slice(0, 3).map((item) => {
                            const isActive = activeFaq === item.id;
                            return (
                              <div key={item.id} className="border border-white/5 bg-[#080808] rounded">
                                <button
                                  onClick={() => {
                                    triggerPunchSound(100, "sine");
                                    setActiveFaq(isActive ? null : item.id);
                                  }}
                                  className="w-full p-5 text-left flex items-center justify-between text-white font-bold font-poppins text-sm sm:text-[15px] focus:outline-none"
                                >
                                  <span>{item.question}</span>
                                  <Plus size={16} className={`text-zinc-400 transition-transform ${isActive ? "rotate-45 text-white" : ""}`} />
                                </button>
                                <AnimatePresence initial={false}>
                                  {isActive && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: 0.18 }}
                                    >
                                      <div className="p-5 pt-0 border-t border-white/5 text-zinc-350 text-sm sm:text-[14.5px] font-poppins leading-relaxed">
                                        {item.answer}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                          <div className="text-center pt-5">
                            <a href="#faq" className="font-mono text-xs font-black tracking-widest text-zinc-400 hover:text-white transition-colors uppercase underline">
                              {t("10개 이상의 상세 질문 FAQ 보기", "VIEW ALL 10+ EXPANDED FAQS")}
                            </a>
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* home community promotion */}
                    <section id="community" className="bg-[#030303] py-20 text-center select-none">
                      <div className="max-w-4xl mx-auto px-6">
                        <span className="font-mono text-sm text-zinc-500 tracking-[0.4em] block uppercase mb-1.5 font-bold">MANDATED SOCIAL LINK</span>
                        <h2 className="font-bebas text-5xl sm:text-6xl tracking-widest text-white uppercase italic mb-4 leading-none">JOIN THE BRAWLERS</h2>
                        <p className="max-w-xl text-zinc-400 text-sm sm:text-[15.5px] font-poppins mx-auto mb-10 leading-relaxed">
                          PUNCH OUT 개발 및 일류 소환 예고 편지 등 공식 소셜 루트 유전자는 YouTube 하나로 전면 조율 통일됩니다.
                        </p>

                        <div className="max-w-sm mx-auto">
                          <a
                            href="https://www.youtube.com/@PARKGONHA"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => triggerPunchSound(250, "square")}
                            className="bg-red-950/20 hover:bg-red-700/80 hover:text-white text-red-500 border border-red-900/30 hover:border-red-700 p-6 rounded flex flex-col items-center justify-center gap-2 group transition-all"
                          >
                            <span className="text-3xl group-hover:scale-110 transition-transform select-none">📺</span>
                            <span className="font-bebas text-lg tracking-widest font-black uppercase text-white mt-1">YOUTUBE DEPLOYED</span>
                            <p className="text-[10px] font-mono tracking-widest text-red-400 font-bold">
                              GO TO PARKGONHA CHANNEL
                            </p>
                          </a>
                        </div>
                      </div>
                    </section>
                  </div>
                )}

                {/* Outlet Subpages injection */}
                {activePage === "about" && <AboutPage lang={lang} t={t} />}
                {activePage === "roadmap" && <RoadmapPage lang={lang} t={t} />}
                {activePage === "development" && <DevelopmentPage lang={lang} t={t} />}
                {activePage === "early-access" && <EarlyAccessInfoPage lang={lang} t={t} onOpenRegisterModal={() => setIsModalOpen(true)} />}
                {activePage === "team" && <TeamPage lang={lang} t={t} />}
                {activePage === "patch-notes" && <PatchNotesPage lang={lang} t={t} />}
                {activePage === "gallery" && <GalleryPage lang={lang} t={t} />}
                {activePage === "faq" && <FAQExpandedPage lang={lang} t={t} />}
                {activePage === "contact" && <ContactPage lang={lang} t={t} />}
                {activePage === "community" && <CommunityPage lang={lang} t={t} />}
                {activePage === "future-content" && <FutureContentPage lang={lang} t={t} />}
                {activePage === "support" && <SupportPage lang={lang} t={t} />}
                {activePage === "why-punch-out" && <WhyPunchOutPage lang={lang} t={t} />}
                {activePage === "punch-facts" && <PunchFactsPage lang={lang} t={t} />}
                {activePage === "founder-message" && <FounderMessagePage lang={lang} t={t} />}
                {activePage === "notify-me" && <NotifyMePage lang={lang} t={t} />}
                
                {/* Newly Integrated Premium Pages */}
                {activePage === "early-supporters" && <EarlySupportersPage lang={lang} t={t} />}
                {activePage === "countdown-to-launch" && <CountdownToLaunchPage lang={lang} t={t} />}
                {activePage === "changelog" && <ChangelogPage lang={lang} t={t} />}
                {activePage === "future-maps" && <FutureMapsPage lang={lang} t={t} />}
                {activePage === "secret-code" && <SecretCodePage lang={lang} t={t} />}
                {activePage === "founders-desk" && <FoundersDeskPage lang={lang} t={t} />}
                {activePage === "future-champions" && <HallOfFutureChampionsPage lang={lang} t={t} />}
                {activePage === "soundtrack" && <OfficialSoundtrackPage lang={lang} t={t} />}
                {activePage === "newsletter-archive" && <NewsletterArchivePage lang={lang} t={t} />}
                {activePage === "bug-report" && <BugReportPage lang={lang} t={t} />}
                {activePage === "suggestion-box" && <SuggestionBoxPage lang={lang} t={t} />}
                {activePage === "dev-updates" && <DevUpdatesPage lang={lang} t={t} />}
                {activePage === "punch-out-lore" && <PunchOutLorePage lang={lang} t={t} />}
                {activePage === "punch-counter" && <PunchCounterPage lang={lang} t={t} />}
                {activePage === "trailer-premiere" && <TrailerPremierePage lang={lang} t={t} />}
                {activePage === "behind-the-logo" && <BehindTheLogoPage lang={lang} t={t} />}

                {/* 404 Out of Bounds page */}
                {activePage === "404" && (
                  <div className="py-24 text-center select-none flex flex-col items-center justify-center min-h-[60vh]">
                    <span className="font-mono text-xs text-red-500 tracking-[0.4em] block uppercase mb-4">ERROR 404 / SECTOR LOST</span>
                    <h1 className="font-bebas text-6xl sm:text-8xl tracking-widest text-white italic uppercase font-black">
                      OUT OF BOUNDS
                    </h1>
                    <p className="max-w-md text-xs sm:text-sm text-zinc-500 font-poppins mt-4 mb-8 leading-relaxed">
                      {t("전장의 경계를 이탈했습니다. 장외로 피격 넉백되기 전에 아레나로 신속히 복귀하십시오.", "You have stepped out of the ring. Return to the active arena before you are counted out.")}
                    </p>
                    <a
                      href="#home"
                      className="bg-white hover:bg-zinc-800 text-black hover:text-white border border-white font-mono text-xs font-black tracking-widest px-8 py-3.5 uppercase transition-all duration-300"
                    >
                      {t("링 중앙으로 복귀", "RETURN TO CENTER RING")}
                    </a>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
          </LocalErrorBoundary>
        </main>
      )}

      {/* Shared Footer with rating board metrics and disclaimer */}
      {!isLoading && (
        <footer className="bg-[#050505] border-t border-white/5 py-16 px-6 text-zinc-500 font-mono text-xs text-center">
          <div className="max-w-6xl mx-auto flex flex-col items-center gap-8">
            
            <a href="#home" className="focus:opacity-85 transition-opacity" onClick={handleLogoClick}>
              <Logo className="h-9" />
            </a>

            <div className="text-[10px] tracking-[0.25em] font-bold text-zinc-500 uppercase">
              COMING 2027
            </div>

            {/* Quick Multi-page links in the footer */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-[10px] tracking-wider text-zinc-500 uppercase font-black select-none font-mono">
              <a href="#home" className="hover:text-white transition-colors">HOME</a>
              <a href="#about" className="hover:text-white transition-colors">ABOUT</a>
              <a href="#roadmap" className="hover:text-white transition-colors">ROADMAP</a>
              <a href="#development" className="hover:text-white transition-colors">DEVELOPMENT</a>
              <a href="#early-access" className="hover:text-white transition-colors">EARLY ACCESS</a>
              <a href="#team" className="hover:text-white transition-colors">TEAM</a>
              <a href="#patch-notes" className="hover:text-white transition-colors">PATCH NOTES</a>
              <a href="#gallery" className="hover:text-white transition-colors">GALLERY</a>
              <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
              <a href="#contact" className="hover:text-white transition-colors">CONTACT</a>
              <a href="#community" className="hover:text-white transition-colors">COMMUNITY</a>
              <a href="#support" className="hover:text-white transition-colors">SUPPORT</a>
            </div>

            {/* South Korea Game Rating Board (GRAC) "15세 이용가" Official Badge */}
            <div className="flex items-center gap-3 bg-zinc-950 border border-zinc-900 rounded-sm p-3.5 max-w-sm mx-auto justify-center select-none">
              <div className="w-10 h-10 rounded-sm bg-[#ffcc00] border border-black flex items-center justify-center font-bold text-black font-bebas text-lg italic shrink-0">
                15
              </div>
              <div className="text-left font-sans">
                <span className="font-mono text-[9px] text-zinc-650 tracking-widest block uppercase font-black leading-none">{t("물 등급 위원회 분류 번호", "GRAC RATING CODES")}</span>
                <h5 className="font-semibold text-[11px] text-zinc-400 mt-1 leading-none">
                  15세 이용가 (Age 15+)
                </h5>
                <p className="text-[9px] text-zinc-650 mt-1 leading-none">
                  {t("폭력성 (복싱 및 넉백 타격 다자 PvP)", "Mild Violence (Boxing Multiplayer PvP)")}
                </p>
              </div>
            </div>

            {/* Exact independent Roblox property disclaimer as requested */}
            <div className="text-[10px] tracking-widest text-[#4d4d4d] border-t border-white/5 pt-8 w-full max-w-lg space-y-3 select-none">
              <p>© 2027 PUNCH OUT. All Rights Reserved.</p>
              <p className="text-[9px] text-zinc-700 leading-relaxed uppercase">
                본 개발자 사전예약 페이지는 독립적인 Roblox 서바이벌 e스포츠 격투 프로퍼티인 PUNCH OUT을 선보이며,
                독립적인 권리로 PARKGONHA 팀에 의해 제작 관리되고 있습니다.
              </p>
              
              <div className="pt-2 flex flex-col gap-1 items-center justify-center text-[8.5px] text-zinc-700 uppercase tracking-[0.25em]">
                <div>Website Version 1.0.0</div>
                <div className="text-zinc-700/60 lowercase font-mono">
                  — PARK GON YAG, Founder Of Punch Out
                </div>
              </div>
            </div>

          </div>
        </footer>
      )}

      {/* Floating Quick Action HUD (Scroll-To-Top, Copy Link, Sound Mute) */}
      {!isLoading && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
          {/* Scroll top */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => {
                  triggerPunchSound(220, "sine");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="p-3.5 rounded-full bg-black/90 border border-white/10 text-zinc-400 hover:text-white transition-all hover:scale-105 active:scale-95 shadow-2xl focus:outline-none"
                title="Scroll back to top"
              >
                <ChevronUp size={16} />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Copy Link share indicator */}
          <button
            onClick={() => {
              triggerPunchSound(150, "triangle");
              navigator.clipboard.writeText(window.location.origin);
              triggerToast(t("클립보드에 페이지 주소가 복사되었습니다!", "Page URL copied to clipboard!"));
            }}
            className="p-3.5 rounded-full bg-black/90 border border-white/10 text-zinc-400 hover:text-white transition-all hover:scale-105 active:scale-95 shadow-2xl focus:outline-none"
            title="Copy website link"
          >
            <Clipboard size={16} />
          </button>

          {/* Web HW Sound Synthesizer toggler */}
          <button
            onClick={() => {
              setAudioMuted(!audioMuted);
              try {
                if (!audioContextRef.current) {
                  audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
                }
                const ctx = audioContextRef.current;
                if (ctx.state === "suspended") ctx.resume();
              } catch (e) {}
            }}
            className="p-3.5 rounded-full bg-black/90 border border-white/10 text-zinc-400 hover:text-white transition-all hover:scale-105 active:scale-95 shadow-2xl focus:outline-none"
            title="Toggle sound synthesizer"
          >
            {audioMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="text-white animate-pulse" />}
          </button>
        </div>
      )}

      {/* Toast popup */}
      <AnimatePresence>
        {toastText !== "" && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="fixed bottom-24 right-6 bg-[#0c0c0c] border border-white/10 text-white text-xs px-4 py-2.5 rounded font-poppins shadow-2xl z-50 select-none flex items-center gap-2"
          >
            <Sparkles size={13} className="text-zinc-400" />
            <span>{toastText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Early Access Pre-Registration Modal Dialog Popup */}
      <EarlyAccessModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

      {/* Hidden Easter Egg Modal Popup Dialogue */}
      <AnimatePresence>
        {isEggOpen && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4 bg-black/92 backdrop-blur-md select-none font-gmarket">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotate: -1428 / 1000 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.95, rotate: 1.5 }}
              className="max-w-md w-full bg-neutral-905 border border-zinc-800 p-8 rounded-lg text-center shadow-[0_0_40px_rgba(255,255,255,0.06)] relative"
            >
              <div className="text-4xl mb-4 select-none animate-bounce">🧸</div>
              <h3 className="font-bebas text-3xl tracking-widest text-[#fff] uppercase italic mb-2">
                You Found A Secret.
              </h3>
              <p className="text-zinc-400 font-poppins text-xs sm:text-sm leading-relaxed mb-6">
                {t(
                  "보존용 공식 사이트의 심장부 소스 코드를 발견하셨군요! 2027년, 오직 오프라인 맨주먹과 참된 격투 물리로 무장한 채 링 위에서 파이터 여러분들을 대기하겠습니다.",
                  "You have uncovered the secret structural layout of our arena. We are waiting for you in 2027 with pure fists and perfect combative timing."
                )}
              </p>
              
              <div className="font-bebas text-2xl text-amber-500/90 tracking-[0.2em] mb-6 animate-pulse">
                See You In 2027.
              </div>

              <button
                onClick={() => {
                  triggerPunchSound(220, "triangle");
                  setIsEggOpen(false);
                }}
                className="bg-white hover:bg-zinc-800 text-black hover:text-white border border-white font-mono text-[10px] font-black tracking-widest px-8 py-3.5 uppercase transition-colors rounded cursor-pointer"
              >
                {t("서버 연결 해제", "CLOSE SUBMISSION")}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
