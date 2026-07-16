
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpDown, Award, Heart, Leaf, Route, Scale } from 'lucide-react';
import { PageHeader, Metric } from '../components/UI';
import { locations, modes } from '../data/travelData';
import { estimateJourney, getDistance, load, money, save } from '../utils';

export default function Planner() {
  const [params] = useSearchParams();
  const [from, setFrom] = useState(load('lastFrom', 'st-marys'));
  const [to, setTo] = useState(load('lastTo', 'richmond'));
  const [modeA, setModeA] = useState(params.get('mode') || load('lastModeA', 'bus'));
  const [modeB, setModeB] = useState(load('lastModeB', 'cycling'));

  const distance = getDistance(from, to);

  useEffect(() => {
    save('lastFrom', from);
    save('lastTo', to);
    save('lastModeA', modeA);
    save('lastModeB', modeB);
  }, [from, to, modeA, modeB]);

  const results = useMemo(
    () => [modeA, modeB].map((key) => ({
      key,
      ...modes[key],
      ...estimateJourney(distance, key),
    })),
    [distance, modeA, modeB],
  );

  const recommendedIndex = useMemo(() => {
    const scores = results.map((result) => {
      const costScore = result.high === 0 ? 5 : Math.max(1, 5 - result.high);
      const timeScore = Math.max(1, 5 - result.time / 20);
      const carbonScore = Math.max(1, 5 - result.carbon / 100);
      return result.convenience + costScore + timeScore + carbonScore;
    });

    return scores[0] >= scores[1] ? 0 : 1;
  }, [results]);

  function swapLocations() {
    setFrom(to);
    setTo(from);
  }

  function saveFavourite() {
    const recommended = results[recommendedIndex];
    const item = {
      id: Date.now(),
      from,
      to,
      mode: recommended.key,
      distance,
    };

    const current = load('favourites', []);
    save('favourites', [item, ...current].slice(0, 8));
    window.alert(`${recommended.label} journey saved to your dashboard.`);
  }

  function getCarbonLabel(carbon) {
    if (carbon === 0) return 'Zero direct emissions';
    if (carbon < 80) return 'Very low emissions';
    if (carbon < 200) return 'Lower emissions';
    return 'Higher emissions';
  }

  return (
    <>
      <PageHeader eyebrow="Journey tools" title="Plan and compare a journey">
        Compare two travel modes using locally stored route data. Your latest
        selections are remembered on this device.
      </PageHeader>

      <section className="section">
        <div className="container planner-layout">
          <form className="panel planner-panel" onSubmit={(event) => event.preventDefault()}>
            <div className="planner-panel-heading">
              <div>
                <span className="eyebrow">Journey details</span>
                <h2><Route size={22} /> Build your route</h2>
              </div>
              <span className="planner-step-badge">Step 1 of 2</span>
            </div>

            <label>
              Starting point
              <select value={from} onChange={(event) => setFrom(event.target.value)}>
                {locations.map((location) => (
                  <option key={location.id} value={location.id}>
                    {location.name}
                  </option>
                ))}
              </select>
            </label>

            <button className="button secondary full swap-button" type="button" onClick={swapLocations}>
              <ArrowUpDown size={18} />
              Swap start and destination
            </button>

            <label>
              Destination
              <select value={to} onChange={(event) => setTo(event.target.value)}>
                {locations
                  .filter((location) => location.id !== from)
                  .map((location) => (
                    <option key={location.id} value={location.id}>
                      {location.name}
                    </option>
                  ))}
              </select>
            </label>

            <div className="field-row">
              <label>
                First travel mode
                <select
                  value={modeA}
                  onChange={(event) => {
                    const nextMode = event.target.value;
                    setModeA(nextMode);
                    if (nextMode === modeB) {
                      const alternative = Object.keys(modes).find((key) => key !== nextMode);
                      setModeB(alternative);
                    }
                  }}
                >
                  {Object.entries(modes).map(([key, mode]) => (
                    <option key={key} value={key}>{mode.label}</option>
                  ))}
                </select>
              </label>

              <label>
                Compare with
                <select value={modeB} onChange={(event) => setModeB(event.target.value)}>
                  {Object.entries(modes)
                    .filter(([key]) => key !== modeA)
                    .map(([key, mode]) => (
                      <option key={key} value={key}>{mode.label}</option>
                    ))}
                </select>
              </label>
            </div>

            <div className="distance-note">
              <Scale size={18} />
              <span>Estimated route distance: <strong>{distance.toFixed(1)} km</strong></span>
            </div>

            <button className="button primary full" type="button" onClick={saveFavourite}>
              <Heart size={18} />
              Save recommended journey
            </button>

            <p className="small-copy">
              Saved journeys are stored locally in your browser and appear on the dashboard.
            </p>
          </form>

          <div className="comparison" aria-label="Journey comparison results">
            {results.map((result, index) => {
              const recommended = index === recommendedIndex;

              return (
                <article
                  className={recommended
                    ? 'result-card featured planner-result-card'
                    : 'result-card planner-result-card'}
                  key={result.key}
                >
                  <div className="result-heading">
                    <span className="mode-icon" aria-hidden="true">{result.icon}</span>
                    <div>
                      <span>{index === 0 ? 'Option A' : 'Option B'}</span>
                      <h2>{result.label}</h2>
                    </div>
                  </div>

                  {recommended && (
                    <div className="best-badge">
                      <Award size={15} />
                      Recommended option
                    </div>
                  )}

                  <div className="metric-grid">
                    <Metric label="Estimated time" value={`${result.time} min`} />
                    <Metric
                      label="Estimated cost"
                      value={result.high === 0 ? 'Free' : `${money(result.low)}–${money(result.high)}`}
                    />
                    <Metric label="Carbon" value={`${result.carbon} g CO₂e`} />
                    <Metric label="Convenience" value={`${result.convenience}/5`} />
                  </div>

                  <div className="carbon-label">
                    <Leaf size={16} />
                    {getCarbonLabel(result.carbon)}
                  </div>

                  <p className="disclaimer">
                    Indicative estimate only. Actual fares and journey times may vary
                    because of traffic, disruption and service conditions.
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}