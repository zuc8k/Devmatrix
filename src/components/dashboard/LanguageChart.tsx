import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Card } from '../ui/Card';
import { librariesData } from '../../data/libraries';

const COLORS = ['#00f0ff', '#7000ff', '#ff0055', '#ffbb28', '#00C49F'];

export const LanguageChart = () => {
  // Calculate language distribution dynamically from our data
  const languageCounts = librariesData.reduce((acc, lib) => {
    acc[lib.language] = (acc[lib.language] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.keys(languageCounts).map(key => ({
    name: key,
    value: languageCounts[key]
  })).sort((a, b) => b.value - a.value);

  return (
    <Card className="h-full flex flex-col">
      <h3 className="text-lg font-semibold text-white mb-6">Language Distribution</h3>
      <div className="flex-1 min-h-[250px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#121216', borderColor: '#1f1f27', borderRadius: '8px', color: '#fff' }}
              itemStyle={{ color: '#fff' }}
            />
            <Legend verticalAlign="bottom" height={36} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};