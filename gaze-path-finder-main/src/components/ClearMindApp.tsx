import React, { useState, useEffect } from 'react';
import { Eye, Settings, Brain, Zap } from 'lucide-react';
import { CalibrationSystem } from './CalibrationSystem';
import { OverlayWidget } from './OverlayWidget';
import { ClearMindSidebar } from './ClearMindSidebar';
import { SampleContent } from './SampleContent';
import { useEyeTracking } from '../hooks/useEyeTracking';
import { useTextAdaptation } from '../hooks/useTextAdaptation';

export const ClearMindApp: React.FC = () => {
  const [isCalibrated, setIsCalibrated] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [isTrackingActive, setIsTrackingActive] = useState(false);

  const {
    cognitiveLoad,
    isZonedOut,
    isConfused,
    gazeData,
    startTracking,
    stopTracking
  } = useEyeTracking(isCalibrated);

  const {
    textSettings,
    updateTextSettings,
    bionicReading,
    focusMode,
    highContrast
  } = useTextAdaptation();

  useEffect(() => {
    if (isCalibrated && !isTrackingActive) {
      startTracking();
      setIsTrackingActive(true);
    }
  }, [isCalibrated, isTrackingActive, startTracking]);

  const handleCalibrationComplete = () => {
    setIsCalibrated(true);
  };

  const toggleSidebar = () => {
    setShowSidebar(!showSidebar);
  };

  const toggleTracking = () => {
    if (isTrackingActive) {
      stopTracking();
      setIsTrackingActive(false);
    } else {
      startTracking();
      setIsTrackingActive(true);
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      focusMode ? 'cm-focus-mode' : ''
    } ${highContrast ? 'cm-high-contrast' : ''}`}>
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">ClearMind</h1>
                <p className="text-sm text-muted-foreground">AI-Powered Reading Accessibility</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {isCalibrated && (
                <div className="flex items-center space-x-2 text-sm">
                  <div className={`w-2 h-2 rounded-full ${
                    isTrackingActive ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                  <span className="text-muted-foreground">
                    {isTrackingActive ? 'Tracking Active' : 'Tracking Paused'}
                  </span>
                </div>
              )}
              
              <button
                onClick={toggleSidebar}
                className="p-2 rounded-lg hover:bg-accent transition-colors"
                aria-label="Open settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative">
        {!isCalibrated ? (
          <CalibrationSystem onComplete={handleCalibrationComplete} />
        ) : (
          <>
            <SampleContent 
              bionicReading={bionicReading}
              fontSize={textSettings.fontSize}
              isZonedOut={isZonedOut}
              isConfused={isConfused}
            />
            
            <OverlayWidget 
              cognitiveLoad={cognitiveLoad}
              isTrackingActive={isTrackingActive}
              onClick={toggleSidebar}
            />
            
            <ClearMindSidebar
              isOpen={showSidebar}
              onClose={() => setShowSidebar(false)}
              textSettings={textSettings}
              onTextSettingsChange={updateTextSettings}
              cognitiveLoad={cognitiveLoad}
              isTrackingActive={isTrackingActive}
              onToggleTracking={toggleTracking}
            />
          </>
        )}
      </main>

      {/* Zoned Out Overlay */}
      {isZonedOut && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="cm-ripple" style={{
            width: '200px',
            height: '200px',
            left: '50%',
            top: '50%',
            marginLeft: '-100px',
            marginTop: '-100px'
          }} />
          <div className="absolute bg-background/90 backdrop-blur-sm rounded-2xl p-6 text-center animate-fade-in-up">
            <Zap className="w-8 h-8 mx-auto mb-3 text-primary" />
            <h3 className="text-lg font-semibold mb-2">Wake up!</h3>
            <p className="text-muted-foreground">You seem to be zoning out. Take a quick break?</p>
          </div>
        </div>
      )}
    </div>
  );
};