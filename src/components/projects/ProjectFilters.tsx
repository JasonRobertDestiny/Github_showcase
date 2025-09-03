import { FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface FilterOptions {
  language: string;
  sortBy: 'stars' | 'updated' | 'created';
  search: string;
}

interface ProjectFiltersProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  languages: string[];
}

export function ProjectFilters({ filters, onFiltersChange, languages }: ProjectFiltersProps) {
  const updateFilter = (key: keyof FilterOptions, value: string) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({ language: '', sortBy: 'stars', search: '' });
  };

  const hasActiveFilters = filters.language || filters.search;

  return (
    <div className="mb-8 space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex items-center gap-2 text-gray-400">
          <FunnelIcon className="w-5 h-5" />
          <span className="font-medium">Filters</span>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-sm text-github-blue hover:text-blue-400"
            >
              <XMarkIcon className="w-4 h-4" />
              Clear all
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 flex-1 max-w-2xl">
          {/* Search */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search projects..."
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
              className="w-full px-4 py-2 bg-github-dark-secondary border border-github-dark-border rounded-lg focus:outline-none focus:border-github-blue transition-colors text-white placeholder-gray-500"
            />
          </div>

          {/* Language Filter */}
          <select
            value={filters.language}
            onChange={(e) => updateFilter('language', e.target.value)}
            className="px-4 py-2 bg-github-dark-secondary border border-github-dark-border rounded-lg focus:outline-none focus:border-github-blue transition-colors text-white"
          >
            <option value="">All Languages</option>
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>

          {/* Sort By */}
          <select
            value={filters.sortBy}
            onChange={(e) => updateFilter('sortBy', e.target.value as any)}
            className="px-4 py-2 bg-github-dark-secondary border border-github-dark-border rounded-lg focus:outline-none focus:border-github-blue transition-colors text-white"
          >
            <option value="stars">Most Stars</option>
            <option value="updated">Recently Updated</option>
            <option value="created">Recently Created</option>
          </select>
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {filters.language && (
            <span className="px-3 py-1 bg-github-blue/20 text-github-blue rounded-full text-sm flex items-center gap-1">
              Language: {filters.language}
              <button
                onClick={() => updateFilter('language', '')}
                className="hover:text-github-blue"
              >
                <XMarkIcon className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.search && (
            <span className="px-3 py-1 bg-github-blue/20 text-github-blue rounded-full text-sm flex items-center gap-1">
              Search: {filters.search}
              <button
                onClick={() => updateFilter('search', '')}
                className="hover:text-github-blue"
              >
                <XMarkIcon className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}