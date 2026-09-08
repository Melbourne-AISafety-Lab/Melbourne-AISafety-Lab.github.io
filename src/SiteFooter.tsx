const baseUrl = import.meta.env.BASE_URL

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-acknowledgement">
        <div className="container footer-acknowledgement-inner">
          <div className="acknowledgement-title">
            <strong>Acknowledgement of Country</strong>
            <div className="indigenous-flags" aria-label="Aboriginal and Torres Strait Islander flags">
              <img src={`${baseUrl}aboriginal-flag.svg`} alt="Aboriginal flag" />
              <img src={`${baseUrl}torres-strait-islander-flag.svg`} alt="Torres Strait Islander flag" />
            </div>
          </div>
          <div className="acknowledgement-copy">
            <p>
              We acknowledge Aboriginal and Torres Strait Islander people as the Traditional
              Owners of the unceded lands on which we work, learn and live. We pay respect to
              Elders past, present and future, and acknowledge the importance of Indigenous
              knowledge in the Academy.
            </p>
            <a href="https://www.unimelb.edu.au/indigenous" target="_blank" rel="noreferrer">
              <span aria-hidden="true">→</span> Read about our Indigenous priorities
            </a>
          </div>
        </div>
      </div>

      <div className="footer-lower">
        <div className="container footer-lower-inner">
          <div className="footer-engage">
            <strong>Engage with us</strong>
            <a href="mailto:sarah.erfani@unimelb.edu.au">sarah.erfani@unimelb.edu.au</a>
          </div>
          <address>
            <strong>Address</strong>
            The University of Melbourne<br />
            Grattan Street, Parkville<br />
            Victoria 3010<br />
            Australia
          </address>
          <a className="footer-logo" href="https://www.unimelb.edu.au" target="_blank" rel="noreferrer">
            <img src={`${baseUrl}uom-logo.svg`} alt="The University of Melbourne" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
