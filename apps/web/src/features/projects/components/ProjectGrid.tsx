'use client';
import { motion } from 'framer-motion';
import { Server, Activity, ArrowRight } from 'lucide-react';

const MOCK_PROJECTS = [
  { id: '1', name: 'Vendor OS Prod', status: 'Healthy', stack: 'Node.js / React' },
  { id: '2', name: 'Pharmacy Sync Layer', status: 'Building', stack: 'Go / Next.js' },
  { id: '3', name: 'Legacy Auth Gateway', status: 'Offline', stack: 'Express' },
];

export function ProjectGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {MOCK_PROJECTS.map((project, idx) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1, duration: 0.4 }}
          className="glass glass-hover p-6 rounded-2xl cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-400 group-hover:bg-indigo-500/20 transition-all">
              <Server className="w-6 h-6" />
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
              project.status === 'Healthy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
              project.status === 'Building' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
              'bg-red-500/10 text-red-400 border-red-500/20'
            }`}>
              {project.status}
            </span>
          </div>
          
          <h3 className="text-xl font-heading font-bold text-white mb-1">{project.name}</h3>
          <p className="text-gray-400 text-sm mb-6 flex items-center space-x-2">
            <Activity className="w-4 h-4" />
            <span>{project.stack}</span>
          </p>
          
          <div className="flex justify-end">
            <button className="text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1 text-sm font-semibold">
              <span>Manage</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
