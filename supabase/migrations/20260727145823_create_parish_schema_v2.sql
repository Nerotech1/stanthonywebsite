/*
# St. Barnabas Parish Website Schema (re-apply)

Full schema for a Catholic parish website with a lightweight CMS. Public visitors (anon) can READ all content and submit contact messages + prayer requests. Authenticated administrators can manage all content.

## Tables
1. parish_settings — singleton with parish info, mission, about, patron saint, history.
2. mass_times — recurring weekly Mass schedule.
3. confession_times — recurring weekly Confession schedule.
4. adoration_times — recurring weekly Adoration schedule.
5. holy_days — Holy Days of Obligation + special liturgical dates.
6. sacraments — Sacramental info pages with instructions.
7. staff — Clergy & staff directory.
8. ministries — Ministries & groups.
9. events — Parish events.
10. bulletins — Weekly bulletins.
11. homilies — Homily archive.
12. contact_submissions — Messages from the contact form.
13. prayer_requests — Prayer intentions submitted by visitors.

## Security
- RLS enabled on every table.
- Public (anon, authenticated) can READ all published content.
- Public can INSERT contact_submissions and prayer_requests.
- Only authenticated admins can INSERT/UPDATE/DELETE content tables.
*/

-- parish_settings (singleton)
CREATE TABLE IF NOT EXISTS parish_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parish_name text NOT NULL DEFAULT 'St. Barnabas Catholic Church',
  tagline text,
  address text NOT NULL DEFAULT '123 Faith Avenue, Springfield, IL 62704',
  phone text NOT NULL DEFAULT '(217) 555-0142',
  email text NOT NULL DEFAULT 'office@stbarnabasparish.org',
  map_lat double precision DEFAULT 39.7817,
  map_lng double precision DEFAULT -89.6501,
  mission_statement text,
  about_text text,
  patron_saint_name text,
  patron_saint_story text,
  history_text text,
  response_time text DEFAULT 'We respond to messages within 2 business days.',
  updated_at timestamptz DEFAULT now()
);
ALTER TABLE parish_settings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_settings" ON parish_settings;
CREATE POLICY "public_read_settings" ON parish_settings FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "admin_update_settings" ON parish_settings;
CREATE POLICY "admin_update_settings" ON parish_settings FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_insert_settings" ON parish_settings;
CREATE POLICY "admin_insert_settings" ON parish_settings FOR INSERT TO authenticated WITH CHECK (true);

