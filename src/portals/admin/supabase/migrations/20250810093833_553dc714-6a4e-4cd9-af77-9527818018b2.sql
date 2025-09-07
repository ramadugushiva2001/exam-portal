-- Create colleges table
CREATE TABLE public.colleges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    code TEXT UNIQUE NOT NULL,
    location TEXT,
    type TEXT CHECK (type IN ('government', 'private', 'autonomous')),
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
    contact_person TEXT,
    email TEXT,
    phone TEXT,
    student_count INTEGER DEFAULT 0,
    stream TEXT,
    established_year INTEGER,
    affiliation TEXT,
    website TEXT,
    address TEXT,
    city TEXT,
    state TEXT,
    pincode TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create courses table
CREATE TABLE public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    code TEXT NOT NULL,
    duration INTEGER, -- in years
    type TEXT CHECK (type IN ('undergraduate', 'postgraduate', 'diploma', 'certificate')),
    department TEXT,
    description TEXT,
    eligibility TEXT,
    seats INTEGER DEFAULT 0,
    fees DECIMAL(10,2),
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    UNIQUE(college_id, code)
);

-- Create exam_patterns table
CREATE TABLE public.exam_patterns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    total_marks INTEGER,
    duration INTEGER, -- in minutes
    sections JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create exams table
CREATE TABLE public.exams (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    pattern_id UUID REFERENCES public.exam_patterns(id),
    title TEXT NOT NULL,
    description TEXT,
    exam_type TEXT CHECK (exam_type IN ('practice', 'mock', 'assessment', 'company_specific')),
    company_name TEXT,
    difficulty_level TEXT CHECK (difficulty_level IN ('easy', 'medium', 'hard')),
    total_marks INTEGER,
    duration INTEGER, -- in minutes
    passing_marks INTEGER,
    instructions TEXT,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    scheduled_at TIMESTAMP WITH TIME ZONE,
    start_time TIMESTAMP WITH TIME ZONE,
    end_time TIMESTAMP WITH TIME ZONE,
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create test_questions table
CREATE TABLE public.test_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    exam_id UUID REFERENCES public.exams(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_type TEXT CHECK (question_type IN ('mcq', 'multiple_select', 'true_false', 'fill_blank', 'coding')),
    options JSONB, -- for MCQ options
    correct_answer TEXT,
    explanation TEXT,
    marks INTEGER DEFAULT 1,
    difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')),
    section TEXT,
    subject TEXT,
    topic TEXT,
    order_index INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create test_attempts table
CREATE TABLE public.test_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    exam_id UUID REFERENCES public.exams(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    college_id UUID REFERENCES public.colleges(id),
    started_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    submitted_at TIMESTAMP WITH TIME ZONE,
    total_marks INTEGER,
    obtained_marks INTEGER,
    percentage DECIMAL(5,2),
    status TEXT DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
    answers JSONB,
    time_taken INTEGER, -- in seconds
    ip_address INET,
    browser_info TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create folders table for file management
CREATE TABLE public.folders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    parent_id UUID REFERENCES public.folders(id) ON DELETE CASCADE,
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    path TEXT,
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create files table
CREATE TABLE public.files (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    original_name TEXT NOT NULL,
    file_type TEXT,
    file_size BIGINT,
    folder_id UUID REFERENCES public.folders(id) ON DELETE SET NULL,
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    storage_path TEXT,
    url TEXT,
    metadata JSONB,
    uploaded_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create ai_test_requests table
CREATE TABLE public.ai_test_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    college_id UUID REFERENCES public.colleges(id) ON DELETE CASCADE,
    course_id UUID REFERENCES public.courses(id),
    title TEXT NOT NULL,
    description TEXT,
    subject TEXT,
    topic TEXT,
    difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')),
    question_count INTEGER DEFAULT 10,
    question_types TEXT[],
    duration INTEGER, -- in minutes
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed')),
    generated_exam_id UUID REFERENCES public.exams(id),
    error_message TEXT,
    requested_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create notifications table
CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT CHECK (type IN ('info', 'success', 'warning', 'error')),
    category TEXT CHECK (category IN ('system', 'exam', 'college', 'file', 'user')),
    read_at TIMESTAMP WITH TIME ZONE,
    data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create audit_logs table
CREATE TABLE public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id),
    action TEXT NOT NULL,
    resource_type TEXT NOT NULL,
    resource_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create system_settings table
CREATE TABLE public.system_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key TEXT UNIQUE NOT NULL,
    value JSONB,
    description TEXT,
    category TEXT,
    updated_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.colleges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exam_patterns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.folders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_test_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.system_settings ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for master admin access
CREATE POLICY "Master admins can manage all colleges" ON public.colleges
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'master_admin'));

CREATE POLICY "College admins can view their college" ON public.colleges
FOR SELECT TO authenticated
USING (
    public.has_role(auth.uid(), 'master_admin') OR
    (public.has_role(auth.uid(), 'college_admin') AND 
     EXISTS (SELECT 1 FROM public.user_roles ur 
             JOIN public.profiles p ON ur.user_id = p.user_id 
             WHERE ur.user_id = auth.uid() AND p.college_id = id))
);

CREATE POLICY "Master admins can manage all courses" ON public.courses
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'master_admin'));

CREATE POLICY "College admins can manage their courses" ON public.courses
FOR ALL TO authenticated
USING (
    public.has_role(auth.uid(), 'master_admin') OR
    (public.has_role(auth.uid(), 'college_admin') AND 
     EXISTS (SELECT 1 FROM public.profiles p 
             WHERE p.user_id = auth.uid() AND p.college_id = college_id))
);

