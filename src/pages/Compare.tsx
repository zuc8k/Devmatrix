import { useSearchParams } from 'react-router-dom';
import { Share2, GitCompare } from 'lucide-react';
import { librariesData } from '../data/libraries';
import { Library } from '../types';
import { CompareSelector } from '../components/compare/CompareSelector';
import { ComparisonTable } from '../components/compare/ComparisonTable';
import { useState } from 'react';

const Compare = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [copied, setCopied] = useState(false);
  
  // Get IDs from URL, default to a few if empty
  const idsParam = searchParams.get('ids');
  const selectedIds = idsParam ? idsParam.split(',') : ['react', 'nextjs'];

  const selectedLibraries = librariesData.filter(lib => selectedIds.includes(lib.id));

  const updateURL = (newIds: string[]) => {
    setSearchParams({ ids: newIds.join(',') });
  };

  const handleAdd = (lib: Library) => {
    if (selectedLibraries.length < 4) {
      updateURL([...selectedIds, lib.id]);
    }
  };

  const handleRemove = (id: string) => {
    updateURL(selectedIds.filter(i => i !== id));
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <GitCompare className="text-matrix-primary" /> Compare Libraries
          </h1>
          <p className="text-matrix-muted mt-1 text-sm md:text-base">Analyze features, stats, and metadata side-by-side.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2 bg-matrix-card border border-matrix-border rounded-lg text-sm font-medium hover:border-matrix-primary transition-colors text-white"
          >
            <Share2 size={16} />
            {copied ? 'Copied!' : 'Share Link'}
          </button>
        </div>
      </div>

      {/* Selector */}
      <div className="flex flex-wrap items-center gap-4">
        {selectedLibraries.length < 4 && (
          <CompareSelector 
            selectedIds={selectedIds} 
            onAdd={handleAdd} 
          />
        )}
        {selectedLibraries.length >= 4 && (
          <div className="text-sm text-matrix-accent bg-matrix-accent/10 px-4 py-2 rounded-lg border border-matrix-accent/20">
            Maximum of 4 libraries reached.
          </div>
        )}
      </div>

      {/* Matrix */}
      {selectedLibraries.length > 0 ? (
        <ComparisonTable 
          libraries={selectedLibraries} 
          onRemove={handleRemove} 
        />
      ) : (
        <div className="glass-panel p-12 text-center flex flex-col items-center justify-center min-h-[400px] border-dashed border-2 border-matrix-border">
          <GitCompare size={48} className="text-matrix-border mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">No libraries selected</h3>
          <p className="text-matrix-muted max-w-md mb-6">
            Select libraries from the dropdown above to start comparing their features.
          </p>
        </div>
      )}
    </div>
  );
};

export default Compare;