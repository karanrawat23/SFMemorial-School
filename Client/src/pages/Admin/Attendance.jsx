import { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { CalendarCheck2, CheckCircle2, Clock3, XCircle } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { adminNavItems } from '../../lib/navigation';
import AdminShell from '../../components/layout/AdminShell';
import PageTransition from '../../components/motion/PageTransition';
import PageHeader from '../../components/ui/PageHeader';
import SurfaceCard from '../../components/ui/SurfaceCard';
import { FieldLabel, SelectInput, TextInput } from '../../components/ui/FormField';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import EmptyState from '../../components/ui/EmptyState';
import LoadingState from '../../components/ui/LoadingState';
import { TableHeader, TableShell } from '../../components/ui/TableShell';

const classes = ['Class I', 'Class II', 'Class III', 'Class IV', 'Class V', 'Class VI'];

const statusStyles = {
  Present: 'success',
  Absent: 'danger',
  'Half Day': 'warning',
  'Not Marked': 'info',
};

export default function Attendance() {
  const { user, logout } = useAuth();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const attendanceMeta = useMemo(() => {
    return {
      present: students.filter((student) => student.status === 'Present').length,
      absent: students.filter((student) => student.status === 'Absent').length,
      halfDay: students.filter((student) => student.status === 'Half Day').length,
    };
  }, [students]);

  const fetchAttendance = useCallback(async () => {
    setLoading(true);

    try {
      const res = await axios.get(
        `/api/attendance?class=${encodeURIComponent(selectedClass)}&date=${selectedDate}`
      );
      setStudents(res.data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
      toast.error('Unable to load attendance.');
    } finally {
      setLoading(false);
    }
  }, [selectedClass, selectedDate]);

  useEffect(() => {
    if (selectedClass && selectedDate) {
      fetchAttendance();
    }
  }, [selectedClass, selectedDate, fetchAttendance]);

  const markAttendance = async (studentId, status) => {
    try {
      await axios.post('/api/attendance', {
        studentId,
        class: selectedClass,
        date: selectedDate,
        status,
        markedBy: user?._id,
      });

      setStudents((current) =>
        current.map((student) =>
          student.studentId === studentId ? { ...student, status } : student
        )
      );
      toast.success(`Marked ${status.toLowerCase()}.`);
    } catch (error) {
      console.error('Error marking attendance:', error);
      toast.error('Unable to update attendance.');
    }
  };

  return (
    <AdminShell
      user={user}
      logout={logout}
      navItems={adminNavItems}
      title="Attendance Management"
      subtitle="Take daily attendance with a cleaner class view and faster action controls."
    >
      <PageTransition>
        <PageHeader
          title="Attendance Management"
          description="Select a class and date to load students, then mark their status with one tap."
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <SurfaceCard className="p-6">
            <div className="grid gap-5">
              <div>
                <FieldLabel htmlFor="attendance-class">Class</FieldLabel>
                <SelectInput
                  id="attendance-class"
                  value={selectedClass}
                  onChange={(event) => setSelectedClass(event.target.value)}
                >
                  <option value="">Select class</option>
                  {classes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </SelectInput>
              </div>
              <div>
                <FieldLabel htmlFor="attendance-date">Date</FieldLabel>
                <TextInput
                  id="attendance-date"
                  type="date"
                  value={selectedDate}
                  onChange={(event) => setSelectedDate(event.target.value)}
                />
              </div>
            </div>
          </SurfaceCard>

          <div className="grid gap-6 md:grid-cols-3">
            <SurfaceCard className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
                <CheckCircle2 size={22} />
              </div>
              <p className="text-sm text-slate-500">Present</p>
              <p className="mt-2 text-3xl font-display font-bold text-pine">{attendanceMeta.present}</p>
            </SurfaceCard>
            <SurfaceCard className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-700">
                <Clock3 size={22} />
              </div>
              <p className="text-sm text-slate-500">Half Day</p>
              <p className="mt-2 text-3xl font-display font-bold text-pine">{attendanceMeta.halfDay}</p>
            </SurfaceCard>
            <SurfaceCard className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-600">
                <XCircle size={22} />
              </div>
              <p className="text-sm text-slate-500">Absent</p>
              <p className="mt-2 text-3xl font-display font-bold text-pine">{attendanceMeta.absent}</p>
            </SurfaceCard>
          </div>
        </div>

        <div className="mt-8">
          <TableShell>
            <TableHeader
              title="Daily Register"
              meta={
                selectedClass
                  ? `${selectedClass} · ${new Date(selectedDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}`
                  : 'Choose a class to begin'
              }
            />

            {!selectedClass ? (
              <div className="p-6">
                <EmptyState
                  icon={<CalendarCheck2 size={24} />}
                  title="Select a class to begin"
                  description="Once a class is selected, students and current attendance records for the day will appear here."
                />
              </div>
            ) : loading ? (
              <LoadingState label="Loading class attendance..." />
            ) : students.length === 0 ? (
              <div className="p-6">
                <EmptyState
                  title="No students found"
                  description="There are no active students available for the selected class on this date."
                />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-slate-50/80">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Student</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Guardian</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {students.map((student) => (
                      <tr key={student.studentId} className="hover:bg-slate-50/70">
                        <td className="px-6 py-4">
                          <p className="text-sm font-semibold text-pine">{student.name}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500">{student.guardianName}</td>
                        <td className="px-6 py-4">
                          <Badge variant={statusStyles[student.status] || 'info'}>
                            {student.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            <Button variant="subtle" className="px-4 py-2 text-xs" onClick={() => markAttendance(student.studentId, 'Present')}>
                              Present
                            </Button>
                            <Button variant="subtle" className="px-4 py-2 text-xs" onClick={() => markAttendance(student.studentId, 'Absent')}>
                              Absent
                            </Button>
                            <Button variant="subtle" className="px-4 py-2 text-xs" onClick={() => markAttendance(student.studentId, 'Half Day')}>
                              Half Day
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </TableShell>
        </div>
      </PageTransition>
    </AdminShell>
  );
}
