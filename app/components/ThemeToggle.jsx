"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
    const [theme, setTheme] = useState("light");

    useEffect(() => {
        const saved = localStorage.getItem("theme");

        if (saved === "dark") {
            document.documentElement.classList.add("dark");
            setTheme("dark");
        } else {
            document.documentElement.classList.remove("dark");
            setTheme("light");
        }
    }, []);

    const toggleTheme = () => {
        if (theme === "dark") {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
            setTheme("light");
        } else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
            setTheme("dark");
        }
    };

    return (
        <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-xl bg-white/40 dark:bg-black/40 border border-white/20 dark:border-white/10 text-black dark:text-white backdrop-blur-xl"
        >
            {theme === "dark" ? "☀ Light" : "🌙 Dark"}
        </button>
    );
}
