import { motion, AnimatePresence } from "motion/react";
import { X, Moon, Sun, Zap, Sparkles, Layers, Gauge, Eye, Type, Contrast, Droplets, Circle, BatteryLow } from "lucide-react";
import { useSettings, Theme, ParticleQuality, TextSize, AnimationSpeed } from "../context/SettingsContext";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal = ({ isOpen, onClose }: SettingsModalProps) => {
  const {
    theme,
    setTheme,
    animationsEnabled,
    setAnimationsEnabled,
    particleQuality,
    setParticleQuality,
    parallaxEnabled,
    setParallaxEnabled,
    performanceMode,
    setPerformanceMode,
    reducedMotion,
    setReducedMotion,
    textSize,
    setTextSize,
    highContrast,
    setHighContrast,
    grainEffect,
    setGrainEffect,
    animationSpeed,
    setAnimationSpeed,
    particleOpacity,
    setParticleOpacity,
    energySaveMode,
    setEnergySaveMode,
  } = useSettings();

  const themes: { id: Theme; name: string; icon: React.ReactNode }[] = [
    { id: "dark", name: "Sombre", icon: <Moon className="w-5 h-5" /> },
    { id: "light", name: "Clair", icon: <Sun className="w-5 h-5" /> },
    { id: "cyberpunk", name: "Cyberpunk", icon: <Zap className="w-5 h-5" /> },
  ];

  const particleOptions: { id: ParticleQuality; name: string }[] = [
    { id: "high", name: "Haute" },
    { id: "medium", name: "Moyenne" },
    { id: "low", name: "Basse" },
    { id: "off", name: "Désactivé" },
  ];

  const textSizes: { id: TextSize; name: string }[] = [
    { id: "small", name: "Petit" },
    { id: "medium", name: "Moyen" },
    { id: "large", name: "Grand" },
  ];

  const animationSpeeds: { id: AnimationSpeed; name: string }[] = [
    { id: "slow", name: "Lent" },
    { id: "normal", name: "Normal" },
    { id: "fast", name: "Rapide" },
  ];

  const ToggleSwitch = ({ enabled, onChange }: { enabled: boolean; onChange: (val: boolean) => void }) => (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
        enabled ? "bg-white" : "bg-neutral-800 border border-white/10"
      }`}
    >
      <motion.div
        className={`absolute top-0.5 w-5 h-5 rounded-full ${enabled ? "bg-black" : "bg-white/50"}`}
        animate={{ left: enabled ? "26px" : "2px" }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
      />
    </button>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-black border border-white/20 p-10 rounded-none max-w-3xl w-full relative shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />

            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-neutral-500 hover:text-white transition-colors duration-300 z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative z-10"
            >
              <h3 className="text-4xl font-light mb-3 tracking-tight">Paramètres</h3>
              <p className="text-neutral-500 mb-10 font-light text-sm uppercase tracking-widest">
                Personnalisez votre expérience
              </p>

              <div className="space-y-8">
                {/* Theme Selection */}
                <div>
                  <label className="block text-sm uppercase tracking-widest text-neutral-400 mb-4">
                    Thème
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {themes.map((themeOption, index) => (
                      <motion.button
                        key={themeOption.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + index * 0.05 }}
                        onClick={() => setTheme(themeOption.id)}
                        className={`p-4 border transition-all duration-300 flex flex-col items-center gap-2 ${
                          theme === themeOption.id
                            ? "border-white bg-white/10"
                            : "border-white/10 bg-transparent hover:bg-white/5 hover:border-white/20"
                        }`}
                      >
                        <div className="text-white/70">{themeOption.icon}</div>
                        <span className="text-xs uppercase tracking-widest">{themeOption.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Text Size */}
                <div>
                  <label className="block text-sm uppercase tracking-widest text-neutral-400 mb-4 flex items-center gap-2">
                    <Type className="w-4 h-4" />
                    Taille du texte
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {textSizes.map((size) => (
                      <button
                        key={size.id}
                        onClick={() => setTextSize(size.id)}
                        className={`py-3 px-2 border text-xs uppercase tracking-wider transition-all duration-300 ${
                          textSize === size.id
                            ? "border-white bg-white/10 text-white"
                            : "border-white/10 bg-transparent hover:bg-white/5 text-neutral-400"
                        }`}
                      >
                        {size.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Particle Quality */}
                <div>
                  <label className="block text-sm uppercase tracking-widest text-neutral-400 mb-4 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Qualité des particules
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {particleOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setParticleQuality(option.id)}
                        className={`py-3 px-2 border text-xs uppercase tracking-wider transition-all duration-300 ${
                          particleQuality === option.id
                            ? "border-white bg-white/10 text-white"
                            : "border-white/10 bg-transparent hover:bg-white/5 text-neutral-400"
                        }`}
                      >
                        {option.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Animation Speed */}
                <div>
                  <label className="block text-sm uppercase tracking-widest text-neutral-400 mb-4 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Vitesse des animations
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {animationSpeeds.map((speed) => (
                      <button
                        key={speed.id}
                        onClick={() => setAnimationSpeed(speed.id)}
                        className={`py-3 px-2 border text-xs uppercase tracking-wider transition-all duration-300 ${
                          animationSpeed === speed.id
                            ? "border-white bg-white/10 text-white"
                            : "border-white/10 bg-transparent hover:bg-white/5 text-neutral-400"
                        }`}
                      >
                        {speed.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Particle Opacity Slider */}
                <div>
                  <label className="block text-sm uppercase tracking-widest text-neutral-400 mb-4 flex items-center gap-2 justify-between">
                    <span className="flex items-center gap-2">
                      <Circle className="w-4 h-4" />
                      Opacité des particules
                    </span>
                    <span className="text-white">{Math.round(particleOpacity * 100)}%</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={particleOpacity}
                    onChange={(e) => setParticleOpacity(parseFloat(e.target.value))}
                    className="w-full h-1 bg-white/10 appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:cursor-pointer"
                  />
                </div>

                {/* Toggle Options */}
                <div className="space-y-5 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Layers className="w-4 h-4 text-neutral-400" />
                      <div>
                        <div className="text-sm font-light">Effets de parallaxe</div>
                        <div className="text-xs text-neutral-500">Défilement en profondeur</div>
                      </div>
                    </div>
                    <ToggleSwitch enabled={parallaxEnabled} onChange={setParallaxEnabled} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-4 h-4 text-neutral-400" />
                      <div>
                        <div className="text-sm font-light">Animations globales</div>
                        <div className="text-xs text-neutral-500">Transitions et mouvements</div>
                      </div>
                    </div>
                    <ToggleSwitch enabled={animationsEnabled} onChange={setAnimationsEnabled} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Eye className="w-4 h-4 text-neutral-400" />
                      <div>
                        <div className="text-sm font-light">Mouvement réduit</div>
                        <div className="text-xs text-neutral-500">Pour l'accessibilité</div>
                      </div>
                    </div>
                    <ToggleSwitch enabled={reducedMotion} onChange={setReducedMotion} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Contrast className="w-4 h-4 text-neutral-400" />
                      <div>
                        <div className="text-sm font-light">Contraste élevé</div>
                        <div className="text-xs text-neutral-500">Meilleure lisibilité</div>
                      </div>
                    </div>
                    <ToggleSwitch enabled={highContrast} onChange={setHighContrast} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Droplets className="w-4 h-4 text-neutral-400" />
                      <div>
                        <div className="text-sm font-light">Effet de grain</div>
                        <div className="text-xs text-neutral-500">Texture analogique</div>
                      </div>
                    </div>
                    <ToggleSwitch enabled={grainEffect} onChange={setGrainEffect} />
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <div className="flex items-center gap-3">
                      <BatteryLow className="w-4 h-4 text-neutral-400" />
                      <div>
                        <div className="text-sm font-light">Économie d'énergie</div>
                        <div className="text-xs text-neutral-500">Réduit la consommation</div>
                      </div>
                    </div>
                    <ToggleSwitch enabled={energySaveMode} onChange={setEnergySaveMode} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Gauge className="w-4 h-4 text-neutral-400" />
                      <div>
                        <div className="text-sm font-light">Mode performance</div>
                        <div className="text-xs text-neutral-500">Désactive tous les effets</div>
                      </div>
                    </div>
                    <ToggleSwitch enabled={performanceMode} onChange={setPerformanceMode} />
                  </div>
                </div>
              </div>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={onClose}
                className="mt-10 w-full py-4 bg-white text-black hover:bg-neutral-200 transition-all duration-300 uppercase text-xs tracking-[0.25em] font-medium"
              >
                Fermer
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};