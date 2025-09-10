import React, { useState, useCallback } from 'react';
import { Eye, Check } from 'lucide-react';
import { Button } from './ui/button';

interface CalibrationSystemProps {
  onComplete: () => void;
}

export const CalibrationSystem: React.FC<CalibrationSystemProps> = ({ onComplete }) => {
  const [currentDot, setCurrentDot] = useState(0);
  const [completedDots, setCompletedDots] = useState<Set<number>>(new Set());
  const [isStarted, setIsStarted] = useState(false);

  // 3x3 calibration grid positions (percentage based)
  const calibrationDots = [
    { id: 0, x: 10, y: 10 },   // Top-left
    { id: 1, x: 50, y: 10 },   // Top-center
    { id: 2, x: 90, y: 10 },   // Top-right
    { id: 3, x: 10, y: 50 },   // Middle-left
    { id: 4, x: 50, y: 50 },   // Center
    { id: 5, x: 90, y: 50 },   // Middle-right
    { id: 6, x: 10, y: 90 },   // Bottom-left
    { id: 7, x: 50, y: 90 },   // Bottom-center
    { id: 8, x: 90, y: 90 },   // Bottom-right
  ];

  const handleDotClick = useCallback((dotId: number) => {
    if (!isStarted) return;

    const newCompleted = new Set(completedDots);
    newCompleted.add(dotId);
    setCompletedDots(newCompleted);

    // Simulate calibration processing time
    setTimeout(() => {
      if (newCompleted.size === 9) {
        // All dots completed - save calibration status
        localStorage.setItem('cm_webgazer_calibrated', 'true');
        onComplete();
      }
    }, 300);
  }, [completedDots, isStarted, onComplete]);

  const startCalibration = () => {
    setIsStarted(true);
  };

  const resetCalibration = () => {
    setCompletedDots(new Set());
    setCurrentDot(0);
    setIsStarted(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl mx-auto text-center mb-8">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Eye className="w-8 h-8 text-primary-foreground" />
        </div>
        
        <h1 className="text-3xl font-semibold mb-4">Eye-Tracking Calibration</h1>
        <p className="text-muted-foreground text-lg mb-6">
          ClearMind needs to calibrate your eye movements to provide personalized text adaptations.
          This process takes about 30 seconds and helps us understand your reading patterns.
        </p>

        <div className="bg-card border rounded-xl p-6 mb-8">
          <h3 className="font-semibold mb-3">How it works:</h3>
          <div className="text-left space-y-2 text-sm text-muted-foreground">
            <p>• Click each of the 9 calibration dots when they appear</p>
            <p>• Look directly at each dot as you click it</p>
            <p>• Keep your head still during calibration</p>
            <p>• The dots will turn green when completed</p>
          </div>
        </div>

        {!isStarted ? (
          <Button onClick={startCalibration} size="lg" className="mr-4">
            Start Calibration
          </Button>
        ) : (
          <div className="flex items-center justify-center space-x-4">
            <div className="text-sm">
              Progress: <span className="font-semibold">{completedDots.size}/9</span>
            </div>
            <Button 
              variant="outline" 
              onClick={resetCalibration}
              size="sm"
            >
              Reset
            </Button>
          </div>
        )}
      </div>

      {/* Calibration Grid */}
      {isStarted && (
        <div className="relative w-full h-96 border-2 border-dashed border-muted rounded-xl">
          <div className="absolute inset-0">
            {calibrationDots.map((dot) => (
              <button
                key={dot.id}
                className={`cm-calibration-dot ${
                  completedDots.has(dot.id) ? 'completed' : ''
                }`}
                style={{
                  left: `${dot.x}%`,
                  top: `${dot.y}%`,
                  transform: 'translate(-50%, -50%)'
                }}
                onClick={() => handleDotClick(dot.id)}
                disabled={completedDots.has(dot.id)}
              >
                {completedDots.has(dot.id) ? (
                  <Check className="w-3 h-3" />
                ) : (
                  dot.id + 1
                )}
              </button>
            ))}
          </div>
          
          {completedDots.size === 9 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center animate-fade-in-up">
                <Check className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-green-900 mb-2">
                  Calibration Complete!
                </h3>
                <p className="text-green-700">
                  Initializing eye-tracking system...
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Privacy Notice */}
      <div className="mt-8 max-w-lg text-center text-xs text-muted-foreground">
        <p>
          🔒 <strong>Privacy:</strong> All eye-tracking data is processed locally in your browser. 
          No webcam data is stored or transmitted to any servers.
        </p>
      </div>
    </div>
  );
};