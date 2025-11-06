import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Services.css';

const servicesData = [
  {
    icon: '🌐',
    title: 'Website Development',
    description: 'Modern, responsive websites built with cutting-edge technologies. From landing pages to complex web applications.',
    color: '#ff6b35',
  },
  {
    icon: '📱',
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications that deliver seamless user experiences on iOS and Android.',
    color: '#00d4ff',
  },
  {
    icon: '🧾',
    title: 'Brochure & Label Design',
    description: 'Professional print designs that capture attention and communicate your brand message effectively.',
    color: '#00ffcc',
  },
  {
    icon: '🎨',
    title: 'Branding & Visual Identity',
    description: 'Complete brand identity solutions including logos, color schemes, and brand guidelines.',
    color: '#ff6b35',
  },
  {
    icon: '🎵',
    title: 'Music Distribution',
    description: 'Get your music on all major streaming platforms. We handle distribution, analytics, and royalty management.',
    color: '#00d4ff',
  },
  {
    icon: '📢',
    title: 'Social Media Management',
    description: 'Comprehensive social media strategies, content creation, and community management to grow your online presence.',
    color: '#00ffcc',
  },
  {
    icon: '✉️',
    title: 'SMS & Email Marketing',
    description: 'Targeted marketing campaigns that reach your audience directly with personalized messages.',
    color: '#ff6b35',
  },
  {
    icon: '💼',
    title: 'Digital Strategy',
    description: 'Complete digital transformation strategies to help your business thrive in the digital age.',
    color: '#00d4ff',
  },
];

const ServiceCard = ({ service, index }) => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <motion.div
      ref={ref}
      className="service-card glass"
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{
        y: -15,
        rotateY: 5,
        rotateX: 5,
        transition: { duration: 0.3 },
      }}
    >
      <div className="card-glow" style={{ background: service.color }}></div>
      
      <motion.div
        className="service-icon"
        whileHover={{ scale: 1.2, rotate: 360 }}
        transition={{ duration: 0.5 }}
      >
        {service.icon}
      </motion.div>

      <h3 className="service-title">{service.title}</h3>
      <p className="service-description">{service.description}</p>

      <div className="service-link">
        Learn More →
      </div>
    </motion.div>
  );
};

const Services = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section id="services" className="services" ref={ref}>
      <div className="grid-background"></div>
      
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: -50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="section-subtitle">Comprehensive Digital Solutions for Your Business</p>
        </motion.div>

        <div className="services-grid">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
