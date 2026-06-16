import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { readDb, writeDb } from '@/lib/db';

export async function POST() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('session_token')?.value;

    if (token) {
      const db = await readDb();
      db.sessions = db.sessions.filter(s => s.token !== token);
      await writeDb(db);
    }

    cookieStore.set('session_token', '', { maxAge: 0, path: '/' });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
