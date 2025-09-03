const express = require('express');
const path = require('path');
const GitHubAPI = require('./github-api');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Initialize GitHub API client
const github = new GitHubAPI(process.env.GITHUB_TOKEN);

// API Routes
app.get('/api/projects', async (req, res) => {
  try {
    const username = req.query.username || 'octocat';
    const repos = await github.getUserRepos(username);
    
    // Transform repos data for frontend
    const projects = repos.map(repo => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      html_url: repo.html_url,
      language: repo.language,
      stargazers_count: repo.stargazers_count,
      forks_count: repo.forks_count,
      updated_at: repo.updated_at,
      topics: repo.topics || []
    }));
    
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

app.get('/api/user/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const userDetails = await github.getUserDetails(username);
    res.json(userDetails);
  } catch (error) {
    console.error('Error fetching user details:', error);
    res.status(500).json({ error: 'Failed to fetch user details' });
  }
});

app.get('/api/repos/:owner/:repo', async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const repoDetails = await github.getRepoDetails(owner, repo);
    const languages = await github.getRepoLanguages(owner, repo);
    
    res.json({
      ...repoDetails,
      languages
    });
  } catch (error) {
    console.error('Error fetching repository details:', error);
    res.status(500).json({ error: 'Failed to fetch repository details' });
  }
});

app.get('/api/languages/:owner/:repo', async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const languages = await github.getRepoLanguages(owner, repo);
    res.json(languages);
  } catch (error) {
    console.error('Error fetching repository languages:', error);
    res.status(500).json({ error: 'Failed to fetch repository languages' });
  }
});

app.get('/api/search', async (req, res) => {
  try {
    const { query, sort = 'stars', order = 'desc', page = 1, perPage = 30 } = req.query;
    
    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }
    
    const searchResults = await github.searchRepositories(
      query, 
      sort, 
      order, 
      parseInt(page), 
      parseInt(perPage)
    );
    
    res.json(searchResults);
  } catch (error) {
    console.error('Error searching repositories:', error);
    res.status(500).json({ error: 'Failed to search repositories' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Serve the main HTML file for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});