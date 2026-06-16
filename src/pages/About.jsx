import aboutImg from "../assets/about1.jpg";
import coachImg from "../assets/coach.jpg";

function About() {
  return (
    <section className="about-page">
      <div className="container">

        <div className="about-header">
          <h1>About Us</h1>
          <h2>Your Journey to Peak Performance Begins Here</h2>
        </div>

        <div className="about-content">
          <p>
            At Apex Golf & Sports Psychology, we are committed to helping
            athletes and golfers unlock their highest potential. Through a
            combination of professional golf instruction and sports
            psychology coaching, we provide athletes with the tools needed
            to improve both performance and confidence.
          </p>

          <p>
            With more than two decades of experience, our founder,
            Dr. William R. Mouer, has worked with athletes from various
            sporting backgrounds. Our approach focuses on developing not
            only physical skills but also the mental strength required to
            excel under pressure.
          </p>

          <p>
            We believe that success in sports comes from a balance of
            technical ability, emotional control, focus, and confidence.
            By combining evidence-based psychological techniques with
            practical coaching strategies, we help athletes build the
            mindset necessary for long-term achievement.
          </p>
        </div>

        <div className="about-image">
          <img src={aboutImg} alt="About Apex Golf" />
        </div>

        <div className="coach-profile">

          <div className="coach-image">
            <img src={coachImg} alt="William Mouer" />
          </div>

          <div className="coach-details">
            <h2>William R. Mouer, Ph.D., CMPC</h2>

            <h4>
              Head Golf Instructor & Sports Psychologist
            </h4>

            <p>
              Dr. Mouer has extensive experience in both sports coaching
              and mental performance training. His academic background in
              psychology, combined with years of coaching athletes across
              multiple sports, allows him to understand the unique
              challenges athletes face at every level of competition.
            </p>

            <p>
              In addition to being a sports psychology professional,
              Dr. Mouer is an experienced golf instructor who works with
              players of all skill levels.
            </p>

            <p>
              His coaching philosophy emphasizes the development of a
              repeatable, efficient golf swing while building the mental
              resilience required for consistent performance.
            </p>

            <p>
              Throughout his career, he has provided performance coaching
              for athletes participating in sports such as golf,
              basketball, soccer, football, baseball, and motorsports.
            </p>
          </div>

        </div>

        <div className="page-section">
          <h2>Why Choose Apex?</h2>

          <div className="card-grid">

            <div className="custom-card">
              <h3>Tailored Golf Instruction</h3>
              <p>
                Every athlete is unique. Our coaching programs are
                customized to meet individual goals and skill levels.
              </p>
            </div>

            <div className="custom-card">
              <h3>Mental Performance Coaching</h3>
              <p>
                Develop stronger focus, confidence, emotional control,
                and resilience through proven sports psychology methods.
              </p>
            </div>

            <div className="custom-card">
              <h3>Advanced Performance Analysis</h3>
              <p>
                Modern technology and detailed performance evaluation
                help identify opportunities for improvement.
              </p>
            </div>

            <div className="custom-card">
              <h3>Peak Performance Mindset</h3>
              <p>
                Combine technical training with mental conditioning
                to perform confidently under pressure.
              </p>
            </div>

            <div className="custom-card">
              <h3>Professional Coaching</h3>
              <p>
                Learn from years of experience in golf instruction and
                athlete development.
              </p>
            </div>

            <div className="custom-card">
              <h3>Long-Term Success</h3>
              <p>
                Build habits, discipline and confidence that support
                lasting athletic growth.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;