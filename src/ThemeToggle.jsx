import React, { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} className="theme-toggle-button">
      {theme === 'light' ? 'Dark: ⚫' : 'Light:☀️'}
    </button>
  );
};