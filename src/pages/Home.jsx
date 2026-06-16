import heroImg from "../assets/hero.jpg";
import welcomeImg from "../assets/welcome.jpg";
import coachingImg from "../assets/coaching.jpg";
import successImg from "../assets/success.jpg";

function Home() {
  return (
    <>
      <section
        className="hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="hero-content">
          <h1>Find Your Peak</h1>

          <p>
            Unlock your true athletic potential through expert golf
            instruction and sports psychology coaching.
          </p>

          <button className="btn btn-primary">
            Learn More
          </button>
        </div>
      </section>

      <section className="welcome page-section">
        <div className="container">
          <h2>Welcome to Apex Golf & Sports Psychology</h2>

          <img
            src={welcomeImg}
            alt="Welcome"
            className="section-image"
          />

          <p>
            We help athletes develop the mental and physical skills
            required to perform at their highest level. Our coaching
            combines modern sports psychology techniques with practical
            performance strategies.
          </p>
        </div>
      </section>

      <section className="why-apex page-section">
        <div className="container">
          <h2>Why Choose Apex?</h2>

          <div className="card-grid">
            <div className="custom-card">
              <h3>Expert Coaching</h3>
              <p>
                Learn from experienced professionals dedicated to
                athlete development.
              </p>
            </div>

            <div className="custom-card">
              <h3>Mental Toughness</h3>
              <p>
                Build confidence, focus and resilience under pressure.
              </p>
            </div>

            <div className="custom-card">
              <h3>Performance Growth</h3>
              <p>
                Improve consistency and achieve long-term success.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="services-preview page-section">
        <div className="container">
          <h2>Featured Services</h2>

          <img
            src={coachingImg}
            alt="Coaching"
            className="section-image"
          />

          <div className="card-grid">
            <div className="custom-card">
              <h3>Golf Coaching</h3>
              <p>
                Technical and strategic golf instruction for all levels.
              </p>
            </div>

            <div className="custom-card">
              <h3>Sports Psychology</h3>
              <p>
                Develop focus, confidence and emotional control.
              </p>
            </div>

            <div className="custom-card">
              <h3>Competition Preparation</h3>
              <p>
                Prepare mentally and physically for important events.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="success page-section">
        <div className="container">
          <h2>Success Stories</h2>

          <img
            src={successImg}
            alt="Success"
            className="section-image"
          />

          <p>
            Our athletes have achieved improved confidence, stronger
            performance and greater consistency in competition through
            personalized coaching programs.
          </p>
        </div>
      </section>

      <section className="cta page-section">
        <div className="container">
          <h2>Ready To Reach Your Potential?</h2>

          <p>
            Start your journey toward peak performance today.
          </p>

          <button className="btn btn-primary">
            Contact Us
          </button>
        </div>
      </section>
    </>
  );
}

export default Home;