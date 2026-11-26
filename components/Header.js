export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        <div className="logo-name">
          <svg viewBox="0 0 20 26" width="18" height="25" fill="#fff">
            <path d="M2 0l14 6c5 3 4 11-3 12l-6 .5V26H2V9l5 2v3l6-1c3-1 3-4 0-5L2 4z" />
          </svg>
          rogramiz
        </div>
        <div className="logo-sub">C++ Online Compiler</div>
      </div>

      <div className="header-actions">
        <button className="install">
          <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 18a5 5 0 0 1-.5-10A6 6 0 0 1 18 9.500 4.300 4.300 0 0 1 17.500 18M12 11v10M9 18l3 3 3-3" />
          </svg>
          Install
        </button>
        <a href="#" className="pro">Programiz PRO <span>›</span></a>
      </div>
    </header>
  );
}
