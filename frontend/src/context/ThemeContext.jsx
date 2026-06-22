// frontend/src/context/ThemeContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  // Récupère la préférence stockée ou utilise le mode clair par défaut
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('medd_theme');
    return savedTheme === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    
    // ✅ Utiliser data-theme pour une meilleure compatibilité CSS
    if (isDarkMode) {
      root.setAttribute('data-theme', 'dark');
      root.classList.remove('light-mode');
      root.classList.add('dark-mode');
      localStorage.setItem('medd_theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
      root.classList.remove('dark-mode');
      root.classList.add('light-mode');
      localStorage.setItem('medd_theme', 'light');
    }
    
    console.log('🌓 Thème changé:', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Basculer d'un mode à l'autre
  const toggleTheme = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  // Définir le thème manuellement
  const setTheme = (theme) => {
    if (theme === 'dark' || theme === 'light') {
      setIsDarkMode(theme === 'dark');
    }
  };

  return (
    <ThemeContext.Provider value={{ 
      isDarkMode, 
      toggleTheme, 
      setTheme,
      theme: isDarkMode ? 'dark' : 'light'
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook personnalisé pour consommer le thème
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme doit être utilisé à l'intérieur d'un ThemeProvider");
  }
  return context;
};

export default ThemeContext;