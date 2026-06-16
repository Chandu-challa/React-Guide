import { NextResponse } from 'next/server';
import { readDb, writeDb, hashPassword } from '@/lib/db';
import crypto from 'crypto';

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password || password.length < 6) {
      return NextResponse.json({ error: 'Username and password (min 6 characters) required' }, { status: 400 });
    }

    const db = await readDb();
    
    // Check if user already exists
    const existingUser = db.users.find(u => u.username.toLowerCase() === username.toLowerCase());
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    const newUser = {
      id: crypto.randomBytes(8).toString('hex'),
      username,
      passwordHash: hashPassword(password),
      createdAt: new Date().toISOString()
    };

    db.users.push(newUser);
    await writeDb(db);

    return NextResponse.json({ success: true, message: 'User registered successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
