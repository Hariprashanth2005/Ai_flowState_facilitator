import { Request, Response } from 'express';
import FocusEvent, { IFocusEvent } from '../models/FocusEvent';
import { AuthRequest } from '../middleware/auth';

// Create a focus event
export const createFocusEvent = async (req: Request, res: Response) => {
  try {
    const { userId, type, appName, website } = req.body;

    if (!userId || !type) {
      return res.status(400).json({
        error: 'userId and type are required',
      });
    }

    if (!['focus', 'distract'].includes(type)) {
      return res.status(400).json({
        error: 'type must be either "focus" or "distract"',
      });
    }

    const event = new FocusEvent({
      userId,
      type,
      appName,
      website,
      timestamp: new Date(),
    });

    await event.save();
    res.status(201).json(event);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get focus events for a user
export const getFocusEvents = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId || req.query.userId as string;
    const { startDate, endDate } = req.query;

    const query: any = { userId };

    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) {
        query.timestamp.$gte = new Date(startDate as string);
      }
      if (endDate) {
        query.timestamp.$lte = new Date(endDate as string);
      }
    }

    const events = await FocusEvent.find(query)
      .sort({ timestamp: -1 })
      .limit(1000);

    res.json(events);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Get dashboard stats
export const getStats = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId || req.query.userId as string;
    const { startDate, endDate } = req.query;

    const query: any = { userId };

    if (startDate || endDate) {
      query.timestamp = {};
      if (startDate) {
        query.timestamp.$gte = new Date(startDate as string);
      }
      if (endDate) {
        query.timestamp.$lte = new Date(endDate as string);
      }
    } else {
      // Default to today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      query.timestamp = { $gte: today };
    }

    const events = await FocusEvent.find(query);

    // Calculate stats
    const focusCount = events.filter((e) => e.type === 'focus').length;
    const distractCount = events.filter((e) => e.type === 'distract').length;

    // Calculate total focus time (assuming each event is ~10 seconds)
    const focusTimeSeconds = focusCount * 10;
    const focusTimeMinutes = Math.floor(focusTimeSeconds / 60);
    const focusTimeHours = Math.floor(focusTimeMinutes / 60);

    // Most distracting apps
    const distractingApps = events
      .filter((e) => e.type === 'distract' && e.appName)
      .reduce((acc: any, e) => {
        acc[e.appName!] = (acc[e.appName!] || 0) + 1;
        return acc;
      }, {});

    const topDistractingApps = Object.entries(distractingApps)
      .map(([appName, count]) => ({ appName, count }))
      .sort((a: any, b: any) => b.count - a.count)
      .slice(0, 5);

    // Most distracting websites
    const distractingWebsites = events
      .filter((e) => e.type === 'distract' && e.website)
      .reduce((acc: any, e) => {
        acc[e.website!] = (acc[e.website!] || 0) + 1;
        return acc;
      }, {});

    const topDistractingWebsites = Object.entries(distractingWebsites)
      .map(([website, count]) => ({ website, count }))
      .sort((a: any, b: any) => b.count - a.count)
      .slice(0, 5);

    // Timeline data (group by hour)
    const timelineData: any = {};
    events.forEach((event) => {
      const hour = new Date(event.timestamp).getHours();
      if (!timelineData[hour]) {
        timelineData[hour] = { focus: 0, distract: 0 };
      }
      timelineData[hour][event.type]++;
    });

    const timeline = Object.entries(timelineData)
      .map(([hour, data]: [string, any]) => ({
        hour: parseInt(hour),
        focus: data.focus,
        distract: data.distract,
      }))
      .sort((a, b) => a.hour - b.hour);

    res.json({
      focusCount,
      distractCount,
      focusTimeSeconds,
      focusTimeMinutes,
      focusTimeHours,
      focusRatio: focusCount / (focusCount + distractCount || 1),
      topDistractingApps,
      topDistractingWebsites,
      timeline,
      totalEvents: events.length,
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Delete focus event
export const deleteFocusEvent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await FocusEvent.findByIdAndDelete(id);
    res.json({ message: 'Event deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

// Update focus event
export const updateFocusEvent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const event = await FocusEvent.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json(event);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

