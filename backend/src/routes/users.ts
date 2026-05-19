import { Router, Response } from 'express';
import { prisma } from '../index';
import { auth, AuthRequest } from '../middleware/auth';

const router = Router();

// Get User Profile
router.get('/profile', auth, async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      include: {
        statistics: true,
      },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Get User Statistics
router.get('/statistics', auth, async (req: AuthRequest, res: Response) => {
  try {
    const stats = await prisma.userStatistics.findUnique({
      where: { userId: req.userId },
    });

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Get All Users (for inviting)
router.get('/', auth, async (req: AuthRequest, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      where: { role: 'USER' },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

export default router;
