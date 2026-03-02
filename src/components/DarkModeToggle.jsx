import { useContext } from "react";
import { Moon, Sun } from "lucide-react";
import { ThemeContext } from "./ThemeContext";

export default function DarkModeToggle() {
    const { darkMode, setDarkMode } = useContext(ThemeContext);

    return (
        <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center transition-colors duration-300"
        >
            {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
                <Moon className="w-5 h-5 text-gray-800" />
            )}
        </button>
    );
}
