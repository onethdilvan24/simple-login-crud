import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { User, sanitizeUser } from '@/lib/userModel';

export const dynamic = 'force-dynamic';

// GET - Read all users
export async function GET() {
  try {
    const db = await getDatabase();
    const usersCollection = db.collection<User>('users');

    const users = await usersCollection.find({}).toArray();
    const sanitizedUsers = users.map(sanitizeUser);

    return NextResponse.json({ users: sanitizedUsers }, { status: 200 });
  } catch (error) {
    console.error('Get users error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
