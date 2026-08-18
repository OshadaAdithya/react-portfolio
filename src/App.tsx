import { Footer } from './layout/Footer';
import { NavBar } from './layout/NavBar';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Experience } from './sections/Expereince';
import { Hero } from './sections/Hero';

function App() {
  
  return (
    <div className="min-h-screen overflow-x-hidden">
      <NavBar/>
      <main>
        <Hero/>
        <About/>
        <Experience/>
        <Contact/>
      </main>
      <Footer/>
    </div>
  )
}

export default App
