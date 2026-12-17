import PageHero from '../components/PageHero.js';

export default function About() {
  return (
    <>
      <PageHero title="About us" subtitle="Healthy food, warm atmosphere, honest ingredients" />

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Since 2006</p>
            <h2>We believe food should be good for you</h2>
            <p className="muted">FoodZero started as a small family kitchen and grew into a restaurant loved by thousands of guests. We still cook the way we did on day one: simply, carefully and with ingredients we trust.</p>
            <p className="muted">Every morning our chefs receive vegetables, herbs and fish from local suppliers, and the menu changes with the seasons.</p>
          </div>
          <div className="split-img">
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=900&q=80" alt="Chef cooking" />
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container features">
          <div className="feature"><h3>Local farms</h3><p className="muted">Over 15 partner farms within 100 km.</p></div>
          <div className="feature"><h3>Zero waste</h3><p className="muted">We compost and reuse wherever we can.</p></div>
          <div className="feature"><h3>Open kitchen</h3><p className="muted">Watch how your dish is prepared.</p></div>
        </div>
      </section>
    </>
  );
}
