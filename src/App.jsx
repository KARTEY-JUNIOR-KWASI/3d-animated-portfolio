import { useEffect, useMemo, useRef, useState, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Stars } from '@react-three/drei'
import { motion } from 'framer-motion'

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

const services = [
  {
    title: 'Website Development',
    description:
      'Immersive, high-performance websites built with modern stacks tailored to your business goals.',
    icon: '🌐',
    accent: 'var(--accent-cyan)',
  },
  {
    title: 'Mobile App Development',
    description:
      'Cross-platform Flutter apps that deliver stunning experiences on Android and iOS.',
    icon: '📱',
    accent: 'var(--accent-orange)',
  },
  {
    title: 'Branding & Visual Identity',
    description:
      'Visual systems, logo design, and brand storytelling that connect with your audience.',
    icon: '🎨',
    accent: 'var(--accent-blue)',
  },
  {
    title: 'Brochure & Label Design',
    description:
      'Print-ready brochures, labels, and product kits with pixel-perfect detail.',
    icon: '🧾',
    accent: 'var(--accent-cyan)',
  },
  {
    title: 'Music Distribution',
    description:
      'Launch artists into the spotlight with organized distribution and analytics.',
    icon: '🎵',
    accent: 'var(--accent-blue)',
  },
  {
    title: 'Social Media & Marketing',
    description:
      'Content strategy, SMS & email marketing, and growth campaigns that scale.',
    icon: '📢',
    accent: 'var(--accent-orange)',
  },
]

const projects = [
  {
    title: 'Akyede Digital Experience',
    category: 'Web Platform',
    description:
      'A storytelling-first commerce site blending 3D product explorers with real-time analytics.',
    highlights: ['3D product orbit', 'CMS powered', 'Conversion uplift +36%'],
  },
  {
    title: 'Pulse Med Mobile',
    category: 'Mobile App',
    description:
      'A patient companion app that brings telehealth, diagnostics, and AI triage into a single touchpoint.',
    highlights: ['Flutter', 'HIPAA-ready', 'Realtime notifications'],
  },
  {
    title: 'TribeSound Records',
    category: 'Music Distribution',
    description:
      'Label dashboard for music releases, royalty tracking, and artist asset management.',
    highlights: ['Music analytics', 'Automated payouts', 'Brand system'],
  },
]

const skills = [
  { name: 'HTML', level: 98 },
  { name: 'CSS', level: 96 },
  { name: 'JavaScript', level: 94 },
  { name: 'Node.js', level: 88 },
  { name: 'Python', level: 86 },
  { name: 'Flutter', level: 90 },
  { name: 'C++', level: 82 },
  { name: 'Java', level: 84 },
  { name: 'Photoshop', level: 92 },
  { name: 'CorelDRAW', level: 89 },
  { name: 'Figma', level: 93 },
  { name: 'Canva', level: 90 },
]

const testimonials = [
  {
    quote:
      '“BigJuu Tech turned our logistics brand into an intelligent digital experience. Their attention to detail and speed is unmatched.”',
    name: 'Ama Boateng',
    title: 'CMO, SwiftRoute Ghana',
  },
  {
    quote:
      '“From strategy to launch, the team made our music distribution effortless. The dashboard feels futuristic yet friendly.”',
    name: 'Kwesi Nyame',
    title: 'Founder, TribeSound Records',
  },
]

