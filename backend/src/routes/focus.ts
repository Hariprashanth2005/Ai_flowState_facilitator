import express from 'express';
import {
  createFocusEvent,
  getFocusEvents,
  getStats,
  deleteFocusEvent,
  updateFocusEvent,
} from '../controllers/focusController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Create focus event (public for Python script and extension)
router.post('/event', createFocusEvent);

// Get focus events (protected)
router.get('/events', authenticateToken, getFocusEvents);

// Get dashboard stats (protected)
router.get('/stats', authenticateToken, getStats);

// Alternative stats endpoint without auth (for demo)
router.get('/stats/demo', getStats);

// Update focus event
router.put('/event/:id', authenticateToken, updateFocusEvent);

// Delete focus event
router.delete('/event/:id', authenticateToken, deleteFocusEvent);

export default router;

