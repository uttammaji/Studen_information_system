import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Save, Database, Shield, RefreshCw } from 'lucide-react';
import { systemService } from '../services/systemService.js';
import Input from '../components/Input.js';
import Button from '../components/Button.js';
import Loader from '../components/Loader.js';

const Settings: React.FC = () => {
  const [settings, setSettings] = useState<any>({
    institutionName: 'Apex Institute of Science & Technology',
    academicYear: '2026-2027',
    semesterSystem: 'Semester',
    emailNotifications: true,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await systemService.getSettings();
        if (res.success && res.data) {
          setSettings(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await systemService.updateSettings(settings);
      setMessage('System configuration saved successfully.');
    } catch (err) {
      setMessage('Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleReSeed = async () => {
    if (!window.confirm('Reset database to initial demo state? Existing custom data will be replaced.')) return;
    setSeeding(true);
    try {
      const res = await systemService.seedDatabase();
      if (res.success) {
        setMessage('Database re-seeded successfully with demo data!');
      }
    } catch (err) {
      setMessage('Failed to seed database.');
    } finally {
      setSeeding(false);
    }
  };

  if (loading) return <Loader label="Loading system settings..." />;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">System Settings</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Campus global configurations, academic term definitions, and database operations.
        </p>
      </div>

      {message && (
        <div className="p-3.5 bg-blue-50 border border-blue-200 text-blue-800 rounded-xl text-xs font-semibold">
          {message}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs space-y-4">
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">
            Campus Information
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Institution Name"
              value={settings.institutionName}
              onChange={(e) => setSettings({ ...settings, institutionName: e.target.value })}
            />
            <Input
              label="Academic Year"
              value={settings.academicYear}
              onChange={(e) => setSettings({ ...settings, academicYear: e.target.value })}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" isLoading={saving} size="md">
            <Save className="w-4 h-4 mr-1.5 inline" /> Save Configuration
          </Button>
        </div>
      </form>

      {/* Database Reseeding Action */}
      <div className="bg-rose-50/50 p-5 rounded-xl border border-rose-200/80 space-y-3">
        <h4 className="text-xs font-bold text-rose-900 uppercase tracking-wider flex items-center gap-1.5">
          <Database className="w-4 h-4 text-rose-600" /> Database Seed Utility
        </h4>
        <p className="text-xs text-rose-700">
          Reset all collections and populate fresh realistic sample data for demo testing.
        </p>
        <button
          type="button"
          onClick={handleReSeed}
          disabled={seeding}
          className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-bold transition-all shadow-xs disabled:opacity-50 cursor-pointer flex items-center gap-1.5"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${seeding ? 'animate-spin' : ''}`} />
          {seeding ? 'Seeding Database...' : 'Re-seed Demo Database'}
        </button>
      </div>
    </div>
  );
};

export default Settings;
