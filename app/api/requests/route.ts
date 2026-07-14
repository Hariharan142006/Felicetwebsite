import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { cookies } from 'next/headers';

const requestsPath = path.join(process.cwd(), 'data', 'requests.json');

export async function GET() {
  const cookieStore = await cookies();
  const auth = cookieStore.get('admin_auth');
  
  if (!auth || auth.value !== 'true') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    let requests = [];
    if (fs.existsSync(requestsPath)) {
      const fileContent = fs.readFileSync(requestsPath, 'utf8');
      requests = JSON.parse(fileContent);
    }
    return NextResponse.json(requests);
  } catch (error) {
    console.error('Failed to read requests', error);
    return NextResponse.json({ error: 'Failed to read requests' }, { status: 500 });
  }
}
