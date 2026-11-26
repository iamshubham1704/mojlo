'use client';

import { Analytics } from '@vercel/analytics/next';

// Admin page ke apne visits ginti mein nahi aate
const skipAdmin = (event) => (new URL(event.url).pathname.startsWith('/kirmada') ? null : event);

export default function SiteAnalytics() {
  return <Analytics beforeSend={skipAdmin} />;
}
