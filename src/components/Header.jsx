"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  BookOpen,
  FileText,
  Home,
  Info,
  Menu,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

const PreferencesModal = dynamic(
  () => import("@/components/PreferencesModal"),
  { ssr: false }
);

const navLinks = [
  { name: "الرئيسية", href: "/", icon: Home },
  { name: "الملازم", href: "/materials", icon: BookOpen },
  { name: "المقالات", href: "/decs", icon: FileText },
  { name: "من نحن", href: "/decs/about-us", icon: Info },
];

export default function Header() {
  const pathname = usePathname();
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollState, setScrollState] = useState({
    visible: true,
    scrolled: false,
    path: pathname,
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(() => {
        const currentScrollY = Math.max(0, window.scrollY);
        const deltaY = currentScrollY - lastScrollY;

        setScrollState((prev) => {
          const samePath = prev.path === pathname;
          if (currentScrollY <= 20) {
            if (samePath && prev.visible && !prev.scrolled) return prev;
            return { visible: true, scrolled: false, path: pathname };
          }

          let nextVisible = samePath ? prev.visible : true;
          if (deltaY > 6 && currentScrollY > 80) {
            nextVisible = false;
          } else if (deltaY < -6) {
            nextVisible = true;
          }

          if (samePath && prev.visible === nextVisible && prev.scrolled) {
            return prev;
          }
          return { visible: nextVisible, scrolled: true, path: pathname };
        });

        lastScrollY = currentScrollY;
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const isCurrentPath = scrollState.path === pathname;
  const isScrolled = isCurrentPath ? scrollState.scrolled : false;
  const isVisible =
    isPreferencesOpen ||
    isMobileMenuOpen ||
    (isCurrentPath ? scrollState.visible : true);

  const activeHref =
    navLinks.find((link) => pathname === link.href)?.href ??
    navLinks.find(
      (link) => link.href !== "/" && pathname?.startsWith(link.href)
    )?.href ??
    "";

  return (
    <header
      dir="rtl"
      className={cn(
        "sticky top-0 z-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 transition-all duration-300 ease-in-out bg-background",
        isVisible ? "translate-y-0" : "-translate-y-full",
        isScrolled
          ? "border-b border-border/50 shadow-2xs"
          : "border-b border-transparent shadow-none"
      )}
    >
      <div className="relative h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo/text-logo-hub.svg"
            alt="Orbit Logo"
            width={120}
            height={36}
            loading="eager"
            className="h-8 w-auto object-contain lg:block hidden"
          />
          <Image
            src="/logo/logo-hub.svg"
            alt="Orbit Logo"
            width={120}
            height={36}
            loading="eager"
            className="h-8 w-auto object-contain lg:hidden block"
          />
        </Link>

        {/* Navigation Links - Medium & Large Screens */}
        <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-8 text-sm font-cairo">
          {navLinks.map((link) => {
            const isActive = link.href === activeHref;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "transition-colors font-medium hover:text-primary",
                  isActive ? "text-primary font-bold" : "text-foreground/80"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 md:gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="hidden md:inline-flex"
            onClick={() => setIsPreferencesOpen(true)}
            title="تحديد أو تغيير مستواك الدراسي"
            aria-label="تحديد أو تغيير مستواك الدراسي"
          >
            <SlidersHorizontal strokeWidth={2} />
          </Button>

          <Button className="hidden lg:flex" render={<Link href="/materials" />} size="sm">
            تصفح الملازم
          </Button>

          {/* Mobile Navigation Menu Trigger */}
          <Button
            type="button"
            variant="default"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="فتح قائمة التنقل"
            aria-expanded={isMobileMenuOpen}
          >
            <Menu strokeWidth={2} />
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <Dialog open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <DialogContent
          dir="rtl"
          className="md:hidden max-w-sm gap-4 p-6"
        >
          <DialogHeader>
            <DialogTitle className="text-lg">القائمة</DialogTitle>
          </DialogHeader>

          <nav aria-label="التنقل الرئيسي" className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = link.href === activeHref;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 min-h-12 px-4 py-3 rounded-2xl font-cairo text-base transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary font-bold"
                      : "text-foreground/80 font-medium hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className="size-5 shrink-0" strokeWidth={isActive ? 2.25 : 1.75} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          <Separator />

          <Button
            type="button"
            variant="outline"
            fullWidth
            icon={<SlidersHorizontal strokeWidth={2} />}
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsPreferencesOpen(true);
            }}
          >
            تغيير المستوى والتخصص والترم
          </Button>
        </DialogContent>
      </Dialog>

      {/* Quick Level & Semester Preferences Modal */}
      {isPreferencesOpen && (
        <PreferencesModal
          isOpen={isPreferencesOpen}
          onOpenChange={setIsPreferencesOpen}
          initialStep={2}
        />
      )}
    </header>
  );
}
