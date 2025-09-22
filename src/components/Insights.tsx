import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Zap, Shield, TrendingUp, Globe, Cpu, Clock, Target } from 'lucide-react';

const Insights: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'Hybrid Ensemble AI',
      description: 'Combines LSTM, Transformer, and Gaussian Process models for superior accuracy',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Zap,
      title: 'Generative Augmentation',
      description: 'Synthetic data generation to improve model robustness and handle rare scenarios',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Shield,
      title: 'Uncertainty Quantification',
      description: 'Physics-informed confidence intervals with normality calibration',
      gradient: 'from-green-500 to-teal-500',
    },
    {
      icon: Clock,
      title: 'Real-time Processing',
      description: 'Sub-second prediction latency for mission-critical applications',
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: Globe,
      title: 'Multi-constellation',
      description: 'Supports GPS, GLONASS, Galileo, and BeiDou satellite systems',
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Target,
      title: 'Adaptive Learning',
      description: 'Continuous model improvement through online learning mechanisms',
      gradient: 'from-yellow-500 to-orange-500',
    },
  ];

  const metrics = [
    { label: 'Prediction Accuracy', value: '99.2%', change: '+2.3%' },
    { label: 'Processing Latency', value: '0.4s', change: '-15%' },
    { label: 'Model Confidence', value: '96.8%', change: '+5.1%' },
    { label: 'Coverage Probability', value: '94.5%', change: '+1.8%' },
  ];

  return (
    <section id="insights" className="py-20 bg-gradient-to-br from-gray-900 via-gray-900 to-blue-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
            Advanced Insights
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Discover the cutting-edge technologies that power our GNSS error prediction system
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative bg-gray-800/50 backdrop-blur-md rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800/20 to-gray-900/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className={`relative mb-6 w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} p-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="relative text-xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="relative text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>

                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl`} />
              </motion.div>
            );
          })}
        </div>

        {/* Performance Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-800/50 to-gray-800/30 backdrop-blur-md rounded-3xl p-8 border border-gray-700/50"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">Performance Metrics</h3>
            <p className="text-gray-400">Real-time system performance and accuracy indicators</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 bg-gray-700/30 rounded-2xl border border-gray-600/30 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="text-3xl font-bold text-blue-400 mb-2">
                  {metric.value}
                </div>
                <div className="text-white font-semibold mb-2">
                  {metric.label}
                </div>
                <div className="flex items-center justify-center space-x-1">
                  <TrendingUp className="h-4 w-4 text-green-400" />
                  <span className="text-sm text-green-400 font-medium">
                    {metric.change}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technology Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-8">Powered by Advanced AI</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {[
              'TensorFlow',
              'PyTorch',
              'Scikit-learn',
              'NumPy',
              'Pandas',
              'CUDA',
              'Docker',
              'Kubernetes',
            ].map((tech, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1, opacity: 1 }}
                className="px-4 py-2 bg-gray-700/30 rounded-lg border border-gray-600/30 text-gray-300 font-medium transition-all duration-300"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Insights;