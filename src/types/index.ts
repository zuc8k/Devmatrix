export interface Library {
  id: string;
  name: string;
  description: string;
  language: string;
  category: string;
  stars: string;
  forks: string;
  url: string;
  docsUrl: string;
  tags: string[];
  license: string;
  lastUpdated: string;
}

export type SortOption = 'stars' | 'name' | 'updated';