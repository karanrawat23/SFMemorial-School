import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, LogOut, Menu, X } from 'lucide-react';
import { cn } from '../../lib/cn';

export default function AdminShell({
  user,
  logout,
  navItems,
  title,
  subtitle,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-app text-slate-800 lg:flex">
      {sidebarOpen ? (
        <button
          type="button"
          aria-label="Close admin navigation"
          className="fixed inset-0 z-40 bg-pine/30 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <aside
        id="admin-sidebar"
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-80 transform border-r border-white/10 bg-pine text-white transition-transform duration-300 lg:static lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-full flex-col">
          <div className="border-b border-white/10 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-saffron text-lg font-bold text-pine">
                S
              </div>
              <div>
                <p className="font-display text-xl font-bold">S.F. Memorial</p>
                <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                  Admin Platform
                </p>
              </div>
            </div>
          </div>

          <nav className="flex-1 space-y-2 p-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
                    isActive
                      ? 'bg-white/14 text-white shadow-lg shadow-black/10'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  )
                }
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="border-t border-white/10 p-4">
            <button
              onClick={logout}
              className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/10 hover:text-red-200"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1">
        <header className="sticky top-0 z-30 border-b border-white/70 bg-white/75 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-4 md:px-8">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen((current) => !current)}
                className="rounded-2xl border border-slate-200 bg-white p-2.5 text-slate-600 lg:hidden"
                aria-label="Toggle admin navigation"
                aria-expanded={sidebarOpen}
                aria-controls="admin-sidebar"
              >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-saffron">
                  School Operations
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold text-pine md:text-3xl">
                  {title}
                </h1>
                {subtitle ? (
                  <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
                ) : null}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ y: -1 }}
                className="relative rounded-2xl border border-slate-200 bg-white p-3 text-slate-600 shadow-sm"
                aria-label="Notifications"
              >
                <Bell size={18} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-saffron" />
              </motion.button>
              <div className="hidden rounded-2xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm md:block">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  Signed in
                </p>
                <p className="mt-1 text-sm font-semibold text-pine">{user?.name}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] px-5 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}
