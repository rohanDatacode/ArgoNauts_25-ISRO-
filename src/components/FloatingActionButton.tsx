import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Upload } from 'lucide-react';

const FloatingActionButton: React.FC = () => {
  const handleUploadClick = () => {
    // Scroll to dashboard first
    const dashboardElement = document.getElementById('dashboard');
    if (dashboardElement) {
      dashboardElement.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Then trigger file upload after a short delay
    setTimeout(() => {
      const fileInput = document.getElementById('csv-upload') as HTMLInputElement;
      if (fileInput) {
        fileInput.click();
      }
    }, 500);
  };

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
      whileHover={{ scale: 1.1, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.4)' }}
      whileTap={{ scale: 0.9 }}
      onClick={handleUploadClick}
      className="fixed bottom-8 right-8 z-40 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all duration-300"
    >
      <div className="flex items-center space-x-2">
        <Upload className="h-6 w-6" />
        <span className="hidden sm:block font-medium">Upload Data</span>
      </div>
      
      {/* Ripple Effect */}
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute inset-0 rounded-full bg-blue-400"
      />
    </motion.button>
  );
};

export default FloatingActionButton;