import { SettingsProvider } from "./context/SettingsContext";
import { AnalyticsProvider } from "./context/AnalyticsContext";
import { SupportProvider } from "./context/SupportContext";
import { AdminAuthProvider } from "./context/AdminAuthContext";
import { RouterProvider } from "react-router";
import { router } from "./routes";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    // Apply theme class on root element
    const theme = localStorage.getItem("theme") || "dark";
    document.documentElement.setAttribute("data-theme", theme);
  }, []);

  return (
    <SettingsProvider>
      <AnalyticsProvider>
        <SupportProvider>
          <AdminAuthProvider>
            <RouterProvider router={router} />
          </AdminAuthProvider>
        </SupportProvider>
      </AnalyticsProvider>
    </SettingsProvider>
  );
}