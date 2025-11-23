import { Response } from 'express';
import pool from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { Habit } from '../types';

export async function getHabits(req: AuthRequest, res: Response): Promise<void> {
    try {
        const userId = req.user!.userId;

        const result = await pool.query<Habit>(
            `SELECT id, user_id, name, description, color, frequency_type, frequency_value, created_at, updated_at
       FROM habits 
       WHERE user_id = $1 AND deleted_at IS NULL
       ORDER BY created_at DESC`,
            [userId]
        );

        res.json(result.rows);
    } catch (error) {
        console.error('Get habits error:', error);
        res.status(500).json({ error: 'Failed to fetch habits' });
    }
}

export async function createHabit(req: AuthRequest, res: Response): Promise<void> {
    try {
        const userId = req.user!.userId;
        const { name, description, color, frequencyType, frequencyValue } = req.body;

        if (!name || !frequencyType || !frequencyValue) {
            res.status(400).json({ error: 'Name, frequency type, and value are required' });
            return;
        }

        const result = await pool.query<Habit>(
            `INSERT INTO habits (user_id, name, description, color, frequency_type, frequency_value)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
            [userId, name, description, color, frequencyType, frequencyValue]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Create habit error:', error);
        res.status(500).json({ error: 'Failed to create habit' });
    }
}

export async function updateHabit(req: AuthRequest, res: Response): Promise<void> {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;
        const { name, description, color, frequencyType, frequencyValue } = req.body;

        const result = await pool.query<Habit>(
            `UPDATE habits 
       SET name = COALESCE($1, name),
           description = COALESCE($2, description),
           color = COALESCE($3, color),
           frequency_type = COALESCE($4, frequency_type),
           frequency_value = COALESCE($5, frequency_value)
       WHERE id = $6 AND user_id = $7 AND deleted_at IS NULL
       RETURNING *`,
            [name, description, color, frequencyType, frequencyValue, id, userId]
        );

        if (result.rows.length === 0) {
            res.status(404).json({ error: 'Habit not found' });
            return;
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error('Update habit error:', error);
        res.status(500).json({ error: 'Failed to update habit' });
    }
}

export async function deleteHabit(req: AuthRequest, res: Response): Promise<void> {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;

        // Soft delete
        const result = await pool.query(
            'UPDATE habits SET deleted_at = NOW() WHERE id = $1 AND user_id = $2 AND deleted_at IS NULL RETURNING id',
            [id, userId]
        );

        if (result.rows.length === 0) {
            res.status(404).json({ error: 'Habit not found' });
            return;
        }

        res.status(204).send();
    } catch (error) {
        console.error('Delete habit error:', error);
        res.status(500).json({ error: 'Failed to delete habit' });
    }
}

export async function syncHabits(req: AuthRequest, res: Response): Promise<void> {
    try {
        const userId = req.user!.userId;
        const { habits } = req.body;

        if (!Array.isArray(habits)) {
            res.status(400).json({ error: 'Habits must be an array' });
            return;
        }

        const client = await pool.connect();

        try {
            await client.query('BEGIN');

            const syncedHabits = [];

            for (const habit of habits) {
                const result = await client.query<Habit>(
                    `INSERT INTO habits (id, user_id, name, description, color, frequency_type, frequency_value, created_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
           ON CONFLICT (id) DO UPDATE SET
             name = EXCLUDED.name,
             description = EXCLUDED.description,
             color = EXCLUDED.color,
             frequency_type = EXCLUDED.frequency_type,
             frequency_value = EXCLUDED.frequency_value
           RETURNING *`,
                    [
                        habit.id,
                        userId,
                        habit.name,
                        habit.description,
                        habit.color,
                        habit.frequency.type,
                        habit.frequency.value,
                        habit.createdAt,
                    ]
                );

                syncedHabits.push(result.rows[0]);
            }

            await client.query('COMMIT');
            res.json(syncedHabits);
        } catch (error) {
            await client.query('ROLLBACK');
            throw error;
        } finally {
            client.release();
        }
    } catch (error) {
        console.error('Sync habits error:', error);
        res.status(500).json({ error: 'Failed to sync habits' });
    }
}
