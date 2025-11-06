import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Projects.css';

const projectsData = [
  {
    title: 'E-Commerce Platform',
    category: 'Web Development',
    description: 'A full-featured online shopping platform with payment integration, inventory management, and admin dashboard.',
    image: '/p1.jpg',
    tags: ['React', 'Node.js', 'MongoDB'],
    color: '#ff6b35',
  },
  {
    title: 'Mobile Banking App',
    category: 'Mobile App',
    description: 'Secure mobile banking application with biometric authentication and real-time transaction tracking.',
    image: '/p2.jpg',
    tags: ['Flutter', 'Firebase', 'API'],
    color: '#00d4ff',
  },
  {
    title: 'Brand Identity Package',
    category: 'Branding',
    description: 'Complete brand identity including logo design, brand guidelines, and marketing materials.',
    image: '/p3.jpg',
    tags: ['Photoshop', 'Illustrator', 'Figma'],
    color: '#00ffcc',
  },
  {
    title: 'Restaurant Website',
    category: 'Web Development',
    description: 'Modern restaurant website with online ordering, reservation system, and menu management.',
    image: '/p4.jpg',
    tags: ['React', 'Express', 'MySQL'],
    color: '#ff6b35',
  },
  {
    title: 'Music Streaming Platform',
    category: 'Web & Mobile',
    description: 'Cross-platform music streaming service with playlist management and artist profiles.',
    image: '/p5.jpg',
    tags: ['React Native', 'Node.js', 'AWS'],
    color: '#00d4ff',
  },
  {
    title: 'Corporate Brochure Design',
    category: 'Print Design',
    description: 'Professional brochure design for corporate presentation and marketing purposes.',
    image: '/certificate.png',
    tags: ['CorelDRAW', 'Photoshop', 'InDesign'],
    color: '#00ffcc',
  },
];

const ProjectCard = ({ project, index }) => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      className="project-card"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10 }}
    >
      <div className="project-image-wrapper">
        <img src={project.image} alt={project.title} className="project-image" />
        <div className="project-overlay" style={{ background: `linear-gradient(135deg, ${project.color}dd, #000000dd)` }}>
          <motion.div
            className="overlay-content"
            initial={{ opacity: 0, y: 20 }}
            whileHover={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="project-tags">
              {project.tags.map((tag, i) => (
                <span key={i} className="tag">{tag}</span>
              ))}
            </div>
            <button className="view-project-btn">View Project →</button>
          </motion.div>
        </div>
      </div>

      <div className="project-info">
        <div className="project-category" style={{ color: project.color }}>
          {project.category}
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="grid-background"></div>
      
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">Showcasing Our Best Work</p>
        </motion.div>

        <div className="projects-grid">
          {projectsData.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
