import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Featured from '@/components/Featured';
import About from '@/components/About';
import Contact from '@/components/Contact';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />
      <Hero />
      <Services />
      <Featured />
      <About />
      <Contact />
      
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerContent}>
            <div className={styles.footerBrand}>
              <h2>TIMELINK</h2>
              <p>Expert Real Estate Consultancy & Dealers based in Lira, Uganda.</p>
            </div>
            <div className={styles.footerLinks}>
              <h3>Quick Links</h3>
              <a href="#home">Home</a>
              <a href="#services">Services</a>
              <a href="#featured">Listings</a>
              <a href="#about">About Us</a>
              <a href="#contact">Contact</a>
            </div>
            <div className={styles.footerContact}>
              <h3>Contact</h3>
              <p>Lira City, Uganda</p>
              <p>0788698424 / +256392592440</p>
              <p>infotimelinkrealestateconsulta@gmail.com</p>
            </div>
          </div>
          <div className={styles.copyright}>
            <p>&copy; {new Date().getFullYear()} Timelink Real Estate Consultancy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
