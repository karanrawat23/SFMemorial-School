import { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap, MapPin, Menu, Sparkles, X } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import Button from '../components/ui/Button';
import { cn } from '../lib/cn';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/student/login', label: 'Student Portal' },
];

export default function PublicLayout() {
  const { user, logout } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="page-shell min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-app/80 backdrop-blur-xl">
        <div className="section-wrap flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: -6, scale: 1.04 }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-pine via-pine2 to-pine3 text-xl font-bold text-white shadow-lg shadow-pine/20"
            >
              S
            </motion.div>
            <div>
              <div className="font-display text-base font-bold text-pine md:text-lg">
                S.F. Memorial School
              </div>
              <div className="flex items-center gap-1 text-[11px] text-slate-500">
                <MapPin size={12} />
                <span>Garket, Jaunpur · Tehri Garhwal</span>
              </div>
            </div>
          </Link>

          <div className="hidden items-center gap-2 rounded-full border border-white/70 bg-white/70 p-1.5 shadow-soft md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-pine hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <Button variant="ghost" onClick={logout} className="text-red-600 hover:text-red-700">
                Logout
              </Button>
            ) : (
              <Button as={Link} to="/login" variant="accent">
                Admin Login
                <ArrowUpRight size={16} />
              </Button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileNavOpen((current) => !current)}
            className="rounded-2xl border border-white/70 bg-white/80 p-3 text-pine shadow-soft md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <div
          className={cn(
            'border-t border-white/60 bg-white/85 px-6 py-4 shadow-soft md:hidden',
            mobileNavOpen ? 'block' : 'hidden'
          )}
        >
          <div className="section-wrap flex flex-col gap-3 px-0">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileNavOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-mist hover:text-pine"
              >
                {link.label}
              </Link>
            ))}
            {!user ? (
              <Button as={Link} to="/login" variant="accent" className="w-full">
                Admin Login
              </Button>
            ) : (
              <Button variant="ghost" onClick={logout} className="w-full justify-center text-red-600">
                Logout
              </Button>
            )}
          </div>
        </div>
      </header>

      <Outlet />

      <footer className="relative mt-14 overflow-hidden border-t border-white/60 bg-pine text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(103,232,249,0.18),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(129,140,248,0.22),_transparent_26%)]" />
        <div className="section-wrap relative grid gap-10 py-14 md:grid-cols-[1.3fr_0.85fr_0.85fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-xl font-bold text-white">
                S
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold">S.F. Memorial School</h3>
                <p className="text-sm text-white/70">
                  Premium English-medium learning rooted in the Himalayas.
                </p>
              </div>
            </div>
            <p className="max-w-xl text-sm leading-7 text-white/70">
              We combine modern classroom ambition with the warmth, trust, and community values that mountain families care deeply about.
            </p>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.22em] text-saffron">
              <GraduationCap size={16} />
              Explore
            </div>
            <div className="space-y-3 text-sm text-white/75">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to} className="block hover:text-white">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.22em] text-saffron">
              <Sparkles size={16} />
              Campus
            </div>
            <p className="text-sm leading-7 text-white/75">
              Garket, Jaunpur Block
              <br />
              Tehri Garhwal, Uttarakhand
              <br />
              Monday - Saturday during school hours
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
