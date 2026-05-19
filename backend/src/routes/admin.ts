import { Router, Response } from 'express';
import { prisma } from '../index';
import { adminAuth, AuthRequest } from '../middleware/auth';

const router = Router();

// Create Court
router.post('/courts', adminAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { name, description } = req.body;

    const court = await prisma.court.create({
      data: {
        name,
        description,
      },
    });

    res.json(court);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create court' });
  }
});

// Create Court Blockout
router.post('/blockouts', adminAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { courtId, startTime, endTime, reason } = req.body;

    const blockout = await prisma.courtBlockout.create({
      data: {
        courtId: parseInt(courtId),
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        reason,
      },
    });

    res.json(blockout);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create blockout' });
  }
});

// Get Admin Statistics
router.get('/statistics', adminAuth, async (req: AuthRequest, res: Response) => {
  try {
    const totalReservations = await prisma.reservation.count();
    const confirmedReservations = await prisma.reservation.count({
      where: { status: 'CONFIRMED' },
    });
    const totalUsers = await prisma.user.count({
      where: { role: 'USER' },
    });
    const totalCourts = await prisma.court.count();

    res.json({
      totalReservations,
      confirmedReservations,
      totalUsers,
      totalCourts,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
});

// Get All Reservations (Admin View)
router.get('/reservations', adminAuth, async (req: AuthRequest, res: Response) => {
  try {
    const reservations = await prisma.reservation.findMany({
      include: {
        user: true,
        court: true,
        playerInvites: true,
      },
      orderBy: { startTime: 'desc' },
    });

    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reservations' });
  }
});

export default router;
