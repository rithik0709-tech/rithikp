import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, ExternalLink } from 'lucide-react';
import Typewriter from 'typewriter-effect';
import { useState } from 'react';

const certifications = [
  {
    title: "Advanced Web Development",
    issuer: "Tech Institute",
    date: "2023",
    description: "Mastery in modern web technologies and frameworks including React, Node.js, and cloud architecture",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    skills: ["React", "Node.js", "Cloud Architecture", "API Design"],
    level: "Advanced",
    progress: 90
  },
  {
    title: "UI/UX Design Professional",
    issuer: "Design Academy",
    date: "2023",
    description: "Expert-level certification in user interface and experience design principles and methodologies",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    skills: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    level: "Intermediate",
    progress: 75
  },
  {
    title: "Digital Marketing Specialist",
    issuer: "Marketing Institute",
    date: "2022",
    description: "Comprehensive certification in digital marketing strategies and analytics",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    skills: ["SEO", "Content Strategy", "Analytics", "Social Media"],
    level: "Expert",
    progress: 95
  }
];

function CertificationBox({ cert, index }: { 
  cert: typeof certifications[0];
  index: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className="relative"
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        onClick={() => setIsOpen(true)}
        className="relative cursor-pointer group"
      >
        <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-30 blur transition-opacity duration-500" />
        <div className="relative bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-800 overflow-hidden">
          <div className="relative h-48">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-purple-500/20 opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
            <img
              src={cert.image}
              alt={cert.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60" />
          </div>
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 group-hover:from-red-500 group-hover:to-purple-500 transition-all duration-300">
                {cert.title}
              </h3>
              <Award className="text-red-500 w-6 h-6" />
            </div>
            <p className="text-gray-400">{cert.issuer} • {cert.date}</p>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              exit={{ y: 50 }}
              className="bg-gradient-to-br from-gray-900 to-black rounded-xl p-6 max-w-2xl w-full border border-gray-800"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative h-48 mb-6 rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-purple-500/20 mix-blend-overlay" />
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-purple-500">
                  {cert.title}
                </h3>
                <Award className="text-red-500 w-8 h-8" />
              </div>
              
              <p className="text-gray-400 mb-2">{cert.issuer} • {cert.date}</p>
              <p className="text-gray-300 mb-6">{cert.description}</p>
              
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-lg font-semibold">{cert.level}</span>
                  <span className="text-red-500">{cert.progress}%</span>
                </div>
                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${cert.progress}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-red-500 to-purple-500"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-3">Skills Acquired</h4>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map(skill => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-gradient-to-r from-red-600/20 to-purple-600/20 text-red-500 rounded-full text-sm border border-red-500/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsOpen(false)}
                className="w-full bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white py-2 rounded-lg transition-all duration-300"
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Certification() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-xl text-gray-400 mb-4">My Achievements</h2>
          <div className="text-8xl font-bold mb-8">
            <Typewriter
              options={{
                strings: ['CERTIFICATIONS'],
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
              VALIDATED
              <br />
              EXPERTISE
            </h2>
            <p className="text-xl text-gray-400">
              Professional certifications and achievements that demonstrate my commitment to excellence and continuous learning.
            </p>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <CertificationBox
              key={cert.title}
              cert={cert}
              index={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}