import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bike,
  Bus,
  CheckCircle2,
  Clock3,
  Leaf,
  MapPin,
  MapPinned,
  Navigation,
  ShieldCheck,
  Sparkles,
  TrainFront,
  TrendingDown,
  Users,
} from 'lucide-react';
import { modes } from '../data/travelData';

const modeIcons = {
  bus: <Bus size={25} />,
  rail: <TrainFront size={25} />,
  cycling: <Bike size={25} />,
  walking: <Navigation size={25} />,
};

const statistics = [
  {
    icon: <MapPin size={22} />,
    value: '6+',
    label: 'Journey locations',
  },
  {
    icon: <TrendingDown size={22} />,
    value: '100%',
    label: 'Potential CO₂ saving',
  },
  {
    icon: <Users size={22} />,
    value: '4',
    label: 'Travel modes compared',
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-decoration hero-decoration-one" />
        <div className="hero-decoration hero-decoration-two" />

        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">
              <Sparkles size={15} />
              Smarter travel across south-west London
            </span>

            <h1>
              Plan better journeys.
              <span className="hero-highlight"> Travel with confidence.</span>
            </h1>

            <p className="hero-description">
              Compare transport modes, estimate journey costs, check live
              Transport for London updates and make greener everyday travel
              decisions from one simple mobility hub.
            </p>

            <div className="button-row">
              <Link className="button primary hero-button" to="/planner">
                Plan your journey
                <ArrowRight size={18} />
              </Link>

              <Link className="button secondary hero-button" to="/live">
                View live updates
              </Link>
            </div>

            <div className="trust-row">
              <span>
                <CheckCircle2 size={17} />
                Responsive design
              </span>

              <span>
                <CheckCircle2 size={17} />
                Accessible interface
              </span>

              <span>
                <CheckCircle2 size={17} />
                Personalised tools
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="journey-card">
              <div className="journey-card-header">
                <div>
                  <span className="journey-label">Suggested journey</span>
                  <h2>St Mary’s to Richmond</h2>
                </div>

                <span className="journey-status">
                  <span className="status-pulse" />
                  Available
                </span>
              </div>

              <div className="journey-route">
                <div className="route-point">
                  <span className="route-circle start" />
                  <div>
                    <strong>St Mary’s University</strong>
                    <small>Strawberry Hill</small>
                  </div>
                </div>

                <div className="route-path">
                  <span />
                  <Bus size={19} />
                  <span />
                </div>

                <div className="route-point">
                  <span className="route-circle destination" />
                  <div>
                    <strong>Richmond Station</strong>
                    <small>Richmond town centre</small>
                  </div>
                </div>
              </div>

              <div className="journey-metrics">

  <div className="metric-card">
    <MapPinned size={20} />
    <div>
      <strong>5.8 km</strong>
      <small>Distance</small>
    </div>
  </div>

  <div className="metric-card">
    <Clock3 size={20} />
    <div>
      <strong>24–31 min</strong>
      <small>Estimated Time</small>
    </div>
  </div>

  <div className="metric-card">
    <Leaf size={20} />
    <div>
      <strong>0.8 kg CO₂ Saved</strong>
      <small>Compared to driving</small>
    </div>
  </div>

                <div>
                  <Clock3 size={20} />
                  <span>
                    <strong>24–31 min</strong>
                    <small>Estimated time</small>
                  </span>
                </div>

                <div>
                  <Leaf size={20} />
                  <span>
                    <strong>Low carbon</strong>
                    <small>Travel option</small>
                  </span>
                </div>
              </div>

              <Link className="journey-card-link" to="/planner">
                Compare journey options
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="floating-card floating-card-one">
              <Bike size={21} />
              <span>
                <strong>Cycle more</strong>
                <small>Reduce emissions</small>
              </span>
            </div>

            <div className="floating-card floating-card-two">
              <ShieldCheck size={21} />
              <span>
                <strong>Live updates</strong>
                <small>Travel confidently</small>
              </span>
            </div>
          </div>
        </div>

        <div className="container statistics-grid">
          {statistics.map((statistic) => (
            <article className="statistic-card" key={statistic.label}>
              <span className="statistic-icon">{statistic.icon}</span>

              <div>
                <strong>{statistic.value}</strong>
                <small>{statistic.label}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Choose your travel mode</span>
              <h2>Understand every option before you leave</h2>
              <p>
                Compare the benefits, limitations, estimated costs and
                environmental impact of common urban travel modes.
              </p>
            </div>

            <Link className="section-link" to="/modes">
              Explore all modes
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="card-grid four">
            {Object.entries(modes).map(([key, mode]) => (
              <article className="mode-card home-mode-card" key={key}>
                <div className={`mode-icon-box mode-${key}`}>
                  {modeIcons[key] ?? mode.icon}
                </div>

                <div className="mode-card-heading">
                  <h3>{mode.label}</h3>
                  <span>Explore</span>
                </div>

                <p>{mode.benefits[0]}.</p>

                <div className="mode-card-footer">
                  <span>
                    <Leaf size={15} />
                    Carbon-aware
                  </span>

                  <Link to={`/planner?mode=${key}`}>
                    Compare
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section benefits-section">
        <div className="container">
          <div className="benefits-heading">
            <span className="eyebrow">Designed around your journey</span>
            <h2>Everything needed for a clearer travel decision</h2>
            <p>
              The mobility hub combines journey information, personalisation and
              sustainability tools within one consistent interface.
            </p>
          </div>

          <div className="feature-grid enhanced-feature-grid">
            <article>
              <span className="feature-icon">
                <Navigation size={24} />
              </span>
              <span className="feature-number">01</span>
              <h3>Plan and compare</h3>
              <p>
                Select a start point and destination, then compare time, cost and
                carbon estimates across transport modes.
              </p>
              <Link to="/planner">
                Open journey planner
                <ArrowRight size={16} />
              </Link>
            </article>

            <article>
              <span className="feature-icon">
                <Clock3 size={24} />
              </span>
              <span className="feature-number">02</span>
              <h3>Check live travel</h3>
              <p>
                Review current TfL service information and nearby cycle-hire
                availability before beginning your journey.
              </p>
              <Link to="/live">
                Check live services
                <ArrowRight size={16} />
              </Link>
            </article>

            <article>
              <span className="feature-icon">
                <Leaf size={24} />
              </span>
              <span className="feature-number">03</span>
              <h3>Travel more sustainably</h3>
              <p>
                Compare emissions, save favourite journeys and monitor progress
                towards personal low-carbon travel goals.
              </p>
              <Link to="/sustainability">
                View sustainability tools
                <ArrowRight size={16} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section home-callout-section">
        <div className="container">
          <div className="home-callout">
            <div>
              <span className="eyebrow">Ready to begin?</span>
              <h2>Find a journey that suits your time, budget and values.</h2>
              <p>
                Start by choosing your origin, destination and preferred travel
                modes.
              </p>
            </div>

            <Link className="button callout-button" to="/planner">
              Start planning
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}