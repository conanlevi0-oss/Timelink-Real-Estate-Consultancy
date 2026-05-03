'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Maximize, Bed, Bath } from 'lucide-react';
import styles from './Featured.module.css';

const properties = [
  {
    title: 'Modern Family Villa',
    location: 'Lira West, City View',
    price: 'UGX 450,000,000',
    type: 'Sale',
    beds: 4,
    baths: 3,
    size: '2,500 sqft',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Prime Agricultural Land',
    location: 'Lira District, Main Road',
    price: 'UGX 85,000,000',
    type: 'Sale',
    beds: 0,
    baths: 0,
    size: '10 Acres',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600'
  },
  {
    title: 'Luxury Office Space',
    location: 'Lira Central Business Dist.',
    price: 'UGX 2,500,000 /mo',
    type: 'Rent',
    beds: 0,
    baths: 2,
    size: '1,200 sqft',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600'
  }
];

const Featured = () => {
  return (
    <section id="featured" className={`section-padding ${styles.featured}`}>
      <div className="container">
        <div className={styles.header}>
          <h4 className={styles.subtitle}>Handpicked for You</h4>
          <h2 className={styles.title}>Featured Listings</h2>
          <p className={styles.headerDesc}>
            Explore some of our most sought-after properties currently available in the market.
          </p>
        </div>

        <div className={styles.grid}>
          {properties.map((prop, index) => (
            <motion.div 
              key={index}
              className={styles.card}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.imageWrapper}>
                <img src={prop.image} alt={prop.title} className={styles.image} />
                <span className={styles.typeTag}>{prop.type}</span>
              </div>
              <div className={styles.cardBody}>
                <span className={styles.price}>{prop.price}</span>
                <h3 className={styles.propTitle}>{prop.title}</h3>
                <div className={styles.location}>
                  <MapPin size={16} />
                  <span>{prop.location}</span>
                </div>
                <div className={styles.specs}>
                  {prop.beds > 0 && (
                    <div className={styles.spec}>
                      <Bed size={16} />
                      <span>{prop.beds} Beds</span>
                    </div>
                  )}
                  {prop.baths > 0 && (
                    <div className={styles.spec}>
                      <Bath size={16} />
                      <span>{prop.baths} Baths</span>
                    </div>
                  )}
                  <div className={styles.spec}>
                    <Maximize size={16} />
                    <span>{prop.size}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className={styles.cta}>
          <a href="#contact" className="btn-accent">View All Listings</a>
        </div>
      </div>
    </section>
  );
};

export default Featured;
