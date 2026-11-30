<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> 7fd6dc2b (This is my portfolio)
// "use client";

// import { useEffect, useState, type MouseEvent } from "react";
// import { flushSync } from "react-dom";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

// const links = [
//   { href: "/#about", label: "About", section: "about" },
//   { href: "/#work", label: "Work", section: "work" },
//   { href: "/#skills", label: "Toolkit", section: "skills" },
//   { href: "/#journey", label: "Journey", section: "journey" },
// ];

// type Theme = "dark" | "light";

// export function Header() {
//   const [open, setOpen] = useState(false);
//   const [activeSection, setActiveSection] = useState("about");
//   const [theme, setTheme] = useState<Theme>("dark");
//   const pathname = usePathname();

//   useEffect(() => {
//     try {
//       const savedTheme = window.localStorage.getItem("portfolio-color-mode");
//       const initialTheme: Theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
//       setTheme(initialTheme);
//       document.documentElement.dataset.theme = initialTheme;
//       document.documentElement.style.colorScheme = initialTheme;
//     } catch {
//       document.documentElement.dataset.theme = "dark";
//     }
//   }, []);

//   useEffect(() => {
//     if (pathname !== "/") return;
//     const sections = ["about", "work", "skills", "journey", "contact"]
//       .map((id) => document.getElementById(id))
//       .filter((section): section is HTMLElement => section !== null);
//     if (!sections.length) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
//         if (visible[0]) setActiveSection(visible[0].target.id);
//       },
//       { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.65] },
//     );
//     sections.forEach((section) => observer.observe(section));
//     return () => observer.disconnect();
//   }, [pathname]);

//   const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
//     const nextTheme: Theme = theme === "dark" ? "light" : "dark";
//     const root = document.documentElement;
//     const toggleBounds = event.currentTarget.getBoundingClientRect();
//     const originX = event.clientX || toggleBounds.left + toggleBounds.width / 2;
//     const originY = event.clientY || toggleBounds.top + toggleBounds.height / 2;
//     root.style.setProperty("--theme-x", `${originX}px`);
//     root.style.setProperty("--theme-y", `${originY}px`);

//     const applyTheme = () => {
//       flushSync(() => setTheme(nextTheme));
//       root.dataset.theme = nextTheme;
//       root.style.colorScheme = nextTheme;
//     };
//     const viewTransitionDocument = document as Document & {
//       startViewTransition?: (update: () => void) => unknown;
//     };
//     const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

//     if (!reduceMotion && typeof viewTransitionDocument.startViewTransition === "function") {
//       viewTransitionDocument.startViewTransition(applyTheme);
//     } else {
//       applyTheme();
//     }

//     try {
//       window.localStorage.setItem("portfolio-color-mode", nextTheme);
//     } catch {
//       // Keep the selected theme for this visit if storage is unavailable.
//     }
//   };

//   return (
//     <header className={`site-header${open ? " is-menu-open" : ""}`}>
//       <div className="header-inner page-shell">
//         <Link className="wordmark" href="/" aria-label="Bibek Kumar Sah, home" onClick={() => setOpen(false)}>
//           <span className="wordmark-mark" aria-hidden="true">b.</span>
//           <span className="wordmark-copy"><strong>BIBEK SAH</strong><small>AI / SYSTEMS</small></span>
//         </Link>

//         <button
//           className="menu-toggle"
//           type="button"
//           aria-label={open ? "Close navigation" : "Open navigation"}
//           aria-expanded={open}
//           aria-controls="primary-navigation"
//           onClick={() => setOpen((value) => !value)}
//         >
//           {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
//         </button>

//         <nav id="primary-navigation" className={`primary-navigation${open ? " is-open" : ""}`} aria-label="Main navigation">
//           {links.map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               aria-current={pathname === "/" && activeSection === link.section ? "location" : undefined}
//               onClick={() => setOpen(false)}
//             >
//               {link.label}
//             </Link>
//           ))}
//           <Link href="/#contact" aria-current={pathname === "/" && activeSection === "contact" ? "location" : undefined} onClick={() => setOpen(false)}>
//             Contact
//           </Link>
//         </nav>

//         <button
//           className={`theme-toggle${theme === "light" ? " is-light" : ""}`}
//           type="button"
//           onClick={toggleTheme}
//           aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
//           aria-pressed={theme === "light"}
//         >
//           {theme === "dark" ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
//           <span>{theme === "dark" ? "Light" : "Dark"}</span>
//           <span className="theme-switch-track" aria-hidden="true"><i /></span>
//         </button>

