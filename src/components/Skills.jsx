import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Sphere, Float } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Skills.css';

const skillsData = [
  { name: 'HTML', level: 95, category: 'Frontend', color: '#ff6b35' },
  { name: 'CSS', level: 95, category: 'Frontend', color: '#00d4ff' },
  { name: 'JavaScript', level: 90, category: 'Frontend', color: '#00ffcc' },
  { name: 'React', level: 90, category: 'Frontend', color: '#ff6b35' },
  { name: 'Node.js', level: 85, category: 'Backend', color: '#00d4ff' },
  { name: 'Python', level: 80, category: 'Backend', color: '#00ffcc' },
  { name: 'Flutter', level: 85, category: 'Mobile', color: '#ff6b35' },
  { name: 'Java', level: 75, category: 'Backend', color: '#00d4ff' },
  { name: 'C++', level: 70, category: 'Backend', color: '#00ffcc' },
  { name: 'Photoshop', level: 90, category: 'Design', color: '#ff6b35' },
  { name: 'Figma', level: 90, category: 'Design', color: '#00d4ff' },
  { name: 'CorelDRAW', level: 85, category: 'Design', color: '#00ffcc' },
  { name: 'Canva', level: 95, category: 'Design', color: '#ff6b35' },
];

const SkillSphere = ({ position, color, label }) => {
  const meshRef = useRef();
  const textRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.3;
    }
    if (textRef.current) {
      textRef.current.lookAt(0, 0, 5);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group position={position}>
        <Sphere ref={meshRef} args={[0.4, 32, 32]}>
          <meshStandardMaterial
            color={color}
            metalness={0.8}
            roughness={0.2}
            emissive={color}
            emissiveIntensity={0.3}
          />
        </Sphere>
        <Text
          ref={textRef}
          position={[0, -0.7, 0]}
          fontSize={0.15}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {label}
        </Text>
      </group>
    </Float>
  );
};

const SkillBar = ({ skill, index }) => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      className="skill-item"
      initial={{ opacity: 0, x: -50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <div className="skill-header">
        <span className="skill-name">{skill.name}</span>
        <span className="skill-percentage">{skill.level}%</span>
      </div>
      <div className="skill-bar-bg">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay: index * 0.05 }}
          style={{
            background: `linear-gradient(90deg, ${skill.color}, ${skill.color}aa)`,
            boxShadow: `0 0 20px ${skill.color}88`,
          }}
        />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const spherePositions = [
    [-2, 1.5, 0],
    [2, 1.5, 0],
    [-2, -1.5, 0],
    [2, -1.5, 0],
    [0, 0, 0],
  ];

  return (
    <section id="skills" className="skills" ref={ref}>
      <div className="grid-background"></div>
      
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">Our Expertise & Technologies</p>
        </motion.div>

        <div className="skills-content">
          <motion.div
            className="skills-3d"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1} />
              <pointLight position={[-10, -10, -5]} color="#ff6b35" intensity={0.8} />
              <SkillSphere position={spherePositions[0]} color="#ff6b35" label="Frontend" />
              <SkillSphere position={spherePositions[1]} color="#00d4ff" label="Backend" />
              <SkillSphere position={spherePositions[2]} color="#00ffcc" label="Mobile" />
              <SkillSphere position={spherePositions[3]} color="#ff6b35" label="Design" />
              <SkillSphere position={spherePositions[4]} color="#00d4ff" label="Cloud" />
            </Canvas>
          </motion.div>

          <div className="skills-bars">
            {skillsData.map((skill, index) => (
              <SkillBar key={index} skill={skill} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
