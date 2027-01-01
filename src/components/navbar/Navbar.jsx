import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import PropTypes from "prop-types";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Briefcase, Award, FolderOpen, Mail, Menu, Moon, Sun } from "lucide-react";
import "./Navbar.css";

function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const toggleSpring = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring", stiffness: 560, damping: 12, mass: 0.55 };

  const navItems = [
    { path: "/projects", label: "Projects", icon: FolderOpen },
    { path: "/certifications", label: "Certifications", icon: Award },
    { path: "/work", label: "Work", icon: Briefcase },
    { path: "/contact", label: "Contact", icon: Mail },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <nav className="navbar">
        <Link to="/" className="logo">
          <span className="logo-mark" aria-hidden="true">SS</span>
          <span className="logo-text">Shreyam Saha</span>
        </Link>

        <div className="navbar-items">
          {navItems.map((item) => {
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`navbar-item ${item.path === "/contact" ? "nav-contact" : ""} ${isActive(item.path) ? "active" : ""}`}
                aria-current={isActive(item.path) ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="navbar-controls">
          <motion.button
            type="button"
            className="theme-toggle"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            aria-pressed={theme === "dark"}
            onClick={onToggleTheme}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
            transition={toggleSpring}
          >
            <span className="theme-track" aria-hidden="true">
              <motion.span
                className="theme-thumb"
                animate={{ x: theme === "dark" ? 20 : 0 }}
                transition={toggleSpring}
              >
                {theme === "dark" ? (
                  <Moon className="theme-icon" />
                ) : (
                  <Sun className="theme-icon" />
                )}
              </motion.span>
            </span>
          </motion.button>

          <div className="mobile-menu-wrapper">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="mobile-menu-button"
                  aria-label="Open navigation"
                >
                  <Menu className="menu-icon" aria-hidden="true" />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="mobile-menu">
                <SheetHeader>
                  <SheetTitle className="menu-title">
                    <span className="menu-logo" aria-hidden="true">SS</span>
                    Pages
                  </SheetTitle>
                </SheetHeader>

                <Separator className="menu-separator" />

                <div className="mobile-nav-items">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`mobile-nav-item ${isActive(item.path) ? "active" : ""}`}
                        aria-current={isActive(item.path) ? "page" : undefined}
                        onClick={() => setOpen(false)}
                      >
                        <Icon className="mobile-nav-icon" aria-hidden="true" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}

Navbar.propTypes = {
  theme: PropTypes.oneOf(["light", "dark"]).isRequired,
  onToggleTheme: PropTypes.func.isRequired
};

export default Navbar;
