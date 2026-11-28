import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Search, GitCompare, Star, Settings, Hexagon, X } from 'lucide-react';

interface SidebarProps {
  onClose?: () => void;
}

const Sidebar = ({ onClose }: SidebarProps) => {
  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/search', label: 'Explore', icon: Search },
    { path: '/compare', label: 'Compare', icon: GitCompare },
    { path: '/favorites', label: 'Favorites', icon: Star },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="h-16 flex items-center justify-between px-6 border-b border-matrix-border">
        <div className="flex items-center gap-2 text-matrix-primary">
          <Hexagon size={28} className="animate-pulse-slow" />
          <span className="font-bold text-xl tracking-wider text-white">DevMatrix</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="md:hidden text-matrix-muted hover:text-white">
            <X size={24} />
          </button>
        )}
      </div>

      <nav className="flex-1 py-6 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-matrix-primary/10 text-matrix-primary border border-matrix-primary/20'
                  : 'text-matrix-muted hover:bg-matrix-card hover:text-white'
              }`
            }
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-matrix-border">
        <button className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-matrix-muted hover:bg-matrix-card hover:text-white transition-all">
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;