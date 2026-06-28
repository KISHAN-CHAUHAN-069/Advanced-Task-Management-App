import { TaskBoard } from '../components/TaskBoard';
import { Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-10 px-4 md:px-8 lg:px-12 overflow-x-hidden font-sans">
      
      {/* Main Content Area */}
      <main className="w-full max-w-7xl flex flex-col gap-8 z-10">
        
        {/* App Title Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-900">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-slate-900 border border-slate-800 rounded-xl text-indigo-400">
                <Sparkles className="h-5 w-5" />
              </div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-100">
                ZenithTask
              </h1>
            </div>
            <p className="text-xs text-slate-400 mt-1.5 tracking-wide">
              Manage your project tasks with dynamic priority streams and real-time synchronization.
            </p>
          </div>
          
          {/* Subtle logo/branding details */}
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest bg-slate-900 border border-slate-850 px-3 py-1.5 rounded-full">
              v1.0.0 Stable
            </span>
          </div>
        </header>

        {/* Task Board Dashboard */}
        <TaskBoard />

      </main>

      {/* Footer */}
      <footer className="w-full max-w-7xl mt-16 pt-6 border-t border-slate-900/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 z-10">
        <p>© 2026 ZenithTask App. Created with Next.js, Tailwind CSS and Lucide Icons.</p>
        <p className="flex items-center gap-2">
          <span>Responsive Layout</span>
          <span className="w-1 h-1 bg-slate-700 rounded-full" />
          <span>Local Persistence</span>
        </p>
      </footer>
    </div>
  );
}
