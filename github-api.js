// GitHub API helper functions
class GitHubAPI {
  constructor(token = null) {
    this.token = token;
    this.baseURL = 'https://api.github.com';
    this.headers = {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'GitHub-Project-Showcase'
    };
    
    if (this.token) {
      this.headers['Authorization'] = `token ${this.token}`;
    }
  }

  // Get user's public repositories
  async getUserRepos(username, page = 1, perPage = 30) {
    try {
      const response = await fetch(
        `${this.baseURL}/users/${username}/repos?sort=updated&per_page=${perPage}&page=${page}`,
        { headers: this.headers }
      );
      
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching user repositories:', error);
      throw error;
    }
  }

  // Get repository details
  async getRepoDetails(owner, repo) {
    try {
      const response = await fetch(
        `${this.baseURL}/repos/${owner}/${repo}`,
        { headers: this.headers }
      );
      
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`Error fetching repository details for ${owner}/${repo}:`, error);
      throw error;
    }
  }

  // Get repository languages
  async getRepoLanguages(owner, repo) {
    try {
      const response = await fetch(
        `${this.baseURL}/repos/${owner}/${repo}/languages`,
        { headers: this.headers }
      );
      
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`Error fetching repository languages for ${owner}/${repo}:`, error);
      throw error;
    }
  }

  // Get user details
  async getUserDetails(username) {
    try {
      const response = await fetch(
        `${this.baseURL}/users/${username}`,
        { headers: this.headers }
      );
      
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`Error fetching user details for ${username}:`, error);
      throw error;
    }
  }

  // Search repositories
  async searchRepositories(query, sort = 'stars', order = 'desc', page = 1, perPage = 30) {
    try {
      const response = await fetch(
        `${this.baseURL}/search/repositories?q=${encodeURIComponent(query)}&sort=${sort}&order=${order}&per_page=${perPage}&page=${page}`,
        { headers: this.headers }
      );
      
      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error searching repositories:', error);
      throw error;
    }
  }
}

module.exports = GitHubAPI;