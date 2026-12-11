import { AbivyaIcon, NcIcon } from './BrandIcons';
import CallButton from './CallButton';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { propertyInfo } from '../data/propertyData';



const NAV_LINKS = [
  { to: '/',            label: 'Home' },
  { to: '/projects',    label: 'Project' },
  { to: '/layout-plan', label: 'Layout Plan' },
  { to: '/gallery',     label: 'Gallery' },
  { to: '/location',    label: 'Location' },
  { to: '/about',       label: 'About' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isLight = false; // light mode removed — site is dark only
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0d0d1a]/97 backdrop-blur-md border-b border-white/10">

      {/* ── Announcement strip ── */}
      <div className="bg-orange-500 text-center text-xs font-semibold text-white tracking-wide">
        {/* Mobile: two rows */}
        <div className="sm:hidden px-4 py-1.5 flex flex-col items-center gap-0.5">
          <span>✅ Spot Registration Available &nbsp;·&nbsp; 🏦 Bank Loan Available</span>
          <a
            href={propertyInfo.rera.website}
            target="_blank"
            rel="noopener noreferrer"
            className="font-black underline underline-offset-2 hover:opacity-80 transition-opacity"
          >
            🏛️ RERA Regd. No: {propertyInfo.rera.registrationNo}
          </a>
        </div>
        {/* Desktop: single row */}
        <div className="hidden sm:flex items-center justify-center gap-3 py-2">
          <span>✅ Spot Registration Available</span>
          <span className="opacity-50">|</span>
          <span>🏦 Bank Loan Available</span>
          <span className="opacity-50">|</span>
          <a
            href={propertyInfo.rera.website}
            target="_blank"
            rel="noopener noreferrer"
            className="font-black underline underline-offset-2 hover:opacity-80 transition-opacity"
          >
            🏛️ RERA Regd. No: {propertyInfo.rera.registrationNo}
          </a>
        </div>
      </div>

      {/* ── Main bar ── */}
      <div className="max-w-screen-xl mx-auto px-6 sm:px-10 h-[68px] flex items-center justify-between gap-8">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 flex-shrink-0 min-w-0">
          <AbivyaIcon size={34} />
          <div className="leading-[1.15]">
            <p className="text-orange-400 font-black text-[15px] tracking-[3px]">ABIVYA</p>
            <p className="text-gray-300 font-semibold text-[10px] tracking-[6px]">GROUP</p>
          </div>
          <div className="w-px h-9 bg-white/15 mx-3 hidden sm:block" />
          <NcIcon size={24} className="hidden sm:block" />
          <div className="leading-[1.15] hidden sm:block">
            <p className="text-white font-black text-[14px] tracking-wide">
              NIMZ <span className="text-orange-400">CITY</span>
            </p>
            <p className="text-gray-500 text-[9px] tracking-widest">KOHIR, SANGAREDDY</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden xl:flex items-center gap-6">
          {NAV_LINKS.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link text-[13.5px] font-medium tracking-wide transition-all duration-200 whitespace-nowrap py-1
                ${isActive(link.to)
                  ? 'text-orange-400 active'
                  : 'text-gray-300 hover:text-orange-400'}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden xl:flex items-center gap-3 flex-shrink-0">

          <CallButton
            className="btn-gold px-5 py-2 text-[11px] rounded-lg font-bold tracking-widest uppercase whitespace-nowrap" />
        </div>

        {/* Tablet nav */}
        <div className="hidden lg:flex xl:hidden items-center gap-5 flex-1 justify-center">
          {NAV_LINKS.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link text-[13px] font-medium tracking-wide transition-all duration-200 whitespace-nowrap py-1
                ${isActive(link.to)
                  ? 'text-orange-400 active'
                  : 'text-gray-300 hover:text-orange-400'}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <CallButton
          className="hidden lg:flex xl:hidden btn-gold px-5 py-2.5 text-[12px] rounded-lg font-bold tracking-widest uppercase whitespace-nowrap flex-shrink-0" />

        {/* Mobile: hamburger */}
        <div className="lg:hidden flex items-center gap-2 ml-auto">
          <button
            className={`transition-colors p-1 ${isLight ? 'text-gray-700 hover:text-gray-900' : 'text-gray-300 hover:text-white'}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      {menuOpen && (
        <div className={`lg:hidden border-t ${isLight ? 'bg-white border-black/10' : 'bg-[#0d0d1a] border-white/10'}`}>
          <div className="px-5 py-4 flex flex-col gap-1">
            {NAV_LINKS.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`py-3 px-4 rounded-xl text-sm font-medium border-b border-white/5 last:border-0 transition-colors
                  ${isActive(link.to) ? 'text-orange-400' : 'text-gray-300 hover:text-orange-400'}`}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-3 flex flex-col gap-2">
              <CallButton
                onClick={() => setMenuOpen(false)}
                className="btn-gold text-center py-3 rounded-xl text-xs font-bold tracking-widest uppercase"
              />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
