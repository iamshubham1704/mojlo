const number = new Intl.NumberFormat('en-IN');

// Ek hi series (visitors), isliye legend ki zarurat nahi. Hover/focus par details.
export default function TrafficChart({ points }) {
  const max = Math.max(1, ...points.map((p) => p.visitors));
  const labelEvery = Math.ceil(points.length / 8);

  return (
    <>
      <div className="chart-max">{number.format(max)}</div>
      <div className="chart">
        {points.map((p, i) => (
          <div
            key={p.key}
            className="chart-col"
            tabIndex={0}
            aria-label={`${p.label}: ${p.visitors} visitors, ${p.pageviews} page views`}
          >
            <div className="chart-bar" style={{ height: `${(p.visitors / max) * 100}%`, minHeight: p.visitors ? 2 : 0 }} />
            <div className={i < points.length / 2 ? 'chart-tip' : 'chart-tip left'} aria-hidden="true">
              <b>{number.format(p.visitors)} visitors</b>
              <span>{number.format(p.pageviews)} page views</span>
              <span>{p.label}</span>
            </div>
            {i % labelEvery === 0 && <span className="chart-label">{p.short}</span>}
          </div>
        ))}
      </div>
      <details className="chart-table">
        <summary>Table mein dekho</summary>
        <table>
          <thead>
            <tr><th>Time</th><th>Visitors</th><th>Page views</th></tr>
          </thead>
          <tbody>
            {points.map((p) => (
              <tr key={p.key}>
                <td>{p.label}</td>
                <td>{number.format(p.visitors)}</td>
                <td>{number.format(p.pageviews)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}
