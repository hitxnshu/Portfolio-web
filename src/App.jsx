import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isLoaded, setIsLoaded] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' })
    setActiveSection(sectionId)
  }

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const formDataToSend = new FormData()
    formDataToSend.append('access_key', '328b55e2-6474-4f3b-a193-e88e63301a8f')
    formDataToSend.append('name', formData.name)
    formDataToSend.append('email', formData.email)
    formDataToSend.append('message', formData.message)
    
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formDataToSend
      })
      
      if (response.ok) {
        alert('Message sent successfully! I\'ll get back to you soon.')
        setFormData({ name: '', email: '', message: '' })
      } else {
        throw new Error('Form submission failed')
      }
    } catch (error) {
      alert('Failed to send message. Please try again or email me directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className={`app ${isLoaded ? 'loaded' : ''}`}>
      {/* Hero Section with Integrated Navbar */}
      <section id="home" className="hero">
        <nav className="navbar">
          <div className="nav-container">
            <ul className="nav-menu">
              {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                <li key={item} className="nav-item">
                  <button
                    className={`nav-link ${activeSection === item ? 'active' : ''}`}
                    onClick={() => scrollToSection(item)}
                  >
                    {item.toUpperCase()}
                  </button>
                </li>
              ))}
            </ul>
            <div className="social-links">
              <a href="https://github.com/hitxnshu" target="_blank" rel="noopener noreferrer" className="social-link">
                <svg viewBox="0 0 24 24" className="social-icon">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/hitanshu-goyal-034860324?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="social-link">
                <svg viewBox="0 0 24 24" className="social-icon">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://x.com/hitxnshu?t=NxJdcADlcNPU6mrI888J_Q&s=09" target="_blank" rel="noopener noreferrer" className="social-link">
                <svg viewBox="0 0 24 24" className="social-icon">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>
        </nav>
        
        <div className="hero-container">
          <div className="hero-left">
            <div className="hero-intro">
              <span className="greeting">Hello, I'm</span>
              <h1 className="hero-name">
                <span className="name-line">Hitanshu Goyal</span>
              </h1>
            </div>
            
            <div className="hero-role">
              <h2 className="role-title">
                <span className="title-line">Aspiring</span>
                <span className="title-line">Developer</span>
              </h2>
              <div className="role-tags">
                <span className="tag">Student</span>
                <span className="tag">Learner</span>
                <span className="tag">Problem Solver</span>
              </div>
            </div>
            
            <p className="hero-description">
              Passionate about creating efficient, scalable solutions using modern technologies. 
              Currently mastering Data Structures & Algorithms while building innovative web applications.
            </p>
            
            {/* <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">2+</span>
                <span className="stat-label">Years Coding</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">15+</span>
                <span className="stat-label">Projects Built</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5+</span>
                <span className="stat-label">Technologies</span>
              </div>
            </div> */}
            
            <div className="hero-actions">
              <button className="cta-primary" onClick={() => scrollToSection('projects')}>
                View Projects
              </button>
              <button className="cta-secondary" onClick={() => scrollToSection('contact')}>
                Get In Touch
              </button>
            </div>
          </div>
          <div className="hero-right">
            <div className="profile-image-container">
              <img 
                src="/profile-photo.png" 
                alt="Profile" 
                className="profile-image"
              />
              <div className="image-border"></div>
            </div>
          </div>
        </div>
        <div className="hero-animation">
          <div className="floating-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I'm an aspiring software engineer with a strong foundation in programming languages 
                and problem-solving. Currently focusing on Data Structures & Algorithms while 
                building full-stack applications.
              </p>
              <p>
                With expertise in Java and frontend technologies, I'm passionate about 
                creating efficient, scalable solutions and continuously learning new technologies 
                to solve complex problems.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat">
                <span className="stat-number">2+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">10+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Client Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          
          <div className="skills-categories">
            <div className="skill-category">
              <h3 className="category-title">Programming Languages</h3>
              <div className="skill-cards">
                {[
                  { name: 'Java', level: 'Intermediate', icon: '◼' },
                  { name: 'JavaScript', level: 'Intermediate', icon: '◼' },
                  { name: 'Python', level: 'Advanced', icon: '◼' }
                ].map((skill, index) => (
                  <div key={skill.name} className="skill-card" style={{ animationDelay: `${index * 0.1}s` }}>
                    <h4 className="skill-name">{skill.name}</h4>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="skill-category">
              <h3 className="category-title">Frontend Development</h3>
              <div className="skill-cards">
                {[
                  { name: 'React', level: 'Intermediate', icon: '◼' },
                  { name: 'HTML/CSS', level: 'Advanced', icon: '◼' },
                  { name: 'Responsive Design', level: 'Intermediate', icon: '◼' }
                ].map((skill, index) => (
                  <div key={skill.name} className="skill-card" style={{ animationDelay: `${(index + 3) * 0.1}s` }}>
                    <h4 className="skill-name">{skill.name}</h4>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="skill-category">
              <h3 className="category-title">Core Concepts</h3>
              <div className="skill-cards">
                {[
                  { name: 'Data Structures', level: 'Learning', icon: '◼' },
                  { name: 'Algorithms', level: 'Learning', icon: '◼' },
                  { name: 'Problem Solving', level: 'Intermediate', icon: '◼' }
                ].map((skill, index) => (
                  <div key={skill.name} className="skill-card" style={{ animationDelay: `${(index + 6) * 0.1}s` }}>
                    <h4 className="skill-name">{skill.name}</h4>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects & Achievements Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">Projects & Achievements</h2>
          
          <div className="projects-grid">
            {[
              {
                title: 'Client Business Website',
                description: 'Fully responsive business website built on contract with custom domain and hosting',
                tech: ['React', 'CSS3', 'Responsive Design'],
                isLive: true,
                liveUrl: 'https://iiciacademy.in',
                showCode: false,
                type: 'project'
              },
              {
                title: 'LeetCode Problem Solving',
                description: '100+ problems solved across Arrays, Strings, Linked Lists and Stacks',
                tech: ['Java', 'Data Structures'],
                isLive: true,
                liveUrl: 'https://leetcode.com/u/hitxnshu/',
                showCode: false,
                type: 'achievement',
                stats: '100+ Problems'
              },
              {
                title: 'More Projects Coming Soon',
                description: 'Currently working on exciting new projects including full-stack applications and advanced algorithms',
                tech: ['React', 'Java', 'Full-Stack'],
                isLive: false,
                type: 'coming-soon'
              }
            ].map((project, index) => (
              <div key={project.title} className={`project-card ${project.type}`} style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="project-content">
                  {project.stats && (
                    <div className="project-stats">{project.stats}</div>
                  )}
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
                <div className="project-actions">
                  {project.isLive ? (
                    <>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-btn">
                        {project.type === 'achievement' ? 'View Profile' : 'View Live'}
                      </a>
                      {project.showCode && (
                        <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="project-btn secondary">View Code</a>
                      )}
                    </>
                  ) : (
                    <>
                      <button className="project-btn" disabled>Coming Soon</button>
                      <button className="project-btn secondary" disabled>Private Repo</button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="contact-header">
            <h2 className="section-title">Let's Connect</h2>
            <p className="contact-subtitle">Ready to bring your ideas to life? Let's discuss your next project.</p>
          </div>
          
          <div className="contact-wrapper">
            <div className="contact-card">
              <div className="contact-info">
                <h3 className="contact-title">Get In Touch</h3>
                <p className="contact-description">
                  I'm currently seeking opportunities as a Software Developer. 
                  Whether it's a full-time role, internship, or freelance project, I'd love to hear from you.
                </p>
                
                <div className="contact-details">
                  <div className="contact-item">
                    <div className="contact-label">Email</div>
                    <a href="mailto:hitanshugoyal1724@gmail.com" className="contact-value">
                      hitanshugoyal1724@gmail.com
                    </a>
                  </div>
                  <div className="contact-item">
                    <div className="contact-label">Phone</div>
                    <a href="tel:+918727966835" className="contact-value">
                      +91 8727966835
                    </a>
                  </div>
                  <div className="contact-item">
                    <div className="contact-label">Location</div>
                    <span className="contact-value">Chitkara University, Punjab, India</span>
                  </div>
                </div>
                
                <div className="availability-status">
                  <div className="status-indicator"></div>
                  <span>Available for new opportunities</span>
                </div>
              </div>
              
              <div className="contact-form-section">
                <h4 className="form-title">Send a Message</h4>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <input type="hidden" name="access_key" value="328b55e2-6474-4f3b-a193-e88e63301a8f" />
                  <div className="form-group">
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Your Name" 
                      className="form-input" 
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input 
                      type="email" 
                      name="email"
                      placeholder="Your Email" 
                      className="form-input" 
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <textarea 
                      name="message"
                      placeholder="Tell me about your project or opportunity..." 
                      className="form-textarea"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="form-submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Hitanshu Goyal. All rights reserved.</p>
          <p className="made-by">Made with ❤️ by hitxnshu</p>
        </div>
      </footer>
    </div>
  )
}

export default App