'use client';

export function TopNav() {
  return (
    <header className="h-16 border-b border-white/10 glass sticky top-0 z-50 flex items-center px-8 justify-between">
      <div className="flex items-center space-x-4">
        <h2 className="text-lg font-heading font-semibold text-white">Project Dashboard</h2>
      </div>
      <div className="flex items-center space-x-4">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-500 border-2 border-white/20 shadow-lg" />
      </div>
    </header>
  );
}
