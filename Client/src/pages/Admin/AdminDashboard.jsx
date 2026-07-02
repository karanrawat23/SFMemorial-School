import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowRight,
  CreditCard,
  DollarSign,
  GraduationCap,
  Megaphone,
  TrendingDown,
  Users,
} from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { adminNavItems } from '../../lib/navigation';
import AdminShell from '../../components/layout/AdminShell';
import PageTransition from '../../components/motion/PageTransition';
import { Reveal, StaggerGroup, StaggerItem } from '../../components/motion/Reveal';
import Button from '../../components/ui/Button';
import SectionHeading from '../../components/ui/SectionHeading';
import StatCard from '../../components/ui/StatCard';
import SurfaceCard from '../../components/ui/SurfaceCard';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [feeSummary, setFeeSummary] = useState({
    totalFees: 0,
    totalPaid: 0,
    totalPending: 0,
  });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [studentsRes, teachersRes, feesRes] = await Promise.all([
        axios.get('/api/students'),
        axios.get('/api/teachers'),
        axios.get('/api/fees/summary'),
      ]);
      setStudents(studentsRes.data);
      setTeachers(teachersRes.data);
      setFeeSummary(feesRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const activeStudents = students.filter((student) => student.status === 'Active').length;

  return (
    <AdminShell
      user={user}
      logout={logout}
      navItems={adminNavItems}
      title="Admin Command Center"
      subtitle="A premium overview of student growth, teaching operations, attendance, and collections."
    >
      <PageTransition>
        <Reveal>
          <SurfaceCard className="overflow-hidden bg-gradient-to-r from-pine via-pine2 to-pine3 p-8 text-white md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-saffron">
                  School Operations Snapshot
                </p>
                <h2 className="mt-4 text-4xl font-display font-bold md:text-5xl">
                  Keep every important signal visible without switching between cluttered screens.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-8 text-white/75">
                  From attendance flow to fee health, this dashboard is designed to help staff move faster with more confidence and less friction.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button as={Link} to="/admin/attendance" variant="accent">
                    Open Attendance
                    <ArrowRight size={16} />
                  </Button>
                  <Button
                    as={Link}
                    to="/admin/notices"
                    variant="ghost"
                    className="border-white/20 bg-white/10 text-white hover:text-white"
                  >
                    Publish Notice
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/55">Students</p>
                  <p className="mt-3 text-3xl font-display font-bold">{totalStudents}</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/55">Teachers</p>
                  <p className="mt-3 text-3xl font-display font-bold">{totalTeachers}</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/55">Collected</p>
                  <p className="mt-3 text-3xl font-display font-bold">
                    Rs {feeSummary.totalPaid.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/55">Pending</p>
                  <p className="mt-3 text-3xl font-display font-bold">
                    Rs {feeSummary.totalPending.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </SurfaceCard>
        </Reveal>

        <section className="mt-10">
          <StaggerGroup className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <StaggerItem>
              <StatCard title="Total Students" value={totalStudents} note={`${activeStudents} active learners`} icon={Users} accent="from-pine to-pine2" />
            </StaggerItem>
            <StaggerItem>
              <StatCard title="Teaching Team" value={totalTeachers} note="Faculty records on platform" icon={GraduationCap} accent="from-pine2 to-pine3" />
            </StaggerItem>
            <StaggerItem>
              <StatCard title="Total Fees" value={feeSummary.totalFees} formatter={(value) => `Rs ${value.toLocaleString()}`} note="Recorded fee volume" icon={DollarSign} accent="from-saffron to-safel" />
            </StaggerItem>
            <StaggerItem>
              <StatCard title="Pending Fees" value={feeSummary.totalPending} formatter={(value) => `Rs ${value.toLocaleString()}`} note="Requires follow-up" icon={TrendingDown} accent="from-rose-500 to-pink-500" />
            </StaggerItem>
          </StaggerGroup>
        </section>

        <section className="mt-12">
          <SectionHeading
            eyebrow="Quick Actions"
            title="Go straight to the workflows staff use every day."
            description="Everything important should be one click away, with no guesswork and no wasted motion."
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: 'Attendance',
                description: 'Mark daily attendance and review class-level status quickly.',
                to: '/admin/attendance',
                icon: Users,
              },
              {
                title: 'Teachers',
                description: 'Update faculty records, subjects, and staffing details.',
                to: '/admin/teachers',
                icon: GraduationCap,
              },
              {
                title: 'Fees',
                description: 'Track collections, pending dues, and payment records.',
                to: '/admin/fees',
                icon: CreditCard,
              },
              {
                title: 'Notices',
                description: 'Publish school updates for students, parents, and teachers.',
                to: '/admin/notices',
                icon: Megaphone,
              },
            ].map((item) => (
              <Reveal key={item.to} delay={0.04}>
                <SurfaceCard className="h-full p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-pine">
                    <item.icon size={22} />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-pine">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">{item.description}</p>
                  <Button as={Link} to={item.to} variant="ghost" className="mt-6">
                    Open {item.title}
                  </Button>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>
        </section>
      </PageTransition>
    </AdminShell>
  );
}
