import { motion } from 'framer-motion';
import { Send, ArrowRight } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';

const floatingAnimation = {
  y: ['-10px', '10px'],
  transition: {
    duration: 2,
    repeat: Infinity,
    repeatType: 'reverse',
    ease: 'easeInOut'
  }
};

export default function Home() {
  return (
    <div className="min-h-screen flex items-center">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4"
            >
              <h2 className="text-xl text-gray-300">Hi, I am</h2>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-8xl font-bold mb-8"
            >
              <AnimatedText
                text="RITHIK"
                className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-purple-500 to-blue-500"
              />
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-2xl"
            >
              <h2 className="text-5xl font-light mb-6">
                <AnimatedText text="DESIGN WORK," element="div" delay={0.6} />
                <AnimatedText text="THE EFFICIENT WAY" element="div" delay={0.8} />
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                <AnimatedText
                  text="I provide innovative design solutions for technology firms and emerging businesses weary of the typical aesthetic methodology."
                  delay={1}
                  element="span"
                />
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4"
            >
              <div className="relative flex-1 max-w-md w-full">
                <input
                  type="email"
                  placeholder="your email here"
                  className="w-full bg-white/5 backdrop-blur-sm border border-gray-700 rounded-full px-6 py-3 focus:outline-none focus:border-red-500 transition-all hover:bg-white/10"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-600 p-2 rounded-full hover:bg-red-700 transition-all hover:scale-110">
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 transition-all flex items-center space-x-2 w-full sm:w-auto justify-center"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="relative hidden md:block"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-purple-500/20 rounded-full blur-3xl" />
            <motion.div
              animate={floatingAnimation}
              className="relative"
            >
              <div className="w-[400px] h-[400px] rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=800&h=800"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}