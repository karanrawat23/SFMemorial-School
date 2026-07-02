import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { CalendarDays, GraduationCap, KeyRound, UserCircle2 } from 'lucide-react';
import PageTransition from '../../components/motion/PageTransition';
import Button from '../../components/ui/Button';
import { FieldLabel, TextInput } from '../../components/ui/FormField';
import SurfaceCard from '../../components/ui/SurfaceCard';
import Badge from '../../components/ui/Badge';

export default function StudentLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ rollNo: '', dob: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('/api/portal/login', formData);
      localStorage.setItem('studentToken', res.data.token);
      localStorage.setItem('studentId', res.data.student.id);
      localStorage.setItem('studentName', res.data.student.name);
      toast.success(`Welcome, ${res.data.student.name}!`);
      navigate('/student/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition className="min-h-screen bg-app px-6 py-10">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <SurfaceCard className="p-8 md:p-10">
          <div className="mx-auto max-w-md">
            <Badge variant="accent" className="mb-6">Student Access</Badge>
            <div className="mb-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pine to-pine3 text-white shadow-lg shadow-pine/15">
                  <GraduationCap size={26} />
                </div>
                <div>
                  <h1 className="font-display text-2xl font-bold text-pine">Student Portal</h1>
                  <p className="text-sm text-slate-500">S.F. Memorial School</p>
                </div>
              </div>
              <h2 className="text-3xl font-display font-bold text-pine md:text-4xl">
                Access your learning dashboard
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                Use your roll number and date of birth to view attendance, results, documents, and fee updates.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <FieldLabel htmlFor="student-rollNo">Roll Number</FieldLabel>
                <div className="relative">
                  <UserCircle2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <TextInput
                    id="student-rollNo"
                    type="text"
                    name="rollNo"
                    value={formData.rollNo}
                    onChange={handleChange}
                    placeholder="Enter your roll number"
                    className="pl-11"
                    required
                  />
                </div>
              </div>

              <div>
                <FieldLabel htmlFor="student-dob">Date of Birth</FieldLabel>
                <div className="relative">
                  <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <TextInput
                    id="student-dob"
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className="pl-11"
                    required
                  />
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
                    <KeyRound size={16} />
                    Open Student Portal
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 rounded-[24px] bg-mist p-4 text-sm text-slate-600">
              Keep your roll number and date of birth ready. Contact the school if you need help accessing your record.
            </div>
          </div>
        </SurfaceCard>

        <SurfaceCard className="hidden overflow-hidden bg-gradient-to-br from-pine via-pine2 to-pine3 p-10 text-white shadow-float lg:block">
          <Badge variant="accent" className="bg-white/10 text-white">Student Snapshot</Badge>
          <h2 className="mt-6 text-5xl font-display font-bold leading-tight">
            A calmer portal for grades, attendance, and documents.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-white/75">
            Students can quickly view their academic progress, fee summary, and important records without getting lost in cluttered screens.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
              <p className="text-3xl font-display font-bold">Attendance</p>
              <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/60">Instant overview</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
              <p className="text-3xl font-display font-bold">Results</p>
              <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/60">Exam history</p>
            </div>
            <div className="rounded-[24px] border border-white/10 bg-white/10 p-5">
              <p className="text-3xl font-display font-bold">Files</p>
              <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/60">Documents ready</p>
            </div>
          </div>
        </SurfaceCard>
      </div>
    </PageTransition>
  );
}
