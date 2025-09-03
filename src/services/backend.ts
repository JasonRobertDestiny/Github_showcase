import { useQuery } from '@tanstack/react-query';
import { GitHubRepository } from '../types/github';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

// 使用后端 API 获取仓库列表
const fetchRepositoriesFromBackend = async (username: string = 'JasonRobertDestiny'): Promise<GitHubRepository[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/projects?username=${username}`);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    const result: ApiResponse<GitHubRepository[]> = await response.json();
    
    if (result.error) {
      throw new Error(result.error);
    }
    
    return result.data || [];
  } catch (error) {
    console.error('Error fetching repositories from backend:', error);
    throw error;
  }
};

// 使用后端 API 获取用户详情
const fetchUserFromBackend = async (username: string = 'JasonRobertDestiny') => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/user/${username}`);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    const result = await response.json();
    
    if (result.error) {
      throw new Error(result.error);
    }
    
    return result;
  } catch (error) {
    console.error('Error fetching user from backend:', error);
    throw error;
  }
};

// 搜索仓库
const searchRepositoriesFromBackend = async (query: string, options: {
  sort?: string;
  order?: string;
  page?: number;
  perPage?: number;
} = {}) => {
  try {
    const params = new URLSearchParams({
      query,
      sort: options.sort || 'stars',
      order: options.order || 'desc',
      page: (options.page || 1).toString(),
      perPage: (options.perPage || 30).toString(),
    });
    
    const response = await fetch(`${API_BASE_URL}/api/search?${params}`);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    const result = await response.json();
    
    if (result.error) {
      throw new Error(result.error);
    }
    
    return result;
  } catch (error) {
    console.error('Error searching repositories from backend:', error);
    throw error;
  }
};

// React Query hooks
export function useBackendRepositories(username?: string) {
  return useQuery({
    queryKey: ['backend-repos', username],
    queryFn: () => fetchRepositoriesFromBackend(username),
    staleTime: 1000 * 60 * 30, // 30 minutes
    retry: 2,
  });
}

export function useBackendUser(username?: string) {
  return useQuery({
    queryKey: ['backend-user', username],
    queryFn: () => fetchUserFromBackend(username),
    staleTime: 1000 * 60 * 60, // 1 hour
    retry: 2,
  });
}

export function useBackendSearch(query: string, options?: {
  sort?: string;
  order?: string;
  page?: number;
  perPage?: number;
}) {
  return useQuery({
    queryKey: ['backend-search', query, options],
    queryFn: () => searchRepositoriesFromBackend(query, options),
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 2,
    enabled: !!query && query.length > 2, // Only search when query has at least 3 characters
  });
}

// 健康检查
export async function checkBackendHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/health`);
    return response.ok;
  } catch {
    return false;
  }
}