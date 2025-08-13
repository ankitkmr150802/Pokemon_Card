import React, { createContext, useState, useEffect } from 'react';

// Create a context object
export const ThemeContext = createContext(null);

// Create a provider component
export const ThemeProvider = ({ children }) => {
  // State to hold the current theme. It reads from localStorage or defaults to 'light'.
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  // Effect to apply the theme to the <body> and save it to localStorage
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Function to toggle the theme
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};