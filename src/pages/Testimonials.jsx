function Testimonials() {
  return (
    <section className="testimonials-page">
      <div className="container">

        <div className="testimonials-header">
          <h1>Testimonials</h1>
          <h2>What Our Clients Say</h2>

          <p>
            Discover how our coaching programs have helped athletes
            improve confidence, focus, consistency, and performance.
          </p>
        </div>

        <div className="testimonial-grid">

          <div className="testimonial-card">
            <h3>James T.</h3>
            <p>
              "Wil's guidance has transformed my game. His approach to
              both physical technique and mental toughness has brought
              me to a whole new level!"
            </p>
            <div className="stars">★★★★★</div>
          </div>

          <div className="testimonial-card">
            <h3>Maria L.</h3>
            <p>
              "Apex Golf and Sports Psychology provided me with tools
              I didn't know I needed. My performance has improved
              drastically, and I owe it all to Wil's expert coaching."
            </p>
            <div className="stars">★★★★★</div>
          </div>

          <div className="testimonial-card">
            <h3>Kate S.</h3>
            <p>
              "Thanks to Wil, I not only improved my swing but also
              learned how to stay calm under pressure. I feel like a
              completely different player."
            </p>
            <div className="stars">★★★★★</div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;