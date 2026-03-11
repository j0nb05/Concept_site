import { promises as fs } from "fs";
import path from "path";

export interface FeedbackEntry {
  id: string;
  author: string;
  message: string;
  x?: number; // percentage (0-100) for annotation pin position
  y?: number;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data", "feedback");

async function ensureDir(dir: string) {
  await fs.mkdir(dir, { recursive: true });
}

function feedbackPath(projectSlug: string, mockupSlug: string): string {
  return path.join(DATA_DIR, projectSlug, `${mockupSlug}.json`);
}

export async function getFeedback(
  projectSlug: string,
  mockupSlug: string
): Promise<FeedbackEntry[]> {
  const filePath = feedbackPath(projectSlug, mockupSlug);
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export async function addFeedback(
  projectSlug: string,
  mockupSlug: string,
  entry: FeedbackEntry
): Promise<FeedbackEntry[]> {
  const filePath = feedbackPath(projectSlug, mockupSlug);
  await ensureDir(path.dirname(filePath));
  const existing = await getFeedback(projectSlug, mockupSlug);
  existing.push(entry);
  await fs.writeFile(filePath, JSON.stringify(existing, null, 2));
  return existing;
}
