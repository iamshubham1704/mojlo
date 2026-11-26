'use client';

import { useEffect, useState } from 'react';

const pad = (n) => String(n).padStart(2, '0');

export default function Banner() {
  const [seconds, setSeconds] = useState(9 * 3600 + 6 * 60 + 20);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => Math.max(s - 1, 0)), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="banner">
      <div className="badge">
        <span className="badge-black">BLACK</span>
        <span className="badge-off"><b>87</b><small>%<br />OFF</small></span>
        <span className="badge-month">NOVEMBER</span>
      </div>
      <div className="clock">
        {`${pad(Math.floor(seconds / 3600))}h: ${pad(Math.floor(seconds / 60) % 60)}m: ${pad(seconds % 60)}s`}
      </div>
      <div className="promo">
        <div className="promo-title">Worried you’re falling behind on AI?</div>
        <div className="promo-sub">Learn how AI works under the hood and build the skills to stand out in tech.</div>
      </div>
      <a href="#" className="cta">Become a PRO</a>
      <svg className="arcs" viewBox="0 0 154 80" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="1.2">
        <path d="M6 80C26 40 55 12 96 0" />
        <path d="M18 80C38 42 68 15 110 0" />
        <path d="M30 80C50 45 82 17 126 0" />
      </svg>
    </div>
  );
}
