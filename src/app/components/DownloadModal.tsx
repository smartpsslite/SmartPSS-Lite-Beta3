import { motion, AnimatePresence } from "motion/react";
import { X, Download, AlertTriangle, Monitor, Apple, Terminal } from "lucide-react";
import { useState } from "react";
import { useAnalytics } from "../context/AnalyticsContext";

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Platform = "windows" | "macos" | "linux" | null;

export const DownloadModal = ({ isOpen, onClose }: DownloadModalProps) => {
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>(null);
  const [showWarning, setShowWarning] = useState(false);
  const [showUnavailable, setShowUnavailable] = useState(false);
  const { trackPlatformClick } = useAnalytics();

  const handlePlatformSelect = (platform: Platform) => {
    if (platform) {
      trackPlatformClick(platform);
    }
    setSelectedPlatform(platform);
    
    if (platform === "macos" || platform === "linux") {
      setShowUnavailable(true);
    } else {
      setShowWarning(true);
    }
  };

  const platforms = [
    { id: "windows", name: "Windows", icon: <Monitor className="w-12 h-12" />, color: "bg-blue-600/20 text-blue-400 border-blue-500/50" },
    { id: "macos", name: "macOS", icon: <Apple className="w-12 h-12" />, color: "bg-neutral-800 text-white border-white/20" },
    { id: "linux", name: "Linux", icon: <Terminal className="w-12 h-12" />, color: "bg-orange-600/20 text-orange-400 border-orange-500/50" },
  ];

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
          {/* Unavailable Modal */}
          {showUnavailable ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-black border border-white/20 p-10 rounded-none max-w-lg w-full relative shadow-2xl overflow-hidden text-center"
            >
              <button 
                onClick={() => setShowUnavailable(false)} 
                className="absolute top-6 right-6 text-neutral-500 hover:text-white transition-colors duration-300 z-10"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="w-16 h-16 border border-white/20 flex items-center justify-center mb-6 mx-auto">
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-light mb-4 text-white tracking-tight">Indisponible pour le moment</h3>
              <p className="text-neutral-400 font-light leading-relaxed mb-8">
                L'application détournée ne fonctionne plus pour {selectedPlatform === 'macos' ? 'macOS' : 'Linux'}, nous préparons leur mise à jour. À bientôt !
              </p>
              
              <button 
                onClick={() => setShowUnavailable(false)}
                className="w-full py-4 bg-white text-black hover:bg-neutral-200 transition-all duration-300 uppercase text-xs tracking-[0.25em] font-medium"
              >
                Compris
              </button>
            </motion.div>
          ) : !showWarning ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-black border border-white/20 p-10 rounded-none max-w-5xl w-full relative shadow-2xl overflow-hidden"
            >
              {/* Subtle gradient overlay */}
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
                <h3 className="text-4xl font-light mb-3 text-center tracking-tight">Choisissez votre plateforme</h3>
                <p className="text-neutral-500 text-center mb-12 font-light text-sm uppercase tracking-widest">
                  Compatible avec les principaux systèmes d'exploitation
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  {platforms.map((platform, index) => (
                    <motion.button
                      key={platform.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.1, type: "spring", damping: 20 }}
                      onClick={() => handlePlatformSelect(platform.id as any)}
                      className={`p-10 border transition-all duration-300 flex flex-col items-center gap-5 group relative overflow-hidden ${
                        selectedPlatform === platform.id 
                          ? "border-white bg-white/5" 
                          : "border-white/10 bg-transparent hover:bg-white/[0.02] hover:border-white/20"
                      }`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className={`relative z-10 transition-all duration-300 ${selectedPlatform === platform.id ? 'scale-110' : 'group-hover:scale-105'}`}>
                        <div className="text-white/80 group-hover:text-white transition-colors">
                          {platform.icon}
                        </div>
                      </div>
                      <span className="text-lg font-light tracking-widest uppercase text-neutral-400 group-hover:text-white transition-colors relative z-10">
                        {platform.name}
                      </span>
                    </motion.button>
                  ))}
                </div>

                <motion.div 
                  className="flex justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <button
                    onClick={handlePlatformSelect}
                    disabled={!selectedPlatform}
                    className={`px-14 py-4 text-black font-medium uppercase tracking-[0.25em] text-xs transition-all duration-300 ${
                      selectedPlatform ? "bg-white hover:bg-neutral-200 cursor-pointer" : "bg-neutral-800 cursor-not-allowed opacity-30"
                    }`}
                  >
                    Télécharger
                  </button>
                </motion.div>
              </motion.div>
            </motion.div>
          ) : (
            /* Warning Modal */
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-black border border-white/20 p-10 rounded-none max-w-2xl w-full relative shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
              
              <button 
                onClick={() => setShowWarning(false)} 
                className="absolute top-6 right-6 text-neutral-500 hover:text-white transition-colors duration-300 z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <motion.div 
                className="flex flex-col items-center text-center relative z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <motion.div 
                  className="w-20 h-20 border border-white/20 flex items-center justify-center mb-8 relative"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", damping: 15, delay: 0.2 }}
                >
                  <div className="absolute inset-0 bg-white/5 animate-pulse" />
                  <AlertTriangle className="w-9 h-9 text-white relative z-10" />
                </motion.div>
                
                <motion.h3 
                  className="text-3xl font-light mb-8 text-white tracking-tight"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Information de téléchargement
                </motion.h3>

                <motion.div 
                  className="text-left bg-white/[0.02] p-8 border border-white/10 text-sm text-neutral-400 leading-relaxed space-y-5 font-light"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <p>
                    <strong className="text-white font-medium">Attention :</strong> Comme il s'agit d'une application de sécurité, votre navigateur ou système pourrait bloquer le téléchargement par mesure de précaution.
                  </p>
                  
                  <div>
                    <strong className="text-white block mb-3 font-medium">Si le téléchargement est bloqué :</strong>
                    <ul className="list-none pl-0 space-y-3">
                      <li className="pl-6 relative before:content-['→'] before:absolute before:left-0 before:text-white/50">
                        Cliquez sur la petite flèche à côté du fichier bloqué dans votre barre de téléchargement.
                      </li>
                      <li className="pl-6 relative before:content-['→'] before:absolute before:left-0 before:text-white/50">
                        Sélectionnez l'option "Conserver" ou "Télécharger le fichier non valide".
                      </li>
                    </ul>
                  </div>

                  <div className="border-l border-white/30 pl-6 py-3 bg-white/[0.02]">
                    <strong className="text-white block text-xs uppercase tracking-[0.2em] mb-2 font-medium">Note importante</strong>
                    <p className="text-neutral-400">
                      Juste après l'ouverture, si votre antivirus est activé, un message d'avertissement s'affichera sûrement. <span className="text-white font-medium">Pas de panique</span>, faites juste "Exécuter quand même". L'antivirus ne connaît pas ce fichier, il est donc normal que cela s'affiche.
                    </p>
                  </div>
                </motion.div>

                <motion.div 
                  className="mt-10 w-full flex gap-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                   <button 
                     onClick={() => setShowWarning(false)}
                     className="flex-1 py-4 border border-white/20 hover:bg-white/5 transition-all duration-300 uppercase text-xs tracking-[0.25em] font-light"
                   >
                     Annuler
                   </button>
                   <a 
                     href="/SmartPSS-lite-Windows.exe"
                     download="SmartPSS-lite-Windows.exe"
                     className="flex-1 py-4 bg-white text-black hover:bg-neutral-200 transition-all duration-300 flex items-center justify-center gap-3 uppercase text-xs tracking-[0.25em] font-medium"
                     onClick={() => {
                        console.log("Download triggered for " + selectedPlatform);
                        onClose();
                     }}
                   >
                     <Download className="w-4 h-4" />
                     Confirmer
                   </a>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};