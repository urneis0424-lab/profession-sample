import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "KANAZAWAについて", href: "/about" },
  { label: "サービスについて", href: "/service" },
  { label: "料金表", href: "/price" },
  { label: "お知らせ", href: "/news" },
  { label: "お問合せ", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex flex-col leading-none group">
              <span
                className={`font-serif text-2xl font-light tracking-[0.2em] transition-colors ${
                  scrolled || location.pathname !== "/" ? "text-gray-900" : "text-white"
                }`}
              >
                KANAZAWA
              </span>
              <span
                className={`text-[10px] tracking-[0.15em] mt-0.5 transition-colors ${
                  scrolled || location.pathname !== "/" ? "text-gray-500" : "text-white/70"
                }`}
              >
                金沢税理士事務所
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-xs tracking-[0.12em] transition-colors hover:opacity-60 ${
                    scrolled || location.pathname !== "/"
                      ? "text-gray-700"
                      : "text-white"
                  } ${location.pathname === item.href ? "border-b border-current pb-0.5" : ""}`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className={`ml-4 text-xs tracking-[0.15em] px-6 py-2.5 border transition-all hover:opacity-80 ${
                  scrolled || location.pathname !== "/"
                    ? "border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white"
                    : "border-white text-white hover:bg-white hover:text-gray-900"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Hamburger */}
            <button
              className="lg:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="メニュー"
            >
              <span
                className={`block w-6 h-px transition-all duration-300 ${
                  scrolled || location.pathname !== "/" ? "bg-gray-800" : "bg-white"
                } ${menuOpen ? "rotate-45 translate-y-2.5" : ""}`}
              />
              <span
                className={`block w-6 h-px transition-all duration-300 ${
                  scrolled || location.pathname !== "/" ? "bg-gray-800" : "bg-white"
                } ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block w-6 h-px transition-all duration-300 ${
                  scrolled || location.pathname !== "/" ? "bg-gray-800" : "bg-white"
                } ${menuOpen ? "-rotate-45 -translate-y-2.5" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-white transition-transform duration-500 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full pt-24 pb-12 px-8">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="py-4 border-b border-gray-100 text-sm tracking-[0.12em] text-gray-700 hover:text-gray-400 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto">
            <Link
              to="/contact"
              className="block text-center text-xs tracking-[0.2em] py-4 border border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
