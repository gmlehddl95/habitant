export interface User {
    id: string;
    email: string;
    password_hash?: string;
    google_id?: string;
    display_name?: string;
    created_at: Date;
    updated_at: Date;
    tier: 'bronze' | 'silver' | 'gold' | 'diamond';
    score: number;
}

export interface Habit {
    id: string;
    user_id: string;
    name: string;
    description?: string;
    color?: string;
    frequency_type: 'daily' | 'weekly' | 'monthly';
    frequency_value: number;
    created_at: Date;
    updated_at: Date;
    deleted_at?: Date;
}

export interface Completion {
    id: string;
    habit_id: string;
    user_id: string;
    completed_date: string; // YYYY-MM-DD
    created_at: Date;
}

export interface JWTPayload {
    userId: string;
    email: string;
}

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
}
