import './App.css'

function News() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="./">
            <span>Melbourne AI Safety Initiative</span>
          </a>
          <nav aria-label="Primary navigation">
            <a href="./#about">About</a>
            <a href="./#capabilities">Capabilities</a>
            <a href="./#people">People</a>
            <a className="active" href="./news.html" aria-current="page">News</a>
            <a href="./publications.html">Publications</a>
          </nav>
        </div>
      </header>

      <main id="main" className="news-page container">
        <h1>News</h1>
        <p>Coming soon.</p>
      </main>
    </>
  )
}

export default News
