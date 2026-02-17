import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Theme = "dark" | "light" | "cyberpunk";
export type ParticleQuality = "high" | "medium" | "low" | "off";
export type TextSize = "small" | "medium" | "large";
export type AnimationSpeed = "slow" | "normal" | "fast";

interface SettingsContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  animationsEnabled: boolean;
  setAnimationsEnabled: (enabled: boolean) => void;
  particleQuality: ParticleQuality;
  setParticleQuality: (quality: ParticleQuality) => void;
  parallaxEnabled: boolean;
  setParallaxEnabled: (enabled: boolean) => void;
  performanceMode: boolean;
  setPerformanceMode: (enabled: boolean) => void;
  reducedMotion: boolean;
  setReducedMotion: (enabled: boolean) => void;
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  grainEffect: boolean;
  setGrainEffect: (enabled: boolean) => void;
  animationSpeed: AnimationSpeed;
  setAnimationSpeed: (speed: AnimationSpeed) => void;
  particleOpacity: number;
  setParticleOpacity: (opacity: number) => void;
  energySaveMode: boolean;
  setEnergySaveMode: (enabled: boolean) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme");
    return (saved as Theme) || "dark";
  });
  
  const [animationsEnabled, setAnimationsEnabled] = useState(() => {
    const saved = localStorage.getItem("animationsEnabled");
    return saved !== null ? saved === "true" : true;
  });
  
  const [particleQuality, setParticleQuality] = useState<ParticleQuality>(() => {
    const saved = localStorage.getItem("particleQuality");
    return (saved as ParticleQuality) || "high";
  });
  
  const [parallaxEnabled, setParallaxEnabled] = useState(() => {
    const saved = localStorage.getItem("parallaxEnabled");
    return saved !== null ? saved === "true" : true;
  });
  
  const [performanceMode, setPerformanceMode] = useState(() => {
    const saved = localStorage.getItem("performanceMode");
    return saved !== null ? saved === "true" : false;
  });
  
  const [reducedMotion, setReducedMotion] = useState(() => {
    const saved = localStorage.getItem("reducedMotion");
    return saved !== null ? saved === "true" : false;
  });

  const [textSize, setTextSize] = useState<TextSize>(() => {
    const saved = localStorage.getItem("textSize");
    return (saved as TextSize) || "medium";
  });

  const [highContrast, setHighContrast] = useState(() => {
    const saved = localStorage.getItem("highContrast");
    return saved !== null ? saved === "true" : false;
  });

  const [grainEffect, setGrainEffect] = useState(() => {
    const saved = localStorage.getItem("grainEffect");
    return saved !== null ? saved === "true" : false;
  });

  const [animationSpeed, setAnimationSpeed] = useState<AnimationSpeed>(() => {
    const saved = localStorage.getItem("animationSpeed");
    return (saved as AnimationSpeed) || "normal";
  });

  const [particleOpacity, setParticleOpacity] = useState(() => {
    const saved = localStorage.getItem("particleOpacity");
    return saved !== null ? parseFloat(saved) : 0.3;
  });

  const [energySaveMode, setEnergySaveMode] = useState(() => {
    const saved = localStorage.getItem("energySaveMode");
    return saved !== null ? saved === "true" : false;
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("animationsEnabled", String(animationsEnabled));
  }, [animationsEnabled]);

  useEffect(() => {
    localStorage.setItem("particleQuality", particleQuality);
  }, [particleQuality]);

  useEffect(() => {
    localStorage.setItem("parallaxEnabled", String(parallaxEnabled));
  }, [parallaxEnabled]);

  useEffect(() => {
    localStorage.setItem("performanceMode", String(performanceMode));
    if (performanceMode) {
      setAnimationsEnabled(false);
      setParticleQuality("off");
      setParallaxEnabled(false);
    }
  }, [performanceMode]);

  useEffect(() => {
    localStorage.setItem("reducedMotion", String(reducedMotion));
  }, [reducedMotion]);

  useEffect(() => {
    localStorage.setItem("textSize", textSize);
    const sizes = { small: "14px", medium: "16px", large: "18px" };
    document.documentElement.style.setProperty("--font-size", sizes[textSize]);
  }, [textSize]);

  useEffect(() => {
    localStorage.setItem("highContrast", String(highContrast));
    if (highContrast) {
      document.documentElement.classList.add("high-contrast");
    } else {
      document.documentElement.classList.remove("high-contrast");
    }
  }, [highContrast]);

  useEffect(() => {
    localStorage.setItem("grainEffect", String(grainEffect));
  }, [grainEffect]);

  useEffect(() => {
    localStorage.setItem("animationSpeed", animationSpeed);
    const speeds = { slow: "1.5", normal: "1", fast: "0.6" };
    document.documentElement.style.setProperty("--animation-speed", speeds[animationSpeed]);
  }, [animationSpeed]);

  useEffect(() => {
    localStorage.setItem("particleOpacity", String(particleOpacity));
  }, [particleOpacity]);

  useEffect(() => {
    localStorage.setItem("energySaveMode", String(energySaveMode));
    if (energySaveMode) {
      setParticleQuality("low");
      setGrainEffect(false);
      setAnimationSpeed("fast");
    }
  }, [energySaveMode]);

  return (
    <SettingsContext.Provider
      value={{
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
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
};