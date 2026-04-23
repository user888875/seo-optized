import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const scrollToSection = (id: string) => {
    if (location.pathname !== "/") {
      navigate("/#" + id);
      // Wait for navigation, then scroll
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const navBg = scrolled
    ? "bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/5"
    : "bg-transparent";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => navigate("/")}>
            <Logo />
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection("calculator")}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Calculator
            </button>
            <button
              onClick={() => scrollToSection("packages")}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Packages
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("trust")}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Trust
            </button>
            <button
              onClick={() => navigate("/blog")}
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Blog
            </button>
            <button
              onClick={() => {
                const el = document.getElementById("packages");
                if (el) el.scrollIntoView({ behavior: "smooth" });
                else navigate("/");
              }}
              className="px-5 py-2.5 rounded-xl bg-green-500 hover:bg-green-400 text-[#0A0A0A] text-sm font-semibold transition-colors"
            >
              Start Campaign
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-white"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0A0A0A]/95 backdrop-blur-xl border-t border-white/5">
          <div className="px-4 py-6 space-y-4">
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="block w-full text-left text-sm text-gray-400 hover:text-white transition-colors py-2"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection("calculator")}
              className="block w-full text-left text-sm text-gray-400 hover:text-white transition-colors py-2"
            >
              Calculator
            </button>
            <button
              onClick={() => scrollToSection("packages")}
              className="block w-full text-left text-sm text-gray-400 hover:text-white transition-colors py-2"
            >
              Packages
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="block w-full text-left text-sm text-gray-400 hover:text-white transition-colors py-2"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("trust")}
              className="block w-full text-left text-sm text-gray-400 hover:text-white transition-colors py-2"
            >
              Trust
            </button>
            <button
              onClick={() => { navigate("/blog"); setIsOpen(false); }}
              className="block w-full text-left text-sm text-gray-400 hover:text-white transition-colors py-2"
            >
              Blog
            </button>
            <div className="pt-2">
              <button
                onClick={() => {
                  if (location.pathname !== "/") {
                    navigate("/");
                  } else {
                    const el = document.getElementById("packages");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }
                  setIsOpen(false);
                }}
                className="w-full px-5 py-3 rounded-xl bg-green-500 text-[#0A0A0A] text-sm font-semibold"
              >
                Start Campaign
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
