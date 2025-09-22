import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, TrendingUp, Clock, BarChart3 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface PredictionData {
  interval: string;
  error: number;
  avgError: number;
  time: string;
}

interface PredictionModalProps {
  isOpen: boolean;
  onClose: () => void;
  fileName: string;
}

const PredictionModal: React.FC<PredictionModalProps> = ({ isOpen, onClose, fileName }) => {
  const [predictionData, setPredictionData] = useState<PredictionData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedInterval, setSelectedInterval] = useState('15m');

  const intervals = [
    { value: '15m', label: '15 minutes', hours: 0.25 },
    { value: '30m', label: '30 minutes', hours: 0.5 },
    { value: '1h', label: '1 hour', hours: 1 },
    { value: '2h', label: '2 hours', hours: 2 },
    { value: '24h', label: '24 hours', hours: 24 },
  ];

  const generatePredictionData = () => {
    const data: PredictionData[] = [];
    const baseTime = new Date();
    baseTime.setDate(baseTime.getDate() + 8); // 8th day

    intervals.forEach((interval) => {
      // Generate realistic error values based on interval
      const baseError = Math.random() * 2 + 0.5; // 0.5 to 2.5 meters
      const intervalMultiplier = interval.hours > 1 ? 1 + (interval.hours - 1) * 0.1 : 1;
      const error = baseError * intervalMultiplier;
      const avgError = error * (0.8 + Math.random() * 0.4); // Average is typically lower

      data.push({
        interval: interval.value,
        error: Number(error.toFixed(3)),
        avgError: Number(avgError.toFixed(3)),
        time: interval.label,
      });
    });

    setPredictionData(data);
  };

  const startPrediction = () => {
    setIsLoading(true);
    // Simulate prediction processing time
    setTimeout(() => {
      generatePredictionData();
      setIsLoading(false);
    }, 3000);
  };

  useEffect(() => {
    if (isOpen) {
      startPrediction();
    }
  }, [isOpen]);

  const selectedData = predictionData.find(d => d.interval === selectedInterval);
  const chartData = predictionData.map(d => ({
    name: d.time,
    error: d.error,
    avgError: d.avgError,
  }));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className="bg-gray-900 rounded-2xl border border-blue-500/30 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-600/20 rounded-lg">
                  <Calendar className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">8th Day Error Prediction</h2>
                  <p className="text-gray-400">File: {fileName}</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 hover:bg-gray-700/50 rounded-lg transition-colors"
              >
                <X className="h-6 w-6 text-gray-400" />
              </motion.button>
            </div>

            {/* Content */}
            <div className="p-6">
              {isLoading ? (
                <div className="text-center py-12">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="mx-auto mb-4 w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full"
                  />
                  <h3 className="text-xl font-semibold text-white mb-2">Processing Prediction...</h3>
                  <p className="text-gray-400">Analyzing data for 8th day error prediction</p>
                  <div className="mt-6 max-w-md mx-auto">
                    <div className="flex justify-between text-sm text-gray-500 mb-2">
                      <span>Progress</span>
                      <span>Analyzing patterns...</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 3 }}
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Interval Selector */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4">Select Time Interval</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                      {intervals.map((interval) => (
                        <motion.button
                          key={interval.value}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setSelectedInterval(interval.value)}
                          className={`p-3 rounded-lg text-center transition-all duration-300 ${
                            selectedInterval === interval.value
                              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                              : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
                          }`}
                        >
                          <Clock className="h-5 w-5 mx-auto mb-1" />
                          <div className="font-medium text-sm">{interval.label}</div>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Selected Interval Details */}
                  {selectedData && (
                    <motion.div
                      key={selectedInterval}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                      <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
                        <div className="flex items-center space-x-3 mb-3">
                          <TrendingUp className="h-6 w-6 text-red-400" />
                          <h4 className="font-semibold text-white">Predicted Error</h4>
                        </div>
                        <div className="text-3xl font-bold text-red-400 mb-1">
                          {selectedData.error}m
                        </div>
                        <div className="text-sm text-gray-400">
                          At {selectedData.time} interval
                        </div>
                      </div>

                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-6">
                        <div className="flex items-center space-x-3 mb-3">
                          <BarChart3 className="h-6 w-6 text-blue-400" />
                          <h4 className="font-semibold text-white">Average Error</h4>
                        </div>
                        <div className="text-3xl font-bold text-blue-400 mb-1">
                          {selectedData.avgError}m
                        </div>
                        <div className="text-sm text-gray-400">
                          Historical average
                        </div>
                      </div>

                      <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6">
                        <div className="flex items-center space-x-3 mb-3">
                          <TrendingUp className="h-6 w-6 text-green-400" />
                          <h4 className="font-semibold text-white">Accuracy</h4>
                        </div>
                        <div className="text-3xl font-bold text-green-400 mb-1">
                          {(100 - (selectedData.error / selectedData.avgError) * 10).toFixed(1)}%
                        </div>
                        <div className="text-sm text-gray-400">
                          Prediction confidence
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Comparison Chart */}
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-lg font-semibold text-white mb-4">Error Comparison Across Intervals</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                          <XAxis 
                            dataKey="name" 
                            stroke="rgba(255,255,255,0.6)"
                            fontSize={12}
                          />
                          <YAxis 
                            stroke="rgba(255,255,255,0.6)"
                            fontSize={12}
                            label={{ value: 'Error (m)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: 'rgba(255,255,255,0.6)' } }}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: 'rgba(15, 23, 42, 0.95)',
                              border: '1px solid rgba(59, 130, 246, 0.3)',
                              borderRadius: '8px',
                              color: 'white',
                            }}
                          />
                          <Bar dataKey="error" fill="#ef4444" name="Predicted Error" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="avgError" fill="#3b82f6" name="Average Error" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Time Series Prediction */}
                  <div className="bg-gray-800/50 rounded-xl p-6 border border-gray-700/50">
                    <h3 className="text-lg font-semibold text-white mb-4">8th Day Error Timeline</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                          <XAxis 
                            dataKey="name" 
                            stroke="rgba(255,255,255,0.6)"
                            fontSize={12}
                          />
                          <YAxis 
                            stroke="rgba(255,255,255,0.6)"
                            fontSize={12}
                            label={{ value: 'Error (m)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: 'rgba(255,255,255,0.6)' } }}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: 'rgba(15, 23, 42, 0.95)',
                              border: '1px solid rgba(59, 130, 246, 0.3)',
                              borderRadius: '8px',
                              color: 'white',
                            }}
                          />
                          <Line
                            type="monotone"
                            dataKey="error"
                            stroke="#ef4444"
                            strokeWidth={3}
                            dot={{ r: 5, fill: '#ef4444' }}
                            name="Predicted Error"
                          />
                          <Line
                            type="monotone"
                            dataKey="avgError"
                            stroke="#3b82f6"
                            strokeWidth={3}
                            dot={{ r: 5, fill: '#3b82f6' }}
                            name="Average Error"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-xl p-6 border border-blue-500/30">
                    <h3 className="text-lg font-semibold text-white mb-3">Prediction Summary</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-gray-400 mb-2">Key Insights:</div>
                        <ul className="space-y-1 text-gray-300">
                          <li>• Highest error expected at 24h interval</li>
                          <li>• Most stable predictions at 15-30min intervals</li>
                          <li>• Average error increases with longer intervals</li>
                        </ul>
                      </div>
                      <div>
                        <div className="text-gray-400 mb-2">Recommendations:</div>
                        <ul className="space-y-1 text-gray-300">
                          <li>• Monitor closely during 2-24h periods</li>
                          <li>• Consider recalibration if errors exceed 2.5m</li>
                          <li>• Use shorter intervals for critical operations</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PredictionModal;