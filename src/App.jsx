import { Route, BrowserRouter as Router, Routes, useLocation } from "react-router-dom";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence } from "framer-motion";
import Home from "./components/home/Home";
import Projects from "./components/projects/Projects";
import Certifications from "./components/certifications/Certifications";
import Work from "./components/work/Work";
import Contact from "./components/contact/Contact";
import PageTransition from "./components/PageTransition";
import "./App.css";
import Navbar from "./components/navbar/Navbar";
import IntroScreen from "./components/IntroScreen";

const INTRO_SEEN_KEY = "portfolio-intro-seen";

const getInitialTheme = () => {
  const savedTheme = window.localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const getInitialIntroState = () => (
  window.sessionStorage.getItem(INTRO_SEEN_KEY) !== "true"
  && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
);

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Home />
            </PageTransition>
          }
        />
        <Route
          path="/projects"
          element={
            <PageTransition>
              <Projects />
            </PageTransition>
          }
        />
        <Route
          path="/certifications"
          element={
            <PageTransition>
              <Certifications />
            </PageTransition>
          }
        />
        <Route
          path="/work"
          element={
            <PageTransition>
              <Work />
            </PageTransition>
          }
        />
        <Route
          path="/contact"
          element={
            <PageTransition>
              <Contact />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [showIntro, setShowIntro] = useState(getInitialIntroState);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#141d1f" : "#f4f7f4");
  }, [theme]);

  useEffect(() => {
    if (showIntro) {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "true");
    }
  }, [showIntro]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || typeof document.startViewTransition !== "function") {
      setTheme(nextTheme);
      return;
    }

    document.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
    });
  };

  const finishIntro = useCallback(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || typeof document.startViewTransition !== "function") {
      setShowIntro(false);
      return;
    }

    document.documentElement.dataset.introReveal = "true";
    const transition = document.startViewTransition(() => {
      flushSync(() => setShowIntro(false));
    });

    transition.finished.then(
      () => {
        delete document.documentElement.dataset.introReveal;
      },
      (error) => {
        delete document.documentElement.dataset.introReveal;
        console.error("The intro reveal transition failed.", error);
      }
    );
  }, []);

  return (
    <Router>
      <div className="site-app" inert={showIntro}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <AnimatedRoutes />
      </div>
      {showIntro && <IntroScreen onComplete={finishIntro} />}
    </Router>
  );
}

export default App;