const socials = [
  { label: 'WhatsApp', href: 'https://wa.me/233555000000' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/bigjuu-tech' },
  { label: 'Instagram', href: 'https://www.instagram.com/bigjuutech' },
  { label: 'YouTube', href: 'https://www.youtube.com/@bigjuutech' },
]

const techStack = [
  'HTML',
  'CSS',
  'JavaScript',
  'Node.js',
  'Python',
  'Flutter',
  'C++',
  'Java',
  'Photoshop',
  'CorelDRAW',
  'Figma',
  'Canva',
]

const RotatingCore = () => {
  const group = useRef(null)

  useFrame(({ clock }) => {
    if (!group.current) return
    const elapsed = clock.getElapsedTime()
    group.current.rotation.y = elapsed * 0.35
    group.current.rotation.x = Math.sin(elapsed * 0.15) * 0.4
  })

  return (
    <group ref={group}>
      <mesh scale={1.4}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color='#38bdf8'
          emissive='#0ea5e9'
          emissiveIntensity={0.9}
          metalness={0.4}
          roughness={0.3}
          wireframe
        />
      </mesh>
      <Float speed={1.5} rotationIntensity={0.9} floatIntensity={0.6}>
        <mesh scale={2.1}>
          <torusKnotGeometry args={[1, 0.2, 200, 32]} />
          <meshStandardMaterial
            color='#f97316'
            emissive='#fb923c'
            emissiveIntensity={0.6}
            metalness={0.2}
            roughness={0.4}
          />
        </mesh>
      </Float>
    </group>
  )
}

const NeonParticles = () => {
  const ref = useRef(null)
  const positions = useMemo(() => {
    const points = new Float32Array(1500)
    for (let i = 0; i < points.length; i += 3) {
      const radius = 2.8 + Math.random() * 2.5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      points[i] = radius * Math.sin(phi) * Math.cos(theta)
      points[i + 1] = radius * Math.sin(phi) * Math.sin(theta)
      points[i + 2] = radius * Math.cos(phi)
    }
    return points
  }, [])

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.08
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach='attributes-position'
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color='#38bdf8'
        size={0.05}
        sizeAttenuation
        depthWrite={false}
        transparent
        opacity={0.45}
      />
    </points>
  )
}

const FloatingNodes = () => {
  const nodes = useMemo(
    () =>
      new Array(5).fill(0).map((_, index) => ({
        position: [
          Math.sin(index * 1.3) * 2.5,
          Math.cos(index * 1.1) * 1.6,
          -0.6 + index * 0.3,
        ],
        color: index % 2 === 0 ? '#f97316' : '#38bdf8',
        scale: 0.35 + Math.random() * 0.2,
      })),
    [],
  )

  return nodes.map((node, idx) => (
    <Float key={idx} speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh position={node.position} scale={node.scale}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial emissive={node.color} emissiveIntensity={1.1} color={node.color} />
      </mesh>
    </Float>
  ))
}

const SectionHeader = ({ eyebrow, title, description }) => (
  <motion.div
    className='section-header'
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
  >
    {eyebrow && <span className='eyebrow'>{eyebrow}</span>}
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </motion.div>
)

