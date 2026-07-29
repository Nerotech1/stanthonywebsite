import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type MassTime = {
  id: string;
  day_of_week: number;
  start_time: string;
  language: string;
  mass_type: string;
  notes: string | null;
  sort_order: number;
};

export type ConfessionTime = {
  id: string;
  day_of_week: number;
  start_time: string;
  end_time: string | null;
  notes: string | null;
  sort_order: number;
};

export type AdorationTime = {
  id: string;
  day_of_week: number;
  start_time: string;
  end_time: string | null;
  notes: string | null;
  sort_order: number;
};

export type HolyDay = {
  id: string;
  feast_date: string;
  name: string;
  is_obligation: boolean;
  mass_time: string | null;
  description: string | null;
};

export type Sacrament = {
  id: string;
  slug: string;
  name: string;
  short_description: string | null;
  instructions: string | null;
  requirements: string | null;
  contact_info: string | null;
  icon: string | null;
  sort_order: number;
};

export type StaffMember = {
  id: string;
  name: string;
  role: string;
  title: string | null;
  email: string | null;
  phone: string | null;
  photo_url: string | null;
  bio: string | null;
  is_clergy: boolean;
  sort_order: number;
};

export type Ministry = {
  id: string;
  category: string;
  name: string;
  description: string | null;
  audience: string | null;
  how_to_join: string | null;
  contact_name: string | null;
  contact_email: string | null;
  meeting_time: string | null;
  sort_order: number;
};

export type ParishEvent = {
  id: string;
  title: string;
  event_date: string;
  start_time: string | null;
  end_time: string | null;
  location: string | null;
  description: string | null;
  category: string;
  image_url: string | null;
};

export type Bulletin = {
  id: string;
  title: string;
  bulletin_date: string;
  file_url: string | null;
  content: string | null;
};

export type Homily = {
  id: string;
  title: string;
  homily_date: string;
  preacher: string | null;
  video_url: string | null;
  audio_url: string | null;
  description: string | null;
  scripture_reference: string | null;
};

export type ParishSettings = {
  id: string;
  parish_name: string;
  tagline: string | null;
  address: string;
  phone: string;
  email: string;
  map_lat: number;
  map_lng: number;
  mission_statement: string | null;
  about_text: string | null;
  patron_saint_name: string | null;
  patron_saint_story: string | null;
  history_text: string | null;
  response_time: string | null;
};

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
};

export type PrayerRequest = {
  id: string;
  name: string | null;
  intention: string;
  is_public: boolean;
  is_approved: boolean;
  created_at: string;
};

export type Saint = {
  id: string;
  name: string;
  feast_date: string;
  biography: string | null;
  image_url: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type SiteImage = {
  id: string;
  slot: string;
  label: string;
  image_url: string | null;
  updated_at: string;
};

export const DAYS_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
