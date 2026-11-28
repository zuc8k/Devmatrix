import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { librariesData } from '../data/libraries';
import { LibraryCard } from '../components/search/LibraryCard';

const Favorites = () => {
  const { favorites } = useFavorites();
  const favoriteLibraries = librariesData.filter(lib => favorites.includes(lib.id));

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
          <Heart className="text-matrix-accent" fill="currentColor" /> Your Favorites
        </h1>
        <p className="text-matrix-muted mt-1 text-sm md:text-base">Libraries and frameworks you have bookmarked for quick access.</p>
      </div>

      {favoriteLibraries.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {favoriteLibraries.map(lib => (
            <LibraryCard key={lib.id} library={lib} />
          ))}
        </div>
      ) : (
        <div className="glass-panel p-12 text-center flex flex-col items-center justify-center min-h-[400px] border-dashed border-2 border-matrix-border">
          <Heart size={48} className="text-matrix-border mb-4" />
          <h3 className="text-xl font-bold text-white mb-2">No favorites yet</h3>
          <p className="text-matrix-muted max-w-md mb-6">
            Start exploring the ecosystem and click the heart icon on any library to save it here.
          </p>
          <Link 
            to="/search" 
            className="bg-matrix-primary text-matrix-dark px-6 py-2 rounded-lg font-bold hover:bg-white transition-colors"
          >
            Explore Libraries
          </Link>
        </div>
      )}
    </div>
  );
};

export default Favorites;