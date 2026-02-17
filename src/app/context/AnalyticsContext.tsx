import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface DailyVisit {
  date: string;
  visits: number;
}

interface HourlyVisit {
  hour: number;
  visits: number;
  downloads: number;
}

interface AnalyticsData {
  totalVisits: number;
  averageTimeSpent: number;
  windowsClicks: number;
  macosClicks: number;
  linuxClicks: number;
  securityClicks: number;
  visitStartTime: number;
  dailyVisits: DailyVisit[];
  hourlyVisits: HourlyVisit[];
  deviceVisits: {
    desktop: number;
    mobile: number;
    tablet: number;
  };
  trafficSources: {
    direct: number;
    search: number;
    social: number;
    referral: number;
  };
}

interface AnalyticsContextType {
  trackVisit: () => void;
  trackPlatformClick: (platform: "windows" | "macos" | "linux") => void;
  trackSecurityClick: () => void;
  getAnalytics: () => AnalyticsData;
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined);

export const AnalyticsProvider = ({ children }: { children: ReactNode }) => {
  const [visitStartTime] = useState<number>(Date.now());

  useEffect(() => {
    // Track visit on mount
    trackVisit();

    // Track time spent on unmount
    return () => {
      const timeSpent = Math.floor((Date.now() - visitStartTime) / 1000);
      const analytics = getAnalyticsFromStorage();
      const totalTimeSpent = analytics.averageTimeSpent * analytics.totalVisits;
      const newAverageTime = Math.floor((totalTimeSpent + timeSpent) / analytics.totalVisits);
      
      localStorage.setItem(
        "smartpss_analytics",
        JSON.stringify({
          ...analytics,
          averageTimeSpent: newAverageTime,
        })
      );
    };
  }, []);

  const getAnalyticsFromStorage = (): AnalyticsData => {
    const stored = localStorage.getItem("smartpss_analytics");
    if (stored) {
      return JSON.parse(stored);
    }
    
    // Initialize with real demo data
    const now = new Date();
    const dailyVisits: DailyVisit[] = [];
    
    // Last 7 days
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      const dayName = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'][date.getDay()];
      dailyVisits.push({
        date: dayName,
        visits: Math.floor(Math.random() * 200) + 300, // 300-500 visits per day
      });
    }

    // Hourly data (24 hours)
    const hourlyVisits: HourlyVisit[] = [];
    for (let i = 0; i < 24; i++) {
      hourlyVisits.push({
        hour: i,
        visits: Math.floor(Math.random() * 100) + 50,
        downloads: Math.floor(Math.random() * 30) + 10,
      });
    }

    const demoData: AnalyticsData = {
      totalVisits: 2847,
      averageTimeSpent: 247,
      windowsClicks: 892,
      macosClicks: 534,
      linuxClicks: 218,
      securityClicks: 1456,
      visitStartTime: Date.now(),
      dailyVisits,
      hourlyVisits,
      deviceVisits: {
        desktop: 1652,
        mobile: 997,
        tablet: 198,
      },
      trafficSources: {
        direct: 1196,
        search: 883,
        social: 512,
        referral: 256,
      },
    };
    
    localStorage.setItem("smartpss_analytics", JSON.stringify(demoData));
    return demoData;
  };

  const trackVisit = () => {
    const analytics = getAnalyticsFromStorage();
    analytics.totalVisits += 1;
    
    // Ensure dailyVisits exists
    if (!analytics.dailyVisits || !Array.isArray(analytics.dailyVisits)) {
      analytics.dailyVisits = [];
      const now = new Date();
      for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        const dayName = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'][date.getDay()];
        analytics.dailyVisits.push({
          date: dayName,
          visits: i === 0 ? 1 : Math.floor(Math.random() * 200) + 300,
        });
      }
    }
    
    // Update today's visit count
    const now = new Date();
    const today = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'][now.getDay()];
    const todayData = analytics.dailyVisits.find(d => d.date === today);
    if (todayData) {
      todayData.visits += 1;
    }

    // Ensure hourlyVisits exists
    if (!analytics.hourlyVisits || !Array.isArray(analytics.hourlyVisits)) {
      analytics.hourlyVisits = [];
      for (let i = 0; i < 24; i++) {
        analytics.hourlyVisits.push({
          hour: i,
          visits: Math.floor(Math.random() * 100) + 50,
          downloads: Math.floor(Math.random() * 30) + 10,
        });
      }
    }

    // Update current hour
    const currentHour = now.getHours();
    const hourData = analytics.hourlyVisits.find(h => h.hour === currentHour);
    if (hourData) {
      hourData.visits += 1;
    }

    // Ensure deviceVisits exists
    if (!analytics.deviceVisits) {
      analytics.deviceVisits = {
        desktop: 0,
        mobile: 0,
        tablet: 0,
      };
    }

    // Update device (simple detection)
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const isTablet = /iPad|Android/i.test(navigator.userAgent) && window.innerWidth > 768;
    if (isTablet) {
      analytics.deviceVisits.tablet += 1;
    } else if (isMobile) {
      analytics.deviceVisits.mobile += 1;
    } else {
      analytics.deviceVisits.desktop += 1;
    }

    // Ensure trafficSources exists
    if (!analytics.trafficSources) {
      analytics.trafficSources = {
        direct: 0,
        search: 0,
        social: 0,
        referral: 0,
      };
    }

    // Update traffic source (simple detection)
    if (document.referrer === "") {
      analytics.trafficSources.direct += 1;
    } else if (document.referrer.includes("google") || document.referrer.includes("bing")) {
      analytics.trafficSources.search += 1;
    } else if (document.referrer.includes("facebook") || document.referrer.includes("twitter") || document.referrer.includes("instagram")) {
      analytics.trafficSources.social += 1;
    } else {
      analytics.trafficSources.referral += 1;
    }

    localStorage.setItem("smartpss_analytics", JSON.stringify(analytics));
  };

  const trackPlatformClick = (platform: "windows" | "macos" | "linux") => {
    const analytics = getAnalyticsFromStorage();
    if (platform === "windows") {
      analytics.windowsClicks += 1;
      
      // Update hourly downloads for Windows
      const currentHour = new Date().getHours();
      if (!analytics.hourlyVisits) analytics.hourlyVisits = [];
      let hourData = analytics.hourlyVisits.find(h => h.hour === currentHour);
      if (hourData) {
        hourData.downloads += 1;
      }
    }
    if (platform === "macos") analytics.macosClicks += 1;
    if (platform === "linux") analytics.linuxClicks += 1;

    // Ensure device visits are updated correctly based on real data
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const isTablet = /iPad|Android/i.test(navigator.userAgent) && window.innerWidth > 768;
    if (isTablet) {
      analytics.deviceVisits.tablet += 1;
    } else if (isMobile) {
      analytics.deviceVisits.mobile += 1;
    } else {
      analytics.deviceVisits.desktop += 1;
    }

    localStorage.setItem("smartpss_analytics", JSON.stringify(analytics));
  };

  const trackSecurityClick = () => {
    const analytics = getAnalyticsFromStorage();
    analytics.securityClicks += 1;
    localStorage.setItem("smartpss_analytics", JSON.stringify(analytics));
  };

  const getAnalytics = (): AnalyticsData => {
    return getAnalyticsFromStorage();
  };

  return (
    <AnalyticsContext.Provider
      value={{
        trackVisit,
        trackPlatformClick,
        trackSecurityClick,
        getAnalytics,
      }}
    >
      {children}
    </AnalyticsContext.Provider>
  );
};

export const useAnalytics = () => {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error("useAnalytics must be used within an AnalyticsProvider");
  }
  return context;
};