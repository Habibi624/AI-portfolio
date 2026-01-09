
import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t border-surface-light bg-white dark:bg-background-dark dark:border-white/10">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col items-center justify-between gap-8 px-8 py-10 lg:px-12 xl:px-16 sm:flex-row">
        <p className="text-base text-text-muted dark:text-gray-500">
          © {currentYear} Alex Design. All rights reserved.
        </p>
        
        <div className="flex gap-8">
          <SocialLink 
            href="https://twitter.com" 
            icon="https://lh3.googleusercontent.com/aida-public/AB6AXuCXOR420qRyiZ60GtIg2eaEi3xfdwQirxJXAuhF9wvllXUwxPwVS-Au7T2A95HO0zGZFL-cBn09ROUT_4NkSWghKvY2PSLy_aJZ9ErSxjhaqNCmpkUrrkwAxskqOo2VdDk4DeS56pocZ-BDhFqHq8LlrAhPtUqd6mFIYLbZnEU7JuhvJ0eMM106k-DWSowJVopbN8BsjeyMqvFdM0d8DlgWFIEWLqmzp7DTy_YBz6kMZMo6mZEXCuPWy53u3ZjB1LNbCi3xJUNsMVQb"
            alt="Twitter"
          />
          <SocialLink 
            href="https://linkedin.com" 
            icon="https://lh3.googleusercontent.com/aida-public/AB6AXuBUOapiTBw5uoHSyOFIiokY1aa6V0vOOEUG2mAfYRAixR7s8O9kmb8K_ZZc8_RgThMFBNCHhKLlh0V0qhSx0FDylxy1RGo1pywivAFq9xO-2Q3wjhMAQ0ahTB_NmfH6GUZtahmIUxmDiz0NGMf63N0E1OdpxXSlGEfa6dGebdnF_LN9nEHFBm4Hbv3EUNVS2go1FA6SbILCvpMMACPQmLA7jVjh-b_zjqu4uy9qkGN4FC87GGKx6WdhmlSqT4WkTDQxcGq-wvkTlDS2"
            alt="LinkedIn"
          />
          <SocialLink 
            href="https://github.com" 
            icon="https://lh3.googleusercontent.com/aida-public/AB6AXuC_ZeKboTuEyP-SvccmZ3WphF2kO5zK8PNlFTBB9mSz2DusKiJv_6awDQijwtrq24rL_nc2m3z-Bwb4OC4gVdXw9HbuEhArCkXC9W9tiM1K9S19qkvElimEmJxuqfnPapv43-U8ISVllITLoCetAlbin5yLepuXEZ3jIz57AkzTblUI1znwHw18Jz4U1L8vZ7lj_3h2_T1V_UGLiiocw0Yn0qsl3sCw4w2M3bL2kH3lD3GLKO7_Bm5sr_asZ6H4ZE4JshmPnsUGi7T0"
            alt="GitHub"
          />
          <a 
            className="text-text-muted hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-all transform hover:scale-110" 
            href="mailto:hello@alex.design"
            aria-label="Email"
          >
            <span className="material-symbols-outlined text-[24px]">mail</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

const SocialLink: React.FC<{ href: string; icon: string; alt: string }> = ({ href, icon, alt }) => (
  <a 
    href={href}
    className="text-text-muted hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-all transform hover:scale-110"
    target="_blank"
    rel="noopener noreferrer"
    aria-label={alt}
  >
    <img 
      alt={alt} 
      className="h-6 w-6 opacity-70 hover:opacity-100 grayscale hover:grayscale-0 dark:invert dark:hover:invert-0 transition-all" 
      src={icon} 
    />
  </a>
);
