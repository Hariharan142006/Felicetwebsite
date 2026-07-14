import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const requestsPath = path.join(process.cwd(), 'data', 'requests.json');

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Add timestamp
    const newRequest = {
      ...data,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };

    // Read existing
    let requests = [];
    if (fs.existsSync(requestsPath)) {
      const fileContent = fs.readFileSync(requestsPath, 'utf8');
      requests = JSON.parse(fileContent);
    }

    // Append new request to the top
    requests.unshift(newRequest);

    // Write back
    fs.writeFileSync(requestsPath, JSON.stringify(requests, null, 2), 'utf8');

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving contact request:', error);
    return NextResponse.json({ error: 'Failed to submit request' }, { status: 500 });
  }
}
