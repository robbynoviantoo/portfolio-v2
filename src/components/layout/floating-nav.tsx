"use client";

import {
  AnimatePresence,
  motion,
  type Variants,
} from "framer-motion";
import type Lenis from "lenis";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  LayoutDashboard,
  Mail,
  MessageCircle,
  PenLine,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { type MouseEvent, useEffect, useRef, useState } from "react";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { cn } from "@/lib/utils";

type LenisWindow = Window & {
  __portfolioLenis?: Lenis;
};

type NavItem = {
  key: string;
  href: string;
  label: string;
  hash?: string;
};

type MoreItem = NavItem & {
  description: string;
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { key: "home", href: "/", label: "Home" },
  { key: "blog", href: "/blog", label: "Blog" },
  { key: "projects", href: "/projects", label: "Projects" },
  { key: "work", href: "/#work", label: "Work", hash: "#work" },
  { key: "about", href: "/#about", label: "About", hash: "#about" },
];

const featureItems: MoreItem[] = [
  {
    key: "writing",
    href: "/blog",
    label: "Writing",
    description: "Notes and practical engineering essays",
    icon: PenLine,
  },
  {
    key: "systems",
    href: "/projects",
    label: "Systems",
    description: "A closer look at selected builds",
    icon: Sparkles,
  },
  {
    key: "contact",
    href: "/#contact",
    label: "Contact",
    description: "Start a focused collaboration",
    icon: Mail,
    hash: "#contact",
  },
];

const quickItems: MoreItem[] = [
  {
    key: "studio",
    href: "/studio",
    label: "Studio",
    description: "Manage posts and experience",
    icon: LayoutDashboard,
  },
  {
    key: "guest",
    href: "/#contact",
    label: "Guest Book",
    description: "Leave me a message",
    icon: MessageCircle,
    hash: "#contact",
  },
  {
    key: "stats",
    href: "/#blog",
    label: "Writing Stats",
    description: "Posts and reading notes",
    icon: BarChart3,
    hash: "#blog",
  },
];

const dropdownVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -10,
    scale: 0.98,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.18,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.98,
    filter: "blur(6px)",
    transition: {
      duration: 0.14,
      ease: "easeIn",
    },
  },
};

