import React from 'react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Resume from './components/Resume';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticlesBackground from './components/ParticlesBackground';
import CustomCursor from './components/CustomCursor';
import styles from './App.module.scss';

function App() {
  return (
    <div className={styles.app}>
      <CustomCursor />
      <ParticlesBackground />
      <Sidebar />
      <main className={styles.mainContent}>
        <Hero />
        <About />
        <Services />
        <Resume />
        <Skills />
        <Portfolio />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default App;
