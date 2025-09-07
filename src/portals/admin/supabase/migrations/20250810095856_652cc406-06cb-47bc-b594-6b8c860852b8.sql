-- Fix RLS policies for initial setup and add more flexible college management

-- Drop the restrictive college policy
DROP POLICY IF EXISTS "Admins can manage colleges" ON public.colleges;

-- Create more flexible policies for colleges
CREATE POLICY "Authenticated users can view colleges" ON public.colleges
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can create colleges" ON public.colleges
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can update colleges they created or admins can update all" ON public.colleges
  FOR UPDATE USING (
    auth.uid() = created_by OR 
    public.is_admin(auth.uid())
  );

CREATE POLICY "Users can delete colleges they created or admins can delete all" ON public.colleges
  FOR DELETE USING (
    auth.uid() = created_by OR 
    public.is_admin(auth.uid())
  );

-- Also fix other restrictive policies to allow authenticated users basic access
DROP POLICY IF EXISTS "Admins can manage courses" ON public.courses;
CREATE POLICY "Authenticated users can manage courses" ON public.courses
  FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admins can manage subjects" ON public.subjects;
CREATE POLICY "Authenticated users can manage subjects" ON public.subjects
  FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admins can manage topics" ON public.topics;
CREATE POLICY "Authenticated users can manage topics" ON public.topics
  FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admins can manage tests" ON public.tests;
CREATE POLICY "Authenticated users can manage tests" ON public.tests
  FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admins can manage exams" ON public.exams;
CREATE POLICY "Authenticated users can manage exams" ON public.exams
  FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admins can manage folders" ON public.folders;
CREATE POLICY "Authenticated users can manage folders" ON public.folders
  FOR ALL USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Admins can manage uploaded files" ON public.uploaded_files;
CREATE POLICY "Authenticated users can manage uploaded files" ON public.uploaded_files
  FOR ALL USING (auth.role() = 'authenticated');