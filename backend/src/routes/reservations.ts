import { Router, Response } from 'express';
import { prisma } from '../index';
import { auth, AuthRequest } from '../middleware/auth';

const router = Router();

// Create Reservation (1-3 hours max)
router.post('/', auth, async (req: AuthRequest, res: Response) => {
  try {
    const { courtId, startTime, endTime, title, notes, isRecurring, recurringPattern, recurringEndDate } = req.body;

    // Validate time slot duration (max 3 hours)
    const start = new Date(startTime);
    const end = new Date(endTime);
    const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);

    if (hours < 1 || hours > 3) {
      return res.status(400).json({ error: 'Reservations must be 1-3 hours long' });
    }

    // Check for conflicts
    const conflict = await prisma.reservation.findFirst({
      where: {
        courtId: parseInt(courtId),
        status: { in: ['CONFIRMED', 'PENDING'] },
        OR: [
          {
            startTime: { lt: end },
            endTime: { gt: start },
          },
        ],
      },
    });

    if (conflict) {
      return res.status(400).json({ error: 'Time slot is already booked' });
    }

    // Check for court blockouts
    const blockout = await prisma.courtBlockout.findFirst({
      where: {
        courtId: parseInt(courtId),
        startTime: { lt: end },
        endTime: { gt: start },
      },
    });

    if (blockout) {
      return res.status(400).json({ error: 'Court is blocked during this time' });
    }

    const reservation = await prisma.reservation.create({
      data: {
        userId: req.userId!,
        courtId: parseInt(courtId),
        startTime: start,
        endTime: end,
        title,
        notes,
        status: 'PENDING',
        isRecurring,
        recurringPattern,
        recurringEndDate: recurringEndDate ? new Date(recurringEndDate) : null,
      },
      include: {
        user: true,
        court: true,
      },
    });

    res.json(reservation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create reservation' });
  }
});

// Get User Reservations
router.get('/user/my-reservations', auth, async (req: AuthRequest, res: Response) => {
  try {
    const { startDate, endDate } = req.query;

    const reservations = await prisma.reservation.findMany({
      where: {
        userId: req.userId,
        startTime: {
          gte: new Date(startDate as string),
        },
        endTime: {
          lte: new Date(endDate as string),
        },
      },
      include: {
        user: true,
        court: true,
        playerInvites: {
          include: {
            invitedUser: {
              select: { id: true, name: true, email: true },
            },
          },
        },
      },
      orderBy: { startTime: 'asc' },
    });

    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reservations' });
  }
});

// Confirm Reservation
router.patch('/:reservationId/confirm', auth, async (req: AuthRequest, res: Response) => {
  try {
    const { reservationId } = req.params;

    const reservation = await prisma.reservation.findUnique({
      where: { id: parseInt(reservationId) },
    });

    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    if (reservation.userId !== req.userId && req.userRole !== 'ADMIN') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updated = await prisma.reservation.update({
      where: { id: parseInt(reservationId) },
      data: { status: 'CONFIRMED' },
      include: { court: true, user: true },
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to confirm reservation' });
  }
});

// Cancel Reservation
router.patch('/:reservationId/cancel', auth, async (req: AuthRequest, res: Response) => {
  try {
    const { reservationId } = req.params;

    const reservation = await prisma.reservation.findUnique({
      where: { id: parseInt(reservationId) },
    });

    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    if (reservation.userId !== req.userId && req.userRole !== 'ADMIN') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updated = await prisma.reservation.update({
      where: { id: parseInt(reservationId) },
      data: { status: 'CANCELLED' },
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to cancel reservation' });
  }
});

// Invite Player
router.post('/:reservationId/invite', auth, async (req: AuthRequest, res: Response) => {
  try {
    const { reservationId } = req.params;
    const { invitedUserId } = req.body;

    const reservation = await prisma.reservation.findUnique({
      where: { id: parseInt(reservationId) },
    });

    if (!reservation || reservation.userId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const invite = await prisma.playerInvite.create({
      data: {
        reservationId: parseInt(reservationId),
        invitedUserId: parseInt(invitedUserId),
      },
      include: {
        invitedUser: {
          select: { id: true, name: true, email: true },
        },
      },
    });

    res.json(invite);
  } catch (error) {
    res.status(500).json({ error: 'Failed to send invitation' });
  }
});

// Respond to Invite
router.patch('/invite/:inviteId/respond', auth, async (req: AuthRequest, res: Response) => {
  try {
    const { inviteId } = req.params;
    const { accepted } = req.body;

    const invite = await prisma.playerInvite.findUnique({
      where: { id: parseInt(inviteId) },
    });

    if (!invite || invite.invitedUserId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updated = await prisma.playerInvite.update({
      where: { id: parseInt(inviteId) },
      data: {
        status: accepted ? 'ACCEPTED' : 'DECLINED',
        respondedAt: new Date(),
      },
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Failed to respond to invitation' });
  }
});

export default router;
