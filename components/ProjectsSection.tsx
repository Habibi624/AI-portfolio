
import React from 'react';
import { ProjectCard } from './ProjectCard.tsx';
import { PROJECTS } from '../constants.tsx';

export const ProjectsSection: React.FC = () => {
  return (
    <section id="work" className="bg-surface-light dark:bg-white/5 py-24">
      <div className="mx-auto w-full max-w-[1920px] px-8 lg:px-12 xl:px-16">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-text-main dark:text-white">Selected Projects</h2>
            <p className="mt-3 text-lg text-text-muted dark:text-gray-400">A showcase of my recent academic and personal work.</p>
          </div>
          <a className="inline-flex items-center gap-2 text-base font-medium text-primary hover:text-secondary transition-colors" href="#">
            View all projects
            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
          </a>
        </div>
        
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
