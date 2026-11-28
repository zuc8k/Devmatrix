import { useState } from 'react';
import { Plus } from 'lucide-react';
import { librariesData } from '../../data/libraries';
import { Library } from '../../types';

interface CompareSelectorProps {
  selectedIds: string[];
  onAdd: (library: Library) => void;
}

export const CompareSelector = ({ selectedIds, onAdd }: CompareSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const availableLibraries = librariesData.filter(lib => !selectedIds.includes(lib.id));

  if (availableLibraries.length === 0) {
    return (
      <div className="p-4 bg-matrix-card border border-matrix-border rounded-xl text-center text-matrix-muted text-sm w-full md:w-64">
        All libraries selected
      </div>
    );
  }

  return (
    <div className="relative w-full md:w-64">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-matrix-card border border-matrix-border border-dashed rounded-xl p-4 text-matrix-muted hover:text-white hover:border-matrix-primary transition-colors"
      >
        <span className="flex items-center gap-2 text-sm font-medium">
          <Plus size={18} /> Add library to compare
        </span>
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)} 
          />
          <div className="absolute z-50 w-full mt-2 bg-matrix-card border border-matrix-border rounded-xl shadow-2xl max-h-64 overflow-y-auto">
            {availableLibraries.map((lib) => (
              <button
                key={lib.id}
                onClick={() => {
                  onAdd(lib);
                  setIsOpen(false);
                }}
                className="w-full text-left px-4 py-3 hover:bg-matrix-border/50 transition-colors border-b border-matrix-border last:border-0"
              >
                <p className="text-white font-medium text-sm">{lib.name}</p>
                <p className="text-matrix-muted text-xs">{lib.category}</p>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};