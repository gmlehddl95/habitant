import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import * as habitsController from '../controllers/habits.controller';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// Auth routes
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.post('/auth/refresh', authController.refreshToken);
router.post('/auth/google', authController.googleAuth);

// Habits routes (protected)
router.get('/habits', authMiddleware, habitsController.getHabits);
router.post('/habits', authMiddleware, habitsController.createHabit);
router.put('/habits/:id', authMiddleware, habitsController.updateHabit);
router.delete('/habits/:id', authMiddleware, habitsController.deleteHabit);
router.post('/habits/sync', authMiddleware, habitsController.syncHabits);

export default router;
