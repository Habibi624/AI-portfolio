
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative mx-auto w-full max-w-[1920px] px-8 py-24 lg:px-12 lg:py-40 xl:px-16 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute right-[10%] top-20 -z-10 h-96 w-96 translate-x-1/2 rounded-full bg-primary/10 blur-[100px] animate-pulse-slow"></div>
      <div className="absolute left-10 bottom-10 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-secondary/10 blur-[80px]"></div>
      <div className="absolute right-[25%] top-[15%] hidden h-16 w-16 rounded-full border-4 border-secondary/20 lg:block animate-pulse"></div>
      <div className="absolute left-[45%] bottom-[20%] hidden h-10 w-10 rotate-45 bg-primary/20 lg:block"></div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-8 max-w-4xl">
          <h1 className="text-5xl font-extrabold tracking-tight text-text-main dark:text-white lg:text-7xl xl:text-8xl leading-tight">
            Hello, I'm <span className="text-primary relative inline-block">
              Alex
              <svg className="absolute -bottom-4 left-0 w-full h-4 text-secondary/30" preserveAspectRatio="none" viewBox="0 0 100 10">
                <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="8"></path>
              </svg>
            </span>.
          </h1>
          <p className="text-lg text-text-muted dark:text-gray-300 xl:text-2xl leading-relaxed max-w-2xl">
            A product design student crafting digital experiences that solve real problems. I explore the intersection of design and technology with a focus on user-centric solutions.
          </p>
          <div className="mt-6 flex flex-wrap gap-5">
            <button className="flex items-center gap-3 rounded-xl bg-primary px-8 py-4 text-lg font-bold text-white shadow-xl shadow-primary/25 transition-all hover:bg-primary/90 hover:-translate-y-1">
              See My Work
              <span className="material-symbols-outlined text-[24px]">arrow_downward</span>
            </button>
            <button className="flex items-center gap-3 rounded-xl border border-surface-light bg-white px-8 py-4 text-lg font-medium text-text-main shadow-sm transition-all hover:bg-surface-light hover:-translate-y-1 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10">
              Download Resume
              <span className="material-symbols-outlined text-[24px]">download</span>
            </button>
          </div>
        </div>

        {/* Visual Mockup Area */}
        <div className="hidden lg:flex justify-center items-center relative">
          <div className="relative w-full aspect-square max-w-lg">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-3xl opacity-60"></div>
            <div className="relative z-10 w-full h-full rounded-2xl border border-surface-light bg-white/50 backdrop-blur-sm shadow-2xl p-6 transform rotate-3 hover:rotate-0 transition-all duration-500">
              <div className="w-full h-full bg-surface-light dark:bg-slate-800 rounded-xl overflow-hidden relative border border-white/20">
                {/* Mockup UI Elements */}
                <div className="absolute top-4 left-4 right-4 h-4 bg-gray-200 dark:bg-slate-700 rounded-full w-1/3"></div>
                <div className="absolute top-12 left-4 right-4 bottom-4 bg-white dark:bg-slate-900 rounded-lg shadow-sm p-4 grid grid-cols-2 gap-4">
                  <div className="bg-primary/10 rounded h-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-4xl opacity-50">auto_awesome</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-100 dark:bg-slate-800 rounded w-full"></div>
                    <div className="h-4 bg-gray-100 dark:bg-slate-800 rounded w-3/4"></div>
                    <div className="h-20 bg-gray-100 dark:bg-slate-800 rounded w-full mt-4"></div>
                    <div className="h-8 bg-primary/20 rounded w-full mt-2"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-secondary/10 rounded-full blur-2xl z-0"></div>
            <div className="absolute -left-12 top-10 w-16 h-16 bg-primary/10 rounded-lg rotate-12 blur-sm z-0"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
