import { useState, useEffect, useCallback } from 'react';

export interface TextSettings {
  dyslexia: boolean;
  lowVision: boolean;
  adhd: boolean;
  fontSize: number;
  highContrast: boolean;
}

interface UseTextAdaptationReturn {
  textSettings: TextSettings;
  updateTextSettings: (newSettings: Partial<TextSettings>) => void;
  bionicReading: boolean;
  focusMode: boolean;
  highContrast: boolean;
}

const DEFAULT_SETTINGS: TextSettings = {
  dyslexia: false,
  lowVision: false,
  adhd: false,
  fontSize: 16,
  highContrast: false,
};

// Local storage keys for persistence
const STORAGE_KEYS = {
  dyslexia: 'cm_dyslexia',
  lowVision: 'cm_lowvision',
  adhd: 'cm_adhd',
  fontSize: 'cm_font',
  highContrast: 'cm_contrast',
} as const;

export const useTextAdaptation = (): UseTextAdaptationReturn => {
  const [textSettings, setTextSettings] = useState<TextSettings>(DEFAULT_SETTINGS);

  // Load settings from localStorage on mount
  useEffect(() => {
    const loadSettings = () => {
      try {
        const savedSettings: TextSettings = { ...DEFAULT_SETTINGS };
        
        // Load each setting individually with proper typing
        const dyslexia = localStorage.getItem(STORAGE_KEYS.dyslexia);
        if (dyslexia !== null) {
          savedSettings.dyslexia = dyslexia === 'true';
        }
        
        const lowVision = localStorage.getItem(STORAGE_KEYS.lowVision);
        if (lowVision !== null) {
          savedSettings.lowVision = lowVision === 'true';
        }
        
        const adhd = localStorage.getItem(STORAGE_KEYS.adhd);
        if (adhd !== null) {
          savedSettings.adhd = adhd === 'true';
        }
        
        const fontSize = localStorage.getItem(STORAGE_KEYS.fontSize);
        if (fontSize !== null) {
          const parsedSize = parseInt(fontSize, 10);
          if (!isNaN(parsedSize) && parsedSize >= 14 && parsedSize <= 24) {
            savedSettings.fontSize = parsedSize;
          }
        }
        
        const highContrast = localStorage.getItem(STORAGE_KEYS.highContrast);
        if (highContrast !== null) {
          savedSettings.highContrast = highContrast === 'true';
        }

        setTextSettings(savedSettings);
      } catch (error) {
        console.warn('Failed to load text adaptation settings:', error);
      }
    };

    loadSettings();
  }, []);

  // Save settings to localStorage whenever they change
  const saveSettings = useCallback((settings: TextSettings) => {
    try {
      Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
        const value = settings[key as keyof TextSettings];
        localStorage.setItem(storageKey, String(value));
      });
    } catch (error) {
      console.warn('Failed to save text adaptation settings:', error);
    }
  }, []);

  // Update settings function
  const updateTextSettings = useCallback((newSettings: Partial<TextSettings>) => {
    setTextSettings(prev => {
      const updated = { ...prev, ...newSettings };
      saveSettings(updated);
      return updated;
    });
  }, [saveSettings]);

  // Apply text adaptations to the document
  useEffect(() => {
    const root = document.documentElement;
    
    // Apply font size globally
    root.style.setProperty('--cm-adaptive-font-size', `${textSettings.fontSize}px`);
    
    // Apply high contrast mode
    if (textSettings.highContrast) {
      root.classList.add('cm-high-contrast');
    } else {
      root.classList.remove('cm-high-contrast');
    }
    
    // Apply focus mode for ADHD support
    if (textSettings.adhd) {
      root.classList.add('cm-focus-mode');
    } else {
      root.classList.remove('cm-focus-mode');
    }

    // Cleanup on unmount
    return () => {
      root.classList.remove('cm-high-contrast', 'cm-focus-mode');
    };
  }, [textSettings]);

  // Derived values for easier use in components
  const bionicReading = textSettings.dyslexia;
  const focusMode = textSettings.adhd;
  const highContrast = textSettings.highContrast;

  return {
    textSettings,
    updateTextSettings,
    bionicReading,
    focusMode,
    highContrast,
  };
};