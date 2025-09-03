import React from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/projects/ProjectCard';
import { useBackendRepositories } from '../services/backend';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';

export function Showcase() {
  const [filters, setFilters] = React.useState({
    language: '',
    sortBy: 'stars' as 'stars' | 'updated' | 'created',
    search: '',
    category: 'all' as 'all' | 'popular' | 'recent' | 'featured'
  });

  const { data: repositories, isLoading, error } = useBackendRepositories();

  const filteredRepositories = React.useMemo(() => {
    if (!repositories) return [];
    
    let filtered = [...repositories];

    // Apply category filter
    if (filters.category === 'popular') {
      filtered = filtered.filter(repo => repo.stargazers_count > 100);
    } else if (filters.category === 'featured') {
      filtered = filtered.filter(repo => repo.name === 'MeetSpot' || repo.stargazers_count > 200);
    } else if (filters.category === 'recent') {
      filtered.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
      filtered = filtered.slice(0, 6);
    }

    // Filter by language
    if (filters.language) {
      filtered = filtered.filter(repo => repo.language === filters.language);
    }

    // Filter by search
    if (filters.search) {
      filtered = filtered.filter(repo => 
        repo.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        repo.description?.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Sort
    switch (filters.sortBy) {
      case 'stars':
        filtered.sort((a, b) => b.stargazers_count - a.stargazers_count);
        break;
      case 'updated':
        filtered.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
        break;
      case 'created':
        filtered.sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
        break;
    }

    return filtered;
  }, [repositories, filters]);

  const languages = React.useMemo(() => {
    if (!repositories) return [];
    return Array.from(new Set(repositories.map(repo => repo.language).filter(Boolean)));
  }, [repositories]);

  const categories = [
    { key: 'all', label: 'All Projects' },
    { key: 'popular', label: 'Popular (>100 stars)' },
    { key: 'featured', label: 'Featured' },
    { key: 'recent', label: 'Recent Updates' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-github-dark via-github-dark-secondary to-github-dark text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Project Showcase</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
              Explore my complete collection of open-source projects, contributions, and experiments. 
              Each project represents my passion for creating innovative solutions and learning new technologies.
            </p>
            
            {/* Stats */}
            {repositories && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
                <div className="bg-github-dark-secondary p-6 rounded-xl text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">{repositories.length}</div>
                  <div className="text-gray-400">Total Projects</div>
                </div>
                <div className="bg-github-dark-secondary p-6 rounded-xl text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">
                    {repositories.reduce((sum, repo) => sum + repo.stargazers_count, 0)}
                  </div>
                  <div className="text-gray-400">GitHub Stars</div>
                </div>
                <div className="bg-github-dark-secondary p-6 rounded-xl text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">
                    {repositories.reduce((sum, repo) => sum + repo.forks_count, 0)}
                  </div>
                  <div className="text-gray-400">Total Forks</div>
                </div>
                <div className="bg-github-dark-secondary p-6 rounded-xl text-center">
                  <div className="text-3xl font-bold gradient-text mb-2">{languages.length}</div>
                  <div className="text-gray-400">Languages</div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Loading and Error States */}
      {isLoading && (
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      )}

      {error && (
        <div className="flex justify-center items-center h-64">
          <ErrorMessage 
            message="Failed to load projects. Please try again later." 
            onRetry={() => window.location.reload()}
          />
        </div>
      )}

      {/* Filters Section */}
      {repositories && (
        <section className="py-12 bg-github-dark-secondary/30">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <select
                  value={filters.category}
                  onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value as any }))}
                  className="bg-github-dark border border-github-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-github-blue"
                >
                  {categories.map(category => (
                    <option key={category.key} value={category.key}>{category.label}</option>
                  ))}
                </select>
                
                <select
                  value={filters.language}
                  onChange={(e) => setFilters(prev => ({ ...prev, language: e.target.value }))}
                  className="bg-github-dark border border-github-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-github-blue"
                >
                  <option value="">All Languages</option>
                  {languages.map(language => (
                    <option key={language} value={language}>{language}</option>
                  ))}
                </select>
                
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
                  className="bg-github-dark border border-github-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-github-blue"
                >
                  <option value="stars">Sort by Stars</option>
                  <option value="updated">Sort by Updated</option>
                  <option value="created">Sort by Created</option>
                </select>
                
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={filters.search}
                  onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                  className="bg-github-dark border border-github-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-github-blue"
                />
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Projects Grid */}
      {repositories && (
        <section className="py-20">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredRepositories.map((project, index) => (
                  <motion.div
                    key={project.name}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                  >
                    <ProjectCard 
                      project={project} 
                      featured={project.name === 'MeetSpot' || project.stargazers_count > 200}
                    />
                  </motion.div>
                ))}
              </div>

              {filteredRepositories.length === 0 && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="text-center py-12"
                >
                  <p className="text-gray-400 text-lg">No projects found matching your criteria.</p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold mb-4">
              <span className="gradient-text">Want to Collaborate?</span>
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://github.com/JasonRobertDestiny"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                View GitHub Profile
              </a>
              <a
                href="/"
                className="btn-secondary"
              >
                Back to Home
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}