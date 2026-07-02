import PageTransition from '../../components/motion/PageTransition';
import { Reveal } from '../../components/motion/Reveal';
import SectionHeading from '../../components/ui/SectionHeading';
import SurfaceCard from '../../components/ui/SurfaceCard';
import Badge from '../../components/ui/Badge';

export default function Contact() {
  return (
    <PageTransition className="pb-20 pt-12">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="Contact"
          title="Visit the campus, meet the team, and understand the school in person."
          description="For admissions, student support, fee guidance, and general school inquiries, our campus-first approach helps families get the clearest answers."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <SurfaceCard className="p-8 md:p-10">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <Badge variant="accent" className="mb-4">Address</Badge>
                  <h3 className="text-2xl font-display font-bold text-pine">S.F. Memorial School</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Garket, Jaunpur Block
                    <br />
                    Tehri Garhwal, Uttarakhand
                  </p>
                </div>
                <div>
                  <Badge variant="accent" className="mb-4">School Hours</Badge>
                  <h3 className="text-2xl font-display font-bold text-pine">Weekly Schedule</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    Monday - Friday: 8:00 AM - 2:00 PM
                    <br />
                    Saturday: 8:00 AM - 12:00 PM
                    <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-[24px] bg-mist p-6">
                <h4 className="text-lg font-display font-bold text-pine">Best for</h4>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  Admissions guidance, progress discussions, school timings, document help, and fee-related questions.
                </p>
              </div>
            </SurfaceCard>
          </Reveal>

          <Reveal delay={0.08}>
            <SurfaceCard className="overflow-hidden bg-gradient-to-br from-pine via-pine2 to-pine3 p-8 text-white md:p-10">
              <Badge variant="accent">Campus-First Support</Badge>
              <h2 className="mt-5 text-4xl font-display font-bold">
                The school is easiest to understand when you see it directly.
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/75">
                Many families prefer face-to-face discussions, and we do too. It keeps communication simple, respectful, and grounded in trust.
              </p>
              <div className="mt-8 rounded-[24px] border border-white/10 bg-white/10 p-6">
                <p className="text-xs uppercase tracking-[0.22em] text-white/55">Campus Reference</p>
                <p className="mt-3 text-lg font-bold">S.F. Memorial School, Garket</p>
                <p className="mt-2 text-sm leading-7 text-white/75">
                  Jaunpur Block, Tehri Garhwal, Uttarakhand
                </p>
              </div>
            </SurfaceCard>
          </Reveal>
        </div>
      </div>
    </PageTransition>
  );
}
