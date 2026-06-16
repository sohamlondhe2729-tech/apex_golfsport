function Contact() {
  return (
    <section className="contact-page">
      <div className="container">

        <div className="contact-header">
          <h1>Get Started</h1>
          <h2>Send Us A Message</h2>
          <p>Send us a message and we'll get back to you shortly.</p>
        </div>

        <div className="contact-wrapper">

          <div className="contact-form-box">
            <form className="contact-form">

              <input
                type="text"
                placeholder="First Name"
              />

              <input
                type="text"
                placeholder="Last Name"
              />

              <input
                type="email"
                placeholder="Email Address"
              />

              <input
                type="tel"
                placeholder="Phone Number"
              />

              <textarea
                rows="6"
                placeholder="Message or Comment"
              ></textarea>

              <button type="submit">
                Send Message
              </button>

            </form>
          </div>

          <div className="contact-info-box">

            <h2>Contact Information</h2>

            <div className="info-item">
              <i className="fas fa-map-marker-alt info-icon"></i>
              <div>
                <h3>Our Location</h3>
                <p>705 Peninsula Dr. Davidson, NC</p>
              </div>
            </div>

            <div className="info-item">
              <i className="fas fa-envelope info-icon"></i>
              <div>
                <h3>Send Us A Message</h3>
                <p>wmouer@outlook.com</p>
              </div>
            </div>

            <div className="info-item">
              <i className="fas fa-phone-alt info-icon"></i>
              <div>
                <h3>Call Us Today</h3>
                <p>1-704-622-5342</p>
              </div>
            </div>

            <div className="info-item">
              <i className="fas fa-star info-icon"></i>
              <div>
                <h3>Google Reviews</h3>
                <p>Check out our Google reviews!</p>
              </div>
            </div>

          </div>

        </div>

        <div className="contact-cta">
          <h2>Take Your Game to the Next Level!</h2>

          <p>
            Ready to improve your skills and mental toughness?
            Contact Apex Golf and Sports Psychology today to
            start your journey toward peak performance.
          </p>

          <button>CALL NOW</button>
        </div>

      </div>
    </section>
  );
}

export default Contact;