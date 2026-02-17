import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { Footer } from "../components/Footer";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { VirusBackground } from "../components/VirusBackground";
import { DownloadModal } from "../components/DownloadModal";
import { useSettings } from "../context/SettingsContext";
import { useState } from "react";
import { motion } from "motion/react";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { grainEffect, animationsEnabled, animationSpeed } = useSettings();
  
  const speedMultiplier = animationSpeed === "slow" ? 1.5 : animationSpeed === "fast" ? 0.6 : 1;

  return (
    <main className="bg-black min-h-screen text-white selection:bg-white selection:text-black font-['Manrope'] antialiased relative theme-transition">
      {grainEffect && (
        <div className="fixed inset-0 z-[1] pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuNSIvPjwvc3ZnPg==')]" />
      )}
      <VirusBackground />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Features />
        
        {/* Call to Action Section */}
        <section className="py-32 bg-transparent relative overflow-hidden">
          <motion.div 
            initial={animationsEnabled ? { opacity: 0, scale: 1.1 } : { opacity: 1, scale: 1 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 * speedMultiplier }}
            className="absolute inset-0 z-0 opacity-20"
          >
           <ImageWithFallback
            src="https://images.unsplash.com/photo-1761933401865-60162fc4b828?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtaW5pbWFsaXN0JTIwYXJjaGl0ZWN0dXJlJTIwbmlnaHR8ZW58MXx8fHwxNzcxMDg3MTY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Architecture Background"
            className="w-full h-full object-cover grayscale"
          />
        </motion.div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h2 
            initial={animationsEnabled ? { opacity: 0, y: 30 } : { opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 * speedMultiplier, delay: animationsEnabled ? 0.2 * speedMultiplier : 0 }}
            className="text-4xl md:text-6xl font-light mb-8"
          >
            Prêt à changer de caméra ?
          </motion.h2>
          <motion.p 
            initial={animationsEnabled ? { opacity: 0 } : { opacity: 1 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 * speedMultiplier, delay: animationsEnabled ? 0.4 * speedMultiplier : 0 }}
            className="text-neutral-400 max-w-xl mx-auto mb-10 text-lg font-light"
          >
            Rejoignez l'élite du détournement intelligent dès aujourd'hui.
          </motion.p>
          <motion.button 
            initial={animationsEnabled ? { opacity: 0, scale: 0.9 } : { opacity: 1, scale: 1 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.6 * speedMultiplier, 
              delay: animationsEnabled ? 0.6 * speedMultiplier : 0,
              type: "spring",
              stiffness: 200
            }}
            whileHover={animationsEnabled ? { 
              scale: 1.05,
              boxShadow: "0 10px 40px rgba(255,255,255,0.1)",
              transition: { duration: 0.2 }
            } : {}}
            whileTap={animationsEnabled ? { scale: 0.95 } : {}}
            onClick={() => setIsModalOpen(true)}
            className="px-10 py-5 bg-white text-black text-sm uppercase tracking-[0.2em] hover:bg-neutral-200 transition-colors font-medium"
          >
            Obtenir l'app
          </motion.button>
        </div>
      </section>

      <Footer />
    </div>
    <DownloadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
};

export default Home;
