export interface GitHubUser {
  login: string;
  id: number;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  location: string | null;
  company: string | null;
  blog: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  watchers_count: number;
  default_branch: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  topics: string[];
  homepage: string | null;
  size: number;
  archived: boolean;
  disabled: boolean;
  license: {
    key: string;
    name: string;
    spdx_id: string;
    url: string | null;
  } | null;
}

export interface GitHubLanguageStats {
  [language: string]: number;
}

export interface RepositoryStats {
  totalStars: number;
  totalForks: number;
  totalRepos: number;
  languages: { [key: string]: number };
  languageDistribution: { name: string; value: number; color: string }[];
  topRepos: GitHubRepository[];
  recentActivity: { date: string; count: number }[];
}

export interface FilterOptions {
  language?: string;
  topic?: string;
  sortBy?: 'stars' | 'updated' | 'created' | 'name';
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

export type Theme = 'light' | 'dark';

export interface ProjectCardProps {
  project: GitHubRepository;
  featured?: boolean;
}

export interface ChartData {
  name: string;
  value: number;
  color?: string;
}