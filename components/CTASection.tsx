
import React from 'react';

export const CTASection: React.FC = () => {
  return (
    <section id="contact" className="mx-auto w-full max-w-[1920px] px-8 py-24 lg:px-12 xl:px-16">
      <div className="relative overflow-hidden rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-white/5 p-12 text-center sm:p-24 shadow-sm">
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 h-64 w-64 rounded-full bg-secondary/10 blur-[80px]"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 h-64 w-64 rounded-full bg-primary/10 blur-[80px]"></div>
        
        <div className="relative z-10 mx-auto max-w-3xl">
          <h2 className="text-4xl font-bold tracking-tight text-text-main dark:text-white sm:text-5xl">
            Interested in working together?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-text-muted dark:text-gray-300 leading-relaxed">
            I'm currently open to new opportunities, internships, and collaborations. Let's create something meaningful together.
          </p>
          <div className="mt-10 flex justify-center gap-6">
            <button className="inline-flex items-center justify-center rounded-xl bg-primary px-10 py-4 text-lg font-bold text-white shadow-xl shadow-primary/25 transition-all hover:bg-primary/90 hover:-translate-y-1 active:scale-95">
              Get in Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
