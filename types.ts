
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  linkText: string;
  category: string;
}

export enum SectionId {
  ABOUT = 'about',
  WORK = 'work',
  RESUME = 'resume',
  CONTACT = 'contact'
}
