import { Router, Request, Response } from "express";
import { db } from "../db.js";
import { verifyAdminToken, AuthenticatedRequest } from "../middleware/auth.js";

const router = Router();

// GET /api/messages (Admin Only) - fetch all contact form submissions
router.get(
  "/",
  verifyAdminToken as any,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const msgs = await db.Message.find();
      res.json(msgs);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch messages inbox" });
    }
  }
);

// PUT /api/messages/:id/read (Admin Only) - mark a message as read in the archive
router.put(
  "/:id/read",
  verifyAdminToken as any,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id } = req.params;
      const updated = await db.Message.markAsRead(id);
      if (!updated) {
        res.status(404).json({ error: "Inquiry message not found" });
        return;
      }
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to update inquiry status" });
    }
  }
);

// DELETE /api/messages/:id (Admin Only) - delete message from system
router.delete(
  "/:id",
  verifyAdminToken as any,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id } = req.params;
      const success = await db.Message.delete(id);
      if (!success) {
        res.status(404).json({ error: "Inquiry message not found" });
        return;
      }
      res.json({ message: "Inquiry deleted successfully" });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to remove inquiry message" });
    }
  }
);

export default router;
