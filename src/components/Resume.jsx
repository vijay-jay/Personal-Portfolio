import React from 'react';
import styles from './Resume.module.scss';
import { motion } from 'framer-motion';

const Resume = () => {
    return (
        <section id="resume" className={styles.resume}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>Resume</h2>
                    <p>My Story</p>
                </motion.div>

                <div className={styles.grid}>
                    <div className={styles.column}>
                        <h3>Experience</h3>
                        <div className={styles.timeline}>
                            <motion.div
                                className={styles.item}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className={styles.date}>June 2025 - Present</span>
                                <h4>Senior Software Developer</h4>
                                <p>DSRC</p>
                                <p className={styles.desc}>
                                    Spearheaded the development of a comprehensive dashboard application for an asset management system. Successfully integrated Business Intelligence (BI) controls to enable advanced data visualization and robust reporting capabilities, driving actionable insights for stakeholders.
                                </p>
                            </motion.div>
                            <motion.div
                                className={styles.item}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className={styles.date}>Nov 2022 - Jun 2025</span>
                                <h4>Associate Software Developer</h4>
                                <p>DH healthcare (Dedalus)</p>
                                <p className={styles.desc}>
                                    Led LORENZO platform migration from Kendo AngularJS to jQuery UI. Developed responsive Angular 18 components for Orbis PAS. Implemented SOLID principles and end-to-end testing, reducing bug reports by 40%.
                                </p>
                            </motion.div>
                            <motion.div
                                className={styles.item}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className={styles.date}>Jan 2020 - Nov 2022</span>
                                <h4>Associate Software Developer</h4>
                                <p>ProTeam Software India Private Limited</p>
                                <p className={styles.desc}>
                                    Developed POS systems using ASP.NET Core 5 and C#. Led development of Kurryzo food ordering platform. Implemented appointment management for VisionPro Online Scheduler.
                                </p>
                            </motion.div>
                        </div>
                    </div>

                    <div className={styles.column}>
                        <h3>Education</h3>
                        <div className={styles.timeline}>
                            <motion.div
                                className={styles.item}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className={styles.date}>2018</span>
                                <h4>B.Sc. Physics</h4>
                                <p>St Joseph's College, Trichy</p>
                            </motion.div>
                            <motion.div
                                className={styles.item}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className={styles.date}>2019</span>
                                <h4>.NET Development Certification</h4>
                                <p>Accord Info Matrix, Chennai</p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Resume;
