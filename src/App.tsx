import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "@/components/Layout";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Exams from "./pages/Exams";
import Practice from "./pages/Practice";
import AIAssessment from "./pages/AIAssessment";
import LSRW from "./pages/LSRW";
import Results from "./pages/Results";
import Notifications from "./pages/Notifications";
import Courses from "./pages/Courses";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import ExamPlatform from "./components/ExamPlatform";
import ExamHistory from "./components/ExamHistory";
import PracticeExamPlatform from "./components/PracticeExamPlatform";
import CodingEnvironment from "./components/CodingEnvironment";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/exam-platform/:examId" element={<ExamPlatform />} />
          <Route path="/practice-platform/:testId" element={<PracticeExamPlatform />} />
          <Route path="/exam-history/:examId" element={<ExamHistory />} />
          <Route path="/coding-environment/:questionId" element={<CodingEnvironment />} />
          <Route path="/" element={<Layout><Dashboard /></Layout>} />
          <Route path="/exams" element={<Layout><Exams /></Layout>} />
          <Route path="/practice" element={<Layout><Practice /></Layout>} />
          <Route path="/ai-assessment" element={<Layout><AIAssessment /></Layout>} />
          <Route path="/lsrw" element={<Layout><LSRW /></Layout>} />
          <Route path="/results" element={<Layout><Results /></Layout>} />
          <Route path="/notifications" element={<Layout><Notifications /></Layout>} />
          <Route path="/courses" element={<Layout><Courses /></Layout>} />
          <Route path="/profile" element={<Layout><Profile /></Layout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
