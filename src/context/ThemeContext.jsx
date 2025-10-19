import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

const defaultTheme = {
  colors: {
    primary: '#10b981',
    secondary: '#3b82f6',
    accent: '#8b5cf6',
    background: '#f8fafc',
    surface: '#ffffff',
    textPrimary: '#1e293b',
    textSecondary: '#64748b',
  },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 'normal',
  },
  layout: {
    density: 'comfortable',
    borderRadius: 16,
    shadow: 'regular',
  },
  animations: {
    enabled: true,
    speed: 0.3,
  },
  accent: {
    gradientEnabled: true,
    gradientStart: '#10b981',
    gradientEnd: '#3b82f6',
    gradientAngle: 135,
  }
};

const fontSizeMap = {
  small: '14px',
  normal: '16px',
  large: '18px',
  'extra-large': '20px'
};

const shadowMap = {
  subtle: '0 1px 3px rgba(0, 0, 0, 0.1)',
  regular: '0 4px 6px rgba(0, 0, 0, 0.1)',
  strong: '0 10px 15px rgba(0, 0, 0, 0.1)'
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(defaultTheme);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('healthmate_theme_v1');
    if (savedTheme) {
      try {
        setTheme(JSON.parse(savedTheme));
      } catch (error) {
        console.error('Error loading saved theme:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Apply theme to CSS variables
  useEffect(() => {
    if (!isLoaded) return;

    const root = document.documentElement;
    
    // Apply colors
    Object.entries(theme.colors).forEach(([key, value]) => {
      const cssVarName = `--color-${key.toLowerCase()}`;
      root.style.setProperty(cssVarName, value);
    });

    // Apply typography
    root.style.setProperty('--font-family', theme.typography.fontFamily);
    root.style.setProperty('--font-size-base', fontSizeMap[theme.typography.fontSize]);

    // Apply layout
    root.style.setProperty('--radius-global', `${theme.layout.borderRadius}px`);
    root.style.setProperty('--shadow-global', shadowMap[theme.layout.shadow]);

    // Apply animations
    root.style.setProperty('--animation-speed', `${theme.animations.speed}s`);
    root.style.setProperty('--animation-enabled', theme.animations.enabled ? '1' : '0');

    // Apply gradient
    root.style.setProperty('--gradient-enabled', theme.accent.gradientEnabled ? '1' : '0');
    root.style.setProperty('--gradient-start', theme.accent.gradientStart);
    root.style.setProperty('--gradient-end', theme.accent.gradientEnd);
    root.style.setProperty('--gradient-angle', `${theme.accent.gradientAngle}deg`);

    // Save to localStorage
    localStorage.setItem('healthmate_theme_v1', JSON.stringify(theme));

    // TODO: Uncomment to save to backend when API is ready
    // fetch('/api/user/theme', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(theme)
    // });

  }, [theme, isLoaded]);

  const updateTheme = (updates) => {
    setTheme(prev => ({ ...prev, ...updates }));
  };

  const applyPreset = (presetName) => {
    const presets = {
      light: defaultTheme,
      dark: {
        ...defaultTheme,
        colors: {
          primary: '#10b981',
          secondary: '#3b82f6',
          accent: '#8b5cf6',
          background: '#0f172a',
          surface: '#1e293b',
          textPrimary: '#f1f5f9',
          textSecondary: '#94a3b8',
        }
      },
      highContrast: {
        ...defaultTheme,
        colors: {
          primary: '#000000',
          secondary: '#333333',
          accent: '#666666',
          background: '#ffffff',
          surface: '#f8f8f8',
          textPrimary: '#000000',
          textSecondary: '#333333',
        }
      },
      minimal: {
        ...defaultTheme,
        layout: {
          density: 'compact',
          borderRadius: 4,
          shadow: 'subtle',
        },
        animations: {
          enabled: false,
          speed: 0,
        }
      }
    };
    
    setTheme(presets[presetName] || defaultTheme);
  };

  const exportTheme = () => {
    return JSON.stringify(theme, null, 2);
  };

  const importTheme = (themeJson) => {
    try {
      const importedTheme = JSON.parse(themeJson);
      setTheme(importedTheme);
    } catch (error) {
      console.error('Invalid theme JSON:', error);
      throw new Error('Invalid theme format');
    }
  };

  const resetToDefault = () => {
    setTheme(defaultTheme);
  };

  return (
    <ThemeContext.Provider value={{
      theme,
      updateTheme,
      applyPreset,
      exportTheme,
      importTheme,
      resetToDefault,
      isLoaded
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};