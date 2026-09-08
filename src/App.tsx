import './App.css'
import { capabilities, people, type Person } from './data'
import { phdCandidates } from './candidates'
import { researchFellows } from './research-fellows'
import SiteFooter from './SiteFooter'

const baseUrl = import.meta.env.BASE_URL

function PersonCard({ person }: { person: Person }) {
  return (
    <article className="person">
      <a className="person-image" href={person.profile} target="_blank" rel="noreferrer">
        <img
          src={`${baseUrl}${person.image}`}
          alt={`Portrait of ${person.name}`}
          width="320"
          height="320"
          loading="lazy"
        />
      </a>
      <h3 className={person.name.length > 28 ? 'very-long-name' : person.name.length > 17 ? 'long-name' : undefined}>
        <a href={person.profile} target="_blank" rel="noreferrer">
          {person.name} <span aria-hidden="true">↗</span>
        </a>
      </h3>
      <p className="role">{person.role}</p>
    </article>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>

      <header className="site-header">
        <div className="container header-inner">
          <a
            className="brand"
            href="https://www.unimelb.edu.au"
            target="_blank"
            rel="noreferrer"
          >
            <img src={`${baseUrl}uom-logo.svg`} alt="The University of Melbourne" />
            <span>Melbourne AI Safety Lab</span>
          </a>
          <nav aria-label="Primary navigation">
            <a href="#about">About</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#people">People</a>
            <a href={`${baseUrl}publications.html`}>Publications</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero container">
          <p className="eyebrow">University of Melbourne</p>
          <h1>Melbourne AI Safety <em>Lab</em></h1>
          <p>
            We research how to make advanced artificial intelligence safer,
            secure, and reliable in real-world use.
          </p>
        </section>

        <section className="section overview-section" id="about">
          <div className="container">
            <div className="overview-intro">
              <div>
                <h2>About</h2>
                <p>
                  AI safety is the field of ensuring that artificial intelligence systems
                  behave reliably, securely, and in accordance with human and societal expectations.
                </p>
              </div>
              <p>
                Our work brings together machine learning, computer vision, natural language
                processing, cyber security, privacy, data systems, and formal methods. We study
                risks from training data and software through to deployed models and agents.
              </p>
            </div>
            <div className="capabilities-block" id="capabilities">
              <div className="capabilities-heading">
                <h2>Research capabilities</h2>
                <p>Technical AI safety, secure systems, and practical assurance.</p>
              </div>
              <div className="capabilities-grid">
                {capabilities.map((capability, index) => (
                  <article className="capability" key={capability.title}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{capability.title}</h3>
                      <p>{capability.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section container" id="people">
          <h2>Faculty</h2>
          <p className="section-intro">
            Faculty contributing expertise across AI safety, security, privacy,
            intelligent systems, and responsible deployment.
          </p>
          <div className="people-grid">
            {people.map((person) => <PersonCard person={person} key={person.name} />)}
          </div>

          <div className="fellows-heading">
            <h2>Research Fellows</h2>
            <p>Researchers working across the lab's core capability areas.</p>
          </div>
          <div className="people-grid">
            {researchFellows.map((person) => <PersonCard person={person} key={person.name} />)}
          </div>

          <div className="fellows-heading">
            <h2>PhD Candidates</h2>
            <p>Graduate researchers supervised by participating faculty.</p>
          </div>
          <div className="people-grid">
            {phdCandidates.map((person) => <PersonCard person={person} key={person.name} />)}
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}

export default App
