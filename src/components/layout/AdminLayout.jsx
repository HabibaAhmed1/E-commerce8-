
import { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import SideBar from "./SideBar";
import Navbar from "./Navbar";
import LogoutModal from "./LogoutModal";

export default function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const navigate = useNavigate();

  // Read saved theme
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  // Apply theme to the entire application
  useEffect(() => {
    const root = document.documentElement;

    if (isDarkMode) {
      root.classList.add("dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.style.colorScheme = "light";
    }

    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  // Toggle between light and dark
  const toggleDarkMode = () => {
    setIsDarkMode((currentMode) => !currentMode);
  };

  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false);
    navigate("/logout");
  };

  return (
    <div className="flex min-h-screen w-full bg-[var(--bg-app)] text-[var(--text-primary)] transition-colors duration-300">

      <SideBar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onOpenLogoutModal={() => setIsLogoutModalOpen(true)}
      />

      <div className="flex min-w-0 flex-1 flex-col">

        <Navbar
          onMenuClick={() => setIsSidebarOpen((prev) => !prev)}
          onToggleDarkMode={toggleDarkMode}
          isDarkMode={isDarkMode}
          onOpenLogoutModal={() => setIsLogoutModalOpen(true)}
        />

        <main className="min-h-0 flex-1 bg-[var(--bg-app)] text-[var(--text-primary)] transition-colors duration-300">
          <Outlet />
        </main>

      </div>

      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
      />

    </div>
  );
}