export function FloatingNav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [homeSection, setHomeSection] = useState("home");

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastY;

      setScrolled(currentY > 18);

      if (currentY < 80 || delta < -4) {
        setVisible(true);
      } else if (delta > 6) {
        setVisible(false);
        setMenuOpen(false);
      }

      if (pathname === "/") {
        setHomeSection(getCurrentHomeSection());
      }

      lastY = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (
        navRef.current &&
        event.target instanceof Node &&
        !navRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const activeKey = getActiveKey(pathname, homeSection, menuOpen);

  function handleItemClick(
    event: MouseEvent<HTMLAnchorElement>,
    item: NavItem,
  ) {
    setMenuOpen(false);
    setVisible(true);

    if (item.key === "home" && pathname === "/") {
      event.preventDefault();
      scrollToTop();
      setHomeSection("home");
      return;
    }

    if (!item.hash || pathname !== "/") {
      return;
    }

    event.preventDefault();
    scrollToHash(item.hash);
    setHomeSection(item.key);
  }

  function handleMoreItemClick(
    event: MouseEvent<HTMLAnchorElement>,
    item: MoreItem,
  ) {
    handleItemClick(event, item);
  }

  return (
    <header
      className={cn(
        "fixed left-1/2 top-4 z-50 w-[min(calc(100%-1rem),620px)] -translate-x-1/2 transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "-translate-y-16 opacity-0",
      )}
      ref={navRef}
    >
      <nav
        className={cn(
          "mx-auto flex min-h-12 items-center justify-between gap-2 rounded-lg border border-border/70 bg-card/94 px-2 shadow-soft backdrop-blur-xl",
          scrolled && "border-border bg-card/96",
        )}
        aria-label="Primary navigation"
      >
        <div className="flex min-w-0 items-center gap-1 overflow-x-auto pr-1">
          {navItems.map((item) => {
            const active = activeKey === item.key;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(event) => handleItemClick(event, item)}
                aria-label={item.label}
                title={item.label}
                className={cn(
                  "relative inline-flex h-8 shrink-0 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                  active && "text-primary",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="floating-nav-active"
                    className="absolute inset-0 rounded-md bg-primary/10"
                    transition={{ type: "spring", bounce: 0.18, duration: 0.42 }}
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>
        <div className="flex items-center gap-1 border-l border-border pl-2">
          <button
            type="button"
            className={cn(
              "relative inline-flex h-8 shrink-0 items-center gap-2 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
              menuOpen && "text-primary",
            )}
            aria-expanded={menuOpen}
            aria-controls="floating-nav-more"
            onClick={() => {
              setVisible(true);
              setMenuOpen((current) => !current);
            }}
          >
            {menuOpen ? (
              <motion.span
                layoutId="floating-nav-active"
                className="absolute inset-0 rounded-md bg-primary/10"
                transition={{ type: "spring", bounce: 0.18, duration: 0.42 }}
              />
            ) : null}
            <span className="relative z-10 hidden sm:inline">More</span>
            <ChevronDown
              className={cn(
                "relative z-10 h-4 w-4 transition-transform",
                menuOpen && "rotate-180",
              )}
              aria-hidden
            />
          </button>
          <ThemeToggle />
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="floating-nav-more"
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute left-1/2 top-[calc(100%+12px)] w-[min(calc(100vw-1rem),840px)] -translate-x-1/2 rounded-lg border border-border/70 bg-card/96 p-3 shadow-soft backdrop-blur-xl"
          >
            <div className="grid gap-3 lg:grid-cols-[1fr_240px]">
              <div className="grid gap-3 sm:grid-cols-3">
                {featureItems.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={(event) => handleMoreItemClick(event, item)}
                      className="nav-feature-card group relative min-h-40 overflow-hidden rounded-lg border border-border/70 bg-muted/40 p-4"
                    >
                      <div
                        className={cn(
                          "absolute inset-0 opacity-70 transition-transform duration-500 group-hover:scale-105",
                          index === 0 && "nav-card-writing",
                          index === 1 && "nav-card-systems",
                          index === 2 && "nav-card-contact",
                        )}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/35 to-transparent" />
                      <div className="relative flex h-full flex-col justify-end">
                        <Icon className="mb-3 h-5 w-5 text-primary" aria-hidden />
                        <p className="font-semibold text-foreground">{item.label}</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="grid gap-2">
                {quickItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      onClick={(event) => handleMoreItemClick(event, item)}
                      className="group flex items-center gap-3 rounded-lg border border-border/60 bg-background/58 p-3 transition-colors hover:border-primary/35"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors group-hover:text-primary">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-foreground">
                          {item.label}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function getCurrentHomeSection() {
  const sections = ["about", "work", "projects", "blog", "contact"];
  const viewportLine = window.scrollY + window.innerHeight * 0.32;
  let current = window.scrollY < 120 ? "home" : "home";

  for (const section of sections) {
    const element = document.getElementById(section);

    if (element && element.offsetTop <= viewportLine) {
      current = section;
    }
  }

  return current;
}

function getActiveKey(pathname: string, homeSection: string, menuOpen: boolean) {
  if (menuOpen) {
    return "more";
  }

  if (pathname.startsWith("/blog")) {
    return "blog";
  }

  if (pathname.startsWith("/projects")) {
    return "projects";
  }

  if (pathname.startsWith("/studio")) {
    return "studio";
  }

  return homeSection;
}

function scrollToHash(hash: string) {
  const target = document.querySelector(hash);

  if (!(target instanceof HTMLElement)) {
    return;
  }

  const lenis = (window as LenisWindow).__portfolioLenis;

  if (lenis) {
    lenis.scrollTo(target, {
      offset: -92,
      duration: 1,
    });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  window.history.pushState(null, "", hash);
}

function scrollToTop() {
  const lenis = (window as LenisWindow).__portfolioLenis;

  if (lenis) {
    lenis.scrollTo(0, {
      duration: 1,
    });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  window.history.pushState(null, "", "/");
}
