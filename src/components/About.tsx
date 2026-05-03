'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import styles from './About.module.css';

const About = () => {
  const highlights = [
    'Over 10 years of market experience',
    'Deep knowledge of Lira property landscape',
    'Transparent and honest dealings',
    'Personalized consultancy services',
    'End-to-end support for buyers and sellers'
  ];

  return (
    <section id="about" className={`section-padding ${styles.about}`}>
      <div className="container">
        <div className={styles.contentGrid}>
          <motion.div 
            className={styles.imageBox}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.experienceBadge}>
              <span className={styles.years}>10+</span>
              <span className={styles.expText}>Years in Business</span>
            </div>
            {/* Using a solid color or gradient as a placeholder for a real team photo */}
            <div className={styles.placeholderImg}>
              <div className={styles.accentBar}></div>
            </div>
          </motion.div>

          <motion.div 
            className={styles.textContent}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className={styles.subtitle}>About Timelink</h4>
            <h2 className={styles.title}>Your Trusted Partners in Real Estate Growth</h2>
            <p className={styles.description}>
              Timelink Real Estate Consultancy is a premier agency based in Lira, Uganda. We specialize in connecting people with the right properties and vehicles, ensuring that every link we make is a step towards our clients' success.
            </p>
            <p className={styles.description}>
              Our team combines local expertise with a professional approach to provide unparalleled consultancy in land acquisition, residential sales, and vehicle brokerage.
            </p>
            
            <div className={styles.highlightGrid}>
              {highlights.map((item, index) => (
                <div key={index} className={styles.highlightItem}>
                  <CheckCircle2 size={20} className={styles.checkIcon} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary">Connect With Us</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
