import { Router, Response } from 'express';
import { prisma } from '../index';
import { AuthRequest } from '../middleware/auth';

const router = Router();

// Get All Courts (Public)
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const courts = await prisma.court.findMany({
      where: { isActive: true },
      include: {
        _count: {
          select: { reservations: true },
        },
      },
    });

    res.json(courts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch courts' });
  }
});

// Get Court Availability
router.get('/:courtId/availability', async (req: AuthRequest, res: Response) => {
  try {
    const { courtId } = req.params;
    const { startDate, endDate } = req.query;

    const reservations = await prisma.reservation.findMany({
      where: {
        courtId: parseInt(courtId),
        status: { in: ['CONFIRMED', 'PENDING'] },
        startTime: { gte: new Date(startDate as string) },
        endTime: { lte: new Date(endDate as string) },
      },
      select: {
        startTime: true,
        endTime: true,
        status: true,
      },
    });

    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch availability' });
  }
});

// Get Court Calendar (Week View)
router.get('/:courtId/calendar', async (req: AuthRequest, res: Response) => {
  try {
    const { courtId } = req.params;
    const { week } = req.query; // ISO week date

    const court = await prisma.court.findUnique({
      where: { id: parseInt(courtId) },
      include: {
        reservations: {
          where: {
            status: { in: ['CONFIRMED', 'PENDING'] },
          },
          include: {
            user: {
              select: { id: true, name: true, email: true },
            },
            playerInvites: {
              include: {
                invitedUser: {
                  select: { id: true, name: true },
                },
              },
            },
          },
        },
      },
    });

    res.json(court);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch calendar' });
  }
});

export default router;
