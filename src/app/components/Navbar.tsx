import { motion } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { Menu, X, Settings } from "lucide-react";
import { DownloadModal } from "./DownloadModal";
import { SettingsModal } from "./SettingsModal";
import { SecurityModal } from "./SecurityModal";
import { SupportModal } from "./SupportModal";
import { useNavigate } from "react-router";
import { useAnalytics } from "../context/AnalyticsContext";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const navigate = useNavigate();
  const { trackSecurityClick } = useAnalytics();
  const clickCount = useRef(0);
  const clickTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = () => {
    clickCount.current += 1;

    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
    }

    if (clickCount.current === 3) {
      navigate("/admin");
      clickCount.current = 0;
    } else {
      clickTimer.current = setTimeout(() => {
        clickCount.current = 0;
      }, 500);
    }
  };

  const handleSecurityClick = () => {
    trackSecurityClick();
    setIsSecurityOpen(true);
  };

  return (
    <>
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-8"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <button onClick={handleLogoClick} className="text-2xl font-light tracking-tighter text-white">
          SmartPSS <span className="font-bold">Lite</span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <a
            href="#"
            className="text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-300"
          >
            Fonctionnalités
          </a>
          <button
            onClick={handleSecurityClick}
            className="text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-300"
          >
            Sécurité
          </button>
          <button
            onClick={() => setIsSupportOpen(true)}
            className="text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-300"
          >
            Support
          </button>
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 text-neutral-400 hover:text-white transition-colors duration-300"
            title="Paramètres"
          >
            <Settings className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2 border border-white/20 text-white text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all"
          >
            Obtenir l'app
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-black border-t border-neutral-900 absolute top-full left-0 right-0"
        >
          <div className="flex flex-col p-6 gap-6">
            <a
              href="#"
              className="text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              Fonctionnalités
            </a>
            <button
              onClick={() => {
                setIsOpen(false);
                handleSecurityClick();
              }}
              className="text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-300 text-left"
            >
              Sécurité
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                setIsSupportOpen(true);
              }}
              className="text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-300 text-left"
            >
              Support
            </button>
             <button 
               onClick={() => {
                 setIsOpen(false);
                 setIsSettingsOpen(true);
               }}
               className="flex items-center gap-2 text-sm uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-300"
             >
               <Settings className="w-4 h-4" />
               Paramètres
             </button>
             <button 
               onClick={() => {
                 setIsOpen(false);
                 setIsModalOpen(true);
               }}
               className="px-5 py-3 bg-white text-black text-xs uppercase tracking-widest w-full"
             >
              Obtenir l'app
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
    <DownloadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
    <SecurityModal isOpen={isSecurityOpen} onClose={() => setIsSecurityOpen(false)} />
    <SupportModal isOpen={isSupportOpen} onClose={() => setIsSupportOpen(false)} />
    </>
  );
};