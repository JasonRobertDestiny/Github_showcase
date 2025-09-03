import { motion } from 'framer-motion';
import { StarIcon, ArrowTopRightOnSquareIcon, CodeBracketIcon } from '@heroicons/react/24/outline';

interface GitHubRepository {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  homepage: string | null;
  updated_at: string;
}

interface ProjectCardProps {
  project: GitHubRepository;
  featured?: boolean;
}

const languageColors: { [key: string]: string } = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Java: '#b07219',
  'C++': '#f34b7d',
  'C#': '#239120',
  Go: '#00ADD8',
  Rust: '#dea584',
  Shell: '#89e051',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Swift: '#ffac45',
  Kotlin: '#A97BFF',
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const {
    name,
    description,
    html_url,
    language,
    stargazers_count,
    forks_count,
    topics,
    homepage,
    updated_at,
  } = project;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Updated today';
    if (diffDays <= 7) return `Updated ${diffDays} days ago`;
    if (diffDays <= 30) return `Updated ${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays <= 365) return `Updated ${Math.floor(diffDays / 30)} months ago`;
    return `Updated ${Math.floor(diffDays / 365)} years ago`;
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`project-card group cursor-pointer relative ${featured ? 'gradient-border' : ''}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
            <span className="gradient-text">{name}</span>
            {featured && (
              <span className="px-2 py-1 text-xs bg-github-blue/20 text-github-blue rounded-full">
                Featured
              </span>
            )}
          </h3>
          <p className="text-gray-400 text-sm mb-3 line-clamp-2">
            {description || 'No description available'}
          </p>
        </div>
        <div className="flex gap-3 ml-4">
          <motion.a
            href={html_url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 bg-github-blue hover:bg-github-blue/80 text-white rounded-lg transition-colors text-sm font-medium"
            aria-label="View on GitHub"
          >
            <CodeBracketIcon className="w-4 h-4" />
            View Code
          </motion.a>
          {homepage && (
            <motion.a
              href={homepage}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors text-sm font-medium"
              aria-label="View live demo"
            >
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              Live Demo
            </motion.a>
          )}
        </div>
      </div>

      {/* Language and Stats */}
      <div className="flex items-center justify-between mb-4">
        {language && (
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: languageColors[language] || '#586069' }}
            />
            <span className="text-sm text-gray-400">{language}</span>
          </div>
        )}
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-1">
            <StarIcon className="w-4 h-4" />
            <span>{stargazers_count}</span>
          </div>
          {forks_count > 0 && (
            <div className="flex items-center gap-1">
              <CodeBracketIcon className="w-4 h-4" />
              <span>{forks_count}</span>
            </div>
          )}
        </div>
      </div>

      {/* Topics */}
      {topics && topics.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {topics.slice(0, 3).map((topic: string) => (
              <span
                key={topic}
                className="px-2 py-1 text-xs bg-github-dark-secondary text-gray-300 rounded-full hover:bg-github-blue/20 hover:text-github-blue transition-colors cursor-pointer"
              >
                {topic}
              </span>
            ))}
            {topics.length > 3 && (
              <span className="px-2 py-1 text-xs bg-github-dark-secondary text-gray-500 rounded-full">
                +{topics.length - 3}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Last Updated */}
      <div className="text-xs text-gray-500 border-t border-github-dark-border pt-3">
        {formatDate(updated_at)}
      </div>

      {/* Hover Overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-github-blue/10 to-purple-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        initial={false}
      />
    </motion.div>
  );
}