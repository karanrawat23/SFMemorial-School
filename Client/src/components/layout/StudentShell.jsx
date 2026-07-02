import { useState } from 'react';
import { motion } from 'framer-motion';
import { LogOut, Menu, X } from 'lucide-react';
import { cn } from '../../lib/cn';

export default function StudentShell({
  student,
  navItems,
  onNavigate,
  onLogout,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigate = (sectionId) => {
    onNavigate(sectionId);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-app lg:flex">
      {sidebarOpen ? (
        <button
          type="button"
          aria-label="Close student navigation"
          className="fixed inset-0 z-40 bg-pine/30 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      ) : null}

      <aside
        id="student-sidebar"
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-80 transform bg-gradient-to-b from-pine to-pine2 text-white transition-transform duration-300 lg:static lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-full flex-col">
          <div className="border-b border-white/10 p-6 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-white/10 text-3xl font-bold">
              {student?.name?.charAt(0) || 'S'}
            </div>
            <h2 className="font-display text-2xl font-bold">{student?.name}</h2>
            <p className="mt-1 text-sm text-white/65">Class {student?.class}</p>
            <p className="text-xs text-white/45">Roll No: {student?.rollNo || 'N/A'}</p>
          </div>

          <nav className="flex-1 space-y-2 p-4">
            {navItems.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => handleNavigate(item.sectionId)}
                className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="border-t border-white/10 p-4">
            <button
              onClick={onLogout}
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
                aria-label="Toggle student navigation"
                aria-expanded={sidebarOpen}
                aria-controls="student-sidebar"
              >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-saffron">
                  Student Portal
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold text-pine md:text-3xl">
                  Welcome, {student?.name}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Your academic snapshot, documents, and fee information in one place.
                </p>
              </div>
            </div>
            <motion.div
              whileHover={{ y: -2 }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron to-safel text-base font-bold text-pine shadow-lg shadow-saffron/25"
            >
              {student?.name?.charAt(0) || 'S'}
            </motion.div>
          </div>
        </header>

        <main className="mx-auto max-w-[1600px] px-5 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
}
