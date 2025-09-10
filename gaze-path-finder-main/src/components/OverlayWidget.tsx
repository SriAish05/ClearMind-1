import React from 'react';
import { Brain, Eye, EyeOff } from 'lucide-react';

interface OverlayWidgetProps {
  cognitiveLoad: number;
  isTrackingActive: boolean;
  onClick: () => void;
}

export const OverlayWidget: React.FC<OverlayWidgetProps> = ({
  cognitiveLoad,
  isTrackingActive,
  onClick
}) => {
  const getLoadColor = (load: number) => {
    if (load <= 3) return 'hsl(var(--cm-cognitive-low))';
    if (load <= 6) return 'hsl(var(--cm-cognitive-medium))';
    return 'hsl(var(--cm-cognitive-high))';
  };

  const getLoadDescription = (load: number) => {
    if (load <= 3) return 'Low cognitive load';
    if (load <= 6) return 'Medium cognitive load';
    return 'High cognitive load';
  };

  return (
    <div 
      className="cm-widget cursor-pointer group"
      onClick={onClick}
      style={{
        color: getLoadColor(cognitiveLoad)
      }}
      title={getLoadDescription(cognitiveLoad)}
    >
      <div className="relative flex items-center justify-center">
        {/* Cognitive Load Score */}
        <div className="text-center">
          <div className="text-lg font-bold">{cognitiveLoad.toFixed(0)}</div>
          <div className="text-xs opacity-75">CL</div>
        </div>

        {/* Tracking Status Indicator */}
        <div className="absolute -top-1 -right-1">
          {isTrackingActive ? (
            <Eye className="w-3 h-3 text-green-500" />
          ) : (
            <EyeOff className="w-3 h-3 text-red-500" />
          )}
        </div>

        {/* Pulse animation for high cognitive load */}
        {cognitiveLoad > 7 && (
          <div 
            className="absolute inset-0 rounded-full animate-pulse-glow"
            style={{
              background: `radial-gradient(circle, ${getLoadColor(cognitiveLoad)}20 0%, transparent 70%)`
            }}
          />
        )}
      </div>

      {/* Hover tooltip */}
      <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-popover text-popover-foreground rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-sm pointer-events-none">
        {isTrackingActive ? (
          <div>
            <div className="font-medium">{getLoadDescription(cognitiveLoad)}</div>
            <div className="text-xs text-muted-foreground">Click to open settings</div>
          </div>
        ) : (
          <div>
            <div className="font-medium">Eye tracking paused</div>
            <div className="text-xs text-muted-foreground">Click to resume</div>
          </div>
        )}
      </div>
    </div>
  );
};