import './LandingPage.css';

const LandingPage = () => {
  return (
    <>
      {/* Hero Section with #4577f2 background color */}
      <header id="hero" className="hero-section text-white text-center position-relative">
        {/* Optional overlay to improve text readability */}
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.25)', zIndex: 0 }}
        ></div>

        {/* Content */}
        <div
          className="container py-5 d-flex flex-column justify-content-center align-items-center position-relative"
          style={{ height: '100vh', zIndex: 1 }}
        >
          <div className="row py-lg-5">
            <div className="col-lg-9 col-md-10 mx-auto">
              <h1 className="display-3 fw-bold mb-4">
                Effortless Invoicing. Professional Results.
              </h1>
              <p className="lead mb-5" style={{ fontSize: '1.3rem' }}>
                Stop wrestling with spreadsheets. QuickInvoice helps you create and send beautiful invoices in minutes, so you get paid faster.
              </p>

              {/* Call to Action Buttons */}
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <button className="btn btn-lg btn-warning fw-bold rounded-pill my-2">
                  Generate Your First Invoice
                </button>
                <a href="#how-it-works" className="btn btn-lg btn-outline-light rounded-pill my-2">
                  Learn More
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
      <section id="how-it-works" className="py-5 bg-light custom-section">
  <div className="container">
    <h2 className="text-center mb-5 display-5 fw-bold section-heading">Get Started in 4 Simple Steps</h2>
    <div className="row g-4 justify-content-center">
      
      {/* Step 1 */}
      <div className="col-md-6 col-lg-3 d-flex">
        <div className="step-card text-center">
          <div className="step-icon">1</div>
          <h5 className="fw-bold mb-2">Sign Up</h5>
          <p>Create your free account and join the community.</p>
        </div>
      </div>

      {/* Step 2 */}
      <div className="col-md-6 col-lg-3 d-flex">
        <div className="step-card text-center">
          <div className="step-icon">2</div>
          <h5 className="fw-bold mb-2">Complete Profile</h5>
          <p>Fill in your details and set your preferences.</p>
        </div>
      </div>

      {/* Step 3 */}
      <div className="col-md-6 col-lg-3 d-flex">
        <div className="step-card text-center">
          <div className="step-icon">3</div>
          <h5 className="fw-bold mb-2">Browse Options</h5>
          <p>Explore available opportunities or services.</p>
        </div>
      </div>

      {/* Step 4 */}
      <div className="col-md-6 col-lg-3 d-flex">
        <div className="step-card text-center">
          <div className="step-icon">4</div>
          <h5 className="fw-bold mb-2">Get Started</h5>
          <p>Connect and begin your journey right away.</p>
        </div>
      </div>
    </div>
  </div>
</section>

    </>
  );
};

export default LandingPage;
