import { motion } from 'framer-motion';
import './Skills.css';

function Skills() {
    const skills = [
        { name: 'React', level: 90 },
        { name: 'Three.js', level: 85 },
        { name: 'Node.js', level: 80 },
        { name: 'Supabase', level: 95 },
    ];

    return (
        <section id="skills" className="skills section">
            <div className="container">
                <h2 className="section-title">Skills</h2>
                <div className="skills-list">
                    {skills.map((skill, i) => (
                        <div key={i} className="skill-item">
                            <div className="skill-info">
                                <span>{skill.name}</span>
                                <span>{skill.level}%</span>
                            </div>
                            <div className="skill-bar-bg">
                                <motion.div className="skill-bar" initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} transition={{ duration: 1.5 }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
