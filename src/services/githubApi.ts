import axios from 'axios';

const githubClient = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Accept: 'application/vnd.github.v3+json',
    // Use token if available in environment variables
    ...(import.meta.env.VITE_GITHUB_TOKEN && {
      Authorization: `Bearer ${import.meta.env.VITE_GITHUB_TOKEN}`,
    }),
  },
});

export interface GitHubRepoData {
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  watchers_count: number;
  language: string;
  updated_at: string;
  pushed_at: string;
  html_url: string;
  description: string;
  license: { name: string } | null;
}

export const fetchGitHubRepo = async (repoUrl: string): Promise<GitHubRepoData> => {
  try {
    // Extract "owner/repo" from URL (e.g., "https://github.com/facebook/react" -> "facebook/react")
    const match = repoUrl.match(/github\.com\/([^/]+\/[^/]+)/);
    if (!match) throw new Error('Invalid GitHub URL provided.');
    
    const repoPath = match[1].replace(/\.git$/, ''); // Remove .git if present
    
    const response = await githubClient.get(`/repos/${repoPath}`);
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 403) {
      throw new Error('GitHub API rate limit exceeded. Please try again later or add a VITE_GITHUB_TOKEN.');
    }
    if (error.response?.status === 404) {
      throw new Error('Repository not found on GitHub.');
    }
    throw new Error(error.message || 'Failed to fetch GitHub data.');
  }
};