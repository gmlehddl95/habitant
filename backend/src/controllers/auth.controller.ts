import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import pool from '../config/database';
import { generateTokens, verifyRefreshToken } from '../utils/jwt';
import { User } from '../types';

export async function register(req: Request, res: Response): Promise<void> {
    try {
        const { email, password, displayName } = req.body;

        // Validate input
        if (!email || !password) {
            res.status(400).json({ error: 'Email and password are required' });
            return;
        }

        // Check if user exists
        const existingUser = await pool.query(
            'SELECT id FROM users WHERE email = $1',
            [email]
        );

        if (existingUser.rows.length > 0) {
            res.status(400).json({ error: 'Email already registered' });
            return;
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create user
        const result = await pool.query<User>(
            `INSERT INTO users (email, password_hash, display_name) 
       VALUES ($1, $2, $3) 
       RETURNING id, email, display_name, tier, score, created_at`,
            [email, passwordHash, displayName || null]
        );

        const user = result.rows[0];
        const tokens = generateTokens({ userId: user.id, email: user.email });

        res.status(201).json({
            user: {
                id: user.id,
                email: user.email,
                displayName: user.display_name,
                tier: user.tier,
                score: user.score,
            },
            ...tokens,
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
}

export async function login(req: Request, res: Response): Promise<void> {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400).json({ error: 'Email and password are required' });
            return;
        }

        // Find user
        const result = await pool.query<User>(
            'SELECT * FROM users WHERE email = $1',
            [email]
        );

        if (result.rows.length === 0) {
            res.status(401).json({ error: 'Invalid credentials' });
            return;
        }

        const user = result.rows[0];

        // Verify password
        if (!user.password_hash) {
            res.status(401).json({ error: 'Please use Google Sign-In' });
            return;
        }

        const isValidPassword = await bcrypt.compare(password, user.password_hash);

        if (!isValidPassword) {
            res.status(401).json({ error: 'Invalid credentials' });
            return;
        }

        const tokens = generateTokens({ userId: user.id, email: user.email });

        res.json({
            user: {
                id: user.id,
                email: user.email,
                displayName: user.display_name,
                tier: user.tier,
                score: user.score,
            },
            ...tokens,
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
}

export async function refreshToken(req: Request, res: Response): Promise<void> {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            res.status(400).json({ error: 'Refresh token required' });
            return;
        }

        const payload = verifyRefreshToken(refreshToken);

        if (!payload) {
            res.status(401).json({ error: 'Invalid refresh token' });
            return;
        }

        const tokens = generateTokens({ userId: payload.userId, email: payload.email });
        res.json(tokens);
    } catch (error) {
        console.error('Refresh token error:', error);
        res.status(500).json({ error: 'Token refresh failed' });
    }
}

export async function googleAuth(req: Request, res: Response): Promise<void> {
    try {
        const { googleId, email, displayName } = req.body;

        if (!googleId || !email) {
            res.status(400).json({ error: 'Google ID and email are required' });
            return;
        }

        // Check if user exists
        let result = await pool.query<User>(
            'SELECT * FROM users WHERE google_id = $1 OR email = $2',
            [googleId, email]
        );

        let user: User;

        if (result.rows.length === 0) {
            // Create new user
            const insertResult = await pool.query<User>(
                `INSERT INTO users (email, google_id, display_name) 
         VALUES ($1, $2, $3) 
         RETURNING id, email, display_name, tier, score, created_at`,
                [email, googleId, displayName]
            );
            user = insertResult.rows[0];
        } else {
            user = result.rows[0];

            // Update google_id if not set
            if (!user.google_id) {
                await pool.query(
                    'UPDATE users SET google_id = $1 WHERE id = $2',
                    [googleId, user.id]
                );
            }
        }

        const tokens = generateTokens({ userId: user.id, email: user.email });

        res.json({
            user: {
                id: user.id,
                email: user.email,
                displayName: user.display_name,
                tier: user.tier,
                score: user.score,
            },
            ...tokens,
        });
    } catch (error) {
        console.error('Google auth error:', error);
        res.status(500).json({ error: 'Google authentication failed' });
    }
}
