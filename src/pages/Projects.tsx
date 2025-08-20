import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import AnimatedText from '../components/AnimatedText';

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory management and secure payment processing.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    category: "Full Stack"
  },
  {
    title: "AI Image Generator",
    description: "An AI-powered image generation tool using state-of-the-art machine learning models.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["Python", "TensorFlow", "React", "FastAPI"],
    liveUrl: "#",
    githubUrl: "#",
    category: "AI/ML"
  },
  {
    title: "Social Media Dashboard",
    description: "A comprehensive analytics dashboard for social media management and performance tracking.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["Vue.js", "D3.js", "Firebase", "Analytics"],
    liveUrl: "#",
    githubUrl: "#",
    category: "Analytics"
  }
];

const categories = ["All", "Full Stack", "AI/ML", "Analytics"];

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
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
      transition={{ duration: 0.5, delay: index * 0.2 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <motion.div
        animate={{ scale: isHovered ? 1.02 : 1 }}
        className="relative bg-gray-900/50 backdrop-blur-sm rounded-xl border border-gray-800 overflow-hidden"
      >
        <div className="relative h-64">
          <motion.div
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-red-500/10 backdrop-blur-sm"
          />
        </div>

        <div className="relative p-6">
          <motion.div
            animate={{ y: isHovered ? -10 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 group-hover:from-red-500 group-hover:to-purple-500">
                {project.title}
              </h3>
              <span className="text-red-500 text-sm px-3 py-1 border border-red-500/20 rounded-full">
                {project.category}
              </span>
            </div>
            
            <p className="text-gray-400 mb-4 line-clamp-2">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map(tag => (
                <span
                  key={tag}
                  className="px-3 py-1 text-sm bg-gradient-to-r from-red-600/20 to-purple-600/20 text-red-500 rounded-full border border-red-500/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
            transition={{ duration: 0.3 }}
            className="flex gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 border border-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
            >
              <span>Source Code</span>
              <Github className="w-4 h-4" />
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredProjects = projects.filter(
    project => selectedCategory === "All" || project.category === selectedCategory
  );

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-xl text-gray-400 mb-4">My Work</h2>
          <div className="text-8xl font-bold mb-8">
            <AnimatedText
              text="PROJECTS"
              className="bg-clip-text text-transparent bg-gradient-to-r from-red-500 via-purple-500 to-blue-500"
            />
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="max-w-2xl mb-12"
          >
            <h2 className="text-5xl font-light mb-6">
              <AnimatedText text="SHOWCASING" element="div" delay={0.6} />
              <AnimatedText text="INNOVATION" element="div" delay={0.8} />
            </h2>
            <p className="text-xl text-gray-400">
              A collection of projects that demonstrate my expertise in web development,
              design, and problem-solving.
            </p>
          </motion.div>
        </motion.div>

        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full transition-all ${
                selectedCategory === category
                  ? 'bg-red-500 text-white'
                  : 'border border-red-500 text-red-500 hover:bg-red-500/10'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}