import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, OrbitControls, Points, PointMaterial, Sphere, TorusKnot } from '@react-three/drei'
import { motion } from 'framer-motion'
import {
  FaArrowDown,
  FaEnvelope,
  FaGlobe,
  FaInstagram,
  FaLinkedin,
  FaMobileAlt,
  FaPaintBrush,
  FaPlayCircle,
  FaShareAlt,
  FaWhatsapp,
  FaYoutube,
  FaJava,
} from 'react-icons/fa'
import { PiStrategyBold } from 'react-icons/pi'
import {
  SiFlutter,
  SiJavascript,
  SiPython,
  SiCplusplus,
  SiNodedotjs,
  SiFigma,
  SiAdobephotoshop,
  SiHtml5,
  SiCss3,
  SiCanva,
} from 'react-icons/si'

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const services = [
  {
    title: 'Website Development',
    description: 'Immersive, high-performance web experiences tailored to your brand and business goals.',
    icon: FaGlobe,
  },
  {
    title: 'Mobile App Development',
    description: 'Cross-platform Flutter applications that feel native and deliver seamless user journeys.',
    icon: FaMobileAlt,
  },
  {
    title: 'Branding & Visual Identity',
    description: 'Neon-glassmorphism visuals, brand systems, and design language that stand out.',
    icon: FaPaintBrush,
  },
  {
    title: 'Brochure & Label Design',
    description: 'Print-ready, pixel-perfect collateral crafted to communicate and convert.',
    icon: PiStrategyBold,
  },
  {
    title: 'Music Distribution',
    description: 'Digital distribution strategies that connect artists with the right audience globally.',
    icon: FaPlayCircle,
  },
  {
    title: 'Social Media Management',
    description: 'Content, campaigns, and community growth engineered for engagement.',
    icon: FaShareAlt,
  },
  {
    title: 'SMS & Email Marketing',
    description: 'Automated communication funnels with trackable performance insights.',
    icon: FaEnvelope,
  },
  {
    title: 'Tech & Design Skills',
    description: 'Expert-led consulting to unlock modern stacks, tools, and creative workflows.',
    icon: FaGlobe,
  },
]

const projects = [
  {
    title: 'Aurora Commerce Platform',
    description: 'Full-stack marketplace with adaptive theming, live inventory, and XR-ready showrooms.',
    stack: ['React', 'Node.js', 'Three.js'],
  },
  {
    title: 'Pulse Ghana Media Hub',
    description: 'AI-augmented content curation portal with immersive storytelling layouts for mobile.',
    stack: ['Next.js', 'Framer Motion', 'Figma'],
  },
  {
    title: 'BigJuu Music Vault',
    description: 'Artist-first distribution dashboard with analytics, milestone alerts, and smart payouts.',
    stack: ['Flutter', 'Firebase', 'Python'],
  },
  {
    title: 'Savanna Identity System',
    description: 'Brand & packaging suite translating Ghanaian heritage into futuristic, export-ready visuals.',
    stack: ['Photoshop', 'CorelDRAW', 'Canva'],
  },
]

const skills = [
  { name: 'HTML', icon: SiHtml5 },
  { name: 'CSS', icon: SiCss3 },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'Python', icon: SiPython },
  { name: 'Flutter', icon: SiFlutter },
  { name: 'C++', icon: SiCplusplus },
  { name: 'Java', icon: FaJava },
  { name: 'Photoshop', icon: SiAdobephotoshop },
  { name: 'CorelDRAW', icon: PiStrategyBold },
  { name: 'Figma', icon: SiFigma },
  { name: 'Canva', icon: SiCanva },
]

