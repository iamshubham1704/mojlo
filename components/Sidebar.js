export default function Sidebar() {
  return (
    <nav className="sidebar">
    <a href="#" title="Python"><svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2C8 2 8 3.500 8 5v2h5v1H5c-2 0-3 1.500-3 4.500S3 17 5 17h2v-3c0-1.500 1.500-3 3-3h5c1.500 0 2-1 2-2.500V5c0-1.500-1.500-3-5-3zM9.800 3.600a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM17 7v3c0 1.500-1.500 3-3 3H9c-1.500 0-2 1-2 2.500V19c0 1.500 1.500 3 5 3s4-1.500 4-3v-2h-5v-1h8c2 0 3-1.500 3-4.500S21 7 19 7zm-2.800 11.400a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg></a>
    <a href="#" title="R"><svg viewBox="0 0 24 24"><path fill="#fff" fillRule="evenodd" d="M12 4c6 0 11 3 11 7s-5 7-11 7S1 15 1 11s5-7 11-7zm1.500 3C9 7 5.500 8.800 5.500 11.300S9 15.500 13.500 15.500 20 13.700 20 11.300 18 7 13.500 7z"/><text x="9" y="20" fontSize="14" fontWeight="900" fill="#fff" stroke="#383b40" strokeWidth=".8">R</text></svg></a>
    <a href="#" title="SQL"><svg viewBox="0 0 24 24" fill="#fff"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 7c1 2 4 3 8 3s7-1 8-3v4c-1 2-4 3-8 3s-7-1-8-3zM4 13c1 2 4 3 8 3s7-1 8-3v5c-1 2-4 3-8 3s-7-1-8-3z"/></svg></a>
    <a href="#" title="HTML"><svg viewBox="0 0 24 24"><path fill="#fff" d="M3 2h18l-1.600 17.500L12 22l-7.400-2.500z"/><path fill="none" stroke="#383b40" strokeWidth="2" d="M17 7H8l.3 4.500H16l-.5 5-3.5 1-3.500-1-.2-2"/></svg></a>
    <a href="#" title="Java"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.600" strokeLinecap="round"><path d="M13 2c3 3-4 5-1 9M16 6c-3 1.500-3 3-1.500 5M8 13.500c-3 1 7 2 9 0M9 16.500c-2 1 5 2 7 0M5 19.500c-2 2 12 3 14 0M7 22c3 1 8 1 11 0"/></svg></a>
    <a href="#" title="Kotlin"><svg viewBox="0 0 24 24" fill="#fff"><path d="M3 3h18l-9 9 9 9H3z"/></svg></a>
    <a href="#" title="C"><svg viewBox="0 0 24 24"><path fill="#fff" d="M12 1l10 5.500v11L12 23 2 17.500v-11z"/><path fill="none" stroke="#383b40" strokeWidth="2.800" d="M15.500 9.500a4.300 4.300 0 1 0 0 5"/></svg></a>
    <a href="#" title="C++" className="active"><svg viewBox="0 0 24 24"><path fill="#fff" d="M12 1l10 5.500v11L12 23 2 17.500v-11z"/><path fill="none" stroke="#0556f3" strokeWidth="2.600" d="M13.500 9.500a4.300 4.300 0 1 0 0 5"/><path stroke="#0556f3" strokeWidth="1.200" d="M13 12h4M15 10v4M17 12h4M19 10v4"/></svg></a>
    <a href="#" title="C#"><svg viewBox="0 0 24 24"><path fill="#fff" d="M12 1l10 5.500v11L12 23 2 17.500v-11z"/><path fill="none" stroke="#383b40" strokeWidth="2.600" d="M13.500 9.500a4.300 4.300 0 1 0 0 5"/><path stroke="#383b40" strokeWidth="1.100" d="M15.500 9.500v5M18 9.500v5M14 11h5.500M14 13h5.500"/></svg></a>
    <a href="#" title="JavaScript" className="txt">JS</a>
    <a href="#" title="TypeScript" className="txt">TS</a>
    <a href="#" title="Go" className="txt">-GO</a>
    <a href="#" title="PHP" className="txt">php</a>
    <a href="#" title="Swift" className="txt">SW</a>
    <a href="#" title="Rust" className="txt">RS</a>
  </nav>
  );
}
