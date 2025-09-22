import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import Insights from './components/Insights';
import About from './components/About';
import FloatingActionButton from './components/FloatingActionButton';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      <Navigation isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      
      <main>
        <Hero />
        <Dashboard />
        <Insights />
        <About />
      </main>
      
      <FloatingActionButton />
      
      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gray-950 border-t border-gray-800 py-12"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              GNSS.AI
            </div>
            <p className="text-gray-400 mb-6">
              Next-Generation AI for GNSS Error Prediction
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-500">
              <span>© 2025 GNSS.AI. All rights reserved.</span>
              <span>•</span>
              <span>Privacy Policy</span>
              <span>•</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}

export default App;