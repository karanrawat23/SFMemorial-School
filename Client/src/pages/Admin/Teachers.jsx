import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { GraduationCap } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { adminNavItems } from '../../lib/navigation';
import AdminShell from '../../components/layout/AdminShell';
import PageTransition from '../../components/motion/PageTransition';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import {
  FieldLabel,
  SelectInput,
  TextInput,
} from '../../components/ui/FormField';
import LoadingState from '../../components/ui/LoadingState';
import PageHeader from '../../components/ui/PageHeader';
import SurfaceCard from '../../components/ui/SurfaceCard';
import Badge from '../../components/ui/Badge';
import { TableHeader, TableShell } from '../../components/ui/TableShell';

export default function Teachers() {
  const { user, logout } = useAuth();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    qualification: '',
    subjects: [],
    joiningDate: '',
    salary: '',
    address: '',
    status: 'Active',
  });
  const [subjectInput, setSubjectInput] = useState('');

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      const res = await axios.get('/api/teachers');
      setTeachers(res.data);
    } catch (error) {
      console.error('Error fetching teachers:', error);
      toast.error('Unable to load teachers.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubjectAdd = () => {
    const trimmed = subjectInput.trim();
    if (!trimmed || formData.subjects.includes(trimmed)) return;
    setFormData((current) => ({
      ...current,
      subjects: [...current.subjects, trimmed],
    }));
    setSubjectInput('');
  };

  const handleSubjectRemove = (subject) => {
    setFormData((current) => ({
      ...current,
      subjects: current.subjects.filter((item) => item !== subject),
    }));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      qualification: '',
      subjects: [],
      joiningDate: '',
      salary: '',
      address: '',
      status: 'Active',
    });
    setSubjectInput('');
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (editingId) {
        await axios.put(`/api/teachers/${editingId}`, formData);
        toast.success('Teacher updated successfully.');
      } else {
        await axios.post('/api/teachers', formData);
        toast.success('Teacher added successfully.');
      }
      resetForm();
      fetchTeachers();
    } catch (error) {
      toast.error(error.response?.data?.error || error.message);
    }
  };

  const handleEdit = (teacher) => {
    setFormData({
      name: teacher.name,
      email: teacher.email,
      phone: teacher.phone,
      qualification: teacher.qualification || '',
      subjects: teacher.subjects || [],
      joiningDate: teacher.joiningDate ? teacher.joiningDate.split('T')[0] : '',
      salary: teacher.salary || '',
      address: teacher.address || '',
      status: teacher.status || 'Active',
    });
    setEditingId(teacher._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteTeacher = async (id) => {
    if (!window.confirm('Delete this teacher record?')) return;
    try {
      await axios.delete(`/api/teachers/${id}`);
      toast.success('Teacher deleted.');
      fetchTeachers();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Unable to delete teacher.');
    }
  };

  return (
    <AdminShell
      user={user}
      logout={logout}
      navItems={adminNavItems}
      title="Teacher Management"
      subtitle="Maintain faculty records, teaching subjects, and staffing details with a cleaner workflow."
    >
      <PageTransition>
        <PageHeader
          title="Teacher Management"
          description="Add, update, and organize teacher profiles without leaving the admin workspace."
          action={
            <Button variant="accent" onClick={() => { if (showForm) resetForm(); else setShowForm(true); }}>
              {showForm ? 'Close Form' : 'Add Teacher'}
            </Button>
          }
        />

        {showForm ? (
          <SurfaceCard className="mt-8 p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="teacher-name">Full Name</FieldLabel>
                  <TextInput id="teacher-name" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div>
                  <FieldLabel htmlFor="teacher-email">Email</FieldLabel>
                  <TextInput id="teacher-email" type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div>
                  <FieldLabel htmlFor="teacher-phone">Phone</FieldLabel>
                  <TextInput id="teacher-phone" name="phone" value={formData.phone} onChange={handleChange} required />
                </div>
                <div>
                  <FieldLabel htmlFor="teacher-qualification">Qualification</FieldLabel>
                  <TextInput id="teacher-qualification" name="qualification" value={formData.qualification} onChange={handleChange} />
                </div>
                <div>
                  <FieldLabel htmlFor="teacher-joiningDate">Joining Date</FieldLabel>
                  <TextInput id="teacher-joiningDate" type="date" name="joiningDate" value={formData.joiningDate} onChange={handleChange} />
                </div>
                <div>
                  <FieldLabel htmlFor="teacher-salary">Monthly Salary</FieldLabel>
                  <TextInput id="teacher-salary" type="number" name="salary" value={formData.salary} onChange={handleChange} />
                </div>
                <div className="md:col-span-2">
                  <FieldLabel htmlFor="teacher-address">Address</FieldLabel>
                  <TextInput id="teacher-address" name="address" value={formData.address} onChange={handleChange} />
                </div>
                <div>
                  <FieldLabel htmlFor="teacher-status">Status</FieldLabel>
                  <SelectInput id="teacher-status" name="status" value={formData.status} onChange={handleChange}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </SelectInput>
                </div>
                <div>
                  <FieldLabel htmlFor="teacher-subject">Subjects</FieldLabel>
                  <div className="flex gap-3">
                    <TextInput
                      id="teacher-subject"
                      value={subjectInput}
                      onChange={(event) => setSubjectInput(event.target.value)}
                      placeholder="Add subject"
                    />
                    <Button type="button" variant="ghost" onClick={handleSubjectAdd}>
                      Add
                    </Button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {formData.subjects.map((subject) => (
                      <Badge key={subject} variant="info" className="pr-2">
                        {subject}
                        <button
                          type="button"
                          onClick={() => handleSubjectRemove(subject)}
                          className="ml-2 rounded-full bg-white/70 px-1.5 py-0.5 text-[10px] text-red-500"
                          aria-label={`Remove ${subject}`}
                        >
                          x
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button type="submit" variant="accent">
                  {editingId ? 'Update Teacher' : 'Save Teacher'}
                </Button>
                <Button type="button" variant="ghost" onClick={resetForm}>
                  Cancel
                </Button>
              </div>
            </form>
          </SurfaceCard>
        ) : null}

        <div className="mt-8">
          <TableShell>
            <TableHeader
              title="Faculty Directory"
              meta={`${teachers.length} teacher records`}
            />

            {loading ? (
              <LoadingState label="Loading teacher directory..." />
            ) : teachers.length === 0 ? (
              <div className="p-6">
                <EmptyState
                  icon={<GraduationCap size={24} />}
                  title="No teachers added yet"
                  description="Create the first teacher profile to start managing faculty records here."
                  actionLabel="Add teacher"
                  onAction={() => setShowForm(true)}
                />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-slate-50/80">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Teacher</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Subjects</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Qualification</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {teachers.map((teacher) => (
                      <tr key={teacher._id} className="hover:bg-slate-50/70">
                        <td className="px-6 py-4">
                          <p className="text-sm font-semibold text-pine">{teacher.name}</p>
                          <p className="mt-1 text-sm text-slate-500">{teacher.email}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500">
                          {teacher.subjects?.length ? teacher.subjects.join(', ') : '-'}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500">
                          {teacher.qualification || '-'}
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={teacher.status === 'Active' ? 'success' : 'danger'}>
                            {teacher.status || 'Active'}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            <Button variant="ghost" className="px-4 py-2 text-xs" onClick={() => handleEdit(teacher)}>
                              Edit
                            </Button>
                            <Button variant="danger" className="px-4 py-2 text-xs" onClick={() => deleteTeacher(teacher._id)}>
                              Delete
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
