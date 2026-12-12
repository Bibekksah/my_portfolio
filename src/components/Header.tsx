"use client";

import { useEffect, useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Layers3, Moon, Route, Send, Sun, UserRound } from "lucide-react";

const links = [
  { href: "/about", label: "About", icon: UserRound },
  { href: "/projects", label: "Projects", icon: Layers3 },
  { href: "/experience", label: "Experience", icon: Route },
  { href: "/blog", label: "Research journal", icon: BookOpen },
  { href: "/contact", label: "Contact", icon: Send },
] as const;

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
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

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
        <Link className="wordmark" href="/" aria-label="b. Bibek Kumar Sah, home">
          <span className="wordmark-mark" aria-hidden="true">b.</span>
        </Link>

        <nav className="side-nav__links" aria-label="Main navigation">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              prefetch={false}
              className={pathname === href || pathname.startsWith(`${href}/`) ? "active" : undefined}
              aria-current={pathname === href ? "page" : undefined}
              aria-label={label}
              title={label}
            >
              <Icon size={18} aria-hidden="true" />
            </Link>
          ))}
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