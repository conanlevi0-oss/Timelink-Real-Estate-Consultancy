'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import styles from './Contact.module.css';

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone size={24} />,
      label: 'Call Us',
      value: '0788698424',
      link: 'tel:0788698424'
    },
    {
      icon: <Phone size={24} />,
      label: 'Alternate Call',
      value: '+256392592440',
      link: 'tel:+256392592440'
    },
    {
      icon: <MessageSquare size={24} />,
      label: 'WhatsApp',
      value: '+256760465336',
      link: 'https://wa.me/256760465336'
    },
    {
      icon: <Mail size={24} />,
      label: 'Email Us',
      value: 'infotimelinkrealestateconsulta@gmail.com',
      link: 'mailto:infotimelinkrealestateconsulta@gmail.com'
    }
  ];

  return (
    <section id="contact" className={`section-padding ${styles.contact}`}>
      <div className="container">
        <div className={styles.header}>
          <h4 className={styles.subtitle}>Get In Touch</h4>
          <h2 className={styles.title}>Ready to Link Up?</h2>
          <p className={styles.headerDesc}>
            Our team is standing by to help you find the perfect property or vehicle in Lira.
          </p>
        </div>

        <div className={styles.contentGrid}>
          <div className={styles.infoColumn}>
            {contactInfo.map((info, index) => (
              <motion.a 
                key={index}
                href={info.link}
                className={styles.infoCard}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={styles.iconWrapper}>{info.icon}</div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>{info.label}</span>
                  <span className={styles.infoValue}>{info.value}</span>
                </div>
              </motion.a>
            ))}

            <div className={styles.locationCard}>
              <div className={styles.iconWrapper}><MapPin size={24} /></div>
              <div className={styles.infoText}>
                <span className={styles.infoLabel}>Our Location</span>
                <span className={styles.infoValue}>Lira City, Uganda</span>
              </div>
            </div>
          </div>

          <motion.div 
            className={styles.formColumn}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className={styles.form}>
              <h3 className={styles.formTitle}>Send a Message</h3>
              <div className={styles.formGroup}>
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className={styles.formGroup}>
                <input type="email" placeholder="Your Email" required />
              </div>
              <div className={styles.formGroup}>
                <select required>
                  <option value="" disabled selected>Interested in...</option>
                  <option value="land">Land Sales/Rentals</option>
                  <option value="house">House Sales/Rentals</option>
                  <option value="vehicle">Vehicle Sales/Rentals</option>
                  <option value="consultancy">Consultancy</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <textarea placeholder="How can we help you?" rows={5} required></textarea>
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>Send Message</button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
