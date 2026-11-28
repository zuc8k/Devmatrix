import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '../ui/Card';

// Mock historical data derived from the general scale of the libraries we track
const data = [
  { name: 'Jan', activity: 4000, stars: 2400 },
  { name: 'Feb', activity: 3000, stars: 1398 },
  { name: 'Mar', activity: 2000, stars: 9800 },
  { name: 'Apr', activity: 2780, stars: 3908 },
  { name: 'May', activity: 1890, stars: 4800 },
  { name: 'Jun', activity: 2390, stars: 3800 },
  { name: 'Jul', activity: 3490, stars: 4300 },
];

export const EcosystemChart = () => {
  return (
    <Card className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Ecosystem Activity</h3>
        <select className="bg-matrix-dark border border-matrix-border rounded-md text-sm px-2 py-1 text-matrix-muted focus:outline-none">
          <option>Last 7 months</option>
        </select>
      </div>
      <div className="flex-1 min-h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorStars" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7000ff" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#7000ff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f1f27" vertical={false} />
            <XAxis dataKey="name" stroke="#8a8a93" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#8a8a93" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#121216', borderColor: '#1f1f27', borderRadius: '8px', color: '#fff' }}
            />
            <Area type="monotone" dataKey="activity" stroke="#00f0ff" fillOpacity={1} fill="url(#colorActivity)" />
            <Area type="monotone" dataKey="stars" stroke="#7000ff" fillOpacity={1} fill="url(#colorStars)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};