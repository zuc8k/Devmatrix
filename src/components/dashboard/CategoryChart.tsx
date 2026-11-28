import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '../ui/Card';
import { librariesData } from '../../data/libraries';

export const CategoryChart = () => {
  // Calculate category distribution dynamically
  const categoryCounts = librariesData.reduce((acc, lib) => {
    acc[lib.category] = (acc[lib.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.keys(categoryCounts).map(key => ({
    name: key,
    count: categoryCounts[key]
  }));

  return (
    <Card className="h-full flex flex-col">
      <h3 className="text-lg font-semibold text-white mb-6">Top Categories</h3>
      <div className="flex-1 min-h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f1f27" vertical={false} />
            <XAxis dataKey="name" stroke="#8a8a93" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#8a8a93" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip 
              cursor={{ fill: '#1f1f27', opacity: 0.4 }}
              contentStyle={{ backgroundColor: '#121216', borderColor: '#1f1f27', borderRadius: '8px', color: '#fff' }}
            />
            <Bar dataKey="count" fill="#7000ff" radius={[4, 4, 0, 0]} barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};