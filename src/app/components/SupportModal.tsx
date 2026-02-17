import { motion, AnimatePresence } from "motion/react";
import { X, Send, MessageCircle } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useSupport } from "../context/SupportContext";

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal = ({ isOpen, onClose }: SupportModalProps) => {
  const { createConversation, sendMessage, getCurrentUserConversation } = useSupport();
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [message, setMessage] = useState("");
  const [hasConversation, setHasConversation] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const conversation = getCurrentUserConversation();

  useEffect(() => {
    setHasConversation(!!conversation);
  }, [conversation]);

  const handleStart = () => {
    if (userName.trim() && userEmail.trim() && message.trim()) {
      createConversation(userName, userEmail, message);
      setMessage("");
    }
  };

  const handleSendMessage = () => {
    if (conversation && message.trim()) {
      sendMessage(conversation.id, message, false);
      setMessage("");
    }
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-black/95 border border-white/20 shadow-2xl max-h-[80vh] flex flex-col backdrop-blur-md"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 border border-white/10">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-light tracking-tight">Support</h2>
                  <p className="text-neutral-500 text-sm">Nous sommes là pour vous aider</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/5 transition-colors border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!hasConversation ? (
              /* Initial Form */
              <div className="p-8 overflow-y-auto flex-1 relative">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm uppercase tracking-widest text-neutral-400 mb-3">
                      Votre nom
                    </label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full bg-black border border-white/20 px-4 py-3 text-white placeholder-neutral-600 focus:border-white/40 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-widest text-neutral-400 mb-3">
                      Votre email
                    </label>
                    <input
                      type="email"
                      value={userEmail}
                      onChange={(e) => setUserEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="w-full bg-black border border-white/20 px-4 py-3 text-white placeholder-neutral-600 focus:border-white/40 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm uppercase tracking-widest text-neutral-400 mb-3">
                      Votre message
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Décrivez votre problème ou votre question..."
                      rows={6}
                      className="w-full bg-black border border-white/20 px-4 py-3 text-white placeholder-neutral-600 focus:border-white/40 focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    onClick={handleStart}
                    disabled={!userName.trim() || !userEmail.trim() || !message.trim()}
                    className="w-full px-6 py-4 bg-white text-black text-sm uppercase tracking-[0.2em] hover:bg-neutral-200 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Démarrer la conversation
                  </button>
                </div>
              </div>
            ) : (
              /* Chat Interface */
              <div className="flex-1 flex flex-col relative overflow-hidden">
                <div className="flex-1 overflow-y-auto p-6 space-y-4 relative min-h-0" ref={messagesContainerRef}>
                  {conversation?.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] min-w-0 ${
                          msg.sender === "user"
                            ? "bg-white text-black"
                            : "bg-white/10 border border-white/20 text-white"
                        } px-4 py-3`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs uppercase tracking-widest opacity-70">
                            {msg.sender === "admin" ? "Admin" : msg.userName}
                          </span>
                          <span className="text-xs opacity-50">{formatTime(msg.timestamp)}</span>
                        </div>
                        {msg.text && <p className="text-sm leading-relaxed break-words">{msg.text}</p>}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Input */}
                <div className="p-6 border-t border-white/10 flex-shrink-0 relative">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && conversation?.status !== "closed") {
                          handleSendMessage();
                        }
                      }}
                      placeholder={conversation?.status === "closed" ? "Conversation fermée" : "Tapez votre message..."}
                      disabled={conversation?.status === "closed"}
                      className="flex-1 bg-black border border-white/20 px-4 py-3 text-white placeholder-neutral-600 focus:border-white/40 focus:outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!message.trim() || conversation?.status === "closed"}
                      className="px-6 py-3 bg-white text-black hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                  {conversation?.status === "closed" && (
                    <p className="text-neutral-500 text-sm mt-3">
                      Cette conversation a été fermée par l'administrateur.
                    </p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};