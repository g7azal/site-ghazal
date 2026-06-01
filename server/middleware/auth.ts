import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "ghazal-works-studio-super-secret-key-24";

export interface AuthenticatedRequest extends Request {
  adminEmail?: string;
}

export function verifyAdminToken(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers["authorization"];
  let token = "";

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  } else if (req.query && req.query.token) {
    token = req.query.token as string;
  }

  if (!token) {
    res.status(401).json({ error: "Access Denied: No token provided" });
    return;
  }

  try {
    const verified = jwt.verify(token, JWT_SECRET) as { email: string };
    req.adminEmail = verified.email;
    next();
  } catch (err) {
    res.status(403).json({ error: "Access Denied: Invalid or expired token" });
  }
}
