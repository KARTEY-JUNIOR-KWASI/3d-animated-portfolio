import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

const FloatingCube = ({ position, color, speed }) => {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * speed;
      meshRef.current.rotation.y = clock.getElapsedTime() * speed * 0.7;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Box ref={meshRef} args={[1, 1, 1]} position={position}>
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </Box>
    </Float>
  );
};

const About = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="about" ref={ref}>
      <div className="grid-background"></div>
      
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            About <span className="gradient-text">BigJuu Tech</span>
          </h2>
          <p className="section-subtitle">Where Innovation Meets Excellence</p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-3d"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1} />
              <pointLight position={[-10, -10, -5]} color="#ff6b35" intensity={0.8} />
              <FloatingCube position={[-1.5, 0, 0]} color="#ff6b35" speed={0.3} />
              <FloatingCube position={[1.5, 0, 0]} color="#00d4ff" speed={0.4} />
              <FloatingCube position={[0, 1.5, 0]} color="#00ffcc" speed={0.35} />
            </Canvas>
          </motion.div>

          <motion.div
            className="about-text"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.div className="about-card glass" variants={itemVariants}>
              <div className="card-icon">🚀</div>
              <h3>Our Mission</h3>
              <p>
                At BigJuu Tech, we&apos;re dedicated to empowering businesses across Ghana and beyond 
                through cutting-edge technology and innovative digital solutions. We transform 
                ideas into powerful digital experiences that drive growth and success.
              </p>
            </motion.div>

            <motion.div className="about-card glass" variants={itemVariants}>
              <div className="card-icon">💡</div>
              <h3>Our Vision</h3>
              <p>
                To be Africa&apos;s leading creative technology hub, setting new standards in 
                digital innovation and design excellence. We believe in the power of technology 
                to transform businesses and create meaningful connections.
              </p>
            </motion.div>

            <motion.div className="about-card glass" variants={itemVariants}>
              <div className="card-icon">⚡</div>
              <h3>Why Choose Us</h3>
              <p>
                We combine technical expertise with creative vision to deliver solutions that 
                not only meet but exceed expectations. Our team is passionate about staying ahead 
                of technology trends and delivering exceptional results.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
