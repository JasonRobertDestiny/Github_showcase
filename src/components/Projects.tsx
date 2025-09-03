import React from 'react';
import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import { ProjectCard } from './projects/ProjectCard';
import { useBackendRepositories } from '../services/backend';
import { LoadingSpinner } from './ui/LoadingSpinner';
import { ErrorMessage } from './ui/ErrorMessage';

export function Projects() {
  const [filters, setFilters] = React.useState({
    language: '',
    sortBy: 'stars' as 'stars' | 'updated' | 'created',
    search: '',
  });

  const { data: repositories, isLoading, error } = useBackendRepositories();

  const filteredRepositories = React.useMemo(() => {
    if (!repositories) return [];
    
    let filtered = [...repositories];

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

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">
            <span className="gradient-text">My Projects</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-6">
            A collection of my open-source projects and contributions. Each project represents 
            my passion for creating innovative solutions.
          </p>
          <div className="flex justify-center">
            <RouterLink
              to="/showcase"
              className="btn-primary"
            >
              View All Projects
            </RouterLink>
          </div>
        </motion.div>

        {/* Loading and Error States */}
        {isLoading && (
          <div className="flex justify-center items-center h-64">
            <LoadingSpinner />
          </div>
        )}

        {error && (
          <ErrorMessage 
            message="Failed to load projects. Please try again later." 
            onRetry={() => window.location.reload()}
          />
        )}

        {/* Stats */}
        {repositories && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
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
          </motion.div>
        )}

        {/* Filters */}
        {repositories && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <select
                value={filters.language}
                onChange={(e) => setFilters(prev => ({ ...prev, language: e.target.value }))}
                className="bg-github-dark-secondary border border-github-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-github-blue"
              >
                <option value="">All Languages</option>
                {languages.map(language => (
                  <option key={language} value={language}>{language}</option>
                ))}
              </select>
              <select
                value={filters.sortBy}
                onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
                className="bg-github-dark-secondary border border-github-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-github-blue"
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
                className="bg-github-dark-secondary border border-github-dark-border rounded-lg px-4 py-2 text-white focus:outline-none focus:border-github-blue flex-1"
              />
            </div>
          </motion.div>
        )}

        {/* Projects Grid */}
        {repositories && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredRepositories.slice(0, 6).map((project, index) => (
              <motion.div
                key={project.name}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <ProjectCard 
                  project={project} 
                  featured={index === 0 && filters.language === '' && filters.search === ''}
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        {repositories && filteredRepositories.length === 0 && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-12"
          >
            <p className="text-gray-400 text-lg">No projects found matching your criteria.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}