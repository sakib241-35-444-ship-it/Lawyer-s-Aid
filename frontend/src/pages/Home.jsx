import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const EXAMPLES = [
  'My landlord wants to evict me',
  'Cheque bounced, money not paid',
  'Fired from job without salary',
];

export default function Home() {
  const [problem, setProblem] = useState('');
  const nav = useNavigate();

  const go = (e) => {
    e.preventDefault();
    if (problem.trim()) nav('/laws', { state: { problem } });
  };

  return (
    <>
      <section className="hero-banner">
        <div className="hero-inner">
          <div className="hero-box">
            <span className="eyebrow">Lawyer's Aid</span>
            <h1>Know your legal rights. <span>Find the right lawyer.</span></h1>
            <p>Tell us your problem and we will show related laws and lawyers.</p>

            <form onSubmit={go}>
              <textarea
                rows="4"
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="Example: my landlord wants to evict me without notice"
              />
              <button className="btn-gold">Search laws &amp; lawyers →</button>
            </form>

            <div className="chips">
              {EXAMPLES.map((t) => (
                <button type="button" key={t} className="chip" onClick={() => setProblem(t)}>{t}</button>
              ))}
            </div>

            <p className="hero-links">
              <Link to="/laws">Browse all laws</Link> · <Link to="/find-lawyers">See all lawyers</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="grid3">
  <Link to="/laws" className="card card-link">
    <h3>📚 Law information</h3>
    <p>Browse laws by category or search with keywords.</p>
    <span className="card-go">Open →</span>
  </Link>

  <Link to="/find-lawyers" className="card card-link">
    <h3>🧑‍⚖️ Lawyer suggestions</h3>
    <p>Get lawyers for your problem with phone and email.</p>
    <span className="card-go">Open →</span>
  </Link>

  <Link to="/register" className="card card-link">
    <h3>🗂 For lawyers</h3>
    <p>Manage cases, hearing dates, documents and get reminders.</p>
    <span className="card-go">Register →</span>
  </Link>
</section>
    </>
  );
}
