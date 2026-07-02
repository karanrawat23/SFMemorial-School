import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, LogIn, Mail, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/useAuth';
import PageTransition from '../components/motion/PageTransition';
import Button from '../components/ui/Button';
import { FieldLabel, TextInput } from '../components/ui/FormField';
import SurfaceCard from '../components/ui/SurfaceCard';
import Badge from '../components/ui/Badge';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    const res = await login(email, password);
    if (res.success) navigate('/admin');
    setLoading(false);
  };

  return (
    <PageTransition className="min-h-screen">
      <div className="min-h-screen bg-app px-6 py-10">
        <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <SurfaceCard className="p-8 md:p-10">
            <div className="mx-auto max-w-md">
              <Badge variant="accent" className="mb-6">Administrator Access</Badge>
              <div className="mb-8">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pine to-pine3 text-2xl font-display font-bold text-white shadow-lg shadow-pine/20">
                    S
                  </div>
                  <div>
                    <h1 className="font-display text-2xl font-bold text-pine">S.F. Memorial School</h1>
                    <p className="text-sm text-slate-500">Premium school operations platform</p>
                  </div>
                </div>
                <h2 className="text-3xl font-display font-bold text-pine md:text-4xl">
                  Welcome back
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Sign in to manage students, teachers, fees, attendance, and school notices from one secure dashboard.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <FieldLabel htmlFor="email">Email address</FieldLabel>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <TextInput
                      id="email"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="admin@sfm.com"
                      className="pl-11"
                      required
                    />
                  </div>
                </div>

                <div>
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <TextInput
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Enter your password"
                      className="pl-11 pr-12"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((current) => !current)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-pine"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <Button type="submit" variant="accent" className="w-full justify-center">
                  {loading ? (
                    <>
                      <span className="h-4 w-4 rounded-full border-2 border-pine/20 border-t-pine animate-spin" />
                      Signing in...
                    </>
                  ) : (
                    <>
                      <LogIn size={16} />
                      Login to Dashboard
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 rounded-[24px] bg-mist p-4 text-sm text-slate-600">
                <p className="font-semibold text-pine">Demo credentials</p>
                <p className="mt-2">admin@sfm.com / password123</p>
              </div>
            </div>
          </SurfaceCard>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden min-h-[720px] overflow-hidden rounded-[36px] bg-gradient-to-br from-pine via-pine2 to-pine3 p-10 text-white shadow-float lg:flex"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(103,232,249,0.18),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(129,140,248,0.18),_transparent_26%)]" />
            <div className="relative flex h-full flex-col justify-between">
              <div>
                <Badge variant="accent" className="bg-white/10 text-white">Secure School Operations</Badge>
                <h2 className="mt-6 max-w-xl text-5xl font-display font-bold leading-tight">
                  Modern administration for a school families can trust.
                </h2>
                <p className="mt-5 max-w-lg text-base leading-8 text-white/75">
                  Attendance, fees, notices, and academic coordination all live inside a cleaner, faster, more professional school management experience.
                </p>
              </div>

              <div className="space-y-5">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                    <p className="text-3xl font-display font-bold">100+</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/60">Students</p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                    <p className="text-3xl font-display font-bold">6+</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/60">Classes</p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
                    <p className="text-3xl font-display font-bold">1</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/60">Unified Platform</p>
                  </div>
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/10 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                      <Shield size={22} className="text-saffron" />
                    </div>
                    <div>
                      <p className="font-semibold">Protected access</p>
                      <p className="text-sm text-white/65">
                        Built for school staff with role-based access and protected records.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
