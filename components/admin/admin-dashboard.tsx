'use client';

import { useState } from 'react';
import {
  Church,
  Users,
  Calendar,
  FileText,
  Cross,
  BookOpen,
  Settings,
  LogOut,
  Mail,
  Sparkles,
  ImageIcon,
  UserCheck,
} from 'lucide-react';
import { MassTimesManager } from './managers/mass-times-manager';
import { EventsManager } from './managers/events-manager';
import { BulletinsManager } from './managers/bulletins-manager';
import { StaffManager } from './managers/staff-manager';
import { MinistriesManager } from './managers/ministries-manager';
import { HomiliesManager } from './managers/homilies-manager';
import { SacramentsManager } from './managers/sacraments-manager';
import { SettingsManager } from './managers/settings-manager';
import { MessagesManager } from './managers/messages-manager';
import { SaintsManager } from './managers/saints-manager';
import { ImagesManager } from './managers/images-manager';
import { AdminRequestsManager } from './managers/admin-requests-manager';

const TABS = [
  { id: 'settings', label: 'Parish Settings', icon: <Settings className="h-4 w-4" /> },
  { id: 'mass-times', label: 'Mass Times', icon: <Church className="h-4 w-4" /> },
  { id: 'events', label: 'Events', icon: <Calendar className="h-4 w-4" /> },
  { id: 'bulletins', label: 'Bulletins', icon: <FileText className="h-4 w-4" /> },
  { id: 'staff', label: 'Staff', icon: <Users className="h-4 w-4" /> },
  { id: 'ministries', label: 'Ministries', icon: <Users className="h-4 w-4" /> },
  { id: 'sacraments', label: 'Sacraments', icon: <Cross className="h-4 w-4" /> },
  { id: 'homilies', label: 'Homilies', icon: <BookOpen className="h-4 w-4" /> },
  { id: 'saints', label: 'Saints', icon: <Sparkles className="h-4 w-4" /> },
  { id: 'images', label: 'Images', icon: <ImageIcon className="h-4 w-4" /> },
  { id: 'access', label: 'Access Requests', icon: <UserCheck className="h-4 w-4" /> },
  { id: 'messages', label: 'Messages', icon: <Mail className="h-4 w-4" /> },
];

export function AdminDashboard({ onSignOut }: { onSignOut: () => Promise<void> }) {
  const [activeTab, setActiveTab] = useState('settings');

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Admin header */}
      <div className="border-b border-border bg-card">
        <div className="container-parish flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Church className="h-6 w-6 text-burgundy" />
            <div>
              <h1 className="font-serif text-lg font-bold text-burgundy">Parish CMS</h1>
              <p className="font-sans text-xs text-stone">Content Management System</p>
            </div>
          </div>
          <button
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 font-sans text-xs font-medium text-foreground/70 transition-colors hover:bg-muted"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      <div className="container-parish py-6">
        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-6 lg:self-start">
            <nav className="space-y-1">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 font-sans text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-burgundy text-cream'
                      : 'text-foreground/70 hover:bg-muted'
                  }`}
                >
                  <span className={activeTab === tab.id ? 'text-gold' : 'text-burgundy'}>
                    {tab.icon}
                  </span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div className="min-w-0">
            {activeTab === 'settings' && <SettingsManager />}
            {activeTab === 'mass-times' && <MassTimesManager />}
            {activeTab === 'events' && <EventsManager />}
            {activeTab === 'bulletins' && <BulletinsManager />}
            {activeTab === 'staff' && <StaffManager />}
            {activeTab === 'ministries' && <MinistriesManager />}
            {activeTab === 'sacraments' && <SacramentsManager />}
            {activeTab === 'homilies' && <HomiliesManager />}
            {activeTab === 'saints' && <SaintsManager />}
            {activeTab === 'images' && <ImagesManager />}
            {activeTab === 'access' && <AdminRequestsManager />}
            {activeTab === 'messages' && <MessagesManager />}
          </div>
        </div>
      </div>
    </div>
  );
}
