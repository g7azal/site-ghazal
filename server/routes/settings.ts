import { Router, Request, Response } from "express";
import { db } from "../db.js";
import { verifyAdminToken, AuthenticatedRequest } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

// GET /api/settings (Public) - fetch public title, logo, and subtitle taglines
router.get("/", async (req: Request, res: Response) => {
  try {
    const item = await db.Settings.get();
    res.json(item);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to fetch settings" });
  }
});

// PUT /api/settings (Admin Only) - update title, tagline, or custom site logo upload
router.put(
  "/",
  verifyAdminToken as any,
  upload.single("logo"),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { tagline, heroTitle, heroSubtext } = req.body;

      const updateData: any = {};
      
      if (tagline) updateData.tagline = typeof tagline === "string" ? JSON.parse(tagline) : tagline;
      if (heroTitle) updateData.heroTitle = typeof heroTitle === "string" ? JSON.parse(heroTitle) : heroTitle;
      if (heroSubtext) updateData.heroSubtext = typeof heroSubtext === "string" ? JSON.parse(heroSubtext) : heroSubtext;

      // Handle logo image upload
      if (req.file) {
        updateData.logoUrl = `/uploads/${req.file.filename}`;
      } else if (req.body.removeLogo === "true" || req.body.removeLogo === true) {
        updateData.logoUrl = "";
      }

      const updated = await db.Settings.update(updateData);
      res.json(updated);
    } catch (err: any) {
      console.error("Error updating settings:", err);
      res.status(500).json({ error: "Failed to update settings" });
    }
  }
);

export default router;
