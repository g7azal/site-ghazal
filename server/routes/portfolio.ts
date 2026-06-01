import { Router, Request, Response } from "express";
import { db, IPortfolio } from "../db.js";
import { verifyAdminToken, AuthenticatedRequest } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

// GET /api/portfolio (Public) - fetch all portfolio items, with optional category filter
router.get("/", async (req: Request, res: Response) => {
  try {
    const { category } = req.query;
    const items = await db.Portfolio.find({
      category: category ? (category as any) : undefined,
    });
    res.json(items);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to fetch portfolio items" });
  }
});

// GET /api/portfolio/:id (Public) - fetch single detail
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const item = await db.Portfolio.findById(req.params.id);
    if (!item) {
      res.status(404).json({ error: "Portfolio item not found" });
      return;
    }
    res.json(item);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to fetch item details" });
  }
});

// POST /api/portfolio (Admin Only) - create a new portfolio item
router.post(
  "/",
  verifyAdminToken as any,
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "gallery", maxCount: 10 },
    { name: "pdf", maxCount: 1 },
  ]),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { title, category, description, externalLink, order } = req.body;

      if (!title || !category || !description) {
        res.status(400).json({ error: "Title, category, and description are required" });
        return;
      }

      // Parse JSON components sent from form
      const titleObj = typeof title === "string" ? JSON.parse(title) : title;
      const descObj = typeof description === "string" ? JSON.parse(description) : description;

      const files = req.files as { [fieldname: string]: Express.Multer.File[] };
      let coverImageUrl = "";
      let galleryUrls: string[] = [];
      let pdfUrl = "";

      if (files && files["coverImage"] && files["coverImage"][0]) {
        coverImageUrl = `/uploads/${files["coverImage"][0].filename}`;
      } else {
        res.status(400).json({ error: "Cover image is required" });
        return;
      }

      if (files && files["gallery"]) {
        galleryUrls = files["gallery"].map((f) => `/uploads/${f.filename}`);
      }

      if (files && files["pdf"] && files["pdf"][0]) {
        pdfUrl = `/uploads/${files["pdf"][0].filename}`;
      }

      const newItem = await db.Portfolio.create({
        title: titleObj,
        category: category as any,
        description: descObj,
        coverImage: coverImageUrl,
        gallery: galleryUrls.length > 0 ? galleryUrls : [coverImageUrl],
        pdfUrl: pdfUrl || undefined,
        externalLink: externalLink || undefined,
        order: order ? Number(order) : 0,
      });

      res.status(201).json(newItem);
    } catch (err: any) {
      console.error("Error creating portfolio item:", err);
      res.status(500).json({ error: "Failed to create portfolio item" });
    }
  }
);

// PUT /api/portfolio/order (Admin Only) - update ordering of portfolio items
router.put(
  "/order",
  verifyAdminToken as any,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { orderings } = req.body; // Array of { id: string, order: number }
      if (!orderings || !Array.isArray(orderings)) {
        res.status(400).json({ error: "Orderings array is required" });
        return;
      }

      await db.Portfolio.updateOrder(orderings);
      res.json({ message: "Portfolio items reordered successfully" });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to update portfolio ordering" });
    }
  }
);

// PUT /api/portfolio/:id (Admin Only) - edit a portfolio item
router.put(
  "/:id",
  verifyAdminToken as any,
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "gallery", maxCount: 10 },
    { name: "pdf", maxCount: 1 },
  ]),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id } = req.params;
      const existing = await db.Portfolio.findById(id);
      if (!existing) {
        res.status(404).json({ error: "Portfolio item not found" });
        return;
      }

      const { title, category, description, externalLink, order, existingGallery } = req.body;
      
      const updateData: Partial<IPortfolio> = {};

      if (title) updateData.title = typeof title === "string" ? JSON.parse(title) : title;
      if (category) updateData.category = category as any;
      if (description) updateData.description = typeof description === "string" ? JSON.parse(description) : description;
      if (externalLink !== undefined) updateData.externalLink = externalLink;
      if (order !== undefined) updateData.order = Number(order);

      const files = req.files as { [fieldname: string]: Express.Multer.File[] };

      // Handle Cover Image
      if (files && files["coverImage"] && files["coverImage"][0]) {
        updateData.coverImage = `/uploads/${files["coverImage"][0].filename}`;
      }

      // Handle Gallery - keep old ones if specified + add new ones
      let finalGallery: string[] = [];
      if (existingGallery) {
        // If it was submitted as a flat string or parsed JSON array
        finalGallery = typeof existingGallery === "string" ? JSON.parse(existingGallery) : existingGallery;
      } else {
        finalGallery = existing.gallery || [];
      }

      if (files && files["gallery"]) {
        const newGalleryUrls = files["gallery"].map((f) => `/uploads/${f.filename}`);
        finalGallery = [...finalGallery, ...newGalleryUrls];
      }
      updateData.gallery = finalGallery;

      // Handle optional PDF link
      if (files && files["pdf"] && files["pdf"][0]) {
        updateData.pdfUrl = `/uploads/${files["pdf"][0].filename}`;
      } else if (req.body.removePdf === "true" || req.body.removePdf === true) {
        updateData.pdfUrl = ""; // empty string removes it
      }

      const updated = await db.Portfolio.update(id, updateData);
      res.json(updated);
    } catch (err: any) {
      console.error("Error updating portfolio item:", err);
      res.status(500).json({ error: "Failed to update portfolio item" });
    }
  }
);

// DELETE /api/portfolio/:id (Admin Only) - delete portfolio item
router.delete(
  "/:id",
  verifyAdminToken as any,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id } = req.params;
      const success = await db.Portfolio.delete(id);
      if (!success) {
        res.status(404).json({ error: "Portfolio item not found" });
        return;
      }
      res.json({ message: "Portfolio item deleted successfully" });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to delete portfolio item" });
    }
  }
);

export default router;
