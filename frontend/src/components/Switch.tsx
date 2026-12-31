import { useEffect, useState } from "react";

export function Switch() {
    const [isDark, setIsDark] = useState(true);

    useEffect(() => {
        document.documentElement.setAttribute(
            "data-theme",
            isDark ? "dark" : "light"
        );
    }, [isDark]);

    return (
        <button
            onClick={() => setIsDark(prev => !prev)}
            className="flex flex-row border rounded-2xl w-10 h-1/3 switch-outter hover:cursor-pointer transition-all duration-300 ease-in-out"
        >
            <span
                className={`h-full w-1/2 rounded-full switch-inner transition-transform duration-300 ease-in-out
                ${isDark ? "translate-x-0" : "translate-x-full"}`}
            />
        </button>
    );
}