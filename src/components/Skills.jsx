import React from 'react';
import styles from './Skills.module.scss';
import { motion } from 'framer-motion';
import { FaDocker, FaAngular } from 'react-icons/fa';
import { SiDotnet, SiJavascript, SiTypescript, SiPostgresql } from 'react-icons/si';
import { TbBrandCSharp, TbBrandAzure } from 'react-icons/tb';
import { DiMsqlServer } from 'react-icons/di';

const skills = [
    { name: 'ASP.NET Core', percentage: 95, icon: <SiDotnet /> },
    { name: 'Angular 18', percentage: 90, icon: <FaAngular /> },
    { name: 'C#', percentage: 90, icon: <TbBrandCSharp /> },
    { name: 'SQL Server', percentage: 85, icon: <DiMsqlServer /> },
    { name: 'JavaScript', percentage: 85, icon: <SiJavascript /> },
    { name: 'TypeScript', percentage: 85, icon: <SiTypescript /> },
    { name: 'PostgreSQL', percentage: 80, icon: <SiPostgresql /> },
    { name: 'Docker', percentage: 75, icon: <FaDocker /> },
    { name: 'Azure', percentage: 70, icon: <TbBrandAzure /> }
];

const Skills = () => {
    return (
        <section id="skills" className={styles.skills}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>My Skills</h2>
                    <p>Technical Proficiency</p>
                </motion.div>

                <div className={styles.grid}>
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            className={styles.skillItem}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <div className={styles.info}>
                                <span className={styles.icon}>{skill.icon}</span>
                                <span className={styles.name}>{skill.name}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
