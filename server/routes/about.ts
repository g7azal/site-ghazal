import { Router, Request, Response } from "express";
import { db } from "../db.js";
import { verifyAdminToken, AuthenticatedRequest } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

// GET /api/about (Public) - fetch the designer's profile biography
router.get("/", async (req: Request, res: Response) => {
  try {
    const item = await db.About.get();
    res.json(item);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to fetch About content" });
  }
});

// PUT /api/about (Admin Only) - update biography with optional image file upload
router.put(
  "/",
  verifyAdminToken as any,
  upload.single("photo"),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { bio, skills } = req.body;
      const parsedBio = typeof bio === "string" ? JSON.parse(bio) : bio;
      
      let parsedSkills: string[] = [];
      if (skills) {
        parsedSkills = typeof skills === "string" ? JSON.parse(skills) : skills;
      }

      const updateData: any = {};
      if (parsedBio) updateData.bio = parsedBio;
      if (skills) updateData.skills = parsedSkills;

      if (req.file) {
        updateData.photoUrl = `/uploads/${req.file.filename}`;
      }

      const updated = await db.About.update(updateData);
      res.json(updated);
    } catch (err: any) {
      console.error("Error updating About profile:", err);
      res.status(500).json({ error: "Failed to update About content" });
    }
  }
);

export default router;
