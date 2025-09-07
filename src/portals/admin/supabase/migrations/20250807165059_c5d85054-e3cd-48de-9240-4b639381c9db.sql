-- Create a function to automatically assign super_admin role to the specified admin email
CREATE OR REPLACE FUNCTION public.assign_admin_role()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = ''
AS $$
BEGIN
  -- Assign super_admin role to admin@plantechx.in
  IF NEW.email = 'admin@plantechx.in' THEN
    INSERT INTO public.user_roles (user_id, role, assigned_by, is_active)
    VALUES (NEW.id, 'super_admin', NEW.id, true);
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger to automatically assign admin role after profile creation
CREATE OR REPLACE TRIGGER assign_admin_role_trigger
  AFTER INSERT ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.assign_admin_role();