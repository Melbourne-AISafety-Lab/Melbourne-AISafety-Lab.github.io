import './App.css'
import { capabilities, people, type Person } from './data'
import { phdCandidates } from './candidates'
import { researchFellows } from './research-fellows'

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
      {person.capabilities && (
        <ul className="person-tags" aria-label="Research capabilities">
          {capabilities.filter((capability) => person.capabilities?.includes(capability.id)).map((capability) => (
            <li key={capability.id}>
              <a
                className="capability-tag"
                data-capability={capability.id}
                href={`#capability-${capability.id}`}
                aria-label={capability.title}
                title={capability.title}
              >
                {capability.shortTitle}
              </a>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="./">
            <span>Melbourne AI Safety Initiative</span>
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
          <h1>Melbourne AI Safety <em>Initiative</em></h1>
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
                  <article
                    className="capability"
                    id={`capability-${capability.id}`}
                    data-capability={capability.id}
                    key={capability.id}
                  >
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

        <section className="section partners-section" id="partners">
          <div className="container">
            <h2>Collaborators, funders and industry partners</h2>
            <div className="partner-logos">
              <a href="https://www.melbconnect.com.au/" target="_blank" rel="noreferrer">
                <img
                  className="partner-logo-melbourne-connect"
                  src={`${baseUrl}partners/melbourne-connect.png`}
                  alt="Melbourne Connect + The University of Melbourne"
                  width="1265"
                  height="626"
                  loading="lazy"
                />
              </a>
              <a href="https://www.admscentre.org.au/" target="_blank" rel="noreferrer">
                <img
                  className="partner-logo-adms"
                  src={`${baseUrl}partners/adms.svg`}
                  alt="ADM+S — ARC Centre of Excellence for Automated Decision-Making and Society"
                  width="188"
                  height="91"
                  loading="lazy"
                />
              </a>
              <a href="https://internetobservatory.org.au/" target="_blank" rel="noreferrer">
                <img
                  src={`${baseUrl}partners/aio.svg`}
                  alt="Australian Internet Observatory (AIO)"
                  width="194"
                  height="75"
                  loading="lazy"
                />
              </a>
              <a href="https://www.dst.defence.gov.au/" target="_blank" rel="noreferrer">
                <img
                  src={`${baseUrl}partners/dstg.svg`}
                  alt="Defence Science and Technology Group (DSTG)"
                  width="520"
                  height="125"
                  loading="lazy"
                />
              </a>
              <a href="https://www.arc.gov.au/" target="_blank" rel="noreferrer">
                <img
                  src={`${baseUrl}partners/arc.svg`}
                  alt="Australian Research Council (ARC)"
                  width="251"
                  height="56"
                  loading="lazy"
                />
              </a>
              <a href="https://www.monash.edu/" target="_blank" rel="noreferrer">
                <img
                  className="partner-logo-monash"
                  src={`${baseUrl}partners/monash.svg`}
                  alt="Monash University"
                  width="147"
                  height="43"
                  loading="lazy"
                />
              </a>
            </div>
          </div>
        </section>

        <section className="section container" id="people">
          <h2>Academics</h2>
          <p className="section-intro">
            Academics contributing expertise across AI safety, security, privacy,
            intelligent systems, and responsible deployment.
          </p>
          <div className="people-grid">
            {people.map((person) => <PersonCard person={person} key={person.name} />)}
          </div>

          <div className="fellows-heading">
            <h2>Research Fellows</h2>
            <p>Researchers working across the initiative's core capability areas.</p>
          </div>
          <div className="people-grid">
            {researchFellows.map((person) => <PersonCard person={person} key={person.name} />)}
          </div>

          <div className="fellows-heading">
            <h2>PhD Candidates</h2>
            <p>Graduate researchers supervised by participating academics.</p>
          </div>
          <div className="people-grid">
            {phdCandidates.map((person) => <PersonCard person={person} key={person.name} />)}
          </div>
        </section>

        <section className="section container" id="engagement">
          <h2>Engagement</h2>
          <p className="section-intro">
            For engagement enquiries, contact Sarah Erfani at{' '}
            <a href="mailto:sarah.erfani@unimelb.edu.au">sarah.erfani@unimelb.edu.au</a>.
          </p>
        </section>
      </main>
    </>
  )
}

export default App
