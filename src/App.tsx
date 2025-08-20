import { useRef } from 'react';
import Background3D from './components/Background3D';
import VideoBackground from './components/VideoBackground';
import Navigation from './components/Navigation';
import CustomCursor from './components/CustomCursor';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Act from './pages/Act';
import Certification from './pages/Certification';
import Contact from './pages/Contact';

function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
    act: useRef<HTMLDivElement>(null),
    certification: useRef<HTMLDivElement>(null),
    contact: useRef<HTMLDivElement>(null)
  };

  return (
    <div className="relative bg-black text-white cursor-none">
      <CustomCursor />
      <VideoBackground />
      <Background3D />
      <Navigation mainRef={mainRef} sectionRefs={sectionRefs} />
      
      <div ref={mainRef} className="h-screen overflow-y-auto scroll-smooth">
        <section ref={sectionRefs.home} id="home">
          <Home />
        </section>
        
        <section ref={sectionRefs.about} id="about">
          <About />
        </section>
        
        <section ref={sectionRefs.projects} id="projects">
          <Projects />
        </section>
        
        <section ref={sectionRefs.act} id="act">
          <Act />
        </section>
        
        <section ref={sectionRefs.certification} id="certification">
          <Certification />
        </section>
        
        <section ref={sectionRefs.contact} id="contact">
          <Contact />
        </section>
      </div>
    </div>
  );
}

export default App;