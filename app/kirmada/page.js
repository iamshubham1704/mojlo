import { cookies } from 'next/headers';
import { SESSION_COOKIE, isValidSession } from '../../lib/adminAuth';
import { login, logout } from './actions';
import { getBreakdown, getTotals, missingSettings } from '../../lib/vercelAnalytics';
import TrafficChart from '../../components/TrafficChart';
import './admin.css';

export const metadata = { title: 'Admin · Traffic', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const TIMEZONE = 'Asia/Kolkata';
const HOUR = 3600000;
const DAY = 24 * HOUR;
const RANGES = {
  '24h': { label: '24 ghante', step: HOUR, count: 24, by: 'hour' },
  '7d': { label: '7 din', step: DAY, count: 7, by: 'day' },
  '30d': { label: '30 din', step: DAY, count: 30, by: 'day' },
};
const PANELS = [
  { title: 'Top pages', by: 'requestPath' },
  { title: 'Kahan se aaye (referrers)', by: 'referrerHostname', empty: 'Direct' },
  { title: 'Countries', by: 'country' },
  { title: 'Devices', by: 'deviceType' },
  { title: 'Browsers', by: 'browserName' },
  { title: 'Operating systems', by: 'osName' },
];

const number = new Intl.NumberFormat('en-IN');
const countries = new Intl.DisplayNames(['en'], { type: 'region' });

function countryName(code) {
  try {
    return countries.of(code) || code;
  } catch {
    return code;
  }
}

// Vercel khali ghante/din na bheje to unhe 0 se bharo (buckets UTC mein hain)
function fillSeries(rows, range, now) {
  const found = new Map(rows.map((r) => [Math.floor(Date.parse(r.timestamp) / range.step), r]));
  const last = Math.floor(now / range.step);
  const hourly = range.by === 'hour';
  const format = (options) =>
    new Intl.DateTimeFormat('en-IN', { timeZone: hourly ? TIMEZONE : 'UTC', ...options });
  const short = format(hourly ? { hour: 'numeric' } : { day: 'numeric', month: 'short' });
  const long = format(
    hourly
      ? { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }
      : { weekday: 'short', day: 'numeric', month: 'short' }
  );

  return Array.from({ length: range.count }, (_, i) => {
    const bucket = last - range.count + 1 + i;
    const date = new Date(bucket * range.step);
    const row = found.get(bucket);
    return {
      key: bucket,
      short: short.format(date),
      label: long.format(date),
      visitors: row?.visitors || 0,
      pageviews: row?.pageviews || 0,
    };
  });
}

async function loadData(range) {
  const now = Date.now();
  // Pehle bucket ki shuruaat se, taaki chart aur totals ek hi samay ke hon
  const start = (Math.floor(now / range.step) - range.count + 1) * range.step;
  const period = { since: new Date(start).toISOString(), until: new Date(now).toISOString() };

  const [totals, series, ...panels] = await Promise.all([
    getTotals(period),
    getBreakdown(period, range.by, 100),
    ...PANELS.map((p) => getBreakdown(period, p.by)),
  ]);
  return { totals, points: fillSeries(series, range, now), panels };
}

function Panel({ panel, rows }) {
  const max = Math.max(1, ...rows.map((r) => r.visitors));

  return (
    <section className="card">
      <div className="panel-head">
        <h2>{panel.title}</h2>
        <span>Visitors</span>
      </div>
      {!rows.length && <p className="muted">Abhi koi data nahi.</p>}
      <ul>
        {rows.map((row, i) => {
          const raw = row[panel.by];
          const name = (panel.by === 'country' && raw ? countryName(raw) : raw) || panel.empty || 'Unknown';
          return (
            <li key={i}>
              <div className="row-bar" style={{ width: `${(row.visitors / max) * 100}%` }} />
              <span className="row-name" title={name}>{name}</span>
              <span className="row-value">{number.format(row.visitors)}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Setup({ missing }) {
  return (
    <section className="card">
      <h2>Setup baaki hai</h2>
      <p>Ye environment variables set karo, phir server restart ya redeploy karo:</p>
      <ul className="setup">
        {missing.map((name) => (
          <li key={name}><code>{name}</code></li>
        ))}
      </ul>
    </section>
  );
}

function Login({ failed }) {
  const configured = Boolean(process.env.ADMIN_PASSWORD);

  return (
    <div className="admin login">
      <form action={login} className="card">
        <h1>Admin login</h1>
        {configured ? (
          <>
            <input
              type="password"
              name="password"
              placeholder="Password"
              aria-label="Password"
              autoComplete="current-password"
              required
              autoFocus
            />
            {failed && <p className="error" role="alert">Galat password.</p>}
            <button type="submit">Login</button>
          </>
        ) : (
          <p>Admin band hai: ADMIN_PASSWORD set nahi hai.</p>
        )}
      </form>
    </div>
  );
}

export default async function AdminPage({ searchParams }) {
  const { range: requested, error: loginError } = await searchParams;
  // Valid session ke bina Vercel se koi data load hi nahi hota
  if (!isValidSession((await cookies()).get(SESSION_COOKIE)?.value)) {
    return <Login failed={Boolean(loginError)} />;
  }

  const key = Object.hasOwn(RANGES, requested) ? requested : '7d';
  const range = RANGES[key];
  const missing = missingSettings();

  let data = null;
  let error = null;
  if (!missing.length) {
    try {
      data = await loadData(range);
    } catch (err) {
      error = err.message;
    }
  }

  return (
    <div className="admin">
      <div className="admin-inner">
        <header className="admin-head">
          <h1>Traffic dashboard</h1>
          <nav aria-label="Time range">
            {Object.entries(RANGES).map(([id, r]) => (
              <a key={id} href={`/kirmada?range=${id}`} aria-current={id === key ? 'page' : undefined}>
                {r.label}
              </a>
            ))}
          </nav>
          <form action={logout}>
            <button type="submit" className="logout">Logout</button>
          </form>
        </header>

        {missing.length > 0 && <Setup missing={missing} />}
        {error && <section className="card error">Vercel se data nahi aaya: {error}</section>}

        {data && (
          <>
            <div className="tiles">
              <div className="card">
                <span>Visitors</span>
                <strong>{number.format(data.totals.visitors)}</strong>
              </div>
              <div className="card">
                <span>Page views</span>
                <strong>{number.format(data.totals.pageviews)}</strong>
              </div>
              <div className="card">
                <span>Views per visitor</span>
                <strong>
                  {data.totals.visitors ? (data.totals.pageviews / data.totals.visitors).toFixed(1) : '0'}
                </strong>
              </div>
            </div>
            <section className="card">
              <h2>Visitors per {range.by === 'hour' ? 'ghanta (IST)' : 'din (UTC)'}</h2>
              <TrafficChart points={data.points} />
            </section>
            <div className="panels">
              {PANELS.map((panel, i) => (
                <Panel key={panel.by} panel={panel} rows={data.panels[i]} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
