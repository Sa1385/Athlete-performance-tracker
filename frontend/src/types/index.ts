export interface User {
    _id: string;
    name: string;
    email: string;
    role: 'ATHLETE' | 'COACH';
}

export interface Workout {
    _id: string;
    user: string;
    type: string;
    durationMinutes: number;
    distanceKm?: number;
    caloriesBurned?: number;
    notes?: string;
    date: string;
    createdAt: string;
    updatedAt: string;
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}
