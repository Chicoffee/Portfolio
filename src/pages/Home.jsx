import Navbar from '../components/layout/Navbar.jsx'
import Hero from '../sections/Hero.jsx'
import WipProject from '../sections/wipProject.jsx'
import Project from '../sections/Project.jsx'
import Contact from '../sections/Contact.jsx'
import Footer from '../components/layout/Footer.jsx'
import About from '../sections/About.jsx'

function Home() {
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

export default Home;