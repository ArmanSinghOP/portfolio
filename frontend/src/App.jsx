import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="antialiased text-gray-900 bg-gray-50 selection:bg-gray-900 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      <footer className="py-10 text-center text-sm text-gray-500 border-t border-gray-200 bg-white">
        <p>&copy; {new Date().getFullYear()} Arman Singh. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
