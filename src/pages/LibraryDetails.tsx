import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, BookOpen, AlertTriangle, Loader2, GitBranch } from 'lucide-react';
import { librariesData } from '../data/libraries';
import { useGitHubRepo } from '../hooks/useGitHubRepo';
import { RepoStats } from '../components/details/RepoStats';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';

const LibraryDetails = () => {
  const { id } = useParams<{ id: string }>();
  const library = librariesData.find((lib) => lib.id === id);
  
  // Fetch real data from GitHub API
  const { data: githubData, isLoading, error } = useGitHubRepo(library?.url);

  if (!library) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Library not found</h2>
        <p className="text-matrix-muted mb-6">The library you are looking for does not exist in our database.</p>
        <Link to="/search" className="text-matrix-primary hover:underline">Return to search</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Back Button & Header */}
      <div>
        <Link to="/search" className="inline-flex items-center gap-2 text-sm text-matrix-muted hover:text-white transition-colors mb-4">
          <ArrowLeft size={16} /> Back to Explore
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">{library.name}</h1>
            <p className="text-lg text-matrix-muted max-w-3xl">{library.description}</p>
            
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <Badge variant="primary">{library.language}</Badge>
              <Badge variant="secondary">{library.category}</Badge>
              <Badge variant="outline">{library.license}</Badge>
            </div>
          </div>
          
          <div className="flex items-center gap-3 shrink-0">
            <a 
              href={library.url} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 bg-matrix-card border border-matrix-border hover:border-matrix-primary px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors"
            >
              <GitBranch size={16} /> GitHub
            </a>
            <a 
              href={library.docsUrl} 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 bg-matrix-primary text-matrix-dark px-4 py-2 rounded-lg text-sm font-bold hover:bg-white transition-colors"
            >
              <BookOpen size={16} /> Documentation
            </a>
          </div>
        </div>
      </div>

      {/* Real-time GitHub Intelligence Section */}
      <div className="pt-6 border-t border-matrix-border">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-xl font-semibold text-white">GitHub Intelligence</h2>
          <span className="flex items-center gap-1 text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full border border-green-400/20">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> Live Data
          </span>
        </div>

        {isLoading && (
          <Card className="flex flex-col items-center justify-center py-12 text-matrix-muted">
            <Loader2 size={32} className="animate-spin mb-4 text-matrix-primary" />
            <p>Fetching real-time repository data...</p>
          </Card>
        )}

        {error && (
          <Card className="flex flex-col items-center justify-center py-12 border-red-500/30 bg-red-500/5 text-center">
            <AlertTriangle size={32} className="text-red-400 mb-4" />
            <p className="text-red-400 font-medium mb-2">Failed to load GitHub data</p>
            <p className="text-matrix-muted text-sm max-w-md">{error}</p>
          </Card>
        )}

        {githubData && !isLoading && !error && (
          <RepoStats data={githubData} />
        )}
      </div>

      {/* Installation / Usage Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6">
        <Card>
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <ExternalLink size={18} className="text-matrix-primary" /> Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between items-center py-2 border-b border-matrix-border">
              <span className="text-matrix-muted">Official Website</span>
              <a href={library.url} target="_blank" rel="noreferrer" className="text-matrix-primary hover:underline">Visit site</a>
            </li>
            <li className="flex justify-between items-center py-2 border-b border-matrix-border">
              <span className="text-matrix-muted">Repository URL</span>
              <span className="text-white text-xs font-mono">{library.url.replace('https://github.com/', '')}</span>
            </li>
            <li className="flex justify-between items-center py-2 border-b border-matrix-border">
              <span className="text-matrix-muted">Last Updated (Local DB)</span>
              <span className="text-white">{library.lastUpdated}</span>
            </li>
          </ul>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-white mb-4">Tags & Keywords</h3>
          <div className="flex flex-wrap gap-2">
            {library.tags.map(tag => (
              <span key={tag} className="text-sm bg-matrix-border/50 text-matrix-muted px-3 py-1 rounded-lg">
                #{tag}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LibraryDetails;