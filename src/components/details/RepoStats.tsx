import { Star, GitFork, AlertCircle, Eye, Calendar, Tag } from 'lucide-react';
import { GitHubRepoData } from '../../services/githubApi';
import { Card } from '../ui/Card';

interface RepoStatsProps {
  data: GitHubRepoData;
}

export const RepoStats = ({ data }: RepoStatsProps) => {
  const formatNumber = (num: number) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num.toString();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card className="flex flex-col items-center justify-center py-6 text-center">
        <Star className="text-yellow-500 mb-2" size={24} />
        <span className="text-2xl font-bold text-white">{formatNumber(data.stargazers_count)}</span>
        <span className="text-xs text-matrix-muted uppercase tracking-wider mt-1">Stars</span>
      </Card>
      
      <Card className="flex flex-col items-center justify-center py-6 text-center">
        <GitFork className="text-matrix-primary mb-2" size={24} />
        <span className="text-2xl font-bold text-white">{formatNumber(data.forks_count)}</span>
        <span className="text-xs text-matrix-muted uppercase tracking-wider mt-1">Forks</span>
      </Card>

      <Card className="flex flex-col items-center justify-center py-6 text-center">
        <AlertCircle className="text-matrix-accent mb-2" size={24} />
        <span className="text-2xl font-bold text-white">{formatNumber(data.open_issues_count)}</span>
        <span className="text-xs text-matrix-muted uppercase tracking-wider mt-1">Open Issues</span>
      </Card>

      <Card className="flex flex-col items-center justify-center py-6 text-center">
        <Eye className="text-matrix-secondary mb-2" size={24} />
        <span className="text-2xl font-bold text-white">{formatNumber(data.watchers_count)}</span>
        <span className="text-xs text-matrix-muted uppercase tracking-wider mt-1">Watchers</span>
      </Card>

      <div className="col-span-2 md:col-span-4 grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
        <Card className="flex items-center gap-3">
          <div className="p-2 bg-matrix-border rounded-lg text-matrix-primary">
            <Calendar size={20} />
          </div>
          <div>
            <p className="text-xs text-matrix-muted">Last Push</p>
            <p className="text-sm font-medium text-white">{formatDate(data.pushed_at)}</p>
          </div>
        </Card>
        
        <Card className="flex items-center gap-3">
          <div className="p-2 bg-matrix-border rounded-lg text-matrix-primary">
            <Tag size={20} />
          </div>
          <div>
            <p className="text-xs text-matrix-muted">License</p>
            <p className="text-sm font-medium text-white">{data.license?.name || 'Not specified'}</p>
          </div>
        </Card>
      </div>
    </div>
  );
};