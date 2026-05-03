'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Landmark, Home, Car, ChevronRight } from 'lucide-react';
import styles from './Services.module.css';

const services = [
  {
    title: 'Land Dealers',
    icon: <Landmark size={40} />,
    description: 'We deal in prime land for sale and lease. From agricultural to residential and commercial plots in Lira and beyond.',
    features: ['Residential Plots', 'Agricultural Land', 'Commercial Space', 'Land Valuation']
  },
  {
    title: 'Houses & Estates',
    icon: <Home size={40} />,
    description: 'Find your dream home or a profitable rental property. We offer a wide range of houses for sale and rent.',
    features: ['Luxury Villas', 'Apartments', 'Office Spaces', 'Property Management']
  },
  {
    title: 'Vehicles',
    icon: <Car size={40} />,
    description: 'Premium vehicles for sales and rentals. Reliable cars suited for both city driving and off-road terrain.',
    features: ['SUVs & 4x4s', 'Sedans', 'Commercial Trucks', 'Vehicle Rentals']
  }
];

const Services = () => {
  return (
    <section id="services" className={`section-padding ${styles.services}`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.subtitle}>Our Expertise</h2>
          <h1 className={styles.title}>Comprehensive Real Estate Solutions</h1>
          <p className={styles.headerDesc}>
            Timelink Real Estate Consultancy provides end-to-end services for all your property and vehicle needs.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className={styles.card}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.iconWrapper}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
              <ul className={styles.featureList}>
                {service.features.map((feature, i) => (
                  <li key={i} className={styles.featureItem}>
                    <ChevronRight size={14} className={styles.featureIcon} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={styles.learnMore}>
                Learn More
                <span className={styles.arrow}>→</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
