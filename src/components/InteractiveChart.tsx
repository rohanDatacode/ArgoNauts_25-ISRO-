import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Area, AreaChart, ResponsiveContainer } from 'recharts';
import { ToggleLeft as Toggle, Zap, Brain, Target } from 'lucide-react';

interface ChartData {
  time: string;
  error: number;
  prediction: number;
}

const InteractiveChart: React.FC = () => {
  const [features, setFeatures] = useState({
    hybrid: false,
    generative: false,
    normality: false,
  });

  const [chartData, setChartData] = useState<ChartData[]>([]);

  const generateData = () => {
    const data: ChartData[] = [];
    const points = 20;

    for (let i = 0; i < points; i++) {
      const time = `${i * 5}m`;
      let error = Math.sin(i / 3) * 2 + Math.random() * 0.5;
      let prediction = error + (Math.random() - 0.5) * 0.4;

      // Apply feature effects
      if (features.hybrid) {
        prediction *= 0.9; // Better accuracy
      }
      if (features.generative) {
        prediction += Math.sin(i / 2) * 0.1; // More pattern awareness
      }
      if (features.normality) {
        prediction = prediction * 0.95 + error * 0.05; // Calibrated uncertainty
      }

      data.push({
        time,
        error: Number(error.toFixed(3)),
        prediction: Number(prediction.toFixed(3)),
      });
    }

    setChartData(data);
  };

  useEffect(() => {
    generateData();
  }, [features]);

  const toggleFeature = (feature: keyof typeof features) => {
    setFeatures((prev) => ({ ...prev, [feature]: !prev[feature] }));
  };

  const featureConfig = [
    {
      key: 'hybrid' as const,
      label: 'Hybrid Ensemble',
      icon: Brain,
      color: 'from-blue-500 to-cyan-500',
      description: 'Combines multiple AI models',
    },
    {
      key: 'generative' as const,
      label: 'Generative Augmentation',
      icon: Zap,
      color: 'from-purple-500 to-pink-500',
      description: 'Synthetic data enhancement',
    },
    {
      key: 'normality' as const,
      label: 'Normality Calibration',
      icon: Target,
      color: 'from-green-500 to-teal-500',
      description: 'Uncertainty quantification',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 border border-blue-500/20"
    >
      <h3 className="text-xl font-semibold mb-6 text-white">Live Prediction Demo</h3>
      
      {/* Feature Toggles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {featureConfig.map((feature) => {
          const IconComponent = feature.icon;
          return (
            <motion.button
              key={feature.key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleFeature(feature.key)}
              className={`relative p-4 rounded-xl transition-all duration-300 ${
                features[feature.key]
                  ? `bg-gradient-to-r ${feature.color} text-white shadow-lg`
                  : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <IconComponent className="h-5 w-5" />
                <div className="text-left">
                  <div className="font-medium text-sm">{feature.label}</div>
                  <div className="text-xs opacity-75">{feature.description}</div>
                </div>
              </div>
              <motion.div
                className={`absolute top-2 right-2 w-4 h-4 rounded-full ${
                  features[feature.key] ? 'bg-white/30' : 'bg-gray-500'
                }`}
                animate={{ scale: features[feature.key] ? 1.2 : 1 }}
              />
            </motion.button>
          );
        })}
      </div>

      {/* Chart */}
      <AnimatePresence mode="wait">
        <motion.div
          key={JSON.stringify(features)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="h-64"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="time" 
                stroke="rgba(255,255,255,0.6)"
                fontSize={12}
              />
              <YAxis 
                stroke="rgba(255,255,255,0.6)"
                fontSize={12}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  borderRadius: '8px',
                  color: 'white',
                }}
              />
              <Line
                type="monotone"
                dataKey="error"
                stroke="#ef4444"
                strokeWidth={2}
                dot={{ r: 3, fill: '#ef4444' }}
                name="Actual Error"
              />
              <Line
                type="monotone"
                dataKey="prediction"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ r: 3, fill: '#10b981' }}
                name="AI Prediction"
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </AnimatePresence>

      {/* Stats */}
      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div className="bg-gray-700/30 rounded-lg p-3">
          <div className="text-2xl font-bold text-green-400">
            {Object.values(features).filter(Boolean).length * 15 + 70}%
          </div>
          <div className="text-xs text-gray-400">Accuracy</div>
        </div>
        <div className="bg-gray-700/30 rounded-lg p-3">
          <div className="text-2xl font-bold text-blue-400">
            {(Object.values(features).filter(Boolean).length * 0.1 + 0.3).toFixed(1)}s
          </div>
          <div className="text-xs text-gray-400">Latency</div>
        </div>
        <div className="bg-gray-700/30 rounded-lg p-3">
          <div className="text-2xl font-bold text-purple-400">
            {Object.values(features).filter(Boolean).length * 5 + 85}%
          </div>
          <div className="text-xs text-gray-400">Confidence</div>
        </div>
      </div>
    </motion.div>
  );
};

export default InteractiveChart;