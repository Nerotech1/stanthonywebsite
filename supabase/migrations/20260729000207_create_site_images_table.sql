/*
# Create site_images table for admin-managed home page images

## Purpose
Allows admins to manage the images displayed on the home page (hero background,
about section image, and any future image slots). Each row represents one named
image slot. Admins can upload a photo and set the URL; the home page reads the
URL from this table instead of using hardcoded Pexels URLs.

## New Table: site_images
- id (uuid, primary key)
- slot (text, unique) — machine name for the image position (e.g. "hero", "about")
- label (text) — human-friendly label shown in admin UI
- image_url (text) — the image URL (from Supabase storage or external)
- updated_at (timestamptz)

## Security
- RLS enabled.
- Public (anon, authenticated) can SELECT all site images.
- Only admins can INSERT/UPDATE/DELETE.
*/

CREATE TABLE IF NOT EXISTS site_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slot text UNIQUE NOT NULL,
  label text NOT NULL,
  image_url text,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE site_images ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_site_images" ON site_images;
CREATE POLICY "public_read_site_images" ON site_images FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "admin_insert_site_images" ON site_images;
CREATE POLICY "admin_insert_site_images" ON site_images FOR INSERT
  TO authenticated WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_update_site_images" ON site_images;
CREATE POLICY "admin_update_site_images" ON site_images FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

DROP POLICY IF EXISTS "admin_delete_site_images" ON site_images;
CREATE POLICY "admin_delete_site_images" ON site_images FOR DELETE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));

-- Seed default image slots
INSERT INTO site_images (slot, label, image_url) VALUES
  ('hero', 'Hero Background', 'https://images.pexels.com/photos/27141993/pexels-photo-27141993.jpeg?auto=compress&cs=tinysrgb&w=1600'),
  ('about', 'About Section Image', 'https://images.pexels.com/photos/35544201/pexels-photo-35544201.jpeg?auto=compress&cs=tinysrgb&w=800')
ON CONFLICT (slot) DO NOTHING;
