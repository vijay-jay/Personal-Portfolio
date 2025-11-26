import React, { useState } from 'react';
import styles from './Portfolio.module.scss';
import { motion, AnimatePresence } from 'framer-motion';
import { Tilt } from 'react-tilt';
import { FaLaptopCode } from 'react-icons/fa';
import ProjectModal from './ProjectModal';

const projects = [
    {
        title: 'Orbis PAS UKI',
        category: 'Healthcare / Angular 18',
        image: '/images/orbis-bg.png',
        description: 'A comprehensive Patient Administration System (PAS) for UK healthcare providers. This project involved migrating legacy modules to a modern Angular 18 architecture, ensuring high performance and scalability. Key contributions included developing responsive UI components, implementing complex form validations, and optimizing data retrieval for large patient datasets.',
        technologies: ['Angular 18', 'TypeScript', 'RxJS', 'SCSS', 'HTML5'],
        link: '#'
    },
    {
        title: 'LORENZO Healthcare',
        category: 'Migration / jQuery UI',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=400&q=80',
        description: 'Led the migration of the LORENZO healthcare platform from Kendo AngularJS to jQuery UI. This critical upgrade improved system stability and user experience for clinical staff. The project required deep understanding of legacy codebases and careful planning to ensure zero downtime during the transition.',
        technologies: ['jQuery UI', 'JavaScript', 'Kendo UI', 'AngularJS', 'CSS3'],
        link: '#'
    },
    {
        title: 'Kurryzo',
        category: 'Food Delivery / ASP.NET Core',
        image: '/images/kurryzo-bg.png',
        description: 'A robust online food ordering and delivery platform built with ASP.NET Core. Features include real-time order tracking, restaurant management dashboard, and secure payment gateway integration. The system handles high concurrent user loads and provides a seamless experience for both customers and restaurant partners.',
        technologies: ['ASP.NET Core', 'C#', 'SQL Server', 'Entity Framework', 'React'],
        link: '#'
    },
    {
        title: 'VisionPro Scheduler',
        category: 'Healthcare / DevExpress',
        image: '/images/visionpro-bg.png',
        description: 'An advanced appointment scheduling system for optical clinics. Built using DevExpress controls, this application offers a drag-and-drop interface for managing patient appointments, optometrist schedules, and resource allocation. It significantly reduced appointment conflicts and improved clinic efficiency.',
        technologies: ['DevExpress', 'WinForms', 'C#', '.NET Framework', 'SQL'],
        link: '#'
    },
    {
        title: 'Exacta & Team POS',
        category: 'POS / WinForms',
        image: '/images/exacta-pos-bg.png',
        description: 'A feature-rich Point of Sale (POS) solution for retail businesses. Developed using WinForms, it supports barcode scanning, inventory management, and multi-tender payments. The system is designed for speed and reliability in high-volume retail environments.',
        technologies: ['WinForms', 'C#', '.NET', 'SQL Server', 'Crystal Reports'],
        link: '#'
    }
];

const defaultTiltOptions = {
    reverse: false,  // reverse the tilt direction
    max: 15,     // max tilt rotation (degrees)
    perspective: 1000,   // Transform perspective, the lower the more extreme the tilt gets.
    scale: 1.05,   // 2 = 200%, 1.5 = 150%, etc..
    speed: 1000,   // Speed of the enter/exit transition
    transition: true,   // Set a transition on enter/exit.
    axis: null,   // What axis should be disabled. Can be X or Y.
    reset: true,   // If the tilt effect has to be reset on exit.
    easing: "cubic-bezier(.03,.98,.52,.99)",    // Easing on enter/exit.
}

const Portfolio = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="portfolio" className={styles.portfolio}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>Projects</h2>
                    <p>My Latest Work</p>
                </motion.div>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => setSelectedProject(project)}
                        >
                            <Tilt options={defaultTiltOptions} className={styles.item}>
                                <div className={styles.image}>
                                    {project.image ? (
                                        <img src={project.image} alt={project.title} />
                                    ) : (
                                        <div className={styles.imgPlaceholder}>
                                            <FaLaptopCode />
                                            <h3>{project.title}</h3>
                                        </div>
                                    )}
                                    <div className={styles.projectTitle}>
                                        <h3>{project.title}</h3>
                                    </div>
                                    <div className={styles.overlay}>
                                        <div className={styles.icon}>
                                            <FaLaptopCode />
                                        </div>
                                        <h3>{project.title}</h3>
                                        <p>{project.category}</p>
                                        <button className={styles.viewBtn} onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedProject(project);
                                        }}>View Project</button>
                                    </div>
                                </div>
                            </Tilt>
                        </motion.div>
                    ))}
                </div>
            </div>
            <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </section>
    );
};

export default Portfolio;
