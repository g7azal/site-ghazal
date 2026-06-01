import { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { db } from "../db.js";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "ghazal-works-studio-super-secret-key-24";

router.post("/login", async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ error: "Email and password are required" });
    return;
  }

  try {
    const admin = await db.Admin.findByEmail(email);
    if (!admin) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    const token = jwt.sign({ email: admin.email }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      token,
      admin: {
        email: admin.email,
      },
    });
  } catch (err: any) {
    res.status(500).json({ error: "Server error during login" });
  }
});

// A simple verify route for checking token status on refresh
router.get("/verify", async (req: Request, res: Response) => {
  const authHeader = req.headers["authorization"];
  let token = "";

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  }

  if (!token) {
    res.status(401).json({ valid: false });
    return;
  }

  try {
    const verified = jwt.verify(token, JWT_SECRET) as { email: string };
    res.json({ valid: true, email: verified.email });
  } catch {
    res.status(401).json({ valid: false });
  }
});

export default router;
