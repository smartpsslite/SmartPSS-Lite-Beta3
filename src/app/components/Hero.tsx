import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";
import { DownloadModal } from "./DownloadModal";
import { useSettings } from "../context/SettingsContext";

export const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { animationsEnabled, animationSpeed } = useSettings();

  const speedMultiplier = animationSpeed === "slow" ? 1.5 : animationSpeed === "fast" ? 0.6 : 1;

  return (
    <>
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Image with Overlay */}
      <motion.div 
        initial={animationsEnabled ? { scale: 1.1, opacity: 0 } : { scale: 1, opacity: 1 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5 * speedMultiplier, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1740525967545-d71177282769?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRhcmslMjB0ZWNobm9sb2d5JTIwbHV4dXJ5fGVufDF8fHx8MTc3MTA4NzE2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Abstract Background"
          className="w-full h-full object-cover opacity-20"
        />
        {/* VirusBackground removed from here as it is now global in App.tsx */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={animationsEnabled ? { opacity: 0, y: 50 } : { opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 1.2 * speedMultiplier, 
            ease: [0.16, 1, 0.3, 1],
            delay: animationsEnabled ? 0.2 * speedMultiplier : 0
          }}
        >
          <motion.span 
            initial={animationsEnabled ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.8 * speedMultiplier, 
              delay: animationsEnabled ? 0.4 * speedMultiplier : 0,
              type: "spring",
              stiffness: 200
            }}
            className="inline-block py-1 px-3 border border-white/20 rounded-full text-xs tracking-[0.2em] uppercase text-neutral-300 mb-6 backdrop-blur-md"
          >
            L'avenir du détournement
          </motion.span>
          <motion.h1 
            initial={animationsEnabled ? { opacity: 0, y: 30 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1 * speedMultiplier, 
              delay: animationsEnabled ? 0.6 * speedMultiplier : 0,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="text-5xl md:text-7xl lg:text-8xl font-thin tracking-tighter mb-8 leading-tight"
          >
            SmartPSS <span className="font-bold text-white">Lite</span>
          </motion.h1>
          <motion.p 
            initial={animationsEnabled ? { opacity: 0 } : { opacity: 1 }}
            animate={{ opacity: 1 }}
            transition={{ 
              duration: 0.8 * speedMultiplier, 
              delay: animationsEnabled ? 0.9 * speedMultiplier : 0
            }}
            className="text-lg md:text-xl text-neutral-300 max-w-3xl mx-auto font-light leading-relaxed mb-10"
          >
            Redéfinissez le domaine du détournement en contrôlant à votre guise caméras privées et publiques et autres appareils de sécurité personnels ou non.
          </motion.p>
          
          <motion.div 
            initial={animationsEnabled ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.8 * speedMultiplier, 
              delay: animationsEnabled ? 1.1 * speedMultiplier : 0
            }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <motion.button 
              onClick={() => setIsModalOpen(true)}
              whileHover={animationsEnabled ? { 
                scale: 1.05,
                transition: { duration: 0.2 }
              } : {}}
              whileTap={animationsEnabled ? { scale: 0.95 } : {}}
              className="group relative px-8 py-4 bg-white text-black font-medium text-sm tracking-widest uppercase overflow-hidden transition-all hover:bg-neutral-200"
            >
              <span className="relative z-10 flex items-center gap-2">
                Obtenir l'app <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </motion.button>
            <motion.button 
              whileHover={animationsEnabled ? { 
                scale: 1.05,
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                transition: { duration: 0.2 }
              } : {}}
              whileTap={animationsEnabled ? { scale: 0.95 } : {}}
              className="px-8 py-4 border border-white/30 text-white font-medium text-sm tracking-widest uppercase hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              En savoir plus
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={animationsEnabled ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
        animate={animationsEnabled ? { 
          opacity: [0, 1, 1], 
          y: [20, 0, 0]
        } : { opacity: 1, y: 0 }}
        transition={{ 
          duration: 1 * speedMultiplier, 
          delay: animationsEnabled ? 1.8 * speedMultiplier : 0,
          times: [0, 0.5, 1]
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-500 text-xs tracking-widest uppercase"
      >
        <motion.span
          animate={animationsEnabled ? {
            y: [0, 5, 0]
          } : {}}
          transition={{
            duration: 2 * speedMultiplier,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          Scroll
        </motion.span>
        <motion.div 
          className="w-[1px] h-12 bg-gradient-to-b from-neutral-500 to-transparent"
          animate={animationsEnabled ? {
            scaleY: [0, 1, 1],
            opacity: [0, 1, 0.5]
          } : {}}
          transition={{
            duration: 2 * speedMultiplier,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>
    </section>
    <DownloadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
