import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../api/axios';
import { ArrowLeft } from 'lucide-react';

const WorkoutForm: React.FC = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        type: 'Running',
        durationMinutes: '',
        distanceKm: '',
        caloriesBurned: '',
        notes: '',
        date: new Date().toISOString().split('T')[0],
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.post('/workouts', {
                ...formData,
                durationMinutes: Number(formData.durationMinutes),
                distanceKm: formData.distanceKm ? Number(formData.distanceKm) : undefined,
                caloriesBurned: formData.caloriesBurned ? Number(formData.caloriesBurned) : undefined,
            });
            navigate('/workouts');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to save workout');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="max-w-2xl mx-auto">
                <button
                    onClick={() => navigate('/workouts')}
                    className="flex items-center text-gray-500 hover:text-black mb-6 transition-colors"
                >
                    <ArrowLeft size={20} className="mr-2" />
                    Back to Workouts
                </button>

                <div className="card">
                    <h2 className="text-2xl font-bold mb-6">Log Workout</h2>

                    {error && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Workout Type
                                </label>
                                <select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    className="input-field bg-white"
                                    required
                                >
                                    <option value="Running">Running</option>
                                    <option value="Cycling">Cycling</option>
                                    <option value="Gym">Gym</option>
                                    <option value="Swimming">Swimming</option>
                                    <option value="Yoga">Yoga</option>
                                    <option value="HIIT">HIIT</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Date
                                </label>
                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    className="input-field"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Duration (min)
                                </label>
                                <input
                                    type="number"
                                    name="durationMinutes"
                                    value={formData.durationMinutes}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="0"
                                    min="1"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Distance (km)
                                </label>
                                <input
                                    type="number"
                                    name="distanceKm"
                                    value={formData.distanceKm}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="0.0"
                                    step="0.01"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Calories
                                </label>
                                <input
                                    type="number"
                                    name="caloriesBurned"
                                    value={formData.caloriesBurned}
                                    onChange={handleChange}
                                    className="input-field"
                                    placeholder="0"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Notes
                            </label>
                            <textarea
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                className="input-field min-h-[100px]"
                                placeholder="How did it feel?"
                            />
                        </div>

                        <div className="flex justify-end pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary min-w-[150px]"
                            >
                                {loading ? 'Saving...' : 'Save Workout'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
};

export default WorkoutForm;
