'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.content}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h4 className={styles.badge}>Based in Lira, Uganda</h4>
            <h1 className={styles.title}>
              Expert Real Estate <span className={styles.highlight}>Consultancy</span> & Dealers
            </h1>
            <p className={styles.description}>
              Connecting you to premium properties and vehicles. Whether you're looking to buy, sell, or rent land, houses, and vehicles, Timelink is your trusted partner.
            </p>
            <div className={styles.actions}>
              <a href="#services" className="btn-primary">
                Our Services
                <ArrowRight size={18} style={{ marginLeft: '8px' }} />
              </a>
              <a href="#contact" className="btn-accent">
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className={styles.imageContainer}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.logoFrame}>
            <Image 
              src="/logo.jpg" 
              alt="Timelink Real Estate Consultancy Logo" 
              width={500} 
              height={600} 
              className={styles.heroImage}
              priority
            />
          </div>
          <div className={styles.floatingCard}>
            <span className={styles.cardCount}>10+</span>
            <span className={styles.cardLabel}>Years of Excellence</span>
          </div>
        </motion.div>
      </div>
      
      <div className={styles.scrollDown}>
        <div className={styles.mouse}>
          <div className={styles.wheel}></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
