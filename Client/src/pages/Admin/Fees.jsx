import { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { CreditCard } from 'lucide-react';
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
import StatCard from '../../components/ui/StatCard';
import { TableHeader, TableShell } from '../../components/ui/TableShell';

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const statusVariant = {
  Paid: 'success',
  Pending: 'danger',
  Partial: 'warning',
};

export default function Fees() {
  const { user, logout } = useAuth();
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState({
    totalFees: 0,
    totalPaid: 0,
    totalPending: 0,
    pendingCount: 0,
  });
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    student: '',
    studentName: '',
    class: '',
    month: '',
    year: new Date().getFullYear(),
    amount: '',
    status: 'Pending',
    paidAmount: 0,
    paymentMethod: 'Cash',
    remarks: '',
  });
  const [filters, setFilters] = useState({ class: '', month: '', year: '', status: '' });

  const filterCount = useMemo(
    () => Object.values(filters).filter(Boolean).length,
    [filters]
  );

  const fetchFees = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.class) params.append('class', filters.class);
      if (filters.month) params.append('month', filters.month);
      if (filters.year) params.append('year', filters.year);
      if (filters.status) params.append('status', filters.status);

      const res = await axios.get(`/api/fees?${params.toString()}`);
      setFees(res.data);
    } catch (error) {
      console.error('Error fetching fees:', error);
      toast.error('Unable to load fee records.');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const fetchStudents = useCallback(async () => {
    try {
      const res = await axios.get('/api/students');
      setStudents(res.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  }, []);

  const fetchSummary = useCallback(async () => {
    try {
      const res = await axios.get('/api/fees/summary');
      setSummary(res.data);
    } catch (error) {
      console.error('Error fetching summary:', error);
    }
  }, []);

  useEffect(() => {
    fetchStudents();
    fetchSummary();
  }, [fetchStudents, fetchSummary]);

  useEffect(() => {
    fetchFees();
  }, [fetchFees]);

  const handleStudentChange = (studentId) => {
    const student = students.find((item) => item._id === studentId);
    if (!student) return;
    setFormData((current) => ({
      ...current,
      student: studentId,
      studentName: student.name,
      class: student.class,
    }));
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      student: '',
      studentName: '',
      class: '',
      month: '',
      year: new Date().getFullYear(),
      amount: '',
      status: 'Pending',
      paidAmount: 0,
      paymentMethod: 'Cash',
      remarks: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (editingId) {
        await axios.put(`/api/fees/${editingId}`, formData);
        toast.success('Fee record updated.');
      } else {
        await axios.post('/api/fees', formData);
        toast.success('Fee record created.');
      }
      resetForm();
      fetchFees();
      fetchSummary();
    } catch (error) {
      toast.error(error.response?.data?.error || error.message);
    }
  };

  const handlePayment = async (feeId, paidAmount) => {
    if (!window.confirm(`Mark this fee as paid? Amount: Rs ${paidAmount}`)) return;
    try {
      await axios.put(`/api/fees/${feeId}`, {
        paidAmount,
        paymentMethod: 'Cash',
      });
      toast.success('Payment recorded.');
      fetchFees();
      fetchSummary();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Unable to record payment.');
    }
  };

  const deleteFee = async (id) => {
    if (!window.confirm('Delete this fee record?')) return;
    try {
      await axios.delete(`/api/fees/${id}`);
      toast.success('Fee record deleted.');
      fetchFees();
      fetchSummary();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Unable to delete fee record.');
    }
  };

  return (
    <AdminShell
      user={user}
      logout={logout}
      navItems={adminNavItems}
      title="Fee Management"
      subtitle="Monitor collections, create monthly fee records, and act on pending payments quickly."
    >
      <PageTransition>
        <PageHeader
          title="Fee Management"
          description="Track every fee record with clearer summaries, filters, and payment actions."
          action={
            <Button variant="accent" onClick={() => { if (showForm) resetForm(); else setShowForm(true); }}>
              {showForm ? 'Close Form' : 'Add Fee Record'}
            </Button>
          }
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total Fees" value={summary.totalFees} formatter={(value) => `Rs ${value.toLocaleString()}`} note="All recorded fee entries" icon={CreditCard} accent="from-pine to-pine2" />
          <StatCard title="Collected" value={summary.totalPaid} formatter={(value) => `Rs ${value.toLocaleString()}`} note="Paid and received" icon={CreditCard} accent="from-emerald-500 to-emerald-600" />
          <StatCard title="Pending" value={summary.totalPending} formatter={(value) => `Rs ${value.toLocaleString()}`} note="Outstanding amount" icon={CreditCard} accent="from-rose-500 to-red-500" />
          <StatCard title="Open Records" value={summary.pendingCount} note="Pending fee entries" icon={CreditCard} accent="from-saffron to-safel" />
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <SurfaceCard className="p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <FieldLabel htmlFor="filter-class">Class</FieldLabel>
                <TextInput id="filter-class" name="class" placeholder="Class V" value={filters.class} onChange={handleFilterChange} />
              </div>
              <div>
                <FieldLabel htmlFor="filter-month">Month</FieldLabel>
                <SelectInput id="filter-month" name="month" value={filters.month} onChange={handleFilterChange}>
                  <option value="">All months</option>
                  {months.map((month) => (
                    <option key={month} value={month}>{month}</option>
                  ))}
                </SelectInput>
              </div>
              <div>
                <FieldLabel htmlFor="filter-year">Year</FieldLabel>
                <TextInput id="filter-year" type="number" name="year" value={filters.year} onChange={handleFilterChange} />
              </div>
              <div>
                <FieldLabel htmlFor="filter-status">Status</FieldLabel>
                <SelectInput id="filter-status" name="status" value={filters.status} onChange={handleFilterChange}>
                  <option value="">All status</option>
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                  <option value="Partial">Partial</option>
                </SelectInput>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              {filterCount > 0 ? `${filterCount} active filters applied.` : 'Use filters to narrow down records.'}
            </p>
          </SurfaceCard>

          {showForm ? (
            <SurfaceCard className="p-6">
              <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="fee-student">Student</FieldLabel>
                  <SelectInput id="fee-student" name="student" value={formData.student} onChange={(event) => handleStudentChange(event.target.value)} required>
                    <option value="">Select student</option>
                    {students.map((student) => (
                      <option key={student._id} value={student._id}>
                        {student.name} - {student.class}
                      </option>
                    ))}
                  </SelectInput>
                </div>
                <div>
                  <FieldLabel htmlFor="fee-class">Class</FieldLabel>
                  <TextInput id="fee-class" name="class" value={formData.class} readOnly />
                </div>
                <div>
                  <FieldLabel htmlFor="fee-month">Month</FieldLabel>
                  <SelectInput id="fee-month" name="month" value={formData.month} onChange={handleChange} required>
                    <option value="">Select month</option>
                    {months.map((month) => (
                      <option key={month} value={month}>{month}</option>
                    ))}
                  </SelectInput>
                </div>
                <div>
                  <FieldLabel htmlFor="fee-year">Year</FieldLabel>
                  <TextInput id="fee-year" type="number" name="year" value={formData.year} onChange={handleChange} required />
                </div>
                <div>
                  <FieldLabel htmlFor="fee-amount">Amount</FieldLabel>
                  <TextInput id="fee-amount" type="number" name="amount" value={formData.amount} onChange={handleChange} required />
                </div>
                <div>
                  <FieldLabel htmlFor="fee-status">Status</FieldLabel>
                  <SelectInput id="fee-status" name="status" value={formData.status} onChange={handleChange}>
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                    <option value="Partial">Partial</option>
                  </SelectInput>
                </div>
                <div>
                  <FieldLabel htmlFor="fee-method">Payment Method</FieldLabel>
                  <SelectInput id="fee-method" name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
                    <option value="Cash">Cash</option>
                    <option value="Online">Online</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Other">Other</option>
                  </SelectInput>
                </div>
                <div>
                  <FieldLabel htmlFor="fee-remarks">Remarks</FieldLabel>
                  <TextInput id="fee-remarks" name="remarks" value={formData.remarks} onChange={handleChange} />
                </div>
                <div className="md:col-span-2 flex flex-wrap gap-3">
                  <Button type="submit" variant="accent">
                    {editingId ? 'Update Record' : 'Save Record'}
                  </Button>
                  <Button type="button" variant="ghost" onClick={resetForm}>
                    Cancel
                  </Button>
                </div>
              </form>
            </SurfaceCard>
          ) : null}
        </div>

        <div className="mt-8">
          <TableShell>
            <TableHeader
              title="Fee Records"
              meta={`${fees.length} records available`}
            />
            {loading ? (
              <LoadingState label="Loading fee records..." />
            ) : fees.length === 0 ? (
              <div className="p-6">
                <EmptyState
                  icon={<CreditCard size={24} />}
                  title="No fee records yet"
                  description="Add the first fee record to begin tracking monthly collections and pending amounts."
                  actionLabel="Add fee record"
                  onAction={() => setShowForm(true)}
                />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-slate-50/80">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Student</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Cycle</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Amount</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {fees.map((fee) => (
                      <tr key={fee._id} className="hover:bg-slate-50/70">
                        <td className="px-6 py-4">
                          <p className="text-sm font-semibold text-pine">{fee.studentName}</p>
                          <p className="mt-1 text-sm text-slate-500">{fee.class}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500">{fee.month} {fee.year}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-pine">
                          Rs {fee.amount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={statusVariant[fee.status] || 'info'}>
                            {fee.status}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            {fee.status !== 'Paid' ? (
                              <Button variant="subtle" className="px-4 py-2 text-xs" onClick={() => handlePayment(fee._id, fee.amount)}>
                                Mark Paid
                              </Button>
                            ) : null}
                            <Button variant="danger" className="px-4 py-2 text-xs" onClick={() => deleteFee(fee._id)}>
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
