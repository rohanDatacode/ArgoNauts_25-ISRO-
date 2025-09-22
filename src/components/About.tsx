import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Globe, Zap, Mail, Phone, MapPin } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Users, value: '50+', label: 'Satellites Monitored' },
    { icon: Globe, value: '99.9%', label: 'Uptime Reliability' },
    { icon: Zap, value: '<0.5s', label: 'Response Time' },
    { icon: Award, value: '15+', label: 'Patents Filed' },
  ];

  const team = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Chief AI Scientist',
      expertise: 'Machine Learning, Signal Processing',
      gradient: 'from-blue-500 to-purple-500',
    },
    {
      name: 'Dr. Michael Rodriguez',
      role: 'GNSS Systems Expert',
      expertise: 'Satellite Navigation, Atmospheric Modeling',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Dr. Emily Zhang',
      role: 'Data Science Lead',
      expertise: 'Statistical Modeling, Uncertainty Quantification',
      gradient: 'from-green-500 to-teal-500',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            About GNSS.AI
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Pioneering the future of satellite navigation with cutting-edge AI technology
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 backdrop-blur-md rounded-3xl p-8 mb-16 border border-blue-500/20"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-white mb-6">Our Mission</h3>
            <p className="text-lg text-gray-300 leading-relaxed">
              We are dedicated to revolutionizing GNSS accuracy through advanced artificial intelligence. 
              Our hybrid, uncertainty-aware, physics-informed AI system represents the next generation 
              of satellite navigation technology, delivering unprecedented precision and reliability for 
              mission-critical applications across industries.
            </p>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="text-center p-6 bg-gray-800/50 backdrop-blur-md rounded-2xl border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="mx-auto mb-4 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center">
                  <IconComponent className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-blue-400 mb-2">{stat.value}</div>
                <div className="text-gray-300 font-medium">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-center text-white mb-12">Our Expert Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 text-center"
              >
                <div className={`mx-auto mb-6 w-20 h-20 bg-gradient-to-r ${member.gradient} rounded-full flex items-center justify-center text-2xl font-bold text-white`}>
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{member.name}</h4>
                <div className="text-blue-400 font-semibold mb-3">{member.role}</div>
                <p className="text-gray-400 text-sm">{member.expertise}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>
            <p className="text-gray-400 mb-8">
              Ready to revolutionize your navigation systems? Contact our team to learn more 
              about our cutting-edge GNSS error prediction solutions.
            </p>
            
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'rohanverma@isro.org' },
                { icon: Phone, label: 'Phone', value: '+91-9754513402' },
                { icon: MapPin, label: 'Mumbai', value: 'ISRO , CA' },
              ].map((contact, index) => {
                const IconComponent = contact.icon;
                return (
                  <div key={index} className="flex items-center space-x-3 text-gray-300">
                    <div className="w-10 h-10 bg-blue-600/20 rounded-lg flex items-center justify-center">
                      <IconComponent className="h-5 w-5 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">{contact.label}</div>
                      <div className="font-medium">{contact.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
            >
              <h4 className="text-2xl font-bold mb-4">Ready to Get Started?</h4>
              <p className="mb-6">
                Experience the future of GNSS error prediction with our advanced AI solution.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-white text-blue-600 font-semibold py-4 rounded-xl hover:bg-gray-100 transition-colors duration-300"
              >
                Schedule a Demo
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;