import { useQuery } from '@tanstack/react-query';
import { githubService, GitHubRepository } from '../services/github';

export function useGitHubRepositories() {
  return useQuery({
    queryKey: ['github-repos'],
    queryFn: async () => {
      const repos = await githubService.getUserRepositories();
      // Filter out forks and archived repos
      return repos.filter(repo => !repo.fork && !repo.archived);
    },
    staleTime: 1000 * 60 * 30, // 30 minutes
    retry: 2,
  });
}

export function useGitHubUser(username: string = 'JasonRobertDestiny') {
  return useQuery({
    queryKey: ['github-user', username],
    queryFn: () => githubService.getUserProfile(username),
    staleTime: 1000 * 60 * 60, // 1 hour
    retry: 2,
  });
}

export function useRepositoryStats() {
  return useQuery({
    queryKey: ['github-stats'],
    queryFn: async () => {
      const repos = await githubService.getUserRepositories();
      const filteredRepos = repos.filter(repo => !repo.fork && !repo.archived);
      return githubService.calculateRepositoryStats(filteredRepos);
    },
    staleTime: 1000 * 60 * 30, // 30 minutes
    retry: 2,
  });
}