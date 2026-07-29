/*
# Create staff photos storage bucket

Creates a public storage bucket for staff member photos.
Admins (authenticated users in the admins table) can upload,
all users can read since photos are public content.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('staff-photos', 'staff-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Allow anyone to read staff photos (they're public content)
CREATE POLICY "public_read_staff_photos"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'staff-photos');

-- Only admins can upload staff photos
CREATE POLICY "admin_insert_staff_photos"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'staff-photos'
    AND EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
  );

-- Only admins can update staff photos
CREATE POLICY "admin_update_staff_photos"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'staff-photos'
    AND EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
  )
  WITH CHECK (
    bucket_id = 'staff-photos'
    AND EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
  );

-- Only admins can delete staff photos
CREATE POLICY "admin_delete_staff_photos"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'staff-photos'
    AND EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
  );
