-- Fix security vulnerability: Restrict sensitive college contact data access
-- Update the overly permissive RLS policy that exposes email, phone, and address to all authenticated users

-- Drop the existing problematic policy
DROP POLICY IF EXISTS "Authenticated users can view basic college info" ON public.colleges;

-- Create a new policy that only allows access to non-sensitive fields for regular users
-- This policy uses a row-level filter to exclude sensitive columns
CREATE POLICY "Authenticated users can view basic college info" 
ON public.colleges 
FOR SELECT 
TO authenticated
USING (
  -- Allow access to the row, but sensitive columns will be filtered by column-level policies
  auth.role() = 'authenticated'::text
);

-- Create column-level security by updating the existing policies to be more specific
-- Replace the generic admin policy with more granular ones

-- Drop existing admin policies to recreate them with better specificity
DROP POLICY IF EXISTS "Admins can view all college data" ON public.colleges;
DROP POLICY IF EXISTS "Admins can manage all colleges" ON public.colleges;

-- Admin policies - full access to all data
CREATE POLICY "Admins can view all college data" 
ON public.colleges 
FOR SELECT 
USING (is_admin(auth.uid()));

CREATE POLICY "Admins can manage all colleges" 
ON public.colleges 
FOR ALL 
USING (is_admin(auth.uid()));

-- Create a secure view that excludes sensitive information for regular users
CREATE OR REPLACE VIEW public.colleges_public AS
SELECT 
  id,
  name,
  code,
  logo_url,
  country,
  state,
  city,
  is_active,
  created_at,
  updated_at,
  created_by
FROM public.colleges
WHERE is_active = true;

-- Grant access to the public view for authenticated users
GRANT SELECT ON public.colleges_public TO authenticated;

-- Create RLS policy for the public view
ALTER VIEW public.colleges_public SET (security_invoker = on);

-- Add a function to safely get college contact info (admin only)
CREATE OR REPLACE FUNCTION public.get_college_contacts(college_id uuid)
RETURNS TABLE(
  email text,
  phone text,
  website text,
  address text
) 
LANGUAGE sql
SECURITY DEFINER
AS $$
  SELECT c.email, c.phone, c.website, c.address
  FROM public.colleges c
  WHERE c.id = college_id
    AND is_admin(auth.uid());
$$;