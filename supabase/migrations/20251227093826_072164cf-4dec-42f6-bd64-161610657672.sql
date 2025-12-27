-- Add privacy column to profiles table
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS is_public BOOLEAN DEFAULT true;

-- Drop existing overly permissive policy on profiles
DROP POLICY IF EXISTS "Users can view all profiles" ON public.profiles;

-- Create more restrictive profile viewing policy
CREATE POLICY "Users can view public profiles or own profile" 
ON public.profiles 
FOR SELECT 
USING (
  is_public = true 
  OR auth.uid() = user_id 
  OR public.has_role(auth.uid(), 'admin')
);

-- Note: sample_downloads already has proper RLS - "Admins can view downloads" for SELECT
-- The INSERT policy "Anyone can track downloads" is intentional for public form submissions

-- Note: access_requests already has proper RLS - "Admins can view all requests" for SELECT  
-- The INSERT policy "Anyone can submit access request" is intentional for public applications