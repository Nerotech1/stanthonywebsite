/*
# Create saints table for admin-editable Saint of the Day

## Purpose
Allows admins to create and edit saint entries (name, feast date, biography,
image URL) that appear on the public "Saint of the Day" page. The public page
looks up saints by feast date; if no custom entry exists for a given date,
it falls back to the liturgical calendar's automatic saint name.

## New Table: saints
- id (uuid, primary key)
- name (text, not null) — the saint's name/title
- feast_date (date, not null) — the feast day (month/day is used for yearly lookup)
- biography (text) — the saint's biography
- image_url (text) — optional image/photo URL
- sort_order (int, default 0)
- created_at (timestamptz)
- updated_at (timestamptz)

## Security
- RLS enabled.
- Public (anon, authenticated) can SELECT all saints.
- Only admins (members of the admins table) can INSERT/UPDATE/DELETE.
*/

CREATE TABLE IF NOT EXISTS saints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  feast_date date NOT NULL,
  biography text,
  image_url text,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE saints ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_saints" ON saints;
CREATE POLICY "public_read_saints" ON saints FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_saints" ON saints;
CREATE POLICY "admin_insert_saints" ON saints FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_saints" ON saints;
CREATE POLICY "admin_update_saints" ON saints FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_saints" ON saints;
CREATE POLICY "admin_delete_saints" ON saints FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));
