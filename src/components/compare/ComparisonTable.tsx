import { Link } from 'react-router-dom';
import { X, Star, GitFork, CheckCircle2 } from 'lucide-react';
import { Library } from '../../types';
import { Badge } from '../ui/Badge';

interface ComparisonTableProps {
  libraries: Library[];
  onRemove: (id: string) => void;
}

export const ComparisonTable = ({ libraries, onRemove }: ComparisonTableProps) => {
  if (libraries.length === 0) return null;

  const attributes = [
    { label: 'Language', key: 'language' },
    { label: 'Category', key: 'category' },
    { label: 'License', key: 'license' },
    { label: 'Last Updated', key: 'lastUpdated' },
    { label: 'Stars', key: 'stars', icon: Star },
    { label: 'Forks', key: 'forks', icon: GitFork },
  ];

  return (
    <div className="glass-panel overflow-hidden border border-matrix-border">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr>
              <th className="p-4 bg-matrix-card/50 border-b border-r border-matrix-border w-1/4 min-w-[150px]">
                <span className="text-matrix-muted font-medium text-sm">Features</span>
              </th>
              {libraries.map((lib) => (
                <th key={lib.id} className="p-4 bg-matrix-card/50 border-b border-matrix-border min-w-[200px] relative group">
                  <button 
                    onClick={() => onRemove(lib.id)}
                    className="absolute top-2 right-2 p-1 text-matrix-muted hover:text-red-400 transition-colors bg-matrix-dark rounded-md opacity-100 md:opacity-0 group-hover:opacity-100"
                    title="Remove"
                  >
                    <X size={16} />
                  </button>
                  <Link to={`/library/${lib.id}`} className="block">
                    <h3 className="text-lg font-bold text-white hover:text-matrix-primary transition-colors">{lib.name}</h3>
                    <p className="text-xs text-matrix-muted mt-1 line-clamp-1">{lib.description}</p>
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {attributes.map((attr, index) => (
              <tr key={attr.key} className={index % 2 === 0 ? 'bg-matrix-dark/30' : 'bg-transparent'}>
                <td className="p-4 border-r border-matrix-border text-sm text-matrix-muted font-medium flex items-center gap-2">
                  {attr.icon && <attr.icon size={16} />}
                  {attr.label}
                </td>
                {libraries.map((lib) => (
                  <td key={`${lib.id}-${attr.key}`} className="p-4 border-b border-matrix-border text-sm text-white">
                    {attr.key === 'language' || attr.key === 'category' ? (
                      <Badge variant={attr.key === 'language' ? 'primary' : 'secondary'}>{lib[attr.key as keyof Library]}</Badge>
                    ) : (
                      String(lib[attr.key as keyof Library])
                    )}
                  </td>
                ))}
              </tr>
            ))}
            {/* Documentation Link Row */}
            <tr className="bg-matrix-dark/30">
              <td className="p-4 border-r border-matrix-border text-sm text-matrix-muted font-medium">Documentation</td>
              {libraries.map((lib) => (
                <td key={`${lib.id}-docs`} className="p-4 border-b border-matrix-border text-sm">
                  <a href={lib.docsUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-matrix-primary hover:underline">
                    <CheckCircle2 size={16} /> Available
                  </a>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};