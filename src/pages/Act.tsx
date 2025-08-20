import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Brain, Database, Palette, Monitor, Cpu, Cloud, Video, Image, Layout, PenTool, FileText, Presentation, Share, Globe, Lightbulb } from 'lucide-react';
import Typewriter from 'typewriter-effect';
import { useState } from 'react';
import TechLogos from '../components/TechLogos';

const activities = [
  {
    icon: <Brain />,
    title: "AI & Web Development",
    description: "Actively working on AI-based projects and full-stack web development solutions.",
    level: "Expert",
    progress: 95,
    skills: ["React", "Node.js", "Python", "TensorFlow"]
  },
  {
    icon: <Database />,
    title: "Data Analysis",
    description: "Exploring data analysis techniques and their real-world applications.",
    level: "Intermediate",
    progress: 75,
    skills: ["SQL", "Python", "Pandas", "Visualization"]
  },
  {
    icon: <Palette />,
    title: "UI/UX & Design",
    description: "Creating intuitive user interfaces and engaging user experiences.",
    level: "Advanced",
    progress: 85,
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research"]
  },
  {
    icon: <Globe />,
    title: "Freelancing",
    description: "Providing professional services as a freelance developer and designer.",
    level: "Expert",
    progress: 90,
    skills: ["Project Management", "Client Relations", "Time Management"]
  },
  {
    icon: <Cpu />,
    title: "IoT & Hardware",
    description: "Working with MicroPython, sensors, and Arduino for IoT solutions.",
    level: "Intermediate",
    progress: 70,
    skills: ["Arduino", "MicroPython", "Sensors", "Electronics"]
  },
  {
    icon: <Lightbulb />,
    title: "Tech Events",
    description: "Participating in tech events and industrial visits, including Microsoft events.",
    level: "Advanced",
    progress: 85,
    skills: ["Public Speaking", "Networking", "Event Planning"]
  }
];

function ActivityCard({ activity, index }: { activity: typeof activities[0], index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative"
    >
      <motion.div
        animate={{
          scale: isHovered ? 1.05 : 1,
          zIndex: isHovered ? 10 : 0
        }}
        className="relative p-6 bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-800 overflow-hidden group"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/0 via-purple-600/0 to-blue-600/0 opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
        <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-blue-600 rounded-xl opacity-0 group-hover:opacity-30 blur transition-opacity duration-500" />
        
        <div className="relative">
          <motion.div
            animate={{ scale: isHovered ? 1.2 : 1, rotate: isHovered ? 360 : 0 }}
            transition={{ duration: 0.5 }}
            className="w-12 h-12 bg-gradient-to-br from-red-600/20 to-purple-600/20 rounded-lg flex items-center justify-center mb-4 text-red-500 group-hover:text-white transition-colors"
          >
            {activity.icon}
          </motion.div>
          
          <h3 className="text-xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 group-hover:from-red-500 group-hover:to-purple-500 transition-all duration-300">
            {activity.title}
          </h3>
          
          <p className="text-gray-400 group-hover:text-gray-300 transition-colors mb-4">
            {activity.description}
          </p>

          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{activity.level}</span>
                      <span className="text-red-500">{activity.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${activity.progress}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-red-500 to-purple-500"
                      />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium mb-2">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {activity.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 text-xs bg-gradient-to-r from-red-600/20 to-purple-600/20 text-red-500 rounded-full border border-red-500/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Act() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-xl text-gray-400 mb-4">What I Do</h2>
          <div className="text-8xl font-bold mb-8">
            <Typewriter
              options={{
                strings: ['EXPERTISE'],
                autoStart: true,
                loop: true,
                deleteSpeed: 150,
                delay: 100,
              }}
            />
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl mb-12"
          >
            <h2 className="text-5xl font-light mb-6">
              TRANSFORMING IDEAS
              <br />
              INTO REALITY
            </h2>
            <p className="text-xl text-gray-400">
              Combining technical expertise with creative vision to deliver exceptional digital solutions.
            </p>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity, index) => (
            <ActivityCard key={activity.title} activity={activity} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-20"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">Technologies I Work With</h2>
          <TechLogos />
        </motion.div>
      </div>
    </div>
  );
}