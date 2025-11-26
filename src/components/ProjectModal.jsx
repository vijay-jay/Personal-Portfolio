import React from 'react';
import styles from './ProjectModal.module.scss';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const ProjectModal = ({ project, onClose }) => {
    if (!project) return null;

    return (
        <AnimatePresence>
            <motion.div
                className={styles.backdrop}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className={styles.modal}
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 50, scale: 0.9 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <button className={styles.closeButton} onClick={onClose}>
                        <FaTimes />
                    </button>

                    <div className={styles.imageContainer}>
                        <img src={project.image} alt={project.title} />
                        <div className={styles.overlay}>
                            <h3>{project.title}</h3>
                            <span>{project.category}</span>
                        </div>
                    </div>

                    <div className={styles.content}>
                        <div className={styles.description}>
                            <h4>Project Overview</h4>
                            <p>{project.description}</p>
                        </div>

                        <div className={styles.techStack}>
                            <h4>Technologies Used</h4>
                            <div className={styles.tags}>
                                {project.technologies && project.technologies.map((tech, index) => (
                                    <span key={index} className={styles.tag}>{tech}</span>
                                ))}
                            </div>
                        </div>

                        <div className={styles.links}>
                            {project.github && (
                                <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.link}>
                                    <FaGithub /> View Code
                                </a>
                            )}
                            {project.link && (
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.link}>
                                    <FaExternalLinkAlt /> Live Demo
                                </a>
                            )}
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default ProjectModal;
