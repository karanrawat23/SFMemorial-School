import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  AlertCircle,
  Award,
  BookOpen,
  Calendar,
  Clock,
  CreditCard,
  FileText,
  TrendingUp,
} from 'lucide-react';
import { studentNavItems } from '../../lib/navigation';
import StudentShell from '../../components/layout/StudentShell';
import PageTransition from '../../components/motion/PageTransition';
import { Reveal, StaggerGroup, StaggerItem } from '../../components/motion/Reveal';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import LoadingState from '../../components/ui/LoadingState';
import SectionHeading from '../../components/ui/SectionHeading';
import StatCard from '../../components/ui/StatCard';
import SurfaceCard from '../../components/ui/SurfaceCard';
import Badge from '../../components/ui/Badge';

export default function StudentDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const studentId = localStorage.getItem('studentId');
    const studentToken = localStorage.getItem('studentToken');

    if (!studentId || !studentToken) {
      window.location.href = '/student/login';
      return;
    }

    const loadDashboard = async () => {
      try {
        const res = await axios.get(`/api/portal/dashboard/${studentId}`, {
          headers: {
            Authorization: `Bearer ${studentToken}`,
          },
        });
        setData(res.data);
      } catch (error) {
        localStorage.removeItem('studentToken');
        localStorage.removeItem('studentId');
        localStorage.removeItem('studentName');
        toast.error(error.response?.data?.error || 'Error fetching dashboard');
        window.location.href = '/student/login';
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('studentToken');
    localStorage.removeItem('studentId');
    localStorage.removeItem('studentName');
    toast.success('Logged out');
    window.location.href = '/student/login';
  };

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-app px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <LoadingState label="Loading your dashboard..." />
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-app px-6 py-10">
        <div className="mx-auto max-w-5xl">
          <EmptyState
            title="Unable to load student data"
            description="Please try again or return to the login screen if the issue continues."
            actionLabel="Reload"
            onAction={() => window.location.reload()}
          />
        </div>
      </div>
    );
  }

  const { student, attendance, fees, results, documents } = data;

  return (
    <StudentShell
      student={student}
      navItems={studentNavItems}
      onNavigate={scrollToSection}
      onLogout={handleLogout}
    >
      <PageTransition>
        <Reveal>
          <SurfaceCard className="overflow-hidden bg-gradient-to-r from-pine via-pine2 to-pine3 p-8 text-white md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-saffron">
                  Student Snapshot
                </p>
                <h2 className="mt-4 text-4xl font-display font-bold md:text-5xl">
                  Everything important about your academic journey is now easier to read.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-8 text-white/75">
                  Follow attendance trends, exam results, fee status, and documents from one calmer, student-friendly dashboard.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/55">Attendance</p>
                  <p className="mt-3 text-3xl font-display font-bold">{attendance.percentage}%</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/55">Results</p>
                  <p className="mt-3 text-3xl font-display font-bold">{results?.length || 0}</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/55">Paid</p>
                  <p className="mt-3 text-3xl font-display font-bold">Rs {fees.paidFees.toLocaleString()}</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/55">Pending</p>
                  <p className="mt-3 text-3xl font-display font-bold">Rs {fees.pendingFees.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </SurfaceCard>
        </Reveal>

        <section id="student-overview" className="mt-10">
          <StaggerGroup className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <StaggerItem>
              <StatCard
                title="Attendance"
                value={attendance.percentage}
                formatter={(value) => `${value}%`}
                note={`${attendance.presentDays} days present`}
                icon={Calendar}
                accent="from-pine to-pine2"
              />
            </StaggerItem>
            <StaggerItem>
              <StatCard
                title="Total Fees"
                value={fees.totalFees}
                formatter={(value) => `Rs ${value.toLocaleString()}`}
                note={`Paid: Rs ${fees.paidFees.toLocaleString()}`}
                icon={CreditCard}
                accent="from-pine2 to-pine3"
              />
            </StaggerItem>
            <StaggerItem>
              <StatCard
                title="Pending Fees"
                value={fees.pendingFees}
                formatter={(value) => `Rs ${value.toLocaleString()}`}
                note={`${fees.pendingCount} entries still open`}
                icon={AlertCircle}
                accent="from-rose-500 to-red-500"
              />
            </StaggerItem>
            <StaggerItem>
              <StatCard
                title="Exam Results"
                value={results?.length || 0}
                note="Recorded exams available"
                icon={Award}
                accent="from-saffron to-safel"
              />
            </StaggerItem>
          </StaggerGroup>
        </section>

        <section className="mt-12 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <SurfaceCard id="attendance-section" className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-pine">
                <TrendingUp size={22} />
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold text-pine">Attendance Progress</h3>
                <p className="text-sm text-slate-500">A quick look at your daily consistency.</p>
              </div>
            </div>
            <div className="mt-6">
              <div className="mb-2 flex justify-between text-sm text-slate-500">
                <span>Overall attendance</span>
                <span className="font-semibold text-pine">{attendance.percentage}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-saffron to-safel"
                  style={{ width: `${attendance.percentage}%` }}
                />
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4">
              <div className="rounded-[22px] bg-emerald-500/10 p-4 text-center">
                <p className="text-2xl font-display font-bold text-emerald-700">{attendance.presentDays}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-emerald-700/70">Present</p>
              </div>
              <div className="rounded-[22px] bg-red-500/10 p-4 text-center">
                <p className="text-2xl font-display font-bold text-red-700">{attendance.absentDays}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-red-700/70">Absent</p>
              </div>
              <div className="rounded-[22px] bg-amber-400/20 p-4 text-center">
                <p className="text-2xl font-display font-bold text-amber-800">{attendance.halfDays}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-amber-800/70">Half Day</p>
              </div>
            </div>
          </SurfaceCard>

          <SurfaceCard id="fees-section" className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-pine">
                <Clock size={22} />
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold text-pine">Fees & Quick Actions</h3>
                <p className="text-sm text-slate-500">Review your payment status and jump to key student sections.</p>
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-[22px] bg-mist p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Paid So Far</p>
                <p className="mt-2 text-2xl font-display font-bold text-pine">
                  Rs {fees.paidFees.toLocaleString()}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {fees.paidCount} payment {fees.paidCount === 1 ? 'entry' : 'entries'} recorded
                </p>
              </div>
              <div className="rounded-[22px] bg-red-500/10 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-red-700/70">Pending Balance</p>
                <p className="mt-2 text-2xl font-display font-bold text-red-700">
                  Rs {fees.pendingFees.toLocaleString()}
                </p>
                <p className="mt-1 text-sm text-red-700/70">
                  {fees.pendingCount} pending {fees.pendingCount === 1 ? 'item' : 'items'} awaiting clearance
                </p>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <Button
                variant="ghost"
                className="w-full justify-between rounded-2xl"
                onClick={() => scrollToSection('results-section')}
              >
                <span className="flex items-center gap-3">
                  <FileText size={16} />
                  View Results
                </span>
                <span>Open</span>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-between rounded-2xl"
                onClick={() => scrollToSection('documents-section')}
              >
                <span className="flex items-center gap-3">
                  <BookOpen size={16} />
                  Open Documents
                </span>
                <span>Open</span>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-between rounded-2xl"
                onClick={() => scrollToSection('attendance-section')}
              >
                <span className="flex items-center gap-3">
                  <CreditCard size={16} />
                  Review Attendance
                </span>
                <span>Open</span>
              </Button>
            </div>
          </SurfaceCard>
        </section>

        <section id="results-section" className="mt-12">
          <SectionHeading
            eyebrow="Exam Results"
            title="Your latest results"
            description="A clean summary of recent exam performance, grades, and pass status."
          />
          <div className="mt-8">
            <SurfaceCard className="overflow-hidden">
              {results && results.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead className="bg-slate-50/80">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Exam</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Percentage</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Grade</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Result</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {results.map((result, index) => (
                        <tr
                          key={result._id || `${result.exam?.name || 'exam'}-${index}`}
                          className="hover:bg-slate-50/70"
                        >
                          <td className="px-6 py-4 text-sm font-semibold text-pine">{result.exam?.name || 'N/A'}</td>
                          <td className="px-6 py-4 text-sm text-slate-600">{result.percentage}%</td>
                          <td className="px-6 py-4 text-sm text-slate-600">{result.grade || '-'}</td>
                          <td className="px-6 py-4">
                            <Badge variant={result.result === 'Pass' ? 'success' : 'danger'}>
                              {result.result}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-6">
                  <EmptyState
                    title="No results available yet"
                    description="Exam results will appear here as soon as they are published by the school."
                  />
                </div>
              )}
            </SurfaceCard>
          </div>
        </section>

        <section id="documents-section" className="mt-12">
          <SectionHeading
            eyebrow="Documents"
            title="Your uploaded records"
            description="Important school documents stay organized here for quick access."
          />
          <div className="mt-8 grid gap-4">
            {documents && documents.length > 0 ? (
              documents.map((document) => (
                <Reveal key={document._id}>
                  <SurfaceCard className="p-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div>
                        <h3 className="text-xl font-display font-bold text-pine">{document.title}</h3>
                        <p className="mt-2 text-sm text-slate-500">
                          {document.type} · {document.isVerified ? 'Verified' : 'Pending verification'}
                        </p>
                      </div>
                      <Button as="a" href={document.fileUrl} target="_blank" rel="noreferrer" variant="ghost">
                        Open Document
                      </Button>
                    </div>
                  </SurfaceCard>
                </Reveal>
              ))
            ) : (
              <SurfaceCard className="p-6">
                <EmptyState
                  title="No documents uploaded yet"
                  description="Once the school uploads admit cards, report cards, or certificates, they will appear here."
                />
              </SurfaceCard>
            )}
          </div>
        </section>
      </PageTransition>
    </StudentShell>
  );
}
