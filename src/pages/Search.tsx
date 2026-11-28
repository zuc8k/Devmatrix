import { useState, useMemo } from 'react';
import { Search as SearchIcon, SlidersHorizontal } from 'lucide-react';
import { librariesData, languages, categories } from '../data/libraries';
import { LibraryCard } from '../components/search/LibraryCard';
import { SortOption } from '../types';

const Search = () => {
  const [query, setQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<SortOption>('stars');
  const [showFilters, setShowFilters] = useState(false);

  const filteredAndSortedLibraries = useMemo(() => {
    let result = librariesData.filter((lib) => {
      const searchLower = query.toLowerCase();
      const matchesQuery = 
        lib.name.toLowerCase().includes(searchLower) || 
        lib.description.toLowerCase().includes(searchLower) ||
        lib.tags.some(tag => tag.includes(searchLower));
      
      const matchesLanguage = selectedLanguage === 'All' || lib.language === selectedLanguage;
      const matchesCategory = selectedCategory === 'All' || lib.category === selectedCategory;

      return matchesQuery && matchesLanguage && matchesCategory;
    });

    // Sorting logic
    result.sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'updated') return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
      
      // Default: Stars (needs parsing since it's a string like '215k')
      const parseStars = (stars: string) => {
        if (stars.endsWith('k')) return parseFloat(stars) * 1000;
        return parseFloat(stars);
      };
      return parseStars(b.stars) - parseStars(a.stars);
    });

    return result;
  }, [query, selectedLanguage, selectedCategory, sortBy]);

  return (
    <div className="space-y-6 pb-10">
      {/* Header & Search */}
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">Explore Ecosystem</h1>
          <p className="text-matrix-muted mt-1 text-sm md:text-base">Discover, filter, and analyze the best developer tools.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-matrix-muted" size={20} />
            <input 
              type="text" 
              placeholder="Search libraries, frameworks, tags..." 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-matrix-card border border-matrix-border rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-matrix-primary focus:ring-1 focus:ring-matrix-primary transition-all"
            />
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center justify-center gap-2 bg-matrix-card border border-matrix-border rounded-xl py-3 px-4 text-matrix-text"
          >
            <SlidersHorizontal size={20} />
            Filters
          </button>
          
          {/* Desktop Filters */}
          <div className="hidden md:flex gap-3">
            <select 
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-matrix-card border border-matrix-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-matrix-primary"
            >
              {languages.map(lang => <option key={lang} value={lang}>{lang}</option>)}
            </select>
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-matrix-card border border-matrix-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-matrix-primary"
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
        </div>

        {/* Mobile Filters Dropdown */}
        {showFilters && (
          <div className="md:hidden grid grid-cols-2 gap-3 p-4 bg-matrix-card border border-matrix-border rounded-xl">
            <div>
              <label className="text-xs text-matrix-muted mb-1 block">Language</label>
              <select 
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="w-full bg-matrix-dark border border-matrix-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
              >
                {languages.map(lang => <option key={lang} value={lang}>{lang}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-matrix-muted mb-1 block">Category</label>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-matrix-dark border border-matrix-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between text-sm">
        <p className="text-matrix-muted">
          Showing <span className="text-white font-medium">{filteredAndSortedLibraries.length}</span> results
        </p>
        <div className="flex items-center gap-2">
          <span className="text-matrix-muted hidden sm:inline">Sort by:</span>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="bg-transparent border-none text-matrix-primary font-medium focus:outline-none cursor-pointer"
          >
            <option value="stars" className="bg-matrix-card text-white">Most Stars</option>
            <option value="updated" className="bg-matrix-card text-white">Recently Updated</option>
            <option value="name" className="bg-matrix-card text-white">Alphabetical</option>
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {filteredAndSortedLibraries.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredAndSortedLibraries.map(lib => (
            <LibraryCard key={lib.id} library={lib} />
          ))}
        </div>
      ) : (
        <div className="glass-panel p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
          <SearchIcon size={48} className="text-matrix-border mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
          <p className="text-matrix-muted max-w-md">
            We couldn't find any libraries matching "{query}". Try adjusting your search terms or filters.
          </p>
          <button 
            onClick={() => { setQuery(''); setSelectedLanguage('All'); setSelectedCategory('All'); }}
            className="mt-6 text-matrix-primary hover:text-white transition-colors text-sm font-medium"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Search;