import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { readDb, writeDb } from '@/lib/db';

async function getAuthenticatedUser(db) {
  const cookieStore = await cookies();
  const token = cookieStore.get('session_token')?.value;
  if (!token) return null;
  const session = db.sessions.find(s => s.token === token && s.expiresAt > Date.now());
  if (!session) return null;
  return db.users.find(u => u.id === session.userId) || null;
}

export async function GET() {
  try {
    const db = await readDb();
    const user = await getAuthenticatedUser(db);

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userPlan = db.plans[user.id] || {};
    const sanitizedPlan = {
      generatedPlan: userPlan.generatedPlan || null,
      completedPlanQuestionIds: userPlan.completedPlanQuestionIds || [],
      masteredIds: userPlan.masteredIds || [],
      reviewIds: userPlan.reviewIds || [],
      bookmarkIds: userPlan.bookmarkIds || [],
      seenIds: userPlan.seenIds || [],
      dailyStats: userPlan.dailyStats || { date: "", viewedIds: [], streak: 0 },
      starAnswers: userPlan.starAnswers || {},
      theme: userPlan.theme || "indigo",
      currentQuestionId: userPlan.currentQuestionId || 1,
      currentSubject: userPlan.currentSubject || "React"
    };

    return NextResponse.json({ success: true, plan: sanitizedPlan });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const db = await readDb();
    const user = await getAuthenticatedUser(db);

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = await request.json();
    
    // Save to database
    db.plans[user.id] = {
      generatedPlan: payload.generatedPlan,
      completedPlanQuestionIds: payload.completedPlanQuestionIds || [],
      masteredIds: payload.masteredIds || [],
      reviewIds: payload.reviewIds || [],
      bookmarkIds: payload.bookmarkIds || [],
      seenIds: payload.seenIds || [],
      dailyStats: payload.dailyStats || { date: "", viewedIds: [], streak: 0 },
      starAnswers: payload.starAnswers || {},
      theme: payload.theme || "indigo",
      currentQuestionId: payload.currentQuestionId || 1,
      currentSubject: payload.currentSubject || "React"
    };

    await writeDb(db);

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
