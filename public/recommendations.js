// Recommendation system for GitHub projects
class ProjectRecommender {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.userInterests = [];
    this.recommendedProjects = [];
  }

  // Set user interests based on their projects
  setUserInterests(interests) {
    this.userInterests = interests;
  }

  // Generate recommendations based on user interests
  generateRecommendations(allProjects) {
    // Simple recommendation algorithm based on tags/interests
    const recommendations = allProjects
      .map(project => {
        // Calculate relevance score based on matching topics
        const matchingTopics = project.topics.filter(topic => 
          this.userInterests.includes(topic)
        ).length;
        
        // Calculate score based on stars and matching topics
        const score = (project.stargazers_count || 0) * 0.1 + matchingTopics * 10;
        
        return {
          ...project,
          relevanceScore: score
        };
      })
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, 5); // Top 5 recommendations
    
    this.recommendedProjects = recommendations;
    this.renderRecommendations();
    return recommendations;
  }

  // Render recommended projects
  renderRecommendations() {
    if (this.recommendedProjects.length === 0) {
      this.container.innerHTML = '<p>No recommendations available at the moment.</p>';
      return;
    }

    const recommendationsHTML = this.recommendedProjects.map(project => `
      <div class="recommended-project">
        <h3><a href="${project.html_url}" target="_blank">${project.name}</a></h3>
        <p>${project.description || 'No description available.'}</p>
        <div class="project-meta">
          <span class="stars">⭐ ${project.stargazers_count || 0}</span>
          <span class="language">${project.language || 'Unknown'}</span>
        </div>
      </div>
    `).join('');

    this.container.innerHTML = `
      <div class="recommendations-list">
        ${recommendationsHTML}
      </div>
    `;
  }

  // Load recommendations from API
  async loadRecommendations(username) {
    try {
      // In a real implementation, this would call your backend API
      // For now, we'll use sample data
      
      // Sample projects data
      const sampleProjects = [
        {
          id: 1,
          name: "React Project Template",
          description: "A modern React project template with best practices",
          html_url: "https://github.com/example/react-template",
          stargazers_count: 1200,
          language: "JavaScript",
          topics: ["react", "javascript", "template"]
        },
        {
          id: 2,
          name: "Node.js API Boilerplate",
          description: "Scalable Node.js API boilerplate with authentication",
          html_url: "https://github.com/example/node-api-boilerplate",
          stargazers_count: 800,
          language: "JavaScript",
          topics: ["nodejs", "api", "boilerplate"]
        },
        {
          id: 3,
          name: "Python Data Science Toolkit",
          description: "Collection of data science tools and examples in Python",
          html_url: "https://github.com/example/python-ds-toolkit",
          stargazers_count: 2450,
          language: "Python",
          topics: ["python", "data-science", "machine-learning"]
        }
      ];

      // Sample user interests
      this.setUserInterests(["javascript", "react", "nodejs", "api"]);
      
      // Generate recommendations
      this.generateRecommendations(sampleProjects);
    } catch (error) {
      console.error('Error loading recommendations:', error);
      this.container.innerHTML = '<p>Failed to load recommendations.</p>';
    }
  }
}

// Initialize recommender when page loads
document.addEventListener('DOMContentLoaded', () => {
  const recommender = new ProjectRecommender('recommendations-container');
  
  // Load sample recommendations
  recommender.loadRecommendations('sampleUser');
});