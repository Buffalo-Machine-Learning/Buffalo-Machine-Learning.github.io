
import './App.css'

const COMPANY_NAME = 'Buffalo Machine Learning'
const EMAIL = 'buffalomachinelearning@gmail.com'
const GITHUB_URL = 'https://github.com/Buffalo-Machine-Learning'

const LOGO = `${import.meta.env.BASE_URL}logo.png`
const LOGO_SECONDARY = `${import.meta.env.BASE_URL}logo2.png`

const services = [
  {
    number: '01',
    title: 'Custom Data Engineering',
    description:
      'Custom data pipelines, APIs, databases, and infrastructure designed around your unique business needs. We help transform raw data into reliable, accessible, and scalable data solutions.',
    tags: ['Data Engineering', 'ETL', 'APIs', 'Databases'],
  },
  {
    number: '02',
    title: 'Machine Learning Solutions',
    description:
      'Custom machine learning models, predictive analytics, statistical modeling, and intelligent systems that transform complex data into actionable insights.',
    tags: ['Machine Learning', 'AI', 'Predictive Modeling'],
  },
  {
    number: '03',
    title: 'Curated Datasets & Data APIs',
    description:
      'Carefully sourced, processed, and structured datasets that help researchers, developers, and businesses access reliable, high-quality data for their applications.',
    tags: ['Datasets', 'Data Quality', 'Data APIs'],
  },
]

const projects = [
  {
    name: 'WeatherMap',
    status: 'In development',
    description:
      'An interactive weather visualization platform designed to make geospatial weather data accessible through intuitive maps, forecast visualization, and data exploration tools.',
    tags: [
      'Weather Data',
      'Geospatial',
      'Analytics',
      'Data APIs',
    ],
    image: `${import.meta.env.BASE_URL}weathermap.png`,
    url: 'https://buffalo-machine-learning.github.io/WeatherMapping/',
  },
]

function App() {
  return (
    <div className="site" id="home">

      {/* Navigation */}
      <header className="header">
        <nav
          className="navbar container"
          aria-label="Main navigation"
        >
          <a
            className="brand"
            href="#home"
            aria-label="Buffalo Machine Learning home"
          >
            <img
              src={LOGO}
              alt="Buffalo Machine Learning logo"
            />
            <span>{COMPANY_NAME}</span>
          </a>

          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main>

        {/* Hero */}
        <section
          className="hero"
          aria-labelledby="hero-heading"
        >
          <div className="container hero-content">

            <p className="eyebrow">
              DATA · ENGINEERING · INTELLIGENCE
            </p>

            <h1 id="hero-heading">
              Custom data and
              <span> machine learning solutions.</span>
            </h1>

            <p className="hero-description">
              Buffalo Machine Learning provides custom data
              engineering, machine learning solutions, data APIs,
              and curated datasets for businesses, researchers,
              and developers. We turn complex data into
              practical solutions.
            </p>

            <div className="hero-buttons">
              <a
                className="button primary"
                href={`mailto:${EMAIL}`}
              >
                Get in touch →
              </a>

              <a
                className="button secondary"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore our GitHub ↗
              </a>
            </div>

          </div>
        </section>

        {/* Services */}
        <section
          id="services"
          className="services container"
          aria-labelledby="services-heading"
        >
          <p className="eyebrow">OUR EXPERTISE</p>

          <h2 id="services-heading">
            Data and machine learning services.
          </h2>

          <p className="section-description">
            From raw data to intelligent applications, we build
            custom solutions that make data more accessible,
            reliable, and impactful. Whether you need data
            infrastructure, machine learning models, or curated
            datasets, we can help.
          </p>

          <div className="services-grid">
            {services.map((service) => (
              <article
                className="service-card"
                key={service.number}
              >
                <span
                  className="service-number"
                  aria-hidden="true"
                >
                  {service.number} /
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        
        
        {/* Projects */}
        <section
          id="projects"
          className="projects"
          aria-labelledby="projects-heading"
        >
          <div className="container">
            <p className="eyebrow">OUR PROJECTS</p>

            <h2 id="projects-heading">
              What we're building.
            </h2>

            <p className="section-description">
              Explore our ongoing projects, data products,
              and machine learning applications. We build
              tools that make complex data more accessible,
              useful, and actionable.
            </p>

            <div className="projects-grid">
              {projects.map((project) => (
                <article
                  className="project-card"
                  key={project.name}
                >
                  <a
                    className="project-image-link"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      className="project-image"
                      src={project.image}
                      alt={`${project.name} application preview`}
                      loading="lazy"
                    />
                  </a>

                  <div className="project-content">
                    <div className="project-heading">
                      <h3>{project.name}</h3>

                      <span className="project-status">
                        {project.status}
                      </span>
                    </div>

                    <p>{project.description}</p>

                    <div className="tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <a
                        className="button primary"
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Explore project ↗
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
              

        {/* Contact */}
        <section
          id="contact"
          className="contact"
          aria-labelledby="contact-heading"
        >


          {/* Secondary logo watermark */}
          <img
            src={LOGO}
            className="contact-watermark"
            alt=""
            aria-hidden="true"
            loading="lazy"
          />

          <div className="container">
            <p className="eyebrow">WORK WITH US</p>

            <h2 id="contact-heading">
              Let's build something.
            </h2>

            <p>
              Looking for custom data engineering, machine
              learning development, or specialized datasets?
              Contact Buffalo Machine Learning to discuss
              your next project.
            </p>

            <a
              className="button primary"
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(
                'Project Inquiry - Buffalo Machine Learning'
              )}`}
            >
              Contact us →
            </a>

            <a
              className="email-link"
              href={`mailto:${EMAIL}`}
            >
              {EMAIL}
            </a>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">

          <div>
            <a className="footer-brand" href="#home">
              {COMPANY_NAME}
            </a>

            <p>
              Data Engineering · Machine Learning · Curated Data
            </p>

            <p>
              © {new Date().getFullYear()} {COMPANY_NAME}.
              All rights reserved.
            </p>
          </div>

          <nav
            className="footer-links"
            aria-label="Footer navigation"
          >
            <a href="#services">Services</a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a href={`mailto:${EMAIL}`}>
              Email
            </a>

            <a href="#projects">Projects</a>
          </nav>

        </div>
      </footer>

    </div>
  )
}

export default App
