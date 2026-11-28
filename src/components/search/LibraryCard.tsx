import { Link } from 'react-router-dom';
import { Star, GitFork, ExternalLink, BookOpen } from 'lucide-react';
import { Library } from '../../types';
import { Badge } from '../ui/Badge';

interface LibraryCardProps {
  library: Library;
}

export const LibraryCard = ({ library }: LibraryCardProps) => {
  return (
    <div className="glass-panel p-5 flex flex-col h-full transition-all duration-300 hover:border-matrix-primary/50 hover:-translate-y-1 group">
      <div className="flex justify-between items-start mb-3">
        <div>
          <Link to={`/library/${library.id}`} className="text-xl font-bold text-white group-hover:text-matrix-primary transition-colors">
            {library.name}
          </Link>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="primary" className="text-[10px] py-0">{library.language}</Badge>
            <span className="text-xs text-matrix-muted">{library.category}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 text-xs text-matrix-muted">
          <div className="flex items-center gap-1">
            <Star size={14} className="text-yellow-500" />
            <span>{library.stars}</span>
          </div>
          <div className="flex items-center gap-1">
            <GitFork size={14} />
            <span>{library.forks}</span>
          </div>
        </div>
      </div>

      <p className="text-sm text-matrix-muted mb-4 flex-1 line-clamp-2">
        {library.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {library.tags.slice(0, 3).map(tag => (
          <span key={tag} className="text-[10px] bg-matrix-border/50 text-matrix-muted px-2 py-0.5 rounded">
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-matrix-border mt-auto">
        <a href={library.docsUrl} target="_blank" rel="noreferrer" className="text-xs flex items-center gap-1 text-matrix-muted hover:text-white transition-colors">
          <BookOpen size={14} /> Docs
        </a>
        <a href={library.url} target="_blank" rel="noreferrer" className="text-xs flex items-center gap-1 text-matrix-muted hover:text-white transition-colors">
          <ExternalLink size={14} /> GitHub
        </a>
      </div>
    </div>
  );
};