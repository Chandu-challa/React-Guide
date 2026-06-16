import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

const DB_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'db.json');

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, storedHash) {
  const [salt, hash] = storedHash.split(':');
  const checkHash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return hash === checkHash;
}

export async function readDb() {
  try {
    await fs.mkdir(DB_DIR, { recursive: true });
    try {
      const data = await fs.readFile(DB_PATH, 'utf-8');
      return JSON.parse(data);
    } catch {
      // Create database and seed the requested user
      const initialDb = {
        users: [],
        sessions: [],
        plans: {}, // userId -> { generatedPlan, completedPlanQuestionIds, masteredIds, reviewIds, bookmarkIds, seenIds, dailyStats }
        notices: [
          {
            id: 1,
            title: "Welcome to ReactPrep 19 Fullstack!",
            content: "You can now sync your study progress, streaks, and planners across devices securely. Log in with your credentials to start syncing.",
            date: new Date().toISOString(),
            category: "System"
          },
          {
            id: 2,
            title: "React 19 Server Actions Study Guide Released",
            content: "Check out the new React 19 questions in the Study tab covering useActionState and useFormStatus.",
            date: new Date().toISOString(),
            category: "Content"
          }
        ]
      };

      // Seed the requested user: Chanduchanduchalla7@gmail.com / Chandu@123
      const seededUser = {
        id: crypto.randomBytes(8).toString('hex'),
        username: "Chanduchanduchalla7@gmail.com",
        passwordHash: hashPassword("Chandu@123"),
        createdAt: new Date().toISOString()
      };
      initialDb.users.push(seededUser);

      await fs.writeFile(DB_PATH, JSON.stringify(initialDb, null, 2));
      return initialDb;
    }
  } catch (error) {
    console.error("Database read error", error);
    return { users: [], sessions: [], plans: {}, notices: [] };
  }
}

export async function writeDb(dbData) {
  try {
    await fs.mkdir(DB_DIR, { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify(dbData, null, 2));
  } catch (error) {
    console.error("Database write error", error);
  }
}
