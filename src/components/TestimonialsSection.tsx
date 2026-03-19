import React from 'react';

export function TestimonialsSection() {
  return (
    <section className="testimonials">
    
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            width: '120px',
            background: 'linear-gradient(to right,var(--bg),transparent)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        ></div>
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            right: 0,
            width: '120px',
            background: 'linear-gradient(to left,var(--bg),transparent)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        ></div>
        <div className="testimonials__track" id="testimonialTrack">
          {[...Array(2)].map((_, loopIndex) => (
            <React.Fragment key={loopIndex}>
              <div className="testimonial-card">
                <div className="testimonial-stars">
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                </div>
                <div className="testimonial-card__text">
                  Signalis cut our MTTR from 45 minutes to under 3. The AI
                  root-cause analysis is genuinely magic — it spots patterns
                  we&apos;d never connect manually.
                </div>
                <div className="testimonial-card__author">
                  <img
                    className="testimonial-card__avatar"
                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=96&h=96&fit=crop&crop=faces&auto=format"
                    alt="Sarah L."
                  />
                  <div>
                    <div className="testimonial-card__name">Sarah L.</div>
                    <div className="testimonial-card__role">
                      Staff SRE · Stripe
                    </div>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-stars">
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                </div>
                <div className="testimonial-card__text">
                  We migrated from Datadog in a weekend. Same coverage, 60%
                  less cost, and the UX is miles ahead. Our on-call rotation
                  actually enjoys using it now.
                </div>
                <div className="testimonial-card__author">
                  <img
                    className="testimonial-card__avatar"
                    src="https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=96&h=96&fit=crop&crop=faces&auto=format"
                    alt="Marcus R."
                  />
                  <div>
                    <div className="testimonial-card__name">Marcus R.</div>
                    <div className="testimonial-card__role">
                      Platform Eng · Linear
                    </div>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-stars">
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                </div>
                <div className="testimonial-card__text">
                  The predictive alerts gave us a 20-minute heads-up before
                  our biggest outage of the year. We fixed it silently.
                  Customers never noticed.
                </div>
                <div className="testimonial-card__author">
                  <img
                    className="testimonial-card__avatar"
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=96&h=96&fit=crop&crop=faces&auto=format"
                    alt="Anika K."
                  />
                  <div>
                    <div className="testimonial-card__name">Anika K.</div>
                    <div className="testimonial-card__role">
                      VP Eng · Notion
                    </div>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-stars">
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                </div>
                <div className="testimonial-card__text">
                  I&apos;ve evaluated every observability tool. Signalis is
                  the first one that feels like it was built by engineers who
                  actually do on-call. The signal-to-noise ratio is unmatched.
                </div>
                <div className="testimonial-card__author">
                  <img
                    className="testimonial-card__avatar"
                    src="https://images.unsplash.com/photo-1463453091185-61582044d556?w=96&h=96&fit=crop&crop=faces&auto=format"
                    alt="James P."
                  />
                  <div>
                    <div className="testimonial-card__name">James P.</div>
                    <div className="testimonial-card__role">
                      Founding Eng · Vercel
                    </div>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="testimonial-stars">
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                  <span className="testimonial-star">&#9733;</span>
                </div>
                <div className="testimonial-card__text">
                  OpenTelemetry support is first-class. We send data from
                  200+ microservices and the correlation engine just works. No
                  config, no fiddling.
                </div>
                <div className="testimonial-card__author">
                  <img
                    className="testimonial-card__avatar"
                    src="https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=96&h=96&fit=crop&crop=faces&auto=format"
                    alt="Tariq N."
                  />
                  <div>
                    <div className="testimonial-card__name">Tariq N.</div>
                    <div className="testimonial-card__role">
                      Infrastructure Lead · Railway
                    </div>
                  </div>
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      
    </section>
  );
}

