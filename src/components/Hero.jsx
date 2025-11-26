import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.scss';

const Hero = () => {
    return (
        <section id="home" className={styles.hero}>
            <div className={styles.content}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    Full Stack Developer
                </motion.h2>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    Vijay J
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    Full Stack Developer with over 5 years of experience in healthcare IT and POS systems.
                </motion.p>
                <motion.div
                    className={styles.buttons}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    <a href="#contact" className={styles.btnPrimary}>Contact Me</a>
                    <a href="#portfolio" className={styles.btnSecondary}>View Portfolio</a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
