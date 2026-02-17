import { motion, AnimatePresence } from "motion/react";
import { X, Shield, CheckCircle2, Lock } from "lucide-react";

interface SecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecurityModal = ({ isOpen, onClose }: SecurityModalProps) => {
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
            className="bg-black border border-white/20 p-10 rounded-none max-w-2xl w-full relative shadow-2xl overflow-hidden"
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
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 border border-white/20 bg-white/5">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-4xl font-light tracking-tight">Pourquoi est-il sûr ?</h3>
              </div>

              <div className="space-y-6 mb-10">
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex gap-4"
                >
                  <CheckCircle2 className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-lg font-medium mb-2">Vérification complète</h4>
                    <p className="text-neutral-400 leading-relaxed font-light">
                      Notre fichier .exe a été entièrement vérifié et testé avant sa mise en circulation. 
                      Chaque version est soumise à des contrôles de qualité rigoureux.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex gap-4"
                >
                  <CheckCircle2 className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-lg font-medium mb-2">Analyse antivirus multi-niveaux</h4>
                    <p className="text-neutral-400 leading-relaxed font-light">
                      Le programme a été analysé à l'aide de plusieurs outils reconnus. 
                      Aucune menace ni logiciel malveillant n'a été détecté lors de ces analyses approfondies.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex gap-4"
                >
                  <CheckCircle2 className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-lg font-medium mb-2">Aucun élément nuisible</h4>
                    <p className="text-neutral-400 leading-relaxed font-light">
                      Le programme ne contient aucun virus, spyware ou élément nuisible. 
                      Vous pouvez donc l'utiliser en toute sécurité et en toute confiance sur votre ordinateur.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="p-6 border border-white/10 bg-white/5 mt-8"
                >
                  <div className="flex gap-3 items-start">
                    <Lock className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm uppercase tracking-widest text-neutral-400 mb-2">
                        Format Exécutable
                      </h4>
                      <p className="text-neutral-300 font-light leading-relaxed">
                        EXE signifie "exécutable" (application). C'est le format standard pour 
                        les programmes Windows, permettant une installation simple et rapide 
                        directement sur votre système d'exploitation.
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                onClick={onClose}
                className="w-full py-4 bg-white text-black hover:bg-neutral-200 transition-all duration-300 uppercase text-xs tracking-[0.25em] font-medium"
              >
                J'ai compris
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};