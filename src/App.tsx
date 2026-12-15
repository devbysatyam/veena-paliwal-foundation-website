import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import IntroSequence from "./components/IntroSequence";
import Navbar, { type PageKey } from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProgramsPage from "./pages/ProgramsPage";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";
import VolunteerPage from "./pages/VolunteerPage";
import type { Variant } from "./themes";
import type { EducationTab, StreamCategoryId } from "./components/EducationSection";
import type { HealthTab } from "./components/HealthSection";
import { SiteMediaProvider } from "./context/SiteMediaContext";

export interface NavigateOptions {
  programId?: string;
  educationTab?: EducationTab;
  streamCategory?: StreamCategoryId;
  healthTab?: HealthTab;
}

function parseHashRoute(): { page: PageKey; options?: NavigateOptions; hasDeepHash: boolean; scrollToDonate?: boolean } {
  if (typeof window === "undefined") return { page: "home", hasDeepHash: false };
  const raw = window.location.hash.replace(/^#\/?/, "").toLowerCase().trim();
  if (!raw) return { page: "home", hasDeepHash: false };
  if (raw === "about") return { page: "about", hasDeepHash: true };
  if (raw === "volunteer") return { page: "volunteer", hasDeepHash: true };
  if (raw === "gallery") return { page: "gallery", hasDeepHash: true };
  if (raw === "donate" || raw === "pay" || raw === "payment" || raw === "support") {
    return { page: "home", hasDeepHash: true, scrollToDonate: true };
  }
  if (raw === "contact") return { page: "contact", hasDeepHash: true };
  if (raw === "our-work" || raw === "programs") {
    return { page: "programs", options: { programId: "health", healthTab: "work" }, hasDeepHash: true };
  }
  if (raw === "health") {
    return { page: "programs", options: { programId: "health", healthTab: "work" }, hasDeepHash: true };
  }
  if (raw === "health-directory" || raw === "clinics" || raw === "jan-aushadhi") {
    return { page: "programs", options: { programId: "health", healthTab: "directory" }, hasDeepHash: true };
  }
  if (raw === "health-schemes" || raw === "govt-schemes") {
    return { page: "programs", options: { programId: "health", healthTab: "schemes" }, hasDeepHash: true };
  }
  if (raw === "education") {
    return { page: "programs", options: { programId: "education", educationTab: "work" }, hasDeepHash: true };
  }
  if (raw === "education-streams") {
    return {
      page: "programs",
      options: { programId: "education", educationTab: "streams", streamCategory: "science" },
      hasDeepHash: true,
    };
  }
  if (raw === "education-counsellor") {
    return {
      page: "programs",
      options: { programId: "education", educationTab: "streams", streamCategory: "counsellor" },
      hasDeepHash: true,
    };
  }
  if (raw === "home") return { page: "home", hasDeepHash: true };
  return { page: "home", hasDeepHash: false };
}

function toHashRoute(page: PageKey, options?: NavigateOptions): string {
  if (page === "about") return "#about";
  if (page === "volunteer") return "#volunteer";
  if (page === "gallery") return "#gallery";
  if (page === "contact") return "#contact";
  if (page === "programs") {
    if (options?.programId === "education") {
      if (options.educationTab === "streams") {
        return options.streamCategory === "counsellor" ? "#education-counsellor" : "#education-streams";
      }
      return "#education";
    }
    if (options?.programId === "health") {
      if (options.healthTab === "directory") return "#health-directory";
      if (options.healthTab === "schemes") return "#health-schemes";
      return "#health";
    }
    return "#our-work";
  }
  return "#home";
}

export default function App() {
  const initialRoute = parseHashRoute();
  const [entered, setEntered] = useState(initialRoute.hasDeepHash);
  const [page, setPage] = useState<PageKey>(initialRoute.page);
  const [programTarget, setProgramTarget] = useState<{
    programId?: string;
    educationTab?: EducationTab;
    streamCategory?: StreamCategoryId;
    healthTab?: HealthTab;
    nonce: number;
  }>({
    programId: initialRoute.options?.programId,
    educationTab: initialRoute.options?.educationTab,
    streamCategory: initialRoute.options?.streamCategory,
    healthTab: initialRoute.options?.healthTab,
    nonce: 0,
  });
  const variant: Variant = "A";

  const handleEnter = useCallback(() => setEntered(true), []);

  const navigate = useCallback((p: PageKey, options?: NavigateOptions) => {
    setPage(p);
    if (p === "programs") {
      const nextProgramId = options?.programId || "health";
      setProgramTarget((prev) => ({
        programId: nextProgramId,
        educationTab: options?.educationTab,
        streamCategory: options?.streamCategory,
        healthTab: options?.healthTab,
        nonce: prev.nonce + 1,
      }));
    }
    const nextHash = toHashRoute(p, options);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, "", nextHash);
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  // Sync browser Back/Forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setEntered(true);
      setPage(parsed.page);
      if (parsed.page === "programs") {
        const nextId = parsed.options?.programId || "health";
        setProgramTarget((prev) => ({
          programId: nextId,
          educationTab: parsed.options?.educationTab,
          streamCategory: parsed.options?.streamCategory,
          healthTab: parsed.options?.healthTab,
          nonce: prev.nonce + 1,
        }));
      }
      if (parsed.scrollToDonate) {
        window.setTimeout(() => {
          document.getElementById("footer-donate")?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (initialRoute.scrollToDonate) {
      const timer = window.setTimeout(() => {
        document.getElementById("footer-donate")?.scrollIntoView({ behavior: "smooth" });
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [initialRoute.scrollToDonate]);

  // lock scroll during intro
  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [entered]);

  // keyboard: Escape skips intro
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !entered) setEntered(true);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [entered]);

  return (
    <SiteMediaProvider>
      <div className="min-h-screen">
      {/* Intro overlay: logo -> name -> tagline -> slideshow -> auto home */}
      <AnimatePresence>
        {!entered && (
          <IntroSequence onEnter={handleEnter} variant={variant} />
        )}
      </AnimatePresence>

      {/* Main site (mounted underneath so it is ready on enter) */}
      <div className={entered ? "" : "invisible h-0 overflow-hidden"}>
        <Navbar
          page={page}
          onNavigate={navigate}
          variant={variant}
        />

        <AnimatePresence mode="wait">
          <motion.main
            key={`${page}-${variant}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {page === "home" && <HomePage variant={variant} onNavigate={navigate} />}
            {page === "about" && <AboutPage variant={variant} onNavigate={navigate} />}
            {page === "programs" && (
              <ProgramsPage
                variant={variant}
                onNavigate={navigate}
                targetProgramId={programTarget.programId}
                targetEducationTab={programTarget.educationTab}
                targetStreamCategory={programTarget.streamCategory}
                targetHealthTab={programTarget.healthTab}
                targetNonce={programTarget.nonce}
              />
            )}
            {page === "volunteer" && <VolunteerPage variant={variant} />}
            {page === "gallery" && <GalleryPage variant={variant} />}
            {page === "contact" && <ContactPage variant={variant} onNavigate={navigate} />}
          </motion.main>
        </AnimatePresence>

        <Footer variant={variant} onNavigate={navigate} />
      </div>
      </div>
    </SiteMediaProvider>
  );
}
