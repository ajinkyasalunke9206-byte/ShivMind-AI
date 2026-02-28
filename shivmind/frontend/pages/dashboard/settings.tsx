// pages/dashboard/settings.tsx
import { useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Save, Loader2, User, Lock, Bell, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';
import { userService } from '../../services/user.service';
import { getInitials } from '../../utils/helpers';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  bio: z.string().max(500).optional(),
  company: z.string().max(100).optional(),
  jobTitle: z.string().max(100).optional(),
  phone: z.string().max(20).optional(),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password required'),
  newPassword: z.string()
    .min(8, 'At least 8 characters')
    .regex(/[A-Z]/, 'One uppercase letter')
    .regex(/[0-9]/, 'One number')
    .regex(/[^A-Za-z0-9]/, 'One special character'),
  confirmPassword: z.string(),
}).refine((d) => d.newPassword === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type ProfileForm = z.infer<typeof profileSchema>;
type PasswordForm = z.infer<typeof passwordSchema>;

export default function SettingsPage() {
  const { user, updateUser } = useAuth();
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'password' | 'notifications'>('profile');

  const profileForm = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      bio: user?.bio || '',
      company: user?.company || '',
      jobTitle: user?.jobTitle || '',
      phone: user?.phone || '',
    },
  });

  const passwordForm = useForm<PasswordForm>({ resolver: zodResolver(passwordSchema) });

  const handleProfileSave = async (data: ProfileForm) => {
    setProfileLoading(true);
    try {
      const updated = await userService.updateProfile(data);
      updateUser(updated);
      toast.success('Profile updated successfully!');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordChange = async (data: PasswordForm) => {
    setPasswordLoading(true);
    try {
      await userService.changePassword(data.currentPassword, data.newPassword);
      toast.success('Password changed! Please sign in again.');
      passwordForm.reset();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    } finally {
      setPasswordLoading(false);
    }
  };

  const tabs = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'password', label: 'Password', icon: Lock },
    { key: 'notifications', label: 'Notifications', icon: Bell },
  ] as const;

  return (
    <>
      <Head><title>Settings — ShivMind AI</title></Head>
      <DashboardLayout title="Settings" subtitle="Manage your account preferences">
        <div className="max-w-2xl">
          {/* Tab navigation */}
          <div className="flex gap-1 bg-slate-100 p-1 rounded-xl mb-8 w-fit">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.key
                      ? 'bg-white text-indigo-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Avatar */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 mb-5">
                <h3 className="font-display font-semibold text-slate-800 mb-5">Profile Picture</h3>
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
                    {user ? getInitials(user.name) : '?'}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">{user?.name}</p>
                    <p className="text-xs text-slate-400">{user?.email}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        user?.role === 'ADMIN' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {user?.role}
                      </span>
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                        {user?.plan}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile form */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100">
                <h3 className="font-display font-semibold text-slate-800 mb-5">Personal Information</h3>
                <form onSubmit={profileForm.handleSubmit(handleProfileSave)} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                      <input
                        {...profileForm.register('name')}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                      />
                      {profileForm.formState.errors.name && (
                        <p className="text-red-500 text-xs mt-1">{profileForm.formState.errors.name.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Job Title</label>
                      <input
                        {...profileForm.register('jobTitle')}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                        placeholder="e.g. Product Manager"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Company</label>
                      <input
                        {...profileForm.register('company')}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                        placeholder="Acme Corp"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone</label>
                      <input
                        {...profileForm.register('phone')}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Bio</label>
                    <textarea
                      {...profileForm.register('bio')}
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-800 text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all resize-none"
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={profileLoading}
                    className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold py-2.5 px-6 rounded-xl hover:shadow-lg hover:shadow-indigo-200 transition-all disabled:opacity-60 text-sm"
                  >
                    {profileLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : <><Save className="w-4 h-4" /> Save Changes</>}
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* Password Tab */}
          {activeTab === 'password' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="bg-white rounded-2xl p-6 border border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-slate-800">Change Password</h3>
                    <p className="text-xs text-slate-400">Use a strong, unique password</p>
                  </div>
                </div>
                <form onSubmit={passwordForm.handleSubmit(handlePasswordChange)} className="space-y-5">
                  {[
                    { name: 'currentPassword' as const, label: 'Current Password', placeholder: 'Enter current password' },
                    { name: 'newPassword' as const, label: 'New Password', placeholder: 'Enter new password' },
                    { name: 'confirmPassword' as const, label: 'Confirm New Password', placeholder: 'Repeat new password' },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">{field.label}</label>
                      <input
                        type="password"
                        {...passwordForm.register(field.name)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-slate-800 text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all ${
                          passwordForm.formState.errors[field.name] ? 'border-red-300' : 'border-slate-200'
                        }`}
                        placeholder={field.placeholder}
                      />
                      {passwordForm.formState.errors[field.name] && (
                        <p className="text-red-500 text-xs mt-1">{passwordForm.formState.errors[field.name]?.message}</p>
                      )}
                    </div>
                  ))}
                  <button
                    type="submit"
                    disabled={passwordLoading}
                    className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold py-2.5 px-6 rounded-xl hover:shadow-lg transition-all disabled:opacity-60 text-sm"
                  >
                    {passwordLoading ? <><Loader2 className="w-4 h-4 animate-spin" /> Updating...</> : 'Update Password'}
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="bg-white rounded-2xl p-6 border border-slate-100">
                <h3 className="font-display font-semibold text-slate-800 mb-5">Notification Preferences</h3>
                <div className="space-y-4">
                  {[
                    { label: 'Email notifications', description: 'Receive updates via email', defaultOn: true },
                    { label: 'API usage alerts', description: 'Alert when approaching limits', defaultOn: true },
                    { label: 'Weekly reports', description: 'Weekly analytics digest', defaultOn: false },
                    { label: 'Security alerts', description: 'Login from new devices', defaultOn: true },
                    { label: 'Product updates', description: 'New features and improvements', defaultOn: false },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-slate-700">{item.label}</p>
                        <p className="text-xs text-slate-400">{item.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={item.defaultOn} className="sr-only peer" />
                        <div className="w-10 h-5 bg-slate-200 rounded-full peer peer-checked:bg-indigo-500 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
                      </label>
                    </div>
                  ))}
                </div>
                <button className="mt-6 flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold py-2.5 px-6 rounded-xl hover:shadow-lg transition-all text-sm">
                  <Save className="w-4 h-4" />
                  Save Preferences
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </DashboardLayout>
    </>
  );
}
