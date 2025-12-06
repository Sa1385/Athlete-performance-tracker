import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import api from '../api/axios';
import { Workout } from '../types';
import { Plus, Calendar, Clock, MapPin, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

const Workouts: React.FC = () => {
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchWorkouts = async () => {
            try {
                const { data } = await api.get('/workouts');
                setWorkouts(data.workouts);
            } catch (error) {
                console.error('Error fetching workouts', error);
            } finally {
                setLoading(false);
            }
        };

        fetchWorkouts();
    }, []);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <Layout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold">Workouts</h2>
                        <p className="text-gray-500">Track your training history.</p>
                    </div>
                    <Link to="/workouts/new" className="btn-primary flex items-center space-x-2">
                        <Plus size={20} />
                        <span>Log Workout</span>
                    </Link>
                </div>

                {loading ? (
                    <div className="flex justify-center p-12">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
                    </div>
                ) : workouts.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                        <h3 className="text-lg font-medium text-gray-900">No workouts yet</h3>
                        <p className="text-gray-500 mt-1">Get moving and log your first activity!</p>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {workouts.map((workout) => (
                            <div key={workout._id} className="card hover:shadow-md transition-shadow cursor-pointer group">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-xl">
                                            {workout.type === 'Running' ? '🏃' :
                                                workout.type === 'Cycling' ? '🚴' :
                                                    workout.type === 'Gym' ? '🏋️' : '⚡'}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">{workout.type}</h3>
                                            <div className="flex items-center text-sm text-gray-500 space-x-4">
                                                <span className="flex items-center"><Calendar size={14} className="mr-1" /> {formatDate(workout.date)}</span>
                                                {workout.notes && <span className="hidden md:inline text-gray-400">• {workout.notes}</span>}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between md:justify-end space-x-6 md:space-x-8">
                                        <div className="text-center">
                                            <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Duration</p>
                                            <p className="font-bold flex items-center"><Clock size={16} className="mr-1 text-gray-400" /> {workout.durationMinutes}m</p>
                                        </div>
                                        {workout.distanceKm ? (
                                            <div className="text-center">
                                                <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Distance</p>
                                                <p className="font-bold flex items-center"><MapPin size={16} className="mr-1 text-gray-400" /> {workout.distanceKm}km</p>
                                            </div>
                                        ) : (
                                            <div className="text-center w-16">
                                                <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">-</p>
                                            </div>
                                        )}
                                        <div className="text-center">
                                            <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Calories</p>
                                            <p className="font-bold flex items-center"><Flame size={16} className="mr-1 text-gray-400" /> {workout.caloriesBurned || '-'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default Workouts;
