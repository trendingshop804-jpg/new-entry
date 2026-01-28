
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PortfolioItem {
  id: string;
  category: string;
  title: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface DesignIdea {
  conceptName: string;
  layoutDescription: string;
  colorPalette: string[];
  visualVibe: string;
}
