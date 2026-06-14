"use client"; // This must be at the very top
import styles from '../contact.module.css'
import {handleSuccess,handleError} from '../utils'
import {ToastContainer} from 'react-toastify'

import { useState } from 'react';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e:any) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e:any) => {
        e.preventDefault();

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                handleSuccess('Success! Your message was sent')
                setFormData({ name: '', email: '', message: '' }); // Clear form
            } else {
                handleError('Something went wrong. Please try again')
            }
        } catch (error) {
            handleError('Error sending message')
        }
    };

    return (
        <div className={styles.mainContainer}>
                <div className={styles.contactContainer} >
                    <h1 className={styles.heading1}>Personal <span className={styles.heading2}>Information</span></h1>
                    <h2 className={styles.contactformh2}>Contact Us</h2>
                    <form className={styles.contactForm} onSubmit={handleSubmit}>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Name</label>
                            <input
                                type="text"
                                name="name"
                                className={styles.inputTextarea}
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Email</label>
                            <input
                                type="email"
                                name="email"
                                className={styles.inputTextarea}
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.label}>Message</label>
                            <textarea
                                name="message"
                                className={styles.inputTextarea}
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className={styles.btn}>
                            Submit
                        </button>
                    </form>
                </div>
                <ToastContainer/>
        </div>
    );
}