const App = () => {
  const [navSolid, setNavSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setNavSolid(window.scrollY > 80)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavigate = (id) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className='app-shell'>
      <nav className={`navbar ${navSolid ? 'navbar-solid' : ''}`}>
        <div className='brand-mark' onClick={() => handleNavigate('hero')}>
          <span>BigJuu</span>
          <span>Tech</span>
        </div>
        <div className='nav-links'>
          {navItems.map((item) => (
            <button key={item.id} type='button' onClick={() => handleNavigate(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
        <motion.button
          type='button'
          className='cta-chip'
          whileTap={{ scale: 0.95 }}
          onClick={() => handleNavigate('contact')}
        >
          Work With BigJuu Tech
        </motion.button>
      </nav>

      <main>
        <section id='hero' className='hero-section'>
          <div className='hero-backdrop' />
          <div className='hero-grid'>
            <motion.div
              className='hero-copy'
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div className='tagline'>Innovating the Future of Digital Experience</div>
              <h1>
                BigJuu Tech is the creative technology studio building <span>futuristic</span> solutions for bold
                brands.
              </h1>
              <p>
                From immersive websites to full-stack product ecosystems, we blend code, design, 3D storytelling, and
                marketing intelligence to amplify Ghanaian and global innovators.
              </p>
              <div className='hero-actions'>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  type='button'
                  className='primary-btn'
                  onClick={() => handleNavigate('projects')}
                >
                  Explore Projects
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  type='button'
                  className='secondary-btn'
                  onClick={() => handleNavigate('contact')}
                >
                  Book a Discovery Call
                </motion.button>
              </div>
              <div className='hero-meta'>
                <div>
                  <span className='meta-label'>HQ</span>
                  <span>Accra, Ghana</span>
                </div>
                <div>
                  <span className='meta-label'>Focus</span>
                  <span>Creative Tech & Digital Growth</span>
                </div>
                <div>
                  <span className='meta-label'>Specialty</span>
                  <span>3D Experiences & Product Strategy</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className='hero-visual'
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              <div className='canvas-wrapper'>
                <Canvas camera={{ position: [0, 0, 6], fov: 42 }}>
                  <color attach='background' args={['#040711']} />
                  <ambientLight intensity={0.8} />
                  <directionalLight position={[6, 6, 4]} intensity={1.2} color='#f97316' />
                  <pointLight position={[-5, -3, -5]} intensity={0.6} color='#38bdf8' />
                  <Suspense fallback={null}>
                    <RotatingCore />
                    <NeonParticles />
                    <FloatingNodes />
                  </Suspense>
                  <Stars radius={80} depth={50} count={1200} factor={4} fade speed={1} />
                  <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.8} />
                </Canvas>
              </div>
              <div className='hero-floating-card'>
                <span>Multi-disciplinary Studio</span>
                <strong>Web · Mobile · Branding · Growth</strong>
              </div>
            </motion.div>
          </div>
        </section>

        <section id='about' className='about-section'>
          <SectionHeader
            eyebrow='About BigJuu Tech'
            title='Empowering brands with inventive technology & design.'
            description='We architect experiences that feel alive. Our process fuses research, storytelling, and technical depth to build digital products that scale with your ambition.'
          />
          <div className='about-grid'>
            <motion.div
              className='about-story'
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <p>
                Based in Ghana, BigJuu Tech reimagines how businesses express and scale their ideas. We create intuitive
                platforms, compelling visuals, and data-led launch campaigns that open new growth channels. Every pixel
                and line of code is crafted to resonate with your audience and drive measurable impact.
              </p>
              <p>
                Whether you need a 3D-powered product launch, a responsive app ecosystem, or a cohesive brand identity,
                our team merges creativity and engineering to deliver experiences that feel futuristic yet purposeful.
              </p>
              <div className='mission-capsule'>
                <span>Mission</span>
                <strong>Empower African innovation through premium digital craftsmanship.</strong>
              </div>
              <div className='tech-stack'>
                {techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className='about-visual'
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <div className='desk-scene'>
                <div className='desk-monitor'>
                  <span>Live Prototyping</span>
                  <strong>Figma ↔ Code ↔ Launch</strong>
                </div>
                <div className='desk-lights'>
                  <span />
                  <span />
                  <span />
                </div>
                <div className='desk-detail'>
                  <p>Creative technologists syncing brand, code, and growth funnels.</p>
                  <div className='desk-badges'>
                    <span>Spline-ready 3D</span>
                    <span>Motion Design</span>
                    <span>Automation</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id='services' className='services-section'>
          <SectionHeader
            eyebrow='Capabilities'
            title='Full-spectrum digital services engineered for momentum.'
            description='Every engagement is bespoke. Our modular service pods plug into your launch timeline with pixel-perfect execution.'
          />
          <div className='services-grid'>
            {services.map((service) => (
              <motion.div
                key={service.title}
                className='service-card'
                whileHover={{ translateY: -12, rotateX: 8, rotateY: -4 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
              >
                <span className='service-icon' style={{ color: service.accent }}>
                  {service.icon}
                </span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className='service-accent' style={{ background: service.accent }} />
              </motion.div>
            ))}
          </div>
        </section>

        <section id='projects' className='projects-section'>
          <SectionHeader
            eyebrow='Selected Work'
            title='Projects that fuse storytelling, systems thinking, and motion.'
            description='A look at how BigJuu Tech prototypes the future for visionary partners across industries.'
          />
          <div className='projects-grid'>
            {projects.map((project) => (
              <motion.article
                key={project.title}
                className='project-card'
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <div className='project-glow' />
                <div className='project-meta'>
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                </div>
                <p>{project.description}</p>
                <ul>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </section>

        <section id='skills' className='skills-section'>
          <SectionHeader
            eyebrow='Tech & Design Arsenal'
            title='A multidimensional toolkit sharpened for innovation.'
            description='From engineering complex web architectures to curating branded visuals, BigJuu Tech brings cross-disciplinary mastery.'
          />
          <div className='skills-grid'>
            {skills.map((skill) => (
              <motion.div
                key={skill.name}
                className='skill-orb'
                whileHover={{ scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              >
                <div className='orb' style={{ ['--fill']: `${skill.level}%` }}>
                  <span>{skill.level}%</span>
                </div>
                <h4>{skill.name}</h4>
              </motion.div>
            ))}
          </div>
        </section>

        <section className='testimonials-section'>
          <SectionHeader
            eyebrow='Voices'
            title='Trusted by creators, founders, and growth teams.'
            description='Clients partner with BigJuu Tech when they need a creative technology studio that ships artistry and utility in equal measure.'
          />
          <div className='testimonials-grid'>
            {testimonials.map((testimonial) => (
              <motion.blockquote
                key={testimonial.name}
                className='testimonial-card'
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <p>{testimonial.quote}</p>
                <footer>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.title}</span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </section>

        <section id='contact' className='contact-section'>
          <SectionHeader
            eyebrow='Let’s Collaborate'
            title='Tell us about the future you want to build.'
            description='Drop us a message and we’ll craft a tailored roadmap that merges design, technology, and marketing firepower.'
          />
          <div className='contact-grid'>
            <motion.form
              className='contact-form'
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              onSubmit={(event) => event.preventDefault()}
            >
              <label>
                <span>Name</span>
                <input type='text' name='name' placeholder='Your name' required />
              </label>
              <label>
                <span>Email</span>
                <input type='email' name='email' placeholder='you@company.com' required />
              </label>
              <label className='full-width'>
                <span>Project Vision</span>
                <textarea name='message' placeholder='Share your goals, timeline, and dream outcomes.' rows={4} required />
              </label>
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} type='submit'>
                Send Message
              </motion.button>
            </motion.form>

            <motion.div
              className='contact-info'
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <div className='contact-card'>
                <h3>Let’s build something iconic.</h3>
                <p>
                  Schedule a discovery session or ping us via WhatsApp. We collaborate across time zones and craft
                  playbooks tailored to your launch momentum.
                </p>
                <div className='contact-meta'>
                  <div>
                    <span>Availability</span>
                    <strong>Mon - Sat · 09:00 - 19:00 GMT</strong>
                  </div>
                  <div>
                    <span>Email</span>
                    <strong>hello@bigjuutech.com</strong>
                  </div>
                </div>
              </div>
              <div className='social-links'>
                {socials.map((social) => (
                  <a key={social.label} href={social.href} target='_blank' rel='noreferrer noopener'>
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className='site-footer'>
        <div>
          <strong>BigJuu Tech</strong>
          <span>© {new Date().getFullYear()} BigJuu Tech. Crafted in Ghana with imagination and precision.</span>
        </div>
        <div className='footer-links'>
          <button type='button' onClick={() => handleNavigate('services')}>
            Services
          </button>
          <button type='button' onClick={() => handleNavigate('projects')}>
            Portfolio
          </button>
          <button type='button' onClick={() => handleNavigate('contact')}>
            Start a Project
          </button>
        </div>
      </footer>
    </div>
  )
}

export default App