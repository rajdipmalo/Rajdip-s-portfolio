export interface Project {
  id: string;
  title: string;
  description: string;
  url: string;
  github: string;
  techStack: string[];
}

export interface ContactSubmission {
  name: string;
  email: string;
  message: string;
}