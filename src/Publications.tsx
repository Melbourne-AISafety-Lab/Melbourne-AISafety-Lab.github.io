import { useState } from 'react'
import './App.css'
import './Publications.css'
import { people } from './data'
import { phdCandidates } from './candidates'
import { researchFellows } from './research-fellows'
import { publicationYears } from './publications-data'
import SiteFooter from './SiteFooter'

const baseUrl = import.meta.env.BASE_URL
const labMemberNames = new Set(
  [...people, ...researchFellows, ...phdCandidates].map((person) => normalizeAuthorName(person.name)),
)

const AUTHOR_ALIASES: Record<string, string> = {
  sarahmerfani: 'saraherfani',
  sarahmonazamerfani: 'saraherfani',
  benrubinstein: 'benjaminrubinstein',
  benjaminiprubinstein: 'benjaminrubinstein',
  chrisleckie: 'christopherleckie',
  thomasdrummond: 'tomdrummond',
  neilgmarchant: 'neilmarchant',
  zhiweixu: 'dannyxu',
}

function normalizeAuthorName(name: string) {
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/gi, '')
    .toLowerCase()
}

function isLabMember(name: string) {
  const normalized = normalizeAuthorName(name)
  return labMemberNames.has(AUTHOR_ALIASES[normalized] ?? normalized)
}

function PublicationAuthors({ authors }: { authors: string }) {
  return (
    <p className="publication-authors">
      {authors.split(', ').map((author, index) => (
        <span key={`${author}-${index}`}>
          {index > 0 ? ', ' : ''}
          {isLabMember(author) ? <strong>{author}</strong> : author}
        </span>
      ))}
    </p>
  )
}

function Publications() {
  const [selectedYear, setSelectedYear] = useState(publicationYears[0].year)
  const selectedPublications = publicationYears.find((entry) => entry.year === selectedYear) ?? publicationYears[0]

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="./">
            <img src={`${baseUrl}uom-logo.svg`} alt="The University of Melbourne" />
            <span>Melbourne AI Safety Lab</span>
          </a>
          <nav aria-label="Primary navigation">
            <a href="./#about">About</a>
            <a href="./#capabilities">Capabilities</a>
            <a href="./#people">People</a>
            <a className="active" href="./publications.html" aria-current="page">Publications</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="publication-hero container">
          <div className="publication-hero-heading">
            <div>
              <p className="eyebrow">{selectedYear} research output</p>
              <h1>Publications</h1>
            </div>
            <label className="year-filter">
              <span>Year</span>
              <select value={selectedYear} onChange={(event) => setSelectedYear(Number(event.target.value))}>
                {publicationYears.map((entry) => (
                  <option value={entry.year} key={entry.year}>{entry.year}</option>
                ))}
              </select>
            </label>
          </div>
          <p>
            Selected publications by people in our group, focused on foundation models and
            agents, trustworthy machine learning, AI security and privacy, multimodal AI,
            human–AI interaction and robotics, and data and AI systems.
          </p>
        </section>

        <section className="publication-list container" aria-label={`${selectedYear} publications by conference`}>
          {selectedPublications.groups.map((conference) => (
            <section className="conference-group" key={conference.shortName}>
              <header className="conference-heading">
                <div>
                  {conference.date && <span>{conference.date}</span>}
                  <h2>{conference.name}</h2>
                </div>
                {conference.location && <p>{conference.location}</p>}
              </header>
              <div className="conference-publications">
                {conference.publications.map((publication) => (
                  <article className="publication" key={publication.title}>
                    <div className="publication-meta">
                      <span>{publication.venue}</span>
                    </div>
                    <h3>
                      <a href={publication.url} target="_blank" rel="noreferrer">
                        {publication.title} <span aria-hidden="true">↗</span>
                      </a>
                    </h3>
                    <PublicationAuthors authors={publication.authors} />
                  </article>
                ))}
              </div>
            </section>
          ))}
        </section>
      </main>

      <SiteFooter />
    </>
  )
}

export default Publications
