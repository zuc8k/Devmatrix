import { useState, useEffect } from 'react';
import { fetchGitHubRepo, GitHubRepoData } from '../services/githubApi';

export const useGitHubRepo = (repoUrl: string | undefined) => {
  const [data, setData] = useState<GitHubRepoData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!repoUrl) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const repoData = await fetchGitHubRepo(repoUrl);
        if (isMounted) setData(repoData);
      } catch (err: any) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [repoUrl]);

  return { data, isLoading, error };
};