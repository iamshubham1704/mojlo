import './globals.css';

export const metadata = {
  title: 'Online C++ Compiler (Editor)',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
