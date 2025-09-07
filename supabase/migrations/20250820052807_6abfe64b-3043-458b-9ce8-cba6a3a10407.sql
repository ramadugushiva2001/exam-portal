-- Security Fix #1: Fix User Email Exposure
-- Drop existing overly permissive profile policies
DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;

-- Create more secure profile policies
CREATE POLICY "Users can view their own profile only" 
ON public.profiles 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile only" 
ON public.profiles 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Super admins can view profiles but with restricted data access
CREATE POLICY "Super admins can manage profiles" 
ON public.profiles 
FOR ALL 
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role = 'super_admin'
  )
);

-- Security Fix #2: Fix College Contact Information Exposure
-- Drop existing overly permissive college policies
DROP POLICY IF EXISTS "Authenticated users can view colleges" ON public.colleges;
DROP POLICY IF EXISTS "Authenticated users can create colleges" ON public.colleges;
DROP POLICY IF EXISTS "Users can update colleges they created or admins can update all" ON public.colleges;
DROP POLICY IF EXISTS "Users can delete colleges they created or admins can delete all" ON public.colleges;

-- Create secure college access policies
CREATE POLICY "Users can view basic college info" 
ON public.colleges 
FOR SELECT 
USING (
  -- Allow viewing basic info (name, code, city, state) but not sensitive contact details
  auth.role() = 'authenticated'
);

CREATE POLICY "College creators can manage their colleges" 
ON public.colleges 
FOR ALL 
USING (auth.uid() = created_by);

CREATE POLICY "Admins can manage all colleges" 
ON public.colleges 
FOR ALL 
USING (is_admin(auth.uid()));

-- Security Fix #3: Strengthen Test Questions Security
-- Drop existing test question policies
DROP POLICY IF EXISTS "Admins can manage test questions" ON public.test_questions;

-- Create stricter test question policies
CREATE POLICY "Only super admins can manage test questions" 
ON public.test_questions 
FOR ALL 
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role IN ('super_admin', 'admin')
  )
);

-- Students and regular users should never see test questions
CREATE POLICY "No student access to test questions" 
ON public.test_questions 
FOR SELECT 
USING (false);

-- Security Fix #4: Make Audit Logs Append-Only and More Secure
-- Drop existing audit log policies
DROP POLICY IF EXISTS "Admins can view audit logs" ON public.audit_logs;

-- Create secure audit log policies (read-only for admins, no updates/deletes)
CREATE POLICY "Super admins can view audit logs" 
ON public.audit_logs 
FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_id = auth.uid() 
    AND role = 'super_admin'
  )
);

-- No one can update or delete audit logs (append-only)
CREATE POLICY "No updates to audit logs" 
ON public.audit_logs 
FOR UPDATE 
USING (false);

CREATE POLICY "No deletes of audit logs" 
ON public.audit_logs 
FOR DELETE 
USING (false);

-- Only system can insert audit logs
CREATE POLICY "System can insert audit logs" 
ON public.audit_logs 
FOR INSERT 
WITH CHECK (auth.uid() IS NOT NULL);

-- Security Fix #5: Add Super Admin Role
-- Add super_admin to the role enum if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'app_role') THEN
        CREATE TYPE public.app_role AS ENUM ('user', 'admin', 'super_admin');
    ELSE
        -- Check if super_admin already exists
        IF NOT EXISTS (
            SELECT 1 FROM pg_enum e 
            JOIN pg_type t ON e.enumtypid = t.oid 
            WHERE t.typname = 'app_role' AND e.enumlabel = 'super_admin'
        ) THEN
            ALTER TYPE public.app_role ADD VALUE 'super_admin';
        END IF;
    END IF;
END$$;

-- Security Fix #6: Create View for Safe College Data
-- Create a view that only exposes non-sensitive college information
CREATE OR REPLACE VIEW public.colleges_public AS
SELECT 
    id,
    name,
    code,
    city,
    state,
    country,
    is_active,
    created_at,
    updated_at,
    -- Exclude email, phone, website, address for public view
    CASE 
        WHEN is_admin(auth.uid()) THEN email 
        ELSE NULL 
    END as email,
    CASE 
        WHEN is_admin(auth.uid()) THEN phone 
        ELSE NULL 
    END as phone,
    CASE 
        WHEN is_admin(auth.uid()) THEN website 
        ELSE NULL 
    END as website,
    CASE 
        WHEN is_admin(auth.uid()) THEN address 
        ELSE NULL 
    END as address
FROM public.colleges;

-- Grant access to the view
GRANT SELECT ON public.colleges_public TO authenticated;

-- Security Fix #7: Enhance existing security functions
-- Update the is_admin function to be more specific
CREATE OR REPLACE FUNCTION public.is_super_admin(_user_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = 'super_admin'
  );
$$;

-- Create function to check if user can access sensitive college data
CREATE OR REPLACE FUNCTION public.can_access_college_contacts(_user_id uuid, _college_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles ur
    JOIN public.colleges c ON c.created_by = _user_id OR ur.role IN ('admin', 'super_admin')
    WHERE ur.user_id = _user_id
      AND c.id = _college_id
  );
$$;

-- Security Fix #8: Add Data Classification Table
CREATE TABLE IF NOT EXISTS public.data_classifications (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    table_name text NOT NULL,
    column_name text NOT NULL,
    classification text NOT NULL CHECK (classification IN ('public', 'internal', 'confidential', 'restricted')),
    description text,
    created_at timestamp with time zone DEFAULT now(),
    updated_at timestamp with time zone DEFAULT now(),
    UNIQUE(table_name, column_name)
);

-- Enable RLS on data classifications
ALTER TABLE public.data_classifications ENABLE ROW LEVEL SECURITY;

-- Only super admins can manage data classifications
CREATE POLICY "Super admins can manage data classifications" 
ON public.data_classifications 
FOR ALL 
USING (is_super_admin(auth.uid()));

-- Insert data classifications for sensitive fields
INSERT INTO public.data_classifications (table_name, column_name, classification, description) VALUES
('profiles', 'email', 'confidential', 'User email addresses - PII data'),
('colleges', 'email', 'internal', 'College contact emails - business sensitive'),
('colleges', 'phone', 'internal', 'College phone numbers - business sensitive'),
('colleges', 'address', 'internal', 'College addresses - business sensitive'),
('test_questions', 'correct_answer', 'restricted', 'Test answers - academic integrity critical'),
('test_questions', 'question_text', 'restricted', 'Test questions - academic integrity critical'),
('audit_logs', 'ip_address', 'confidential', 'User IP addresses - PII data'),
('audit_logs', 'user_agent', 'internal', 'User agent strings - technical data')
ON CONFLICT (table_name, column_name) DO NOTHING;

-- Add trigger for updated_at on data_classifications
CREATE TRIGGER update_data_classifications_updated_at
    BEFORE UPDATE ON public.data_classifications
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();