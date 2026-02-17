import { motion, useScroll, useTransform } from "motion/react";
import { Video, Play, Cpu, Key, UserCheck, PhoneCall } from "lucide-react";
import { useRef } from "react";
import { useSettings } from "../context/SettingsContext";

export const Features = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { parallaxEnabled, animationsEnabled, reducedMotion, animationSpeed } = useSettings();
  
  const speedMultiplier = animationSpeed === "slow" ? 1.5 : animationSpeed === "fast" ? 0.6 : 1;
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, parallaxEnabled ? -50 : 0]);
  const y2 = useTransform(scrollYProgress, [0, 1], [parallaxEnabled ? 50 : 0, parallaxEnabled ? -50 : 0]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, parallaxEnabled ? -100 : 0]);

  const features = [
    {
      icon: <Video className="w-6 h-6" />,
      title: "Vue en temps réel",
      description: "Surveillance active avec latence zéro pour une maîtrise totale de l'instant.",
    },
    {
      icon: <Play className="w-6 h-6" />,
      title: "Lecture",
      description: "Revisionnez chaque seconde, analysez chaque mouvement enregistré.",
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "Centre intelligent",
      description: "Analyse comportementale pilotée par IA pour anticiper les menaces.",
    },
    {
      icon: <Key className="w-6 h-6" />,
      title: "Control d'accès",
      description: "Gérez les permissions et verrouillez les accès à distance instantanément.",
    },
    {
      icon: <UserCheck className="w-6 h-6" />,
      title: "Présence",
      description: "Détection humaine avancée filtrant les fausses alertes.",
    },
    {
      icon: <PhoneCall className="w-6 h-6" />,
      title: "Interphone vidéo",
      description: "Communication bidirectionnelle sécurisée avec vos points d'entrée.",
    },
  ];

  return (
    <motion.section 
      ref={containerRef} 
      className="py-24 bg-transparent text-white overflow-hidden relative"
      style={{ position: "relative" }}
    >
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={animationsEnabled ? { opacity: 0, y: 20 } : false}
          whileInView={animationsEnabled ? { opacity: 1, y: 0 } : {}}
          viewport={{ once: true }}
          transition={reducedMotion ? { duration: 0.3 } : { duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-light mb-6 tracking-tight">
            Arsenal Technologique
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg font-light">
            Une suite d'outils offensifs et défensifs pour une suprématie totale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            // Create a staggered parallax effect based on column
            const y = index % 3 === 0 ? y1 : index % 3 === 1 ? y2 : y3;
            
            return (
              <motion.div
                key={index}
                style={parallaxEnabled ? { y } : {}}
                initial={animationsEnabled ? { opacity: 0, scale: 0.9, y: 30 } : false}
                whileInView={animationsEnabled ? { opacity: 1, scale: 1, y: 0 } : {}}
                viewport={{ once: true, margin: "-100px" }}
                transition={reducedMotion ? { duration: 0.2 } : { 
                  duration: 0.6 * speedMultiplier, 
                  delay: animationsEnabled ? (index * 0.1 * speedMultiplier) : 0,
                  type: "spring",
                  stiffness: 100,
                  damping: 15
                }}
                whileHover={animationsEnabled ? {
                  scale: 1.03,
                  y: -8,
                  transition: { duration: 0.3 }
                } : {}}
                className="p-8 border border-white/10 hover:border-white/30 transition-all duration-300 bg-black/40 backdrop-blur-md group hover:bg-white/5 relative overflow-hidden"
              >
                 <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
                 <div className="relative z-10">
                    <div className={`mb-6 text-white/70 group-hover:text-white transition-colors duration-300 ${!reducedMotion ? 'animate-pulse' : ''}`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-medium mb-3 tracking-wide">{feature.title}</h3>
                    <p className="text-neutral-400 font-light leading-relaxed">
                      {feature.description}
                    </p>
                 </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};