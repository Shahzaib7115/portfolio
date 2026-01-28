import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import './Contact.css';

function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const { error } = await supabase.from('contact_messages').insert([formData]);
        setIsSubmitting(false);
        if (error) setStatus('error');
        else {
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
        }
    };

    return (
        <section id="contact" className="contact section">
            <div className="container">
                <h2 className="section-title text-center">Get In Touch</h2>
                <form onSubmit={handleSubmit} className="contact-form glass-card">
                    <input type="text" placeholder="Name" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    <input type="email" placeholder="Email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                    <textarea placeholder="Message" rows="5" required value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />
                    <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                    <AnimatePresence>
                        {status === 'success' && <p className="success"><CheckCircle2 size={18} /> Message sent!</p>}
                        {status === 'error' && <p className="error"><AlertCircle size={18} /> Error sending message.</p>}
                    </AnimatePresence>
                </form>
            </div>
        </section>
    );
}

export default Contact;
