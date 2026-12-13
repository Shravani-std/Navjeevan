import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin";
import Customer from "../models/Customer";

export type Role = "admin" | "user";
interface TokenPayload {
  id: string;
  role: Role;
}

export function signToken(id: string, role: Role): string {
  return jwt.sign({ id, role }, process.env.JWT_SECRET as string, {
    expiresIn: role === "admin" ? "8h" : "7d",
  });
}

function readToken(req: Request): TokenPayload | null {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) return null;
  try {
    const p = jwt.verify(token, process.env.JWT_SECRET as string) as unknown as Partial<TokenPayload>;
    if (typeof p.id === "string" && (p.role === "admin" || p.role === "user")) {
      return { id: p.id, role: p.role };
    }
    return null;
  } catch {
    return null;
  }
}

const deny = (res: Response) =>
  res.status(401).json({ success: false, error: "Not authenticated. Please log in again." });

// Only a valid ADMIN token passes (a normal user's token is rejected)
export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  try {
    const p = readToken(req);
    if (!p || p.role !== "admin") return deny(res);
    if (!(await Admin.exists({ _id: p.id }))) return deny(res);
    res.locals.adminId = p.id;
    next();
  } catch (err) {
    next(err);
  }
}

// Only a valid USER token passes
export async function requireUser(req: Request, res: Response, next: NextFunction) {
  try {
    const p = readToken(req);
    if (!p || p.role !== "user") return deny(res);
    const customer = await Customer.findById(p.id);
    if (!customer) return deny(res);
    res.locals.user = customer;
    res.locals.userId = p.id;
    next();
  } catch (err) {
    next(err);
  }
}

// Doesn't block anyone; just remembers who is logged in (used by the contact form)
export function optionalUser(req: Request, res: Response, next: NextFunction) {
  const p = readToken(req);
  if (p && p.role === "user") res.locals.userId = p.id;
  next();
}
