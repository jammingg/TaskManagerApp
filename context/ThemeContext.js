import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {

    const [isDark, setIsDark] = useState(false);

    const background = isDark ? "#1a1a1a" : "white";
    const textColor = isDark ? "white" : "black";

    const value = { isDark, setIsDark, background, textColor };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    return context;
}