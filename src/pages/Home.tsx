import { Database, GitBranch, Users, Activity } from 'lucide-react';
import { StatCard } from '../components/dashboard/StatCard';
import { TrendingList } from '../components/dashboard/TrendingList';
import { EcosystemChart } from '../components/dashboard/EcosystemChart';
import { LanguageChart } from '../components/dashboard/LanguageChart';
import { CategoryChart } from '../components/dashboard/CategoryChart';

const Home = () => {
  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">System Dashboard</h1>
          <p className="text-matrix-muted mt-1 text-sm md:text-base">Real-time intelligence on the global developer ecosystem.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-matrix-muted bg-matrix-card px-4 py-2 rounded-full border border-matrix-border w-fit">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          All Systems Operational
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard title="Total Libraries" value="12,450" icon={Database} trend={{ value: '+12%', isPositive: true }} />
        <StatCard title="Tracked Repos" value="8,230" icon={GitBranch} trend={{ value: '+5%', isPositive: true }} />
        <StatCard title="Active Contributors" value="45.2k" icon={Users} trend={{ value: '+18%', isPositive: true }} />
        <StatCard title="API Requests (24h)" value="1.2M" icon={Activity} trend={{ value: '-2%', isPositive: false }} />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2">
          <EcosystemChart />
        </div>
        <div className="lg:col-span-1">
          <TrendingList />
        </div>
      </div>

      {/* Lower Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <LanguageChart />
        <CategoryChart />
      </div>
    </div>
  );
};

export default Home;