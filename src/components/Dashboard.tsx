import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, ScatterChart, Scatter, Area, AreaChart } from 'recharts';
import { Upload, Download, Settings, Activity, TrendingUp, AlertCircle, CheckCircle, FileText, Calendar } from 'lucide-react';
import { generateTimeSeriesData, generateDistributionData, satelliteOptions, horizonOptions, ErrorData, DistributionData } from '../utils/dummyData';
import PredictionModal from './PredictionModal';

const Dashboard: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState<'LSTM' | 'Transformer' | 'GP'>('LSTM');
  const [selectedSatellite, setSelectedSatellite] = useState(satelliteOptions[0].value);
  const [selectedHorizon, setSelectedHorizon] = useState(horizonOptions[2].value);
  const [timeSeriesData, setTimeSeriesData] = useState<ErrorData[]>([]);
  const [distributionData, setDistributionData] = useState<DistributionData[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [showExplainability, setShowExplainability] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [showPredictionModal, setShowPredictionModal] = useState(false);

  useEffect(() => {
    setTimeSeriesData(generateTimeSeriesData(selectedModel));
    setDistributionData(generateDistributionData());
  }, [selectedModel]);

  const handleFileUpload = (event?: React.ChangeEvent<HTMLInputElement>) => {
    if (event && event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
        setUploadedFile(file);
        processFileUpload();
      } else {
        alert('Please upload a CSV file');
        return;
      }
    } else {
      // Fallback for the existing button click
      processFileUpload();
    }
  };

  const processFileUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setTimeSeriesData(generateTimeSeriesData(selectedModel));
      if (uploadedFile) {
        setShowPredictionModal(true);
      }
    }, 2000);
  };

  const handleExport = () => {
    const csvContent = `time,actual,predicted,confidence_lower,confidence_upper\n${timeSeriesData
      .map(row => `${row.time},${row.actual},${row.predicted},${row.confidence_lower},${row.confidence_upper}`)
      .join('\n')}`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gnss_predictions_${selectedModel.toLowerCase()}.csv`;
    a.click();
  };

  const insightCards = [
    {
      title: 'Error Distribution',
      value: '92% Gaussian-like',
      icon: TrendingUp,
      color: 'text-green-400',
      bg: 'bg-green-500/10',
      description: 'Error distribution follows normal pattern'
    },
    {
      title: 'Confidence Coverage',
      value: '87% within 95% CI',
      icon: CheckCircle,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      description: 'Confidence intervals are well calibrated'
    },
    {
      title: 'Prediction Accuracy',
      value: `${selectedModel === 'GP' ? '94.2' : selectedModel === 'Transformer' ? '96.8' : '95.4'}%`,
      icon: Activity,
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
      description: 'Overall model performance metric'
    },
    {
      title: 'Risk Level',
      value: 'Low',
      icon: AlertCircle,
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/10',
      description: 'Current prediction reliability'
    }
  ];

  return (
    <section id="dashboard" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Prediction Dashboard
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Real-time GNSS error prediction and analysis with advanced AI models
          </p>
        </motion.div>

        {/* Control Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8"
        >
          {/* Data Upload */}
          <div className="lg:col-span-1">
            <div className="w-full h-full bg-gray-800/50 backdrop-blur-md rounded-xl border border-blue-500/20 p-6 hover:border-blue-400/40 transition-all duration-300">
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="hidden"
                id="csv-upload"
                disabled={isUploading}
              />
              <motion.label
                htmlFor="csv-upload"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex flex-col items-center justify-center space-y-3 h-full cursor-pointer ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isUploading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Settings className="h-8 w-8 text-blue-400" />
                  </motion.div>
                ) : uploadedFile ? (
                  <FileText className="h-8 w-8 text-green-400" />
                ) : (
                  <Upload className="h-8 w-8 text-blue-400" />
                )}
                <div className="text-center">
                  <div className="font-semibold text-white">
                    {isUploading ? 'Processing...' : uploadedFile ? uploadedFile.name : 'Upload CSV Data'}
                  </div>
                  <div className="text-sm text-gray-400">
                    {uploadedFile ? 'Click to change file' : 'CSV files supported'}
                  </div>
                  {uploadedFile && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => {
                        e.preventDefault();
                        setShowPredictionModal(true);
                      }}
                      className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
                    >
                      <Calendar className="h-4 w-4" />
                      <span>Predict 8th Day</span>
                    </motion.button>
                  )}
                </div>
              </motion.label>
            </div>
          </div>

          {/* Quick Upload Button (Alternative) */}
          {!uploadedFile && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => document.getElementById('csv-upload')?.click()}
              disabled={isUploading}
              className="lg:hidden w-full bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-xl p-4 hover:bg-blue-600/30 transition-all duration-300 disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <Upload className="h-5 w-5" />
              <span>Upload CSV File</span>
            </motion.button>
          )}

          {/* Model Selection */}
          <div className="bg-gray-800/50 backdrop-blur-md rounded-xl border border-blue-500/20 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Model Type</h3>
            <div className="space-y-2">
              {['LSTM', 'Transformer', 'GP'].map((model) => (
                <motion.button
                  key={model}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedModel(model as any)}
                  className={`w-full p-3 rounded-lg text-left transition-all duration-300 ${
                    selectedModel === model
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
                  }`}
                >
                  <div className="font-medium">{model}</div>
                  <div className="text-sm opacity-75">
                    {model === 'LSTM' && 'Long Short-Term Memory'}
                    {model === 'Transformer' && 'Attention-based model'}
                    {model === 'GP' && 'Gaussian Process'}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Satellite Selection */}
          <div className="bg-gray-800/50 backdrop-blur-md rounded-xl border border-blue-500/20 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Satellite</h3>
            <select
              value={selectedSatellite}
              onChange={(e) => setSelectedSatellite(e.target.value)}
              className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-blue-400 focus:outline-none"
            >
              {satelliteOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Horizon Selection */}
          <div className="bg-gray-800/50 backdrop-blur-md rounded-xl border border-blue-500/20 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Prediction Horizon</h3>
            <select
              value={selectedHorizon}
              onChange={(e) => setSelectedHorizon(e.target.value)}
              className="w-full bg-gray-700/50 border border-gray-600 rounded-lg px-4 py-2 text-white focus:border-blue-400 focus:outline-none"
            >
              {horizonOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Main Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gray-800/50 backdrop-blur-md rounded-2xl border border-blue-500/20 p-8 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-white">Error Forecast Visualization</h3>
            <div className="flex space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowExplainability(!showExplainability)}
                className="px-4 py-2 bg-purple-600/20 text-purple-400 border border-purple-500/30 rounded-lg hover:bg-purple-600/30 transition-all duration-300"
              >
                Explainability
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleExport}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-lg hover:bg-blue-600/30 transition-all duration-300"
              >
                <Download className="h-4 w-4" />
                <span>Export CSV</span>
              </motion.button>
            </div>
          </div>

          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeriesData}>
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
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    border: '1px solid rgba(59, 130, 246, 0.3)',
                    borderRadius: '12px',
                    color: 'white',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="confidence_upper"
                  stackId="1"
                  stroke="none"
                  fill="rgba(34, 197, 94, 0.1)"
                />
                <Area
                  type="monotone"
                  dataKey="confidence_lower"
                  stackId="1"
                  stroke="none"
                  fill="rgba(34, 197, 94, 0.1)"
                />
                <Line
                  type="monotone"
                  dataKey="actual"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#3b82f6' }}
                  name="Actual Error"
                />
                <Line
                  type="monotone"
                  dataKey="predicted"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#10b981' }}
                  name="Predicted Error"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Insights Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {insightCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ y: -5, scale: 1.02 }}
                className={`${card.bg} backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:border-white/20 transition-all duration-300`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl ${card.bg}`}>
                    <IconComponent className={`h-6 w-6 ${card.color}`} />
                  </div>
                </div>
                <div className={`text-2xl font-bold ${card.color} mb-2`}>
                  {card.value}
                </div>
                <div className="text-white font-semibold mb-1">{card.title}</div>
                <div className="text-sm text-gray-400">{card.description}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Distribution Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-800/50 backdrop-blur-md rounded-2xl border border-blue-500/20 p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-6">Error Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={distributionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="value" stroke="rgba(255,255,255,0.6)" fontSize={12} />
                  <YAxis stroke="rgba(255,255,255,0.6)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      borderRadius: '8px',
                      color: 'white',
                    }}
                  />
                  <Bar dataKey="frequency" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="bg-gray-800/50 backdrop-blur-md rounded-2xl border border-blue-500/20 p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-6">Q-Q Plot</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart data={distributionData.map((d, i) => ({ x: d.value, y: d.value + (Math.random() - 0.5) * 0.2 }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="x" stroke="rgba(255,255,255,0.6)" fontSize={12} />
                  <YAxis dataKey="y" stroke="rgba(255,255,255,0.6)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.95)',
                      border: '1px solid rgba(59, 130, 246, 0.3)',
                      borderRadius: '8px',
                      color: 'white',
                    }}
                  />
                  <Scatter dataKey="y" fill="#06b6d4" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Explainability Panel */}
        <AnimatePresence>
          {showExplainability && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-8 bg-gray-800/50 backdrop-blur-md rounded-2xl border border-purple-500/20 p-8"
            >
              <h3 className="text-2xl font-semibold text-white mb-6">Model Explainability</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">Feature Importance</h4>
                  <div className="space-y-3">
                    {[
                      { name: 'Satellite Position', value: 85 },
                      { name: 'Atmospheric Delay', value: 72 },
                      { name: 'Clock Bias', value: 58 },
                      { name: 'Multipath', value: 43 },
                      { name: 'Ionosphere', value: 36 },
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-gray-300">{feature.name}</span>
                        <div className="flex items-center space-x-3">
                          <div className="w-20 h-2 bg-gray-700 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${feature.value}%` }}
                              transition={{ duration: 1, delay: index * 0.1 }}
                              className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                            />
                          </div>
                          <span className="text-sm text-gray-400 w-8">{feature.value}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-purple-400 mb-4">Attention Weights</h4>
                  <div className="bg-gray-700/30 rounded-xl p-4">
                    <div className="text-center text-gray-400 py-8">
                      Attention visualization would appear here
                      <div className="mt-4 grid grid-cols-10 gap-1">
                        {Array.from({ length: 50 }).map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: Math.random() * 0.8 + 0.2 }}
                            transition={{ duration: 0.5, delay: i * 0.02 }}
                            className={`h-3 w-3 rounded ${
                              Math.random() > 0.7 ? 'bg-purple-500' : 'bg-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Prediction Modal */}
        <PredictionModal
          isOpen={showPredictionModal}
          onClose={() => setShowPredictionModal(false)}
          fileName={uploadedFile?.name || 'sample_data.csv'}
        />
      </div>
    </section>
  );
};

export default Dashboard;