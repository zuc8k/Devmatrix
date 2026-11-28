import { Menu, Search, Sun, Moon, Hexagon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Link } from 'react-router-dom';

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-16 border-b border-matrix-border bg-matrix-dark/80 backdrop-blur-md flex items-center justify-between px-4 md:px-6 shrink-0 z-30">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 text-matrix-muted hover:text-matrix-primary transition-colors"
        >
          <Menu size={24} />
        </button>
        
        <Link to="/" className="flex items-center gap-2 md:hidden">
          <Hexagon className="text-matrix-primary" size={24} />
          <span className="font-bold text-lg tracking-wider">DevMatrix</span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {/* Quick Search - Visual only for now */}
        <div className="hidden md:flex items-center relative">
          <Search className="absolute left-3 text-matrix-muted" size={18} />
          <input 
            type="text" 
            placeholder="Search libraries, APIs..." 
            className="bg-matrix-card border border-matrix-border rounded-full py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:border-matrix-primary focus:ring-1 focus:ring-matrix-primary transition-all w-64"
          />
        </div>

        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full bg-matrix-card border border-matrix-border text-matrix-muted hover:text-matrix-primary transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;