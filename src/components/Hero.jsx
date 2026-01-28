import { useRef, Suspense } from 'react';
import Spline from '@splinetool/react-spline';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import './Hero.css';

function Hero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

    return (
        <section id="home" className="hero" ref={containerRef}>
            <motion.div className="hero-3d-container" style={{ opacity, scale }}>
                <Suspense fallback={<div className="spline-loader">Loading 3D Experience...</div>}>
                    <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />
                </Suspense>
            </motion.div>

            <div className="container">
                <motion.div className="hero-content" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ y }}>
                    <div className="hero-badge">
                        <Sparkles size={14} />
                        <span>Available for Freelance</span>
                    </div>
                    <h1 className="hero-title">
                        <span className="title-line">Creative</span>
                        <span className="title-line gradient-text">Developer</span>
                    </h1>
                    <p className="hero-subtitle">Crafting premium 3D digital experiences with modern tech stacks.</p>
                    <div className="hero-actions">
                        <a href="#projects" className="btn btn-primary">Explore Work</a>
                        <a href="#contact" className="btn btn-secondary">Let's Connect</a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default Hero;