CREATE POLICY "Authenticated users can view exam patterns" ON public.exam_patterns
FOR SELECT TO authenticated
USING (true);

CREATE POLICY "Master admins can manage exam patterns" ON public.exam_patterns
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'master_admin'));

CREATE POLICY "Users can manage exams for their college" ON public.exams
FOR ALL TO authenticated
USING (
    public.has_role(auth.uid(), 'master_admin') OR
    EXISTS (SELECT 1 FROM public.profiles p 
            WHERE p.user_id = auth.uid() AND p.college_id = college_id)
);

CREATE POLICY "Users can view test questions for accessible exams" ON public.test_questions
FOR SELECT TO authenticated
USING (
    public.has_role(auth.uid(), 'master_admin') OR
    EXISTS (SELECT 1 FROM public.exams e 
            JOIN public.profiles p ON e.college_id = p.college_id
            WHERE e.id = exam_id AND p.user_id = auth.uid())
);

CREATE POLICY "Users can manage questions for their exams" ON public.test_questions
FOR INSERT TO authenticated
WITH CHECK (
    public.has_role(auth.uid(), 'master_admin') OR
    EXISTS (SELECT 1 FROM public.exams e 
            JOIN public.profiles p ON e.college_id = p.college_id
            WHERE e.id = exam_id AND p.user_id = auth.uid())
);

CREATE POLICY "Users can view their test attempts" ON public.test_attempts
FOR SELECT TO authenticated
USING (
    user_id = auth.uid() OR
    public.has_role(auth.uid(), 'master_admin') OR
    (public.has_role(auth.uid(), 'college_admin') AND 
     EXISTS (SELECT 1 FROM public.profiles p 
             WHERE p.user_id = auth.uid() AND p.college_id = college_id))
);

CREATE POLICY "Users can create their test attempts" ON public.test_attempts
FOR INSERT TO authenticated
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can manage folders for their college" ON public.folders
FOR ALL TO authenticated
USING (
    public.has_role(auth.uid(), 'master_admin') OR
    EXISTS (SELECT 1 FROM public.profiles p 
            WHERE p.user_id = auth.uid() AND p.college_id = college_id)
);

CREATE POLICY "Users can manage files for their college" ON public.files
FOR ALL TO authenticated
USING (
    public.has_role(auth.uid(), 'master_admin') OR
    EXISTS (SELECT 1 FROM public.profiles p 
            WHERE p.user_id = auth.uid() AND p.college_id = college_id)
);

CREATE POLICY "Users can view their AI test requests" ON public.ai_test_requests
FOR SELECT TO authenticated
USING (
    requested_by = auth.uid() OR
    public.has_role(auth.uid(), 'master_admin') OR
    EXISTS (SELECT 1 FROM public.profiles p 
            WHERE p.user_id = auth.uid() AND p.college_id = college_id)
);

CREATE POLICY "Users can create AI test requests" ON public.ai_test_requests
FOR INSERT TO authenticated
WITH CHECK (requested_by = auth.uid());

CREATE POLICY "Users can view their notifications" ON public.notifications
FOR SELECT TO authenticated
USING (user_id = auth.uid());

CREATE POLICY "System can create notifications" ON public.notifications
FOR INSERT TO authenticated
WITH CHECK (true);

CREATE POLICY "Users can update their notifications" ON public.notifications
FOR UPDATE TO authenticated
USING (user_id = auth.uid());

CREATE POLICY "Master admins can view all audit logs" ON public.audit_logs
FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'master_admin'));

CREATE POLICY "System can create audit logs" ON public.audit_logs
FOR INSERT TO authenticated
WITH CHECK (true);

CREATE POLICY "Master admins can manage system settings" ON public.system_settings
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'master_admin'));

-- Create indexes for better performance
CREATE INDEX idx_colleges_status ON public.colleges(status);
CREATE INDEX idx_colleges_type ON public.colleges(type);
CREATE INDEX idx_courses_college_id ON public.courses(college_id);
CREATE INDEX idx_exams_college_id ON public.exams(college_id);
CREATE INDEX idx_exams_status ON public.exams(status);
CREATE INDEX idx_test_questions_exam_id ON public.test_questions(exam_id);
CREATE INDEX idx_test_attempts_user_id ON public.test_attempts(user_id);
CREATE INDEX idx_test_attempts_exam_id ON public.test_attempts(exam_id);
CREATE INDEX idx_folders_parent_id ON public.folders(parent_id);
CREATE INDEX idx_folders_college_id ON public.folders(college_id);
CREATE INDEX idx_files_folder_id ON public.files(folder_id);
CREATE INDEX idx_files_college_id ON public.files(college_id);
CREATE INDEX idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX idx_notifications_read_at ON public.notifications(read_at);
CREATE INDEX idx_audit_logs_user_id ON public.audit_logs(user_id);
CREATE INDEX idx_audit_logs_resource_type ON public.audit_logs(resource_type);

-- Create updated_at triggers
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_colleges_updated_at BEFORE UPDATE ON public.colleges FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_courses_updated_at BEFORE UPDATE ON public.courses FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_exam_patterns_updated_at BEFORE UPDATE ON public.exam_patterns FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_exams_updated_at BEFORE UPDATE ON public.exams FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_test_questions_updated_at BEFORE UPDATE ON public.test_questions FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_folders_updated_at BEFORE UPDATE ON public.folders FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_files_updated_at BEFORE UPDATE ON public.files FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_ai_test_requests_updated_at BEFORE UPDATE ON public.ai_test_requests FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
CREATE TRIGGER update_system_settings_updated_at BEFORE UPDATE ON public.system_settings FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();