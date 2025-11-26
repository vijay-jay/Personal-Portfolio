import React from 'react';
import { FaHome, FaUser, FaBriefcase, FaEnvelope, FaFolderOpen } from 'react-icons/fa';
import styles from './Sidebar.module.scss';

const Sidebar = () => {
    return (
        <div className={styles.sidebar}>
            <div className={styles.logo}>
                <h1>Vijay J</h1>
            </div>
            <nav className={styles.nav}>
                <ul>
                    <li><a href="#home"><FaHome /> <span>Home</span></a></li>
                    <li><a href="#about"><FaUser /> <span>About</span></a></li>
                    <li><a href="#services"><FaBriefcase /> <span>Services</span></a></li>
                    <li><a href="#portfolio"><FaFolderOpen /> <span>Projects</span></a></li>
                    <li><a href="#contact"><FaEnvelope /> <span>Contact</span></a></li>
                </ul>
            </nav>
            <div className={styles.footer}>
                <p>&copy; 2025 Vijay J</p>
            </div>
        </div>
    );
};

export default Sidebar;