-- mass_times
CREATE TABLE IF NOT EXISTS mass_times (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week smallint NOT NULL,
  start_time text NOT NULL,
  language text DEFAULT 'English',
  mass_type text DEFAULT 'Sunday Mass',
  notes text,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE mass_times ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_mass_times" ON mass_times;
CREATE POLICY "public_read_mass_times" ON mass_times FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "admin_insert_mass_times" ON mass_times;
CREATE POLICY "admin_insert_mass_times" ON mass_times FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_update_mass_times" ON mass_times;
CREATE POLICY "admin_update_mass_times" ON mass_times FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_mass_times" ON mass_times;
CREATE POLICY "admin_delete_mass_times" ON mass_times FOR DELETE TO authenticated USING (true);

-- confession_times
CREATE TABLE IF NOT EXISTS confession_times (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week smallint NOT NULL,
  start_time text NOT NULL,
  end_time text,
  notes text,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE confession_times ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_confession_times" ON confession_times;
CREATE POLICY "public_read_confession_times" ON confession_times FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "admin_insert_confession_times" ON confession_times;
CREATE POLICY "admin_insert_confession_times" ON confession_times FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_update_confession_times" ON confession_times;
CREATE POLICY "admin_update_confession_times" ON confession_times FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_confession_times" ON confession_times;
CREATE POLICY "admin_delete_confession_times" ON confession_times FOR DELETE TO authenticated USING (true);

-- adoration_times
CREATE TABLE IF NOT EXISTS adoration_times (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week smallint NOT NULL,
  start_time text NOT NULL,
  end_time text,
  notes text,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE adoration_times ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_adoration_times" ON adoration_times;
CREATE POLICY "public_read_adoration_times" ON adoration_times FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "admin_insert_adoration_times" ON adoration_times;
CREATE POLICY "admin_insert_adoration_times" ON adoration_times FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_update_adoration_times" ON adoration_times;
CREATE POLICY "admin_update_adoration_times" ON adoration_times FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_adoration_times" ON adoration_times;
CREATE POLICY "admin_delete_adoration_times" ON adoration_times FOR DELETE TO authenticated USING (true);

-- holy_days
CREATE TABLE IF NOT EXISTS holy_days (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  feast_date date NOT NULL,
  name text NOT NULL,
  is_obligation boolean DEFAULT false,
  mass_time text,
  description text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE holy_days ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_holy_days" ON holy_days;
CREATE POLICY "public_read_holy_days" ON holy_days FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "admin_insert_holy_days" ON holy_days;
CREATE POLICY "admin_insert_holy_days" ON holy_days FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_update_holy_days" ON holy_days;
CREATE POLICY "admin_update_holy_days" ON holy_days FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_holy_days" ON holy_days;
CREATE POLICY "admin_delete_holy_days" ON holy_days FOR DELETE TO authenticated USING (true);

-- sacraments
CREATE TABLE IF NOT EXISTS sacraments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  short_description text,
  instructions text,
  requirements text,
  contact_info text,
  icon text,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE sacraments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_sacraments" ON sacraments;
CREATE POLICY "public_read_sacraments" ON sacraments FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "admin_insert_sacraments" ON sacraments;
CREATE POLICY "admin_insert_sacraments" ON sacraments FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_update_sacraments" ON sacraments;
CREATE POLICY "admin_update_sacraments" ON sacraments FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_sacraments" ON sacraments;
CREATE POLICY "admin_delete_sacraments" ON sacraments FOR DELETE TO authenticated USING (true);

-- staff
CREATE TABLE IF NOT EXISTS staff (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  title text,
  email text,
  phone text,
  photo_url text,
  bio text,
  is_clergy boolean DEFAULT false,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_staff" ON staff;
CREATE POLICY "public_read_staff" ON staff FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "admin_insert_staff" ON staff;
CREATE POLICY "admin_insert_staff" ON staff FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_update_staff" ON staff;
CREATE POLICY "admin_update_staff" ON staff FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_staff" ON staff;
CREATE POLICY "admin_delete_staff" ON staff FOR DELETE TO authenticated USING (true);

-- ministries
CREATE TABLE IF NOT EXISTS ministries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL,
  name text NOT NULL,
  description text,
  audience text,
  how_to_join text,
  contact_name text,
  contact_email text,
  meeting_time text,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE ministries ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_ministries" ON ministries;
CREATE POLICY "public_read_ministries" ON ministries FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "admin_insert_ministries" ON ministries;
CREATE POLICY "admin_insert_ministries" ON ministries FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_update_ministries" ON ministries;
CREATE POLICY "admin_update_ministries" ON ministries FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_ministries" ON ministries;
CREATE POLICY "admin_delete_ministries" ON ministries FOR DELETE TO authenticated USING (true);

-- events
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  event_date date NOT NULL,
  start_time text,
  end_time text,
  location text,
  description text,
  category text DEFAULT 'General',
  image_url text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_events" ON events;
CREATE POLICY "public_read_events" ON events FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "admin_insert_events" ON events;
CREATE POLICY "admin_insert_events" ON events FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_update_events" ON events;
CREATE POLICY "admin_update_events" ON events FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_events" ON events;
CREATE POLICY "admin_delete_events" ON events FOR DELETE TO authenticated USING (true);

-- bulletins
CREATE TABLE IF NOT EXISTS bulletins (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  bulletin_date date NOT NULL,
  file_url text,
  content text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE bulletins ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_bulletins" ON bulletins;
CREATE POLICY "public_read_bulletins" ON bulletins FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "admin_insert_bulletins" ON bulletins;
CREATE POLICY "admin_insert_bulletins" ON bulletins FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_update_bulletins" ON bulletins;
CREATE POLICY "admin_update_bulletins" ON bulletins FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_bulletins" ON bulletins;
CREATE POLICY "admin_delete_bulletins" ON bulletins FOR DELETE TO authenticated USING (true);

-- homilies
CREATE TABLE IF NOT EXISTS homilies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  homily_date date NOT NULL,
  preacher text,
  video_url text,
  audio_url text,
  description text,
  scripture_reference text,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE homilies ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_homilies" ON homilies;
CREATE POLICY "public_read_homilies" ON homilies FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "admin_insert_homilies" ON homilies;
CREATE POLICY "admin_insert_homilies" ON homilies FOR INSERT TO authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_update_homilies" ON homilies;
CREATE POLICY "admin_update_homilies" ON homilies FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_homilies" ON homilies;
CREATE POLICY "admin_delete_homilies" ON homilies FOR DELETE TO authenticated USING (true);

-- contact_submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_insert_contact_submissions" ON contact_submissions;
CREATE POLICY "public_insert_contact_submissions" ON contact_submissions FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_read_contact_submissions" ON contact_submissions;
CREATE POLICY "admin_read_contact_submissions" ON contact_submissions FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "admin_update_contact_submissions" ON contact_submissions;
CREATE POLICY "admin_update_contact_submissions" ON contact_submissions FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_contact_submissions" ON contact_submissions;
CREATE POLICY "admin_delete_contact_submissions" ON contact_submissions FOR DELETE TO authenticated USING (true);

-- prayer_requests
CREATE TABLE IF NOT EXISTS prayer_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  intention text NOT NULL,
  is_public boolean DEFAULT false,
  is_approved boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);
ALTER TABLE prayer_requests ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "public_read_approved_prayer_requests" ON prayer_requests;
CREATE POLICY "public_read_approved_prayer_requests" ON prayer_requests FOR SELECT TO anon, authenticated USING (is_approved AND is_public);
DROP POLICY IF EXISTS "public_insert_prayer_requests" ON prayer_requests;
CREATE POLICY "public_insert_prayer_requests" ON prayer_requests FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "admin_read_prayer_requests" ON prayer_requests;
CREATE POLICY "admin_read_prayer_requests" ON prayer_requests FOR SELECT TO authenticated USING (true);
DROP POLICY IF EXISTS "admin_update_prayer_requests" ON prayer_requests;
CREATE POLICY "admin_update_prayer_requests" ON prayer_requests FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "admin_delete_prayer_requests" ON prayer_requests;
CREATE POLICY "admin_delete_prayer_requests" ON prayer_requests FOR DELETE TO authenticated USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_mass_times_day ON mass_times(day_of_week);
CREATE INDEX IF NOT EXISTS idx_events_date ON events(event_date);
CREATE INDEX IF NOT EXISTS idx_bulletins_date ON bulletins(bulletin_date DESC);
CREATE INDEX IF NOT EXISTS idx_homilies_date ON homilies(homily_date DESC);
CREATE INDEX IF NOT EXISTS idx_holy_days_date ON holy_days(feast_date);
