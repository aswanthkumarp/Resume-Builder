import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeContext';
import { ResumeProvider } from '@/context/ResumeContext';
import Home from '@/pages/Home';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { ResumeForm } from '@/features/form/ResumeForm';
import { ResumePreview } from '@/features/preview/ResumePreview';

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <ResumeProvider>
        <Router>
          <div className="min-h-screen bg-background text-foreground transition-colors duration-300 flex flex-col">
            <header className="p-4 border-b flex justify-between items-center backdrop-blur-sm bg-background/80 sticky top-0 z-50">
              <h2
                className="text-2xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent cursor-pointer"
                onClick={() => (window.location.href = '/')}
              >
                ResumeBuilder
              </h2>
              <div className="flex items-center gap-4">
                <ThemeToggle />
              </div>
            </header>
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/form" element={<ResumeForm />} />
                <Route path="/preview" element={<ResumePreview />} />
              </Routes>
            </main>
          </div>
        </Router>
      </ResumeProvider>
    </ThemeProvider>
  );
}

export default App;
