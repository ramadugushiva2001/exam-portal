-- RLS Policies for remaining tables

-- AI Test Requests table
CREATE POLICY "Users can view their own AI test requests"
  ON public.ai_test_requests FOR SELECT
  TO authenticated
  USING (requested_by = auth.uid());

CREATE POLICY "Admins can view all AI test requests"
  ON public.ai_test_requests FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "College users can view their college AI test requests"
  ON public.ai_test_requests FOR SELECT
  TO authenticated
  USING (public.has_college_access(auth.uid(), college_id));

CREATE POLICY "Users can create AI test requests"
  ON public.ai_test_requests FOR INSERT
  TO authenticated
  WITH CHECK (requested_by = auth.uid());

CREATE POLICY "Users can update their own AI test requests"
  ON public.ai_test_requests FOR UPDATE
  TO authenticated
  USING (requested_by = auth.uid());

CREATE POLICY "Admins can manage all AI test requests"
  ON public.ai_test_requests FOR ALL
  TO authenticated
  USING (public.is_admin(auth.uid()));

-- AI Test Request Files table
CREATE POLICY "Users can view files for their requests"
  ON public.ai_test_request_files FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.ai_test_requests r 
      WHERE r.id = request_id AND r.requested_by = auth.uid()
    )
  );

CREATE POLICY "Admins can view all AI test request files"
  ON public.ai_test_request_files FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "Users can upload files for their requests"
  ON public.ai_test_request_files FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.ai_test_requests r 
      WHERE r.id = request_id AND r.requested_by = auth.uid()
    )
  );

-- Notifications table
CREATE POLICY "Users can view their own notifications"
  ON public.notifications FOR SELECT
  TO authenticated
  USING (recipient_id = auth.uid());

CREATE POLICY "Admins can view all notifications"
  ON public.notifications FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "Users can create notifications"
  ON public.notifications FOR INSERT
  TO authenticated
  WITH CHECK (sender_id = auth.uid() OR public.is_admin(auth.uid()));

CREATE POLICY "Users can update their own notifications"
  ON public.notifications FOR UPDATE
  TO authenticated
  USING (recipient_id = auth.uid());

-- Audit Logs table (read-only for most users)
CREATE POLICY "Admins can view audit logs"
  ON public.audit_logs FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "System can insert audit logs"
  ON public.audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- System Logs table (admin only)
CREATE POLICY "Admins can view system logs"
  ON public.system_logs FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "System can insert logs"
  ON public.system_logs FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- System Settings table (super admin only)
CREATE POLICY "Super admins can manage system settings"
  ON public.system_settings FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'super_admin'));

-- Data Backups table (super admin only)
CREATE POLICY "Super admins can manage backups"
  ON public.data_backups FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'super_admin'));

-- Features table
CREATE POLICY "Admins can view features"
  ON public.features FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "Super admins can manage features"
  ON public.features FOR ALL
  TO authenticated
  USING (public.has_role(auth.uid(), 'super_admin'));

-- College Features table
CREATE POLICY "College users can view their college features"
  ON public.college_features FOR SELECT
  TO authenticated
  USING (public.has_college_access(auth.uid(), college_id));

CREATE POLICY "Admins can manage college features"
  ON public.college_features FOR ALL
  TO authenticated
  USING (public.is_admin(auth.uid()));

-- Feature Change Logs table
CREATE POLICY "Admins can view feature change logs"
  ON public.feature_change_logs FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "System can insert feature change logs"
  ON public.feature_change_logs FOR INSERT
  TO authenticated
  WITH CHECK (changed_by = auth.uid() OR public.is_admin(auth.uid()));

-- Exam Statistics table
CREATE POLICY "College users can view their college exam stats"
  ON public.exam_statistics FOR SELECT
  TO authenticated
  USING (public.has_college_access(auth.uid(), college_id));

CREATE POLICY "Admins can view all exam statistics"
  ON public.exam_statistics FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "System can manage exam statistics"
  ON public.exam_statistics FOR ALL
  TO authenticated
  USING (public.is_admin(auth.uid()));

-- Sessions table
CREATE POLICY "Users can view their own sessions"
  ON public.sessions FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view all sessions"
  ON public.sessions FOR SELECT
  TO authenticated
  USING (public.is_admin(auth.uid()));

CREATE POLICY "Users can manage their own sessions"
  ON public.sessions FOR ALL
  TO authenticated
  USING (user_id = auth.uid());

-- Streams table
CREATE POLICY "Admins can manage streams"
  ON public.streams FOR ALL
  TO authenticated
  USING (public.is_admin(auth.uid()));