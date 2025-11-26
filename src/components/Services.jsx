import React from 'react';
import styles from './Services.module.scss';
import { motion } from 'framer-motion';
import { FaCode, FaMagic, FaServer } from 'react-icons/fa';

const services = [
    {
        icon: <FaCode />,
        title: 'Web Development',
        desc: 'Building responsive and performant websites using modern technologies.'
    },
    {
        icon: <FaMagic />,
        title: 'Vibe Coding',
        desc: 'Leveraging AI-driven workflows to accelerate development and deliver intuitive, high-impact solutions.'
    },
    {
        icon: <FaServer />,
        title: 'Backend Development',
        desc: 'Developing robust and scalable server-side applications and APIs.'
    }
];

const Services = () => {
    return (
        <section id="services" className={styles.services}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>My Services</h2>
                    <p>What I Offer</p>
                </motion.div>
                <div className={styles.grid}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className={styles.card}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className={styles.icon}>{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
