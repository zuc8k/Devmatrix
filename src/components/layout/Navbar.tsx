import { Menu, Search, Sun, Moon, Hexagon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Link, useNavigate } from 'react-router-dom';

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <header className="h-16 border-b border-matrix-border bg-matrix-dark/80 backdrop-blur-md flex items-center justify-between px-4 md:px-6 shrink-0 z-30 transition-colors">
      <div className="flex items-center gap-3">
        <button 
          onClick={onMenuClick}
          className="md:hidden p-2 -ml-2 text-matrix-muted hover:text-matrix-primary transition-colors rounded-lg hover:bg-matrix-border"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
        
        <Link to="/" className="flex items-center gap-2 md:hidden">
          <Hexagon className="text-matrix-primary" size={24} />
          <span className="font-bold text-lg tracking-wider text-white">DevMatrix</span>
        </Link>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        {/* Desktop Search Bar */}
        <div className="hidden md:flex items-center relative cursor-pointer" onClick={() => navigate('/search')}>
          <Search className="absolute left-3 text-matrix-muted" size={18} />
          <input 
            type="text" 
            placeholder="Search libraries..." 
            readOnly
            className="bg-matrix-card border border-matrix-border rounded-full py-1.5 pl-10 pr-4 text-sm focus:outline-none cursor-pointer w-64 text-matrix-text"
          />
        </div>

        {/* Mobile Search Icon */}
        <button 
          onClick={() => navigate('/search')}
          className="md:hidden p-2 text-matrix-muted hover:text-matrix-primary transition-colors rounded-lg hover:bg-matrix-border"
          aria-label="Search"
        >
          <Search size={22} />
        </button>

        {/* Theme Toggle */}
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