import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import './Projects.css';

function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProjects() {
            try {
                const { data, error } = await supabase.from('projects').select('*').order('display_order', { ascending: true });
                if (error) throw error;
                setProjects(data);
            } catch (err) { console.error(err); }
            finally { setLoading(false); }
        }
        fetchProjects();
    }, []);

    return (
        <section id="projects" className="projects section">
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>
                {loading ? (
                    <div className="loader"><Loader2 size={40} className="animate-spin" /></div>
                ) : (
                    <div className="projects-grid">
                        {projects.map((project) => (
                            <motion.div key={project.id} className="project-card glass-card" whileHover={{ y: -10 }}>
                                <img src={project.image_url} alt={project.title} className="project-image" />
                                <div className="project-info">
                                    <h3>{project.title}</h3>
                                    <p>{project.description}</p>
                                    <div className="project-links">
                                        {project.github_url && <a href={project.github_url}><Github size={20} /></a>}
                                        {project.demo_url && <a href={project.demo_url}><ExternalLink size={20} /></a>}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default Projects;
