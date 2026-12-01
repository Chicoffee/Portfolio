import zuittcert from './assets/zuittcert.png'
import Navbar from './components/layout/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import WipProject from './sections/wipProject.jsx'
import Project from './sections/Project.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './components/layout/Footer.jsx'
import { projects } from './data/project.js'
import About from './sections/About.jsx'
import { techStack } from './data/techStack.js'
import { entries } from './data/CareerEntries.js'

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">

      <Navbar/>
      <Hero/>
      <WipProject/>
      <Project/>
      <About/>
      <Contact/>
      <Footer/>
    </div>
  );
}

export default App;