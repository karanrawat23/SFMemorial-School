import { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Megaphone } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { adminNavItems } from '../../lib/navigation';
import AdminShell from '../../components/layout/AdminShell';
import PageTransition from '../../components/motion/PageTransition';
import { Reveal } from '../../components/motion/Reveal';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import { FieldLabel, SelectInput, TextAreaInput, TextInput } from '../../components/ui/FormField';
import LoadingState from '../../components/ui/LoadingState';
import PageHeader from '../../components/ui/PageHeader';
import SurfaceCard from '../../components/ui/SurfaceCard';
import Badge from '../../components/ui/Badge';

export default function NoticeBoard() {
  const { user, logout } = useAuth();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    targetAudience: 'all',
    isPinned: false,
    isActive: true,
  });

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const res = await axios.get('/api/notices/all');
      setNotices(res.data);
    } catch (error) {
      console.error('Error fetching notices:', error);
      toast.error('Unable to load notices.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const res = await axios.post('/api/notices', formData);
      setNotices((current) => [res.data.notice, ...current]);
      setFormData({
        title: '',
        content: '',
        targetAudience: 'all',
        isPinned: false,
        isActive: true,
      });
      toast.success('Notice published successfully.');
    } catch (error) {
      console.error('Error publishing notice:', error);
      toast.error(error.response?.data?.error || 'Unable to publish notice.');
    }
  };

  const deleteNotice = async (id) => {
    if (!window.confirm('Delete this notice?')) return;
    try {
      await axios.delete(`/api/notices/${id}`);
      setNotices((current) => current.filter((notice) => notice._id !== id));
      toast.success('Notice deleted.');
    } catch (error) {
      console.error('Error deleting notice:', error);
      toast.error(error.response?.data?.error || 'Unable to delete notice.');
    }
  };

  const togglePin = async (id) => {
    try {
      await axios.patch(`/api/notices/${id}/toggle-pin`);
      fetchNotices();
    } catch (error) {
      console.error('Error updating notice pin status:', error);
      toast.error(error.response?.data?.error || 'Unable to update pin status.');
    }
  };

  return (
    <AdminShell
      user={user}
      logout={logout}
      navItems={adminNavItems}
      title="Notice Board"
      subtitle="Publish polished school updates for students, parents, teachers, or specific groups."
    >
      <PageTransition>
        <PageHeader
          title="Notice Board"
          description="Create school-wide announcements, pin important updates, and keep communication visible across the platform."
        />

        <div className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <SurfaceCard className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <FieldLabel htmlFor="notice-title">Title</FieldLabel>
                <TextInput
                  id="notice-title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Annual Sports Day, Parent Meeting, Exam Schedule..."
                  required
                />
              </div>
              <div>
                <FieldLabel htmlFor="notice-content">Notice Content</FieldLabel>
                <TextAreaInput
                  id="notice-content"
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Write the complete notice here..."
                  required
                />
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="notice-audience">Target Audience</FieldLabel>
                  <SelectInput
                    id="notice-audience"
                    name="targetAudience"
                    value={formData.targetAudience}
                    onChange={handleChange}
                  >
                    <option value="all">Everyone</option>
                    <option value="parents">Parents</option>
                    <option value="students">Students</option>
                    <option value="teachers">Teachers</option>
                    <option value="class1">Class I</option>
                    <option value="class2">Class II</option>
                    <option value="class3">Class III</option>
                    <option value="class4">Class IV</option>
                    <option value="class5">Class V</option>
                    <option value="class6">Class VI</option>
                  </SelectInput>
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
                    <input
                      type="checkbox"
                      name="isPinned"
                      checked={formData.isPinned}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-slate-300 text-saffron focus:ring-saffron"
                    />
                    Pin this notice to the top
                  </label>
                </div>
              </div>
              <Button type="submit" variant="accent">
                Publish Notice
              </Button>
            </form>
          </SurfaceCard>

          <div className="grid gap-4">
            {loading ? (
              <SurfaceCard className="p-6">
                <LoadingState label="Loading notices..." />
              </SurfaceCard>
            ) : notices.length === 0 ? (
              <SurfaceCard className="p-6">
                <EmptyState
                  icon={<Megaphone size={24} />}
                  title="No notices published yet"
                  description="Your latest announcements will appear here once you publish them."
                />
              </SurfaceCard>
            ) : (
              notices.map((notice, index) => (
                <Reveal key={notice._id} delay={index * 0.03}>
                  <SurfaceCard className="p-6">
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-2xl font-display font-bold text-pine">{notice.title}</h3>
                          {notice.isPinned ? <Badge variant="accent">Pinned</Badge> : null}
                          <Badge variant="info">
                            {notice.targetAudience === 'all' ? 'Everyone' : notice.targetAudience}
                          </Badge>
                        </div>
                        <p className="text-sm leading-7 text-slate-600">{notice.content}</p>
                        <p className="text-xs text-slate-400">
                          {new Date(notice.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <Button variant="ghost" className="px-4 py-2 text-xs" onClick={() => togglePin(notice._id)}>
                          {notice.isPinned ? 'Unpin' : 'Pin'}
                        </Button>
                        <Button variant="danger" className="px-4 py-2 text-xs" onClick={() => deleteNotice(notice._id)}>
                          Delete
                        </Button>
                      </div>
                    </div>
                  </SurfaceCard>
                </Reveal>
              ))
            )}
          </div>
        </div>
      </PageTransition>
    </AdminShell>
  );
}
