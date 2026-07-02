import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  GraduationCap,
  School,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '../../components/motion/Reveal';
import PageTransition from '../../components/motion/PageTransition';
import Button from '../../components/ui/Button';
import SectionHeading from '../../components/ui/SectionHeading';
import StatCard from '../../components/ui/StatCard';
import SurfaceCard from '../../components/ui/SurfaceCard';
import Badge from '../../components/ui/Badge';

const highlights = [
  {
    title: 'Confidence Through English',
    description:
      'Students build language fluency from the start with teaching designed for understanding, not rote learning.',
    icon: BookOpen,
  },
  {
    title: 'Mentors Who Truly Care',
    description:
      'Our teachers combine discipline, warmth, and close attention so every child feels seen and supported.',
    icon: Users,
  },
  {
    title: 'Mountain Values, Modern Vision',
    description:
      'Children grow with ambition, character, and respect for the community they come from.',
    icon: Compass,
  },
];

export default function Home() {
  const [notices, setNotices] = useState([]);
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    classes: 6,
    years: 6,
  });

  useEffect(() => {
    fetchNotices();
    fetchStats();
  }, []);

  const fetchNotices = async () => {
    try {
      const res = await axios.get('/api/notices');
      setNotices(res.data);
    } catch (error) {
      console.error('Error fetching notices:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const statsRes = await axios.get('/api/stats/summary');
      setStats(statsRes.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <PageTransition>
      <section className="relative overflow-hidden pb-20 pt-14 md:pb-24 md:pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(103,232,249,0.20),_transparent_25%),radial-gradient(circle_at_80%_18%,_rgba(129,140,248,0.20),_transparent_22%)]" />
        <div className="section-wrap relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal className="space-y-8">
              <Badge variant="accent" className="px-4 py-2 text-[11px] uppercase tracking-[0.24em]">
                Admissions Open 2026-27
              </Badge>
              <div className="space-y-6">
                <h1 className="max-w-4xl text-5xl font-display font-bold leading-[1.02] text-pine md:text-7xl">
                  A modern school experience with the warmth of a trusted mountain community.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-600">
                  S.F. Memorial School gives families in Garket and nearby villages a premium English-medium education that feels disciplined, caring, and future-ready.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button as={Link} to="/login" variant="accent">
                  Explore School Portal
                  <ArrowRight size={16} />
                </Button>
                <Button as={Link} to="/about" variant="ghost">
                  Discover Our Approach
                </Button>
              </div>
              <div className="grid max-w-2xl grid-cols-2 gap-4 md:grid-cols-4">
                <div className="rounded-2xl border border-white/70 bg-white/70 px-4 py-4 shadow-soft">
                  <p className="text-2xl font-display font-bold text-pine">100+</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">Learners</p>
                </div>
                <div className="rounded-2xl border border-white/70 bg-white/70 px-4 py-4 shadow-soft">
                  <p className="text-2xl font-display font-bold text-pine">6+</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">Classes</p>
                </div>
                <div className="rounded-2xl border border-white/70 bg-white/70 px-4 py-4 shadow-soft">
                  <p className="text-2xl font-display font-bold text-pine">Caring</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">Mentorship</p>
                </div>
                <div className="rounded-2xl border border-white/70 bg-white/70 px-4 py-4 shadow-soft">
                  <p className="text-2xl font-display font-bold text-pine">Local</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-500">Roots</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="relative">
                <div className="absolute -left-6 top-8 h-24 w-24 rounded-full bg-saffron/30 blur-3xl" />
                <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-pine3/25 blur-3xl" />
                <SurfaceCard className="relative overflow-hidden p-8">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(103,232,249,0.22),_transparent_24%),linear-gradient(180deg,_rgba(255,255,255,0.92)_0%,_rgba(244,247,255,0.8)_100%)]" />
                  <div className="relative space-y-7">
                    <div className="flex items-center justify-between">
                      <Badge variant="dark">School Snapshot</Badge>
                      <div className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-500">
                        Premium campus feel
                      </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-[24px] bg-pine p-5 text-white shadow-lg shadow-pine/15">
                        <ShieldCheck className="mb-5" size={24} />
                        <h3 className="text-xl font-display font-bold">Safe, structured learning</h3>
                        <p className="mt-2 text-sm leading-7 text-white/75">
                          Calm classrooms and clear routines help children stay focused and confident.
                        </p>
                      </div>
                      <div className="rounded-[24px] border border-slate-100 bg-white p-5">
                        <Sparkles className="mb-5 text-saffron" size={24} />
                        <h3 className="text-xl font-display font-bold text-pine">Ambitious but grounded</h3>
                        <p className="mt-2 text-sm leading-7 text-slate-500">
                          We combine strong academics with values, expression, and community identity.
                        </p>
                      </div>
                    </div>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="rounded-[22px] border border-slate-100 bg-white p-5">
                        <GraduationCap className="mb-4 text-pine2" size={22} />
                        <p className="text-sm font-semibold text-pine">English Medium</p>
                        <p className="mt-2 text-xs leading-6 text-slate-500">Strong foundational communication from early classes.</p>
                      </div>
                      <div className="rounded-[22px] border border-slate-100 bg-white p-5">
                        <School className="mb-4 text-pine2" size={22} />
                        <p className="text-sm font-semibold text-pine">Village-Centered Access</p>
                        <p className="mt-2 text-xs leading-6 text-slate-500">Quality education close to home for mountain families.</p>
                      </div>
                      <div className="rounded-[22px] border border-slate-100 bg-white p-5">
                        <Award className="mb-4 text-pine2" size={22} />
                        <p className="text-sm font-semibold text-pine">Holistic Growth</p>
                        <p className="mt-2 text-xs leading-6 text-slate-500">Academics, character, confidence, and discipline together.</p>
                      </div>
                    </div>
                  </div>
                </SurfaceCard>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {notices.length > 0 ? (
        <section className="pb-16">
          <div className="section-wrap">
            <Reveal>
              <SurfaceCard className="overflow-hidden">
                <div className="flex flex-col gap-4 px-6 py-5 md:flex-row md:items-center">
                  <Badge variant="accent" className="w-fit">Latest Notices</Badge>
                  <div className="relative flex-1 overflow-hidden">
                    <div className="animate-marquee whitespace-nowrap text-sm font-medium text-slate-600">
                      {notices.map((notice) => (
                        <span key={notice._id} className="mx-8 inline-flex items-center gap-2">
                          <span className="text-saffron">{notice.isPinned ? 'Pinned' : 'Notice'}</span>
                          <span>{notice.title}</span>
                          {notice.content ? <span className="text-slate-400">- {notice.content}</span> : null}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SurfaceCard>
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className="pb-16">
        <div className="section-wrap">
          <SectionHeading
            eyebrow="School By The Numbers"
            title="Small enough to care deeply, ambitious enough to move students forward."
            description="A balanced learning environment built around close mentoring, clear expectations, and steady academic growth."
            align="center"
          />
          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <StaggerItem>
              <StatCard title="Students" value={stats.students} note="Growing learner community" icon={Users} accent="from-pine2 to-pine3" />
            </StaggerItem>
            <StaggerItem>
              <StatCard title="Teachers" value={stats.teachers} note="Dedicated and approachable mentors" icon={GraduationCap} accent="from-pine3 to-slate-700" />
            </StaggerItem>
            <StaggerItem>
              <StatCard title="Classes" value={stats.classes} note="Focused progression from foundation years" icon={School} accent="from-saffron to-safel" />
            </StaggerItem>
            <StaggerItem>
              <StatCard title="Years of Trust" value={stats.years} note="Local confidence built over time" icon={Award} accent="from-indigo-500 to-violet-500" />
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      <section className="pb-20">
        <div className="section-wrap">
          <SectionHeading
            eyebrow="Why Families Choose Us"
            title="A school identity that feels disciplined, modern, and genuinely human."
            description="We are not trying to imitate a city school. We are building a thoughtful, high-standard learning experience that fits our community."
          />
          <StaggerGroup className="mt-10 grid gap-6 lg:grid-cols-3">
            {highlights.map((item) => (
              <StaggerItem key={item.title}>
                <SurfaceCard className="h-full p-8">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-pine">
                    <item.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-pine">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">{item.description}</p>
                </SurfaceCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="pb-20">
        <div className="section-wrap">
          <Reveal>
            <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
              <SurfaceCard className="overflow-hidden bg-gradient-to-br from-pine via-pine2 to-pine3 p-8 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-saffron">
                  Learning Experience
                </p>
                <h2 className="mt-5 text-4xl font-display font-bold">
                  A polished, modern school atmosphere without losing local warmth.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">
                  Our vision is simple: if a family visits S.F. Memorial, they should instantly feel trust, care, and a sense that their child can grow here with confidence.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                    <p className="text-lg font-display font-bold">Clarity</p>
                    <p className="mt-2 text-sm leading-7 text-white/70">Clear communication, visible priorities, and straightforward student support.</p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                    <p className="text-lg font-display font-bold">Aspiration</p>
                    <p className="mt-2 text-sm leading-7 text-white/70">A learning environment that encourages children to aim higher every year.</p>
                  </div>
                </div>
              </SurfaceCard>

              <div className="grid gap-6">
                <SurfaceCard className="p-8">
                  <h3 className="text-2xl font-display font-bold text-pine">What parents want most</h3>
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <div className="rounded-[24px] bg-mist p-5">
                      <p className="text-sm font-semibold text-pine">Safe routine</p>
                      <p className="mt-2 text-sm leading-7 text-slate-500">Predictable structure that helps children stay calm, attentive, and ready to learn.</p>
                    </div>
                    <div className="rounded-[24px] bg-mist p-5">
                      <p className="text-sm font-semibold text-pine">Academic momentum</p>
                      <p className="mt-2 text-sm leading-7 text-slate-500">Steady skill-building instead of rushed teaching or shallow completion.</p>
                    </div>
                    <div className="rounded-[24px] bg-mist p-5">
                      <p className="text-sm font-semibold text-pine">Teacher care</p>
                      <p className="mt-2 text-sm leading-7 text-slate-500">Mentors who notice student progress, confidence, and behavior with attention.</p>
                    </div>
                    <div className="rounded-[24px] bg-mist p-5">
                      <p className="text-sm font-semibold text-pine">Community trust</p>
                      <p className="mt-2 text-sm leading-7 text-slate-500">A school that feels dependable and respectful to the families it serves.</p>
                    </div>
                  </div>
                </SurfaceCard>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="section-wrap">
          <Reveal>
            <SurfaceCard className="overflow-hidden bg-gradient-to-r from-[#0F172A] via-[#1E1B4B] to-[#312E81] px-8 py-10 text-white md:px-12">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <Badge variant="accent" className="mb-4">Admissions & Inquiries</Badge>
                  <h2 className="text-4xl font-display font-bold md:text-5xl">
                    When families see the school, we want the first impression to feel world-class.
                  </h2>
                  <p className="mt-4 text-base leading-8 text-white/75">
                    Explore our approach, visit campus, or log into the school platform to manage day-to-day operations and student information.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button as={Link} to="/contact" variant="accent">
                    Visit The Campus
                  </Button>
                  <Button as={Link} to="/student/login" variant="ghost" className="border-white/20 bg-white/10 text-white hover:text-white">
                    Student Portal
                  </Button>
                </div>
              </div>
            </SurfaceCard>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
