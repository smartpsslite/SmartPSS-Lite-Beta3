import { motion } from "motion/react";
import { ArrowLeft, Users, Clock, Download, Shield, BarChart3, TrendingUp, Globe, Monitor, MessageSquare, Send, Trash2, Lock, X } from "lucide-react";
import { useNavigate } from "react-router";
import { useEffect, useState, useRef } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, RadarChart, 
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from "recharts";
import { useSettings } from "../context/SettingsContext";
import { VirusBackground } from "../components/VirusBackground";
import { useSupport } from "../context/SupportContext";
import { useAdminAuth } from "../context/AdminAuthContext";

const Admin = () => {
  const navigate = useNavigate();
  const { grainEffect, animationsEnabled, animationSpeed } = useSettings();
  const { conversations, sendMessage, closeConversation, reopenConversation, deleteConversation } = useSupport();
  const { isAuthenticated, loginAttempts, login } = useAdminAuth();
  const [analytics, setAnalytics] = useState<any>(null);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [password, setPassword] = useState("");
  const [showPasswordError, setShowPasswordError] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const selectedConv = conversations.find(c => c.id === selectedConversation);

  // Animation speed multiplier
  const speedMultiplier = animationSpeed === "slow" ? 1.5 : animationSpeed === "fast" ? 0.6 : 1;
  
  // Common animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };
  
  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };
  
  const scaleIn = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0 }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(password);
    if (!success) {
      setShowPasswordError(true);
      setTimeout(() => {
        navigate("/");
      }, 1500);
    }
    setPassword("");
  };

  const formatAttemptTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString("fr-FR", { 
      day: "2-digit", 
      month: "2-digit",
      year: "numeric",
      hour: "2-digit", 
      minute: "2-digit",
      second: "2-digit"
    });
  };

  useEffect(() => {
    const stored = localStorage.getItem("smartpss_analytics");
    if (stored) {
      const data = JSON.parse(stored);
      setAnalytics(data);
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (selectedConversation) {
      scrollToBottom();
    }
  }, [selectedConv?.messages.length]);

  const handleSendReply = () => {
    if (selectedConversation && replyMessage.trim()) {
      sendMessage(selectedConversation, replyMessage, true);
      setReplyMessage("");
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}m ${secs}s`;
  };

  const formatMessageTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString("fr-FR", { 
      day: "2-digit", 
      month: "2-digit", 
      hour: "2-digit", 
      minute: "2-digit" 
    });
  };

  if (!analytics) {
    return (
      <main className="bg-black min-h-screen text-white selection:bg-white selection:text-black font-['Manrope'] antialiased relative theme-transition flex items-center justify-center">
        {grainEffect && (
          <div className="fixed inset-0 z-[1] pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuNSIvPjwvc3ZnPg==')]" />
        )}
        <VirusBackground />
        <div className="relative z-10 text-center">
          <BarChart3 className="w-16 h-16 mx-auto mb-4 animate-pulse" />
          <p className="text-xl font-light">Chargement des données...</p>
        </div>
      </main>
    );
  }

  const platformData = [
    { name: "Windows", value: analytics.windowsClicks, color: "#ffffff" },
    { name: "MacOS", value: analytics.macosClicks, color: "#a3a3a3" },
    { name: "Linux", value: analytics.linuxClicks, color: "#737373" },
  ];

  const clicksData = [
    { name: "Windows", clicks: analytics.windowsClicks },
    { name: "MacOS", clicks: analytics.macosClicks },
    { name: "Linux", clicks: analytics.linuxClicks },
    { name: "Sécurité", clicks: analytics.securityClicks },
  ];

  const deviceData = [
    { device: "Desktop", value: analytics.deviceVisits.desktop, color: "#ffffff" },
    { device: "Mobile", value: analytics.deviceVisits.mobile, color: "#a3a3a3" },
    { device: "Tablet", value: analytics.deviceVisits.tablet, color: "#737373" },
  ];

  const sourceData = [
    { source: "Direct", visites: analytics.trafficSources.direct },
    { source: "Recherche", visites: analytics.trafficSources.search },
    { source: "Réseaux sociaux", visites: analytics.trafficSources.social },
    { source: "Référents", visites: analytics.trafficSources.referral },
  ];

  const engagementData = [
    { category: "Fonctionnalités", score: 92 },
    { category: "Sécurité", score: Math.min(Math.floor((analytics.securityClicks / analytics.totalVisits) * 100), 100) },
    { category: "Téléchargements", score: Math.min(Math.floor(((analytics.windowsClicks + analytics.macosClicks + analytics.linuxClicks) / analytics.totalVisits) * 100), 100) },
    { category: "Navigation", score: 78 },
    { category: "Temps passé", score: Math.min(Math.floor((analytics.averageTimeSpent / 300) * 100), 100) },
  ];

  const conversionData = [
    { etape: "Visite", valeur: analytics.totalVisits },
    { etape: "Fonctionnalités", valeur: Math.floor(analytics.totalVisits * 0.68) },
    { etape: "Téléchargement", valeur: analytics.windowsClicks + analytics.macosClicks + analytics.linuxClicks },
    { etape: "Sécurité", valeur: analytics.securityClicks },
  ];

  const hourlyChartData = analytics.hourlyVisits.map((h: any) => ({
    heure: `${h.hour}h`,
    visites: h.visits,
    telechargements: h.downloads,
  }));

  return (
    <main className="bg-black min-h-screen text-white selection:bg-white selection:text-black font-['Manrope'] antialiased relative theme-transition">
      {grainEffect && (
        <div className="fixed inset-0 z-[1] pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuNSIvPjwvc3ZnPg==')]" />
      )}
      <VirusBackground />

      {/* Password Authentication Popup */}
      {!isAuthenticated && (
        <motion.div
          initial={animationsEnabled ? "hidden" : "visible"}
          animate="visible"
          variants={fadeIn}
          transition={{ duration: 0.3 * speedMultiplier }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md"
        >
          <motion.div
            initial={animationsEnabled ? "hidden" : "visible"}
            animate="visible"
            variants={scaleIn}
            transition={{ 
              delay: animationsEnabled ? 0.15 * speedMultiplier : 0, 
              duration: 0.4 * speedMultiplier,
              type: "spring",
              stiffness: 300,
              damping: 25
            }}
            className="w-full max-w-md mx-4"
          >
            <div className="border border-white/20 bg-black/80 backdrop-blur-md p-8">
              <motion.div 
                initial={animationsEnabled ? { scale: 0, rotate: -180 } : { scale: 1, rotate: 0 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ 
                  delay: animationsEnabled ? 0.3 * speedMultiplier : 0, 
                  duration: 0.6 * speedMultiplier,
                  type: "spring",
                  stiffness: 200,
                  damping: 15
                }}
                className="flex items-center justify-center mb-6"
              >
                <div className="p-4 border border-white/20 bg-white/5">
                  <Lock className="w-10 h-10" />
                </div>
              </motion.div>
              
              <h2 className="text-2xl font-light text-center mb-2 tracking-tight uppercase">
                Accès Administrateur
              </h2>
              <p className="text-neutral-500 text-center text-sm mb-8 uppercase tracking-widest">
                Zone sécurisée – Authentification requise
              </p>

              <form onSubmit={handlePasswordSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2">
                    Mot de passe
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoFocus
                    className="w-full bg-black border border-white/20 px-4 py-3 text-white focus:border-white focus:outline-none transition-all"
                    placeholder="Entrez le mot de passe..."
                  />
                  {showPasswordError && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-xs mt-2 uppercase tracking-wider"
                    >
                      Accès refusé. Redirection en cours...
                    </motion.p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-black py-3 px-6 hover:bg-neutral-200 transition-colors uppercase tracking-widest text-sm font-medium"
                >
                  Déverrouiller
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-[10px] text-neutral-600 uppercase tracking-widest text-center leading-relaxed">
                  SmartPSS Lite Admin Panel v2.0 — Système de surveillance centralisé
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-b border-white/10 bg-black/80 backdrop-blur-md"
        >
          <div className="container mx-auto px-6 py-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/")}
                className="p-2 border border-white/20 hover:bg-white/10 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-light tracking-tight flex items-center gap-3">
                  <BarChart3 className="w-6 h-6" />
                  Tableau de bord administrateur
                </h1>
                <p className="text-neutral-500 text-sm mt-1">Statistiques en temps réel</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="container mx-auto px-6 py-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <motion.div
              initial={animationsEnabled ? "hidden" : "visible"}
              animate="visible"
              variants={fadeInUp}
              transition={{ 
                delay: animationsEnabled ? 0.1 * speedMultiplier : 0, 
                duration: 0.5 * speedMultiplier,
                type: "spring",
                stiffness: 100
              }}
              whileHover={animationsEnabled ? { 
                scale: 1.02, 
                y: -5,
                transition: { duration: 0.2 }
              } : {}}
              className="p-6 border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 border border-white/10">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-sm uppercase tracking-widest text-neutral-400">Visiteurs</h3>
              </div>
              <p className="text-4xl font-light">{analytics.totalVisits}</p>
              <p className="text-neutral-500 text-sm mt-2">Visites totales</p>
            </motion.div>

            <motion.div
              initial={animationsEnabled ? "hidden" : "visible"}
              animate="visible"
              variants={fadeInUp}
              transition={{ 
                delay: animationsEnabled ? 0.2 * speedMultiplier : 0, 
                duration: 0.5 * speedMultiplier,
                type: "spring",
                stiffness: 100
              }}
              whileHover={animationsEnabled ? { 
                scale: 1.02, 
                y: -5,
                transition: { duration: 0.2 }
              } : {}}
              className="p-6 border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 border border-white/10">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="text-sm uppercase tracking-widest text-neutral-400">Temps moyen</h3>
              </div>
              <p className="text-4xl font-light">{formatTime(analytics.averageTimeSpent)}</p>
              <p className="text-neutral-500 text-sm mt-2">Par session</p>
            </motion.div>

            <motion.div
              initial={animationsEnabled ? "hidden" : "visible"}
              animate="visible"
              variants={fadeInUp}
              transition={{ 
                delay: animationsEnabled ? 0.3 * speedMultiplier : 0, 
                duration: 0.5 * speedMultiplier,
                type: "spring",
                stiffness: 100
              }}
              whileHover={animationsEnabled ? { 
                scale: 1.02, 
                y: -5,
                transition: { duration: 0.2 }
              } : {}}
              className="p-6 border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 border border-white/10">
                  <Download className="w-5 h-5" />
                </div>
                <h3 className="text-sm uppercase tracking-widest text-neutral-400">Téléchargements</h3>
              </div>
              <p className="text-4xl font-light">
                {analytics.windowsClicks + analytics.macosClicks + analytics.linuxClicks}
              </p>
              <p className="text-neutral-500 text-sm mt-2">Toutes plateformes</p>
            </motion.div>

            <motion.div
              initial={animationsEnabled ? "hidden" : "visible"}
              animate="visible"
              variants={fadeInUp}
              transition={{ 
                delay: animationsEnabled ? 0.4 * speedMultiplier : 0, 
                duration: 0.5 * speedMultiplier,
                type: "spring",
                stiffness: 100
              }}
              whileHover={animationsEnabled ? { 
                scale: 1.02, 
                y: -5,
                transition: { duration: 0.2 }
              } : {}}
              className="p-6 border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 border border-white/10">
                  <Shield className="w-5 h-5" />
                </div>
                <h3 className="text-sm uppercase tracking-widest text-neutral-400">Sécurité</h3>
              </div>
              <p className="text-4xl font-light">{analytics.securityClicks}</p>
              <p className="text-neutral-500 text-sm mt-2">Consultations</p>
            </motion.div>
          </div>

          {/* Second row of stats - Support & Engagement */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <motion.div
              initial={animationsEnabled ? "hidden" : "visible"}
              animate="visible"
              variants={fadeInUp}
              transition={{ 
                delay: animationsEnabled ? 0.5 * speedMultiplier : 0, 
                duration: 0.5 * speedMultiplier,
                type: "spring",
                stiffness: 100
              }}
              whileHover={animationsEnabled ? { 
                scale: 1.02, 
                y: -5,
                transition: { duration: 0.2 }
              } : {}}
              className="p-6 border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 border border-white/10">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <h3 className="text-sm uppercase tracking-widest text-neutral-400">Support</h3>
              </div>
              <p className="text-4xl font-light">{conversations.length}</p>
              <p className="text-neutral-500 text-sm mt-2">Sessions totales</p>
            </motion.div>

            <motion.div
              initial={animationsEnabled ? "hidden" : "visible"}
              animate="visible"
              variants={fadeInUp}
              transition={{ 
                delay: animationsEnabled ? 0.6 * speedMultiplier : 0, 
                duration: 0.5 * speedMultiplier,
                type: "spring",
                stiffness: 100
              }}
              whileHover={animationsEnabled ? { 
                scale: 1.02, 
                y: -5,
                transition: { duration: 0.2 }
              } : {}}
              className="p-6 border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 border border-white/10">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="text-sm uppercase tracking-widest text-neutral-400">Actives</h3>
              </div>
              <p className="text-4xl font-light">{conversations.filter(c => c.status === "open").length}</p>
              <p className="text-neutral-500 text-sm mt-2">Sessions ouvertes</p>
            </motion.div>

            <motion.div
              initial={animationsEnabled ? "hidden" : "visible"}
              animate="visible"
              variants={fadeInUp}
              transition={{ 
                delay: animationsEnabled ? 0.7 * speedMultiplier : 0, 
                duration: 0.5 * speedMultiplier,
                type: "spring",
                stiffness: 100
              }}
              whileHover={animationsEnabled ? { 
                scale: 1.02, 
                y: -5,
                transition: { duration: 0.2 }
              } : {}}
              className="p-6 border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 border border-white/10">
                  <Monitor className="w-5 h-5" />
                </div>
                <h3 className="text-sm uppercase tracking-widest text-neutral-400">Messages</h3>
              </div>
              <p className="text-4xl font-light">
                {conversations.reduce((acc, c) => acc + c.messages.length, 0)}
              </p>
              <p className="text-neutral-500 text-sm mt-2">Échanges totaux</p>
            </motion.div>

            <motion.div
              initial={animationsEnabled ? "hidden" : "visible"}
              animate="visible"
              variants={fadeInUp}
              transition={{ 
                delay: animationsEnabled ? 0.8 * speedMultiplier : 0, 
                duration: 0.5 * speedMultiplier,
                type: "spring",
                stiffness: 100
              }}
              whileHover={animationsEnabled ? { 
                scale: 1.02, 
                y: -5,
                transition: { duration: 0.2 }
              } : {}}
              className="p-6 border border-white/10 bg-black/40 backdrop-blur-md hover:border-white/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/5 border border-white/10">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="text-sm uppercase tracking-widest text-neutral-400">Taux conversion</h3>
              </div>
              <p className="text-4xl font-light">
                {analytics.totalVisits > 0 
                  ? Math.round(((analytics.windowsClicks + analytics.macosClicks + analytics.linuxClicks) / analytics.totalVisits) * 100)
                  : 0}%
              </p>
              <p className="text-neutral-500 text-sm mt-2">Visites → Téléchargements</p>
            </motion.div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Sidebar Sticky: List of Conversations */}
            <aside className="w-full lg:w-72 flex-shrink-0 sticky top-28 z-20 space-y-4">
              {/* Stats Card */}
              <div className="p-4 border border-white/10 bg-black/40 backdrop-blur-md">
                <h2 className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-bold mb-4">
                  Support en direct
                </h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-neutral-600 uppercase tracking-wider">Sessions ouvertes</span>
                    <span className="text-sm text-white font-light">
                      {conversations.filter(c => c.status === "open").length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-neutral-600 uppercase tracking-wider">Sessions fermées</span>
                    <span className="text-sm text-neutral-500 font-light">
                      {conversations.filter(c => c.status === "closed").length}
                    </span>
                  </div>
                  <div className="h-px bg-white/10 my-2" />
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-neutral-600 uppercase tracking-wider">Total messages</span>
                    <span className="text-sm text-white font-light">
                      {conversations.reduce((acc, c) => acc + c.messages.length, 0)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Conversations List */}
              <div className="p-4 border border-white/10 bg-black/40 backdrop-blur-md">
                <h2 className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-bold mb-4 flex items-center justify-between">
                  Sessions
                  <span className="bg-white/5 px-2 py-0.5 border border-white/10 text-[10px] text-white">
                    {conversations.length}
                  </span>
                </h2>
                
                <div className="space-y-2 max-h-[40vh] overflow-y-auto pr-2 scrollbar-thin">
                  {conversations.length === 0 ? (
                    <p className="text-[10px] text-neutral-600 uppercase italic py-4">Aucune session active</p>
                  ) : (
                    conversations.sort((a, b) => b.lastMessageAt - a.lastMessageAt).map((conv) => (
                      <button
                        key={conv.id}
                        onClick={() => setSelectedConversation(conv.id)}
                        className={`w-full text-left p-3 border transition-all flex items-center gap-3 group ${
                          selectedConversation === conv.id 
                            ? "bg-white border-white text-black" 
                            : "bg-black/20 border-white/10 text-neutral-400 hover:border-white/30"
                        }`}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                          conv.status === "open" ? "bg-green-500" : "bg-neutral-700"
                        }`} />
                        <div className="min-w-0">
                          <p className="text-xs font-medium truncate uppercase tracking-tight">{conv.userName}</p>
                          <p className={`text-[9px] truncate opacity-50 ${selectedConversation === conv.id ? "text-black" : "text-neutral-500"}`}>
                            {conv.messages[conv.messages.length - 1]?.text}
                          </p>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>

              {/* System Status */}
              <div className="p-4 border border-white/10 bg-black/40 backdrop-blur-md">
                <h2 className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-bold mb-4">
                  État du système
                </h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider">Serveur opérationnel</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider">Base de données active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                    <span className="text-[10px] text-neutral-400 uppercase tracking-wider">API en surveillance</span>
                  </div>
                </div>
              </div>

              <div className="p-4 border border-white/10 bg-black/40 backdrop-blur-md text-[10px] text-neutral-600 uppercase tracking-widest leading-relaxed">
                Système de support SmartPSS Lite v2.0. Détourage des communications en temps réel.
              </div>

              {/* Separator Line */}
              <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              {/* Login Attempts History */}
              <div className="p-4 border border-white/10 bg-black/40 backdrop-blur-md">
                <h2 className="text-xs uppercase tracking-[0.3em] text-neutral-500 font-bold mb-4 flex items-center justify-between">
                  Tentatives d'accès
                  <span className="bg-white/5 px-2 py-0.5 border border-white/10 text-[10px] text-white">
                    {loginAttempts.length}
                  </span>
                </h2>
                
                <div className="space-y-3 max-h-[30vh] overflow-y-auto pr-2 scrollbar-thin">
                  {loginAttempts.length === 0 ? (
                    <p className="text-[10px] text-neutral-600 uppercase italic py-4">Aucune tentative enregistrée</p>
                  ) : (
                    loginAttempts.slice(0, 10).map((attempt) => (
                      <div
                        key={attempt.id}
                        className="p-3 bg-black/30 border border-white/5 hover:border-white/10 transition-all"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[9px] text-neutral-500 uppercase tracking-wider">
                            {formatAttemptTime(attempt.timestamp)}
                          </span>
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            attempt.success ? "bg-green-500" : "bg-red-500"
                          }`} />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-neutral-400 uppercase tracking-wider">
                            Mot de passe:
                          </span>
                          <span className={`text-xs font-mono ${
                            attempt.success ? "text-green-500" : "text-red-500"
                          }`}>
                            {attempt.password}
                          </span>
                        </div>
                        <div className="mt-2 pt-2 border-t border-white/5">
                          <span className={`text-[8px] uppercase tracking-widest font-bold ${
                            attempt.success ? "text-green-500/70" : "text-red-500/70"
                          }`}>
                            {attempt.success ? "✓ Accès autorisé" : "✗ Accès refusé"}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </aside>

            {/* Main Area: Chat + Charts */}
            <div className="flex-1 min-w-0 space-y-12">
              {/* Chat Area Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="border border-white/10 bg-black/40 backdrop-blur-md overflow-hidden"
              >
                {selectedConv ? (
                  <div className="flex flex-col h-[550px]">
                    {/* Header */}
                    <div className="p-5 border-b border-white/10 flex items-center justify-between bg-black/20">
                      <div>
                        <h2 className="text-sm font-medium uppercase tracking-widest">{selectedConv.userName}</h2>
                        <p className="text-[10px] text-neutral-500 mt-1">{selectedConv.userEmail}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => selectedConv.status === "open" ? closeConversation(selectedConv.id) : reopenConversation(selectedConv.id)}
                          className={`text-[9px] uppercase tracking-[0.2em] px-3 py-1.5 border transition-all ${
                            selectedConv.status === "open" 
                              ? "border-neutral-800 text-neutral-500 hover:border-red-500/50 hover:text-red-500" 
                              : "border-green-500/50 text-green-500 hover:bg-green-500/10"
                          }`}
                        >
                          {selectedConv.status === "open" ? "Clôturer la session" : "Réactiver la session"}
                        </button>
                        <button
                          onClick={() => {
                            if (confirm("Supprimer définitivement cette archive ?")) {
                              deleteConversation(selectedConv.id);
                              setSelectedConversation(null);
                            }
                          }}
                          className="p-1.5 text-neutral-600 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-thin" ref={messagesContainerRef}>
                      {selectedConv.messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex ${msg.sender === "admin" ? "justify-end" : "justify-start"}`}
                        >
                          <div className={`max-w-[80%] ${msg.sender === "admin" ? "items-end" : "items-start"} flex flex-col gap-2`}>
                            <div
                              className={`px-4 py-3 text-sm leading-relaxed ${
                                msg.sender === "admin"
                                  ? "bg-white text-black font-medium"
                                  : "bg-neutral-900/50 border border-white/10 text-neutral-300"
                              }`}
                            >
                              {msg.text}
                            </div>
                            <span className="text-[9px] text-neutral-600 uppercase tracking-widest font-bold">
                              {msg.sender === "admin" ? "Agent Admin" : msg.userName} — {formatMessageTime(msg.timestamp)}
                            </span>
                          </div>
                        </div>
                      ))}
                      <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-5 border-t border-white/10 bg-black/40">
                      <div className="flex gap-3">
                        <input
                          type="text"
                          value={replyMessage}
                          onChange={(e) => setReplyMessage(e.target.value)}
                          onKeyPress={(e) => {
                            if (e.key === "Enter" && selectedConv.status === "open") {
                              handleSendReply();
                            }
                          }}
                          placeholder={selectedConv.status === "open" ? "Répondre à l'utilisateur..." : "Session archivée"}
                          disabled={selectedConv.status !== "open"}
                          className="flex-1 bg-black border border-white/10 px-4 py-3 text-sm text-white placeholder-neutral-800 focus:border-white/30 focus:outline-none transition-all disabled:opacity-20"
                        />
                        <button
                          onClick={handleSendReply}
                          disabled={!replyMessage.trim() || selectedConv.status !== "open"}
                          className="px-6 bg-white text-black hover:bg-neutral-200 transition-colors disabled:opacity-20 disabled:grayscale"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-[550px] flex flex-col items-center justify-center text-neutral-800 gap-6">
                    <div className="p-4 border border-neutral-900 bg-black/20">
                      <MessageSquare className="w-12 h-12 opacity-30" />
                    </div>
                    <p className="text-[10px] uppercase tracking-[0.4em] font-light animate-pulse">Sélectionnez une session pour intercepter</p>
                  </div>
                )}
              </motion.div>

              {/* Analytics Section */}
              <div className="space-y-12 pb-12">
                <div className="flex items-center gap-4">
                  <div className="h-[1px] flex-1 bg-white/10" />
                  <h3 className="text-[10px] uppercase tracking-[0.4em] text-neutral-500 font-bold whitespace-nowrap">Renseignements & Flux Analytics</h3>
                  <div className="h-[1px] flex-1 bg-white/10" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Chart 1: Windows Installations */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-6 border border-white/10 bg-black/40 backdrop-blur-md"
                  >
                    <div className="flex items-center justify-between mb-8">
                      <h3 className="text-xs uppercase tracking-widest text-neutral-400 flex items-center gap-2">
                        <Download className="w-4 h-4 text-blue-400" />
                        Installations Windows
                      </h3>
                      <span className="text-lg font-light text-blue-400">{analytics.windowsClicks}</span>
                    </div>
                    <div className="h-[250px] relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={hourlyChartData}>
                          <defs>
                            <linearGradient id="colorWin" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                          <XAxis dataKey="heure" stroke="#444" fontSize={10} tickLine={false} axisLine={false} />
                          <YAxis stroke="#444" fontSize={10} tickLine={false} axisLine={false} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#000", border: "1px solid #ffffff20", borderRadius: "0px", fontSize: "10px" }}
                            itemStyle={{ color: "#fff" }}
                          />
                          <Area 
                            type="monotone" 
                            dataKey="telechargements" 
                            name="Installations"
                            stroke="#3b82f6" 
                            fillOpacity={1} 
                            fill="url(#colorWin)" 
                            strokeWidth={2}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>

                  {/* Chart 2: Environments */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-6 border border-white/10 bg-black/40 backdrop-blur-md"
                  >
                    <h3 className="text-xs uppercase tracking-widest mb-8 text-neutral-400 flex items-center gap-2">
                      <Monitor className="w-4 h-4" />
                      Environnements
                    </h3>
                    <div className="h-[250px] relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={deviceData}
                            innerRadius={70}
                            outerRadius={85}
                            paddingAngle={8}
                            dataKey="value"
                            nameKey="device"
                            stroke="none"
                          >
                            {deviceData.map((entry: any, index: number) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{ backgroundColor: "#000", border: "1px solid #ffffff20", borderRadius: "0px", fontSize: "10px" }}
                            itemStyle={{ color: "#fff" }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-6 mt-4">
                      {deviceData.map((p: any, i: number) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-2 h-2" style={{ backgroundColor: p.color }} />
                          <span className="text-[9px] uppercase tracking-tighter text-neutral-500">{p.device}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* NEW Chart 3: Usage des Modules */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-6 border border-white/10 bg-black/40 backdrop-blur-md"
                  >
                    <h3 className="text-xs uppercase tracking-widest mb-8 text-neutral-400 flex items-center gap-2">
                      <BarChart3 className="w-4 h-4" />
                      Utilisation des Modules (%)
                    </h3>
                    <div className="h-[250px] relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={engagementData} layout="vertical">
                          <CartesianGrid strokeDasharray="3 3" stroke="#222" horizontal={false} />
                          <XAxis type="number" stroke="#444" fontSize={10} hide />
                          <YAxis dataKey="category" type="category" stroke="#888" fontSize={9} width={100} tickLine={false} axisLine={false} />
                          <Tooltip 
                            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                            contentStyle={{ backgroundColor: "#000", border: "1px solid #333", fontSize: "10px" }}
                          />
                          <Bar dataKey="score" fill="#ffffff" radius={[0, 2, 2, 0]} barSize={12} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>

                  {/* NEW Chart 4: Acquisition Sources */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-6 border border-white/10 bg-black/40 backdrop-blur-md"
                  >
                    <h3 className="text-xs uppercase tracking-widest mb-8 text-neutral-400 flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      Sources d'Acquisition
                    </h3>
                    <div className="h-[250px] relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={sourceData}
                            dataKey="visites"
                            nameKey="source"
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            innerRadius={0}
                            stroke="#000"
                            strokeWidth={2}
                          >
                            {sourceData.map((entry, index) => (
                              <Cell 
                                key={`cell-${index}`} 
                                fill={index === 0 ? "#fff" : index === 1 ? "#aaa" : index === 2 ? "#666" : "#333"} 
                              />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ backgroundColor: "#000", border: "1px solid #333", fontSize: "10px" }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 mt-2">
                      {sourceData.map((s, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-2 h-2" style={{ backgroundColor: i === 0 ? "#fff" : i === 1 ? "#aaa" : i === 2 ? "#666" : "#333" }} />
                          <span className="text-[9px] uppercase text-neutral-500">{s.source}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* NEW Chart 5: System Performance Simulation */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-6 border border-white/10 bg-black/40 backdrop-blur-md"
                  >
                    <h3 className="text-xs uppercase tracking-widest mb-8 text-neutral-400 flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      Charge Serveur & Flux (Gbps)
                    </h3>
                    <div className="h-[250px] relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={[
                          { t: '0h', cpu: 12, flux: 1.2 },
                          { t: '4h', cpu: 8, flux: 0.8 },
                          { t: '8h', cpu: 45, flux: 4.5 },
                          { t: '12h', cpu: 78, flux: 9.2 },
                          { t: '16h', cpu: 62, flux: 7.8 },
                          { t: '20h', cpu: 34, flux: 4.1 },
                          { t: '24h', cpu: 15, flux: 2.3 },
                        ]}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                          <XAxis dataKey="t" stroke="#444" fontSize={10} axisLine={false} tickLine={false} />
                          <YAxis stroke="#444" fontSize={10} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={{ backgroundColor: "#000", border: "1px solid #333", fontSize: "10px" }} />
                          <Line type="monotone" dataKey="cpu" stroke="#fff" strokeWidth={2} dot={false} name="CPU %" />
                          <Line type="monotone" dataKey="flux" stroke="#666" strokeWidth={2} dot={false} name="Flux" />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>

                  {/* NEW Chart 6: Regional Activity */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="p-6 border border-white/10 bg-black/40 backdrop-blur-md"
                  >
                    <h3 className="text-xs uppercase tracking-widest mb-8 text-neutral-400 flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      Activité par Région
                    </h3>
                    <div className="h-[250px] relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                          { subject: 'Europe', A: 120, B: 110, fullMark: 150 },
                          { subject: 'Amériques', A: 98, B: 130, fullMark: 150 },
                          { subject: 'Asie', A: 86, B: 130, fullMark: 150 },
                          { subject: 'Afrique', A: 65, B: 85, fullMark: 150 },
                          { subject: 'Océanie', A: 71, B: 90, fullMark: 150 },
                        ]}>
                          <PolarGrid stroke="#333" />
                          <PolarAngleAxis dataKey="subject" stroke="#888" fontSize={9} />
                          <PolarRadiusAxis angle={30} domain={[0, 150]} hide />
                          <Radar name="Visites" dataKey="A" stroke="#fff" fill="#fff" fillOpacity={0.1} />
                          <Radar name="Actifs" dataKey="B" stroke="#666" fill="#666" fillOpacity={0.1} />
                          <Tooltip contentStyle={{ backgroundColor: "#000", border: "1px solid #333", fontSize: "10px" }} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Admin;