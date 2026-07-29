/*
# Create admin_requests table for staff registration approval workflow

## Purpose
When a new staff member registers, they are NOT automatically given admin
access. Instead, a row is created in admin_requests with status 'pending'.
An existing admin can then approve or reject the request from the admin
dashboard. On approval, the user is added to the admins table and the request
status changes to 'approved'. On rejection, the status changes to 'rejected'.

## New Table: admin_requests
- id (uuid, primary key)
- user_id (uuid, references auth.users) — the user who requested access
- email (text) — the user's email
- status (text, default 'pending') — 'pending', 'approved', or 'rejected'
- reviewed_by (uuid, references auth.users, nullable) — the admin who reviewed
- reviewed_at (timestamptz, nullable)
- created_at (timestamptz)
- updated_at (timestamptz)

## Security
- RLS enabled.
- Authenticated users can SELECT their own request (to check their status).
- Admins can SELECT all requests and UPDATE them (approve/reject).
- Authenticated users can INSERT a request for themselves (on registration).
*/

CREATE TABLE IF NOT EXISTS admin_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  status text NOT NULL DEFAULT 'pending',
  reviewed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  reviewed_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE admin_requests ENABLE ROW LEVEL SECURITY;

-- Users can read their own requests; admins can read all
DROP POLICY IF EXISTS "read_admin_requests" ON admin_requests;
CREATE POLICY "read_admin_requests" ON admin_requests FOR SELECT
  TO authenticated USING (
    user_id = auth.uid()
    OR EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid())
  );

-- Any authenticated user can create a request for themselves
DROP POLICY IF EXISTS "insert_own_admin_request" ON admin_requests;
CREATE POLICY "insert_own_admin_request" ON admin_requests FOR INSERT
  TO authenticated WITH CHECK (user_id = auth.uid());

-- Only admins can update requests (approve/reject)
DROP POLICY IF EXISTS "admin_update_admin_requests" ON admin_requests;
CREATE POLICY "admin_update_admin_requests" ON admin_requests FOR UPDATE
  TO authenticated USING (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM admins WHERE user_id = auth.uid()));
