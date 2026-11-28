import { Link } from 'react-router-dom';
import { Star, GitFork, ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

// Mock data - will be replaced by real data in Part 4 & 6
const mockTrending = [
  { id: '1', name: 'React', category: 'Frontend', stars: '215k', forks: '45k', language: 'TypeScript' },
  { id: '2', name: 'Next.js', category: 'Framework', stars: '120k', forks: '25k', language: 'TypeScript' },
  { id: '3', name: 'Tailwind CSS', category: 'Styling', stars: '78k', forks: '4k', language: 'CSS' },
  { id: '4', name: 'Prisma', category: 'ORM', stars: '36k', forks: '1.2k', language: 'TypeScript' },
  { id: '5', name: 'FastAPI', category: 'Backend', stars: '72k', forks: '6k', language: 'Python' },
];

export const TrendingList = () => {
  return (
    <Card className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Trending Ecosystem</h3>
        <Link to="/search" className="text-sm text-matrix-primary hover:text-white transition-colors flex items-center gap-1">
          View all <ArrowRight size={14} />
        </Link>
      </div>
      
      <div className="flex-1 space-y-4">
        {mockTrending.map((lib, index) => (
          <Link 
            key={lib.id} 
            to={`/library/${lib.id}`}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-matrix-border/30 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <span className="text-matrix-muted font-mono text-sm w-4">{index + 1}.</span>
              <div>
                <h4 className="font-medium text-white group-hover:text-matrix-primary transition-colors">{lib.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="text-[10px] py-0">{lib.language}</Badge>
                  <span className="text-xs text-matrix-muted">{lib.category}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-matrix-muted">
              <div className="flex items-center gap-1">
                <Star size={12} className="text-yellow-500" />
                <span>{lib.stars}</span>
              </div>
              <div className="hidden sm:flex items-center gap-1">
                <GitFork size={12} />
                <span>{lib.forks}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Card>
  );
};