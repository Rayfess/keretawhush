import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import Sidebar from "./Sidebar.jsx";
import { useEffect, useState } from "react";

export const themes = {
  first: "light",
  second: "dark",
};

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState(themes.first);

  const toggleTheme = () => {
    const newTheme = theme === themes.first ? themes.second : themes.first;
    setTheme(newTheme);

    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || themes.first;
    const allowed = Object.values(themes);
    const active = allowed.includes(savedTheme) ? savedTheme : themes.first;
    setTheme(active);
    document.documentElement.setAttribute("data-theme", active);
  }, []);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && sidebarOpen) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [sidebarOpen]);

  return (
    <div className="drawer drawer-end">
      <input
        id="my-drawer-2"
        checked={sidebarOpen}
        readOnly
        type="checkbox"
        className="drawer-toggle"
      />
      <div className="drawer-content ">
        <Navbar
          onToggle={toggleSidebar}
          sidebarOpen={sidebarOpen}
          onTheme={toggleTheme}
          currentTheme={theme}
        />
        <main className="pt-16">
          {children}
          <Footer />
        </main>
      </div>
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
    </div>
  );
};

export default Layout;
