/*
# Restrict admin RLS policies to authorized admins only

## Problem
All admin INSERT/UPDATE/DELETE policies on content tables used `USING (true)` / `WITH CHECK (true)`,
meaning ANY authenticated user could modify ALL parish content. This bypasses row-level security.

## Solution
1. Create an `admins` table that stores the UUIDs of authorized admin users.
2. Update every admin INSERT/UPDATE/DELETE policy to check
   `EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())`.
3. Add basic field validation to the public INSERT policies on
   `contact_submissions` and `prayer_requests` so their WITH CHECK
   is no longer a bare `true`.

## Tables affected
- admins (NEW)
- adoration_times, bulletins, confession_times, contact_submissions,
  events, holy_days, homilies, mass_times, ministries, parish_settings,
  prayer_requests, sacraments, staff

## Security
- admins table: RLS enabled, authenticated users can check membership
  (needed for policy subqueries), but only admins can INSERT/DELETE.
- All admin policies now require membership in the admins table.
*/

-- ============================================================
-- admins table
-- ============================================================
CREATE TABLE IF NOT EXISTS admins (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

-- Any authenticated user can read the admins table (needed for RLS subqueries)
DROP POLICY IF EXISTS "authenticated_read_admins" ON admins;
CREATE POLICY "authenticated_read_admins" ON admins FOR SELECT
  TO authenticated USING (true);

-- Only existing admins can add new admins
DROP POLICY IF EXISTS "admin_insert_admins" ON admins;
CREATE POLICY "admin_insert_admins" ON admins FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- Only existing admins can remove admins
DROP POLICY IF EXISTS "admin_delete_admins" ON admins;
CREATE POLICY "admin_delete_admins" ON admins FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- ============================================================
-- Helper: reusable admin check predicate
-- We inline EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
-- in each policy since Supabase RLS does not support helper functions
-- in policy definitions without SECURITY DEFINER.
-- ============================================================

-- ============================================================
-- adoration_times — restrict admin policies
-- ============================================================
DROP POLICY IF EXISTS "admin_insert_adoration_times" ON adoration_times;
CREATE POLICY "admin_insert_adoration_times" ON adoration_times FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_adoration_times" ON adoration_times;
CREATE POLICY "admin_update_adoration_times" ON adoration_times FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_adoration_times" ON adoration_times;
CREATE POLICY "admin_delete_adoration_times" ON adoration_times FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- ============================================================
-- bulletins — restrict admin policies
-- ============================================================
DROP POLICY IF EXISTS "admin_insert_bulletins" ON bulletins;
CREATE POLICY "admin_insert_bulletins" ON bulletins FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_bulletins" ON bulletins;
CREATE POLICY "admin_update_bulletins" ON bulletins FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_bulletins" ON bulletins;
CREATE POLICY "admin_delete_bulletins" ON bulletins FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- ============================================================
-- confession_times — restrict admin policies
-- ============================================================
DROP POLICY IF EXISTS "admin_insert_confession_times" ON confession_times;
CREATE POLICY "admin_insert_confession_times" ON confession_times FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_confession_times" ON confession_times;
CREATE POLICY "admin_update_confession_times" ON confession_times FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_confession_times" ON confession_times;
CREATE POLICY "admin_delete_confession_times" ON confession_times FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- ============================================================
-- contact_submissions — restrict admin policies, validate public insert
-- ============================================================
DROP POLICY IF EXISTS "admin_update_contact_submissions" ON contact_submissions;
CREATE POLICY "admin_update_contact_submissions" ON contact_submissions FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_contact_submissions" ON contact_submissions;
CREATE POLICY "admin_delete_contact_submissions" ON contact_submissions FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "public_insert_contact_submissions" ON contact_submissions;
CREATE POLICY "public_insert_contact_submissions" ON contact_submissions FOR INSERT
  TO anon, authenticated WITH CHECK (
    name IS NOT NULL AND length(name) > 0
    AND email IS NOT NULL AND length(email) > 0
    AND message IS NOT NULL AND length(message) > 0
  );

-- ============================================================
-- events — restrict admin policies
-- ============================================================
DROP POLICY IF EXISTS "admin_insert_events" ON events;
CREATE POLICY "admin_insert_events" ON events FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_events" ON events;
CREATE POLICY "admin_update_events" ON events FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_events" ON events;
CREATE POLICY "admin_delete_events" ON events FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- ============================================================
-- holy_days — restrict admin policies
-- ============================================================
DROP POLICY IF EXISTS "admin_insert_holy_days" ON holy_days;
CREATE POLICY "admin_insert_holy_days" ON holy_days FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_holy_days" ON holy_days;
CREATE POLICY "admin_update_holy_days" ON holy_days FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_holy_days" ON holy_days;
CREATE POLICY "admin_delete_holy_days" ON holy_days FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- ============================================================
-- homilies — restrict admin policies
-- ============================================================
DROP POLICY IF EXISTS "admin_insert_homilies" ON homilies;
CREATE POLICY "admin_insert_homilies" ON homilies FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_homilies" ON homilies;
CREATE POLICY "admin_update_homilies" ON homilies FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_homilies" ON homilies;
CREATE POLICY "admin_delete_homilies" ON homilies FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- ============================================================
-- mass_times — restrict admin policies
-- ============================================================
DROP POLICY IF EXISTS "admin_insert_mass_times" ON mass_times;
CREATE POLICY "admin_insert_mass_times" ON mass_times FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_mass_times" ON mass_times;
CREATE POLICY "admin_update_mass_times" ON mass_times FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_mass_times" ON mass_times;
CREATE POLICY "admin_delete_mass_times" ON mass_times FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- ============================================================
-- ministries — restrict admin policies
-- ============================================================
DROP POLICY IF EXISTS "admin_insert_ministries" ON ministries;
CREATE POLICY "admin_insert_ministries" ON ministries FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_ministries" ON ministries;
CREATE POLICY "admin_update_ministries" ON ministries FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_ministries" ON ministries;
CREATE POLICY "admin_delete_ministries" ON ministries FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- ============================================================
-- parish_settings — restrict admin policies
-- ============================================================
DROP POLICY IF EXISTS "admin_insert_settings" ON parish_settings;
CREATE POLICY "admin_insert_settings" ON parish_settings FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_settings" ON parish_settings;
CREATE POLICY "admin_update_settings" ON parish_settings FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- ============================================================
-- prayer_requests — restrict admin policies, validate public insert
-- ============================================================
DROP POLICY IF EXISTS "admin_update_prayer_requests" ON prayer_requests;
CREATE POLICY "admin_update_prayer_requests" ON prayer_requests FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_prayer_requests" ON prayer_requests;
CREATE POLICY "admin_delete_prayer_requests" ON prayer_requests FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "public_insert_prayer_requests" ON prayer_requests;
CREATE POLICY "public_insert_prayer_requests" ON prayer_requests FOR INSERT
  TO anon, authenticated WITH CHECK (
    intention IS NOT NULL AND length(intention) > 0
  );

-- ============================================================
-- sacraments — restrict admin policies
-- ============================================================
DROP POLICY IF EXISTS "admin_insert_sacraments" ON sacraments;
CREATE POLICY "admin_insert_sacraments" ON sacraments FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_sacraments" ON sacraments;
CREATE POLICY "admin_update_sacraments" ON sacraments FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_sacraments" ON sacraments;
CREATE POLICY "admin_delete_sacraments" ON sacraments FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- ============================================================
-- staff — restrict admin policies
-- ============================================================
DROP POLICY IF EXISTS "admin_insert_staff" ON staff;
CREATE POLICY "admin_insert_staff" ON staff FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_staff" ON staff;
CREATE POLICY "admin_update_staff" ON staff FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_staff" ON staff;
CREATE POLICY "admin_delete_staff" ON staff FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));
