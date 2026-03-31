import PageTitle from '../components/PageTitle';
import Layout from '../components/Layout';
import '../styles/product.css';

export default function Product() {
  return (
    <Layout>
      <PageTitle title="Bryan Melara's Bombastic Mouse | ITIS 3135 | Product Landing" />
      <main>
        <section className="bm-hero" id="top">
          <div className="bm-hero-text">
            <h2>Bombastic Mouse “SqueakPad”</h2>
            <p>
              A compact macro pad for students who want to lock in: quick shortcuts, focus sessions, and a weekly
              review workflow — all in one clicky little slab.
            </p>

            <form id="form" action="https://www.freecodecamp.org/email-submit" method="post">
              <label htmlFor="email" className="bm-sr-only">Email address</label>
              <input id="email" name="email" type="email" placeholder="Enter your email for launch updates" required />
              <input id="submit" type="submit" value="Get Updates" />
            </form>

            <p className="bm-fineprint">No spam. Just updates + a free “Bombastic Weekly Review” template.</p>
          </div>

          <aside className="bm-hero-card" aria-label="Quick product summary">
            <h3>What it does</h3>
            <ul>
              <li>One-tap “Focus Mode” shortcuts</li>
              <li>Macro keys for coding + note-taking</li>
              <li>Simple weekly review checklist</li>
            </ul>
            <div className="bm-badges">
              <span className="bm-badge">Minimal</span>
              <span className="bm-badge">Fast</span>
              <span className="bm-badge">Student-built vibe</span>
            </div>
          </aside>
        </section>

        <section id="features" className="bm-section">
          <h2>Features</h2>
          <div className="bm-feature-row">
            <article className="bm-feature">
              <h3>Shortcut Power</h3>
              <p>Map keys to your most-used actions: IDE commands, notes, and browser workflows.</p>
            </article>
            <article className="bm-feature">
              <h3>Focus Sessions</h3>
              <p>Use a simple 25/5 rhythm and track wins + blockers with one quick tap.</p>
            </article>
            <article className="bm-feature">
              <h3>Weekly Review</h3>
              <p>Turn chaos into a plan with a clean reset routine every Sunday night.</p>
            </article>
          </div>
        </section>

        <section id="demo" className="bm-section">
          <h2>Demo</h2>
          <p className="bm-sub">A quick walkthrough.</p>
          <div className="bm-video-wrap">
            <iframe
              id="video"
              src="https://www.youtube.com/embed/ZK-rNEhJIDs"
              title="SqueakPad demo video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </section>

        <section id="pricing" className="bm-section">
          <h2>Pricing</h2>
          <div className="bm-pricing-row">
            <div className="bm-price-card">
              <h3>Starter</h3>
              <p className="bm-price">$0</p>
              <ul>
                <li>Printable weekly review template</li>
                <li>Basic shortcut map guide</li>
                <li>Email updates</li>
              </ul>
              <a className="bm-cta" href="#form">Get it</a>
            </div>
            <div className="bm-price-card bm-featured">
              <h3>Student+</h3>
              <p className="bm-price">$9</p>
              <ul>
                <li>Template pack (PDF + Notion)</li>
                <li>Focus + review prompts</li>
                <li>Semester planning sheet</li>
              </ul>
              <a className="bm-cta" href="#form">Join</a>
            </div>
            <div className="bm-price-card">
              <h3>Creator</h3>
              <p className="bm-price">$19</p>
              <ul>
                <li>Project tracking boards</li>
                <li>Habit + streak tracker</li>
                <li>Monthly review kit</li>
              </ul>
              <a className="bm-cta" href="#form">Upgrade</a>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
