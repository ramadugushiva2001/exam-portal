-- RLS Policies for profiles table
CREATE POLICY "Users can view their own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "Admins can update all profiles"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (public.is_admin(auth.uid()));

-- RLS Policies for user_roles table
CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view all roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "Super admins can manage all roles"
  ON public.user_roles FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'super_admin'));

CREATE POLICY "Admins can manage college roles"
  ON public.user_roles FOR INSERT
  TO authenticated
  WITH CHECK (
    public.has_role(auth.uid(), 'admin') AND 
    role IN ('college_admin', 'moderator')
  );

-- RLS Policies for colleges table
CREATE POLICY "Admins can view all colleges"
  ON public.colleges FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "College admins can view their college"
  ON public.colleges FOR SELECT
  TO authenticated
  USING (public.has_college_access(auth.uid(), id));

CREATE POLICY "Super admins can manage colleges"
  ON public.colleges FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'super_admin'));

CREATE POLICY "Admins can update colleges"
  ON public.colleges FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for users table  
CREATE POLICY "Admins can view all users"
  ON public.users FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "Super admins can manage users"
  ON public.users FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'super_admin'));

-- RLS Policies for courses table
CREATE POLICY "College users can view their college courses"
  ON public.courses FOR SELECT
  TO authenticated
  USING (public.has_college_access(auth.uid(), college_id));

CREATE POLICY "College admins can manage their college courses"
  ON public.courses FOR ALL
  TO authenticated
  USING (
    public.has_college_access(auth.uid(), college_id) AND
    public.get_user_role(auth.uid()) IN ('super_admin', 'admin', 'college_admin')
  );

-- RLS Policies for batches table
CREATE POLICY "College users can view their college batches"
  ON public.batches FOR SELECT
  TO authenticated
  USING (public.has_college_access(auth.uid(), college_id));

CREATE POLICY "College admins can manage their college batches"
  ON public.batches FOR ALL
  TO authenticated
  USING (
    public.has_college_access(auth.uid(), college_id) AND
    public.get_user_role(auth.uid()) IN ('super_admin', 'admin', 'college_admin')
  );

-- RLS Policies for exams table
CREATE POLICY "Users can view exams they created or have access to"
  ON public.exams FOR SELECT
  TO authenticated
  USING (
    created_by = auth.uid() OR 
    public.is_admin(auth.uid())
  );

CREATE POLICY "Users can create exams"
  ON public.exams FOR INSERT
  TO authenticated
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "Users can update their own exams"
  ON public.exams FOR UPDATE
  TO authenticated
  USING (created_by = auth.uid());

CREATE POLICY "Admins can manage all exams"
  ON public.exams FOR ALL
  TO authenticated
  USING (public.is_admin(auth.uid()));

-- RLS Policies for exam_questions table
CREATE POLICY "Users can view questions for accessible exams"
  ON public.exam_questions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.exams e 
      WHERE e.id = exam_id AND (
        e.created_by = auth.uid() OR 
        public.is_admin(auth.uid())
      )
    )
  );

CREATE POLICY "Users can manage questions for their exams"
  ON public.exam_questions FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.exams e 
      WHERE e.id = exam_id AND e.created_by = auth.uid()
    )
  );

CREATE POLICY "Admins can manage all exam questions"
  ON public.exam_questions FOR ALL
  TO authenticated
  USING (public.is_admin(auth.uid()));

-- RLS Policies for files table
CREATE POLICY "Users can view their uploaded files"
  ON public.files FOR SELECT
  TO authenticated
  USING (uploaded_by = auth.uid() OR is_public = true);

CREATE POLICY "Admins can view all files"
  ON public.files FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "Users can upload files"
  ON public.files FOR INSERT
  TO authenticated
  WITH CHECK (uploaded_by = auth.uid());

CREATE POLICY "Users can update their own files"
  ON public.files FOR UPDATE
  TO authenticated
  USING (uploaded_by = auth.uid());

CREATE POLICY "Admins can manage all files"
  ON public.files FOR ALL
  TO authenticated
  USING (public.is_admin(auth.uid()));

-- RLS Policies for folders table
CREATE POLICY "Users can view folders they created"
  ON public.folders FOR SELECT
  TO authenticated
  USING (created_by = auth.uid());

CREATE POLICY "Admins can view all folders"
  ON public.folders FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "Users can create folders"
  ON public.folders FOR INSERT
  TO authenticated
  WITH CHECK (created_by = auth.uid());

CREATE POLICY "Users can update their own folders"
  ON public.folders FOR UPDATE
  TO authenticated
  USING (created_by = auth.uid());

CREATE POLICY "Admins can manage all folders"
  ON public.folders FOR ALL
  TO authenticated
  USING (public.is_admin(auth.uid()));