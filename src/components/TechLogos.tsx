import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';

const techLogos = [
  {
    name: 'HTML5',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    color: '#E44D26',
    proficiency: 95
  },
  {
    name: 'CSS3',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    color: '#1572B6',
    proficiency: 90
  },
  {
    name: 'JavaScript',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    color: '#F7DF1E',
    proficiency: 85
  },
  {
    name: 'Bootstrap',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
    color: '#7952B3',
    proficiency: 88
  },
  {
    name: 'React',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    color: '#61DAFB',
    proficiency: 85
  },
  {
    name: 'Next.js',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    color: '#000000',
    proficiency: 80
  },
  {
    name: 'Node.js',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    color: '#339933',
    proficiency: 82
  },
  {
    name: 'Git',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    color: '#F05032',
    proficiency: 85
  },
  {
    name: 'GitHub',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    color: '#181717',
    proficiency: 88
  },
  {
    name: 'C',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg',
    color: '#A8B9CC',
    proficiency: 75
  },
  {
    name: 'C++',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
    color: '#00599C',
    proficiency: 78
  },
  {
    name: 'Photoshop',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg',
    color: '#31A8FF',
    proficiency: 85
  },
  {
    name: 'After Effects',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg',
    color: '#9999FF',
    proficiency: 75
  },
  {
    name: 'Premiere Pro',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-original.svg',
    color: '#9999FF',
    proficiency: 80
  },
  {
    name: 'Blender',
    image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg',
    color: '#F5792A',
    proficiency: 70
  }
];

function LogoCard({ tech, index, isVisible }: { 
  tech: typeof techLogos[0];
  index: number;
  isVisible: boolean;
}) {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showProficiency, setShowProficiency] = useState(false);

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isVisible]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    const timer = setTimeout(() => setShowProficiency(true), 200);
    return () => clearTimeout(timer);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const timer = setTimeout(() => setShowProficiency(false), 100);
    return () => clearTimeout(timer);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: 50 }}
      animate={hasAnimated ? {
        opacity: 1,
        scale: 1,
        y: 0,
      } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative perspective h-24"
    >
      <motion.div
        animate={{
          scale: isHovered ? 1.2 : 1,
          rotateY: isHovered ? 360 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 15
        }}
        className="relative transform-gpu cursor-pointer"
        style={{
          transformStyle: 'preserve-3d'
        }}
      >
        <motion.div
          animate={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1.2 : 0.8,
          }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 -z-10 blur-2xl"
          style={{
            background: `radial-gradient(circle at center, ${tech.color}40 0%, transparent 70%)`
          }}
        />
        
        <div className="relative">
          <div className="w-16 h-16 mx-auto bg-gray-900/50 rounded-xl p-2 backdrop-blur-sm">
            <img
              src={tech.image}
              alt={tech.name}
              className="w-full h-full"
            />
          </div>
        </div>
        
        <AnimatePresence mode="wait">
          {showProficiency && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.8 }}
              transition={{ 
                duration: 0.2,
                type: "spring",
                stiffness: 200,
                damping: 20
              }}
              className="absolute top-20 left-1/2 -translate-x-1/2 whitespace-nowrap flex flex-col items-center gap-2 z-50"
            >
              <div className="flex items-center gap-2 bg-black/90 backdrop-blur-sm px-3 py-2 rounded-xl border border-gray-800">
                <span className="text-sm font-medium text-white">
                  {tech.name}
                </span>
                <div className="h-4 w-[1px] bg-gray-700" />
                <span className="text-sm font-bold bg-gradient-to-r from-red-500 to-purple-500 text-transparent bg-clip-text">
                  {tech.proficiency}%
                </span>
              </div>
              <div className="relative w-32 h-1.5 bg-gray-800/80 rounded-full overflow-hidden backdrop-blur-sm">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${tech.proficiency}%` }}
                  transition={{ 
                    duration: 0.8,
                    type: "spring",
                    stiffness: 100,
                    damping: 15
                  }}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-500 to-purple-500"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

export default function TechLogos() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <div className="relative py-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-purple-500/10 to-blue-500/10 blur-3xl -z-10"
      />
      <div 
        ref={ref} 
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-12 gap-y-16 p-8"
      >
        {techLogos.map((tech, index) => (
          <LogoCard
            key={tech.name}
            tech={tech}
            index={index}
            isVisible={inView}
          />
        ))}
      </div>
    </div>
  );
}