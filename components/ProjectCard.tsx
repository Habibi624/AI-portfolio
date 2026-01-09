
import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:bg-background-dark border border-gray-100 dark:border-gray-800 h-full">
      <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100">
        <div 
          className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
          style={{ backgroundImage: `url("${project.image}")` }}
          aria-label={project.title}
        ></div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex gap-2 flex-wrap">
          {project.tags.map((tag, idx) => (
            <span 
              key={idx}
              className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
                idx % 2 === 0 
                  ? 'bg-blue-50 text-blue-700 ring-blue-700/10 dark:bg-blue-400/10 dark:text-blue-400' 
                  : 'bg-orange-50 text-orange-700 ring-orange-600/20 dark:bg-orange-400/10 dark:text-orange-400'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-bold text-text-main group-hover:text-primary dark:text-white dark:group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="mt-3 text-sm text-text-muted dark:text-gray-400 line-clamp-3 leading-relaxed">
          {project.description}
        </p>
        <div className="mt-auto pt-5 border-t border-gray-100 dark:border-gray-800 flex items-center text-sm font-bold text-primary">
          {project.linkText}
          <span className="material-symbols-outlined ml-1 text-[18px] transition-transform group-hover:translate-x-1">
            arrow_forward
          </span>
        </div>
      </div>
    </div>
  );
};