const testimonials = [
  {
    quote:
      'BigJuu Tech transformed our brand presence with interactive experiences that doubled our engagement in weeks.',
    name: 'Akosua Mensah',
    role: 'Marketing Lead, Accra Creative Hub',
  },
  {
    quote:
      'From strategy to deployment, the team delivered intuitive platforms that scale with our growth.',
    name: 'Kwame Frimpong',
    role: 'Founder, Pulse Ghana',
  },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 48 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

const HeroScene = () => {
  const knotRef = useRef(null)
  const sphereRef = useRef(null)
  useFrame(() => {
    if (knotRef.current) {
      knotRef.current.rotation.x += 0.0025
      knotRef.current.rotation.y += 0.002
    }
    if (sphereRef.current) {
      sphereRef.current.rotation.y += 0.0015
    }
  })

  const particles = useMemo(() => {
    const count = 500
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 12
      positions[i + 1] = (Math.random() - 0.5) * 12
      positions[i + 2] = (Math.random() - 0.5) * 12
    }
    return positions
  }, [])

  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[4, 6, 6]} intensity={1.2} />
      <Float
        speed={1.8}
        rotationIntensity={1.3}
        floatIntensity={1.2}
      >
        <TorusKnot ref={knotRef} args={[1, 0.35, 128, 32]}>
          <meshStandardMaterial
            color='#27c2ff'
            metalness={0.7}
            roughness={0.25}
            emissive='#1a7bff'
            emissiveIntensity={0.72}
          />
        </TorusKnot>
      </Float>
      <Float speed={1.1} rotationIntensity={0.75} floatIntensity={1.5}>
        <Sphere ref={sphereRef} args={[1.8, 64, 64]} position={[0, 0, -2]}>
          <MeshDistortMaterial
            color='#ff7b3e'
            attach='material'
            distort={0.45}
            speed={2}
            roughness={0.1}
            metalness={0.3}
          />
        </Sphere>
      </Float>
      <Points positions={particles} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color='#1f9bff'
          size={0.045}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.6} />
    </>
  )
}

const FloatingNav = () => (
  <motion.nav
    className='floating-nav'
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
  >
    <a href='#hero' className='nav-logo'>
      BigJuu <span>Tech</span>
    </a>
    <div className='nav-links'>
      {navLinks.map((link) => (
        <a key={link.label} href={link.href}>
          {link.label}
        </a>
      ))}
    </div>
    <a className='nav-cta' href='#contact'>Work With Us</a>
  </motion.nav>
)

const SectionHeading = ({ title, subtitle }) => (
  <div className='section-heading'>
    <motion.span
      className='subtitle'
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
    >
      {subtitle}
    </motion.span>
    <motion.h2
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
      viewport={{ once: true }}
    >
      {title}
    </motion.h2>
  </div>
)

const ServiceCard = ({ service }) => {
  const Icon = service.icon
  return (
    <motion.article
      className='service-card'
      whileHover={{ rotateX: -6, rotateY: 6, translateZ: 12 }}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
    >
      <div className='service-icon'>
        <Icon />
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </motion.article>
  )
}

const ProjectCard = ({ project }) => (
  <motion.article
    className='project-card'
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
    viewport={{ once: true }}
  >
    <div className='project-visual'>
      <div className='project-holo' />
      <div className='project-glare' />
      <span className='project-label'>3D Preview</span>
    </div>
    <div className='project-content'>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className='project-stack'>
        {project.stack.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <button type='button'>View case study</button>
    </div>
  </motion.article>
)

const SkillOrb = ({ name, icon: Icon }) => (
  <motion.div
    className='skill-orb'
    whileHover={{ scale: 1.08 }}
    transition={{ type: 'spring', stiffness: 250, damping: 16 }}
  >
    <div className='skill-icon'>
      <Icon />
    </div>
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.15, duration: 0.4 }}
      viewport={{ once: true }}
    >
      {name}
    </motion.span>
  </motion.div>
)

const TestimonialCard = ({ testimonial }) => (
  <motion.article
    className='testimonial-card'
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
    viewport={{ once: true }}
  >
    <p>“{testimonial.quote}”</p>
    <div className='testimonial-meta'>
      <span>{testimonial.name}</span>
      <small>{testimonial.role}</small>
    </div>
  </motion.article>
)

