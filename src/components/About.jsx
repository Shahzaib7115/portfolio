import { motion } from 'framer-motion';
import { Palette, Code2, Rocket } from 'lucide-react';
import './About.css';

function About() {
    const cards = [
        { icon: Code2, title: 'Clean Code', text: 'Writing efficient, maintainable applications.' },
        { icon: Palette, title: 'Creative Design', text: 'Visual storytelling through digital art.' },
        { icon: Rocket, title: 'Performance', text: 'Optimized for speed and accessibility.' },
    ];

    return (
        <section id="about" className="about section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-grid">
                    {cards.map((card, i) => (
                        <motion.div key={i} className="glass-card about-card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }}>
                            <card.icon size={40} className="gradient-text" />
                            <h3>{card.title}</h3>
                            <p>{card.text}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default About;
