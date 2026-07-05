import { ProjectGrid } from '../../../features/projects/components/ProjectGrid';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold text-white mb-2">Projects</h1>
        <p className="text-gray-400">Manage and deploy your distributed microservices.</p>
      </div>
      
      <ProjectGrid />
    </div>
  );
}
