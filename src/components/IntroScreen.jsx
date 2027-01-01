import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import PropTypes from "prop-types";
import "./IntroScreen.css";

const greetings = ["Hello", "Hola", "Bonjour", "Namaste"];
const greetingInterval = 320;

function IntroScreen({ onComplete }) {
  const [greeting, setGreeting] = useState(greetings[0]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      onComplete();
      return undefined;
    }

    const greetingTimers = greetings.slice(1).map((nextGreeting, index) =>
      window.setTimeout(
        () => setGreeting(nextGreeting),
        (index + 1) * greetingInterval
      )
    );
    const revealDelay = greetings.length * greetingInterval + 80;
    const completionTimer = window.setTimeout(onComplete, revealDelay);

    return () => {
      greetingTimers.forEach(window.clearTimeout);
      window.clearTimeout(completionTimer);
    };
  }, [onComplete, shouldReduceMotion]);

  return (
    <div className="intro-screen" role="status" aria-live="polite" aria-atomic="true">
      <div className="intro-greeting" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={greeting}
            className="intro-word"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {greeting}
          </motion.span>
        </AnimatePresence>
        <span className="intro-accent" />
      </div>

      <span className="intro-announcement">Hello</span>
    </div>
  );
}

IntroScreen.propTypes = {
  onComplete: PropTypes.func.isRequired
};

export default IntroScreen;
