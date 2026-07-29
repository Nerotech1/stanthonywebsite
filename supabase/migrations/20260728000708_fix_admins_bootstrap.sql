/*
# Fix admins bootstrap policy

The first user to sign up needs to be able to insert themselves into the
admins table, but the current policy requires an existing admin. This
updates the INSERT policy to allow insertion when either:
  1. The admins table is empty (bootstrap case), OR
  2. The user is already an admin (adding more admins)
*/

DROP POLICY IF EXISTS "admin_insert_admins" ON admins;
CREATE POLICY "admin_insert_admins" ON admins FOR INSERT
  TO authenticated WITH CHECK (
    NOT EXISTS (SELECT 1 FROM admins)
    OR EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
  );
