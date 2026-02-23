import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/app/components/theme-provider";
import { Navigation } from "@/app/components/Navigation";
import { LandingPage } from "@/app/pages/LandingPage";
import { QuizPage } from "@/app/pages/QuizPage";
import { DashboardPage } from "@/app/pages/DashboardPage";
import { ComparePage } from "@/app/pages/ComparePage";
import { AboutPage } from "@/app/pages/AboutPage";
import { ProfilePage } from "@/app/pages/ProfilePage";
import { Toaster } from "@/app/components/ui/sonner";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Navigation />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
          <Toaster />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