//         <Link className="header-cta" href="/#contact" onClick={() => setOpen(false)}>
//           Let’s talk <ArrowUpRight size={15} aria-hidden="true" />
//         </Link>
//       </div>
//     </header>
//   );
// }



<<<<<<< HEAD
"use client";

import { useEffect, useState, useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layers3, Moon, Route, Send, Sun, UserRound, Wrench } from "lucide-react";

const links = [
  {
    href: "/#about",
    label: "About",
    section: "about",
    icon: UserRound,
  },
  {
    href: "/#work",
    label: "Work",
    section: "work",
    icon: Layers3,
  },
  {
    href: "/#skills",
    label: "Toolkit",
    section: "skills",
    icon: Wrench,
  },
  {
    href: "/#journey",
    label: "Journey",
    section: "journey",
    icon: Route,
  },
];

type Theme = "dark" | "light";

const themeStorageKey = "portfolio-color-mode";
const themeChangeEvent = "portfolio-theme-change";
let currentTheme: Theme = "dark";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(themeChangeEvent, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(themeChangeEvent, onChange);
  };
}

function getThemeSnapshot(): Theme {
  try {
    const savedTheme = window.localStorage.getItem(themeStorageKey);
    currentTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  } catch {
    // Keep the in-memory theme when storage is unavailable.
  }

  return currentTheme;
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

function updateThemeSnapshot(theme: Theme) {
  currentTheme = theme;

  try {
    window.localStorage.setItem(themeStorageKey, theme);
  } catch {
    // Keep the selected theme for this visit if storage is unavailable.
  }

  window.dispatchEvent(new Event(themeChangeEvent));
}

export function Header() {
  const [activeSection, setActiveSection] = useState("about");
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);

  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  // ---------------------------------------
  // ACTIVE SECTION DETECTION
  // ---------------------------------------

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = ["about", "work", "skills", "journey", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    let animationFrame: number | null = null;
    const updateActiveSection = () => {
      const activationLine = window.innerHeight * 0.36;
      let nextSection = sections[0].id;

      for (const section of sections) {
        if (section.getBoundingClientRect().top > activationLine) break;
        nextSection = section.id;
      }

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        nextSection = sections[sections.length - 1].id;
      }

      setActiveSection((current) => current === nextSection ? current : nextSection);
    };
    const scheduleUpdate = () => {
      if (animationFrame !== null) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null;
        updateActiveSection();
      });
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, [pathname]);

  // ---------------------------------------
  // THEME TRANSITION
  // ---------------------------------------

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme: Theme =
      theme === "dark" ? "light" : "dark";

    const root = document.documentElement;
    const bounds = event.currentTarget.getBoundingClientRect();

    const originX =
      event.clientX || bounds.left + bounds.width / 2;

    const originY =
      event.clientY || bounds.top + bounds.height / 2;

    root.style.setProperty("--theme-x", `${originX}px`);
    root.style.setProperty("--theme-y", `${originY}px`);

    const applyTheme = () => {
      flushSync(() => updateThemeSnapshot(nextTheme));

      root.dataset.theme = nextTheme;
      root.style.colorScheme = nextTheme;
    };

    const transitionDocument = document as Document & {
      startViewTransition?: (
        update: () => void
      ) => unknown;
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      !reduceMotion &&
      typeof transitionDocument.startViewTransition === "function"
    ) {
      transitionDocument.startViewTransition(applyTheme);
    } else {
      applyTheme();
    }
  };

  return (
    <header className="site-header side-nav">
      <div className="header-inner side-nav__inner">
        <Link className="wordmark" href="/" aria-label="Bibek Kumar Sah, home">
          <span className="wordmark-mark" aria-hidden="true">b.</span>
        </Link>

        <nav className="side-nav__links" aria-label="Main navigation">
          {links.map(({ href, label, section, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={pathname === "/" && activeSection === section ? "active" : ""}
              aria-current={pathname === "/" && activeSection === section ? "location" : undefined}
              aria-label={label}
              title={label}
            >
              <Icon size={18} aria-hidden="true" />
            </Link>
          ))}
          <Link
            href="/#contact"
            className={pathname === "/" && activeSection === "contact" ? "active" : ""}
            aria-current={pathname === "/" && activeSection === "contact" ? "location" : undefined}
            aria-label="Contact"
            title="Contact"
          >
            <Send size={18} aria-hidden="true" />
          </Link>
        </nav>

        <button
          className={`theme-toggle${theme === "light" ? " is-light" : ""}`}
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          aria-pressed={theme === "light"}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
=======
=======
>>>>>>> 7fd6dc2b (This is my portfolio)
"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layers3, Moon, Route, Send, Sun, UserRound, Wrench } from "lucide-react";

const links = [
  {
    href: "/#about",
    label: "About",
    section: "about",
    icon: UserRound,
  },
  {
    href: "/#work",
    label: "Work",
    section: "work",
    icon: Layers3,
  },
  {
    href: "/#skills",
    label: "Toolkit",
    section: "skills",
    icon: Wrench,
  },
  {
    href: "/#journey",
    label: "Journey",
    section: "journey",
    icon: Route,
  },
];

type Theme = "dark" | "light";

export function Header() {
  const [activeSection, setActiveSection] = useState("about");
  const [theme, setTheme] = useState<Theme>("dark");

  const pathname = usePathname();

  // ---------------------------------------
  // THEME INITIALIZATION
  // ---------------------------------------

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(
        "portfolio-color-mode"
      );

      const initialTheme: Theme =
        savedTheme === "light" || savedTheme === "dark"
          ? savedTheme
          : "dark";

      setTheme(initialTheme);

      document.documentElement.dataset.theme = initialTheme;
      document.documentElement.style.colorScheme = initialTheme;
    } catch {
      document.documentElement.dataset.theme = "dark";
    }
  }, []);

  // ---------------------------------------
  // ACTIVE SECTION DETECTION
  // ---------------------------------------

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = ["about", "work", "skills", "journey", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    let animationFrame: number | null = null;
    const updateActiveSection = () => {
      const activationLine = window.innerHeight * 0.36;
      let nextSection = sections[0].id;

      for (const section of sections) {
        if (section.getBoundingClientRect().top > activationLine) break;
        nextSection = section.id;
      }

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        nextSection = sections[sections.length - 1].id;
      }

      setActiveSection((current) => current === nextSection ? current : nextSection);
    };
    const scheduleUpdate = () => {
      if (animationFrame !== null) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null;
        updateActiveSection();
      });
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, [pathname]);

  // ---------------------------------------
  // THEME TRANSITION
  // ---------------------------------------

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme: Theme =
      theme === "dark" ? "light" : "dark";

    const root = document.documentElement;
    const bounds = event.currentTarget.getBoundingClientRect();

    const originX =
      event.clientX || bounds.left + bounds.width / 2;

    const originY =
      event.clientY || bounds.top + bounds.height / 2;

    root.style.setProperty("--theme-x", `${originX}px`);
    root.style.setProperty("--theme-y", `${originY}px`);

    const applyTheme = () => {
      flushSync(() => setTheme(nextTheme));

      root.dataset.theme = nextTheme;
      root.style.colorScheme = nextTheme;
    };

    const transitionDocument = document as Document & {
      startViewTransition?: (
        update: () => void
      ) => unknown;
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      !reduceMotion &&
      typeof transitionDocument.startViewTransition === "function"
    ) {
      transitionDocument.startViewTransition(applyTheme);
    } else {
      applyTheme();
    }

    try {
      window.localStorage.setItem(
        "portfolio-color-mode",
        nextTheme
      );
    } catch {
      // Theme remains active for this session.
    }
  };

  return (
    <header className="site-header side-nav">
      <div className="header-inner side-nav__inner">
        <Link className="wordmark" href="/" aria-label="Bibek Kumar Sah, home">
          <span className="wordmark-mark" aria-hidden="true">b.</span>
        </Link>

        <nav className="side-nav__links" aria-label="Main navigation">
          {links.map(({ href, label, section, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={pathname === "/" && activeSection === section ? "active" : ""}
              aria-current={pathname === "/" && activeSection === section ? "location" : undefined}
              aria-label={label}
              title={label}
            >
              <Icon size={18} aria-hidden="true" />
            </Link>
          ))}
          <Link
            href="/#contact"
            className={pathname === "/" && activeSection === "contact" ? "active" : ""}
            aria-current={pathname === "/" && activeSection === "contact" ? "location" : undefined}
            aria-label="Contact"
            title="Contact"
          >
            <Send size={18} aria-hidden="true" />
          </Link>
        </nav>

        <button
          className={`theme-toggle${theme === "light" ? " is-light" : ""}`}
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          aria-pressed={theme === "light"}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
<<<<<<< HEAD
}
>>>>>>> 24b6454d (this is for testing portfolio)
=======
}
>>>>>>> 7fd6dc2b (This is my portfolio)
