
import './App.css'

const COMPANY_NAME = 'Buffalo Machine Learning'
const EMAIL = 'buffalomachinelearning@gmail.com'
const GITHUB_URL = 'https://github.com/Buffalo-Machine-Learning'
const LOGO = `${import.meta.env.BASE_URL}logo.png`

const services = [
  {
    number: '01',
    title: 'Custom Data Solutions',
    description:
      'Custom data pipelines, APIs, databases, and infrastructure designed around your unique business needs.',
    tags: ['Data Engineering', 'ETL', 'APIs'],
  },
  {
    number: '02',
    title: 'Machine Learning',
    description:
      'Predictive analytics, statistical modeling, and intelligent systems that transform complex data into actionable insights.',
    tags: ['Predictive Modeling', 'AI', 'Analytics'],
  },
  {
    number: '03',
    title: 'Curated Data',
    description:
      'Carefully sourced, processed, and structured datasets that help researchers, developers, and businesses build with confidence.',
    tags: ['Datasets', 'Data Quality', 'Integration'],
  },
]

function App() {
  return (
    <div className="site">

      {/* Navigation */}
      <header className="header">
        <nav className="navbar container">
          <a className="brand" href="#">
            <img src={LOGO} alt="BML logo" />
            <span>{COMPANY_NAME}</span>
          </a>

          <div className="nav-links">
            <a href="#services">Services</a>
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
        <section className="hero">
          <div className="container hero-content">
            <p className="eyebrow">
              DATA · ENGINEERING · INTELLIGENCE
            </p>

            <h1>
              Turning data into
              <span> opportunity.</span>
            </h1>

            <p className="hero-description">
              Buffalo Machine Learning provides custom data
              and machine learning solutions, alongside curated
              datasets designed to solve real-world problems.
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
        <section id="services" className="services container">
          <p className="eyebrow">OUR EXPERTISE</p>
          <h2>What we do.</h2>

          <p className="section-description">
            From raw data to intelligent applications, we build
            solutions that make data more accessible, useful,
            and impactful.
          </p>

          <div className="services-grid">
            {services.map((service) => (
              <article
                className="service-card"
                key={service.number}
              >
                <span className="service-number">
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

        {/* Contact */}
        <section id="contact" className="contact">
          <div className="container">
            <p className="eyebrow">WORK WITH US</p>
            <h2>Let's build something.</h2>

            <p>
              Have a data challenge, a machine learning project,
              or a specific dataset in mind? We would love to
              hear from you.
            </p>

            <a
              className="button primary"
              href={`mailto:${EMAIL}`}
            >
              Contact us →
            </a>

            <a className="email-link" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div>
            <span className="footer-brand">{COMPANY_NAME}</span>
            <p>
              © {new Date().getFullYear()} Buffalo Machine Learning.
            </p>
          </div>

          <div className="footer-links">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <a href={`mailto:${EMAIL}`}>Email</a>
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App
