import React, { useEffect, useRef, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface CognitiveLoadChartProps {
  currentLoad: number;
}

export const CognitiveLoadChart: React.FC<CognitiveLoadChartProps> = ({ currentLoad }) => {
  const [loadHistory, setLoadHistory] = useState<number[]>([]);
  const [timestamps, setTimestamps] = useState<string[]>([]);

  // Update chart data when new cognitive load value comes in
  useEffect(() => {
    const now = new Date();
    const timeLabel = now.toLocaleTimeString('en-US', { 
      hour12: false, 
      minute: '2-digit', 
      second: '2-digit' 
    });

    setLoadHistory(prev => {
      const newHistory = [...prev, currentLoad];
      // Keep only last 100 data points
      return newHistory.slice(-100);
    });

    setTimestamps(prev => {
      const newTimestamps = [...prev, timeLabel];
      return newTimestamps.slice(-100);
    });
  }, [currentLoad]);

  const chartData = {
    labels: timestamps,
    datasets: [
      {
        label: 'Cognitive Load',
        data: loadHistory,
        borderColor: 'hsl(var(--primary))',
        backgroundColor: 'hsl(var(--primary) / 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4,
      },
    ],
  };

  const chartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index',
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'hsl(var(--popover))',
        titleColor: 'hsl(var(--popover-foreground))',
        bodyColor: 'hsl(var(--popover-foreground))',
        borderColor: 'hsl(var(--border))',
        borderWidth: 1,
        callbacks: {
          label: function(context) {
            return `Load: ${context.parsed.y.toFixed(1)}/10`;
          },
        },
      },
    },
    scales: {
      x: {
        display: true,
        grid: {
          color: 'hsl(var(--border))',
        },
        ticks: {
          color: 'hsl(var(--muted-foreground))',
          maxTicksLimit: 6,
        },
      },
      y: {
        display: true,
        min: 0,
        max: 10,
        grid: {
          color: 'hsl(var(--border))',
        },
        ticks: {
          color: 'hsl(var(--muted-foreground))',
          stepSize: 2,
        },
      },
    },
    elements: {
      point: {
        backgroundColor: 'hsl(var(--primary))',
        borderColor: 'hsl(var(--primary-foreground))',
      },
    },
  };

  const getLoadStatus = (load: number) => {
    if (load <= 3) return { status: 'Low', color: 'text-green-600', description: 'Relaxed reading' };
    if (load <= 6) return { status: 'Medium', color: 'text-yellow-600', description: 'Focused reading' };
    return { status: 'High', color: 'text-red-600', description: 'Intense concentration' };
  };

  const loadStatus = getLoadStatus(currentLoad);

  return (
    <div className="space-y-4">
      {/* Current Status */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium">Current Load</div>
          <div className={`text-lg font-bold ${loadStatus.color}`}>
            {currentLoad.toFixed(1)}/10 - {loadStatus.status}
          </div>
        </div>
        <div className="text-right text-xs text-muted-foreground">
          <div>{loadStatus.description}</div>
          <div>{loadHistory.length} data points</div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-32 w-full">
        {loadHistory.length > 1 ? (
          <Line data={chartData} options={chartOptions} />
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
            <div className="text-center">
              <div className="mb-2">📊</div>
              <div>Collecting data...</div>
              <div className="text-xs">Chart will appear after a few readings</div>
            </div>
          </div>
        )}
      </div>

      {/* Statistics */}
      {loadHistory.length > 0 && (
        <div className="grid grid-cols-3 gap-3 text-center text-xs">
          <div className="p-2 bg-accent rounded">
            <div className="font-medium text-green-600">
              {Math.min(...loadHistory).toFixed(1)}
            </div>
            <div className="text-muted-foreground">Min</div>
          </div>
          <div className="p-2 bg-accent rounded">
            <div className="font-medium text-blue-600">
              {(loadHistory.reduce((a, b) => a + b, 0) / loadHistory.length).toFixed(1)}
            </div>
            <div className="text-muted-foreground">Avg</div>
          </div>
          <div className="p-2 bg-accent rounded">
            <div className="font-medium text-red-600">
              {Math.max(...loadHistory).toFixed(1)}
            </div>
            <div className="text-muted-foreground">Max</div>
          </div>
        </div>
      )}
    </div>
  );
};
