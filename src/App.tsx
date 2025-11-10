import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Home from "./pages/Home";
import Materials from "./pages/Materials";
import Flashcards from "./pages/Flashcards";
import AITutor from "./pages/AITutor";
import Notes from "./pages/Notes";
import Quizzes from "./pages/Quizzes";
import Profile from "./pages/Profile";
import Auth from "./pages/Auth";
import Navigation from "./components/Navigation";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <ThemeProvider>
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route path="/" element={<ProtectedRoute><Home /><Navigation /></ProtectedRoute>} />
            <Route path="/materials" element={<ProtectedRoute><Materials /><Navigation /></ProtectedRoute>} />
            <Route path="/flashcards" element={<ProtectedRoute><Flashcards /><Navigation /></ProtectedRoute>} />
            <Route path="/tutor" element={<ProtectedRoute><AITutor /><Navigation /></ProtectedRoute>} />
            <Route path="/notes" element={<ProtectedRoute><Notes /><Navigation /></ProtectedRoute>} />
            <Route path="/quizzes" element={<ProtectedRoute><Quizzes /><Navigation /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /><Navigation /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </ThemeProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
