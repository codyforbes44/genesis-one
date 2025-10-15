-- Function to promote a user to admin role by email
-- This should be called manually via SQL editor after first user signup
CREATE OR REPLACE FUNCTION public.promote_user_to_admin(user_email TEXT)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  target_user_id UUID;
BEGIN
  -- Find the user by email
  SELECT id INTO target_user_id
  FROM auth.users
  WHERE email = user_email;
  
  IF target_user_id IS NULL THEN
    RAISE EXCEPTION 'User with email % not found', user_email;
  END IF;
  
  -- Check if user already has admin role
  IF EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = target_user_id AND role = 'admin'
  ) THEN
    RAISE NOTICE 'User % already has admin role', user_email;
    RETURN;
  END IF;
  
  -- Add admin role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (target_user_id, 'admin');
  
  RAISE NOTICE 'User % promoted to admin successfully', user_email;
END;
$$;

-- Comment explaining usage
COMMENT ON FUNCTION public.promote_user_to_admin IS 
'Promotes a user to admin role by email. Usage: SELECT promote_user_to_admin(''user@example.com'');';
