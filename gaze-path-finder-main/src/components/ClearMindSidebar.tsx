import React, { useRef, useEffect } from 'react';
import { X, Eye, EyeOff, Type, Contrast, Focus, BookOpen, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { CognitiveLoadChart } from './CognitiveLoadChart';

interface TextSettings {
  dyslexia: boolean;
  lowVision: boolean;
  adhd: boolean;
  fontSize: number;
  highContrast: boolean;
}

interface ClearMindSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  textSettings: TextSettings;
  onTextSettingsChange: (settings: Partial<TextSettings>) => void;
  cognitiveLoad: number;
  isTrackingActive: boolean;
  onToggleTracking: () => void;
}

export const ClearMindSidebar: React.FC<ClearMindSidebarProps> = ({
  isOpen,
  onClose,
  textSettings,
  onTextSettingsChange,
  cognitiveLoad,
  isTrackingActive,
  onToggleTracking
}) => {
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40" />
      )}

      {/* Sidebar */}
      <div 
        ref={sidebarRef}
        className={`cm-sidebar ${isOpen ? 'open' : ''}`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-lg font-semibold">ClearMind Settings</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="p-2"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            {/* Eye Tracking Controls */}
            <div className="space-y-4">
              <h3 className="font-medium flex items-center space-x-2">
                <Eye className="w-4 h-4" />
                <span>Eye Tracking</span>
              </h3>
              
              <div className="flex items-center justify-between p-4 bg-card rounded-lg border">
                <div>
                  <div className="font-medium text-sm">Camera Tracking</div>
                  <div className="text-xs text-muted-foreground">
                    {isTrackingActive ? 'Active and monitoring' : 'Paused for privacy'}
                  </div>
                </div>
                <Button
                  variant={isTrackingActive ? "destructive" : "default"}
                  size="sm"
                  onClick={onToggleTracking}
                  className="ml-3"
                >
                  {isTrackingActive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {/* Text Adaptations */}
            <div className="space-y-4">
              <h3 className="font-medium flex items-center space-x-2">
                <Type className="w-4 h-4" />
                <span>Text Adaptations</span>
              </h3>

              {/* Dyslexia Support */}
              <div className="flex items-center justify-between p-4 bg-card rounded-lg border">
                <div>
                  <div className="font-medium text-sm flex items-center space-x-2">
                    <BookOpen className="w-4 h-4" />
                    <span>Bionic Reading</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Bold first half of words for dyslexia support
                  </div>
                </div>
                <Switch
                  checked={textSettings.dyslexia}
                  onCheckedChange={(checked) => 
                    onTextSettingsChange({ dyslexia: checked })
                  }
                />
              </div>

              {/* ADHD Focus Mode */}
              <div className="flex items-center justify-between p-4 bg-card rounded-lg border">
                <div>
                  <div className="font-medium text-sm flex items-center space-x-2">
                    <Focus className="w-4 h-4" />
                    <span>Focus Mode</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Dim non-text elements for ADHD support
                  </div>
                </div>
                <Switch
                  checked={textSettings.adhd}
                  onCheckedChange={(checked) => 
                    onTextSettingsChange({ adhd: checked })
                  }
                />
              </div>

              {/* High Contrast */}
              <div className="flex items-center justify-between p-4 bg-card rounded-lg border">
                <div>
                  <div className="font-medium text-sm flex items-center space-x-2">
                    <Contrast className="w-4 h-4" />
                    <span>High Contrast</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Enhanced contrast for low vision support
                  </div>
                </div>
                <Switch
                  checked={textSettings.highContrast}
                  onCheckedChange={(checked) => 
                    onTextSettingsChange({ highContrast: checked })
                  }
                />
              </div>

              {/* Font Size */}
              <div className="p-4 bg-card rounded-lg border">
                <div className="flex items-center justify-between mb-3">
                  <div className="font-medium text-sm">Font Size</div>
                  <div className="text-sm text-muted-foreground">{textSettings.fontSize}px</div>
                </div>
                <Slider
                  value={[textSettings.fontSize]}
                  onValueChange={([value]) => 
                    onTextSettingsChange({ fontSize: value })
                  }
                  min={14}
                  max={24}
                  step={1}
                  className="w-full"
                />
              </div>
            </div>

            {/* Cognitive Load Trends */}
            <div className="space-y-4">
              <h3 className="font-medium flex items-center space-x-2">
                <TrendingUp className="w-4 h-4" />
                <span>Cognitive Load Trends</span>
              </h3>
              
              <div className="p-4 bg-card rounded-lg border">
                <CognitiveLoadChart currentLoad={cognitiveLoad} />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t bg-muted/30">
            <div className="text-xs text-muted-foreground text-center">
              <p className="mb-1">🔒 All data processed locally</p>
              <p>ClearMind v1.0 • Manipal Hackathon 2024</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};