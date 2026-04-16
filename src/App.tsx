import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Services } from './components/sections/Services';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';
import { BackToTop } from './components/ui/BackToTop';

function App() {
  return (
    <div id="top" className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Navbar />
      
      <main id="main-content" className="overflow-hidden" aria-label="Main content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />

        <Contact />
      </main>
      
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;