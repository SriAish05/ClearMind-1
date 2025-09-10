import { useState, useEffect, useCallback, useRef } from 'react';

interface GazeData {
  x: number;
  y: number;
  timestamp: number;
}

interface UseEyeTrackingReturn {
  cognitiveLoad: number;
  isZonedOut: boolean;
  isConfused: boolean;
  gazeData: GazeData[];
  startTracking: () => void;
  stopTracking: () => void;
}

export const useEyeTracking = (isCalibrated: boolean): UseEyeTrackingReturn => {
  const [cognitiveLoad, setCognitiveLoad] = useState(2.5);
  const [isZonedOut, setIsZonedOut] = useState(false);
  const [isConfused, setIsConfused] = useState(false);
  const [gazeData, setGazeData] = useState<GazeData[]>([]);
  const [isTracking, setIsTracking] = useState(false);
  
  const lastGazeRef = useRef<GazeData | null>(null);
  const fixationStartRef = useRef<number | null>(null);
  const blinkCountRef = useRef(0);
  const trackingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const cognitiveUpdateRef = useRef<NodeJS.Timeout | null>(null);

  // Simulate eye-tracking data (in real implementation, this would use WebGazer.js)
  const generateSimulatedGazeData = useCallback((): GazeData => {
    const baseX = 400 + Math.sin(Date.now() / 1000) * 100;
    const baseY = 300 + Math.cos(Date.now() / 1500) * 80;
    
    // Add noise to simulate natural eye movement
    const x = baseX + (Math.random() - 0.5) * 40;
    const y = baseY + (Math.random() - 0.5) * 30;
    
    return {
      x,
      y,
      timestamp: Date.now()
    };
  }, []);

  // Calculate cognitive load based on gaze patterns
  const calculateCognitiveLoad = useCallback((recentGazeData: GazeData[]) => {
    if (recentGazeData.length < 10) return 2.5;

    let fixationCount = 0;
    let regressionCount = 0;
    let totalDistance = 0;
    let rapidMovements = 0;

    for (let i = 1; i < recentGazeData.length; i++) {
      const prev = recentGazeData[i - 1];
      const curr = recentGazeData[i];
      
      const distance = Math.sqrt(
        Math.pow(curr.x - prev.x, 2) + Math.pow(curr.y - prev.y, 2)
      );
      
      totalDistance += distance;
      
      // Detect fixations (low movement)
      if (distance < 30) {
        fixationCount++;
      }
      
      // Detect rapid movements (high cognitive load indicator)
      if (distance > 100) {
        rapidMovements++;
      }
      
      // Detect regressions (backward eye movements in reading)
      if (curr.x < prev.x - 50 && Math.abs(curr.y - prev.y) < 30) {
        regressionCount++;
      }
    }

    // Calculate load score (1-10)
    const avgMovement = totalDistance / (recentGazeData.length - 1);
    const fixationRatio = fixationCount / recentGazeData.length;
    const regressionRatio = regressionCount / recentGazeData.length;
    const rapidMovementRatio = rapidMovements / recentGazeData.length;

    let load = 2.5; // baseline
    
    // High fixation ratio suggests difficulty
    load += fixationRatio * 3;
    
    // Regressions indicate confusion or difficulty
    load += regressionRatio * 4;
    
    // Rapid movements suggest stress or confusion
    load += rapidMovementRatio * 2;
    
    // Very low movement might indicate zoning out
    if (avgMovement < 20) {
      load += 1.5;
    }

    return Math.max(1, Math.min(10, load));
  }, []);

  // Detect zoned out state (prolonged fixation)
  const detectZonedOut = useCallback((currentGaze: GazeData) => {
    if (!lastGazeRef.current) {
      lastGazeRef.current = currentGaze;
      fixationStartRef.current = currentGaze.timestamp;
      return false;
    }

    const distance = Math.sqrt(
      Math.pow(currentGaze.x - lastGazeRef.current.x, 2) +
      Math.pow(currentGaze.y - lastGazeRef.current.y, 2)
    );

    // If the gaze hasn't moved much, we might be fixating
    if (distance < 50) {
      if (fixationStartRef.current && 
          currentGaze.timestamp - fixationStartRef.current > 3000) { // 3 seconds
        return true;
      }
    } else {
      // Reset fixation timer if we moved significantly
      fixationStartRef.current = currentGaze.timestamp;
      lastGazeRef.current = currentGaze;
    }

    return false;
  }, []);

  // Simulate blink detection (in real implementation, this would be from WebGazer)
  const simulateBlinkDetection = useCallback(() => {
    // Random blink simulation - higher frequency when confused
    const blinkProbability = isConfused ? 0.3 : 0.1;
    
    if (Math.random() < blinkProbability) {
      blinkCountRef.current++;
      
      // Reset blink count every 10 seconds
      setTimeout(() => {
        blinkCountRef.current = Math.max(0, blinkCountRef.current - 1);
      }, 10000);
      
      // If more than 5 blinks in 10 seconds, indicate confusion
      return blinkCountRef.current > 5;
    }
    
    return false;
  }, [isConfused]);

  // Main tracking loop
  useEffect(() => {
    if (isTracking && isCalibrated) {
      trackingIntervalRef.current = setInterval(() => {
        const newGazeData = generateSimulatedGazeData();
        
        setGazeData(prevData => {
          const updatedData = [...prevData, newGazeData];
          // Keep only last 100 data points for performance
          return updatedData.slice(-100);
        });

        // Detect zoned out state
        const zonedOut = detectZonedOut(newGazeData);
        setIsZonedOut(zonedOut);

        // Detect confusion through simulated blink pattern
        const confused = simulateBlinkDetection();
        setIsConfused(confused);

        // Clear zoned out state after showing it
        if (zonedOut) {
          setTimeout(() => setIsZonedOut(false), 3000);
        }
        
        // Clear confused state after showing it
        if (confused) {
          setTimeout(() => setIsConfused(false), 5000);
        }
      }, 100); // 10 Hz sampling rate

      // Update cognitive load every 2 seconds
      cognitiveUpdateRef.current = setInterval(() => {
        setGazeData(currentGazeData => {
          const recentData = currentGazeData.slice(-20); // Last 2 seconds
          const newLoad = calculateCognitiveLoad(recentData);
          setCognitiveLoad(newLoad);
          return currentGazeData;
        });
      }, 2000);

      return () => {
        if (trackingIntervalRef.current) {
          clearInterval(trackingIntervalRef.current);
        }
        if (cognitiveUpdateRef.current) {
          clearInterval(cognitiveUpdateRef.current);
        }
      };
    }
  }, [isTracking, isCalibrated, generateSimulatedGazeData, calculateCognitiveLoad, detectZonedOut, simulateBlinkDetection]);

  const startTracking = useCallback(() => {
    if (isCalibrated) {
      setIsTracking(true);
      console.log('Eye tracking started');
    }
  }, [isCalibrated]);

  const stopTracking = useCallback(() => {
    setIsTracking(false);
    setIsZonedOut(false);
    setIsConfused(false);
    
    if (trackingIntervalRef.current) {
      clearInterval(trackingIntervalRef.current);
    }
    if (cognitiveUpdateRef.current) {
      clearInterval(cognitiveUpdateRef.current);
    }
    
    console.log('Eye tracking stopped');
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (trackingIntervalRef.current) {
        clearInterval(trackingIntervalRef.current);
      }
      if (cognitiveUpdateRef.current) {
        clearInterval(cognitiveUpdateRef.current);
      }
    };
  }, []);

  return {
    cognitiveLoad,
    isZonedOut,
    isConfused,
    gazeData,
    startTracking,
    stopTracking
  };
};
