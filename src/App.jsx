import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Work from './components/Work.jsx';
import Research from './components/Research.jsx';
import Notes from './components/Notes.jsx';
import Beyond from './components/Beyond.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  return (
    <div id="home">
      <Nav />
      <Hero />
      <About />
      <Work />
      <Research />
      <Notes />
      <Beyond />
      <Contact />
    </div>
  );
}
