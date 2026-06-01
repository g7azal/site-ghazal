import { Router, Request, Response } from "express";
import { db } from "../db.js";
import { verifyAdminToken, AuthenticatedRequest } from "../middleware/auth.js";

const router = Router();

// GET /api/services (Public) - fetch all design services
router.get("/", async (req: Request, res: Response) => {
  try {
    const items = await db.Service.find();
    res.json(items);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to fetch services" });
  }
});

// PUT /api/services/:id (Admin Only) - edit a service card's heading, description, starting price
router.put(
  "/:id",
  verifyAdminToken as any,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id } = req.params;
      const { title, description, price } = req.body;

      if (!title || !description) {
        res.status(400).json({ error: "Title and description are required" });
        return;
      }

      const updated = await db.Service.update(id, {
        title,
        description,
        price,
      });

      if (!updated) {
        res.status(404).json({ error: "Service not found" });
        return;
      }

      res.json(updated);
    } catch (err: any) {
      console.error("Error updating service:", err);
      res.status(500).json({ error: "Failed to update service" });
    }
  }
);

export default router;
