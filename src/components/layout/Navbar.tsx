"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { sections } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";

export function Navbar() {
  const t = useTranslations();
  const active = useActiveSection(sections);
  const locale = useLocale();
  // On any page other than home (e.g. 404), section links lead back to the home page.
  const base = usePathname() === `/${locale}` ? "" : `/${locale}`;
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/95 backdrop-blur-sm">
      <div className="container-page flex h-18 items-center justify-between gap-3">
        <a href={`${base}#home`} className="font-display text-lg whitespace-nowrap text-ink sm:text-xl" onClick={() => setOpen(false)}>
          {t("person.name")}
        </a>

        <nav aria-label={t("controls.mainNavigation")} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {sections.map((id) => (
              <li key={id}>
                <a
                  href={`${base}#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className={cn(
                    "relative block px-3 py-2 text-sm font-medium transition-colors",
                    "after:absolute after:inset-x-3 after:bottom-0.5 after:h-px after:bg-gold after:transition-transform",
                    active === id ? "text-ink after:scale-x-100" : "text-muted after:scale-x-0 hover:text-ink hover:after:scale-x-100",
                  )}
                >
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            className="control w-10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t(open ? "controls.closeMenu" : "controls.openMenu")}
            data-testid="menu-button"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            aria-label={t("controls.mainNavigation")}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-surface shadow-card lg:hidden"
          >
            <ul className="container-page py-3">
              {sections.map((id) => (
                <li key={id} className="border-b border-line last:border-0">
                  <a
                    href={`${base}#${id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === id ? "location" : undefined}
                    className={cn("block border-s-2 py-3.5 ps-4 font-medium", active === id ? "border-gold text-ink" : "border-transparent text-muted")}
                  >
                    {t(`nav.${id}`)}
                  </a>
                </li>
              ))}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
