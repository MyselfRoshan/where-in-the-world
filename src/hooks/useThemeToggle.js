import { flushSync } from "react-dom";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "theme";

/** Saved theme → system preference (first visit) */
function getInitialTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Only touches the DOM — used on mount, where we must NOT write to storage */
function setThemeClass(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

function applyTheme(theme) {
  setThemeClass(theme);
  localStorage.setItem(STORAGE_KEY, theme);
}

export function useThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  // Re-apply the saved theme on reload. Redundant if you also have the
  // inline <script> in index.html — but harmless, and makes the hook
  // work standalone. (Class only — no persisting, so "follow system"
  // stays unpinned on first visit.)
  useEffect(() => {
    setThemeClass(theme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleTheme = useCallback(
    (e) => {
      const next = theme === "dark" ? "light" : "dark";

      // No View Transitions support, or reduced-motion: plain instant toggle
      if (
        typeof document.startViewTransition !== "function" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        applyTheme(next);
        setTheme(next);
        return;
      }

      // Circle origin: click position, or button center for keyboard activation
      const rect = e.currentTarget.getBoundingClientRect();
      const fromKeyboard = e.detail === 0;
      const x = fromKeyboard ? rect.left + rect.width / 2 : e.clientX;
      const y = fromKeyboard ? rect.top + rect.height / 2 : e.clientY;

      // Radius needed to cover the farthest viewport corner
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const transition = document.startViewTransition(() => {
        // flushSync: React batches updates, but the transition snapshots
        // the DOM synchronously — without this it captures the OLD state
        flushSync(() => {
          applyTheme(next);
          setTheme(next);
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
              filter: ["blur(12px)", "blur(0px)"], // remove for circle-only
            },
            {
              duration: 500,
              easing: "ease-in-out",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {});
    },
    [theme],
  );

  return { theme, toggleTheme };
}
