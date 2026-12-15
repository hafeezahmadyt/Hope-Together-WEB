import React, { useState, useEffect } from 'react';
import { FolderKanban, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projectService } from '../services/projectService';
import { AdminProject } from '../types/admin';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';

export const ProjectsPreview: React.FC = () => {
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [selectedProject, setSelectedProject] = useState<AdminProject | null>(null);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        const all = await projectService.getProjects();
        if (isMounted) {
          setProjects(all.filter((p) => p.status !== 'Draft').slice(0, 3));
        }
      } catch {}
    };
    load();

    const handleUpdate = () => load();
    window.addEventListener('hope_together_projects_changed', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      isMounted = false;
      window.removeEventListener('hope_together_projects_changed', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  if (projects.length === 0) return null;

  return (
    <section className="py-20 bg-[#FAF9F6] border-t border-slate-200/60">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-slate-200/70">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FolderKanban className="w-4 h-4 text-[#16A34A]" />
              <span className="text-xs uppercase tracking-[0.25em] text-slate-400 font-semibold">
                Field Initiatives
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-light text-slate-900 tracking-tight">
              Our Projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1D70B8] hover:text-blue-700 transition-colors group"
          >
            <span>Explore All Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              isAdmin={false}
              onViewDetails={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        isAdmin={false}
      />
    </section>
  );
};
