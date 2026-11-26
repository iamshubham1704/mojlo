import './globals.css';
import SiteAnalytics from '../components/SiteAnalytics';

export const metadata = {
  title: 'Online C++ Compiler (Editor)',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
