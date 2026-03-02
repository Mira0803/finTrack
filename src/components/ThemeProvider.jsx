import { useEffect, useState } from "react";
import { ThemeContext } from "./ThemeContext";

export default function ThemeProvider({ children }) {

    const [darkMode, setDarkMode] = useState(() => {
        
        // Default to dark if nothing is saved
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === null) return true;
            return savedTheme === "dark";
    });

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode]);

    return (
        <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
        {children}
        </ThemeContext.Provider>
    );
}