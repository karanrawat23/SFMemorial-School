import PageTransition from '../../components/motion/PageTransition';
import { Reveal, StaggerGroup, StaggerItem } from '../../components/motion/Reveal';
import SectionHeading from '../../components/ui/SectionHeading';
import SurfaceCard from '../../components/ui/SurfaceCard';
import Badge from '../../components/ui/Badge';

const pillars = [
  {
    title: 'Strong Foundation',
    description:
      'Academic basics are taught with patience and clarity so students move forward confidently every year.',
  },
  {
    title: 'Community Spirit',
    description:
      'Parents, teachers, and the village remain connected to the growth of every child.',
  },
  {
    title: 'Holistic Growth',
    description:
      'We care about discipline, expression, confidence, and values alongside classroom performance.',
  },
  {
    title: 'Local Roots',
    description:
      'Children grow with global ambition while staying grounded in the place and people they belong to.',
  },
];

export default function About() {
  return (
    <PageTransition className="pb-20 pt-12">
      <div className="section-wrap">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <SurfaceCard className="p-8 md:p-10">
              <Badge variant="accent" className="mb-5">About The School</Badge>
              <h1 className="text-4xl font-display font-bold text-pine md:text-6xl">
                A thoughtful educational experience built for mountain families.
              </h1>
              <p className="mt-6 text-base leading-8 text-slate-600">
                S.F. Memorial School exists to bring a more ambitious, polished, and confidence-building English-medium education to Garket and nearby villages in the Jaunpur Block of Tehri Garhwal.
              </p>
              <p className="mt-4 text-base leading-8 text-slate-600">
                We believe quality education should not feel distant. It should feel accessible, personal, disciplined, and worthy of the dreams that local families hold for their children.
              </p>
            </SurfaceCard>

            <SurfaceCard className="overflow-hidden bg-gradient-to-br from-pine via-pine2 to-pine3 p-8 text-white md:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-saffron">Our Promise</p>
              <h2 className="mt-5 text-3xl font-display font-bold">
                Warm classrooms, clear standards, and long-term trust.
              </h2>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                  <p className="text-3xl font-display font-bold">100+</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/60">Learners Guided</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                  <p className="text-3xl font-display font-bold">6+</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/60">Years Of Trust</p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-7 text-white/75">
                We want each child to feel supported, and each parent to feel certain that the school is moving their child in the right direction.
              </p>
            </SurfaceCard>
          </div>
        </Reveal>

        <section className="mt-16">
          <SectionHeading
            eyebrow="Core Identity"
            title="What shapes the S.F. Memorial experience"
            description="Our work is guided by a few principles that should be visible in every classroom, parent interaction, and student outcome."
          />
          <StaggerGroup className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {pillars.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <SurfaceCard className="h-full p-6">
                  <h3 className="text-2xl font-display font-bold text-pine">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">{pillar.description}</p>
                </SurfaceCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>
      </div>
    </PageTransition>
  );
}
