import express from 'express';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

// only logged-in users
router.get('/private', protect, (req, res) => {
  res.json({
    message: 'You are logged in',
    user: req.user
  });
});

// only organisers
router.get('/organiser', protect, authorize('organiser'), (req, res) => {
  res.json({
    message: 'Welcome organiser',
    user: req.user
  });
});

export default router;
