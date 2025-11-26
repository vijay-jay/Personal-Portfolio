import React from 'react';
import styles from './About.module.scss';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className={styles.about}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>About Me</h2>
                    <p>Get to know me</p>
                </motion.div>
                <div className={styles.content}>
                    <motion.div
                        className={styles.image}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <img src="/images/profile-pic-hq.png" alt="Vijay J" />
                    </motion.div>
                    <motion.div
                        className={styles.text}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h3>I am a Full Stack Developer based in Chennai</h3>
                        <p>
                            Full Stack Developer with over 5 years of experience in healthcare IT and POS systems, specializing in ASP.NET Core 8, Angular 18, and SQL Server.
                            Skilled in building scalable, high-performance applications using SOLID principles, TDD, and REST APIs.
                            Proven track record of delivering robust solutions, optimizing workflows, and reducing bugs by 40% in healthcare and payment systems.
                        </p>
                        <div className={styles.info}>
                            <div className={styles.item}>
                                <span>Name:</span>
                                <p>Vijay J</p>
                            </div>
                            <div className={styles.item}>
                                <span>Email:</span>
                                <p>developer.vijay.j@gmail.com</p>
                            </div>
                            <div className={styles.item}>
                                <span>Role:</span>
                                <p>Full Stack Developer</p>
                            </div>
                            <div className={styles.item}>
                                <span>Phone:</span>
                                <p>+91 7845786702</p>
                            </div>
                            <div className={styles.item}>
                                <span>Location:</span>
                                <p>Chennai, India</p>
                            </div>
                        </div>
                        <a href="/Vijay_J_FullStackDeveloper.pdf" download="Vijay_J_FullStackDeveloper.pdf" className={styles.btn}>Download CV</a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
