import Landing, { Navbar } from "./components/Landing";
import AboutMeSection from "./components/About";
import Services from "./components/Services";
import Experiences from "./components/Experiences";
import Testimonial from "./components/Testimonial";
import Projects from "./components/Projects";
import Blog from "./components/Blog";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="App min-h-screen bg-[#F8F3F0] text-[#0B1A33]">
      <Navbar />
      <main>
        <Landing />
        <AboutMeSection />
        <Services />
        <Experiences />
        <Projects />
        <Blog />
        <Testimonial />
        <Contact />
      </main>
      <footer className="border-t border-[#014ABA]/12 bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4D5E7A]">
          <p className="font-mono-tech">
            © {new Date().getFullYear()} Arun Pandey Laudari · Kathmandu, Nepal
          </p>

          <div className="flex flex-wrap items-center gap-5 font-medium">
            <a href="#contact" className="text-[#014ABA] font-semibold hover:underline">
              Start a Project
            </a>
            <a href="/Arun_Pandey_Laudari.pdf" download className="hover:text-[#014ABA] transition-colors">
              Resume
            </a>
            <a
              href="https://github.com/KodewithArun"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#014ABA] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/arun-pandey-laudari-214a9832a"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#014ABA] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
