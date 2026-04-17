import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import { Mail, MapPin, Menu, Phone, UtensilsCrossed, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home", hash: "" },
  { href: "/#menu", label: "Menu", hash: "menu" },
  { href: "/#events", label: "Events", hash: "events" },
  { href: "/#order", label: "Bulk Order", hash: "order" },
  { href: "/#contact", label: "Contact", hash: "contact" },
];

function scrollToSection(hash: string) {
  if (!hash) return;
  const el = document.getElementById(hash);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional route-change trigger
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Fixed Header */}
      <header
        data-ocid="header"
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-smooth bg-primary",
          scrolled ? "shadow-warm-md" : "",
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              data-ocid="nav.logo.link"
              className="flex items-center gap-2 group"
            >
              <div className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center group-hover:bg-primary-foreground/30 transition-fast">
                <UtensilsCrossed className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="leading-tight">
                <span className="font-display font-bold text-primary-foreground text-base block leading-none">
                  Mom's Tasty Khana
                </span>
                <span className="text-primary-foreground/70 text-[10px] font-body tracking-wide">
                  Jaipur's Favourite Kitchen
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  {link.hash ? (
                    <button
                      type="button"
                      data-ocid={`nav.${link.hash}.link`}
                      onClick={() => scrollToSection(link.hash)}
                      className="px-3 py-2 text-sm font-display font-medium text-primary-foreground/80 hover:text-primary-foreground transition-fast rounded-md hover:bg-primary-foreground/10"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      to={link.href}
                      data-ocid="nav.home.link"
                      className="px-3 py-2 text-sm font-display font-medium text-primary-foreground/80 hover:text-primary-foreground transition-fast rounded-md hover:bg-primary-foreground/10"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
              {!isAdminPage && (
                <li>
                  <Link to="/admin" data-ocid="nav.admin.link">
                    <Button
                      type="button"
                      size="sm"
                      className="ml-2 bg-primary-foreground/15 hover:bg-primary-foreground/25 text-primary-foreground border border-primary-foreground/30 font-display transition-fast"
                      variant="ghost"
                    >
                      Admin
                    </Button>
                  </Link>
                </li>
              )}
            </ul>

            {/* Mobile hamburger */}
            <button
              type="button"
              data-ocid="nav.mobile_menu.toggle"
              className="md:hidden p-2 rounded-md text-primary-foreground hover:bg-primary-foreground/10 transition-fast"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            data-ocid="nav.mobile_menu"
            className="md:hidden bg-primary border-t border-primary-foreground/10 shadow-warm-md animate-slide-up"
          >
            <ul className="px-4 py-3 flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  {link.hash ? (
                    <button
                      type="button"
                      data-ocid={`nav.mobile.${link.hash}.link`}
                      onClick={() => {
                        scrollToSection(link.hash);
                        setMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2.5 text-sm font-display font-medium text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-fast"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      to={link.href}
                      data-ocid="nav.mobile.home.link"
                      className="block px-3 py-2.5 text-sm font-display font-medium text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-fast"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <Link to="/admin" data-ocid="nav.mobile.admin.link">
                  <button
                    type="button"
                    className="w-full text-left px-3 py-2.5 text-sm font-display font-medium text-primary-foreground/60 hover:text-primary-foreground hover:bg-primary-foreground/10 rounded-md transition-fast"
                  >
                    Admin Panel
                  </button>
                </Link>
              </li>
            </ul>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 pt-16">{children}</main>

      {/* Footer */}
      <footer data-ocid="footer" className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <UtensilsCrossed className="w-5 h-5 text-primary" />
                <span className="font-display font-bold text-foreground text-lg">
                  Mom's Tasty Khana
                </span>
              </div>
              <p className="text-muted-foreground text-sm font-body leading-relaxed">
                Authentic homemade food for bulk orders, events, picnics, and
                community distribution in Jaipur, Rajasthan.
              </p>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-display font-semibold text-foreground mb-3">
                Contact Us
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>8890385104, 6377833971</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                  <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>nehachhipa5104@gmail.com</span>
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground font-body">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Jaipur, Rajasthan</span>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display font-semibold text-foreground mb-3">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {[
                  { label: "Menu", id: "menu" },
                  { label: "Events", id: "events" },
                  { label: "Bulk Order", id: "order" },
                  { label: "Contact", id: "contact" },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="text-sm text-muted-foreground hover:text-primary transition-fast font-body"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground font-body">
              &copy; {new Date().getFullYear()} Mom's Tasty Khana. Serving
              Jaipur with love. Bulk Orders Only.
            </p>
            <p className="text-xs text-muted-foreground font-body">
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.hostname : "",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
