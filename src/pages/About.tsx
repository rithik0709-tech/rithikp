import { motion } from 'framer-motion';
import { Instagram, Twitter, Facebook, Linkedin } from 'lucide-react';
import Typewriter from 'typewriter-effect';

const skills = [
  "AI Development",
  "Web Design",
  "UI/UX Design",
  "Data Analysis",
  "3D Animation"
];

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-12 relative z-10">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <h2 className="text-xl text-gray-400 mb-4">About Me</h2>
              <div className="text-8xl font-bold mb-8">
                <Typewriter
                  options={{
                    strings: ['RITHIK'],
                    autoStart: true,
                    loop: true,
                    deleteSpeed: 150,
                    delay: 100,
                  }}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-12"
            >
              <h2 className="text-5xl font-light mb-6">
                CRAFTING DIGITAL
                <br />
                EXPERIENCES
              </h2>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl">
                A driven third-year student and passionate freelancer, blending innovation 
                and creativity to craft impactful digital experiences.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12"
            >
              <div className="space-y-6">
                <h3 className="text-2xl font-light mb-4">SKILLS</h3>
                <div className="space-y-4">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                      className="flex items-center space-x-3"
                    >
                      <div className="w-2 h-2 bg-red-500 rounded-full" />
                      <span className="text-gray-300 text-lg">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-2xl font-light mb-4">INTERESTS</h3>
                <p className="text-gray-400 leading-relaxed text-lg">
                  Passionate about emerging technologies, creative coding, and digital art. 
                  Always exploring new ways to blend technology with artistic expression.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-wrap gap-6 mt-12"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-red-600 rounded-full hover:bg-red-700 transition-colors flex items-center space-x-2"
              >
                <span>Download Resume</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border border-red-600 rounded-full hover:bg-red-600/10 transition-colors"
              >
                View Portfolio
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex gap-8 mt-12"
            >
              {[Instagram, Twitter, Facebook, Linkedin].map((Icon, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  href="#"
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Icon size={24} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}