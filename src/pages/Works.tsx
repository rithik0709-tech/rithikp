import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const works = [
  {
    title: "Project One",
    description: "A revolutionary design system",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["Design", "Development", "Branding"]
  },
  {
    title: "Project Two",
    description: "Interactive user experience",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["UX/UI", "Development"]
  },
  {
    title: "Project Three",
    description: "Modern web application",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    tags: ["Web", "Development", "Design"]
  }
];

export default function Works() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-12"
        >
          My Works
        </motion.h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work, index) => (
            <WorkCard key={index} work={work} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function WorkCard({ work, index }: { work: typeof works[0], index: number }) {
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
      className="bg-gray-900 rounded-lg overflow-hidden"
    >
      <div className="relative h-48">
        <img
          src={work.image}
          alt={work.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 transition-opacity hover:bg-opacity-20" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{work.title}</h3>
        <p className="text-gray-400 mb-4">{work.description}</p>
        <div className="flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-red-600 text-sm rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}