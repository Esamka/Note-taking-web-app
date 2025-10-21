import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

const ThemeSwitcher: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="
        transition-all duration-300
        hover:scale-110 active:scale-95
        text-gray-700 dark:text-amber-300
      "
      title="Toggle theme"
    >
      {theme === "light" ? (
        <Moon size={20} className="hover:text-gray-900" />
      ) : (
        <Sun size={20} className="hover:text-yellow-400" />
      )}
    </button>
  );
};

export default ThemeSwitcher;
