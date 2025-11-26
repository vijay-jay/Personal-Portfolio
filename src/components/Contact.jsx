import React, { useState } from 'react';
import styles from './Contact.module.scss';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        console.log(formData);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className={styles.contact}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2>Contact Me</h2>
                    <p>Get In Touch</p>
                </motion.div>

                <div className={styles.content}>
                    <div className={styles.info}>
                        <div className={styles.item}>
                            <div className={styles.icon}><FaEnvelope /></div>
                            <div>
                                <h4>Email</h4>
                                <p>developer.vijay.j@gmail.com</p>
                            </div>
                        </div>
                        <div className={styles.item}>
                            <div className={styles.icon}><FaPhone /></div>
                            <div>
                                <h4>Phone</h4>
                                <p>+91 7845786702</p>
                            </div>
                        </div>
                        <div className={styles.item}>
                            <div className={styles.icon}><FaMapMarkerAlt /></div>
                            <div>
                                <h4>Location</h4>
                                <p>Chennai, India</p>
                            </div>
                        </div>
                    </div>

                    <form className={styles.form} onSubmit={handleSubmit}>
                        <div className={styles.formGroup}>
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <textarea
                                name="message"
                                placeholder="Message"
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className={styles.btn}>
                            {submitted ? 'Message Sent!' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
