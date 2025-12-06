import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../api/axios';
import { Workout } from '../types';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import { Activity, Clock, MapPin, TrendingUp, Flame, Target } from 'lucide-react';
import { motion } from 'framer-motion';

interface DashboardSummary {
    totalWorkouts: number;
    totalDuration: number;
    totalDistance: number;
    recentDuration: number;
}

const Dashboard: React.FC = () => {
    const [summary, setSummary] = useState<DashboardSummary | null>(null);
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [summaryRes, workoutsRes] = await Promise.all([
                    api.get('/dashboard/summary'),
                    api.get('/workouts?limit=50')
                ]);
                setSummary(summaryRes.data);
                setWorkouts(workoutsRes.data.workouts || []);
            } catch (error) {
                console.error('Error fetching dashboard data', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <Layout>
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-black"></div>
                </div>
            </Layout>
        );
    }

    // Generate chart data from workouts
    const getLast7DaysData = () => {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const data = [];
        const today = new Date();

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dayName = days[date.getDay()];

            const dayWorkouts = workouts.filter(w => {
                const workoutDate = new Date(w.date);
                return workoutDate.toDateString() === date.toDateString();
            });

            const totalMinutes = dayWorkouts.reduce((acc, w) => acc + w.durationMinutes, 0);
            const totalDistance = dayWorkouts.reduce((acc, w) => acc + (w.distanceKm || 0), 0);

            data.push({
                name: dayName,
                minutes: totalMinutes,
                distance: parseFloat(totalDistance.toFixed(1)),
            });
        }

        return data;
    };

    const getWorkoutTypeDistribution = () => {
        const typeCount: Record<string, number> = {};
        workouts.forEach(w => {
            typeCount[w.type] = (typeCount[w.type] || 0) + 1;
        });

        return Object.entries(typeCount).map(([name, value]) => ({ name, value }));
    };

    const chartData = getLast7DaysData();
    const pieData = getWorkoutTypeDistribution();
    const COLORS = ['#000000', '#333333', '#666666', '#999999', '#cccccc', '#ff4d00'];

    const StatCard = ({ title, value, icon: Icon, subtext, delay = 0 }: any) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4 }}
            className="card group hover:shadow-lg transition-shadow"
        >
            <div className="flex justify-between items-start mb-4">
                <div>
                    <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">{title}</p>
                    <h3 className="text-4xl font-bold mt-2">{value}</h3>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-black group-hover:text-white transition-colors">
                    <Icon size={24} />
                </div>
            </div>
            {subtext && <p className="text-sm text-gray-400">{subtext}</p>}
        </motion.div>
    );

    const totalCalories = workouts.reduce((acc, w) => acc + (w.caloriesBurned || 0), 0);

    return (
        <Layout>
            <div className="space-y-8">
                <div>
                    <h2 className="text-3xl font-bold mb-1">Dashboard</h2>
                    <p className="text-gray-500">Your performance at a glance.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        title="Total Workouts"
                        value={summary?.totalWorkouts || 0}
                        icon={Activity}
                        subtext="All time"
                        delay={0}
                    />
                    <StatCard
                        title="Total Duration"
                        value={`${Math.floor((summary?.totalDuration || 0) / 60)}h ${(summary?.totalDuration || 0) % 60}m`}
                        icon={Clock}
                        subtext="Hours trained"
                        delay={0.1}
                    />
                    <StatCard
                        title="Distance"
                        value={`${(summary?.totalDistance || 0).toFixed(1)}km`}
                        icon={MapPin}
                        subtext="Total covered"
                        delay={0.2}
                    />
                    <StatCard
                        title="Calories Burned"
                        value={totalCalories.toLocaleString()}
                        icon={Flame}
                        subtext="Keep it up!"
                        delay={0.3}
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.4 }}
                        className="card lg:col-span-2"
                    >
                        <h3 className="text-lg font-bold mb-6">Weekly Activity</h3>
                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorMinutes" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#000000" stopOpacity={0.15} />
                                            <stop offset="95%" stopColor="#000000" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#000',
                                            border: 'none',
                                            borderRadius: '8px',
                                            color: '#fff'
                                        }}
                                        labelStyle={{ color: '#fff' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="minutes"
                                        stroke="#000000"
                                        strokeWidth={2}
                                        fillOpacity={1}
                                        fill="url(#colorMinutes)"
                                        name="Minutes"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.4 }}
                        className="card"
                    >
                        <h3 className="text-lg font-bold mb-6">Workout Types</h3>
                        <div className="h-64">
                            {pieData.length > 0 ? (
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={pieData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={50}
                                            outerRadius={80}
                                            paddingAngle={3}
                                            dataKey="value"
                                        >
                                            {pieData.map((_, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: '#000',
                                                border: 'none',
                                                borderRadius: '8px',
                                                color: '#fff'
                                            }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-400">
                                    No workout data yet
                                </div>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-2 mt-4">
                            {pieData.map((item, index) => (
                                <span
                                    key={item.name}
                                    className="text-xs px-2 py-1 rounded-full"
                                    style={{ backgroundColor: COLORS[index % COLORS.length] + '20', color: COLORS[index % COLORS.length] }}
                                >
                                    {item.name}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.4 }}
                    className="card bg-gradient-to-br from-black to-gray-800 text-white"
                >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Target size={20} className="text-orange-400" />
                                <span className="text-sm text-gray-300 uppercase tracking-wider">Weekly Goal</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-1">Keep pushing your limits</h3>
                            <p className="text-gray-400">"The only one who can tell you 'you can't' is you. And you don't have to listen."</p>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="text-center">
                                <div className="text-4xl font-bold">{Math.min(workouts.filter(w => {
                                    const today = new Date();
                                    const weekAgo = new Date(today.setDate(today.getDate() - 7));
                                    return new Date(w.date) >= weekAgo;
                                }).length, 5)}</div>
                                <div className="text-gray-400 text-sm">/ 5 workouts</div>
                            </div>
                            <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-orange-500 to-orange-300 rounded-full transition-all duration-500"
                                    style={{
                                        width: `${Math.min(workouts.filter(w => {
                                            const today = new Date();
                                            const weekAgo = new Date(today.setDate(today.getDate() - 7));
                                            return new Date(w.date) >= weekAgo;
                                        }).length / 5 * 100, 100)}%`
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </Layout>
    );
};

export default Dashboard;
