import golfImg from "../assets/service1.jpg";
import psychologyImg from "../assets/service2.jpg";

function Services() {
  return (
    <section className="services-page">
      <div className="container">

        <div className="services-header">
          <h1>What We Do</h1>
          <h2>Our Services Offered</h2>
        </div>

        {/* Golf Instruction */}

        <div className="service-section">

          <div className="service-image">
            <img src={golfImg} alt="Golf Instruction" />
          </div>

          <div className="service-content">
            <h2>Golf Instruction</h2>

            <p>
              Apex Golf and Sports Psychology offers personalized golf
              instruction tailored to golfers of all skill levels, from
              beginners to advanced players looking to refine their game.
            </p>

            <p>
              Our private lessons provide comprehensive guidance focusing
              on essential aspects of golf performance. Full swing
              instruction helps golfers improve mechanics, consistency,
              power, and accuracy.
            </p>

            <p>
              We also provide specialized short-game training including
              putting, chipping, and pitching. These skills often make
              the biggest difference in overall scoring performance.
            </p>

            <p>
              In addition to technical training, we offer on-course
              playing lessons that provide real-time feedback on shot
              selection, strategy, and course management.
            </p>

            <button className="service-btn">
              Book Now
            </button>
          </div>

        </div>

        {/* Sports Psychology */}

        <div className="service-section reverse">

          <div className="service-content">
            <h2>Sports Psychology</h2>

            <p>
              Our sports psychology sessions are designed to help golfers
              and athletes improve their mental performance and
              competitive mindset.
            </p>

            <p>
              One-on-one coaching focuses on developing focus,
              confidence, emotional control, and mental resilience.
            </p>

            <p>
              Athletes learn practical techniques to handle pressure,
              stay composed during competition, and maintain peak
              performance under challenging conditions.
            </p>

            <p>
              Whether you compete in golf, basketball, football, soccer,
              baseball, or any other sport, our proven mental training
              methods can help you reach your full potential.
            </p>

            <button className="service-btn">
              Book Now
            </button>
          </div>

          <div className="service-image">
            <img src={psychologyImg} alt="Sports Psychology" />
          </div>

        </div>

      </div>
    </section>
  );
}

export default Services;