const App = () => {
  return (
    <div className='app'>
      <FloatingNav />
      <main>
        <section id='hero' className='hero-section'>
          <div className='hero-canvas-wrap'>
            <Canvas camera={{ position: [0, 0, 6], fov: 52 }}>
              <color attach='background' args={['#05070f']} />
              <HeroScene />
            </Canvas>
          </div>
          <motion.div
            className='hero-content'
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className='hero-tag'>Innovating the Future of Digital Experience</span>
            <h1>
              BigJuu <span>Tech</span>
            </h1>
            <p>
              A Ghana-based creative technology studio crafting immersive platforms, expressive identities, and
              intelligent growth systems for brands at the edge of innovation.
            </p>
            <div className='hero-actions'>
              <a className='primary-cta' href='#contact'>
                Work With BigJuu Tech
              </a>
              <a className='outline-cta' href='#projects'>
                <FaArrowDown />
                Explore portfolio
              </a>
            </div>
            <div className='hero-socials'>
              <a href='https://wa.me/233000000000' target='_blank' rel='noreferrer'>
                <FaWhatsapp />
                WhatsApp
              </a>
              <a href='https://www.linkedin.com' target='_blank' rel='noreferrer'>
                <FaLinkedin />
                LinkedIn
              </a>
              <a href='https://www.instagram.com' target='_blank' rel='noreferrer'>
                <FaInstagram />
                Instagram
              </a>
              <a href='https://www.youtube.com' target='_blank' rel='noreferrer'>
                <FaYoutube />
                YouTube
              </a>
            </div>
          </motion.div>
        </section>

        <motion.section id='about' className='section about-section' variants={fadeInUp} initial='hidden' whileInView='show' viewport={{ once: true }}>
          <SectionHeading title='Empowering Ghanaian Innovation' subtitle='About BigJuu Tech' />
          <div className='about-content'>
            <motion.div className='about-story' variants={fadeInUp}>
              <p>
                BigJuu Tech blends storytelling with technology to build purposeful digital ecosystems. From concept to
                production, we ignite experiences that sync strategy, design, and code—empowering ambitious brands across
                Ghana and beyond.
              </p>
              <p>
                We believe in experimentation, empathy, and measurable impact. Our studio thrives where neon futurism
                meets African ingenuity, giving businesses the clarity and momentum to lead their industries.
              </p>
            </motion.div>
            <motion.div
              className='about-visual'
              initial={{ opacity: 0, scale: 0.88 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              viewport={{ once: true }}
            >
              <div className='avatar-wrap'>
                <img src='/man.png' alt='BigJuu Tech Futuristic Avatar' />
                <span className='glow' />
              </div>
            </motion.div>
          </div>
        </motion.section>

        <section id='services' className='section services-section'>
          <SectionHeading title='Full-spectrum Digital Solutions' subtitle='Services' />
          <div className='service-grid'>
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </section>

        <section id='projects' className='section projects-section'>
          <SectionHeading title='Immersive Experiences & Playable Concepts' subtitle='Projects & Experiments' />
          <div className='project-grid'>
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section id='skills' className='section skills-section'>
          <SectionHeading title='Tech & Design Stack' subtitle='Skill Matrix' />
          <motion.p
            className='skills-intro'
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            Our multidisciplinary toolkit combines engineering precision with visual storytelling to deliver future-ready
            platforms.
          </motion.p>
          <div className='skill-cloud'>
            {skills.map((skill) => (
              <SkillOrb key={skill.name} name={skill.name} icon={skill.icon} />
            ))}
          </div>
        </section>

        <section className='section testimonials-section'>
          <SectionHeading title='Trusted by Visionary Leaders' subtitle='Testimonials' />
          <div className='testimonial-grid'>
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </section>

        <section id='contact' className='section contact-section'>
          <SectionHeading title='Let’s Build the Next Digital Frontier' subtitle='Contact' />
          <div className='contact-grid'>
            <motion.div
              className='contact-panel'
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              viewport={{ once: true }}
            >
              <h3>Launch your next experience</h3>
              <p>
                Tell us about your idea, product, or challenge. We’ll co-create a roadmap that blends immersive visuals,
                smart automation, and measurable momentum.
              </p>
              <div className='contact-links'>
                <a href='mailto:studio@bigjuutech.com'>
                  <FaEnvelope /> studio@bigjuutech.com
                </a>
                <a href='https://wa.me/233000000000' target='_blank' rel='noreferrer'>
                  <FaWhatsapp /> +233 00 000 0000
                </a>
              </div>
              <div className='contact-socials'>
                <a href='https://www.linkedin.com' target='_blank' rel='noreferrer'>
                  <FaLinkedin />
                </a>
                <a href='https://www.instagram.com' target='_blank' rel='noreferrer'>
                  <FaInstagram />
                </a>
                <a href='https://www.youtube.com' target='_blank' rel='noreferrer'>
                  <FaYoutube />
                </a>
              </div>
            </motion.div>
            <motion.form
              className='contact-form'
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              viewport={{ once: true }}
            >
              <label htmlFor='name'>Name</label>
              <input id='name' name='name' placeholder='Your name' required />

              <label htmlFor='email'>Email</label>
              <input id='email' name='email' type='email' placeholder='you@company.com' required />

              <label htmlFor='message'>How can we help?</label>
              <textarea id='message' name='message' rows='4' placeholder='Project goals, timeline, or inspiration' />

              <button type='submit' className='primary-cta'>Send Message</button>
            </motion.form>
          </div>
        </section>
      </main>
      <footer className='footer'>
        <p>© {new Date().getFullYear()} BigJuu Tech. Crafted in Ghana with code & creativity.</p>
      </footer>
    </div>
  )
}

export default App